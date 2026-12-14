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


@router.get("/inlaw-marriages")
async def list_inlaw_marriages(
    clan_id: Optional[str] = Query(None),
    caller: Caller = Depends(get_caller),
    db: AsyncSession = Depends(get_db),
):
    """Returns in-law marriages from internal relationships and verified inter-clan person mappings."""
    try:
        user_clan_ids = caller.clans
        filter_clan_uuid = uuid.UUID(clan_id) if clan_id else None

        # 1. Internal clan spouse relationships
        stmt = text("""
            SELECT 
                r.relationship_id,
                p1.person_id as p1_id,
                p1.full_name as p1_name,
                p1.gender as p1_gender,
                p1.birth_date as p1_birth_date,
                l1.user_id as p1_user_id,
                c1.name as c1_name,
                c1.clan_id as c1_id,
                p2.person_id as p2_id,
                p2.full_name as p2_name,
                p2.gender as p2_gender,
                p2.birth_date as p2_birth_date,
                l2.user_id as p2_user_id,
                c2.name as c2_name,
                c2.clan_id as c2_id,
                r.started_on,
                r.created_at
            FROM relationships r
            JOIN persons p1 ON r.from_person_id = p1.person_id
            LEFT JOIN person_account_links l1 ON p1.person_id = l1.person_id AND l1.status = 'ACTIVE'
            JOIN clans c1 ON p1.clan_id = c1.clan_id
            JOIN persons p2 ON r.to_person_id = p2.person_id
            LEFT JOIN person_account_links l2 ON p2.person_id = l2.person_id AND l2.status = 'ACTIVE'
            JOIN clans c2 ON p2.clan_id = c2.clan_id
            WHERE r.relationship_type = 'SPOUSE'
              AND r.status = 'ACTIVE'
        """)
        res = await db.execute(stmt)
        marriages = []
        for row in res.fetchall():
            rel_id, p1_id, p1_name, p1_gender, p1_bdate, p1_uid, c1_name, c1_id, p2_id, p2_name, p2_gender, p2_bdate, p2_uid, c2_name, c2_id, started_on, created_at = row
            
            if filter_clan_uuid:
                if c1_id != filter_clan_uuid and c2_id != filter_clan_uuid:
                    continue
            elif not caller.is_sa and user_clan_ids:
                if c1_id not in user_clan_ids and c2_id not in user_clan_ids:
                    continue

            if str(p2_gender).upper() == "MALE" or str(p1_gender).upper() == "FEMALE":
                husband_name, husband_family = p2_name, c2_name
                husband_id, husband_clan_id = p2_id, c1_id
                husband_bdate, husband_uid = p2_bdate, p2_uid
                wife_name, wife_family = p1_name, c1_name
                wife_id, wife_clan_id = p1_id, c1_id
                wife_bdate, wife_uid = p1_bdate, p1_uid
            else:
                husband_name, husband_family = p1_name, c1_name
                husband_id, husband_clan_id = p1_id, c1_id
                husband_bdate, husband_uid = p1_bdate, p1_uid
                wife_name, wife_family = p2_name, c2_name
                wife_id, wife_clan_id = p2_id, c2_id
                wife_bdate, wife_uid = p2_bdate, p2_uid

            date_str = str(started_on) if started_on else (created_at.strftime("%d/%m/%Y") if created_at else None)
            
            marriages.append({
                "id": str(rel_id),
                "husbandName": husband_name,
                "husbandFamily": husband_family,
                "husbandPersonId": str(husband_id),
                "husbandClanId": str(husband_clan_id),
                "husbandBirthDate": str(husband_bdate) if husband_bdate else None,
                "husbandOccupation": "Kinh doanh / Quản trị",
                "husbandUserId": str(husband_uid) if husband_uid else None,
                "wifeName": wife_name,
                "wifeFamily": wife_family,
                "wifePersonId": str(wife_id),
                "wifeClanId": str(wife_clan_id),
                "wifeBirthDate": str(wife_bdate) if wife_bdate else None,
                "wifeOccupation": "Kinh doanh / Quản trị",
                "wifeUserId": str(wife_uid) if wife_uid else None,
                "marriageDate": date_str,
                "isCrossClan": False,
                "notes": f"Hôn nhân kết nối {husband_family} và {wife_family}" if c1_id != c2_id else "Nội tộc dòng họ",
            })

        # 2. Cross-clan verified in-law mappings
        cross_stmt = text("""
            SELECT 
                m.mapping_id,
                p1.person_id as p1_id,
                p1.full_name as p1_name,
                p1.gender as p1_gender,
                p1.birth_date as p1_birth_date,
                l1.user_id as p1_user_id,
                c1.name as c1_name,
                c1.clan_id as c1_id,
                p2.person_id as p2_id,
                p2.full_name as p2_name,
                p2.gender as p2_gender,
                p2.birth_date as p2_birth_date,
                l2.user_id as p2_user_id,
                c2.name as c2_name,
                c2.clan_id as c2_id,
                m.created_at,
                m.notes,
                m.link_id
            FROM inter_clan_person_mappings m
            JOIN persons p1 ON m.person_a_id = p1.person_id
            LEFT JOIN person_account_links l1 ON p1.person_id = l1.person_id AND l1.status = 'ACTIVE'
            JOIN clans c1 ON m.clan_a_id = c1.clan_id
            JOIN persons p2 ON m.person_b_id = p2.person_id
            LEFT JOIN person_account_links l2 ON p2.person_id = l2.person_id AND l2.status = 'ACTIVE'
            JOIN clans c2 ON m.clan_b_id = c2.clan_id
            WHERE m.status = 'VERIFIED'
        """)
        cross_res = await db.execute(cross_stmt)
        for row in cross_res.fetchall():
            map_id, p1_id, p1_name, p1_gender, p1_bdate, p1_uid, c1_name, c1_id, p2_id, p2_name, p2_gender, p2_bdate, p2_uid, c2_name, c2_id, created_at, notes, link_id = row
            
            if filter_clan_uuid:
                if c1_id != filter_clan_uuid and c2_id != filter_clan_uuid:
                    continue
            elif not caller.is_sa and user_clan_ids:
                if c1_id not in user_clan_ids and c2_id not in user_clan_ids:
                    continue

            if str(p2_gender).upper() == "MALE" or str(p1_gender).upper() == "FEMALE":
                husband_name, husband_family = p2_name, c2_name
                husband_id, husband_clan_id = p2_id, c2_id
                husband_bdate, husband_uid = p2_bdate, p2_uid
                wife_name, wife_family = p1_name, c1_name
                wife_id, wife_clan_id = p1_id, c1_id
                wife_bdate, wife_uid = p1_bdate, p1_uid
            else:
                husband_name, husband_family = p1_name, c1_name
                husband_id, husband_clan_id = p1_id, c1_id
                husband_bdate, husband_uid = p1_bdate, p1_uid
                wife_name, wife_family = p2_name, c2_name
                wife_id, wife_clan_id = p2_id, c2_id
                wife_bdate, wife_uid = p2_bdate, p2_uid

            date_str = created_at.strftime("%d/%m/%Y") if created_at else None
            marriages.append({
                "id": str(map_id),
                "husbandName": husband_name,
                "husbandFamily": husband_family,
                "husbandPersonId": str(husband_id),
                "husbandClanId": str(husband_clan_id),
                "husbandBirthDate": str(husband_bdate) if husband_bdate else None,
                "husbandOccupation": "Kinh doanh / Quản trị",
                "husbandUserId": str(husband_uid) if husband_uid else None,
                "wifeName": wife_name,
                "wifeFamily": wife_family,
                "wifePersonId": str(wife_id),
                "wifeClanId": str(wife_clan_id),
                "wifeBirthDate": str(wife_bdate) if wife_bdate else None,
                "wifeOccupation": "Kinh doanh / Quản trị",
                "wifeUserId": str(wife_uid) if wife_uid else None,
                "marriageDate": date_str,
                "isCrossClan": True,
                "linkId": str(link_id),
                "notes": notes or f"Hôn nhân thông gia: {husband_family} kết duyên cùng {wife_family}",
            })

        return marriages
    except Exception as e:
        logger.error(f"Error fetching inlaw marriages: {e}")
        return []




@router.get("/clans/{target_clan_id}/candidate-members")
async def get_candidate_members(
    target_clan_id: uuid.UUID,
    caller: Caller = Depends(get_caller),
    db: AsyncSession = Depends(get_db),
):
    """
    Trả về danh sách thành viên cơ bản của dòng họ đối tác
    phục vụ lựa chọn dâu/rể khi thiết lập liên kết dòng họ hoặc ghép cặp thông gia.
    Chỉ trả về các trường công khai tối thiểu (id, full_name, gender, generation_no, is_living).
    """
    stmt = (
        select(Person)
        .where(
            Person.family_id == target_clan_id,
            Person.status == "ACTIVE"
        )
        .order_by(Person.generation, Person.full_name)
    )
    res = await db.execute(stmt)
    persons = res.scalars().all()
    return [
        {
            "id": str(p.id),
            "fullName": p.full_name,
            "gender": (p.gender or "OTHER").lower(),
            "generation": p.generation or 1,
            "isLiving": p.is_alive if p.is_alive is not None else True,
        }
        for p in persons
    ]


# ==============================================================================
# MARRIAGE INVITATIONS (Lời mời kết nối hôn phối liên họ giữa hai Member)
# ==============================================================================


@router.post("/marriage-invitations", response_model=MarriageInvitationResponse)
async def create_marriage_invitation(
    data: MarriageInvitationCreate,
    caller: Caller = Depends(get_caller),
    db: AsyncSession = Depends(get_db),
):
    """
    Member gửi lời mời kết nối hôn phối liên họ đến Member thuộc dòng họ đối tác.
    Quy trình:
    1. Người gửi phải có hồ sơ Person liên kết ACTIVE.
    2. Người nhận phải là Person thuộc dòng họ khác (liên họ).
    3. Trạng thái khởi tạo: AWAITING_SPOUSE_CONFIRMATION (Chờ đối phương xác nhận).
    4. Gửi Notification đến người phối ngẫu và ghi AuditLog.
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
    sender_person = res_link[1]
    sender_clan_id = sender_person.family_id

    # 2. Tìm Person của người phối ngẫu
    target_p = (await db.execute(select(Person).where(Person.id == data.target_person_id))).scalar_one_or_none()
    if not target_p:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Không tìm thấy hồ sơ người phối ngẫu.")
    if target_p.family_id == sender_clan_id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Người phối ngẫu cùng thuộc dòng họ nội tộc. Chức năng này dành cho hôn phối liên họ (hai dòng họ khác nhau).",
        )
    target_clan_id = target_p.family_id

    # 3. Kiểm tra xem đã có liên kết cặp Person này chưa
    stmt_existing = select(InterClanPersonMapping).where(
        (
            (InterClanPersonMapping.person_a_id == sender_person.id)
            & (InterClanPersonMapping.person_b_id == target_p.id)
        )
        | (
            (InterClanPersonMapping.person_b_id == sender_person.id)
            & (InterClanPersonMapping.person_a_id == target_p.id)
        )
    )
    existing_map = (await db.execute(stmt_existing)).scalars().first()
    if existing_map:
        if existing_map.status == "VERIFIED":
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Hai bạn đã có liên kết hôn nhân chính danh đã được xác minh trước đó.",
            )
        elif existing_map.status in ("AWAITING_SPOUSE", "PENDING"):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Đã có lời mời kết hôn hoặc yêu cầu xác minh đang chờ xử lý giữa hai bạn.",
            )

    # 4. Tìm hoặc tạo liên kết InterClanLink giữa hai dòng họ
    stmt_link_check = select(InterClanLink).where(
        (
            (InterClanLink.clan_a_id == sender_clan_id)
            & (InterClanLink.clan_b_id == target_clan_id)
        )
        | (
            (InterClanLink.clan_b_id == sender_clan_id)
            & (InterClanLink.clan_a_id == target_clan_id)
        ),
        InterClanLink.status == "ACTIVE",
    )
    link_row = (await db.execute(stmt_link_check)).scalars().first()
    if not link_row:
        req_dummy = InterClanRequest(
            id=uuid.uuid4(),
            source_clan_id=sender_clan_id,
            target_clan_id=target_clan_id,
            requester_id=caller.user_id,
            connection_type="IN_LAW",
            status="APPROVED",
            message="Khởi tạo tự động từ lời mời kết nối hôn nhân liên họ",
            reviewed_by=caller.user_id,
            reviewed_at=datetime.now(timezone.utc),
        )
        db.add(req_dummy)
        await db.flush()
        link_row = InterClanLink(
            id=uuid.uuid4(),
            request_id=req_dummy.id,
            clan_a_id=sender_clan_id,
            clan_b_id=target_clan_id,
            connection_type="IN_LAW",
            status="ACTIVE",
        )
        db.add(link_row)
        await db.flush()

    # 5. Khởi tạo InterClanPersonMapping
    now = datetime.now(timezone.utc)

    # 6. Tìm User của người nhận để gửi Notification hoặc chuyển Trưởng tộc duyệt thay thế
    stmt_target_user = select(PersonAccountLink).where(
        PersonAccountLink.person_id == target_p.id,
        PersonAccountLink.status == "ACTIVE",
    )
    target_link = (await db.execute(stmt_target_user)).scalar_one_or_none()
    target_user_id = target_link.user_id if target_link else None

    # Nếu người phối ngẫu chưa có tài khoản: Trạng thái là PENDING để Trưởng tộc xác minh thay thế
    initial_status = "AWAITING_SPOUSE" if target_user_id else "PENDING"
    system_notes = (data.notes or "") + (
        "" if target_user_id else " [Xác minh thay thế: Người phối ngẫu chưa có tài khoản ứng dụng; chuyển Trưởng tộc 2 bên thẩm tra.]"
    )

    mapping = InterClanPersonMapping(
        id=uuid.uuid4(),
        link_id=link_row.id,
        clan_a_id=sender_clan_id,
        person_a_id=sender_person.id,
        clan_b_id=target_clan_id,
        person_b_id=target_p.id,
        relationship_type="SPOUSE",
        status=initial_status,
        requested_by=caller.user_id,
        requested_clan_id=sender_clan_id,
        notes=system_notes.strip() or None,
        created_at=now,
    )
    db.add(mapping)

    sender_clan = (await db.execute(select(Clan).where(Clan.clan_id == sender_clan_id))).scalar_one_or_none()
    target_clan = (await db.execute(select(Clan).where(Clan.clan_id == target_clan_id))).scalar_one_or_none()
    sender_clan_name = sender_clan.name if sender_clan else "Dòng họ"
    target_clan_name = target_clan.name if target_clan else "Dòng họ đối tác"

    if target_user_id:
        notif = Notification(
            notification_id=uuid.uuid4(),
            clan_id=target_clan_id,
            type="LINK",
            title=f"Lời mời kết nối hôn phối từ {sender_person.full_name}",
            body=f"Thành viên {sender_person.full_name} thuộc dòng họ {sender_clan_name} đã gửi lời mời xác nhận quan hệ hôn nhân liên họ với bạn. Vui lòng xác nhận.",
            entity_type="MARRIAGE_INVITATION",
            entity_id=mapping.id,
            created_at=now,
        )
        db.add(notif)
        db.add(UserNotification(
            notification_id=notif.notification_id,
            user_id=target_user_id,
            delivered_at=now,
        ))
    else:
        # Gửi thông báo đến Trưởng tộc 2 bên để kiểm tra và xác minh thay thế
        admins_a = await get_clan_admin_user_ids(db, sender_clan_id)
        admins_b = await get_clan_admin_user_ids(db, target_clan_id)
        proxy_title = f"Yêu cầu xác minh hôn nhân liên họ: {sender_person.full_name} ⟷ {target_p.full_name}"
        proxy_body = (
            f"Thành viên {sender_person.full_name} ({sender_clan_name}) đề nghị liên kết hôn phối với {target_p.full_name} ({target_clan_name}). "
            f"Do người phối ngẫu chưa có tài khoản, yêu cầu được chuyển đến Trưởng tộc hai bên để kiểm tra hồ sơ và xác minh thay thế."
        )
        for clan_id, admin_list in [(sender_clan_id, admins_a), (target_clan_id, admins_b)]:
            if admin_list:
                notif = Notification(
                    notification_id=uuid.uuid4(),
                    clan_id=clan_id,
                    type="LINK",
                    title=proxy_title,
                    body=proxy_body,
                    entity_type="PERSON_MAPPING",
                    entity_id=mapping.id,
                    created_at=now,
                )
                db.add(notif)
                await db.flush()
                for auid in admin_list:
                    db.add(UserNotification(
                        notification_id=notif.notification_id,
                        user_id=auid,
                        delivered_at=now,
                    ))

    # 7. Ghi AuditLog
    db.add(AuditLog(
        log_id=uuid.uuid4(),
        clan_id=sender_clan_id,
        actor_id=caller.user_id,
        action="marriage.invite" if target_user_id else "marriage.invite_proxy_admin",
        entity_type="INTER_CLAN_PERSON_MAPPING",
        entity_id=mapping.id,
        new_data={
            "sender_person_id": str(sender_person.id),
            "target_person_id": str(target_p.id),
            "status": initial_status,
            "has_spouse_account": bool(target_user_id),
            "notes": data.notes,
        },
    ))

    await db.commit()
    await db.refresh(mapping)

    return MarriageInvitationResponse(
        id=mapping.id,
        link_id=mapping.link_id,
        sender_user_id=caller.user_id,
        sender_name=sender_person.full_name,
        sender_person_id=mapping.person_a_id,
        sender_clan_id=mapping.clan_a_id,
        sender_clan_name=sender_clan_name,
        target_person_id=mapping.person_b_id,
        target_name=target_p.full_name,
        target_clan_id=mapping.clan_b_id,
        target_clan_name=target_clan_name,
        target_user_id=target_user_id,
        relationship_type=mapping.relationship_type,
        status=mapping.status,
        notes=mapping.notes,
        review_notes=mapping.review_notes,
        can_respond=False,
        created_at=mapping.created_at,
    )


@router.get("/marriage-invitations/my", response_model=List[MarriageInvitationResponse])
async def get_my_marriage_invitations(
    caller: Caller = Depends(get_caller),
    db: AsyncSession = Depends(get_db),
):
    """
    Lấy danh sách lời mời kết hôn liên họ mà Member hiện tại đã gửi đi hoặc nhận được.
    """
    stmt_link = (
        select(PersonAccountLink)
        .where(
            PersonAccountLink.user_id == caller.user_id,
            PersonAccountLink.status == "ACTIVE",
        )
    )
    links = (await db.execute(stmt_link)).scalars().all()
    if not links:
        return []
    my_person_ids = [l.person_id for l in links]

    stmt = (
        select(InterClanPersonMapping)
        .where(
            (InterClanPersonMapping.person_a_id.in_(my_person_ids))
            | (InterClanPersonMapping.person_b_id.in_(my_person_ids)),
            InterClanPersonMapping.relationship_type == "SPOUSE",
        )
        .order_by(InterClanPersonMapping.created_at.desc())
    )
    rows = (await db.execute(stmt)).scalars().all()
    results = []
    for m in rows:
        p_a = (await db.execute(select(Person).where(Person.id == m.person_a_id))).scalar_one_or_none()
        p_b = (await db.execute(select(Person).where(Person.id == m.person_b_id))).scalar_one_or_none()
        c_a = (await db.execute(select(Clan).where(Clan.clan_id == m.clan_a_id))).scalar_one_or_none()
        c_b = (await db.execute(select(Clan).where(Clan.clan_id == m.clan_b_id))).scalar_one_or_none()

        target_link = (await db.execute(
            select(PersonAccountLink).where(PersonAccountLink.person_id == m.person_b_id, PersonAccountLink.status == "ACTIVE")
        )).scalar_one_or_none()

        is_recipient = m.person_b_id in my_person_ids
        can_respond = is_recipient and m.status == "AWAITING_SPOUSE"

        results.append(
            MarriageInvitationResponse(
                id=m.id,
                link_id=m.link_id,
                sender_user_id=m.requested_by,
                sender_name=p_a.full_name if p_a else "Thành viên",
                sender_person_id=m.person_a_id,
                sender_clan_id=m.clan_a_id,
                sender_clan_name=c_a.name if c_a else "Dòng họ",
                target_person_id=m.person_b_id,
                target_name=p_b.full_name if p_b else "Người phối ngẫu",
                target_clan_id=m.clan_b_id,
                target_clan_name=c_b.name if c_b else "Dòng họ đối tác",
                target_user_id=target_link.user_id if target_link else None,
                relationship_type=m.relationship_type,
                status=m.status,
                notes=m.notes,
                review_notes=m.review_notes,
                can_respond=can_respond,
                created_at=m.created_at,
            )
        )
    return results


@router.post("/marriage-invitations/{mapping_id}/respond", response_model=MarriageInvitationResponse)
async def respond_marriage_invitation(
    mapping_id: uuid.UUID,
    data: MarriageInvitationRespond,
    caller: Caller = Depends(get_caller),
    db: AsyncSession = Depends(get_db),
):
    """
    Người phối ngẫu chấp nhận (ACCEPT) hoặc từ chối (REJECT) lời mời kết hôn liên họ.
    Khi chấp thuận, trạng thái chuyển sang PENDING (chờ Trưởng tộc 2 họ xác minh chính danh).
    """
    stmt = select(InterClanPersonMapping).where(InterClanPersonMapping.id == mapping_id)
    mapping = (await db.execute(stmt)).scalar_one_or_none()
    if not mapping:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Không tìm thấy lời mời kết hôn.")

    if mapping.status != "AWAITING_SPOUSE":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Lời mời đã ở trạng thái {mapping.status}, không thể phản hồi lại.",
        )

    # Caller phải là người nhận (person_b)
    stmt_link = select(PersonAccountLink).where(
        PersonAccountLink.user_id == caller.user_id,
        PersonAccountLink.person_id == mapping.person_b_id,
        PersonAccountLink.status == "ACTIVE",
    )
    if not (await db.execute(stmt_link)).first() and not caller.is_sa:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Bạn không phải là người nhận của lời mời kết hôn này.",
        )

    now = datetime.now(timezone.utc)
    act = data.action.upper().strip()

    p_a = (await db.execute(select(Person).where(Person.id == mapping.person_a_id))).scalar_one_or_none()
    p_b = (await db.execute(select(Person).where(Person.id == mapping.person_b_id))).scalar_one_or_none()
    c_a = (await db.execute(select(Clan).where(Clan.clan_id == mapping.clan_a_id))).scalar_one_or_none()
    c_b = (await db.execute(select(Clan).where(Clan.clan_id == mapping.clan_b_id))).scalar_one_or_none()
    c_a_name = c_a.name if c_a else "Dòng họ"
    c_b_name = c_b.name if c_b else "Dòng họ đối tác"
    name_a = p_a.full_name if p_a else "Thành viên"
    name_b = p_b.full_name if p_b else "Người phối ngẫu"

    if act == "ACCEPT":
        mapping.status = "PENDING"
        mapping.review_notes = data.notes

        admins_a = await get_clan_admin_user_ids(db, mapping.clan_a_id)
        admins_b = await get_clan_admin_user_ids(db, mapping.clan_b_id)
        all_admins = list(set(admins_a + admins_b))

        if all_admins:
            notif = Notification(
                notification_id=uuid.uuid4(),
                clan_id=mapping.clan_a_id,
                type="LINK",
                title="Cặp đôi đã xác nhận hôn phối - Chờ Trưởng tộc xác minh",
                body=f"Cặp đôi {name_a} ({c_a_name}) ⟷ {name_b} ({c_b_name}) đã đồng thuận xác nhận hôn nhân. Kính mời Trưởng tộc vào xét duyệt xác minh chính danh.",
                entity_type="PERSON_MAPPING",
                entity_id=mapping.id,
                created_at=now,
            )
            db.add(notif)
            for tuid in all_admins:
                db.add(UserNotification(
                    notification_id=notif.notification_id,
                    user_id=tuid,
                    delivered_at=now,
                ))

        if mapping.requested_by:
            notif_sender = Notification(
                notification_id=uuid.uuid4(),
                clan_id=mapping.clan_a_id,
                type="LINK",
                title=f"{name_b} đã đồng ý lời mời kết hôn",
                body=f"Người phối ngẫu {name_b} đã đồng thuận kết nối hôn phối. Hồ sơ đang được chuyển đến Trưởng tộc hai bên để xác minh chính danh.",
                entity_type="PERSON_MAPPING",
                entity_id=mapping.id,
                created_at=now,
            )
            db.add(notif_sender)
            db.add(UserNotification(
                notification_id=notif_sender.notification_id,
                user_id=mapping.requested_by,
                delivered_at=now,
            ))

        db.add(AuditLog(
            log_id=uuid.uuid4(),
            clan_id=mapping.clan_b_id,
            actor_id=caller.user_id,
            action="marriage.accept",
            entity_type="INTER_CLAN_PERSON_MAPPING",
            entity_id=mapping.id,
            new_data={"status": "PENDING", "notes": data.notes},
        ))

    elif act == "REJECT":
        mapping.status = "REJECTED"
        mapping.review_notes = data.notes or "Người nhận từ chối lời mời kết hôn."

        if mapping.requested_by:
            notif_sender = Notification(
                notification_id=uuid.uuid4(),
                clan_id=mapping.clan_a_id,
                type="LINK",
                title=f"{name_b} đã từ chối lời mời kết hôn",
                body=f"Lời mời kết nối hôn phối với {name_b} đã bị từ chối. Lý do: {mapping.review_notes}",
                entity_type="PERSON_MAPPING",
                entity_id=mapping.id,
                created_at=now,
            )
            db.add(notif_sender)
            db.add(UserNotification(
                notification_id=notif_sender.notification_id,
                user_id=mapping.requested_by,
                delivered_at=now,
            ))

        db.add(AuditLog(
            log_id=uuid.uuid4(),
            clan_id=mapping.clan_b_id,
            actor_id=caller.user_id,
            action="marriage.reject",
            entity_type="INTER_CLAN_PERSON_MAPPING",
            entity_id=mapping.id,
            new_data={"status": "REJECTED", "reason": mapping.review_notes},
        ))
    else:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Hành động không hợp lệ ('ACCEPT' hoặc 'REJECT').")

    await db.commit()
    await db.refresh(mapping)

    return MarriageInvitationResponse(
        id=mapping.id,
        link_id=mapping.link_id,
        sender_user_id=mapping.requested_by,
        sender_name=name_a,
        sender_person_id=mapping.person_a_id,
        sender_clan_id=mapping.clan_a_id,
        sender_clan_name=c_a_name,
        target_person_id=mapping.person_b_id,
        target_name=name_b,
        target_clan_id=mapping.clan_b_id,
        target_clan_name=c_b_name,
        target_user_id=caller.user_id,
        relationship_type=mapping.relationship_type,
        status=mapping.status,
        notes=mapping.notes,
        review_notes=mapping.review_notes,
        can_respond=False,
        created_at=mapping.created_at,
    )


# ==============================================================================
# LINEAGE ACCESS GRANTS & REQUESTS (Phê duyệt quyền xem gia phả 4 đời liên họ)
# ==============================================================================


