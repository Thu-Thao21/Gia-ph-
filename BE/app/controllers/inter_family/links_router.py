# ============================================================
# CHỨC NĂNG: ROUTER TỔNG HỢP LIÊN KẾT ĐA DÒNG HỌ (INTER-CLAN LINKS)
# Mục đích: Gom 2 sub-router đã tách theo nghiệp vụ:
#   - links_manage_router.py: Quản lý danh sách liên kết, hủy liên kết & chính sách chia sẻ
#   - link_requests_router.py: Gửi và phê duyệt yêu cầu liên kết liên họ
# ============================================================
from fastapi import APIRouter

from .links_manage_router import *  # noqa: F401, F403
from .link_requests_router import *  # noqa: F401, F403
from .links_manage_router import router as links_manage_router
from .link_requests_router import router as link_requests_router

router = APIRouter()
router.include_router(links_manage_router)
router.include_router(link_requests_router)
