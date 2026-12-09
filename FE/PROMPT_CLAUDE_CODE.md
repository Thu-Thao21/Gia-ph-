# Viết test Playwright chạy thật

Trong `FE/tests`, các file `sprint1..6.spec.ts` có mỗi test là `test.fixme` kèm Steps và Expected.
Hãy viết code chạy thật. Bắt đầu với sprint1, làm từng sheet (test.describe) một.

- FE: http://localhost:5173, BE: http://localhost:8010
- Đọc mã nguồn FE/BE để lấy đúng selector, route và API.
- `rbac.spec.ts` và `login.spec.ts` đã có sẵn một số case sprint1. Kiểm tra, sửa cho đúng, chuyển vào sprint1 và tránh trùng.
- Tài khoản, mật khẩu đọc từ biến môi trường, không ghi vào code.
- Mỗi test kiểm tra đúng Expected. Không nới lỏng assert để cho pass.
- Test fail do web sai thì giữ fail và ghi lại, không sửa code của web.
- Case không tự động được (giao diện, OTP, CocCoc...) giữ fixme và ghi lý do.
- Không xóa dữ liệu, không đổi mật khẩu, không sửa database nếu chưa hỏi tôi.
- Chạy chromium, workers=1. Xong mỗi sheet thì dừng, báo số pass/fail/fixme.
