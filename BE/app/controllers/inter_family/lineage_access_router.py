# ============================================================
# CHỨC NĂNG: MODULE CONTROLLERS/INTER_FAMILY/MARRIAGES_ROUTER.PY
# Thuộc phân hệ: Backend / controllers
# Mục đích: API xin, duyệt và thu hồi quyền xem nhánh gia phả hôn nhân/liên họ.
# ============================================================
from __future__ import annotations

import logging
import uuid
from collections import defaultdict
from dataclasses import dataclass
from datetime import datetime, timezone
from typing import List, Optional, Any, Dict, Set

from fastapi import APIRouter, Depends, HTTPException, Query, status
from pydantic import BaseModel, ConfigDict, Field
from sqlalchemy import select, bindparam, text, and_, or_, not_
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.postgres import get_db
from app.dependencies.auth import get_current_account
from app.models.family.entities import Clan, ClanMembership, ClanProfile, Notification, UserNotification, PersonAccountLink
from app.models.genealogy.entities import Branch, Person, Relationship, PersonPrivacySetting
from app.models.inter_family import (
    InterClanLink,
    InterClanPersonMapping,
    InterClanRequest,
    InterClanSharedPolicy,
    LineageAccessGrant,
    LineageAccessRequest,
)
from app.models.user_access.entities import AuditLog, User
from app.schemas.inter_family import (
    LineageAccessGrantResponse,
    LineageAccessRequestCreate,
    LineageAccessRequestResponse,
    LineageAccessReviewRequest,
    LineageAccessRevokeRequest,
    MarriageInvitationCreate,
    MarriageInvitationRespond,
    MarriageInvitationResponse,
)
from app.models.inter_family.repository import InterFamilyRepository
from app.models.postgres import Account
from app.schemas.genealogy import RelationshipResponse, TreeDataResponse, TreeNode
from app.services.auth_access.access_service import AccessService
from app.controllers.inter_family.common import (
    MANAGE_PERMISSION,
    DEFAULT_ALLOWED_FIELDS,
    SCOPE_PRESETS,
    MASKED_NAME,
    MASKED_GENDER,
    MASKED_GENERATION,
    normalize_allowed_fields,
    format_date_safe,
    shared_tree_node,
    LinkRequestCreate,
    LinkRequestReview,
    LinkTerminateRequest,
    LinkRequestResponse,
    LinkResponse,
    PolicyUpdate,
    PolicyResponse,
    PersonMappingCreate,
    PersonMappingReview,
    PersonMappingRevoke,
    PersonMappingResponse,
    get_clan_admin_user_ids,
    get_inter_family_repo,
    Caller,
    get_caller,
    _not_found,
    _forbidden,
    _uuid,
    _visible_link,
)

logger = logging.getLogger(__name__)

router = APIRouter()



@router.post("/lineage-access-requests", response_model=LineageAccessRequestResponse)
async def create_lineage_access_request(
    data: LineageAccessRequestCreate,
    caller: Caller = Depends(get_caller),
    db: AsyncSession = Depends(get_db),
):
    """
    Member gửi yêu cầu lên Trưởng tộc dòng họ mình để xin cấp quyền xem gia phả 4 đời cho người phối ngẫu.
    (Ví dụ: Hậu gửi lên Trưởng tộc họ Mai xin cho Thảo xem họ Mai; Thảo gửi lên Trưởng tộc họ Dương xin cho Hậu xem họ Dương).
    Điều kiện:
    - Người gửi phải có hồ sơ Person liên kết ACTIVE trong dòng họ mình.
    - Phải có liên kết hôn nhân liên họ (inter_clan_person_mappings) ở trạng thái VERIFIED
      giữa Person của người gửi và anchor_person_id.
    - Hồ sơ người phối ngẫu phải được liên kết với tài khoản người dùng trong hệ thống.
    - Chưa có quyền ACTIVE hay yêu cầu PENDING trùng lặp.
    """
    # 1. Tìm Person liên kết với caller
    stmt_link = (
        select(PersonAccountLink, Person)
        .join(Person, PersonAccountLink.person_id == Person.id)
        .where(
            PersonAccountLink.user_id == caller.user_id,
            PersonAccountLink.status == "ACTIVE",
        )
    )
    res_link = (await db.execute(stmt_link)).first()
    if not res_link:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Tài khoản của bạn chưa được liên kết với hồ sơ thành viên nào trong gia phả.",
        )
    ego_person = res_link[1]
    caller_clan_id = ego_person.family_id

    # 2. Tìm hồ sơ người phối ngẫu (anchor_person)
    spouse_p = (await db.execute(select(Person).where(Person.id == data.anchor_person_id))).scalar_one_or_none()
    if not spouse_p:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Không tìm thấy hồ sơ người phối ngẫu.")

    # 3. Kiểm tra quan hệ hôn nhân liên họ đã được xác minh chính danh (VERIFIED)
    stmt_map = select(InterClanPersonMapping).where(
        InterClanPersonMapping.status == "VERIFIED",
        (
            (InterClanPersonMapping.person_a_id == ego_person.id)
            & (InterClanPersonMapping.person_b_id == data.anchor_person_id)
        )
        | (
            (InterClanPersonMapping.person_b_id == ego_person.id)
            & (InterClanPersonMapping.person_a_id == data.anchor_person_id)
        ),
    )
    map_row = (await db.execute(stmt_map)).scalar_one_or_none()
    if not map_row:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Quan hệ hôn nhân với thành viên dòng họ đối tác chưa được xác minh (chưa có hồ sơ thông gia chính danh).",
        )

    # 4. Xác định dòng họ chia sẻ dữ liệu và người nhận quyền:
    # Thành viên gửi lên Trưởng tộc dòng họ mình để xin cấp quyền cho người phối ngẫu
    stmt_spouse_link = select(PersonAccountLink).where(
        PersonAccountLink.person_id == data.anchor_person_id,
        PersonAccountLink.status == "ACTIVE",
    )
    spouse_account_link = (await db.execute(stmt_spouse_link)).scalar_one_or_none()
    spouse_user_id = spouse_account_link.user_id if spouse_account_link else None

    # Hỗ trợ cả 2 trường hợp:
    # Case A: data.owner_clan_id là dòng họ của caller (hoặc None) -> requester=caller, grantee=spouse_user_id, owner_clan=caller_clan
    # Case B: data.owner_clan_id là dòng họ của spouse -> requester=caller, grantee=caller.user_id (legacy fallback)
    if data.owner_clan_id and data.owner_clan_id == spouse_p.family_id and spouse_p.family_id != caller_clan_id:
        target_owner_clan_id = data.owner_clan_id
        target_grantee_user_id = caller.user_id
    else:
        if not spouse_user_id:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Hồ sơ người phối ngẫu ({spouse_p.full_name}) chưa được liên kết với tài khoản người dùng trong hệ thống.",
            )
        target_owner_clan_id = caller_clan_id
        target_grantee_user_id = spouse_user_id

    # 5. Kiểm tra xem đã có quyền ACTIVE chưa
    stmt_grant = select(LineageAccessGrant).where(
        LineageAccessGrant.owner_clan_id == target_owner_clan_id,
        LineageAccessGrant.grantee_user_id == target_grantee_user_id,
        LineageAccessGrant.status == "ACTIVE",
    )
    existing_grant = (await db.execute(stmt_grant)).scalar_one_or_none()
    if existing_grant:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Người phối ngẫu đã được cấp quyền xem gia phả của dòng họ này rồi.",
        )

    # 6. Kiểm tra xem có yêu cầu PENDING nào chưa
    stmt_pending = select(LineageAccessRequest).where(
        LineageAccessRequest.owner_clan_id == target_owner_clan_id,
        LineageAccessRequest.grantee_user_id == target_grantee_user_id,
        LineageAccessRequest.status == "PENDING",
    )
    existing_pending = (await db.execute(stmt_pending)).scalar_one_or_none()
    if existing_pending:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Yêu cầu xin cấp quyền cho người phối ngẫu đang chờ Trưởng tộc xét duyệt, vui lòng kiên nhẫn.",
        )

    # 7. Tạo yêu cầu mới
    req = LineageAccessRequest(
        id=uuid.uuid4(),
        owner_clan_id=target_owner_clan_id,
        requester_user_id=caller.user_id,
        anchor_person_id=data.anchor_person_id,
        grantee_user_id=target_grantee_user_id,
        scope_type="FOUR_GENERATIONS",
        status="PENDING",
        reason=data.reason,
    )
    db.add(req)

    clan = (await db.execute(select(Clan).where(Clan.clan_id == target_owner_clan_id))).scalar_one_or_none()
    owner_clan_name = clan.name if clan else "Dòng họ"
    anchor_name = spouse_p.full_name

    # 8. Gửi in-app notification tới Trưởng tộc / Admins của dòng họ sở hữu dữ liệu
    target_admins = await get_clan_admin_user_ids(db, target_owner_clan_id)
    now = datetime.now(timezone.utc)
    if target_admins:
        notif = Notification(
            notification_id=uuid.uuid4(),
            clan_id=target_owner_clan_id,
            type="LINK",
            title=f"Yêu cầu cấp quyền xem gia phả từ {ego_person.full_name}",
            body=f"Thành viên {ego_person.full_name} xin phép cấp quyền xem nhánh gia phả 4 đời của dòng họ {owner_clan_name} cho người phối ngẫu là {anchor_name}. Lý do: {data.reason or 'Không có'}",
            entity_type="LINEAGE_ACCESS_REQUEST",
            entity_id=req.id,
            created_at=now,
        )
        db.add(notif)
        for tuid in target_admins:
            db.add(UserNotification(
                notification_id=notif.notification_id,
                user_id=tuid,
                delivered_at=now,
            ))

    # 9. Ghi AuditLog
    db.add(AuditLog(
        log_id=uuid.uuid4(),
        clan_id=target_owner_clan_id,
        actor_id=caller.user_id,
        action="lineage_access.request",
        entity_type="LINEAGE_ACCESS_REQUEST",
        entity_id=req.id,
        new_data={
            "requester_user_id": str(caller.user_id),
            "grantee_user_id": str(target_grantee_user_id),
            "owner_clan_id": str(target_owner_clan_id),
            "anchor_person_id": str(data.anchor_person_id),
            "reason": data.reason,
        },
    ))

    await db.commit()
    await db.refresh(req)

    grantee_user = (await db.execute(select(User).where(User.user_id == target_grantee_user_id))).scalar_one_or_none()
    grantee_name = grantee_user.email if grantee_user else anchor_name

    return LineageAccessRequestResponse(
        id=req.id,
        owner_clan_id=req.owner_clan_id,
        owner_clan_name=owner_clan_name,
        requester_user_id=req.requester_user_id,
        requester_name=ego_person.full_name,
        anchor_person_id=req.anchor_person_id,
        anchor_person_name=anchor_name,
        grantee_user_id=req.grantee_user_id,
        grantee_name=grantee_name,
        scope_type=req.scope_type,
        status=req.status,
        reason=req.reason,
        reviewed_by=req.reviewed_by,
        reviewed_at=req.reviewed_at,
        rejection_reason=req.rejection_reason,
        created_at=req.created_at,
        updated_at=req.updated_at,
    )


@router.get("/lineage-access-requests/my", response_model=List[LineageAccessRequestResponse])
async def get_my_lineage_access_requests(
    caller: Caller = Depends(get_caller),
    db: AsyncSession = Depends(get_db),
):
    """
    Lấy danh sách các yêu cầu xem phả hệ liên họ mà người dùng đã gửi đi.
    """
    stmt = (
        select(
            LineageAccessRequest,
            Clan.name.label("owner_clan_name"),
            Person.full_name.label("anchor_person_name"),
        )
        .join(Clan, LineageAccessRequest.owner_clan_id == Clan.clan_id)
        .join(Person, LineageAccessRequest.anchor_person_id == Person.id)
        .where(LineageAccessRequest.grantee_user_id == caller.user_id)
        .order_by(LineageAccessRequest.created_at.desc())
    )
    rows = (await db.execute(stmt)).all()
    results = []
    for req, clan_name, anchor_name in rows:
        results.append(
            LineageAccessRequestResponse(
                id=req.id,
                owner_clan_id=req.owner_clan_id,
                owner_clan_name=clan_name,
                requester_user_id=req.requester_user_id,
                requester_name=getattr(caller.account, "email", "Thành viên"),
                anchor_person_id=req.anchor_person_id,
                anchor_person_name=anchor_name,
                grantee_user_id=req.grantee_user_id,
                grantee_name=getattr(caller.account, "email", "Thành viên"),
                scope_type=req.scope_type,
                status=req.status,
                reason=req.reason,
                reviewed_by=req.reviewed_by,
                reviewed_at=req.reviewed_at,
                rejection_reason=req.rejection_reason,
                created_at=req.created_at,
                updated_at=req.updated_at,
            )
        )
    return results


@router.get("/lineage-access-requests/pending", response_model=List[LineageAccessRequestResponse])
async def get_pending_lineage_access_requests(
    clan_id: Optional[uuid.UUID] = Query(None, description="Dòng họ cần lọc yêu cầu"),
    caller: Caller = Depends(get_caller),
    db: AsyncSession = Depends(get_db),
):
    """
    Trưởng tộc / Quản trị viên dòng họ lấy danh sách yêu cầu xin xem gia phả gửi đến dòng họ của mình.
    """
    managed_clans: list[uuid.UUID] = []
    if clan_id:
        if not await caller.manages(clan_id):
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Bạn không có quyền quản lý dòng họ này.")
        managed_clans = [clan_id]
    else:
        for c in caller.clans:
            if await caller.manages(c):
                managed_clans.append(c)
        if caller.is_sa and not managed_clans:
            all_clans = (await db.execute(select(Clan.clan_id))).scalars().all()
            managed_clans = list(all_clans)

    if not managed_clans:
        return []

    stmt = (
        select(
            LineageAccessRequest,
            Clan.name.label("owner_clan_name"),
            Person.full_name.label("anchor_person_name"),
            User.email.label("grantee_email"),
        )
        .join(Clan, LineageAccessRequest.owner_clan_id == Clan.clan_id)
        .join(Person, LineageAccessRequest.anchor_person_id == Person.id)
        .join(User, LineageAccessRequest.grantee_user_id == User.user_id)
        .where(LineageAccessRequest.owner_clan_id.in_(managed_clans))
        .order_by(LineageAccessRequest.created_at.desc())
    )
    rows = (await db.execute(stmt)).all()
    results = []
    for req, clan_name, anchor_name, grantee_email in rows:
        results.append(
            LineageAccessRequestResponse(
                id=req.id,
                owner_clan_id=req.owner_clan_id,
                owner_clan_name=clan_name,
                requester_user_id=req.requester_user_id,
                requester_name=grantee_email or "Người yêu cầu",
                anchor_person_id=req.anchor_person_id,
                anchor_person_name=anchor_name,
                grantee_user_id=req.grantee_user_id,
                grantee_name=grantee_email or "Người được cấp quyền",
                scope_type=req.scope_type,
                status=req.status,
                reason=req.reason,
                reviewed_by=req.reviewed_by,
                reviewed_at=req.reviewed_at,
                rejection_reason=req.rejection_reason,
                created_at=req.created_at,
                updated_at=req.updated_at,
            )
        )
    return results


@router.post("/lineage-access-requests/{request_id}/review", response_model=LineageAccessRequestResponse)
# CHỨC NĂNG: Phê duyệt hoặc từ chối yêu cầu cấp quyền xem nhánh gia phả 4 đời (LINEAGE_ACCESS_REQUESTS -> LINEAGE_ACCESS_GRANTS)
async def review_lineage_access_request(
    request_id: uuid.UUID,
    data: LineageAccessReviewRequest,
    caller: Caller = Depends(get_caller),
    db: AsyncSession = Depends(get_db),
):
    """
    Trưởng tộc / Quản trị viên phê duyệt (APPROVE) hoặc từ chối (REJECT) yêu cầu cấp quyền xem cây gia phả.
    """
    stmt = select(LineageAccessRequest).where(LineageAccessRequest.id == request_id)
    req = (await db.execute(stmt)).scalar_one_or_none()
    if not req:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Không tìm thấy yêu cầu.")

    if not await caller.manages(req.owner_clan_id):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Bạn không có quyền quản lý dòng họ này.")

    if req.status != "PENDING":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Yêu cầu đã ở trạng thái {req.status}, không thể xét duyệt lại.",
        )

    now = datetime.now(timezone.utc)
    clan = (await db.execute(select(Clan).where(Clan.clan_id == req.owner_clan_id))).scalar_one_or_none()
    clan_name = clan.name if clan else "Dòng họ"
    action = data.action.upper().strip()

    if action == "APPROVE":
        req.status = "APPROVED"
        req.reviewed_by = caller.user_id
        req.reviewed_at = now
        req.updated_at = now

        # Kiểm tra xem đã có grant nào chưa, nếu có update ACTIVE, nếu chưa tạo mới
        stmt_existing = select(LineageAccessGrant).where(
            LineageAccessGrant.owner_clan_id == req.owner_clan_id,
            LineageAccessGrant.grantee_user_id == req.grantee_user_id,
        )
        existing_grant = (await db.execute(stmt_existing)).scalar_one_or_none()
        if existing_grant:
            existing_grant.status = "ACTIVE"
            existing_grant.request_id = req.id
            existing_grant.anchor_person_id = req.anchor_person_id
            existing_grant.scope_type = req.scope_type
            existing_grant.permission = "VIEW_ONLY"
            existing_grant.approved_by = caller.user_id
            existing_grant.approved_at = now
            existing_grant.revoked_by = None
            existing_grant.revoked_at = None
            existing_grant.revocation_reason = None
            existing_grant.updated_at = now
        else:
            grant = LineageAccessGrant(
                id=uuid.uuid4(),
                request_id=req.id,
                owner_clan_id=req.owner_clan_id,
                anchor_person_id=req.anchor_person_id,
                grantee_user_id=req.grantee_user_id,
                scope_type=req.scope_type,
                permission="VIEW_ONLY",
                status="ACTIVE",
                approved_by=caller.user_id,
                approved_at=now,
            )
            db.add(grant)

        # Thông báo tới người được cấp quyền
        notif = Notification(
            notification_id=uuid.uuid4(),
            clan_id=req.owner_clan_id,
            type="LINK",
            title=f"Yêu cầu xem gia phả đã được phê duyệt",
            body=f"Trưởng tộc dòng họ {clan_name} đã chấp thuận cấp quyền xem cây gia phả 4 đời cho bạn.",
            entity_type="LINEAGE_ACCESS_GRANT",
            entity_id=req.id,
            created_at=now,
        )
        db.add(notif)
        db.add(UserNotification(
            notification_id=notif.notification_id,
            user_id=req.grantee_user_id,
            delivered_at=now,
        ))

        # AuditLog
        db.add(AuditLog(
            log_id=uuid.uuid4(),
            clan_id=req.owner_clan_id,
            actor_id=caller.user_id,
            action="lineage_access.approve",
            entity_type="LINEAGE_ACCESS_REQUEST",
            entity_id=req.id,
            new_data={"grantee_user_id": str(req.grantee_user_id), "status": "APPROVED"},
        ))

    elif action == "REJECT":
        if not data.rejection_reason or not data.rejection_reason.strip():
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Vui lòng cung cấp lý do từ chối.")
        req.status = "REJECTED"
        req.reviewed_by = caller.user_id
        req.reviewed_at = now
        req.rejection_reason = data.rejection_reason.strip()
        req.updated_at = now

        # Thông báo tới người bị từ chối
        notif = Notification(
            notification_id=uuid.uuid4(),
            clan_id=req.owner_clan_id,
            type="LINK",
            title=f"Yêu cầu xem gia phả đã bị từ chối",
            body=f"Trưởng tộc dòng họ {clan_name} đã từ chối yêu cầu của bạn. Lý do: {req.rejection_reason}",
            entity_type="LINEAGE_ACCESS_REQUEST",
            entity_id=req.id,
            created_at=now,
        )
        db.add(notif)
        db.add(UserNotification(
            notification_id=notif.notification_id,
            user_id=req.grantee_user_id,
            delivered_at=now,
        ))

        # AuditLog
        db.add(AuditLog(
            log_id=uuid.uuid4(),
            clan_id=req.owner_clan_id,
            actor_id=caller.user_id,
            action="lineage_access.reject",
            entity_type="LINEAGE_ACCESS_REQUEST",
            entity_id=req.id,
            new_data={"rejection_reason": req.rejection_reason, "status": "REJECTED"},
        ))
    else:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Hành động không hợp lệ (APPROVE hoặc REJECT).")

    await db.commit()
    await db.refresh(req)

    anchor_p = (await db.execute(select(Person).where(Person.id == req.anchor_person_id))).scalar_one_or_none()
    grantee_u = (await db.execute(select(User).where(User.user_id == req.grantee_user_id))).scalar_one_or_none()

    return LineageAccessRequestResponse(
        id=req.id,
        owner_clan_id=req.owner_clan_id,
        owner_clan_name=clan_name,
        requester_user_id=req.requester_user_id,
        requester_name=grantee_u.email if grantee_u else "Người yêu cầu",
        anchor_person_id=req.anchor_person_id,
        anchor_person_name=anchor_p.full_name if anchor_p else "Người phối ngẫu",
        grantee_user_id=req.grantee_user_id,
        grantee_name=grantee_u.email if grantee_u else "Người được cấp quyền",
        scope_type=req.scope_type,
        status=req.status,
        reason=req.reason,
        reviewed_by=req.reviewed_by,
        reviewed_at=req.reviewed_at,
        rejection_reason=req.rejection_reason,
        created_at=req.created_at,
        updated_at=req.updated_at,
    )


@router.post("/lineage-access-grants/{grant_id}/revoke", response_model=LineageAccessGrantResponse)
# CHỨC NĂNG: Thu hồi quyền xem nhánh gia phả đã cấp (cập nhật trạng thái REVOKED trong LINEAGE_ACCESS_GRANTS)
async def revoke_lineage_access_grant(
    grant_id: uuid.UUID,
    data: LineageAccessRevokeRequest,
    caller: Caller = Depends(get_caller),
    db: AsyncSession = Depends(get_db),
):
    """
    Trưởng tộc / Quản trị viên thu hồi quyền xem cây gia phả liên họ đã cấp.
    Ngay lập tức, người phối ngẫu sẽ không thể truy cập dữ liệu gia phả 4 đời của dòng họ.
    """
    stmt = select(LineageAccessGrant).where(LineageAccessGrant.id == grant_id)
    grant = (await db.execute(stmt)).scalar_one_or_none()
    if not grant:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Không tìm thấy bản ghi cấp quyền.")

    if not await caller.manages(grant.owner_clan_id):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Bạn không có quyền quản lý dòng họ này.")

    if grant.status != "ACTIVE":
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Quyền này không ở trạng thái kích hoạt.")

    now = datetime.now(timezone.utc)
    clan = (await db.execute(select(Clan).where(Clan.clan_id == grant.owner_clan_id))).scalar_one_or_none()
    clan_name = clan.name if clan else "Dòng họ"

    grant.status = "REVOKED"
    grant.revoked_by = caller.user_id
    grant.revoked_at = now
    grant.revocation_reason = (data.revocation_reason or "Thu hồi bởi Quản trị viên / Trưởng tộc").strip()
    grant.updated_at = now

    # Thông báo thu hồi tới người dùng bị thu hồi quyền
    notif = Notification(
        notification_id=uuid.uuid4(),
        clan_id=grant.owner_clan_id,
        type="LINK",
        title=f"Quyền xem gia phả liên họ đã bị thu hồi",
        body=f"Trưởng tộc dòng họ {clan_name} đã thu hồi quyền xem gia phả của bạn. Lý do: {grant.revocation_reason}",
        entity_type="LINEAGE_ACCESS_REVOKE",
        entity_id=grant.id,
        created_at=now,
    )
    db.add(notif)
    db.add(UserNotification(
        notification_id=notif.notification_id,
        user_id=grant.grantee_user_id,
        delivered_at=now,
    ))

    # Ghi nhận AuditLog
    db.add(AuditLog(
        log_id=uuid.uuid4(),
        clan_id=grant.owner_clan_id,
        actor_id=caller.user_id,
        action="lineage_access.revoke",
        entity_type="LINEAGE_ACCESS_GRANT",
        entity_id=grant.id,
        new_data={
            "grantee_user_id": str(grant.grantee_user_id),
            "revocation_reason": grant.revocation_reason,
            "status": "REVOKED",
        },
    ))

    await db.commit()
    await db.refresh(grant)

    anchor_p = (await db.execute(select(Person).where(Person.id == grant.anchor_person_id))).scalar_one_or_none()
    grantee_u = (await db.execute(select(User).where(User.user_id == grant.grantee_user_id))).scalar_one_or_none()

    return LineageAccessGrantResponse(
        id=grant.id,
        request_id=grant.request_id,
        owner_clan_id=grant.owner_clan_id,
        owner_clan_name=clan_name,
        anchor_person_id=grant.anchor_person_id,
        anchor_person_name=anchor_p.full_name if anchor_p else "Người phối ngẫu",
        grantee_user_id=grant.grantee_user_id,
        grantee_name=grantee_u.email if grantee_u else "Người dùng",
        scope_type=grant.scope_type,
        permission=grant.permission,
        status=grant.status,
        approved_by=grant.approved_by,
        approved_at=grant.approved_at,
        expires_at=grant.expires_at,
        revoked_by=grant.revoked_by,
        revoked_at=grant.revoked_at,
        revocation_reason=grant.revocation_reason,
        created_at=grant.created_at,
        updated_at=grant.updated_at,
    )


@router.get("/lineage-access-grants", response_model=List[LineageAccessGrantResponse])
async def list_lineage_access_grants(
    clan_id: Optional[uuid.UUID] = Query(None, description="Lọc theo dòng họ quản lý"),
    caller: Caller = Depends(get_caller),
    db: AsyncSession = Depends(get_db),
):
    """
    Danh sách các quyền truy cập gia phả đã cấp thuộc các dòng họ do người dùng quản lý.
    """
    managed_clans: list[uuid.UUID] = []
    if clan_id:
        if not await caller.manages(clan_id):
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Bạn không có quyền quản lý dòng họ này.")
        managed_clans = [clan_id]
    else:
        for c in caller.clans:
            if await caller.manages(c):
                managed_clans.append(c)
        if caller.is_sa and not managed_clans:
            all_clans = (await db.execute(select(Clan.clan_id))).scalars().all()
            managed_clans = list(all_clans)

    if not managed_clans:
        return []

    stmt = (
        select(
            LineageAccessGrant,
            Clan.name.label("owner_clan_name"),
            Person.full_name.label("anchor_person_name"),
            User.email.label("grantee_email"),
        )
        .join(Clan, LineageAccessGrant.owner_clan_id == Clan.clan_id)
        .join(Person, LineageAccessGrant.anchor_person_id == Person.id)
        .join(User, LineageAccessGrant.grantee_user_id == User.user_id)
        .where(LineageAccessGrant.owner_clan_id.in_(managed_clans))
        .order_by(LineageAccessGrant.created_at.desc())
    )
    rows = (await db.execute(stmt)).all()
    results = []
    for g, clan_name, anchor_name, grantee_email in rows:
        results.append(
            LineageAccessGrantResponse(
                id=g.id,
                request_id=g.request_id,
                owner_clan_id=g.owner_clan_id,
                owner_clan_name=clan_name,
                anchor_person_id=g.anchor_person_id,
                anchor_person_name=anchor_name,
                grantee_user_id=g.grantee_user_id,
                grantee_name=grantee_email or "Người dùng",
                scope_type=g.scope_type,
                permission=g.permission,
                status=g.status,
                approved_by=g.approved_by,
                approved_at=g.approved_at,
                expires_at=g.expires_at,
                revoked_by=g.revoked_by,
                revoked_at=g.revoked_at,
                revocation_reason=g.revocation_reason,
                created_at=g.created_at,
                updated_at=g.updated_at,
            )
        )
    return results

