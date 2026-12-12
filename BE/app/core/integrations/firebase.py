# ============================================================
# CHỨC NĂNG: MODULE CORE/INTEGRATIONS/FIREBASE.PY
# Thuộc phân hệ: Backend / core
# Mục đích: Xử lý logic, định tuyến hoặc truy xuất dữ liệu tương ứng trong MFGMS-AI.
# ============================================================
"""Firebase Authentication adapter (M???c D). Fail closed.

- ID tokens are verified only by the Admin SDK: RS256 signature against Google's
  public certificates, issuer, audience (= FIREBASE_PROJECT_ID), expiry, subject.
  That needs only the project ID. There is NO decode-without-signature path, and a
  configuration problem never downgrades verification: it raises ProviderUnavailable.
- FIREBASE_SERVICE_ACCOUNT_PATH is used only for the Admin API (set_password and the
  revocation check). App code never reads, prints or logs the file or its path; the SDK
  loads it. If the path is set but unusable, everything fails closed.
- FIREBASE_AUTH_EMULATOR_HOST makes the SDK accept unsigned tokens, so its presence
  is treated as a misconfiguration (fail closed), not as a dev convenience.
- Exceptions carry a short reason code only, never the token or SDK messages.
- EVERY firebase_admin call runs through `_call`: asyncio.to_thread, bounded by
  FIREBASE_CALL_TIMEOUT_SECONDS (a timeout is ProviderUnavailable("timeout")). The caller must not
  hold a database transaction or connection open across a call.
- Owner provisioning (M???c E6) adds create_user / get_user / delete_user, ALL by uid. The adapter has
  no lookup or delete by e-mail, and delete_user refuses any uid that is not `own-<uuid>`: a
  clean-up can only ever remove the user a job itself created.
- set_owner_password (M???c E6b) is the ONLY password call of the Owner flows (a retry of a job, the
  reset of a temporary password): like create/delete it refuses any uid that is not `own-<uuid>` before
  the SDK is reached. The general set_password (change-password, any linked uid) is never used by them.
"""

from __future__ import annotations

import asyncio
import logging
import os
import threading
import uuid
from dataclasses import dataclass
from datetime import datetime, timezone
from typing import Any, Protocol

import firebase_admin
from firebase_admin import auth as firebase_auth
from firebase_admin import credentials
from firebase_admin import exceptions as firebase_exceptions
from google.auth.credentials import AnonymousCredentials

from app.core.config import settings

logger = logging.getLogger("mfg.firebase")

_APP_NAME = "mfg-auth"
CLOCK_SKEW_SECONDS = 10
EMULATOR_ENV = "FIREBASE_AUTH_EMULATOR_HOST"


@dataclass(frozen=True)
class VerifiedIdentity:
    """Claims of a verified Firebase ID token that the app relies on."""

    uid: str
    email: str | None
    email_verified: bool
    auth_time: datetime  # when the user actually signed in (UTC)
    sign_in_provider: str | None


class InvalidIdToken(Exception):
    """Token rejected: bad signature/issuer/audience, expired, revoked or malformed."""

    def __init__(self, reason: str) -> None:
        super().__init__(reason)
        self.reason = reason


class ProviderUnavailable(Exception):
    """Firebase is not configured or not reachable. Never fall back to a weaker check.

    error: the SDK exception behind it as "ClassName:CODE" (firebase_error_name), for logs and
    audit rows; never the SDK message, which can echo the e-mail."""

    def __init__(self, reason: str, *, error: str | None = None) -> None:
        super().__init__(reason)
        self.reason = reason
        self.error = error


def firebase_error_name(exc: BaseException) -> str:
    """"UnexpectedResponseError:UNKNOWN": the class and FirebaseError.code only."""
    code = getattr(exc, "code", None)
    return f"{type(exc).__name__}:{code}" if code else type(exc).__name__


class PasswordRejected(Exception):
    """Firebase refused the new password (password policy)."""


class ProviderUserExists(Exception):
    """create_user: the uid is already taken (an earlier attempt of the same job created it)."""


class ProviderEmailTaken(Exception):
    """create_user: the e-mail belongs to ANOTHER Firebase account. That account is never touched."""


class ProviderInvalidUser(Exception):
    """Firebase refused the user data itself (not the password). Retrying cannot help."""


class UnsafeUid(Exception):
    """A uid that is not `own-<uuid>` was given to a call that only accepts those."""


class ProviderUserNotFound(Exception):
    """set_owner_password: there is no Firebase user with this uid (nothing was changed)."""


@dataclass(frozen=True)
class ProviderUser:
    """What the app reads back about a Firebase user. Never a password or a token."""

    uid: str
    email: str | None
    display_name: str | None
    disabled: bool


def own_uid(job_id: uuid.UUID) -> str:
    """The Firebase uid of the user a provisioning job creates (also its provisioning_jobs row CHECK)."""
    return f"own-{job_id}"


def is_own_uid(uid: object) -> bool:
    """True for `own-<canonical lowercase uuid>`, the only uids the Owner flows may act on."""
    if isinstance(uid, str) and uid.startswith("own-"):
        try:
            return str(uuid.UUID(uid[4:])) == uid[4:]
        except ValueError:
            return False
    return False


def require_own_uid(uid: str) -> str:
    """`own-<canonical uuid>` or UnsafeUid. Checked BEFORE any SDK call that creates, deletes or sets a password."""
    if is_own_uid(uid):
        return uid
    raise UnsafeUid()


class IdentityProvider(Protocol):
    admin_api_enabled: bool

    async def verify_id_token(self, id_token: str) -> VerifiedIdentity: ...

    async def set_password(self, uid: str, new_password: str) -> None: ...

    async def set_owner_password(self, uid: str, new_password: str) -> None: ...

    async def get_user(self, uid: str) -> ProviderUser | None: ...

    async def create_user(self, *, uid: str, email: str, display_name: str, password: str) -> ProviderUser: ...

    async def delete_user(self, uid: str) -> bool: ...

    async def generate_password_reset_link(self, email: str) -> str: ...

    async def email_exists(self, email: str) -> bool: ...


def identity_from_claims(claims: dict[str, Any]) -> VerifiedIdentity:
    uid = claims.get("uid") or claims.get("sub")
    auth_time = claims.get("auth_time")
    if not isinstance(uid, str) or not uid or not isinstance(auth_time, (int, float)):
        raise InvalidIdToken("missing_claims")
    firebase_claims = claims.get("firebase") or {}
    return VerifiedIdentity(
        uid=uid,
        email=claims.get("email"),
        email_verified=bool(claims.get("email_verified", False)),
        auth_time=datetime.fromtimestamp(auth_time, tz=timezone.utc),
        sign_in_provider=firebase_claims.get("sign_in_provider"),
    )


class _VerifyOnlyCredential(credentials.Base):
    """Credential with no secret, used when no service account is configured.

    ID-token verification only needs Google's public certificates. Without this the
    SDK would fall back to Application Default Credentials (whatever the machine has).
    Admin API calls are refused before reaching the SDK (set_password checks first).
    """

    def get_credential(self):
        return AnonymousCredentials()


class FirebaseIdentityProvider:
    def __init__(
        self, project_id: str, service_account_path: str = "", call_timeout_seconds: float | None = None
    ) -> None:
        self._project_id = (project_id or "").strip()
        self._service_account_path = (service_account_path or "").strip()
        self._call_timeout = float(
            call_timeout_seconds if call_timeout_seconds is not None else settings.FIREBASE_CALL_TIMEOUT_SECONDS
        )
        self._app: firebase_admin.App | None = None
        self._lock = threading.Lock()

    @property
    def admin_api_enabled(self) -> bool:
        return bool(self._service_account_path)

    async def _call(self, function, *args, **kwargs):
        """Run one blocking SDK call in a worker thread, bounded by the per-call timeout.

        A thread cannot be cancelled: after a timeout the call may still finish on Firebase's side
        (a user may exist that we never heard about). The provisioning job handles that by asking
        get_user(uid) before it creates anything.
        """
        try:
            return await asyncio.wait_for(
                asyncio.to_thread(function, *args, **kwargs), timeout=self._call_timeout
            )
        except asyncio.TimeoutError:
            raise ProviderUnavailable("timeout") from None

    def _get_app(self) -> firebase_admin.App:
        if not self._project_id:
            raise ProviderUnavailable("project_id_not_configured")
        if os.environ.get(EMULATOR_ENV):
            # In emulator mode the Admin SDK accepts UNSIGNED ID tokens. Refuse it.
            raise ProviderUnavailable("emulator_mode_refused")
        if self._app is not None:
            return self._app
        with self._lock:
            if self._app is None:
                credential: credentials.Base = _VerifyOnlyCredential()
                if self._service_account_path:
                    if not os.path.isfile(self._service_account_path):
                        raise ProviderUnavailable("service_account_not_found")
                    try:
                        credential = credentials.Certificate(self._service_account_path)
                    except Exception:  # noqa: BLE001 - never surface file details
                        raise ProviderUnavailable("service_account_invalid") from None
                # One named SDK app per (project, mode) so two configurations never share
                # an app (and its credential) by accident.
                mode = "verify" if isinstance(credential, _VerifyOnlyCredential) else "admin"
                name = f"{_APP_NAME}:{self._project_id}:{mode}"
                try:
                    self._app = firebase_admin.get_app(name)
                except ValueError:
                    self._app = firebase_admin.initialize_app(
                        credential,
                        # httpTimeout: the SDK's own HTTP timeout, so a worker thread ends close to
                        # the moment _call gives up on it.
                        options={"projectId": self._project_id, "httpTimeout": self._call_timeout},
                        name=name,
                    )
        return self._app

    async def verify_id_token(self, id_token: str) -> VerifiedIdentity:
        app = self._get_app()
        try:
            claims = await self._call(
                firebase_auth.verify_id_token,
                id_token,
                app=app,
                # Revocation lookup is an Admin API call: only with a service account.
                check_revoked=self.admin_api_enabled,
                clock_skew_seconds=CLOCK_SKEW_SECONDS,
            )
        except firebase_auth.CertificateFetchError:
            raise ProviderUnavailable("certificate_fetch_failed") from None
        except firebase_auth.ExpiredIdTokenError:
            raise InvalidIdToken("expired") from None
        except firebase_auth.RevokedIdTokenError:
            raise InvalidIdToken("revoked") from None
        except firebase_auth.UserDisabledError:
            raise InvalidIdToken("user_disabled") from None
        except (firebase_auth.InvalidIdTokenError, ValueError):
            raise InvalidIdToken("invalid") from None
        except firebase_exceptions.FirebaseError:
            raise ProviderUnavailable("firebase_error") from None
        return identity_from_claims(claims)

    async def set_password(self, uid: str, new_password: str) -> None:
        """Set the password and revoke the user's Firebase refresh tokens."""
        if not self.admin_api_enabled:
            raise ProviderUnavailable("admin_api_not_configured")
        app = self._get_app()
        try:
            await self._call(firebase_auth.update_user, uid, password=new_password, app=app)
        except (ValueError, firebase_exceptions.InvalidArgumentError):
            raise PasswordRejected() from None
        except firebase_exceptions.FirebaseError:
            raise ProviderUnavailable("update_user_failed") from None
        try:
            await self._call(firebase_auth.revoke_refresh_tokens, uid, app=app)
        except (ValueError, firebase_exceptions.FirebaseError):
            raise ProviderUnavailable("revoke_refresh_tokens_failed") from None

    # ----- Owner provisioning (M???c E6): by uid only -----

    def _require_admin(self) -> firebase_admin.App:
        if not self.admin_api_enabled:
            raise ProviderUnavailable("admin_api_not_configured")
        return self._get_app()

    async def get_user(self, uid: str) -> ProviderUser | None:
        """The user with this uid, or None when there is none."""
        app = self._require_admin()
        try:
            record = await self._call(firebase_auth.get_user, uid, app=app)
        except firebase_auth.UserNotFoundError:
            return None
        except ValueError:
            raise ProviderInvalidUser() from None
        except firebase_exceptions.FirebaseError:
            raise ProviderUnavailable("get_user_failed") from None
        return _provider_user(record)

    async def create_user(
        self, *, uid: str, email: str, display_name: str, password: str
    ) -> ProviderUser:
        """Create the user `uid` (an `own-<uuid>`). The e-mail is NOT verified. No phone is sent."""
        require_own_uid(uid)
        app = self._require_admin()
        try:
            record = await self._call(
                firebase_auth.create_user,
                uid=uid,
                email=email,
                display_name=display_name,
                password=password,
                email_verified=False,
                disabled=False,
                app=app,
            )
        except firebase_auth.UidAlreadyExistsError:
            raise ProviderUserExists() from None
        except firebase_auth.EmailAlreadyExistsError:
            # If the existing account with this email is an orphaned provisioning user (own-<uuid>)
            # left by an earlier failed transaction, clean it up and recreate with current uid.
            try:
                existing = await self._call(firebase_auth.get_user_by_email, email, app=app)
                if is_own_uid(existing.uid):
                    logger.info("Cleaning up orphaned provisioning user %s with email %s", existing.uid, email)
                    await self._call(firebase_auth.delete_user, existing.uid, app=app)
                    record = await self._call(
                        firebase_auth.create_user,
                        uid=uid,
                        email=email,
                        display_name=display_name,
                        password=password,
                        email_verified=False,
                        disabled=False,
                        app=app,
                    )
                    return _provider_user(record)
            except Exception as e:
                logger.warning("Could not recover from EmailAlreadyExistsError: %s", e)
            raise ProviderEmailTaken() from None
        except (ValueError, firebase_exceptions.InvalidArgumentError) as exc:
            raise _classify_invalid(exc) from None
        except firebase_exceptions.FirebaseError:
            raise ProviderUnavailable("create_user_failed") from None
        return _provider_user(record)

    async def set_owner_password(self, uid: str, new_password: str) -> None:
        """Set a new password on the user `uid` (only an `own-<uuid>`) and revoke its refresh tokens.

        The uid is checked BEFORE the SDK is reached. Both SDK calls run through `_call` (thread, timeout).
        Raises PasswordRejected (password policy), ProviderUserNotFound (no such user: nothing changed),
        ProviderUnavailable. If the password was set but the revocation failed, ProviderUnavailable is
        raised too: the caller treats the whole call as failed and may repeat it."""
        require_own_uid(uid)
        app = self._require_admin()
        try:
            await self._call(firebase_auth.update_user, uid, password=new_password, app=app)
        except firebase_auth.UserNotFoundError:
            raise ProviderUserNotFound() from None
        except (ValueError, firebase_exceptions.InvalidArgumentError):
            raise PasswordRejected() from None
        except firebase_exceptions.FirebaseError:
            raise ProviderUnavailable("update_user_failed") from None
        try:
            await self._call(firebase_auth.revoke_refresh_tokens, uid, app=app)
        except (ValueError, firebase_exceptions.FirebaseError):
            raise ProviderUnavailable("revoke_refresh_tokens_failed") from None

    async def generate_password_reset_link(self, email: str) -> str:
        """Firebase's password-reset action link for `email` (Mốc M4b), WITHOUT Firebase sending any
        e-mail: the app builds its own link from the oobCode and mails it. Admin API (service
        account), through `_call` like every SDK call. ProviderUserNotFound when no Firebase user
        has that e-mail. The link holds a live reset code: never log it."""
        app = self._require_admin()
        try:
            return await self._call(firebase_auth.generate_password_reset_link, email, app=app)
        except (firebase_auth.EmailNotFoundError, firebase_auth.UserNotFoundError):
            # EMAIL_NOT_FOUND / USER_NOT_FOUND (siblings under NotFoundError; NOT the other
            # NotFoundError subclasses: CONFIGURATION_NOT_FOUND / TENANT_NOT_FOUND are setup errors).
            raise ProviderUserNotFound() from None
        except firebase_auth.UnexpectedResponseError as exc:
            # With Email Enumeration Protection on (the project default since 2023), an unknown
            # e-mail is NOT an EMAIL_NOT_FOUND error: accounts:sendOobCode answers 200 with
            # {"kind", "email"} and no oobLink, and the SDK raises UnexpectedResponseError (seen
            # with firebase_admin 7.7.0). The same error could mean something else, so ask
            # get_user_by_email before calling the account missing.
            if await self._no_user_with_email(email, app):
                raise ProviderUserNotFound() from None
            raise ProviderUnavailable(
                "generate_reset_link_failed", error=firebase_error_name(exc)
            ) from None
        except ValueError:
            raise ProviderInvalidUser() from None
        except firebase_exceptions.FirebaseError as exc:
            raise ProviderUnavailable(
                "generate_reset_link_failed", error=firebase_error_name(exc)
            ) from None

    async def _no_user_with_email(self, email: str, app: firebase_admin.App) -> bool:
        """True only when Firebase says no user has this e-mail (read-only lookup)."""
        try:
            await self._call(firebase_auth.get_user_by_email, email, app=app)
        except firebase_auth.UserNotFoundError:
            return True
        except ValueError:
            raise ProviderInvalidUser() from None
        except firebase_exceptions.FirebaseError as exc:
            raise ProviderUnavailable(
                "get_user_by_email_failed", error=firebase_error_name(exc)
            ) from None
        return False

    async def email_exists(self, email: str) -> bool:
        """True when a user with this email exists in Firebase Auth."""
        if not self.admin_api_enabled:
            return False
        app = self._get_app()
        try:
            return not (await self._no_user_with_email(email, app))
        except Exception:
            return False

    async def delete_user(self, uid: str) -> bool:
        """Delete the user `uid`, only if it is an `own-<uuid>`. True if deleted, False if there was none."""
        require_own_uid(uid)
        app = self._require_admin()
        try:
            await self._call(firebase_auth.delete_user, uid, app=app)
        except firebase_auth.UserNotFoundError:
            return False
        except ValueError:
            raise ProviderInvalidUser() from None
        except firebase_exceptions.FirebaseError:
            raise ProviderUnavailable("delete_user_failed") from None
        return True


def _provider_user(record) -> ProviderUser:
    return ProviderUser(
        uid=record.uid,
        email=getattr(record, "email", None),
        display_name=getattr(record, "display_name", None),
        disabled=bool(getattr(record, "disabled", False)),
    )


def _classify_invalid(exc: BaseException) -> Exception:
    """Password policy or the user data? The SDK's own messages name the password; the text is
    only inspected, never kept or logged (it could echo what we sent)."""
    return PasswordRejected() if "password" in str(exc).lower() else ProviderInvalidUser()


_provider: FirebaseIdentityProvider | None = None


def get_identity_provider() -> IdentityProvider:
    """FastAPI dependency. Tests override it with a fake; nothing here calls Firebase."""
    global _provider
    if _provider is None:
        _provider = FirebaseIdentityProvider(
            settings.FIREBASE_PROJECT_ID, settings.FIREBASE_SERVICE_ACCOUNT_PATH
        )
    return _provider
