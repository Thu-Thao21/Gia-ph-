# ============================================================
# CHỨC NĂNG: MODULE CONTROLLERS/INTER_FAMILY/LINEAGE_ROUTER.PY
# Thuộc phân hệ: Backend / controllers
# Mục đích: API duyệt ánh xạ thành viên trùng khớp giữa hai dòng họ liên kết.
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


async def serialize_person_mapping(
    mapping: InterClanPersonMapping, repo: InterFamilyRepository
) -> PersonMappingResponse:
    clan_names = await repo.clan_names([mapping.clan_a_id, mapping.clan_b_id])
    p_a = await repo.get_person(mapping.person_a_id)
    p_b = await repo.get_person(mapping.person_b_id)
    return PersonMappingResponse(
        id=str(mapping.id),
        link_id=str(mapping.link_id),
        clan_a_id=str(mapping.clan_a_id),
        clan_a_name=clan_names.get(str(mapping.clan_a_id), "Dòng họ"),
        person_a_id=str(mapping.person_a_id),
        person_a_name=p_a.full_name if p_a else "Thành viên",
        person_a_gender=p_a.gender if p_a else None,
        clan_b_id=str(mapping.clan_b_id),
        clan_b_name=clan_names.get(str(mapping.clan_b_id), "Dòng họ"),
        person_b_id=str(mapping.person_b_id),
        person_b_name=p_b.full_name if p_b else "Thành viên",
        person_b_gender=p_b.gender if p_b else None,
        relationship_type=mapping.relationship_type,
        status=mapping.status,
        requested_by=str(mapping.requested_by) if mapping.requested_by else None,
        requested_clan_id=str(mapping.requested_clan_id),
        verified_by=str(mapping.verified_by) if mapping.verified_by else None,
        verified_at=mapping.verified_at,
        review_notes=mapping.review_notes,
        notes=mapping.notes,
        created_at=mapping.created_at,
    )


@router.get("/links/{link_id}/person-mappings", response_model=List[PersonMappingResponse])
async def list_person_mappings(
    link_id: str,
    caller: Caller = Depends(get_caller),
    repo: InterFamilyRepository = Depends(get_inter_family_repo),
):
    link_uuid = _uuid(link_id, "link_id")
    link = await repo.get_link(link_uuid)
    if not link:
        raise _not_found("Liên kết liên họ không tồn tại.")
    if caller.scope() is not None and not (caller.scope() & {link.clan_a_id, link.clan_b_id}):
        raise _forbidden("Không có quyền xem thông tin liên kết của dòng họ này.")

    mappings = await repo.list_person_mappings(link_uuid)
    return [await serialize_person_mapping(m, repo) for m in mappings]


@router.post("/links/{link_id}/person-mappings", status_code=status.HTTP_201_CREATED, response_model=PersonMappingResponse)
async def create_person_mapping(
    link_id: str,
    data: PersonMappingCreate,
    caller: Caller = Depends(get_caller),
    repo: InterFamilyRepository = Depends(get_inter_family_repo),
    db: AsyncSession = Depends(get_db),
):
    link_uuid = _uuid(link_id, "link_id")
    link = await repo.get_link(link_uuid)
    if not link or link.status != "ACTIVE":
        raise _bad_request("Liên kết không tồn tại hoặc không ở trạng thái ACTIVE.")
    if link.connection_type != "IN_LAW":
        raise _bad_request("Chỉ liên kết loại Thông gia (IN_LAW) mới hỗ trợ ánh xạ cặp Person.")

    # Determine caller's clan in this link
    manages_a = await caller.manages(link.clan_a_id)
    manages_b = await caller.manages(link.clan_b_id)
    if not (manages_a or manages_b):
        raise _forbidden("Chỉ Trưởng tộc hoặc Family Admin của dòng họ trong liên kết mới có quyền đề xuất ánh xạ Person.")

    source_clan_id = link.clan_a_id if manages_a else link.clan_b_id
    target_clan_id = link.clan_b_id if manages_a else link.clan_a_id

    source_p_uuid = _uuid(data.source_person_id, "source_person_id")
    target_p_uuid = _uuid(data.target_person_id, "target_person_id")

    source_p = await repo.get_person(source_p_uuid)
    if not source_p or source_p.family_id != source_clan_id:
        raise _bad_request("Thành viên thứ nhất không tồn tại hoặc không thuộc dòng họ của bạn.")

    target_p = await repo.get_person(target_p_uuid)
    if not target_p or target_p.family_id != target_clan_id:
        raise _bad_request("Thành viên thứ hai không tồn tại hoặc không thuộc dòng họ đối tác.")

    # Check for symmetric duplicate mapping
    existing = await repo.find_person_mapping_between(source_p_uuid, target_p_uuid)
    if existing:
        if existing.status == "VERIFIED":
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Cặp thành viên thông gia này đã được xác minh trước đó.",
            )
        elif existing.status == "PENDING":
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Đã có yêu cầu xác minh đang chờ xử lý cho cặp thành viên này.",
            )

    now = datetime.now(timezone.utc)
    mapping = InterClanPersonMapping(
        id=uuid.uuid4(),
        link_id=link.id,
        clan_a_id=source_clan_id,
        person_a_id=source_p_uuid,
        clan_b_id=target_clan_id,
        person_b_id=target_p_uuid,
        relationship_type=data.relationship_type or "SPOUSE",
        status="PENDING",
        requested_by=caller.user_id,
        requested_clan_id=source_clan_id,
        notes=data.notes,
        created_at=now,
    )
    repo.add(mapping)
    await repo.flush()

    # Fan out in-app notification to target clan admins
    target_admins = await get_clan_admin_user_ids(db, target_clan_id)
    source_clan_names = await repo.clan_names([source_clan_id])
    s_clan_name = source_clan_names.get(str(source_clan_id), "Dòng họ đối tác")
    if target_admins:
        notif = Notification(
            notification_id=uuid.uuid4(),
            clan_id=target_clan_id,
            type="LINK",
            title=f"Đề xuất xác minh thông gia mới từ {s_clan_name}",
            body=f"Dòng họ {s_clan_name} đề xuất xác minh cặp thông gia: {source_p.full_name} ⟷ {target_p.full_name}. Vui lòng xác nhận chính danh.",
            entity_type="PERSON_MAPPING",
            sender_name=getattr(caller.account, "display_name", None) or "Trưởng tộc " + s_clan_name,
            sender_role="Trưởng tộc",
            target_audience="admin",
            priority="high",
            channels={"inApp": True, "email": False, "push": False},
            created_at=now,
        )
        db.add(notif)
        await db.flush()
        for tuid in target_admins:
            db.add(UserNotification(
                notification_id=notif.notification_id,
                user_id=tuid,
                delivered_at=now,
            ))

    await repo.commit()
    return await serialize_person_mapping(mapping, repo)


@router.post("/person-mappings/{mapping_id}/review", response_model=PersonMappingResponse)
# CHỨC NĂNG: Phê duyệt hoặc từ chối ánh xạ thành viên giữa 2 dòng họ (INTER_CLAN_PERSON_MAPPINGS)
async def review_person_mapping(
    mapping_id: str,
    data: PersonMappingReview,
    caller: Caller = Depends(get_caller),
    repo: InterFamilyRepository = Depends(get_inter_family_repo),
    db: AsyncSession = Depends(get_db),
):
    mapping_uuid = _uuid(mapping_id, "mapping_id")
    mapping = await repo.get_person_mapping(mapping_uuid)
    if not mapping:
        raise _not_found("Yêu cầu xác minh cặp thông gia không tồn tại.")
    if mapping.status != "PENDING":
        raise _bad_request(f"Yêu cầu này đã được xử lý (trạng thái: {mapping.status}).")

    # Receiving clan is the clan in the link that did NOT create the request
    target_clan_id = mapping.clan_b_id if mapping.requested_clan_id == mapping.clan_a_id else mapping.clan_a_id
    if not await caller.manages(target_clan_id):
        raise _forbidden("Chỉ Trưởng tộc hoặc Family Admin của dòng họ nhận mới có quyền phê duyệt xác minh hồ sơ này.")

    now = datetime.now(timezone.utc)
    act = data.action.strip().upper()
    if act == "VERIFY":
        mapping.status = "VERIFIED"
        mapping.verified_by = caller.user_id
        mapping.verified_at = now
        mapping.review_notes = data.notes
    elif act == "REJECT":
        mapping.status = "REJECTED"
        mapping.verified_by = caller.user_id
        mapping.verified_at = now
        mapping.review_notes = data.notes
    else:
        raise _bad_request("Hành động không hợp lệ (chỉ chấp nhận 'VERIFY' hoặc 'REJECT').")

    # In-app notification to requesting clan admins
    req_admins = await get_clan_admin_user_ids(db, mapping.requested_clan_id)
    t_clan_names = await repo.clan_names([target_clan_id])
    t_name = t_clan_names.get(str(target_clan_id), "Dòng họ đối tác")
    p_a = await repo.get_person(mapping.person_a_id)
    p_b = await repo.get_person(mapping.person_b_id)
    p_names = f"{p_a.full_name if p_a else 'Thành viên'} ⟷ {p_b.full_name if p_b else 'Thành viên'}"

    if req_admins:
        title = "Hồ sơ thông gia đã được xác minh" if act == "VERIFY" else "Đề xuất thông gia đã bị từ chối"
        verdict = "chấp thuận xác nhận chính danh" if act == "VERIFY" else "từ chối xác nhận"
        notif = Notification(
            notification_id=uuid.uuid4(),
            clan_id=mapping.requested_clan_id,
            type="LINK",
            title=title,
            body=f"Dòng họ {t_name} đã {verdict} cho cặp thông gia {p_names}. {data.notes or ''}",
            entity_type="PERSON_MAPPING",
            sender_name=getattr(caller.account, "display_name", None) or "Trưởng tộc " + t_name,
            sender_role="Trưởng tộc",
            target_audience="admin",
            priority="normal",
            channels={"inApp": True, "email": False, "push": False},
            created_at=now,
        )
        db.add(notif)
        await db.flush()
        for r_uid in req_admins:
            db.add(UserNotification(
                notification_id=notif.notification_id,
                user_id=r_uid,
                delivered_at=now,
            ))

    await repo.commit()
    return await serialize_person_mapping(mapping, repo)


@router.post("/person-mappings/{mapping_id}/revoke")
async def revoke_person_mapping(
    mapping_id: str,
    data: PersonMappingRevoke,
    caller: Caller = Depends(get_caller),
    repo: InterFamilyRepository = Depends(get_inter_family_repo),
    db: AsyncSession = Depends(get_db),
):
    mapping_uuid = _uuid(mapping_id, "mapping_id")
    mapping = await repo.get_person_mapping(mapping_uuid)
    if not mapping:
        raise _not_found("Hồ sơ ánh xạ không tồn tại.")
    if mapping.status != "VERIFIED":
        raise _bad_request("Chỉ có thể thu hồi liên kết đối với hồ sơ đã xác minh (VERIFIED).")

    manages_a = await caller.manages(mapping.clan_a_id)
    manages_b = await caller.manages(mapping.clan_b_id)
    if not (manages_a or manages_b):
        raise _forbidden("Không có quyền thu hồi liên kết của hồ sơ này.")

    now = datetime.now(timezone.utc)
    mapping.status = "REVOKED"
    mapping.review_notes = data.reason

    # Tự động thu hồi quyền xem gia phả liên họ khi quan hệ hôn nhân liên họ bị thu hồi / ly hôn
    stmt_grants = select(LineageAccessGrant).where(
        LineageAccessGrant.status == "ACTIVE",
        LineageAccessGrant.anchor_person_id.in_([mapping.person_a_id, mapping.person_b_id]),
    )
    active_grants = (await db.execute(stmt_grants)).scalars().all()
    for g in active_grants:
        g.status = "REVOKED"
        g.revoked_by = caller.user_id
        g.revoked_at = now
        g.revocation_reason = f"Quan hệ hôn nhân liên họ đã bị thu hồi / ly hôn: {data.reason or 'Không có lý do'}"
        g.updated_at = now
        db.add(AuditLog(
            log_id=uuid.uuid4(),
            clan_id=g.owner_clan_id,
            actor_id=caller.user_id,
            action="lineage_access.revoke_on_divorce",
            entity_type="LINEAGE_ACCESS_GRANT",
            entity_id=g.id,
            new_data={"reason": g.revocation_reason, "mapping_id": str(mapping.id)},
        ))

    await repo.commit()
    return {"status": "REVOKED", "mapping_id": str(mapping.id)}



