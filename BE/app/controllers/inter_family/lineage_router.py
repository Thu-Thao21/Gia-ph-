# ============================================================
# CHỨC NĂNG: ROUTER TỔNG HỢP ÁNH XẠ THÀNH VIÊN & MẠNG LƯỚI SONG HỆ
# Mục đích: Gom 2 sub-router đã tách theo nghiệp vụ:
#   - person_mappings_router.py: Ánh xạ thành viên giữa 2 dòng họ
#   - dual_lineage_network_router.py: Xem song hệ (Nội/Ngoại) & mạng lưới gia đình
# ============================================================
from fastapi import APIRouter

from .person_mappings_router import *  # noqa: F401, F403
from .dual_lineage_network_router import *  # noqa: F401, F403
from .person_mappings_router import router as person_mappings_router
from .dual_lineage_network_router import router as dual_lineage_network_router

router = APIRouter()
router.include_router(person_mappings_router)
router.include_router(dual_lineage_network_router)
