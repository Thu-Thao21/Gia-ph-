# ============================================================
# CHỨC NĂNG: MODULE CONTROLLERS/INTER_FAMILY/LINKS_ROUTER.PY
# Thuộc phân hệ: Backend / controllers
# Mục đích: API gửi và phê duyệt yêu cầu liên kết thông gia (liên họ) giữa các dòng họ.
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



@router.get("/link-requests", response_model=List[LinkRequestResponse])
async def list_link_requests(
    caller: Caller = Depends(get_caller),
    repo: InterFamilyRepository = Depends(get_inter_family_repo),
):
    """Lists connection requests sent by or to the caller's clans (SA: all)."""
    requests = await repo.list_requests(clan_ids=caller.scope())
    names = await repo.clan_names(c for r in requests for c in (r.source_clan_id, r.target_clan_id))

    output = []
    for req in requests:
        s_id = str(req.source_clan_id)
        t_id = str(req.target_clan_id)
        
        sp_name = None
        if req.source_person_id:
            sp = await repo.get_person(req.source_person_id)
            if sp:
                sp_name = sp.full_name
        tp_name = None
        if req.target_person_id:
            tp = await repo.get_person(req.target_person_id)
            if tp:
                tp_name = tp.full_name

        output.append(
            LinkRequestResponse(
                id=str(req.id),
                sourceFamilyId=s_id,
                sourceFamilyName=names.get(s_id, "Dòng họ nguồn"),
                targetFamilyId=t_id,
                targetFamilyName=names.get(t_id, "Dòng họ đích"),
                connectionType=getattr(req, "connection_type", "IN_LAW"),
                sourcePersonId=str(req.source_person_id) if req.source_person_id else None,
                targetPersonId=str(req.target_person_id) if req.target_person_id else None,
                sourcePersonName=sp_name,
                targetPersonName=tp_name,
                status=req.status,
                message=req.message,
                createdAt=req.created_at or datetime.now(timezone.utc),
            )
        )
    return output


@router.post("/link-requests", status_code=status.HTTP_201_CREATED, response_model=LinkRequestResponse)
# CHỨC NĂNG: Gửi yêu cầu liên kết liên họ (thông gia) từ dòng họ nguồn sang dòng họ đích
async def create_link_request(
    data: LinkRequestCreate,
    caller: Caller = Depends(get_caller),
    db: AsyncSession = Depends(get_db),
    repo: InterFamilyRepository = Depends(get_inter_family_repo),
):
    """Sends a connection request (FR-BO-53) FROM a clan the caller manages."""
    if data.source_family_id is not None:
        source_id = _uuid(data.source_family_id, "Source family")
        if not caller.involved(source_id):
            raise _not_found("Dòng họ nguồn không tồn tại trong danh sách của bạn")
        is_manager = await caller.manages(source_id)
        is_self_source_person = False
        if not is_manager and data.source_person_id:
            src_p_id = _uuid(data.source_person_id, "Source person")
            stmt_user_person = select(PersonAccountLink).where(
                PersonAccountLink.user_id == caller.user_id,
                PersonAccountLink.person_id == src_p_id,
                PersonAccountLink.status == "ACTIVE"
            )
            up = (await db.execute(stmt_user_person)).scalar_one_or_none()
            if up:
                is_self_source_person = True

        if not is_manager and not is_self_source_person:
            raise _forbidden("Chỉ Trưởng tộc / Quản trị viên hoặc thành viên kết hôn liên họ mới có quyền gửi yêu cầu")
    else:
        managed = [c for c in sorted(caller.clans, key=str) if await caller.manages(c)]
        if len(managed) == 1:
            source_id = managed[0]
        elif len(caller.clans) == 1:
            source_id = list(caller.clans)[0]
        else:
            raise HTTPException(
                status_code=422,
                detail="sourceFamilyId là bắt buộc (chỉ định dòng họ gửi yêu cầu)",
            )

    source_clan = await repo.get_clan(source_id)
    target_id = _uuid(data.target_family_id, "Target family")
    target_clan = await repo.get_clan(target_id)
    if source_clan is None or source_clan.status != "ACTIVE":
        raise _not_found("Dòng họ gửi không tồn tại hoặc đã ngừng hoạt động")
    if target_clan is None or target_clan.status != "ACTIVE":
        raise _not_found("Dòng họ nhận không tồn tại hoặc đã ngừng hoạt động")
    if target_id == source_id:
        raise HTTPException(status_code=422, detail="Một dòng họ không thể tự gửi yêu cầu liên họ tới chính mình")

    # Symmetric Check 1: Check existing ACTIVE link between both clans
    active_link = await repo.find_active_link_between(source_id, target_id)
    if active_link:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Hai dòng họ này đã có liên kết liên họ đang hoạt động.",
        )

    # Symmetric Check 2: Check existing PENDING request between both clans
    pending_req = await repo.find_pending_request_between(source_id, target_id)
    if pending_req:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Đã có yêu cầu liên họ đang chờ duyệt giữa hai dòng họ này. Vui lòng kiểm tra danh sách yêu cầu.",
        )

    conn_type = (data.connection_type or "IN_LAW").upper()
    if conn_type not in ["IN_LAW", "ANCESTRAL", "ALLIED"]:
        raise HTTPException(status_code=422, detail="Loại liên kết không hợp lệ. Phải là IN_LAW, ANCESTRAL hoặc ALLIED.")

    # Person validation
    person_ids: dict[str, Optional[uuid.UUID]] = {"sourcePersonId": None, "targetPersonId": None}
    source_person_obj = None
    target_person_obj = None

    if conn_type == "IN_LAW":
        if not data.source_person_id:
            raise HTTPException(
                status_code=422,
                detail="Liên kết thông gia (IN_LAW) bắt buộc phải chọn thành viên đại diện từ dòng họ gửi.",
            )
        source_person_obj = await repo.get_person(_uuid(data.source_person_id, "Source person"))
        if not source_person_obj or source_person_obj.family_id != source_id:
            raise HTTPException(
                status_code=422,
                detail="Thành viên nguồn không tồn tại hoặc không thuộc dòng họ gửi yêu cầu.",
            )
        person_ids["sourcePersonId"] = source_person_obj.id

        if data.target_person_id:
            target_person_obj = await repo.get_person(_uuid(data.target_person_id, "Target person"))
            if not target_person_obj or target_person_obj.family_id != target_id:
                raise HTTPException(
                    status_code=422,
                    detail="Thành viên đích không tồn tại hoặc không thuộc dòng họ nhận yêu cầu.",
                )
            person_ids["targetPersonId"] = target_person_obj.id
        elif data.declared_spouse_info or (data.message and "[Khai báo người phối ngẫu" in data.message):
            # Người phối ngẫu chưa có hồ sơ Person trên cây phả hệ họ đối tác
            person_ids["targetPersonId"] = None
        else:
            raise HTTPException(
                status_code=422,
                detail="Liên kết thông gia (IN_LAW) bắt buộc chọn thành viên đối tác hoặc khai báo thông tin người phối ngẫu chưa có hồ sơ.",
            )
    else:
        # ANCESTRAL or ALLIED: person pairs are optional
        if data.source_person_id:
            p = await repo.get_person(_uuid(data.source_person_id, "Source person"))
            if p and p.family_id == source_id:
                person_ids["sourcePersonId"] = p.id
                source_person_obj = p
        if data.target_person_id:
            p = await repo.get_person(_uuid(data.target_person_id, "Target person"))
            if p and p.family_id == target_id:
                person_ids["targetPersonId"] = p.id
                target_person_obj = p

    req_msg = data.message or ""
    if data.declared_spouse_info:
        dsp = data.declared_spouse_info
        role_label = "Chồng" if dsp.get("gender") == "male" else "Vợ"
        dsp_text = f"[Khai báo hồ sơ hôn phối: {dsp.get('fullName', '')} ({role_label})"
        if dsp.get("birthYear"):
            dsp_text += f", Năm sinh: {dsp.get('birthYear')}"
        if dsp.get("parentsInClan"):
            dsp_text += f", Cha/Mẹ họ đối tác: {dsp.get('parentsInClan')}"
        dsp_text += "]"
        req_msg = f"{dsp_text} {req_msg}".strip()

    req = InterClanRequest(
        id=uuid.uuid4(),
        source_clan_id=source_id,
        target_clan_id=target_id,
        connection_type=conn_type,
        requester_id=caller.user_id,
        source_person_id=person_ids["sourcePersonId"],
        target_person_id=person_ids["targetPersonId"],
        message=req_msg or None,
        status="PENDING",
    )
    repo.add(req)
    await repo.flush()

    # Send in-app notification to target clan admins
    now = datetime.now(timezone.utc)
    target_admin_uids = await get_clan_admin_user_ids(db, target_id)
    conn_label = "Thông gia" if conn_type == "IN_LAW" else ("Cùng tổ tiên" if conn_type == "ANCESTRAL" else "Hợp tác / Giao hảo")
    if target_admin_uids:
        msg_detail = f" Lời nhắn: '{data.message}'." if data.message else ""
        notif = Notification(
            notification_id=uuid.uuid4(),
            clan_id=target_id,
            type="LINK",
            title=f"Yêu cầu liên họ mới từ {source_clan.name}",
            body=f"Dòng họ {source_clan.name} đã gửi lời mời liên họ loại '{conn_label}'.{msg_detail} Vui lòng xem xét và phê duyệt.",
            entity_type="LINK_REQUEST",
            sender_name=getattr(caller.account, "display_name", None) or ("Trưởng tộc " + source_clan.name if (await caller.manages(source_id)) else "Thành viên " + source_clan.name),
            sender_role="Trưởng tộc" if (await caller.manages(source_id)) else "Thành viên",
            target_audience="admin",
            priority="high",
            channels={"inApp": True, "email": False, "push": False},
            created_at=now,
        )
        db.add(notif)
        await db.flush()
        for tuid in target_admin_uids:
            db.add(UserNotification(
                notification_id=notif.notification_id,
                user_id=tuid,
                delivered_at=now,
            ))

    await repo.commit()

    return LinkRequestResponse(
        id=str(req.id),
        sourceFamilyId=str(req.source_clan_id),
        sourceFamilyName=source_clan.name,
        targetFamilyId=str(req.target_clan_id),
        targetFamilyName=target_clan.name,
        connectionType=req.connection_type,
        sourcePersonId=str(req.source_person_id) if req.source_person_id else None,
        targetPersonId=str(req.target_person_id) if req.target_person_id else None,
        sourcePersonName=source_person_obj.full_name if source_person_obj else None,
        targetPersonName=target_person_obj.full_name if target_person_obj else None,
        status=req.status,
        message=req.message,
        createdAt=req.created_at or now,
    )


@router.post("/link-requests/{request_id}/review")
# CHỨC NĂNG: Phê duyệt hoặc từ chối yêu cầu liên kết liên họ và tạo bản ghi INTER_CLAN_LINKS khi duyệt
async def review_link_request(
    request_id: str,
    data: LinkRequestReview,
    caller: Caller = Depends(get_caller),
    db: AsyncSession = Depends(get_db),
    repo: InterFamilyRepository = Depends(get_inter_family_repo),
):
    """Approves or rejects a request (FR-BO-54): manage the TARGET clan."""
    req = await repo.get_request(_uuid(request_id, "Request"))
    if not req or not caller.involved(req.source_clan_id, req.target_clan_id):
        raise _not_found("Yêu cầu liên họ không tồn tại")

    # RBAC & Anti-Self-Approval:
    # Caller must manage the target clan
    if not await caller.manages(req.target_clan_id):
        raise _forbidden("Chỉ Trưởng tộc / Quản trị viên của dòng họ nhận mới có quyền phê duyệt yêu cầu này.")

    # Prevent self-approval: caller cannot approve if they only represent source clan
    if req.source_clan_id == req.target_clan_id:
        raise _forbidden("Không thể tự duyệt yêu cầu của cùng một dòng họ.")

    if req.status != "PENDING":
        raise HTTPException(status_code=400, detail=f"Yêu cầu này đã được xử lý trước đó ({req.status})")

    now = datetime.now(timezone.utc)
    action = data.action.upper()

    try:
        source_admin_uids = await get_clan_admin_user_ids(db, req.source_clan_id)
        target_clan = await repo.get_clan(req.target_clan_id)
        target_clan_name = target_clan.name if target_clan else "Dòng họ nhận"

        if action == "APPROVE":
            # Check duplicate active link once more
            existing_link = await repo.find_active_link_between(req.source_clan_id, req.target_clan_id)
            if existing_link:
                raise HTTPException(status_code=409, detail="Hai dòng họ đã có liên kết đang hoạt động.")

            req.status = "APPROVED"
            req.reviewed_by = caller.user_id
            req.reviewed_at = now

            # Create active InterClanLink
            link = InterClanLink(
                id=uuid.uuid4(),
                request_id=req.id,
                clan_a_id=req.source_clan_id,
                clan_b_id=req.target_clan_id,
                connection_type=getattr(req, "connection_type", "IN_LAW"),
                status="ACTIVE",
                linked_at=now,
            )
            repo.add(link)
            await repo.flush()

            # Create default InterClanSharedPolicy for both clans atomically
            for owner in (req.source_clan_id, req.target_clan_id):
                repo.add(
                    InterClanSharedPolicy(
                        id=uuid.uuid4(),
                        link_id=link.id,
                        owner_clan_id=owner,
                        data_scope="BASIC",
                        allowed_fields=dict(DEFAULT_ALLOWED_FIELDS),
                        visibility="INTER_FAMILY",
                        can_export=False,
                        updated_by=caller.user_id,
                    )
                )

            # If this is an IN_LAW link with a verified person pair, record the verified person mapping
            if req.source_person_id and req.target_person_id:
                repo.add(
                    InterClanPersonMapping(
                        id=uuid.uuid4(),
                        link_id=link.id,
                        clan_a_id=link.clan_a_id,
                        person_a_id=req.source_person_id,
                        clan_b_id=link.clan_b_id,
                        person_b_id=req.target_person_id,
                        relationship_type="SPOUSE",
                        status="VERIFIED",
                        requested_by=req.requester_id,
                        requested_clan_id=req.source_clan_id,
                        verified_by=caller.user_id,
                        verified_at=now,
                        notes="Khởi tạo tự động từ cặp thông gia khi phê duyệt liên kết liên họ",
                    )
                )

            # In-app notification to source clan admins
            if source_admin_uids:
                notif = Notification(
                    notification_id=uuid.uuid4(),
                    clan_id=req.source_clan_id,
                    type="LINK",
                    title="Yêu cầu liên họ đã được chấp thuận",
                    body=f"Dòng họ {target_clan_name} đã chấp thuận lời mời liên họ. Hai dòng tộc hiện đã chính thức kết nối.",
                    entity_type="LINK_REQUEST",
                    sender_name=getattr(caller.account, "display_name", None) or "Trưởng tộc " + target_clan_name,
                    sender_role="Trưởng tộc",
                    target_audience="admin",
                    priority="high",
                    channels={"inApp": True, "email": False, "push": False},
                    created_at=now,
                )
                db.add(notif)
                await db.flush()
                for suid in source_admin_uids:
                    db.add(UserNotification(
                        notification_id=notif.notification_id,
                        user_id=suid,
                        delivered_at=now,
                    ))

            await repo.commit()
            return {"status": "APPROVED", "link_id": str(link.id)}

        elif action == "REJECT":
            req.status = "REJECTED"
            req.reviewed_by = caller.user_id
            req.reviewed_at = now

            # In-app notification to source clan admins
            if source_admin_uids:
                reason_txt = f" Lý do: '{data.reason}'." if data.reason else ""
                notif = Notification(
                    notification_id=uuid.uuid4(),
                    clan_id=req.source_clan_id,
                    type="LINK",
                    title="Yêu cầu liên họ đã bị từ chối",
                    body=f"Dòng họ {target_clan_name} đã từ chối yêu cầu liên họ.{reason_txt}",
                    entity_type="LINK_REQUEST",
                    sender_name=getattr(caller.account, "display_name", None) or "Trưởng tộc " + target_clan_name,
                    sender_role="Trưởng tộc",
                    target_audience="admin",
                    priority="normal",
                    channels={"inApp": True, "email": False, "push": False},
                    created_at=now,
                )
                db.add(notif)
                await db.flush()
                for suid in source_admin_uids:
                    db.add(UserNotification(
                        notification_id=notif.notification_id,
                        user_id=suid,
                        delivered_at=now,
                    ))

            await repo.commit()
            return {"status": "REJECTED"}

        else:
            raise HTTPException(status_code=400, detail="Invalid review action. Must be APPROVE or REJECT.")
    except Exception:
        await repo.rollback()
        raise


