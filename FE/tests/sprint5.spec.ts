import { test, expect } from '@playwright/test';
import {
  BASE,
  API,
  MEMBER_EMAIL,
  MEMBER_PASSWORD,
  loginAs,
} from './authHelper';

test.describe("PrivacySettings", () => {
  test.fixme("PS_01 Privacy Settings interface on Chrome", async ({ page }) => {
    // Steps: 1. Open Google Chrome. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. Click the avatar button at the top right of the screen and click the menu "Cài đặt & Quyền riêng tư" (/user/privacy-settings). 4. Check the layout, colors, fonts and alignment of the title "Quyền riêng tư hồ sơ", the block "Mức hiển thị theo loại dữ liệu" (6 selects), the block "Xem trước quyền truy cập" (5 tabs), the table "Chính sách theo nhóm người xem" and the buttons "Hoàn tác", "Khôi phục mặc định", "Lưu thay đổi".
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("PS_02 Privacy Settings interface on Coc Coc", async ({ page }) => {
    // Steps: 1. Open CocCoc. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. Click the avatar button at the top right of the screen and click the menu "Cài đặt & Quyền riêng tư" (/user/privacy-settings). 4. Check the layout, colors, fonts and alignment of the title "Quyền riêng tư hồ sơ", the block "Mức hiển thị theo loại dữ liệu" (6 selects), the block "Xem trước quyền truy cập" (5 tabs), the table "Chính sách theo nhóm người xem" and the buttons "Hoàn tác", "Khôi phục mặc định", "Lưu thay đổi".
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("PS_03 Privacy Settings interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open Microsoft Edge. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. Click the avatar button at the top right of the screen and click the menu "Cài đặt & Quyền riêng tư" (/user/privacy-settings). 4. Check the layout, colors, fonts and alignment of the title "Quyền riêng tư hồ sơ", the block "Mức hiển thị theo loại dữ liệu" (6 selects), the block "Xem trước quyền truy cập" (5 tabs), the table "Chính sách theo nhóm người xem" and the buttons "Hoàn tác", "Khôi phục mặc định", "Lưu thay đổi".
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("PS_04 Privacy Settings interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open Mozilla Firefox. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. Click the avatar button at the top right of the screen and click the menu "Cài đặt & Quyền riêng tư" (/user/privacy-settings). 4. Check the layout, colors, fonts and alignment of the title "Quyền riêng tư hồ sơ", the block "Mức hiển thị theo loại dữ liệu" (6 selects), the block "Xem trước quyền truy cập" (5 tabs), the table "Chính sách theo nhóm người xem" and the buttons "Hoàn tác", "Khôi phục mặc định", "Lưu thay đổi".
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("PS_05 Privacy Settings responsive interface on mobile", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. Press F12, click the device toolbar and select iPhone 12 Pro (390x844), then iPad (768x1024). 3. Click the avatar button at the top right of the screen and click the menu "Cài đặt & Quyền riêng tư" (/user/privacy-settings). 4. Scroll the page and check the 6 selects, the block "Xem trước quyền truy cập" and the table "Chính sách theo nhóm người xem".
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("PS_06 Set phone number to PRIVATE", async ({ page }) => {
    // Steps: 1. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "HỒ SƠ & CÀI ĐẶT", click the menu "Quyền riêng tư & Bảo mật" (/user/privacy-settings). 3. In the row "Thông tin cá nhân" (Email, số điện thoại, nghề nghiệp và học vấn), select "Chỉ mình tôi" (the page has no select named "Phone number"). 4. Click the button "Lưu thay đổi", then click the button "Xác nhận lưu" in the dialog "Lưu thay đổi quyền riêng tư?". 5. Open the page "Hồ sơ của tôi" and click the button "Thiết lập Riêng tư (Ẩn liên hệ)" (the badge changes to "Riêng tư (Ẩn SĐT & Email)").
    // Expected: Message "Privacy settings updated successfully"; field saved as PRIVATE
  });

  test.fixme("PS_07 Set email to FAMILY", async ({ page }) => {
    // Steps: 1. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "HỒ SƠ & CÀI ĐẶT", click the menu "Quyền riêng tư & Bảo mật" (/user/privacy-settings). 3. In the row "Thông tin cá nhân", select "Chỉ mình tôi", then click the button "Lưu thay đổi", then click the button "Xác nhận lưu" in the dialog "Lưu thay đổi quyền riêng tư?". 4. In the same row, select "Trong dòng họ" (the page has no select named "Email"). 5. Click the button "Lưu thay đổi", then click the button "Xác nhận lưu" in the dialog "Lưu thay đổi quyền riêng tư?".
    // Expected: Message "Privacy settings updated successfully"; field saved as FAMILY
  });

  test.fixme("PS_08 Default privacy level of a new account", async ({ page }) => {
    // Steps: 1. Log in as a newly created Member who never saved the privacy settings (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") (use a new browser profile or clear the site data first) 2. In the sidebar group "HỒ SƠ & CÀI ĐẶT", click the menu "Quyền riêng tư & Bảo mật" (/user/privacy-settings). 3. Read the 6 selects and the text "Cập nhật: …" (the page has no select for phone, email and address).
    // Expected: Sensitive fields are PRIVATE by default
  });

  test.fixme("PS_09 Cancel privacy changes", async ({ page }) => {
    // Steps: 1. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "HỒ SƠ & CÀI ĐẶT", click the menu "Quyền riêng tư & Bảo mật" (/user/privacy-settings). 3. Select "Chỉ mình tôi" in the row "Cây gia phả" and select "Công khai" in the row "Thông tin cá nhân". 4. Click the button "Hoàn tác" (the page has no button "Cancel"). 5. Read the 6 selects again.
    // Expected: Changes are discarded; previous settings remain
  });

  test.fixme("PS_10 PRIVATE phone number is hidden from family member", async ({ page }) => {
    // Steps: 1. Log in as Member A, a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "HỒ SƠ & CÀI ĐẶT", click the menu "Hồ sơ của tôi" (/user/members/profile). 3. Click the button "Thiết lập Riêng tư (Ẩn liên hệ)". 4. Log out, then log in as Member B, another Member of the same clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 5. In the sidebar group "GIA PHẢ & THÀNH VIÊN", click the menu "Cây Gia Phả". 6. Right-click the card of Member A and click "Xem tiểu sử" (the profile page opens), then click the tab "Thông tin liên hệ".
    // Expected: Phone number of Member A is hidden
  });

  test.fixme("PS_11 FAMILY email is visible to family member", async ({ page }) => {
    // Steps: 1. Log in as Member A, a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "HỒ SƠ & CÀI ĐẶT", click the menu "Hồ sơ của tôi" (/user/members/profile). 3. Make sure the badge shows "Công khai dòng họ" (click "Chuyển sang Công khai" if it shows "Riêng tư (Ẩn SĐT & Email)"). 4. Log out, then log in as Member B, another Member of the same clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 5. In the sidebar group "GIA PHẢ & THÀNH VIÊN", click the menu "Cây Gia Phả". 6. Right-click the card of Member A and click "Xem tiểu sử" (the profile page opens), then click the tab "Thông tin liên hệ".
    // Expected: Email of Member A is displayed
  });

  test.fixme("PS_12 Profile access from another family", async ({ page }) => {
    // Steps: 1. Log in as the Clan Leader of the second clan (Dòng Họ Trần Văn Đà Nẵng) (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree). 3. Click the linked clan tab "Dòng Họ Nguyễn Chi 1 Kim Liên (N thành viên)" above the tree. 4. Click a person card of the linked clan and read the fields shown (the name, the generation and the text "Thành viên gia tộc (Bảo mật)").
    // Expected: Only fields allowed by the inter-family sharing policy are displayed
  });

  test.fixme("PS_13 PRIVATE fields through the person API", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) and copy "access_token". 2. Add the header "Authorization: Bearer <access_token>". 3. Send GET /api/v1/members/{person_id of Member A} with the token of Member B (same clan), then send it again with the token of a user of another clan. 4. Read the JSON of the response (the fields of Member A).
    // Expected: PRIVATE fields are removed from the response or the request returns 403
  });

  test("PS_14 Guest opens profile by direct link", async ({ page }) => {
    await page.goto(`${BASE}/user/members/profile`);
    await expect(page).toHaveURL(/\/login/);
  });

});

test.describe("AIConsent", () => {
  test.fixme("AIC_01 AI Consent interface on Chrome", async ({ page }) => {
    // Steps: 1. Open Google Chrome. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. Click the avatar button at the top right of the screen and click the menu "Quyền sử dụng AI" (/user/ai-consent). 4. Check the layout, colors, fonts and alignment of the title "Quyền riêng tư & AI", the block "1. Kích hoạt quyền riêng tư AI cho dữ liệu cá nhân", the 3 data scopes, the 3 AI features, the block "4. Cam kết bảo vệ quyền riêng tư & Nguyên tắc AI" and the buttons "Hoàn tác", "Thu hồi toàn bộ", "Lưu lựa chọn".
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("AIC_02 AI Consent interface on Coc Coc", async ({ page }) => {
    // Steps: 1. Open CocCoc. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. Click the avatar button at the top right of the screen and click the menu "Quyền sử dụng AI" (/user/ai-consent). 4. Check the layout, colors, fonts and alignment of the title "Quyền riêng tư & AI", the block "1. Kích hoạt quyền riêng tư AI cho dữ liệu cá nhân", the 3 data scopes, the 3 AI features, the block "4. Cam kết bảo vệ quyền riêng tư & Nguyên tắc AI" and the buttons "Hoàn tác", "Thu hồi toàn bộ", "Lưu lựa chọn".
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("AIC_03 AI Consent interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open Microsoft Edge. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. Click the avatar button at the top right of the screen and click the menu "Quyền sử dụng AI" (/user/ai-consent). 4. Check the layout, colors, fonts and alignment of the title "Quyền riêng tư & AI", the block "1. Kích hoạt quyền riêng tư AI cho dữ liệu cá nhân", the 3 data scopes, the 3 AI features, the block "4. Cam kết bảo vệ quyền riêng tư & Nguyên tắc AI" and the buttons "Hoàn tác", "Thu hồi toàn bộ", "Lưu lựa chọn".
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("AIC_04 AI Consent interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open Mozilla Firefox. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. Click the avatar button at the top right of the screen and click the menu "Quyền sử dụng AI" (/user/ai-consent). 4. Check the layout, colors, fonts and alignment of the title "Quyền riêng tư & AI", the block "1. Kích hoạt quyền riêng tư AI cho dữ liệu cá nhân", the 3 data scopes, the 3 AI features, the block "4. Cam kết bảo vệ quyền riêng tư & Nguyên tắc AI" and the buttons "Hoàn tác", "Thu hồi toàn bộ", "Lưu lựa chọn".
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("AIC_05 AI Consent responsive interface on mobile", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. Press F12, click the device toolbar and select iPhone 12 Pro (390x844), then iPad (768x1024). 3. Click the avatar button at the top right of the screen and click the menu "Quyền sử dụng AI" (/user/ai-consent). 4. Scroll the page and check the switch, the 3 data scopes, the 3 AI features and the 3 buttons.
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("AIC_06 Consent dialog on first use", async ({ page }) => {
    // Steps: 1. Log in as a newly created Member who never saved the AI consent (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. Click the round robot button at the bottom right of the screen (title "Mở Trợ lý AI Phả Hệ"). 3. Read the chat window (the system shows no consent dialog; the consent is set on the page "Quyền riêng tư & AI").
    // Expected: AI consent dialog is displayed before using AI features
  });

  test.fixme("AIC_07 Accept AI consent", async ({ page }) => {
    // Steps: 1. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TƯ LIỆU & AI", click the menu "Quyền riêng tư & AI" (/user/ai-consent). 3. Turn on the switch "Cho phép AI xử lý dữ liệu của tôi" (block "1. Kích hoạt quyền riêng tư AI cho dữ liệu cá nhân"). 4. In the block "2. Phạm vi dữ liệu được phép xử lý", tick "Dữ liệu cá nhân" (the page has no checkbox "I agree"). 5. Click the button "Lưu lựa chọn", then click the button "Xác nhận lưu" in the dialog "Xác nhận lưu thay đổi quyền AI?". 6. Read the notice and the line "Cập nhật lần cuối: …".
    // Expected: Message "AI consent saved"; AI features become available
  });

  test.fixme("AIC_08 Decline AI consent", async ({ page }) => {
    // Steps: 1. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TƯ LIỆU & AI", click the menu "Quyền riêng tư & AI" (/user/ai-consent). 3. Click the button "Thu hồi toàn bộ" (the page has no button "Decline"), then click the button "Xác nhận thu hồi" in the dialog "Thu hồi toàn bộ quyền AI?". 4. Read the notice and the counter "N/3 tính năng AI đang chọn".
    // Expected: AI features are disabled; personal data is not sent to AI
  });

  test.fixme("AIC_09 Confirm without accepting terms", async ({ page }) => {
    // Steps: 1. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TƯ LIỆU & AI", click the menu "Quyền riêng tư & AI" (/user/ai-consent). 3. Do not change anything and look at the buttons "Lưu lựa chọn" and "Hoàn tác". 4. Click the button "Lưu lựa chọn" (the page has no button "Confirm" and no checkbox "I agree").
    // Expected: Message "Please accept the terms to continue"
  });

  test.fixme("AIC_10 Withdraw AI data consent", async ({ page }) => {
    // Steps: 1. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TƯ LIỆU & AI", click the menu "Quyền riêng tư & AI" (/user/ai-consent). 3. Turn on the switch "Cho phép AI xử lý dữ liệu của tôi" (block "1. Kích hoạt quyền riêng tư AI cho dữ liệu cá nhân"). 4. Tick "Dữ liệu cá nhân" and "Phân tích quan hệ & xưng hô". 5. Click the button "Lưu lựa chọn", then click the button "Xác nhận lưu" in the dialog "Xác nhận lưu thay đổi quyền AI?". 6. Turn off the switch "Cho phép AI xử lý dữ liệu của tôi" (it is in the block "1. …", the page is "Quyền riêng tư & AI", not "Privacy Settings"). 7. Click the button "Lưu lựa chọn", then click the button "Xác nhận lưu" in the dialog "Xác nhận lưu thay đổi quyền AI?". 8. Click the round robot button at the bottom right of the screen (title "Mở Trợ lý AI Phả Hệ"). 9. Click the input box "Đặt câu hỏi về thủy tổ, cha mẹ, con cái, vai vế..." and send the question "Cho tôi biết thông tin hồ sơ của tôi".
    // Expected: AI answer does not include my personal data
  });

  test.fixme("AIC_11 Consent history in audit log", async ({ page }) => {
    // Steps: 1. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TƯ LIỆU & AI", click the menu "Quyền riêng tư & AI" (/user/ai-consent). 3. Turn on the switch "Cho phép AI xử lý dữ liệu của tôi" (block "1. Kích hoạt quyền riêng tư AI cho dữ liệu cá nhân"). 4. Tick "Dữ liệu cá nhân". 5. Click the button "Lưu lựa chọn", then click the button "Xác nhận lưu" in the dialog "Xác nhận lưu thay đổi quyền AI?". 6. Click the button "Thu hồi toàn bộ" and the button "Xác nhận thu hồi". 7. Log out, then log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 8. In the sidebar group "ĐIỀU HÀNH & PHÊ DUYỆT", click the menu "Nhật ký hoạt động". 9. Read the newest logs with the action starting with "ai_consent." (the description, the time and the actor).
    // Expected: Consent and withdrawal time are recorded in the audit log
  });

});

test.describe("ProposalApproval", () => {
  test.fixme("PA_01 Proposals interface on Chrome", async ({ page }) => {
    // Steps: 1. Open Google Chrome. 2. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "HỒ SƠ & CÀI ĐẶT", click the menu "Đề xuất của tôi" (/user/proposals). 4. Check the layout, colors, fonts and alignment of the banner "Đề xuất cập nhật gia phả", the button "Tạo đề xuất", the 4 summary cards, the 2 filters, the search box and the table.
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("PA_02 Proposals interface on Coc Coc", async ({ page }) => {
    // Steps: 1. Open CocCoc. 2. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "HỒ SƠ & CÀI ĐẶT", click the menu "Đề xuất của tôi" (/user/proposals). 4. Check the layout, colors, fonts and alignment of the banner "Đề xuất cập nhật gia phả", the button "Tạo đề xuất", the 4 summary cards, the 2 filters, the search box and the table.
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("PA_03 Proposals interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open Microsoft Edge. 2. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "HỒ SƠ & CÀI ĐẶT", click the menu "Đề xuất của tôi" (/user/proposals). 4. Check the layout, colors, fonts and alignment of the banner "Đề xuất cập nhật gia phả", the button "Tạo đề xuất", the 4 summary cards, the 2 filters, the search box and the table.
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("PA_04 Proposals interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open Mozilla Firefox. 2. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "HỒ SƠ & CÀI ĐẶT", click the menu "Đề xuất của tôi" (/user/proposals). 4. Check the layout, colors, fonts and alignment of the banner "Đề xuất cập nhật gia phả", the button "Tạo đề xuất", the 4 summary cards, the 2 filters, the search box and the table.
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("PA_05 Proposals responsive interface on mobile", async ({ page }) => {
    // Steps: 1. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. Press F12, click the device toolbar and select iPhone 12 Pro (390x844), then iPad (768x1024). 3. In the sidebar group "HỒ SƠ & CÀI ĐẶT", click the menu "Đề xuất của tôi" (/user/proposals). 4. Scroll the page and check the 4 summary cards, the filters and the table (each row is shown as a card).
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("PA_06 Submit profile correction proposal", async ({ page }) => {
    // Steps: 1. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "HỒ SƠ & CÀI ĐẶT", click the menu "Đề xuất của tôi" (/user/proposals). 3. Click the button "Tạo đề xuất". 4. In the select "Thành viên gia đình *", choose "Nguyễn Văn An". 5. In the select "Loại đề xuất *", choose "Cập nhật hồ sơ". 6. In the select "Trường thông tin *", choose "Ngày sinh". 7. In the input "Giá trị hiện tại", enter "Chưa có". 8. In the input "Giá trị đề xuất *", enter "20/05/1985". 9. In the textarea "Lý do / Minh chứng *", enter "Giấy khai sinh ghi ngày sinh 20/05/1985". 10. Click the button "Gửi đề xuất". 11. Read the notice and the badge in the column "Trạng thái".
    // Expected: Message "Proposal submitted successfully"; status PENDING
  });

  test.fixme("PA_07 Submit relationship proposal", async ({ page }) => {
    // Steps: 1. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "HỒ SƠ & CÀI ĐẶT", click the menu "Đề xuất của tôi" (/user/proposals). 3. Click the button "Tạo đề xuất". 4. In the select "Thành viên gia đình *", choose "Nguyễn Văn An". 5. In the select "Loại đề xuất *", choose "Quan hệ gia đình". 6. In the select "Quan hệ đề xuất *", choose "Quan hệ cha – con". 7. In the input "Giá trị đề xuất *", enter "Nguyễn Hoàng Long". 8. In the textarea "Lý do / Minh chứng *", enter "Theo gia phả giấy của dòng họ". 9. Click the button "Gửi đề xuất" (the form has no select for two persons; the proposed person is typed in "Giá trị đề xuất *"). 10. Log out, then log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 11. In the sidebar group "ĐIỀU HÀNH & PHÊ DUYỆT", click the menu "Phê duyệt đề xuất" (/clan-admin/approvals), then click the tab "Đề xuất chỉnh sửa gia phả (N)". 12. Read the list of the tab (the proposal of the Member is not in this list).
    // Expected: Message "Proposal submitted successfully"; tree is not changed before approval
  });

  test.fixme("PA_08 Submit proposal without reason", async ({ page }) => {
    // Steps: 1. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "HỒ SƠ & CÀI ĐẶT", click the menu "Đề xuất của tôi" (/user/proposals). 3. Click the button "Tạo đề xuất". 4. In the select "Thành viên gia đình *", choose "Nguyễn Văn An". 5. In the select "Loại đề xuất *", choose "Cập nhật hồ sơ". 6. In the select "Trường thông tin *", choose "Ngày sinh". 7. In the input "Giá trị đề xuất *", enter "20/05/1985". 8. Click the button "Gửi đề xuất". 9. Read the message under "Lý do / Minh chứng *".
    // Expected: Message "Please enter the reason"
  });

  test.fixme("PA_09 Relationship that creates an ancestor loop", async ({ page }) => {
    // Steps: 1. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "HỒ SƠ & CÀI ĐẶT", click the menu "Đề xuất của tôi" (/user/proposals). 3. Click the button "Tạo đề xuất". 4. In the select "Thành viên gia đình *", choose "Nguyễn Văn An". 5. In the select "Loại đề xuất *", choose "Quan hệ gia đình". 6. In the select "Quan hệ đề xuất *", choose "Quan hệ cha – con". 7. In the input "Giá trị đề xuất *", enter "Nguyễn Văn An". 8. In the textarea "Lý do / Minh chứng *", enter "Đề xuất để kiểm tra vòng lặp tổ tiên". 9. Click the button "Gửi đề xuất" (select the same member as father and child; the form does not check the ancestor loop).
    // Expected: Message "Invalid relationship: ancestor loop detected"
  });

  test.fixme("PA_10 View my proposals", async ({ page }) => {
    // Steps: 1. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "HỒ SƠ & CÀI ĐẶT", click the menu "Đề xuất của tôi" (/user/proposals). 3. Create a proposal with the button "Tạo đề xuất" (fill all fields marked *, click "Gửi đề xuất"). 4. Read the 4 summary cards and the table of proposals. 5. In the filter "Tất cả trạng thái", select "Chờ duyệt", "Đã duyệt", "Từ chối" one by one and read the table.
    // Expected: List shows only my proposals with status PENDING / APPROVED / REJECTED
  });

  test.fixme("PA_11 Approve profile proposal", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "ĐIỀU HÀNH & PHÊ DUYỆT", click the menu "Phê duyệt đề xuất" (/clan-admin/approvals), then click the tab "Đề xuất chỉnh sửa gia phả (N)". 3. Read the pending cards (the title, the badge "Chờ duyệt", the buttons "Chấp thuận" and "Từ chối"). 4. Click the button "Chấp thuận" of a profile proposal. 5. Read the notice and the badge of the card.
    // Expected: Message "Proposal approved"; profile data is updated
  });

  test.fixme("PA_12 Reject proposal", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "ĐIỀU HÀNH & PHÊ DUYỆT", click the menu "Phê duyệt đề xuất" (/clan-admin/approvals), then click the tab "Đề xuất chỉnh sửa gia phả (N)". 3. Click the button "Từ chối" of a pending proposal (the card has no textarea for the reason and no button "Confirm"). 4. Read the error message.
    // Expected: Message "Proposal rejected"; official data is not changed
  });

  test.fixme("PA_13 Family Admin approves relationship proposal", async ({ page }) => {
    // Steps: 1. Log in as a Family Admin of the clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "ĐIỀU HÀNH & PHÊ DUYỆT", click the menu "Phê duyệt đề xuất" (/clan-admin/approvals), then click the tab "Đề xuất chỉnh sửa gia phả (N)". 3. Click the button "Chấp thuận" of a relationship proposal. 4. Open the menu "Danh sách nhân khẩu" to check the new relationship (the system has no permission "RELATION_APPROVE").
    // Expected: Relationship is added to the tree
  });

  test.fixme("PA_14 Family Admin without approval permission", async ({ page }) => {
    // Steps: 1. Log in as a Family Admin of the clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "ĐIỀU HÀNH & PHÊ DUYỆT", click the menu "Phê duyệt đề xuất" (/clan-admin/approvals), then click the tab "Đề xuất chỉnh sửa gia phả (N)". 3. Read the buttons of a pending card (the permission "RELATION_APPROVE" does not exist; every Family Admin sees "Chấp thuận" and "Từ chối"). 4. Open the API with the token of this Family Admin and try POST/PATCH on the proposal (the proposals are kept in the browser, there is no API).
    // Expected: "Approve" / "Reject" buttons are hidden; API returns 403
  });

  test.fixme("PA_15 Approve an already rejected proposal", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "ĐIỀU HÀNH & PHÊ DUYỆT", click the menu "Phê duyệt đề xuất" (/clan-admin/approvals), then click the tab "Đề xuất chỉnh sửa gia phả (N)". 3. Find a card with the badge "Từ chối" (reject a pending proposal first if there is none). 4. Look for the buttons "Chấp thuận" and "Từ chối" on this card (they appear only on cards with the badge "Chờ duyệt").
    // Expected: Message "Only pending proposals can be processed"
  });

});

test.describe("MemorialReminder", () => {
  test.fixme("MDR_01 Memorial Dates interface on Chrome", async ({ page }) => {
    // Steps: 1. Open Google Chrome. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Sự kiện & Ngày giỗ" (/user/events). Click the tab "Lịch ngày giỗ". 4. Check the layout, colors, fonts and alignment of the banner "Sự kiện & Ngày giỗ dòng họ", the 4 counters, the 3 tabs, the toolbar (the search box "Tìm tên tiền nhân, vai vế, quan hệ hoặc ghi chú cúng giỗ...", the filter and the sort selects) and the cards of the memorial days.
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("MDR_02 Memorial Dates interface on Coc Coc", async ({ page }) => {
    // Steps: 1. Open CocCoc. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Sự kiện & Ngày giỗ" (/user/events). Click the tab "Lịch ngày giỗ". 4. Check the layout, colors, fonts and alignment of the banner "Sự kiện & Ngày giỗ dòng họ", the 4 counters, the 3 tabs, the toolbar (the search box "Tìm tên tiền nhân, vai vế, quan hệ hoặc ghi chú cúng giỗ...", the filter and the sort selects) and the cards of the memorial days.
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("MDR_03 Memorial Dates interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open Microsoft Edge. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Sự kiện & Ngày giỗ" (/user/events). Click the tab "Lịch ngày giỗ". 4. Check the layout, colors, fonts and alignment of the banner "Sự kiện & Ngày giỗ dòng họ", the 4 counters, the 3 tabs, the toolbar (the search box "Tìm tên tiền nhân, vai vế, quan hệ hoặc ghi chú cúng giỗ...", the filter and the sort selects) and the cards of the memorial days.
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("MDR_04 Memorial Dates interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open Mozilla Firefox. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Sự kiện & Ngày giỗ" (/user/events). Click the tab "Lịch ngày giỗ". 4. Check the layout, colors, fonts and alignment of the banner "Sự kiện & Ngày giỗ dòng họ", the 4 counters, the 3 tabs, the toolbar (the search box "Tìm tên tiền nhân, vai vế, quan hệ hoặc ghi chú cúng giỗ...", the filter and the sort selects) and the cards of the memorial days.
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("MDR_05 Memorial Dates responsive interface on mobile", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. Press F12, click the device toolbar and select iPhone 12 Pro (390x844), then iPad (768x1024). 3. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Sự kiện & Ngày giỗ" (/user/events). Click the tab "Lịch ngày giỗ". 4. Scroll the page and check the counters, the tabs, the toolbar and the cards.
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("MDR_06 Add memorial date", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Sự kiện & Ngày giỗ" (/user/events). 3. Click the tab "Lịch ngày giỗ". 4. Click the button "Thêm ngày giỗ". 5. In the input "Họ tên người đã mất *", enter "Cụ Nguyễn Văn Tổ". 6. In the input "Đời (Thế hệ) *", enter 1. 7. In the date input "Ngày mất (Dương lịch) *", enter 15/09/1972. 8. In the date input "Ngày cúng tưởng niệm (Dương lịch) *", enter 15/09/2026. 9. In the input "Ngày Âm lịch tương ứng", enter "15/08 Âm lịch". 10. In the input "Mối quan hệ / Vai vế trong họ *", enter "Thủy Tổ Chi Trưởng". 11. Click the button "Lưu ngày giỗ" (the form has no select of deceased persons: the name and the lunar date are typed by hand).
    // Expected: Message "Memorial date added successfully"
  });

  test.fixme("MDR_07 Add memorial date for a living person", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Sự kiện & Ngày giỗ" (/user/events). 3. Click the tab "Lịch ngày giỗ". 4. Click the button "Thêm ngày giỗ". 5. In the input "Họ tên người đã mất *", enter "Trần Thị Lan". 6. In the input "Đời (Thế hệ) *", enter 2. 7. In the date input "Ngày mất (Dương lịch) *", enter 01/01/2020. 8. In the date input "Ngày cúng tưởng niệm (Dương lịch) *", enter 01/01/2027. 9. In the input "Mối quan hệ / Vai vế trong họ *", enter "Mẹ". 10. Click the button "Lưu ngày giỗ" (Trần Thị Lan is a living person; the form does not check it).
    // Expected: Living persons are not listed / message "Memorial dates apply only to deceased persons"
  });

  test.fixme("MDR_08 Add memorial date by solar calendar", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Sự kiện & Ngày giỗ" (/user/events). 3. Click the tab "Lịch ngày giỗ". 4. Click the button "Thêm ngày giỗ". 5. In the input "Họ tên người đã mất *", enter "Cụ Nguyễn Văn Tổ". 6. In the input "Đời (Thế hệ) *", enter 1. 7. In the date input "Ngày mất (Dương lịch) *", enter 15/09/1972. 8. In the date input "Ngày cúng tưởng niệm (Dương lịch) *", enter 15/09/2026. 9. In the input "Mối quan hệ / Vai vế trong họ *", enter "Thủy Tổ Chi Trưởng". 10. Click the button "Lưu ngày giỗ". 11. Read the lunar date on the new card (the form has no calendar select and no conversion; an empty "Ngày Âm lịch tương ứng" is shown as "Chưa cập nhật ngày Âm lịch").
    // Expected: Date is saved and the converted lunar date is displayed
  });

  test.fixme("MDR_09 Edit memorial date", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Sự kiện & Ngày giỗ" (/user/events). 3. Click the tab "Lịch ngày giỗ". 4. On the card of a memorial day, click the button "Sửa". 5. In the date input "Ngày cúng tưởng niệm (Dương lịch) *", enter a new date. 6. Click the button "Lưu ngày giỗ" (the button is named "Lưu ngày giỗ", not "Update").
    // Expected: Message "Memorial date updated successfully"
  });

  test.fixme("MDR_10 Delete memorial date", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Sự kiện & Ngày giỗ" (/user/events). 3. Click the tab "Lịch ngày giỗ". 4. On the card of a memorial day, click the red button with the trash icon (it has no text). 5. Read the dialog "Xóa ngày giỗ tưởng niệm?" and click the button "Xóa ngày giỗ".
    // Expected: Shows "Are you sure to delete?" warning; message "Deleted successfully"
  });

  test.fixme("MDR_11 Set reminder", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Sự kiện & Ngày giỗ" (/user/events). 3. Click the tab "Lịch ngày giỗ". 4. On the card of a memorial day, click the switch under the text "Bật nhắc"/"Tắt" (title "Bật nhắc lịch") (the page has no select "3 days before"). 5. Click the button "Chi tiết" and read the line "Trạng thái nhắc lịch".
    // Expected: Reminder is saved
  });

  test.fixme("MDR_12 Receive scheduled reminder", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Sự kiện & Ngày giỗ" (/user/events). 3. Click the tab "Lịch ngày giỗ". 4. Turn on the switch of reminder of a memorial day. 5. Log out, then log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 6. Wait until 7 days before the solar date of the memorial day, then click the bell button at the top right (the system has no scheduled reminder and no notification for this).
    // Expected: Member receives an in-app notification 3 days before the lunar date
  });

  test.fixme("MDR_13 Reminder for a leap-month date", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Sự kiện & Ngày giỗ" (/user/events). 3. Click the tab "Lịch ngày giỗ". 4. Click the button "Thêm ngày giỗ". 5. In the input "Họ tên người đã mất *", enter "Cụ Nguyễn Văn Tổ". 6. In the input "Đời (Thế hệ) *", enter 1. 7. In the date input "Ngày mất (Dương lịch) *", enter 15/09/1972. 8. In the date input "Ngày cúng tưởng niệm (Dương lịch) *", enter 15/09/2026. 9. In the input "Ngày Âm lịch tương ứng", enter "15/02 Âm lịch (tháng nhuận)". 10. In the input "Mối quan hệ / Vai vế trong họ *", enter "Thủy Tổ Chi Trưởng". 11. Click the button "Lưu ngày giỗ". 12. Read the lunar date on the card (the system keeps the text and does not convert it to a solar date).
    // Expected: Reminder is sent on the correct solar date
  });

  test.fixme("MDR_14 Unfollow memorial date", async ({ page }) => {
    // Steps: 1. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "ĐỜI SỐNG DÒNG HỌ", click the menu "Sự kiện & Ngày giỗ" (/user/events). 3. Click the tab "Lịch ngày giỗ". 4. On the card of a memorial day, click the switch under the text "Bật nhắc" to turn it off. 5. Read the notice and the text under the switch.
    // Expected: No reminder is sent to this member
  });

});

test.describe("FamilyEvent", () => {
  test.fixme("FE_01 Family Events interface on Chrome", async ({ page }) => {
    // Steps: 1. Open Google Chrome. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Sự kiện & Ngày giỗ" (/user/events). 4. Check the layout, colors, fonts and alignment of the banner "Sự kiện & Ngày giỗ dòng họ", the button "Thêm sự kiện", the 4 counters, the 3 tabs, the toolbar (the search box "Tìm tên sự kiện, địa điểm, đơn vị tổ chức...", the type and status selects) and the cards of events.
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("FE_02 Family Events interface on Coc Coc", async ({ page }) => {
    // Steps: 1. Open CocCoc. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Sự kiện & Ngày giỗ" (/user/events). 4. Check the layout, colors, fonts and alignment of the banner "Sự kiện & Ngày giỗ dòng họ", the button "Thêm sự kiện", the 4 counters, the 3 tabs, the toolbar (the search box "Tìm tên sự kiện, địa điểm, đơn vị tổ chức...", the type and status selects) and the cards of events.
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("FE_03 Family Events interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open Microsoft Edge. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Sự kiện & Ngày giỗ" (/user/events). 4. Check the layout, colors, fonts and alignment of the banner "Sự kiện & Ngày giỗ dòng họ", the button "Thêm sự kiện", the 4 counters, the 3 tabs, the toolbar (the search box "Tìm tên sự kiện, địa điểm, đơn vị tổ chức...", the type and status selects) and the cards of events.
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("FE_04 Family Events interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open Mozilla Firefox. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Sự kiện & Ngày giỗ" (/user/events). 4. Check the layout, colors, fonts and alignment of the banner "Sự kiện & Ngày giỗ dòng họ", the button "Thêm sự kiện", the 4 counters, the 3 tabs, the toolbar (the search box "Tìm tên sự kiện, địa điểm, đơn vị tổ chức...", the type and status selects) and the cards of events.
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("FE_05 Family Events responsive interface on mobile", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. Press F12, click the device toolbar and select iPhone 12 Pro (390x844), then iPad (768x1024). 3. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Sự kiện & Ngày giỗ" (/user/events). 4. Scroll the page and check the counters, the tabs, the toolbar and the cards.
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("FE_06 Create event", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Sự kiện & Ngày giỗ" (/user/events). 3. Click the button "Thêm sự kiện". 4. In the input "Tên sự kiện *", enter "Đại hội dòng họ 2026". 5. In the date input "Ngày bắt đầu *", enter 20/12/2026. 6. In the date input "Ngày kết thúc *", enter 20/12/2026. 7. In the input "Thời gian *", enter "07:30 – 16:30". 8. In the input "Địa điểm tổ chức *", enter "Nhà thờ họ". 9. In the input "Đơn vị / Ban tổ chức *", enter "Ban trị sự". 10. In the select "Loại sự kiện", choose "Họp dòng họ" and in the textarea "Mô tả mục đích" enter a description. 11. Click the button "Lưu sự kiện".
    // Expected: Message "Event created successfully"
  });

  test.fixme("FE_07 Create event without name", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Sự kiện & Ngày giỗ" (/user/events). 3. Click the button "Thêm sự kiện". 4. In the date input "Ngày bắt đầu *", enter 20/12/2026. 5. In the date input "Ngày kết thúc *", enter 20/12/2026. 6. In the input "Thời gian *", enter "07:30 – 16:30". 7. In the input "Địa điểm tổ chức *", enter "Nhà thờ họ". 8. In the input "Đơn vị / Ban tổ chức *", enter "Ban trị sự". 9. Click the button "Lưu sự kiện".
    // Expected: Message "Please enter the event name"
  });

  test.fixme("FE_08 End time earlier than start time", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Sự kiện & Ngày giỗ" (/user/events). 3. Click the button "Thêm sự kiện". 4. In the input "Tên sự kiện *", enter "Đại hội dòng họ 2026". 5. In the date input "Ngày bắt đầu *", enter 20/12/2026. 6. In the date input "Ngày kết thúc *", enter 10/12/2026. 7. In the input "Thời gian *", enter "07:30 – 16:30". 8. In the input "Địa điểm tổ chức *", enter "Nhà thờ họ". 9. In the input "Đơn vị / Ban tổ chức *", enter "Ban trị sự". 10. Click the button "Lưu sự kiện" (the form has dates only; "Ngày kết thúc *" is compared with "Ngày bắt đầu *").
    // Expected: Message "End time must be after start time"
  });

  test.fixme("FE_09 Edit event", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Sự kiện & Ngày giỗ" (/user/events). 3. On the card of the event, click the button "Sửa". 4. In the input "Địa điểm tổ chức *", enter a new place. 5. Click the button "Lưu sự kiện" (the button is named "Lưu sự kiện", not "Update").
    // Expected: Message "Event updated successfully"
  });

  test.fixme("FE_10 Cancel event", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Sự kiện & Ngày giỗ" (/user/events). 3. On the card of the event, click the button "Sửa". 4. In the select "Trạng thái", choose "Đã hủy" (the page has no button "Cancel event"; the red trash button deletes the event). 5. Click the button "Lưu sự kiện". 6. Read the badge on the card.
    // Expected: Event status becomes CANCELLED; history is kept
  });

  test.fixme("FE_11 Register for event", async ({ page }) => {
    // Steps: 1. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "ĐỜI SỐNG DÒNG HỌ", click the menu "Sự kiện & Ngày giỗ" (/user/events). 3. On the card of the event, click the button "Xem chi tiết". 4. Look for the button "Register" in the window of the event (the Member can only read; the Clan Leader adds participants in the input "Nhập tên thành viên..." with the button "Thêm").
    // Expected: Message "Registered successfully"; member appears in the participant list
  });

  test.fixme("FE_12 Cancel event registration", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Sự kiện & Ngày giỗ" (/user/events). 3. On the card of the event, click the button "Xem chi tiết". 4. Click the red trash button next to a participant (the Member has no button "Cancel registration"; the Clan Leader removes the participant). 5. Click the button "Xóa khỏi danh sách" in the dialog "Xóa người tham dự?".
    // Expected: Member is removed from the participant list
  });

  test.fixme("FE_13 Register for a closed event", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Sự kiện & Ngày giỗ" (/user/events). 3. Click the card of an event whose badge is "Đã hủy" or "Đã kết thúc" and click "Xem chi tiết". 4. Try to add a participant: enter a name in the input "Nhập tên thành viên..." and click the button "Thêm" (the window has no button "Register").
    // Expected: "Register" button is disabled; message "Registration is closed"
  });

  test.fixme("FE_14 View participant list", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Sự kiện & Ngày giỗ" (/user/events). 3. On the card of the event, click the button "Xem chi tiết". 4. Read the block "Danh sách người tham dự" (the name, the relationship and the select with "Đã xác nhận", "Chờ phản hồi", "Không tham dự").
    // Expected: Show list of participants with their responses
  });

  test.fixme("FE_15 Private event visibility", async ({ page }) => {
    // Steps: 1. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "ĐỜI SỐNG DÒNG HỌ", click the menu "Sự kiện & Ngày giỗ" (/user/events). 3. Read the cards of events (the form of an event has no field for private/public and no field for invited persons).
    // Expected: Private event is not displayed
  });

});

test.describe("FamilyFund", () => {
  test.fixme("FF_01 Family Funds interface on Chrome", async ({ page }) => {
    // Steps: 1. Open Google Chrome. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Quỹ họ & Công đức" (/user/funds). 4. Check the layout, colors, fonts and alignment of the banner "QUẢN LÝ QUỸ & TÀI CHÍNH DÒNG TỘC", the button "Tạo quỹ mới", the 4 counters, the 6 tabs and the tab "Sổ cái & Giao dịch" (filters and table of donations).
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("FF_02 Family Funds interface on Coc Coc", async ({ page }) => {
    // Steps: 1. Open CocCoc. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Quỹ họ & Công đức" (/user/funds). 4. Check the layout, colors, fonts and alignment of the banner "QUẢN LÝ QUỸ & TÀI CHÍNH DÒNG TỘC", the button "Tạo quỹ mới", the 4 counters, the 6 tabs and the tab "Sổ cái & Giao dịch" (filters and table of donations).
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("FF_03 Family Funds interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open Microsoft Edge. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Quỹ họ & Công đức" (/user/funds). 4. Check the layout, colors, fonts and alignment of the banner "QUẢN LÝ QUỸ & TÀI CHÍNH DÒNG TỘC", the button "Tạo quỹ mới", the 4 counters, the 6 tabs and the tab "Sổ cái & Giao dịch" (filters and table of donations).
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("FF_04 Family Funds interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open Mozilla Firefox. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Quỹ họ & Công đức" (/user/funds). 4. Check the layout, colors, fonts and alignment of the banner "QUẢN LÝ QUỸ & TÀI CHÍNH DÒNG TỘC", the button "Tạo quỹ mới", the 4 counters, the 6 tabs and the tab "Sổ cái & Giao dịch" (filters and table of donations).
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("FF_05 Family Funds responsive interface on mobile", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. Press F12, click the device toolbar and select iPhone 12 Pro (390x844), then iPad (768x1024). 3. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Quỹ họ & Công đức" (/user/funds). 4. Scroll the page and check the counters, the 6 tabs and the table.
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("FF_06 Create fund", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Quỹ họ & Công đức" (/user/funds). 3. Click the button "Tạo quỹ mới". 4. In the input "Tên quỹ dòng họ *", enter "Quỹ Khuyến học Nguyễn Tộc". 5. In the input "Mục đích thành lập quỹ *", enter "Trao học bổng con cháu". 6. Click the button "Lưu thông tin quỹ".
    // Expected: Message "Fund created successfully"
  });

  test.fixme("FF_07 Add income transaction", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Quỹ họ & Công đức" (/user/funds). 3. Click the tab "Cấu hình tài khoản & QR", enter "Vietcombank", "QUY DONG HO", "0123456789" and click "Lưu cấu hình tài khoản" (once per clan). 4. Click the tab "Đóng góp quỹ". 5. In the select "Chọn mục đích quỹ *", choose "Quỹ Khuyến học Nguyễn Tộc". 6. In the input "Số tiền đóng góp (VNĐ) *", enter 500000. 7. Click the button "Tạo mã đóng góp & Lấy thông tin chuyển khoản". 8. Click "Tải lên ảnh biên lai giao dịch" and choose a PNG/JPEG image, then click "Gửi minh chứng đóng góp" (there is no field to choose "Income"/"Expense"). 9. Click the tab "Chờ xác nhận", click "Xác nhận đã nhận tiền" and click "Xác nhận đã nhận tiền" in the dialog. 10. Read the counter "Tổng tiền đã xác nhận".
    // Expected: Message "Transaction added"; balance increases by 500,000 VND
  });

  test.fixme("FF_08 Expense greater than fund balance", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Quỹ họ & Công đức" (/user/funds). 3. Look in the 6 tabs for a button to add an expense (the system has only the donations of members, shown in the tab "Sổ cái & Giao dịch"; there is no expense and no balance check). 4. Read the counters and the table.
    // Expected: Message "Expense exceeds the fund balance"
  });

  test.fixme("FF_09 Enter invalid amount", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Quỹ họ & Công đức" (/user/funds). 3. Click the tab "Đóng góp quỹ". 4. In the select "Chọn mục đích quỹ *", choose a fund. 5. In the input "Số tiền đóng góp (VNĐ) *", enter -5000 (the input does not accept text). 6. Click the button "Tạo mã đóng góp & Lấy thông tin chuyển khoản".
    // Expected: Message "Please enter a valid amount"
  });

  test.fixme("FF_10 Export fund report", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Quỹ họ & Công đức" (/user/funds). 3. Look for a button to export the fund report in the 6 tabs "Sổ cái & Giao dịch", "Chờ xác nhận", "Quản lý các quỹ", "Cấu hình tài khoản & QR", "Đóng góp quỹ", "Bảng vinh danh" (the page has no export button and no select of period).
    // Expected: Excel file with income, expense and balance of the period is downloaded
  });

  test.fixme("FF_11 View fund with view permission", async ({ page }) => {
    // Steps: 1. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "ĐỜI SỐNG DÒNG HỌ", click the menu "Quỹ & Đóng góp" (/user/funds). 3. Read the 4 tabs ("Các quỹ dòng họ", "Chuyển khoản & Đóng góp", "Lịch sử đóng góp của tôi", "Bảng vinh danh") and the cards of funds (the permission "FUND_VIEW" does not exist; every Member sees these tabs).
    // Expected: Only shared fund information is displayed
  });

  test.fixme("FF_12 View fund without view permission", async ({ page }) => {
    // Steps: 1. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "ĐỜI SỐNG DÒNG HỌ", click the menu "Quỹ & Đóng góp" (/user/funds). 3. Read the page (the permission "FUND_VIEW" does not exist, so the page is always shown to a Member). 4. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) and copy "access_token". 5. Add the header "Authorization: Bearer <access_token>". 6. Send GET /api/v1/clans/{clan_id of another clan}/funds and read the message of the error 403.
    // Expected: Message "You do not have permission to view funds"
  });

  test.fixme("FF_13 Add transaction without manage permission", async ({ page }) => {
    // Steps: 1. Log in as a Family Admin of the clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click the menu "Quỹ họ & Công đức" (/user/funds). 3. Click the tab "Chờ xác nhận" and click the button "Xác nhận đã nhận tiền" of a donation (the permission "FUND_MANAGE" does not exist; the Family Admin sees the buttons "Tạo quỹ mới" and "Xác nhận đã nhận tiền"). 4. Read the error notice.
    // Expected: "Add transaction" is hidden; API returns 403
  });

});

test.describe("DigitalArchive", () => {
  test.fixme("DA_01 Digital Archive interface on Chrome", async ({ page }) => {
    // Steps: 1. Open Google Chrome. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Tư liệu lịch sử & Sắc phong" (/user/documents). 4. Check the layout, colors, fonts and alignment of the banner "Lưu trữ gia tộc", the button "Thêm tư liệu", the 4 cards, the toolbar (search, 2 selects, "Từ ngày", "Đặt lại"), the 2 view buttons and the cards of documents.
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("DA_02 Digital Archive interface on Coc Coc", async ({ page }) => {
    // Steps: 1. Open CocCoc. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Tư liệu lịch sử & Sắc phong" (/user/documents). 4. Check the layout, colors, fonts and alignment of the banner "Lưu trữ gia tộc", the button "Thêm tư liệu", the 4 cards, the toolbar (search, 2 selects, "Từ ngày", "Đặt lại"), the 2 view buttons and the cards of documents.
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("DA_03 Digital Archive interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open Microsoft Edge. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Tư liệu lịch sử & Sắc phong" (/user/documents). 4. Check the layout, colors, fonts and alignment of the banner "Lưu trữ gia tộc", the button "Thêm tư liệu", the 4 cards, the toolbar (search, 2 selects, "Từ ngày", "Đặt lại"), the 2 view buttons and the cards of documents.
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("DA_04 Digital Archive interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open Mozilla Firefox. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Tư liệu lịch sử & Sắc phong" (/user/documents). 4. Check the layout, colors, fonts and alignment of the banner "Lưu trữ gia tộc", the button "Thêm tư liệu", the 4 cards, the toolbar (search, 2 selects, "Từ ngày", "Đặt lại"), the 2 view buttons and the cards of documents.
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("DA_05 Digital Archive responsive interface on mobile", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. Press F12, click the device toolbar and select iPhone 12 Pro (390x844), then iPad (768x1024). 3. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Tư liệu lịch sử & Sắc phong" (/user/documents). 4. Scroll the page and check the cards, the toolbar and the 2 view buttons.
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("DA_06 Upload image to archive", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Tư liệu lịch sử & Sắc phong" (/user/documents). 3. Click the button "Thêm tư liệu". 4. Click the link "chọn từ thiết bị" in the box "Kéo và thả tệp vào đây" and choose a JPG image of 3 MB. 5. Check the input "Tên hiển thị *" and the select "Loại tư liệu" (the form has no select to link a person). 6. Click the button "Lưu tư liệu".
    // Expected: Message "Uploaded successfully"; file appears in the archive
  });

  test.fixme("DA_07 Upload oversized file", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Tư liệu lịch sử & Sắc phong" (/user/documents). 3. Click the button "Thêm tư liệu". 4. Click the link "chọn từ thiết bị" in the box "Kéo và thả tệp vào đây" and choose a file of 60 MB (for example a .mp4 or a .pdf). 5. Read the file name under the box and the red message (the limit is 5 MB for an image and 250 MB for the other files). 6. Click the button "Lưu tư liệu".
    // Expected: Message "File size exceeds the limit"
  });

  test.fixme("DA_08 Upload unsupported file format", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Tư liệu lịch sử & Sắc phong" (/user/documents). 3. Click the button "Thêm tư liệu". 4. Click the link "chọn từ thiết bị", select "All files" in the file dialog of the browser and choose a file .exe. 5. Read the file name under the box and the red message, then click the button "Lưu tư liệu".
    // Expected: Message "File format is not supported"
  });

  test.fixme("DA_09 Search archive by keyword", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Tư liệu lịch sử & Sắc phong" (/user/documents). 3. Enter "gia pha" in the search box "Tìm tên, người tải lên, thẻ..." (the search compares accents). 4. Read the cards.
    // Expected: Matching documents are listed
  });

  test.fixme("DA_10 ADMIN_ONLY document visibility", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Tư liệu lịch sử & Sắc phong" (/user/documents). 3. On the card of a document, click the button "Sửa" and look for a select of visibility (the form has only "Tên hiển thị *", "Loại tư liệu", "Thẻ", "Mô tả"); click "Hủy". 4. Log out, then log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 5. In the sidebar group "TƯ LIỆU & AI", click the menu "Tư liệu lịch sử" (/user/documents). 6. Read the list of documents.
    // Expected: ADMIN_ONLY document is not displayed
  });

  test.fixme("DA_11 Submit material for review", async ({ page }) => {
    // Steps: 1. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TƯ LIỆU & AI", click the menu "Tư liệu lịch sử" (/user/documents). 3. Click the button "Thêm tư liệu" at the top right (the button is disabled, the title is "Bạn không có quyền tải tư liệu"; there is no button "Submit material").
    // Expected: Message "Submitted for review"; file is not published before approval
  });

  test.fixme("DA_12 Delete document", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Tư liệu lịch sử & Sắc phong" (/user/documents). 3. On the card of a document, click the red button with the trash icon. 4. Read the dialog "Xóa tư liệu?" and click the button "Xóa tư liệu".
    // Expected: Message "Deleted successfully"
  });

});

test.describe("ImportExport", () => {
  test.fixme("IE_01 Import / Export interface on Chrome", async ({ page }) => {
    // Steps: 1. Open Google Chrome. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "ĐIỀU HÀNH & PHÊ DUYỆT", click the menu "Nhập xuất Excel gia phả" (/clan-admin/import-export). 4. Check the layout, colors, fonts and alignment of the title "Nhập xuất dữ liệu gia tộc", the button "Xuất file Excel / CSV", the block "Nhập phả hệ bằng AI từ file Excel (.xlsx, .xls)" and the upload box.
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("IE_02 Import / Export interface on Coc Coc", async ({ page }) => {
    // Steps: 1. Open CocCoc. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "ĐIỀU HÀNH & PHÊ DUYỆT", click the menu "Nhập xuất Excel gia phả" (/clan-admin/import-export). 4. Check the layout, colors, fonts and alignment of the title "Nhập xuất dữ liệu gia tộc", the button "Xuất file Excel / CSV", the block "Nhập phả hệ bằng AI từ file Excel (.xlsx, .xls)" and the upload box.
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("IE_03 Import / Export interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open Microsoft Edge. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "ĐIỀU HÀNH & PHÊ DUYỆT", click the menu "Nhập xuất Excel gia phả" (/clan-admin/import-export). 4. Check the layout, colors, fonts and alignment of the title "Nhập xuất dữ liệu gia tộc", the button "Xuất file Excel / CSV", the block "Nhập phả hệ bằng AI từ file Excel (.xlsx, .xls)" and the upload box.
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("IE_04 Import / Export interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open Mozilla Firefox. 2. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "ĐIỀU HÀNH & PHÊ DUYỆT", click the menu "Nhập xuất Excel gia phả" (/clan-admin/import-export). 4. Check the layout, colors, fonts and alignment of the title "Nhập xuất dữ liệu gia tộc", the button "Xuất file Excel / CSV", the block "Nhập phả hệ bằng AI từ file Excel (.xlsx, .xls)" and the upload box.
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("IE_05 Import / Export responsive interface on mobile", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. Press F12, click the device toolbar and select iPhone 12 Pro (390x844), then iPad (768x1024). 3. In the sidebar group "ĐIỀU HÀNH & PHÊ DUYỆT", click the menu "Nhập xuất Excel gia phả" (/clan-admin/import-export). 4. Scroll the page and check the button "Xuất file Excel / CSV" and the upload box.
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("IE_06 Validate import file", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "ĐIỀU HÀNH & PHÊ DUYỆT", click the menu "Nhập xuất Excel gia phả" (/clan-admin/import-export). 3. Prepare an .xlsx file of 20 persons with the columns "Họ và tên", "Thân phụ", "Thân mẫu", "Hôn phối", "Đời", "Năm sinh", "Năm mất" (the page has no button to download the template). 4. Click the upload box in the block "Nhập phả hệ bằng AI từ file Excel (.xlsx, .xls)" and choose the .xlsx file. 5. Read the step "Kiểm tra và tùy chỉnh ý nghĩa các cột", then click the button "Ráp Nối Cây Phả Hệ & Xem Trước". 6. Read the cards "TỔNG NHÂN KHẨU", "QUAN HỆ GIA ĐÌNH" and the tab "Danh sách thành viên (N)" (the page has no button "Validate").
    // Expected: Validation result shows 20 valid rows
  });

  test.fixme("IE_07 Import validated persons", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "ĐIỀU HÀNH & PHÊ DUYỆT", click the menu "Nhập xuất Excel gia phả" (/clan-admin/import-export). 3. Prepare an .xlsx file of 20 persons (see the test case above) and keep the checkbox "Làm mới dữ liệu phả hệ" unticked. 4. Click the upload box in the block "Nhập phả hệ bằng AI từ file Excel (.xlsx, .xls)" and choose the .xlsx file. 5. Click the button "Ráp Nối Cây Phả Hệ & Xem Trước". 6. Click the button "Xác Nhận & Lưu Vào Cây Gia Phả". 7. Read the notice "Nhập dữ liệu gia phả thành công", then open the tree.
    // Expected: Message "Imported 20 persons successfully"; persons appear in the tree
  });

  test.fixme("IE_08 Import file missing a required column", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "ĐIỀU HÀNH & PHÊ DUYỆT", click the menu "Nhập xuất Excel gia phả" (/clan-admin/import-export). 3. Prepare an .xlsx file whose header has no "Họ và tên" column (for example only "Cha", "Đời", "Năm sinh"). 4. Click the upload box in the block "Nhập phả hệ bằng AI từ file Excel (.xlsx, .xls)" and choose the .xlsx file. 5. In the step "Kiểm tra và tùy chỉnh ý nghĩa các cột", leave no column as "Họ và tên (*)" and click the button "Ráp Nối Cây Phả Hệ & Xem Trước".
    // Expected: Message lists invalid rows; no data is imported
  });

  test.fixme("IE_09 Import file with duplicate persons", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "ĐIỀU HÀNH & PHÊ DUYỆT", click the menu "Nhập xuất Excel gia phả" (/clan-admin/import-export). 3. Prepare an .xlsx file with 2 identical rows "Nguyễn Dup A" (same generation, parents). 4. Click the upload box in the block "Nhập phả hệ bằng AI từ file Excel (.xlsx, .xls)" and choose the .xlsx file. 5. Click the button "Ráp Nối Cây Phả Hệ & Xem Trước". 6. Read the red block "Phát hiện lỗi logic phả hệ" and the button "Xác Nhận & Lưu Vào Cây Gia Phả" (it is disabled).
    // Expected: Duplicates are highlighted for review before import
  });

  test.fixme("IE_10 Import unsupported file type", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "ĐIỀU HÀNH & PHÊ DUYỆT", click the menu "Nhập xuất Excel gia phả" (/clan-admin/import-export). 3. Click the upload box in the block "Nhập phả hệ bằng AI từ file Excel (.xlsx, .xls)" and choose a .csv file (then a .pdf file). 4. Read the red message.
    // Expected: Message "Only .xlsx files are supported"
  });

  test.fixme("IE_11 Export family tree as PNG", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree). 3. Click the button "Tùy chỉnh Phả đồ & Xuất in". 4. Click the tab "Xuất bản in & Dữ liệu". 5. Click the button "Xuất ảnh PNG Siêu nét (2x - 300 DPI)" (there is no button "Export" > "PNG" on the tree). 6. Open the downloaded file "PhaDo_….png".
    // Expected: PNG image of the current tree view is downloaded
  });

  test.fixme("IE_12 Export family tree as PDF", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree). 3. Click the button "Tùy chỉnh Phả đồ & Xuất in", click the tab "Xuất bản in & Dữ liệu" and select the paper size "A3" and the landscape orientation. 4. Click the button "In ấn / Xuất PDF chuẩn Vector" (the print window of the browser opens), select "Save as PDF" and click "Save". 5. Open the saved PDF file and read the Vietnamese text.
    // Expected: PDF file of the tree is downloaded with readable Vietnamese text
  });

  test.fixme("IE_13 Export person list to Excel", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "ĐIỀU HÀNH & PHÊ DUYỆT", click the menu "Nhập xuất Excel gia phả" (/clan-admin/import-export). 3. Click the button "Xuất file Excel / CSV" (the page "Danh sách nhân khẩu" has no button "Export Excel"). 4. Open the downloaded file "danh-sach-….csv" (columns "STT", "Mã thành viên", "Họ và tên", "Giới tính", "Ngày sinh", …).
    // Expected: Excel list of permitted persons is downloaded; PRIVATE fields are excluded
  });

  test.fixme("IE_14 Export without permission", async ({ page }) => {
    // Steps: 1. Log in as a Family Admin of the clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "ĐIỀU HÀNH & PHÊ DUYỆT", click the menu "Nhập xuất Excel gia phả" (/clan-admin/import-export). 3. Click the button "Xuất file Excel / CSV" (the permission "EXPORT_DATA" does not exist). 4. Log out, log in as a Member and type /clan-admin/import-export in the address bar.
    // Expected: Export function is not available
  });

});

test.describe("Notification", () => {
  test.fixme("NT_01 Notification Settings interface on Chrome", async ({ page }) => {
    // Steps: 1. Open Google Chrome. 2. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "TỔNG QUAN", click the menu "Thông báo & Nhắc nhở" (/user/notifications). Click the tab button "Cài đặt kênh nhận tin". 4. Check the layout, colors, fonts and alignment of the banner "Trung Tâm Thông Báo", the tab "Cài đặt kênh nhận tin" ("Cài Đặt Kênh Nhận Thông Báo", the table of 7 categories x 3 channels) and the buttons "Khôi phục mặc định", "Lưu Thay Đổi".
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("NT_02 Notification Settings interface on Coc Coc", async ({ page }) => {
    // Steps: 1. Open CocCoc. 2. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "TỔNG QUAN", click the menu "Thông báo & Nhắc nhở" (/user/notifications). Click the tab button "Cài đặt kênh nhận tin". 4. Check the layout, colors, fonts and alignment of the banner "Trung Tâm Thông Báo", the tab "Cài đặt kênh nhận tin" ("Cài Đặt Kênh Nhận Thông Báo", the table of 7 categories x 3 channels) and the buttons "Khôi phục mặc định", "Lưu Thay Đổi".
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("NT_03 Notification Settings interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open Microsoft Edge. 2. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "TỔNG QUAN", click the menu "Thông báo & Nhắc nhở" (/user/notifications). Click the tab button "Cài đặt kênh nhận tin". 4. Check the layout, colors, fonts and alignment of the banner "Trung Tâm Thông Báo", the tab "Cài đặt kênh nhận tin" ("Cài Đặt Kênh Nhận Thông Báo", the table of 7 categories x 3 channels) and the buttons "Khôi phục mặc định", "Lưu Thay Đổi".
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("NT_04 Notification Settings interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open Mozilla Firefox. 2. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "TỔNG QUAN", click the menu "Thông báo & Nhắc nhở" (/user/notifications). Click the tab button "Cài đặt kênh nhận tin". 4. Check the layout, colors, fonts and alignment of the banner "Trung Tâm Thông Báo", the tab "Cài đặt kênh nhận tin" ("Cài Đặt Kênh Nhận Thông Báo", the table of 7 categories x 3 channels) and the buttons "Khôi phục mặc định", "Lưu Thay Đổi".
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("NT_05 Notification Settings responsive interface on mobile", async ({ page }) => {
    // Steps: 1. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. Press F12, click the device toolbar and select iPhone 12 Pro (390x844), then iPad (768x1024). 3. In the sidebar group "TỔNG QUAN", click the menu "Thông báo & Nhắc nhở" (/user/notifications). Click the tab button "Cài đặt kênh nhận tin". 4. Scroll the page and check the table of channels and the 2 buttons.
    // Expected: Show correct design as in the UI mock-up; no broken layout
  });

  test.fixme("NT_06 View notification list", async ({ page }) => {
    // Steps: 1. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. Click the bell button at the top right of the screen (title "Trung tâm thông báo"). 3. Read the list in the window "Trung Tâm Thông Báo" (the title, the content, the time) and compare with the page "Thông báo & Nhắc nhở".
    // Expected: List of my notifications is displayed, newest first
  });

  test.fixme("NT_07 Open a notification", async ({ page }) => {
    // Steps: 1. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. Click the bell button at the top right of the screen (title "Trung tâm thông báo"). 3. Click an item of the list or the link "Xem chi tiết →". 4. Read the dialog (the text "Đã đánh dấu đã đọc") and click the button "Đến trang liên quan".
    // Expected: Notification is marked as read and opens the related page
  });

  test.fixme("NT_08 Mark all notifications as read", async ({ page }) => {
    // Steps: 1. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TỔNG QUAN", click the menu "Thông báo & Nhắc nhở" (/user/notifications). 3. Click the button "✓ Đánh dấu tất cả đã đọc (N)" (the bell window has the button "Đánh dấu đã đọc"). 4. Read the red counter on the bell and the tab "Chưa đọc (N)".
    // Expected: All notifications are marked as read; badge counter is 0
  });

  test.fixme("NT_09 Turn off event notifications", async ({ page }) => {
    // Steps: 1. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TỔNG QUAN", click the menu "Thông báo & Nhắc nhở" (/user/notifications). 3. Click the tab button "Cài đặt kênh nhận tin". 4. In the row "Sự kiện gia tộc", untick the 3 boxes "TRONG ỨNG DỤNG", "EMAIL THÔNG BÁO", "THÔNG BÁO ĐẨY (PUSH)". 5. Click the button "Lưu Thay Đổi". 6. Read the notice.
    // Expected: Message "Settings saved"; no event notification is received afterwards
  });

  test.fixme("NT_10 Memorial reminder by email", async ({ page }) => {
    // Steps: 1. Log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TỔNG QUAN", click the menu "Thông báo & Nhắc nhở" (/user/notifications). 3. Click the tab button "Cài đặt kênh nhận tin". 4. In the row "Nhắc ngày giỗ", tick the box "EMAIL THÔNG BÁO" and click the button "Lưu Thay Đổi". 5. Wait for the reminder time, then read the bell and the mailbox of the account.
    // Expected: Reminder is sent both in-app and by email
  });

  test.fixme("NT_11 Notification on proposal approval", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "ĐIỀU HÀNH & PHÊ DUYỆT", click the menu "Phê duyệt đề xuất" (/clan-admin/approvals), then click the tab "Đề xuất chỉnh sửa gia phả (N)". 3. Click the button "Chấp thuận" of a pending proposal. 4. Log out, then log in as a Member of a clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 5. Click the bell button at the top right of the screen (title "Trung tâm thông báo"). 6. Read the list in the bell window.
    // Expected: I receive a notification "Your proposal has been approved"
  });

});

test.describe("RoleAuthorization", () => {
  test("RDA_01 Family Member opens admin page by URL", async ({ page }) => {
    test.skip(!MEMBER_EMAIL || !MEMBER_PASSWORD, "Thiếu MEMBER_EMAIL/MEMBER_PASSWORD");
    await loginAs(page, MEMBER_EMAIL, MEMBER_PASSWORD);
    await page.goto(`${BASE}/clan-admin/accounts`);
    await expect(page.getByRole("heading", { name: /Quản lý & Phân quyền/i })).toHaveCount(0);
  });

  test.fixme("RDA_02 Family Admin attempts owner-only actions", async ({ page }) => {
    // Steps: 1. Log in as a Family Admin of the clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập"). 2. Type /clan-admin/accounts in the address bar and press Enter (the menu "Quản lý & Phân quyền" is hidden for a Family Admin). 3. Log in with POST /api/v1/auth/login as the Family Admin (body {"email": "...", "password": "..."}) and copy "access_token". 4. Add the header "Authorization: Bearer <access_token>". 5. Send POST /api/v1/admin/clans/{clan_id}/owner with the token of the Family Admin (the system has no button to renew the package or to transfer the ownership).
    // Expected: Owner-only actions are blocked
  });

  test.fixme("RDA_03 Call fund API after permission is revoked", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login as the Family Admin (body {"email": "...", "password": "..."}) and copy "access_token". 2. Keep the "access_token" of this Family Admin. 3. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 4. In the sidebar group "ĐIỀU HÀNH & PHÊ DUYỆT", click the menu "Quản lý & Phân quyền" (/clan-admin/accounts). 5. On the row of this Family Admin, click the button "Thu hồi FA" and confirm. 6. Add the header "Authorization: Bearer <the saved access_token of the Family Admin>". 7. Send GET /api/v1/clans/{clan_id}/funds, then POST /api/v1/clans/{clan_id}/funds (body {"name": "Quỹ test", "purpose": "Test"}).
    // Expected: API returns 403
  });

  test.fixme("RDA_04 Family Admin opens restricted documents", async ({ page }) => {
    // Steps: 1. Log in as a Family Admin of the clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Tư liệu lịch sử & Sắc phong" (/user/documents). 3. Read the list of documents (the system has no permission "DOCUMENT_VIEW" and no visibility "ADMIN_ONLY"; every document is shown).
    // Expected: Both types of documents are accessible
  });

  test.fixme("RDA_05 Edit a person of another family", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login as a user of clan A (body {"email": "...", "password": "..."}) and copy "access_token". 2. Add the header "Authorization: Bearer <access_token>". 3. Send PATCH /api/v1/members/{person_id of clan B} with the body {"fullName": "X"}. 4. Read the status code and the JSON "error.message".
    // Expected: API returns 403; data of Family B is not changed
  });

  test("RDA_06 Call API with expired token", async ({ page, request }) => {
    const res = await request.get(`${API}/api/v1/auth/me`, {
      headers: { Authorization: "Bearer invalid-expired-token-12345" },
    });
    expect(res.status()).toBe(401);
    test.skip(!MEMBER_EMAIL || !MEMBER_PASSWORD, "Thiếu MEMBER_EMAIL/MEMBER_PASSWORD");
    await loginAs(page, MEMBER_EMAIL, MEMBER_PASSWORD);
    await page.evaluate(() => {
      sessionStorage.setItem("mfgms_app_session", "invalid-token");
      localStorage.clear();
    });
    await page.reload();
    await expect(page).toHaveURL(/\/login/);
  });

  test("RDA_07 Guest opens private data by direct link", async ({ page }) => {
    for (const path of ["/user/tree", "/user/funds", "/user/documents"]) {
      await page.goto(`${BASE}${path}`);
      await expect(page).toHaveURL(/\/login/);
    }
  });

  test.fixme("RDA_08 PRIVATE fields through search API", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login as a Member of the clan (body {"email": "...", "password": "..."}) and copy "access_token". 2. Add the header "Authorization: Bearer <access_token>". 3. Send GET /api/v1/members?search=<name of another member> with the token of the Member. 4. Read the fields of each person in the JSON.
    // Expected: PRIVATE fields are not returned
  });

});
