# ============================================================
# CHỨC NĂNG: MODULE SERVICES/ACTIVITY_FUND/FUND_SERVICE.PY
# Thuộc phân hệ: Backend / services
# Mục đích: Xử lý logic, định tuyến hoặc truy xuất dữ liệu tương ứng trong MFGMS-AI.
# ============================================================
"""Fund, Bank Account, Donation and Manual Verification Service (Module C05).

Triển khai nghiệp vụ Quản lý Quỹ, Tài khoản ngân hàng / QR, Đóng góp và Xác nhận thủ công
theo đúng chuẩn RBAC đa dòng họ (MULTI-FAMILY-GENEALOGY).
"""

from __future__ import annotations

import os
import re
import secrets
import uuid
from datetime import datetime, timezone
from decimal import Decimal
from typing import Any, Dict, List, Optional, Tuple

from fastapi import HTTPException, UploadFile, status
from sqlalchemy import desc, func, or_, select, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.utils.image_validation import ImageRejected, check_image
from app.models.activity_fund.entities import (
    ClanBankAccount,
    Donation,
    DonationEvidence,
    Fund,
    FundAuditLog,
)
from app.models.family.entities import Clan, ClanMembership
from app.models.postgres import Account
from app.schemas.activity_fund import (
    BankAccountResponse,
    BankAccountUpdate,
    DonationCreate,
    DonationResponse,
    EvidenceItem,
    FundCreate,
    FundResponse,
    FundSummaryResponse,
    FundUpdate,
    TopDonorItem,
)
from app.services.auth_access.access_service import AccessService

UPLOAD_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", "uploads"))
QR_UPLOAD_DIR = os.path.join(UPLOAD_DIR, "qr_codes")
EVIDENCE_UPLOAD_DIR = os.path.join(UPLOAD_DIR, "donation_evidence")

os.makedirs(QR_UPLOAD_DIR, exist_ok=True)
os.makedirs(EVIDENCE_UPLOAD_DIR, exist_ok=True)


class FundManageMixin:
    def __init__(self, db: AsyncSession) -> None:
        self.db = db

    # -------------------------------------------------------------------------
    # RBAC & Scope Helpers
    # -------------------------------------------------------------------------
    async def get_user_clan_roles(self, user_id: uuid.UUID, clan_id: uuid.UUID) -> Tuple[bool, bool, bool]:
        """Trả về tuple: (is_clan_leader, is_family_admin, is_member).

        Tộc trưởng (Clan Leader): business_owner, owner, family_head, clan_admin hoặc System Admin.
        Family Admin: family_admin.
        Thành viên: có tư cách thành viên ACTIVE trong dòng họ hoặc có bất kỳ vai trò nào.
        """
        # Kiểm tra System Admin
        account_res = await self.db.execute(select(Account).where(Account.user_id == user_id))
        account = account_res.scalar_one_or_none()
        primary_role = getattr(account, "primary_role", "").lower() if account else ""
        if primary_role in ("admin", "system_admin"):
            return True, True, True

        roles = await AccessService(self.db).repo.get_active_roles(user_id, str(clan_id))
        role_set = {r.lower() for r in roles}

        is_clan_leader = bool(role_set.intersection({"business_owner", "owner", "family_head", "clan_admin"}))
        is_family_admin = "family_admin" in role_set

        # Kiểm tra tư cách thành viên
        m_stmt = select(ClanMembership).where(
            ClanMembership.clan_id == clan_id,
            ClanMembership.user_id == user_id,
            ClanMembership.status == "ACTIVE",
            ClanMembership.revoked_at.is_(None),
        )
        m_res = await self.db.execute(m_stmt)
        is_member = is_clan_leader or is_family_admin or (m_res.scalar_one_or_none() is not None)

        return is_clan_leader, is_family_admin, is_member

    async def log_audit(
        self,
        clan_id: uuid.UUID,
        actor_id: uuid.UUID,
        action: str,
        entity_type: str,
        entity_id: uuid.UUID,
        old_value: Optional[Dict[str, Any]] = None,
        new_value: Optional[Dict[str, Any]] = None,
    ) -> None:
        audit = FundAuditLog(
            clan_id=clan_id,
            actor_id=actor_id,
            action=action,
            entity_type=entity_type,
            entity_id=entity_id,
            old_value=old_value,
            new_value=new_value,
            created_at=datetime.now(timezone.utc),
        )
        self.db.add(audit)

    def _generate_donation_code(self, fund_name: str) -> str:
        """Tạo mã đóng góp độc nhất, dễ nhớ. Ví dụ: QKH-2026-000125"""
        words = re.findall(r"\w+", fund_name.upper())
        if words:
            prefix = "".join(w[0] for w in words)[:4]
        else:
            prefix = "QUY"
        if not prefix.startswith("Q"):
            prefix = f"Q{prefix}"[:4]

        year = datetime.now().year
        rand_num = secrets.randbelow(900000) + 100000  # 6 số ngẫu nhiên
        return f"{prefix}-{year}-{rand_num}"

    # -------------------------------------------------------------------------
    # Funds Management (Tộc trưởng & Family Admin)
    # -------------------------------------------------------------------------
    async def create_fund(self, clan_id: uuid.UUID, actor: Account, data: FundCreate) -> FundResponse:
        is_leader, is_admin, _ = await self.get_user_clan_roles(actor.id, clan_id)
        if not (is_leader or is_admin):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Chỉ Tộc trưởng hoặc Family Admin mới có quyền tạo quỹ dòng họ.",
            )

        fund = Fund(
            fund_id=uuid.uuid4(),
            clan_id=clan_id,
            name=data.name.strip(),
            purpose=data.purpose.strip(),
            description=data.description.strip() if data.description else None,
            target_amount=Decimal(str(data.target_amount)) if data.target_amount is not None else None,
            visibility=data.visibility.upper() if data.visibility else "PUBLIC",
            status=data.status.upper() if data.status else "ACTIVE",
            created_by=actor.id,
            created_at=datetime.now(timezone.utc),
            updated_at=datetime.now(timezone.utc),
        )
        self.db.add(fund)
        await self.db.flush()

        await self.log_audit(
            clan_id=clan_id,
            actor_id=actor.id,
            action="CREATE_FUND",
            entity_type="FUND",
            entity_id=fund.fund_id,
            new_value={"name": fund.name, "target_amount": float(fund.target_amount) if fund.target_amount else None},
        )
        await self.db.commit()

        return FundResponse(
            id=fund.fund_id,
            clan_id=fund.clan_id,
            name=fund.name,
            purpose=fund.purpose,
            description=fund.description,
            target_amount=float(fund.target_amount) if fund.target_amount else None,
            current_amount=0.0,
            confirmed_donations_count=0,
            status=fund.status,
            visibility=fund.visibility,
            created_by=fund.created_by,
            created_at=fund.created_at,
            updated_at=fund.updated_at,
        )

    async def list_funds(self, clan_id: uuid.UUID, actor: Account) -> List[FundResponse]:
        is_leader, is_admin, is_member = await self.get_user_clan_roles(actor.id, clan_id)
        if not is_member:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Bạn không có quyền truy cập dữ liệu quỹ của dòng họ này.",
            )

        stmt = select(Fund).where(Fund.clan_id == clan_id).order_by(Fund.created_at.desc())
        if not (is_leader or is_admin):
            # Thành viên chỉ xem các quỹ PUBLIC và đang ACTIVE hoặc CLOSED
            stmt = stmt.where(Fund.visibility == "PUBLIC")

        res = await self.db.execute(stmt)
        funds = res.scalars().all()

        results: List[FundResponse] = []
        for f in funds:
            # Tính tổng tiền và số lượt đóng góp SUCCESS của từng quỹ
            sum_stmt = select(
                func.coalesce(func.sum(Donation.amount), 0),
                func.count(Donation.id),
            ).where(
                Donation.fund_id == f.fund_id,
                Donation.status == "SUCCESS",
            )
            stats_res = await self.db.execute(sum_stmt)
            collected_sum, confirmed_cnt = stats_res.first() or (0, 0)

            results.append(
                FundResponse(
                    id=f.fund_id,
                    clan_id=f.clan_id,
                    name=f.name,
                    purpose=f.purpose,
                    description=f.description,
                    target_amount=float(f.target_amount) if f.target_amount else None,
                    current_amount=float(collected_sum),
                    confirmed_donations_count=confirmed_cnt,
                    status=f.status,
                    visibility=f.visibility,
                    created_by=f.created_by,
                    created_at=f.created_at,
                    updated_at=f.updated_at,
                )
            )

        return results

    async def update_fund(
        self, clan_id: uuid.UUID, fund_id: uuid.UUID, actor: Account, data: FundUpdate
    ) -> FundResponse:
        is_leader, is_admin, _ = await self.get_user_clan_roles(actor.id, clan_id)
        if not (is_leader or is_admin):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Chỉ Tộc trưởng hoặc Family Admin mới có quyền cập nhật quỹ.",
            )

        stmt = select(Fund).where(Fund.fund_id == fund_id, Fund.clan_id == clan_id)
        res = await self.db.execute(stmt)
        fund = res.scalar_one_or_none()
        if not fund:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Không tìm thấy quỹ dòng họ.")

        old_val = {"name": fund.name, "status": fund.status, "target_amount": float(fund.target_amount) if fund.target_amount else None}

        if data.name is not None:
            fund.name = data.name.strip()
        if data.purpose is not None:
            fund.purpose = data.purpose.strip()
        if data.description is not None:
            fund.description = data.description.strip()
        if data.target_amount is not None:
            fund.target_amount = Decimal(str(data.target_amount))
        if data.visibility is not None:
            fund.visibility = data.visibility.upper()
        if data.status is not None:
            fund.status = data.status.upper()
        fund.updated_at = datetime.now(timezone.utc)

        await self.log_audit(
            clan_id=clan_id,
            actor_id=actor.id,
            action="UPDATE_FUND",
            entity_type="FUND",
            entity_id=fund.fund_id,
            old_value=old_val,
            new_value={"name": fund.name, "status": fund.status, "target_amount": float(fund.target_amount) if fund.target_amount else None},
        )
        await self.db.commit()

        # Tính tổng tiền
        sum_stmt = select(
            func.coalesce(func.sum(Donation.amount), 0),
            func.count(Donation.id),
        ).where(Donation.fund_id == fund.fund_id, Donation.status == "SUCCESS")
        collected_sum, confirmed_cnt = (await self.db.execute(sum_stmt)).first() or (0, 0)

        return FundResponse(
            id=fund.fund_id,
            clan_id=fund.clan_id,
            name=fund.name,
            purpose=fund.purpose,
            description=fund.description,
            target_amount=float(fund.target_amount) if fund.target_amount else None,
            current_amount=float(collected_sum),
            confirmed_donations_count=confirmed_cnt,
            status=fund.status,
            visibility=fund.visibility,
            created_by=fund.created_by,
            created_at=fund.created_at,
            updated_at=fund.updated_at,
        )

    async def delete_fund(self, clan_id: uuid.UUID, fund_id: uuid.UUID, actor: Account) -> dict:
        """Xóa quỹ dòng họ (Chỉ Tộc trưởng hoặc Family Admin)."""
        is_leader, is_admin, _ = await self.get_user_clan_roles(actor.id, clan_id)
        if not (is_leader or is_admin):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Chỉ Tộc trưởng hoặc Family Admin mới có quyền xóa quỹ dòng họ.",
            )

        stmt = select(Fund).where(Fund.fund_id == fund_id, Fund.clan_id == clan_id)
        res = await self.db.execute(stmt)
        fund = res.scalar_one_or_none()
        if not fund:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Không tìm thấy quỹ dòng họ cần xóa.")

        old_val = {
            "name": fund.name,
            "purpose": fund.purpose,
            "status": fund.status,
            "target_amount": float(fund.target_amount) if fund.target_amount else None,
        }

        await self.log_audit(
            clan_id=clan_id,
            actor_id=actor.id,
            action="DELETE_FUND",
            entity_type="FUND",
            entity_id=fund.fund_id,
            old_value=old_val,
            new_value=None,
        )
        await self.db.delete(fund)
        await self.db.commit()

        return {"status": "ok", "message": f"Đã xóa quỹ '{fund.name}' thành công."}

    # -------------------------------------------------------------------------
    # Bank Account & QR Management (Tộc trưởng & Family Admin)
    # -------------------------------------------------------------------------
    async def get_bank_account(self, clan_id: uuid.UUID, actor: Account) -> Optional[BankAccountResponse]:
        _, _, is_member = await self.get_user_clan_roles(actor.id, clan_id)
        if not is_member:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Bạn không có quyền truy cập thông tin tài khoản dòng họ này.",
            )

        stmt = select(ClanBankAccount).where(
            ClanBankAccount.clan_id == clan_id, ClanBankAccount.is_active.is_(True)
        ).order_by(ClanBankAccount.updated_at.desc())
        res = await self.db.execute(stmt)
        bank_acc = res.scalars().first()
        if not bank_acc:
            return None

        return BankAccountResponse(
            id=bank_acc.id,
            clan_id=bank_acc.clan_id,
            bank_name=bank_acc.bank_name,
            account_holder=bank_acc.account_holder,
            account_number=bank_acc.account_number,
            qr_image_path=bank_acc.qr_image_path,
            transfer_instruction=bank_acc.transfer_instruction,
            is_active=bank_acc.is_active,
            created_by=bank_acc.created_by,
            updated_at=bank_acc.updated_at,
        )

    async def update_bank_account(
        self, clan_id: uuid.UUID, actor: Account, data: BankAccountUpdate
    ) -> BankAccountResponse:
        is_leader, is_admin, _ = await self.get_user_clan_roles(actor.id, clan_id)
        if not (is_leader or is_admin):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Chỉ Tộc trưởng hoặc Family Admin mới có quyền cấu hình tài khoản nhận tiền.",
            )

        stmt = select(ClanBankAccount).where(ClanBankAccount.clan_id == clan_id).order_by(ClanBankAccount.updated_at.desc())
        res = await self.db.execute(stmt)
        bank_acc = res.scalars().first()

        old_val = (
            {
                "bank_name": bank_acc.bank_name,
                "account_holder": bank_acc.account_holder,
                "account_number": bank_acc.account_number,
            }
            if bank_acc
            else None
        )

        now = datetime.now(timezone.utc)
        if not bank_acc:
            bank_acc = ClanBankAccount(
                id=uuid.uuid4(),
                clan_id=clan_id,
                bank_name=data.bank_name.strip(),
                account_holder=data.account_holder.strip().upper(),
                account_number=data.account_number.strip(),
                qr_image_path=data.qr_image_path,
                transfer_instruction=data.transfer_instruction.strip() if data.transfer_instruction else None,
                is_active=data.is_active,
                created_by=actor.id,
                created_at=now,
                updated_at=now,
            )
            self.db.add(bank_acc)
        else:
            bank_acc.bank_name = data.bank_name.strip()
            bank_acc.account_holder = data.account_holder.strip().upper()
            bank_acc.account_number = data.account_number.strip()
            if data.qr_image_path is not None:
                bank_acc.qr_image_path = data.qr_image_path
            bank_acc.transfer_instruction = data.transfer_instruction.strip() if data.transfer_instruction else None
            bank_acc.is_active = data.is_active
            bank_acc.updated_at = now

        await self.db.flush()
        await self.log_audit(
            clan_id=clan_id,
            actor_id=actor.id,
            action="UPDATE_BANK_ACCOUNT",
            entity_type="BANK_ACCOUNT",
            entity_id=bank_acc.id,
            old_value=old_val,
            new_value={
                "bank_name": bank_acc.bank_name,
                "account_holder": bank_acc.account_holder,
                "account_number": bank_acc.account_number,
            },
        )
        await self.db.commit()

        return BankAccountResponse(
            id=bank_acc.id,
            clan_id=bank_acc.clan_id,
            bank_name=bank_acc.bank_name,
            account_holder=bank_acc.account_holder,
            account_number=bank_acc.account_number,
            qr_image_path=bank_acc.qr_image_path,
            transfer_instruction=bank_acc.transfer_instruction,
            is_active=bank_acc.is_active,
            created_by=bank_acc.created_by,
            updated_at=bank_acc.updated_at,
        )

    async def upload_bank_qr_image(
        self, clan_id: uuid.UUID, actor: Account, file: UploadFile
    ) -> Dict[str, str]:
        is_leader, is_admin, _ = await self.get_user_clan_roles(actor.id, clan_id)
        if not (is_leader or is_admin):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Chỉ Tộc trưởng hoặc Family Admin mới có quyền tải lên ảnh QR tài khoản.",
            )

        content = await file.read()
        try:
            checked = check_image(content)
        except ImageRejected as exc:
            reasons = {
                "too_large": "Ảnh vượt quá dung lượng tối đa 2MB",
                "empty": "Tệp tin rỗng",
                "svg_not_allowed": "Định dạng SVG không được chấp nhận vì lý do an toàn",
                "unknown_type": "Chỉ chấp nhận định dạng ảnh PNG, JPEG hoặc WebP",
                "corrupt": "Tệp tin hình ảnh bị hỏng hoặc không đúng định dạng",
                "markup": "Phát hiện nội dung không an toàn trong tệp ảnh",
                "bad_dimensions": "Kích thước ảnh không hợp lệ (tối thiểu 16px, tối đa 4096px)",
            }
            detail = reasons.get(exc.reason, "Tệp ảnh không hợp lệ")
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=detail)

        dest_path = os.path.join(QR_UPLOAD_DIR, checked.stored_name)
        with open(dest_path, "wb") as f:
            f.write(content)

        relative_url = f"/api/uploads/qr_codes/{checked.stored_name}"
        return {"qr_image_path": relative_url, "file_name": checked.stored_name}

    # -------------------------------------------------------------------------
    # Member Donations Workflow
    # -------------------------------------------------------------------------
    # CHỨC NĂNG: Đóng góp quỹ: Nhập số tiền, gửi ảnh minh chứng và lưu ở trạng thái chờ xác minh
