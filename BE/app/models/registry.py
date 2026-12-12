# ============================================================
# CHỨC NĂNG: MODULE MODELS/REGISTRY.PY
# Thuộc phân hệ: Backend / models
# Mục đích: Xử lý logic, định tuyến hoặc truy xuất dữ liệu tương ứng trong MFGMS-AI.
# ============================================================
"""Import all Sprint-1 ORM models so Alembic sees a single MetaData.

Order matters only for readability: ForeignKey("clans.clan_id") in user_access
(audit_logs, user_roles) resolves once app.models.family is imported here.
"""

from app.models.base import Base
from app.models.family.entities import (  # noqa: F401
    AccountInvitation,
    BusinessRegistration,
    Clan,
    ClanJoinRequest,
    ClanMembership,
    ClanOwnershipHistory,
    ClanIdentityEntry,
    ClanProfile,
    ClanSubscription,
    EmailDeliveryAttempt,
    EmailDeliveryLog,
    FamilyAdminAssignment,
    FamilyAdminPermission,
    IdempotencyKey,
    PasswordResetToken,
    PersonAccountLink,
    PlanFeatureLimit,
    ProvisioningJob,
    RegistrationAttachment,
    RegistrationStatusHistory,
    SubscriptionPlan,
    SupportAccessGrant,
)
from app.models.genealogy.entities import (  # noqa: F401
    FamilyBranch,
    Person,
    PersonClosure,
    Relationship,
)
from app.models.user_access.entities import (  # noqa: F401
    AuditLog,
    CredentialMetadata,
    EmailOtpChallenge,
    GmailRegistryEntry,
    LoginHistory,
    Permission,
    Role,
    RolePermission,
    UsedPasswordResetCode,
    User,
    UserRole,
    UserSession,
)
from app.models.ai.entities import ClanAISetting, AIConsent  # noqa: F401
from app.models.activity_fund.entities import (  # noqa: F401
    Fund,
    ClanBankAccount,
    Donation,
    DonationEvidence,
    FundAuditLog,
)
from app.models.worship.entities import (  # noqa: F401
    WorshipSpace,
    WorshipTier,
    WorshipPerson,
    WorshipDailyOffering,
    WorshipStreak,
    WorshipRemovedPerson,
)
from app.models.inter_family.entities import (  # noqa: F401
    InterClanRequest,
    InterClanLink,
    InterClanSharedPolicy,
    InterClanPersonMapping,
    LineageAccessRequest,
    LineageAccessGrant,
)

target_metadata = Base.metadata
