# ============================================================
# CHỨC NĂNG: MODULE SCHEMAS/AUTH_SCHEMAS.PY
# Thuộc phân hệ: Backend / schemas
# Mục đích: Xử lý logic, định tuyến hoặc truy xuất dữ liệu tương ứng trong MFGMS-AI.
# ============================================================
from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, ConfigDict, EmailStr


class RoleOut(BaseModel):
    id: str
    account_id: str
    role: str
    family_id: Optional[str] = None
    status: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class AccountOut(BaseModel):
    id: str
    firebase_uid: str
    username: Optional[str] = None
    email: Optional[str] = None
    phone_e164: Optional[str] = None
    display_name: Optional[str] = None
    email_verified: bool
    phone_verified: bool
    status: str
    roles: List[RoleOut] = []
    primary_role: str = "member"

    model_config = ConfigDict(from_attributes=True)

