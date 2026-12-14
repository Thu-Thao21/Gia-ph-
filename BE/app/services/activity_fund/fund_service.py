# ============================================================
# CHỨC NĂNG: SERVICE TỔNG HỢP QUỸ DÒNG HỌ & ĐÓNG GÓP
# Mục đích: Gom 2 mixin đã tách theo nghiệp vụ:
#   - fund_manage_service.py: Quản lý quỹ dòng họ & ngân hàng
#   - donation_service.py: Đóng góp quỹ, minh chứng, xác minh & thống kê
# ============================================================
from .fund_manage_service import *  # noqa: F401, F403
from .donation_service import *  # noqa: F401, F403
from .fund_manage_service import FundManageMixin
from .donation_service import DonationMixin


class FundService(FundManageMixin, DonationMixin):
    pass
