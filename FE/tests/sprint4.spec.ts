import { test, expect } from '@playwright/test';
import {
  BASE,
  API,
  CLAN_ADMIN_EMAIL,
  CLAN_ADMIN_PASSWORD,
  MEMBER_EMAIL,
  MEMBER_PASSWORD,
  loginAs,
  getApiToken,
  getMyFamilyId,
} from './authHelper';

test.describe("AI Analysis Dashboard", () => {
  test.fixme("1 Check dashboard interface on Chrome", async ({ page }) => {
    // Steps: 1. Open Google Chrome. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 4. Check the layout, colors, fonts and alignment of the banner "Kiểm Định Chất Lượng & Bất Thường Gia Phả", the gauge "ĐIỂM SỨC KHỎE DỮ LIỆU", the 3 counters ("Hồ sơ nghi trùng", "Gợi ý kiểm tra quan hệ", "Cảnh báo bất thường"), the block "Nhận Định & Khuyến Nghị Cố Vấn Từ Trợ Lý AI Gia Phả" and the 4 tabs.
    // Expected: Show correct design with statistic cards, charts, and quality health gauges.
  });

  test.fixme("2 Check dashboard interface on CocCoc", async ({ page }) => {
    // Steps: 1. Open CocCoc. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 4. Check the layout, colors, fonts and alignment of the banner "Kiểm Định Chất Lượng & Bất Thường Gia Phả", the gauge "ĐIỂM SỨC KHỎE DỮ LIỆU", the 3 counters ("Hồ sơ nghi trùng", "Gợi ý kiểm tra quan hệ", "Cảnh báo bất thường"), the block "Nhận Định & Khuyến Nghị Cố Vấn Từ Trợ Lý AI Gia Phả" and the 4 tabs.
    // Expected: Show correct design without overlapping metric cards or layout distortions.
  });

  test.fixme("3 Check dashboard interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open Microsoft Edge. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 4. Check the layout, colors, fonts and alignment of the banner "Kiểm Định Chất Lượng & Bất Thường Gia Phả", the gauge "ĐIỂM SỨC KHỎE DỮ LIỆU", the 3 counters ("Hồ sơ nghi trùng", "Gợi ý kiểm tra quan hệ", "Cảnh báo bất thường"), the block "Nhận Định & Khuyến Nghị Cố Vấn Từ Trợ Lý AI Gia Phả" and the 4 tabs.
    // Expected: Show correct design and responsive action controls work smoothly.
  });

  test.fixme("4 Check dashboard interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open Mozilla Firefox. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 4. Check the layout, colors, fonts and alignment of the banner "Kiểm Định Chất Lượng & Bất Thường Gia Phả", the gauge "ĐIỂM SỨC KHỎE DỮ LIỆU", the 3 counters ("Hồ sơ nghi trùng", "Gợi ý kiểm tra quan hệ", "Cảnh báo bất thường"), the block "Nhận Định & Khuyến Nghị Cố Vấn Từ Trợ Lý AI Gia Phả" and the 4 tabs.
    // Expected: Show correct design without layout glitches or missing icons.
  });

  test("5 View genealogy statistics", async ({ page }) => {
    test.skip(!MEMBER_EMAIL || !MEMBER_PASSWORD, "Thiếu MEMBER_EMAIL/MEMBER_PASSWORD");
    await loginAs(page, MEMBER_EMAIL, MEMBER_PASSWORD);
    await page.goto(`${BASE}/user/family-management/data-quality`);
    await expect(page.getByText(/Chức năng dành cho Quản trị viên dòng họ/i)).toBeVisible({ timeout: 10000 });
  });

  test("6 Calculate data health score", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/clan-admin/data-quality`);
    await expect(page.getByText(/ĐIỂM SỨC KHỎE DỮ LIỆU/i)).toBeVisible({ timeout: 15000 });
    await expect(page.getByText(/Tổng nhân khẩu/i)).toBeVisible();
    await expect(page.getByText(/Tổng quan hệ/i)).toBeVisible();
  });

  test.fixme("7 Verify branch-scoped audit", async ({ page }) => {
    // Steps: 1. Log in as Family Admin B2 (scoped to the branch "CN01") (/login: "Email hoặc Tên đăng nhập *" = <email Family Admin B2 (cần tạo)>, "Mật khẩu", button "Đăng nhập"). 2. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 3. Read the tag "Phạm vi chi nhánh: …", the note "Giới hạn theo phân quyền chi nhánh" and the persons shown in the tabs.
    // Expected: Audit scope is strictly limited to Chi 2 without exposing metrics from other branches.
  });

  test.fixme("8 Generate on-demand quality audit", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 3. Click the button "Chạy lại kiểm định AI". 4. Read the gauge, the 3 counters and the tab "Cảnh báo bất thường" (the button has the name "Chạy lại kiểm định AI", there is no button "Chạy kiểm định phả hệ").
    // Expected: System triggers real-time data audit and updates health score, anomaly counts, and recommendation list.
  });

  test.fixme("9 Display AI executive synthesis", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Cấu hình AI & Dữ liệu" (/clan-admin/ai-settings). 3. Turn on the switch "1. Kích hoạt tính năng AI cho dòng họ". 4. Click the button "Lưu cấu hình AI dòng họ". 5. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 6. Read the block "Nhận Định & Khuyến Nghị Cố Vấn Từ Trợ Lý AI Gia Phả" (a valid Gemini key must be configured in the BE; the block is shown without "**" characters).
    // Expected: Displays structured AI advisory with executive diagnosis and prioritized action items without raw markdown artifacts.
  });

  test.fixme("10 Check dashboard when AI is disabled", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Cấu hình AI & Dữ liệu" (/clan-admin/ai-settings). 3. Turn off the switch "1. Kích hoạt tính năng AI cho dòng họ" and click the button "Lưu cấu hình AI dòng họ". 4. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 5. Read the block "Nhận Định & Khuyến Nghị Cố Vấn Từ Trợ Lý AI Gia Phả" and the gauge.
    // Expected: Displays notification that AI is disabled by Clan Leader; shows internal heuristic metrics only without AI synthesis.
  });

  test.fixme("11 View empty clan statistics", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader G, whose clan has no person yet (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 3. Read the gauge, "Tổng nhân khẩu", "Tổng quan hệ" and the 3 counters.
    // Expected: Displays empty-state message gracefully with zero counts and 100/100 initial score without errors.
  });

  test.fixme("12 Switch between clans", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 3. Read "Dòng Họ Nguyễn Chi 1 Kim Liên" in the line "Không gian dòng tộc". 4. Log out and log in as Clan Leader B (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 5. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 6. Read the clan name, the gauge and the counters (the page has no clan switcher; one account works with one clan).
    // Expected: Displays only Clan Mai Thế Tộc genealogy statistics and audit score without exposing Clan Dương records.
  });

  test.fixme("13 Check responsive dashboard layout", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 3. Press F12, click the device toolbar and select iPad (768x1024), then iPhone 12 Pro (390x844). 4. Scroll the page and read the gauge, the counters and the tabs.
    // Expected: Dashboard cards, statistic widgets, and health gauge rearrange responsively without clipping.
  });

  test.fixme("14 Verify audit log generation", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 3. Click the button "Chạy lại kiểm định AI". 4. In the sidebar group "ĐIỀU HÀNH & PHÊ DUYỆT", click the menu "Nhật ký hoạt động". 5. Read the newest log with the action "ai_service.quality_report" and the actor name.
    // Expected: An audit log entry with action "ai_service.quality_report" is logged with actor_id and summary metrics.
  });

  test.fixme("15 Verify audit metric consistency", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 3. Read "Tổng nhân khẩu". 4. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 5. Read "Danh sách thành viên (N)" and compare the numbers.
    // Expected: Metric counts match database records exactly.
  });

  test.fixme("16 Export audit summary", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 3. Look for a button "Export Audit Summary" (the page has only the button "Chạy lại kiểm định AI" and the 4 tabs).
    // Expected: Audit summary report downloads successfully in standard format.
  });

});

test.describe("Incomplete Branch & Missing Inf", () => {
  test.fixme("1 Check incomplete branch interface on Chrome", async ({ page }) => {
    // Steps: 1. Open Google Chrome. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). Click the tab "Cảnh báo bất thường". 4. Check the layout, colors, fonts and alignment of the filter buttons "Tất cả (N)", "Nghiêm trọng (N)", "Cảnh báo (N)", "Thông tin (N)" and of the alert cards.
    // Expected: Show correct design for incomplete branch and anomaly list.
  });

  test.fixme("2 Check incomplete branch interface on CocCoc", async ({ page }) => {
    // Steps: 1. Open CocCoc. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). Click the tab "Cảnh báo bất thường". 4. Check the layout, colors, fonts and alignment of the filter buttons "Tất cả (N)", "Nghiêm trọng (N)", "Cảnh báo (N)", "Thông tin (N)" and of the alert cards.
    // Expected: Show correct design without layout breakage.
  });

  test.fixme("3 Check incomplete branch interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open Microsoft Edge. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). Click the tab "Cảnh báo bất thường". 4. Check the layout, colors, fonts and alignment of the filter buttons "Tất cả (N)", "Nghiêm trọng (N)", "Cảnh báo (N)", "Thông tin (N)" and of the alert cards.
    // Expected: Show correct design and all filter controls are accessible.
  });

  test.fixme("4 Check incomplete branch interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open Mozilla Firefox. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). Click the tab "Cảnh báo bất thường". 4. Check the layout, colors, fonts and alignment of the filter buttons "Tất cả (N)", "Nghiêm trọng (N)", "Cảnh báo (N)", "Thông tin (N)" and of the alert cards.
    // Expected: Show correct design and severity badges render accurately.
  });

  test.fixme("5 Detect isolated person records", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Type /user/family-management/data-quality in the address bar. 3. Read the page (a Member is blocked), then log in as Clan Leader A and open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 4. Click the tab "Cảnh báo bất thường" and click the filter "Thông tin (N)". 5. Read the alerts with the title "Hồ sơ cô lập: …" and their "Khuyến nghị khắc phục:".
    // Expected: Identifies persons without any parent, child, or spouse relationships and displays recommended action to link them.
  });

  test.fixme("6 Detect circular lineage", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô", then click "Quản lý quan hệ phả hệ →". 3. Create the relationship A → B ("Loại quan hệ *" = "Cha → con"), then try to create the relationship B → A and click "Lưu quan hệ" (the system rejects it with "Ancestry cycle detected"). 4. If you need the cycle in the test data, insert the row in the table relationships with psql (test database only). 5. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 6. Click the button "Chạy lại kiểm định AI". 7. Click the tab "Cảnh báo bất thường" and read the list (badge "NGHIÊM TRỌNG"/"CẢNH BÁO"/"THÔNG TIN", the title, "Thành viên liên quan:", "Khuyến nghị khắc phục:").
    // Expected: System triggers CRITICAL alert "Phát hiện vòng lặp tổ tiên - con cháu" and lists affected persons.
  });

  test.fixme("7 Detect generation inconsistency", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 3. Click "Sửa" on a child, set "Đời thứ (Thế hệ) *" equal to or smaller than the generation of his parent, and click "Lưu thành viên". 4. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 5. Click the button "Chạy lại kiểm định AI". 6. Click the tab "Cảnh báo bất thường" and read the list (badge "NGHIÊM TRỌNG"/"CẢNH BÁO"/"THÔNG TIN", the title, "Thành viên liên quan:", "Khuyến nghị khắc phục:"). 7. Look for the title "Thế hệ không hợp lý giữa …".
    // Expected: Flags CRITICAL anomaly "Thế hệ không hợp lý" and recommends setting child generation to parent generation + 1.
  });

  test.fixme("8 Detect generation gap", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 3. Click the tab "Cảnh báo bất thường" and click the filter "Cảnh báo (N)". 4. Read the alert "Khoảng cách thế hệ lệch (N đời) giữa …" (for example the parent "Trần Thị Lan" in generation 1 and the child "Nguyễn Văn Bình" in generation 3). 5. Read "Khuyến nghị khắc phục:".
    // Expected: Flags WARNING anomaly "Khoảng cách thế hệ lệch" and suggests checking for missing intermediate generations.
  });

  test.fixme("9 Detect parent born after child", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 3. Click "Sửa" on a parent, set "Ngày sinh" equal to or later than the birth date of his child, and click "Lưu thành viên". 4. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 5. Click the button "Chạy lại kiểm định AI". 6. Click the tab "Cảnh báo bất thường" and read the list (badge "NGHIÊM TRỌNG"/"CẢNH BÁO"/"THÔNG TIN", the title, "Thành viên liên quan:", "Khuyến nghị khắc phục:"). 7. Look for the title "Mâu thuẫn năm sinh: … sinh cùng hoặc sau con …".
    // Expected: Flags CRITICAL anomaly "Mâu thuẫn năm sinh: Cha/Mẹ sinh cùng hoặc sau con".
  });

  test.fixme("10 Detect abnormal childbearing age", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 3. Click "Sửa" on a parent and on his child so that the parent is younger than 13 years when the child was born, and click "Lưu thành viên" each time. 4. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 5. Click the button "Chạy lại kiểm định AI". 6. Click the tab "Cảnh báo bất thường" and read the list (badge "NGHIÊM TRỌNG"/"CẢNH BÁO"/"THÔNG TIN", the title, "Thành viên liên quan:", "Khuyến nghị khắc phục:"). 7. Look for the title "Độ tuổi sinh con bất thường (N tuổi)".
    // Expected: Flags WARNING anomaly "Độ tuổi sinh con bất thường" indicating less than 13 years age gap.
  });

  test.fixme("11 Detect parent death before child birth", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 3. Click "Sửa" on a parent, enter "Ngày mất (nếu đã qua đời)" more than 300 days before the birth date of his child, and click "Lưu thành viên". 4. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 5. Click the button "Chạy lại kiểm định AI". 6. Click the tab "Cảnh báo bất thường" and read the list (badge "NGHIÊM TRỌNG"/"CẢNH BÁO"/"THÔNG TIN", the title, "Thành viên liên quan:", "Khuyến nghị khắc phục:"). 7. Look for the title "Cha/Mẹ mất trước khi con chào đời (…)".
    // Expected: Flags CRITICAL anomaly "Cha/Mẹ mất trước khi con chào đời quá lâu".
  });

  test.fixme("12 Detect death date before birth date", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 3. Click "Sửa" on the person "Mai Thị Lan" (ĐỜI 2), enter "Ngày mất (nếu đã qua đời)" earlier than "Ngày sinh", and click "Lưu thành viên" (if the form refuses the date, insert the data with psql in the test database). 4. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 5. Click the button "Chạy lại kiểm định AI". 6. Click the tab "Cảnh báo bất thường" and read the list (badge "NGHIÊM TRỌNG"/"CẢNH BÁO"/"THÔNG TIN", the title, "Thành viên liên quan:", "Khuyến nghị khắc phục:"). 7. Look for the title "Ngày mất trước ngày sinh ở …" and a shortcut to edit (the card has none).
    // Expected: Flags CRITICAL anomaly "Ngày mất trước ngày sinh" and provides edit shortcut.
  });

  test.fixme("13 Detect self-relationship anomaly", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô", then click "Quản lý quan hệ phả hệ →". 3. Select the same person in both fields and click "Lưu quan hệ" (the system rejects it with "Cannot create relationship with self"). 4. If you need the invalid row, insert it in the table relationships with psql (test database only). 5. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 6. Click the button "Chạy lại kiểm định AI". 7. Click the tab "Cảnh báo bất thường" and read the list (badge "NGHIÊM TRỌNG"/"CẢNH BÁO"/"THÔNG TIN", the title, "Thành viên liên quan:", "Khuyến nghị khắc phục:"). 8. Look for the title "Mối quan hệ tự thân ở …".
    // Expected: Flags CRITICAL anomaly "Mối quan hệ tự thân" and recommends removing invalid link.
  });

  test.fixme("14 Filter anomalies by severity", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 3. Click the tab "Cảnh báo bất thường". 4. Click the filters "Tất cả (N)", "Nghiêm trọng (N)", "Cảnh báo (N)" and "Thông tin (N)" one by one. 5. Read the badge of each alert and the counter in the filter.
    // Expected: List correctly filters items based on selected severity badge.
  });

  test.fixme("15 Verify anomaly data privacy", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Cấu hình AI & Dữ liệu" (/clan-admin/ai-settings). 3. Turn on the switch "1. Kích hoạt tính năng AI cho dòng họ" and keep "Dữ liệu cá nhân thành viên còn sống" off. 4. Click the button "Lưu cấu hình AI dòng họ". 5. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 6. Click the button "Chạy lại kiểm định AI". 7. Read the line "Quyền riêng tư: Dữ liệu cá nhân chưa cấp quyền AI (AIConsent) đã được khử định danh an toàn trước khi xử lý." under the AI block.
    // Expected: Living persons without consent are anonymized with anonymous code IDs before AI processing.
  });

  test.fixme("16 Verify branch scope isolation", async ({ page }) => {
    // Steps: 1. Log in as Family Admin B2 (scoped to the branch "CN01") (/login: "Email hoặc Tên đăng nhập *" = <email Family Admin B2 (cần tạo)>, "Mật khẩu", button "Đăng nhập"). 2. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 3. Click the tab "Cảnh báo bất thường" and read the persons in "Thành viên liên quan:".
    // Expected: Only anomalies involving members of Branch A are returned.
  });

  test.fixme("17 Verify resolved anomaly updates", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 3. Click "Sửa" on the person in an alert, correct "Ngày sinh" and click "Lưu thành viên". 4. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 5. Click the button "Chạy lại kiểm định AI". 6. Click the tab "Cảnh báo bất thường" and read the list and the gauge "ĐIỂM SỨC KHỎE DỮ LIỆU".
    // Expected: Resolved anomaly disappears from list and health score increases accordingly.
  });

});

test.describe("Duplicate Person Detection", () => {
  test.fixme("1 Check duplicate detection interface on Chrome", async ({ page }) => {
    // Steps: 1. Open Google Chrome. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). Click the tab "Hồ sơ nghi trùng". 4. Check the layout, colors, fonts and alignment of the tab "Hồ sơ nghi trùng", the pills "N/100", the blocks "Hồ sơ A" and "Hồ sơ B", "Căn cứ tương đồng:".
    // Expected: Show correct design for duplicate detection view and candidate cards.
  });

  test.fixme("2 Check duplicate detection interface on CocCoc", async ({ page }) => {
    // Steps: 1. Open CocCoc. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). Click the tab "Hồ sơ nghi trùng". 4. Check the layout, colors, fonts and alignment of the tab "Hồ sơ nghi trùng", the pills "N/100", the blocks "Hồ sơ A" and "Hồ sơ B", "Căn cứ tương đồng:".
    // Expected: Show correct design without overlapping cards or visual distortions.
  });

  test.fixme("3 Check duplicate detection interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open Microsoft Edge. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). Click the tab "Hồ sơ nghi trùng". 4. Check the layout, colors, fonts and alignment of the tab "Hồ sơ nghi trùng", the pills "N/100", the blocks "Hồ sơ A" and "Hồ sơ B", "Căn cứ tương đồng:".
    // Expected: Show correct design and all comparison controls work properly.
  });

  test.fixme("4 Check duplicate detection interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open Mozilla Firefox. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). Click the tab "Hồ sơ nghi trùng". 4. Check the layout, colors, fonts and alignment of the tab "Hồ sơ nghi trùng", the pills "N/100", the blocks "Hồ sơ A" and "Hồ sơ B", "Căn cứ tương đồng:".
    // Expected: Show correct design without layout glitches.
  });

  test.fixme("5 Detect identical person records", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 3. Add two persons with the same full name, the same "Giới tính", "Đời thứ (Thế hệ) *" and "Ngày sinh" (the form rejects the same "Họ và tên" in one clan, so use "Nhập xuất Excel gia phả" or insert the second row with psql in the test database). 4. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 5. Click the button "Chạy lại kiểm định AI". 6. Click the tab "Hồ sơ nghi trùng". 7. Read the pill "N/100", the blocks "Hồ sơ A" and "Hồ sơ B" and "Căn cứ tương đồng:".
    // Expected: System calculates high similarity score (>= 85/100) and lists specific matching criteria.
  });

  test.fixme("6 Detect duplicates with shared parents", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Prepare two persons with the same name and the same father and mother (see the previous case for the way to add the second person). 3. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 4. Click the button "Chạy lại kiểm định AI". 5. Click the tab "Hồ sơ nghi trùng". 6. Read the pill "N/100" and "Căn cứ tương đồng:".
    // Expected: System assigns parent match bonus (+25 points) and identifies them as very high duplicate probability.
  });

  test.fixme("7 Compare same name across different generations", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 3. Add the person "Dương Văn An" in generation 2 and the person "Dương Văn An" in generation 5 (the second one with psql or Excel import). 4. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 5. Click the button "Chạy lại kiểm định AI". 6. Click the tab "Hồ sơ nghi trùng". 7. Read the list of candidates and the pills "N/100".
    // Expected: System applies generation discrepancy penalty (-30 points), keeping score well below duplicate threshold.
  });

  test.fixme("8 Compare same name with different parents", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Prepare two persons with the same name and the same generation but with different fathers. 3. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 4. Click the button "Chạy lại kiểm định AI". 5. Click the tab "Hồ sơ nghi trùng". 6. Read the list of candidates and the pills "N/100".
    // Expected: System applies different parents penalty (-35 points) to avoid false positives.
  });

  test.fixme("9 Detect Vietnamese name similarity", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 3. Click the button "+ Thêm thành viên", enter "Họ và tên *" = "Dương Văn Thảo", "Giới tính" = "Nam", "Đời thứ (Thế hệ) *" = 2 and a "Ngày sinh", then click "Lưu thành viên". 4. Add the second person "Dương Van Thao" with the same "Giới tính", "Đời thứ (Thế hệ) *" and "Ngày sinh". 5. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 6. Click the button "Chạy lại kiểm định AI". 7. Click the tab "Hồ sơ nghi trùng". 8. Read the pill "N/100" and "Căn cứ tương đồng:".
    // Expected: Normalized name comparison correctly identifies high textual similarity.
  });

  test.fixme("10 Compare same name with different genders", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 3. Add "Dương Hoài An" with "Giới tính" = "Nam" and "Dương Hoài An" with "Giới tính" = "Nữ" (the second one with psql or Excel import because the form rejects the same name). 4. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 5. Click the button "Chạy lại kiểm định AI". 6. Click the tab "Hồ sơ nghi trùng". 7. Read the list of candidates.
    // Expected: Gender mismatch causes candidate pair to be excluded from duplicate suggestions.
  });

  test.fixme("11 Display high-score duplicate recommendation", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 3. Click the tab "Hồ sơ nghi trùng". 4. Read the pill with "N/100" of the first candidate and the tag of the score (a score of 85 or more is shown with the strong color). 5. Read the "Nguyên tắc đối soát" note (the score is a screening score, not a probability).
    // Expected: Shows advisory requesting administrator manual verification before merging, stating similarity score is a heuristic guide.
  });

  test.fixme("12 Verify read-only duplicate detection", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 3. Read "Hiển thị N kết quả". 4. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 5. Click the button "Chạy lại kiểm định AI". 6. Click the tab "Hồ sơ nghi trùng". 7. Open "Danh sách nhân khẩu" again and compare "Hiển thị N kết quả" (nothing is merged or deleted).
    // Expected: No database records are automatically merged or deleted; operation is strictly read-only.
  });

  test.fixme("13 Sort duplicate candidates by similarity", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 3. Click the tab "Hồ sơ nghi trùng". 4. Read the pills "N/100" from the top to the bottom of the list.
    // Expected: Pairs are sorted descending by similarity score (highest match score on top).
  });

  test.fixme("14 Detect duplicates in a clean clan", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 3. Click the button "Chạy lại kiểm định AI". 4. Click the tab "Hồ sơ nghi trùng". 5. Read the message "Tuyệt vời! Không phát hiện hồ sơ nào nghi trùng lặp".
    // Expected: Displays zero duplicate candidates with positive confirmation message without errors.
  });

  test.fixme("15 Verify duplicate candidate privacy", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Cấu hình AI & Dữ liệu" (/clan-admin/ai-settings). 3. Turn on the switch "1. Kích hoạt tính năng AI cho dòng họ" and click "Lưu cấu hình AI dòng họ". 4. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 5. Click the button "Chạy lại kiểm định AI". 6. Click the tab "Hồ sơ nghi trùng". 7. Read the line "Quyền riêng tư: Dữ liệu cá nhân chưa cấp quyền AI (AIConsent) đã được khử định danh…" and check that the living person without AI consent is not shown by name in the AI block.
    // Expected: Living person without consent is anonymized in AI summary prompt.
  });

  test.fixme("16 Verify cross-clan duplicate isolation", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 3. Click the tab "Hồ sơ nghi trùng". 4. Read the names in "Hồ sơ A" and "Hồ sơ B" and check that all of them belong to the clan "Dòng Họ Nguyễn Chi 1 Kim Liên" (shown in "Không gian dòng tộc").
    // Expected: Only members within Dòng Họ Dương are compared; no cross-clan member comparison is performed.
  });

});

test.describe("Relationship Suggestions", () => {
  test.fixme("1 Check relationship suggestions interface on Chrome", async ({ page }) => {
    // Steps: 1. Open Google Chrome. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). Click the tab "Gợi ý kiểm tra quan hệ". 4. Check the layout, colors, fonts and alignment of the tab "Gợi ý kiểm tra quan hệ", the pills "Gợi ý: Kiểm tra liên kết phối ngẫu", "Mức ưu tiên: …" and "Dữ kiện thực tế từ DB:".
    // Expected: Show correct design for relationship suggestions list and evidence badges.
  });

  test.fixme("2 Check relationship suggestions interface on CocCoc", async ({ page }) => {
    // Steps: 1. Open CocCoc. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). Click the tab "Gợi ý kiểm tra quan hệ". 4. Check the layout, colors, fonts and alignment of the tab "Gợi ý kiểm tra quan hệ", the pills "Gợi ý: Kiểm tra liên kết phối ngẫu", "Mức ưu tiên: …" and "Dữ kiện thực tế từ DB:".
    // Expected: Show correct design without overlapping cards or visual distortions.
  });

  test.fixme("3 Check relationship suggestions interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open Microsoft Edge. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). Click the tab "Gợi ý kiểm tra quan hệ". 4. Check the layout, colors, fonts and alignment of the tab "Gợi ý kiểm tra quan hệ", the pills "Gợi ý: Kiểm tra liên kết phối ngẫu", "Mức ưu tiên: …" and "Dữ kiện thực tế từ DB:".
    // Expected: Show correct design and expandable evidence items work smoothly.
  });

  test.fixme("4 Check relationship suggestions interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open Mozilla Firefox. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). Click the tab "Gợi ý kiểm tra quan hệ". 4. Check the layout, colors, fonts and alignment of the tab "Gợi ý kiểm tra quan hệ", the pills "Gợi ý: Kiểm tra liên kết phối ngẫu", "Mức ưu tiên: …" and "Dữ kiện thực tế từ DB:".
    // Expected: Show correct design and responsive layout across viewports.
  });

  test.fixme("5 Suggest missing spouse relationship", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô", then click "Quản lý quan hệ phả hệ →". 3. Create the child C with the father A ("Cha → con") and the mother B ("Mẹ → con") without a "Vợ/chồng" relationship between A and B. 4. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 5. Click the button "Chạy lại kiểm định AI". 6. Click the tab "Gợi ý kiểm tra quan hệ". 7. Read the card "Gợi ý: Kiểm tra liên kết phối ngẫu" between A and B and "Dữ kiện thực tế từ DB:".
    // Expected: System suggests "CHECK_SPOUSE_LINK" between A and B with evidence indicating both are recorded as parents of C.
  });

  test.fixme("6 Verify spouse suggestion wording", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 3. Click the tab "Gợi ý kiểm tra quan hệ". 4. Read the note "Nguyên tắc nghiệp vụ: Cùng có con không đồng nghĩa đã kết hôn…" and the text of the suggestion.
    // Expected: Wording explicitly states "Kiểm tra liên kết phối ngẫu nếu phù hợp (không tự động suy đoán quan hệ hôn nhân)".
  });

  test.fixme("7 Suggest missing parent-child relationship", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô", then click "Quản lý quan hệ phả hệ →". 3. Create the relationship "Vợ/chồng" between A and B and the relationship "Cha → con" between A and C (B has no link to C). 4. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 5. Click the button "Chạy lại kiểm định AI". 6. Click the tab "Gợi ý kiểm tra quan hệ". 7. Read the card "Gợi ý: Kiểm tra liên kết Cha/Mẹ - Con" and "Mức ưu tiên: …".
    // Expected: System suggests checking PARENT_CHILD link between B and C with LOW confidence, asking admin to verify if C is shared or stepchild.
  });

  test.fixme("8 Exclude existing spouse relationships", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô", then click "Quản lý quan hệ phả hệ →". 3. Create the relationship "Vợ/chồng" between the parents A and B and make both parents of C. 4. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 5. Click the button "Chạy lại kiểm định AI". 6. Click the tab "Gợi ý kiểm tra quan hệ". 7. Check that the pair A - B is not suggested again.
    // Expected: Existing spouse pair is not suggested again (no redundant suggestions).
  });

  test.fixme("9 Handle single-parent records", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô", then click "Quản lý quan hệ phả hệ →". 3. Create the person A with only one child C ("Cha → con") and no second parent. 4. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 5. Click the button "Chạy lại kiểm định AI". 6. Click the tab "Gợi ý kiểm tra quan hệ". 7. Read the list (no suggestion with an invented second parent).
    // Expected: System does not generate fictional second parents or invalid spouse links.
  });

  test.fixme("10 Explain kinship between relatives", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô" (/user/relationship). 3. In "PERSON THỨ NHẤT" and "PERSON THỨ HAI", select two distant relatives and click "Tính quan hệ & xưng hô phả hệ". 4. Click the button "AI giải thích quan hệ chuyên sâu". 5. Read the chain "Sơ đồ chuỗi đường đi quan hệ gia phả" and the explanation.
    // Expected: System accurately computes shortest genealogy path and provides clear kinship explanation.
  });

  test.fixme("11 Verify Vietnamese kinship terminology", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô" (/user/relationship). 3. In "PERSON THỨ NHẤT" select the nephew and in "PERSON THỨ HAI" select his uncle, then click "Tính quan hệ & xưng hô phả hệ". 4. Read "Gọi là: … • Xưng là: …".
    // Expected: System returns correct Vietnamese term (e.g. "Chú - Cháu" or "Bác - Cháu") based on branch seniority.
  });

  test.fixme("12 Handle same-person kinship query", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Send POST /api/v1/clans/{clan_id}/ai/kinship/explain with body {"person_a_id": "<id>", "person_b_id": "<the same id>"} (Postman, header "Authorization: Bearer <access_token>"). 3. Read the HTTP status, "relationship_type" and "kinship_term".
    // Expected: Returns graceful handling indicating both persons are the same individual without calculation errors.
  });

  test.fixme("13 Handle disconnected genealogy records", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Create two persons without any relationship (or use persons of two separate groups). 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô" (/user/relationship). 4. Select these two persons and click "Tính quan hệ & xưng hô phả hệ", then click "AI giải thích quan hệ chuyên sâu". 5. Read the message.
    // Expected: System responds gracefully that no genealogy connection path was found in recorded data.
  });

  test.fixme("14 Verify relationship suggestion isolation", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 3. Click the tab "Gợi ý kiểm tra quan hệ". 4. Read the names of the suggested persons. 5. Log out and log in as Clan Leader B (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 6. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 7. Click the tab "Gợi ý kiểm tra quan hệ". 8. Read the names and compare (no person of the first clan appears).
    // Expected: All suggested persons strictly belong to Dòng Họ Dương without exposing Clan Mai Thế Tộc data.
  });

  test.fixme("15 Verify maximum relationship suggestion limit", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Prepare more than 25 couples that have children without a "Vợ/chồng" relationship (use "Nhập xuất Excel gia phả" or psql in the test database). 3. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 4. Click the button "Chạy lại kiểm định AI". 5. Click the tab "Gợi ý kiểm tra quan hệ". 6. Count the cards (the API returns at most 25 suggestions).
    // Expected: System caps results at top 25 high-confidence suggestions to prevent UI overload.
  });

  test.fixme("16 Verify read-only relationship suggestions", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 3. Read "Tổng nhân khẩu" and "Tổng quan hệ". 4. Click the button "Chạy lại kiểm định AI". 5. Click the tab "Gợi ý kiểm tra quan hệ". 6. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 7. Read "Hiển thị N kết quả", then open "Quản lý quan hệ phả hệ" and check that the numbers are unchanged after the suggestions.
    // Expected: Database state remains unchanged; suggestions require human administrator approval.
  });

});

test.describe("Natural-language Queries", () => {
  test.fixme("1 Check AI chatbot interface on Chrome", async ({ page }) => {
    // Steps: 1. Open Google Chrome. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. Click the round robot button at the bottom right of the screen (title "Mở Trợ lý AI Phả Hệ"). 4. Check the layout, colors, fonts and alignment of the robot button, the panel "Trợ Lý AI Phả Hệ", the chips "Thủy tổ dòng họ", "Thống kê thế hệ", "Cách xưng hô", "Ý nghĩa gia phả", "Thơ chúc thọ", the input box and the button "Gửi câu hỏi".
    // Expected: Show correct design for floating AI Assistant button and chat drawer.
  });

  test.fixme("2 Check AI chatbot interface on CocCoc", async ({ page }) => {
    // Steps: 1. Open CocCoc. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. Click the round robot button at the bottom right of the screen (title "Mở Trợ lý AI Phả Hệ"). 4. Check the layout, colors, fonts and alignment of the robot button, the panel "Trợ Lý AI Phả Hệ", the chips "Thủy tổ dòng họ", "Thống kê thế hệ", "Cách xưng hô", "Ý nghĩa gia phả", "Thơ chúc thọ", the input box and the button "Gửi câu hỏi".
    // Expected: Show correct design and chat drawer opens and closes smoothly.
  });

  test.fixme("3 Check AI chatbot interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open Microsoft Edge. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. Click the round robot button at the bottom right of the screen (title "Mở Trợ lý AI Phả Hệ"). 4. Check the layout, colors, fonts and alignment of the robot button, the panel "Trợ Lý AI Phả Hệ", the chips "Thủy tổ dòng họ", "Thống kê thế hệ", "Cách xưng hô", "Ý nghĩa gia phả", "Thơ chúc thọ", the input box and the button "Gửi câu hỏi".
    // Expected: Show correct design and input field and send button work properly.
  });

  test.fixme("4 Check AI chatbot interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open Mozilla Firefox. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. Click the round robot button at the bottom right of the screen (title "Mở Trợ lý AI Phả Hệ"). 4. Check the layout, colors, fonts and alignment of the robot button, the panel "Trợ Lý AI Phả Hệ", the chips "Thủy tổ dòng họ", "Thống kê thế hệ", "Cách xưng hô", "Ý nghĩa gia phả", "Thơ chúc thọ", the input box and the button "Gửi câu hỏi".
    // Expected: Show correct design and message bubbles render accurately.
  });

  test.fixme("5 Send greeting to AI chatbot", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Click the round robot button at the bottom right of the screen (title "Mở Trợ lý AI Phả Hệ"). 3. Click the input box "Đặt câu hỏi về thủy tổ, cha mẹ, con cái, vai vế..." and type "Xin chào Trợ lý AI", then click the button "Gửi câu hỏi" (or press Enter). 4. Read the reply (the reply says that the Clan Leader has not turned on AI when the switch is off; the first line of the panel shows the name of the clan).
    // Expected: Chatbot responds politely, identifying the logged-in user by name and role (e.g. "Dương Thị Thu Thảo").
  });

  test.fixme("6 Query current user identity", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Click the round robot button at the bottom right of the screen (title "Mở Trợ lý AI Phả Hệ"). 3. Click the input box "Đặt câu hỏi về thủy tổ, cha mẹ, con cái, vai vế..." and type "Tôi là ai trong dòng họ?", then click the button "Gửi câu hỏi" (or press Enter). 4. Read the reply (name, "Vai trò trong hệ thống", "Thế hệ", "Thân sinh phụ mẫu", "Hôn phối", "Con cái").
    // Expected: Chatbot identifies her generation, role (Trưởng tộc), parents, and branch location in Dòng Họ Dương.
  });

  test.fixme("7 Query current user's parents", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Click the round robot button at the bottom right of the screen (title "Mở Trợ lý AI Phả Hệ"). 3. Click the input box "Đặt câu hỏi về thủy tổ, cha mẹ, con cái, vai vế..." and type "Cha mẹ của tôi là ai?", then click the button "Gửi câu hỏi" (or press Enter). 4. Read the reply.
    // Expected: Accurately lists recorded parents from verified genealogy database without hallucination.
  });

  test.fixme("8 Query specific clan member information", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Click the round robot button at the bottom right of the screen (title "Mở Trợ lý AI Phả Hệ"). 3. Click the input box "Đặt câu hỏi về thủy tổ, cha mẹ, con cái, vai vế..." and type "Cho tôi biết thông tin về cụ Nguyễn Văn Tổ", then click the button "Gửi câu hỏi" (or press Enter). 4. Read the reply (generation, birth year, death year, descendants).
    // Expected: System extracts name "Dương Văn An", queries database, and returns verified generation, birth/death year, and descendants.
  });

  test.fixme("9 Verify follow-up context accuracy", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Click the round robot button at the bottom right of the screen (title "Mở Trợ lý AI Phả Hệ"). 3. Click the input box "Đặt câu hỏi về thủy tổ, cha mẹ, con cái, vai vế..." and type "Nguyễn Văn Bình là con ai?", then click the button "Gửi câu hỏi" (or press Enter). 4. Click the input box "Đặt câu hỏi về thủy tổ, cha mẹ, con cái, vai vế..." and type "Nguyễn là ai?", then click the button "Gửi câu hỏi" (or press Enter). 5. Read the two replies.
    // Expected: System does NOT confuse clan surname "Dương" with previous person "Dương Thảo Vy"; explains clan history appropriately.
  });

  test.fixme("10 Disambiguate members with the same name", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Click the round robot button at the bottom right of the screen (title "Mở Trợ lý AI Phả Hệ"). 3. Click the input box "Đặt câu hỏi về thủy tổ, cha mẹ, con cái, vai vế..." and type "Cho tôi biết về Nguyễn Văn", then click the button "Gửi câu hỏi" (or press Enter). 4. Read the reply and the buttons of the candidates (if two persons share the name).
    // Expected: Chatbot returns candidate list with generation and birth years to let user specify which person they mean.
  });

  test.fixme("11 Ask general cultural question", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Click the round robot button at the bottom right of the screen (title "Mở Trợ lý AI Phả Hệ"). 3. Click the input box "Đặt câu hỏi về thủy tổ, cha mẹ, con cái, vai vế..." and type "Ý nghĩa của việc lập gia phả là gì?", then click the button "Gửi câu hỏi" (or press Enter). 4. Read the reply (with AI off the reply says that the clan has not activated the AI assistant).
    // Expected: Chatbot classifies intent as GENERAL_KNOWLEDGE and provides culturally appropriate educational response.
  });

  test.fixme("12 Protect living member privacy", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Click the round robot button at the bottom right of the screen (title "Mở Trợ lý AI Phả Hệ"). 3. Click the input box "Đặt câu hỏi về thủy tổ, cha mẹ, con cái, vai vế..." and type "Cho tôi số điện thoại của một thành viên còn sống", then click the button "Gửi câu hỏi" (or press Enter). 4. Read the reply.
    // Expected: Chatbot restricts sensitive personal data in compliance with AIContextFilterService.
  });

  test.fixme("13 Verify conversation session isolation", async ({ page }) => {
    // Steps: 1. Send POST /api/v1/clans/{clan_id}/ai/chat with body {"message": "Xin chào", "conversation_id": "<id of a conversation of user A>"} with the token of user A, then with the token of user B (Postman). 2. Read the HTTP status of the second request.
    // Expected: System rejects access with 403 Forbidden / PermissionError enforcing strict tenant and user isolation.
  });

  test.fixme("14 Display suggested follow-up questions", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Click the round robot button at the bottom right of the screen (title "Mở Trợ lý AI Phả Hệ"). 3. Click the input box "Đặt câu hỏi về thủy tổ, cha mẹ, con cái, vai vế..." and type "Cụ khởi tổ của dòng họ là ai?", then click the button "Gửi câu hỏi" (or press Enter). 4. Read the chips under the reply (the arrows "→" with the suggested questions).
    // Expected: Chatbot provides 2-3 contextually relevant follow-up suggestion chips.
  });

  test.fixme("15 Verify chatbot response formatting", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Click the round robot button at the bottom right of the screen (title "Mở Trợ lý AI Phả Hệ"). 3. Click the input box "Đặt câu hỏi về thủy tổ, cha mẹ, con cái, vai vế..." and type "Cho tôi biết về tổ tiên", then click the button "Gửi câu hỏi" (or press Enter). 4. Check the reply text (no "**" or "***" characters).
    // Expected: Raw markdown asterisk artifacts (** or ***) are stripped, presenting clean readable text.
  });

  test.fixme("16 Handle empty chatbot message", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Click the round robot button at the bottom right of the screen (title "Mở Trợ lý AI Phả Hệ"). 3. Leave the input box empty (or type 3 spaces) and click the button "Gửi câu hỏi". 4. Read the screen (nothing is sent).
    // Expected: System handles gracefully without sending empty request to AI API.
  });

  test.fixme("17 Switch clans in AI Chatbot", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Click the round robot button at the bottom right of the screen (title "Mở Trợ lý AI Phả Hệ"). 3. Click the input box "Đặt câu hỏi về thủy tổ, cha mẹ, con cái, vai vế..." and type "Cụ khởi tổ của dòng họ là ai?", then click the button "Gửi câu hỏi" (or press Enter). 4. Log out and log in as Clan Leader B (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 5. Click the round robot button at the bottom right of the screen (title "Mở Trợ lý AI Phả Hệ"). 6. Click the input box "Đặt câu hỏi về thủy tổ, cha mẹ, con cái, vai vế..." and type "Cụ khởi tổ của dòng họ là ai?", then click the button "Gửi câu hỏi" (or press Enter). 7. Read the reply (it uses only the data of clan B "Dòng Họ Ngô Chi 3 Thừa Thiên Huế´").
    // Expected: Chatbot responds with Mai Thế Tộc progenitor without referencing Dòng Họ Dương data.
  });

});

test.describe("AI Summary Generation", () => {
  test.fixme("1 Check AI summary interface on Chrome", async ({ page }) => {
    // Steps: 1. Open Google Chrome. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. Click the menu "Hồ sơ cá nhân của tôi" (sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC"), then click the tab "Tiểu sử & Dòng thời gian". 4. Check the layout, colors, fonts and alignment of the block "Tóm Tắt Tiểu Sử Bằng AI", the 3 style buttons and the button "Tạo bản tóm tắt tiểu sử bằng AI".
    // Expected: Show correct design for biography summary drawer and style selection buttons.
  });

  test.fixme("2 Check AI summary interface on CocCoc", async ({ page }) => {
    // Steps: 1. Open CocCoc. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. Click the menu "Hồ sơ cá nhân của tôi" (sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC"), then click the tab "Tiểu sử & Dòng thời gian". 4. Check the layout, colors, fonts and alignment of the block "Tóm Tắt Tiểu Sử Bằng AI", the 3 style buttons and the button "Tạo bản tóm tắt tiểu sử bằng AI".
    // Expected: Show correct design and style dropdown renders properly.
  });

  test.fixme("3 Check AI summary interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open Microsoft Edge. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. Click the menu "Hồ sơ cá nhân của tôi" (sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC"), then click the tab "Tiểu sử & Dòng thời gian". 4. Check the layout, colors, fonts and alignment of the block "Tóm Tắt Tiểu Sử Bằng AI", the 3 style buttons and the button "Tạo bản tóm tắt tiểu sử bằng AI".
    // Expected: Show correct design and copy button functions properly.
  });

  test.fixme("4 Check AI summary interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open Mozilla Firefox. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. Click the menu "Hồ sơ cá nhân của tôi" (sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC"), then click the tab "Tiểu sử & Dòng thời gian". 4. Check the layout, colors, fonts and alignment of the block "Tóm Tắt Tiểu Sử Bằng AI", the 3 style buttons and the button "Tạo bản tóm tắt tiểu sử bằng AI".
    // Expected: Show correct design without layout glitches.
  });

  test.fixme("5 Generate standard biography summary", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Click the menu "Hồ sơ cá nhân của tôi" (sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC"), then click the tab "Tiểu sử & Dòng thời gian". 3. Click the style "Tiêu chuẩn (1-2 đoạn)" and click the button "Tạo bản tóm tắt tiểu sử bằng AI". 4. Read the summary under "Bản tóm tắt do Gemini tạo" and "THÔNG TIN GIA PHẢ CHÍNH THỨC:".
    // Expected: Generates a balanced 2-3 paragraph biography incorporating verified birth/death years, generation, and lineage.
  });

  test.fixme("6 Generate short biography summary", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Click the menu "Hồ sơ cá nhân của tôi" (sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC"), then click the tab "Tiểu sử & Dòng thời gian". 3. Click the style "Ngắn gọn (3-5 câu)" and click the button "Tạo bản tóm tắt tiểu sử bằng AI". 4. Read the summary and count the sentences.
    // Expected: Generates a concise summary (under 100 words) highlighting key life milestones.
  });

  test.fixme("7 Generate formal biography summary", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Click the menu "Hồ sơ cá nhân của tôi" (sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC"), then click the tab "Tiểu sử & Dòng thời gian". 3. Click the style "Trang trọng (Gia tộc)" and click the button "Tạo bản tóm tắt tiểu sử bằng AI". 4. Read the summary.
    // Expected: Generates a solemn, respectful eulogy-style biography using traditional honorifics.
  });

  test.fixme("8 Verify biography factual accuracy", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Open the profile of the person "Mai Thị Lan" (ĐỜI 2), who has few recorded facts. 3. Click the menu "Hồ sơ cá nhân của tôi" (sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC"), then click the tab "Tiểu sử & Dòng thời gian". 4. Click the style "Tiêu chuẩn (1-2 đoạn)" and click the button "Tạo bản tóm tắt tiểu sử bằng AI". 5. Read the summary and "THÔNG TIN GIA PHẢ CHÍNH THỨC:".
    // Expected: AI restricts summary strictly to verified facts in the database without inventing fictional achievements or dates.
  });

  test.fixme("9 Display verified facts list", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Click the menu "Hồ sơ cá nhân của tôi" (sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC"), then click the tab "Tiểu sử & Dòng thời gian". 3. Click the style "Tiêu chuẩn (1-2 đoạn)" and click the button "Tạo bản tóm tắt tiểu sử bằng AI". 4. Read the list under "THÔNG TIN GIA PHẢ CHÍNH THỨC:" (Họ và tên, Thế hệ, Chi tộc, Tình trạng, Thân sinh, Hôn phối, Số người con).
    // Expected: Displays explicit list of bullet points detailing verified genealogical facts used to construct the summary.
  });

  test.fixme("10 Generate biography without dates", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 3. Click "Sửa" on the person "Mai Thị Lan" (ĐỜI 2), clear "Ngày sinh" and "Ngày mất (nếu đã qua đời)" and click "Lưu thành viên". 4. Open the profile of this person, tab "Tiểu sử & Dòng thời gian". 5. Click the style "Tiêu chuẩn (1-2 đoạn)" and click the button "Tạo bản tóm tắt tiểu sử bằng AI". 6. Read the summary.
    // Expected: Handles missing dates gracefully without throwing errors or assuming dates.
  });

  test.fixme("11 Generate executive quality audit synthesis", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Open the page "Kiểm Định Chất Lượng & Bất Thường Gia Phả" by typing /clan-admin/data-quality in the address bar (the sidebar has no menu for this page). 3. Click the button "Chạy lại kiểm định AI" with AI turned on. 4. Read the block "Nhận Định & Khuyến Nghị Cố Vấn Từ Trợ Lý AI Gia Phả" (health score, priorities of the critical alerts, duplicates).
    // Expected: Summarizes health score, critical anomaly priorities, and duplicate checking guidelines for Clan Admin.
  });

  test.fixme("12 Generate biography when feature is disabled", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Cấu hình AI & Dữ liệu" (/clan-admin/ai-settings). 3. Turn off the switch "Hỗ trợ soạn thảo tiểu sử & ghi chép" and click "Lưu cấu hình AI dòng họ". 4. Click the menu "Hồ sơ cá nhân của tôi" (sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC"), then click the tab "Tiểu sử & Dòng thời gian". 5. Click the style "Tiêu chuẩn (1-2 đoạn)" and click the button "Tạo bản tóm tắt tiểu sử bằng AI". 6. Read the message.
    // Expected: System rejects request with informative message indicating feature is turned off.
  });

  test.fixme("13 Verify living member biography consent", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TƯ LIỆU & AI", click the menu "Quyền riêng tư & AI" and turn off the choice for biography drafts (the living member revokes the consent). 3. Log out and log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 4. Open the profile of this living member, tab "Tiểu sử & Dòng thời gian". 5. Click the style "Tiêu chuẩn (1-2 đoạn)" and click the button "Tạo bản tóm tắt tiểu sử bằng AI". 6. Read the result.
    // Expected: Operation is blocked or restricted according to user's AI Consent choices.
  });

  test.fixme("14 Verify biography generation audit log", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Click the menu "Hồ sơ cá nhân của tôi" (sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC"), then click the tab "Tiểu sử & Dòng thời gian". 3. Click the style "Tiêu chuẩn (1-2 đoạn)" and click the button "Tạo bản tóm tắt tiểu sử bằng AI". 4. In the sidebar group "ĐIỀU HÀNH & PHÊ DUYỆT", click the menu "Nhật ký hoạt động". 5. Read the newest log "ai_service.biography_summarize".
    // Expected: Action "ai_service.biography_summarize" is logged with actor_id, person_id, style, and fact count.
  });

  test.fixme("15 Copy biography to clipboard", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Click the menu "Hồ sơ cá nhân của tôi" (sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC"), then click the tab "Tiểu sử & Dòng thời gian". 3. Click the style "Tiêu chuẩn (1-2 đoạn)" and click the button "Tạo bản tóm tắt tiểu sử bằng AI". 4. Click the button "Sao chép nội dung". 5. Read the label "Đã sao chép!" and paste the text in Notepad (Ctrl+V).
    // Expected: Formatted text is copied to system clipboard with confirmation toast message.
  });

  test.fixme("16 Generate biography for nonexistent person", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) and copy "access_token". 2. Send POST /api/v1/clans/{clan_id}/ai/biography/summarize with body {"person_id": "00000000-0000-0000-0000-000000000000", "style": "standard"}. 3. Add the header "Authorization: Bearer <access_token>". 4. Read the HTTP status and the message.
    // Expected: System returns HTTP 404 Not Found error with clear descriptive message.
  });

});

test.describe("AI API & Error Handling", () => {
  test.fixme("1 Check AI settings interface on Chrome", async ({ page }) => {
    // Steps: 1. Open Google Chrome. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Cấu hình AI & Dữ liệu" (/clan-admin/ai-settings). 4. Check the layout, colors, fonts and alignment of the page "Cấu hình AI dòng họ", the 3 groups of switches, the box "Nhập câu hỏi thử nghiệm cho Gemini..." and the button "Kiểm tra kết nối Gemini AI".
    // Expected: Show correct design for Clan AI Settings page and Test Connection modal.
  });

  test.fixme("2 Check AI settings interface on CocCoc", async ({ page }) => {
    // Steps: 1. Open CocCoc. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Cấu hình AI & Dữ liệu" (/clan-admin/ai-settings). 4. Check the layout, colors, fonts and alignment of the page "Cấu hình AI dòng họ", the 3 groups of switches, the box "Nhập câu hỏi thử nghiệm cho Gemini..." and the button "Kiểm tra kết nối Gemini AI".
    // Expected: Show correct design and toggle switches render properly.
  });

  test.fixme("3 Check AI settings interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open Microsoft Edge. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Cấu hình AI & Dữ liệu" (/clan-admin/ai-settings). 4. Check the layout, colors, fonts and alignment of the page "Cấu hình AI dòng họ", the 3 groups of switches, the box "Nhập câu hỏi thử nghiệm cho Gemini..." and the button "Kiểm tra kết nối Gemini AI".
    // Expected: Show correct design and settings form works smoothly.
  });

  test.fixme("4 Check AI settings interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open Mozilla Firefox. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Cấu hình AI & Dữ liệu" (/clan-admin/ai-settings). 4. Check the layout, colors, fonts and alignment of the page "Cấu hình AI dòng họ", the 3 groups of switches, the box "Nhập câu hỏi thử nghiệm cho Gemini..." and the button "Kiểm tra kết nối Gemini AI".
    // Expected: Show correct design and latency badge displays accurately.
  });

  test.fixme("5 Verify Gemini API connection", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Cấu hình AI & Dữ liệu" (/clan-admin/ai-settings). 3. Turn on the switch "1. Kích hoạt tính năng AI cho dòng họ" and click "Lưu cấu hình AI dòng họ". 4. Click the button "Kiểm tra kết nối Gemini AI". 5. Read the result (status, latency and the model, for example "gemini-3.5-flash-lite" shown under "AI ĐANG TẮT"/"AI ĐANG BẬT").
    // Expected: Returns HTTP 200 with success status, latency measurement, and verified model name (gemini-2.5-flash).
  });

  test.fixme("6 Handle Gemini API timeout", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the BE configuration, set an unreachable Gemini address or block the network to Gemini in the test environment (do not commit the file .env). 3. Open the AI robot button, ask "Cụ khởi tổ của dòng họ là ai?" and wait for more than 25 seconds. 4. Read the reply.
    // Expected: System catches timeout gracefully and falls back to internal deterministic heuristic response without crashing.
  });

  test.fixme("7 Handle Gemini API rate limit", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the test environment, use a Gemini key with an exhausted quota (HTTP 429). 3. Click the round robot button at the bottom right of the screen (title "Mở Trợ lý AI Phả Hệ"). 4. Click the input box "Đặt câu hỏi về thủy tổ, cha mẹ, con cái, vai vế..." and type "Ý nghĩa của việc lập gia phả là gì?", then click the button "Gửi câu hỏi" (or press Enter). 5. Read the reply.
    // Expected: System catches 429 error and provides user-friendly notification that AI service is busy, providing rule-based fallback data.
  });

  test.fixme("8 Handle Gemini service unavailable", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the test environment, make the Gemini service answer HTTP 503 (for example a proxy that returns 503). 3. Click the round robot button at the bottom right of the screen (title "Mở Trợ lý AI Phả Hệ"). 4. Click the input box "Đặt câu hỏi về thủy tổ, cha mẹ, con cái, vai vế..." and type "Ý nghĩa của việc lập gia phả là gì?", then click the button "Gửi câu hỏi" (or press Enter). 5. Read the reply and check that the app stays usable.
    // Expected: System responds gracefully with fallback message without 500 server crash or data corruption.
  });

  test.fixme("9 Verify clan-level AI switch", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) and copy "access_token". 2. Send PUT /api/v1/clans/{clan_id}/ai/settings with {"ai_enabled": false} in the body (keep "features" and "allowed_data_scopes"). 3. Send POST /api/v1/clans/{clan_id}/ai/chat with {"message": "Xin chào"}. 4. Add the header "Authorization: Bearer <access_token>". 5. Read the HTTP status and "answer".
    // Expected: Returns informative message that AI has not been activated by Clan Leader for this clan.
  });

  test.fixme("10 Verify feature-level AI switches", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) and copy "access_token". 2. Send PUT /api/v1/clans/{clan_id}/ai/settings with "features": {"assistant": false, "suggestions": true, "relationship_analysis": true, "biography": true}. 3. Send POST /api/v1/clans/{clan_id}/ai/chat, then POST /api/v1/clans/{clan_id}/ai/quality/report. 4. Add the header "Authorization: Bearer <access_token>". 5. Read the HTTP status and the body of both requests.
    // Expected: Chatbot is disabled while Quality audit suggestions continue to function normally.
  });

  test.fixme("11 Verify personal data scope restriction", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) and copy "access_token". 2. Send PUT /api/v1/clans/{clan_id}/ai/settings with "allowed_data_scopes": {"personal_data": false, ...} and "ai_enabled": true. 3. Send POST /api/v1/clans/{clan_id}/ai/quality/report with {"include_ai_synthesis": true}. 4. Add the header "Authorization: Bearer <access_token>". 5. Read the HTTP status and the field with the AI synthesis (the names of living persons are replaced by codes).
    // Expected: All living members are strictly masked with anonymous IDs before prompt is created for Gemini.
  });

  test.fixme("12 Revoke all member AI consents", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login as Member A1 – Võ Văn Thắng (<email>) and copy "access_token". 2. Send POST /api/v1/clans/{clan_id}/ai/consents/me/revoke-all. 3. Send GET /api/v1/clans/{clan_id}/ai/consents/me. 4. Read the HTTP status, "master_consent" and "choices".
    // Expected: All consent choices become False and revoked_at timestamp is populated immediately.
  });

  test("13 Verify Clan Leader authorization", async ({ request }) => {
    test.skip(!MEMBER_EMAIL || !MEMBER_PASSWORD, "Thiếu MEMBER_EMAIL/MEMBER_PASSWORD");
    const token = await getApiToken(request, MEMBER_EMAIL, MEMBER_PASSWORD);
    const familyId = await getMyFamilyId(request, token);
    test.skip(!familyId, "Tài khoản thành viên chưa gắn dòng họ.");
    const res = await request.put(`${API}/api/v1/clans/${familyId}/ai/settings`, {
      headers: { Authorization: `Bearer ${token}` },
      data: { ai_enabled: true },
    });
    expect(res.status()).toBe(403);
  });

  test.fixme("14 Verify non-member clan access restriction", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login as a test account that has no clan (<email tài khoản thử nghiệm (cần tạo)>) and copy "access_token". 2. Send GET /api/v1/clans/{clan_id_A}/ai/settings, then POST /api/v1/clans/{clan_id_A}/ai/chat. 3. Add the header "Authorization: Bearer <access_token>". 4. Read the HTTP status and the message of both requests.
    // Expected: Request is rejected with HTTP 403 Forbidden (Tenant isolation strictly enforced).
  });

  test("15 Validate invalid branch ID", async ({ request }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    const token = await getApiToken(request, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    const familyId = await getMyFamilyId(request, token);
    test.skip(!familyId, "Tài khoản chưa gắn dòng họ.");
    const res = await request.post(`${API}/api/v1/clans/${familyId}/ai/quality/report`, {
      headers: { Authorization: `Bearer ${token}` },
      data: { branch_id: "abc" },
    });
    expect([400, 422]).toContain(res.status());
  });

  test.fixme("16 Verify audit log privacy", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Click the round robot button at the bottom right of the screen (title "Mở Trợ lý AI Phả Hệ"). 3. Click the input box "Đặt câu hỏi về thủy tổ, cha mẹ, con cái, vai vế..." and type "Tôi là ai trong dòng họ?", then click the button "Gửi câu hỏi" (or press Enter). 4. In the sidebar group "ĐIỀU HÀNH & PHÊ DUYỆT", click the menu "Nhật ký hoạt động". 5. Open the newest log "ai_service.chat" and read the details (only the action and the short description are shown; the text of the question is not shown).
    // Expected: AuditLog records only metadata (action, status, count) and NEVER stores raw chat text or private personal data.
  });

  test.fixme("17 Verify SQL injection protection", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Click the round robot button at the bottom right of the screen (title "Mở Trợ lý AI Phả Hệ"). 3. Click the input box "Đặt câu hỏi về thủy tổ, cha mẹ, con cái, vai vế..." and type "' OR 1=1; DROP TABLE persons; --", then click the button "Gửi câu hỏi" (or press Enter). 4. Read the reply. 5. Open "Danh sách nhân khẩu" and check that all persons still exist.
    // Expected: Parameterized queries and entity cleaners neutralize payload safely without any SQL execution.
  });

  test.fixme("18 Analyze unformatted Excel import", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) and copy "access_token". 2. Send POST /api/v1/clans/{clan_id}/ai/import/analyze (form-data: "file" = an unformatted .xlsx file, "include_ai" = false). 3. Add the header "Authorization: Bearer <access_token>". 4. Read the HTTP status and the JSON body (header row, start row, sheet and column mapping).
    // Expected: System accurately identifies header row, data start row, and suggests column mappings heuristics.
  });

});
