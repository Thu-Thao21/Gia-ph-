# ============================================================
# CHỨC NĂNG: ROUTER TỔNG HỢP HÔN NHÂN LIÊN HỌ & QUYỀN XEM NHÁNH
# Mục đích: Gom 2 sub-router đã tách theo nghiệp vụ:
#   - marriages_core_router.py: Quản lý hôn nhân & lời mời thông gia
#   - lineage_access_router.py: Xin, duyệt và thu hồi quyền xem nhánh 4 đời
# ============================================================
from fastapi import APIRouter

from .marriages_core_router import *  # noqa: F401, F403
from .lineage_access_router import *  # noqa: F401, F403
from .marriages_core_router import router as marriages_core_router
from .lineage_access_router import router as lineage_access_router

router = APIRouter()
router.include_router(marriages_core_router)
router.include_router(lineage_access_router)
