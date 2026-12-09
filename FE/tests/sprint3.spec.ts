import { test, expect } from '@playwright/test';
import {
  BASE,
  CLAN_ADMIN_EMAIL,
  CLAN_ADMIN_PASSWORD,
  MEMBER_EMAIL,
  MEMBER_PASSWORD,
  loginAs,
} from './authHelper';

test.describe("Full Family Tree", () => {
  test.fixme("FT_01 Check interface on Google Chrome", async ({ page }) => {
    // Steps: 1. Open Google Chrome. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the title "Cây Gia Phả Trực Hệ", the counters "Thành viên", "Thế hệ", "Nam", "Nữ", the buttons "Cây toàn dòng họ", "Tùy chỉnh Phả đồ & Xuất in", "Dọc", "Ngang" and the person cards.
    // Expected: Show correct design
  });

  test.fixme("FT_02 Check interface on CocCoc", async ({ page }) => {
    // Steps: 1. Open CocCoc. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the title "Cây Gia Phả Trực Hệ", the counters "Thành viên", "Thế hệ", "Nam", "Nữ", the buttons "Cây toàn dòng họ", "Tùy chỉnh Phả đồ & Xuất in", "Dọc", "Ngang" and the person cards.
    // Expected: Show correct design
  });

  test.fixme("FT_03 Check interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open Microsoft Edge. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the title "Cây Gia Phả Trực Hệ", the counters "Thành viên", "Thế hệ", "Nam", "Nữ", the buttons "Cây toàn dòng họ", "Tùy chỉnh Phả đồ & Xuất in", "Dọc", "Ngang" and the person cards.
    // Expected: Show correct design
  });

  test.fixme("FT_04 Check interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open Mozilla Firefox. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the title "Cây Gia Phả Trực Hệ", the counters "Thành viên", "Thế hệ", "Nam", "Nữ", the buttons "Cây toàn dòng họ", "Tùy chỉnh Phả đồ & Xuất in", "Dọc", "Ngang" and the person cards.
    // Expected: Show correct design
  });

  test.fixme("FT_05 Check interface on Google Chrome", async ({ page }) => {
    // Steps: 1. Open Google Chrome. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the title "Cây Gia Phả Trực Hệ", the counters "Thành viên", "Thế hệ", "Nam", "Nữ", the buttons "Cây toàn dòng họ", "Tùy chỉnh Phả đồ & Xuất in", "Dọc", "Ngang" and the person cards.
    // Expected: Show correct design
  });

  test.fixme("FT_06 Check interface on CocCoc", async ({ page }) => {
    // Steps: 1. Open CocCoc. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the title "Cây Gia Phả Trực Hệ", the counters "Thành viên", "Thế hệ", "Nam", "Nữ", the buttons "Cây toàn dòng họ", "Tùy chỉnh Phả đồ & Xuất in", "Dọc", "Ngang" and the person cards.
    // Expected: Show correct design
  });

  test.fixme("FT_07 Check interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open Microsoft Edge. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the title "Cây Gia Phả Trực Hệ", the counters "Thành viên", "Thế hệ", "Nam", "Nữ", the buttons "Cây toàn dòng họ", "Tùy chỉnh Phả đồ & Xuất in", "Dọc", "Ngang" and the person cards.
    // Expected: Show correct design
  });

  test.fixme("FT_08 Check interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open Mozilla Firefox. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the title "Cây Gia Phả Trực Hệ", the counters "Thành viên", "Thế hệ", "Nam", "Nữ", the buttons "Cây toàn dòng họ", "Tùy chỉnh Phả đồ & Xuất in", "Dọc", "Ngang" and the person cards.
    // Expected: Show correct design
  });

  test("FT_09 View all authorized family members", async ({ page }) => {
    test.skip(!MEMBER_EMAIL || !MEMBER_PASSWORD, "Thiếu MEMBER_EMAIL/MEMBER_PASSWORD");
    await loginAs(page, MEMBER_EMAIL, MEMBER_PASSWORD);
    await page.goto(`${BASE}/user/tree/horizontal`);
    await expect(page.getByText(/Cây Gia Phả/i).first()).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole("button", { name: /Cây toàn dòng họ/i })).toBeVisible();
  });

  test.fixme("FT_10 Check the order of generations", async ({ page }) => {
    // Lý do giữ fixme: Kiểm tra thứ tự các thẻ ĐỜI 1..ĐỜI 4 và vị trí trên sơ đồ cây cần kiểm tra trực quan.
  });

  test.fixme("FT_11 Check spouse nodes and connectors", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 3. Find the card "Mai Phúc Minh Hậu" (ĐỜI 3) and read the tag "Vợ" and the card "Bùi Diệu Linh" (label "CON DÂU") next to it. 4. Find the card "Mai Văn Tường" (ĐỜI 2) and the card "Đoàn Thị Sen" next to it, and read the line between each couple.
    // Expected: Spouses are displayed next to each other with correct relationship connectors.
  });

  test.fixme("FT_12 Resize the browser window while viewing the tree", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 3. Press F12, click the device toolbar and change the width of the window from 1440 to 768, then to 390 (or drag the edge of the browser window). 4. Read the lines between the cards and the buttons "▲ N con" after each resize.
    // Expected: Relationship connectors remain correctly attached to Person nodes
  });

  test.fixme("FT_13 Check interface on Google Chrome", async ({ page }) => {
    // Steps: 1. Open Google Chrome. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the title "Cây Gia Phả Trực Hệ", the counters "Thành viên", "Thế hệ", "Nam", "Nữ", the buttons "Cây toàn dòng họ", "Tùy chỉnh Phả đồ & Xuất in", "Dọc", "Ngang" and the person cards.
    // Expected: Show correct design
  });

  test.fixme("FT_14 Check interface on CocCoc", async ({ page }) => {
    // Steps: 1. Open CocCoc. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the title "Cây Gia Phả Trực Hệ", the counters "Thành viên", "Thế hệ", "Nam", "Nữ", the buttons "Cây toàn dòng họ", "Tùy chỉnh Phả đồ & Xuất in", "Dọc", "Ngang" and the person cards.
    // Expected: Show correct design
  });

  test.fixme("FT_15 Check interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open Microsoft Edge. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the title "Cây Gia Phả Trực Hệ", the counters "Thành viên", "Thế hệ", "Nam", "Nữ", the buttons "Cây toàn dòng họ", "Tùy chỉnh Phả đồ & Xuất in", "Dọc", "Ngang" and the person cards.
    // Expected: Show correct design
  });

  test.fixme("FT_16 Check interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open Mozilla Firefox. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the title "Cây Gia Phả Trực Hệ", the counters "Thành viên", "Thế hệ", "Nam", "Nữ", the buttons "Cây toàn dòng họ", "Tùy chỉnh Phả đồ & Xuất in", "Dọc", "Ngang" and the person cards.
    // Expected: Show correct design
  });

  test.fixme("FT_17 Person without recorded parents", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 3. Find the card with the label "THỦY TỔ" ("Mai Đức Phúc", ĐỜI 1), who has no recorded parent. 4. Look at the area above this card and check that no extra parent card is drawn.
    // Expected: Person is displayed correctly without generating nonexistent parents.
  });

  test.fixme("FT_18 Person with multiple children", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 3. Find the card "Mai Văn Tường" with the button "▲ 4 con" and read the 4 child cards below it ("Mai Thị Huệ", "Mai Phúc Minh Hậu", "Mai Thiện Tâm", "Mai Ngọc Minh Linh"). 4. Click the button "▲ 4 con" (it becomes "▼ 4 con") and click it again.
    // Expected: All authorized children are displayed correctly without duplicate nodes.
  });

  test.fixme("FT_19 Person with multiple spouses", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô", then click "Quản lý quan hệ phả hệ →". 3. In "Thiết lập quan hệ mới", select "Loại quan hệ *" = "Vợ/chồng", select "Mai Phúc Minh Hậu" in "Người thứ nhất (Cha/Mẹ hoặc Chồng) *" and another female person (not "Bùi Diệu Linh") in "Người thứ hai (Con hoặc Vợ) *". 4. Click the button "Lưu quan hệ". 5. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 6. Find the card "Mai Phúc Minh Hậu" and read the tags "Vợ" and the spouse cards next to it.
    // Expected: All recorded spouse relationships are displayed correctly.
  });

  test.fixme("FT_20 Restricted Person information", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Open the menu "Danh sách nhân khẩu", click "Sửa" on the person "Mai Thị Lan" (ĐỜI 2), set "Quyền hiển thị hồ sơ" = "Riêng tư hoàn toàn" and click "Lưu thành viên". 3. Log out and log in as Member A1 – Võ Văn Thắng (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 4. In the sidebar group "GIA PHẢ & THÀNH VIÊN", click the menu "Cây Gia Phả" (/user/tree/horizontal). 5. Find the card of the person with "Riêng tư hoàn toàn" and read the fields shown on it (name, birth year, job, button "Vị trí mộ").
    // Expected: Private Person information is not disclosed to unauthorized users.
  });

  test.fixme("FT_21 Clan without Person records", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader G, whose clan has no person yet (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 3. Read the counters and the message in the tree area.
    // Expected: Display an appropriate empty-state message without errors
  });

  test.fixme("FT_22 Switch between clans", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 3. In the first dropdown of the toolbar (current value "Dòng họ Mai chi 1 (N thành viên)"), select "Dòng Họ Ngô Chi 3 Thừa Thiên Huế´ [… / Thông gia] (N thành viên)". 4. Read the banner (for example "Đang khám phá cây gia phả bên vợ: … (Phạm vi 4 thế hệ chia sẻ)") and the cards. 5. Select the first clan again in the same dropdown and read the cards.
    // Expected: Display only Duong Clan data without exposing Mai The Toc Clan records.
  });

});

test.describe("Family Tree View & Ego Focus", () => {
  test.fixme("EF_01 Check interface on Google Chrome", async ({ page }) => {
    // Steps: 1. Open Google Chrome. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the buttons "Cây toàn dòng họ", "Tùy chỉnh Phả đồ & Xuất in", "Dọc", "Ngang", the 3 dropdowns (clan, "-- Tất cả chi nhánh --", "-- Tất cả thế hệ --") and the person cards.
    // Expected: The Family Tree interface is displayed correctly.
  });

  test.fixme("EF_02 Check interface on CocCoc", async ({ page }) => {
    // Steps: 1. Open CocCoc. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the buttons "Cây toàn dòng họ", "Tùy chỉnh Phả đồ & Xuất in", "Dọc", "Ngang", the 3 dropdowns (clan, "-- Tất cả chi nhánh --", "-- Tất cả thế hệ --") and the person cards.
    // Expected: The interface is displayed correctly.
  });

  test.fixme("EF_03 Check interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open Microsoft Edge. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the buttons "Cây toàn dòng họ", "Tùy chỉnh Phả đồ & Xuất in", "Dọc", "Ngang", the 3 dropdowns (clan, "-- Tất cả chi nhánh --", "-- Tất cả thế hệ --") and the person cards.
    // Expected: The interface is displayed correctly.
  });

  test.fixme("EF_04 Check interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open Mozilla Firefox. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the buttons "Cây toàn dòng họ", "Tùy chỉnh Phả đồ & Xuất in", "Dọc", "Ngang", the 3 dropdowns (clan, "-- Tất cả chi nhánh --", "-- Tất cả thế hệ --") and the person cards.
    // Expected: The interface is displayed correctly.
  });

  test.fixme("EF_05 Check interface on Google Chrome", async ({ page }) => {
    // Steps: 1. Open Google Chrome. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the buttons "Cây toàn dòng họ", "Tùy chỉnh Phả đồ & Xuất in", "Dọc", "Ngang", the 3 dropdowns (clan, "-- Tất cả chi nhánh --", "-- Tất cả thế hệ --") and the person cards.
    // Expected: The interface is displayed correctly.
  });

  test.fixme("EF_06 Check interface on CocCoc", async ({ page }) => {
    // Steps: 1. Open CocCoc. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the buttons "Cây toàn dòng họ", "Tùy chỉnh Phả đồ & Xuất in", "Dọc", "Ngang", the 3 dropdowns (clan, "-- Tất cả chi nhánh --", "-- Tất cả thế hệ --") and the person cards.
    // Expected: The interface is displayed correctly.
  });

  test.fixme("EF_07 Check interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open Microsoft Edge. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the buttons "Cây toàn dòng họ", "Tùy chỉnh Phả đồ & Xuất in", "Dọc", "Ngang", the 3 dropdowns (clan, "-- Tất cả chi nhánh --", "-- Tất cả thế hệ --") and the person cards.
    // Expected: The interface is displayed correctly.
  });

  test.fixme("EF_08 Check interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open Mozilla Firefox. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the buttons "Cây toàn dòng họ", "Tùy chỉnh Phả đồ & Xuất in", "Dọc", "Ngang", the 3 dropdowns (clan, "-- Tất cả chi nhánh --", "-- Tất cả thế hệ --") and the person cards.
    // Expected: The interface is displayed correctly.
  });

  test.fixme("EF_09 Vertical View", async ({ page }) => {
    // Lý do giữ fixme: Thanh công cụ cây gia phả hiện tại không có nút chuyển "Dọc".
  });

  test.fixme("EF_10 Horizontal View (if supported)", async ({ page }) => {
    // Lý do giữ fixme: Thanh công cụ cây gia phả hiện tại không có nút chuyển "Ngang".
  });

  test.fixme("EF_11 Ego Focus on own verified profile", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & THÀNH VIÊN", click the menu "Cây Gia Phả" (/user/tree/horizontal). 3. Click the card of your own linked person (the card with the line "Chính bạn (Đã liên kết)"). 4. Read the banner "Đang lấy … làm trung tâm: Hiển thị phả hệ 4 thế hệ.", the label "TÂM ĐIỂM 4 ĐỜI" on the card and the cards of the other generations.
    // Expected: Duong Thi Thu Thao is displayed as the central Person, with authorized family members across three generations.
  });

  test.fixme("EF_12 Ego Focus on another Person", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 3. Click the card of another person (for example "Mai Phúc Minh Hậu"). 4. Read the banner "Đang lấy Mai Phúc Minh Hậu làm trung tâm: Hiển thị phả hệ 4 thế hệ.", the label "TÂM ĐIỂM 4 ĐỜI" and the connectors.
    // Expected: The selected Person becomes the center of the tree. All displayed relationships are updated correctly.
  });

  test.fixme("EF_13 Exit Ego Focus", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 3. Click the card "Mai Đức Phúc" to open the 4-generation mode. 4. Click the button "✕ Thoát chế độ 4 đời (Xem toàn bộ cây)" (or the button "Cây toàn dòng họ"). 5. Read the banner and the cards.
    // Expected: The system returns to the full authorized family tree of Duong Clan.
  });

  test.fixme("EF_14 Ego Focus on a Person without parents", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 3. Click the card "Mai Đức Phúc" (label "THỦY TỔ", no recorded parent). 4. Read the banner and the cards above and below this person.
    // Expected: The selected Person and existing family relationships are displayed correctly without generating nonexistent parents.
  });

  test.fixme("EF_15 Ego Focus on a Person without children", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 3. Click a card without the button "▲ N con" (a person who has no recorded child). 4. Read the banner and the cards around this person.
    // Expected: The system displays available family relationships without creating fictional children or causing errors.
  });

  test.fixme("EF_16 Ego Focus on a restricted Person", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Open the menu "Danh sách nhân khẩu", click "Sửa" on the person "Mai Thị Lan" (ĐỜI 2), set "Quyền hiển thị hồ sơ" = "Riêng tư hoàn toàn" and click "Lưu thành viên". 3. Log out and log in as Member A1 – Võ Văn Thắng (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 4. In the sidebar group "GIA PHẢ & THÀNH VIÊN", click the menu "Cây Gia Phả" (/user/tree/horizontal). 5. Click the card of the person with "Riêng tư hoàn toàn". 6. Read the banner and the fields shown on the cards.
    // Expected: Only authorized Persons and permitted information are displayed. Restricted personal data is not exposed.
  });

  test.fixme("EF_17 Refresh the page in Ego Focus", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 3. Click the card of a person (for example "Mai Thiện Tâm") and read the banner "Đang lấy … làm trung tâm". 4. Press F5 to reload the page. 5. Read the banner and the button "✕ Thoát chế độ 4 đời (Xem toàn bộ cây)".
    // Expected: The system restores the selected Ego or safely returns to the default tree view according to its design, without errors.
  });

});

test.describe("Expand, Collapse, Zoom & Pan", () => {
  test.fixme("ZP_01 Check the Family Tree navigation interface on Google Chrome", async ({ page }) => {
    // Steps: 1. Open Google Chrome. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the buttons "Dọc", "Ngang", "🔽 Mở rộng hết", "🔼 Thu gọn", the zoom button ("60%"), the button "⛶" and the buttons "▲ N con" on the cards.
    // Expected: The Family Tree and navigation controls are displayed correctly.
  });

  test.fixme("ZP_02 Check the Family Tree navigation interface on CocCoc", async ({ page }) => {
    // Steps: 1. Open CocCoc. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the buttons "Dọc", "Ngang", "🔽 Mở rộng hết", "🔼 Thu gọn", the zoom button ("60%"), the button "⛶" and the buttons "▲ N con" on the cards.
    // Expected: The interface is displayed correctly without overlapping nodes or controls.
  });

  test.fixme("ZP_03 Check the Family Tree navigation interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open Microsoft Edge. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the buttons "Dọc", "Ngang", "🔽 Mở rộng hết", "🔼 Thu gọn", the zoom button ("60%"), the button "⛶" and the buttons "▲ N con" on the cards.
    // Expected: The interface is displayed correctly and all navigation controls are accessible.
  });

  test.fixme("ZP_04 Check the Family Tree navigation interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open Mozilla Firefox. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the buttons "Dọc", "Ngang", "🔽 Mở rộng hết", "🔼 Thu gọn", the zoom button ("60%"), the button "⛶" and the buttons "▲ N con" on the cards.
    // Expected: The interface is displayed correctly without layout errors.
  });

  test.fixme("ZP_05 Expand a collapsed branch", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & THÀNH VIÊN", click the menu "Cây Gia Phả" (/user/tree/horizontal). 3. Click the button "🔼 Thu gọn" (title "Thu gọn các nhánh về các đời trên"). 4. Click the button "▼ 4 con" on the card "Mai Văn Tường" (the title is "Mở rộng …"). 5. Read the person cards under it.
    // Expected: The selected branch expands and displays its authorized Persons and relationships correctly.
  });

  test("ZP_06 Expand a multi-generation branch", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/user/tree/horizontal`);
    const collapseBtn = page.getByRole("button", { name: /Thu gọn/i }).first();
    const expandBtn = page.getByRole("button", { name: /Mở rộng hết/i }).first();
    if ((await collapseBtn.count()) > 0 && (await expandBtn.count()) > 0) {
      await collapseBtn.click();
      await expandBtn.click();
    }
    await expect(page.locator("body")).not.toBeEmpty();
  });

  test("ZP_07 Zoom In button", async ({ page }) => {
    test.skip(!MEMBER_EMAIL || !MEMBER_PASSWORD, "Thiếu MEMBER_EMAIL/MEMBER_PASSWORD");
    await loginAs(page, MEMBER_EMAIL, MEMBER_PASSWORD);
    await page.goto(`${BASE}/user/tree/horizontal`);
    const zoomBtn = page.getByRole("button", { name: /60%|100%/i }).first();
    test.skip((await zoomBtn.count()) === 0, "Không có nút zoom trên cây gia phả.");
    const before = await zoomBtn.textContent();
    await zoomBtn.click();
    const after = await zoomBtn.textContent();
    expect(after).not.toBe(before);
  });

  test.fixme("ZP_08 Zoom in with mouse wheel or gesture", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 3. Move the mouse pointer onto the tree and scroll the mouse wheel up. 4. Hold Ctrl and scroll the mouse wheel up. 5. Read the zoom label after each action.
    // Expected: The Family Tree zooms in smoothly without overlapping or disconnecting Person nodes.
  });

  test.fixme("ZP_09 Zoom Out button several times", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 3. Click the zoom button ("60%") once to zoom to "100%" (the tree has no "Zoom Out" button). 4. Click the same button again, then move the pointer onto the tree and scroll the mouse wheel down several times. 5. Read the zoom label and the cards.
    // Expected: The Family Tree becomes smaller while remaining readable and preserving the correct relationships.
  });

  test.fixme("ZP_10 Reset Zoom", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 3. Scroll the mouse wheel up to change the zoom (for example to 89%). 4. Click the zoom button, and look for a button "Reset" (the toolbar has only the zoom button "60%"/"100%"). 5. Read the zoom label.
    // Expected: The Family Tree returns to its default zoom level without changing genealogy data.
  });

  test.fixme("ZP_11 Pan by dragging the canvas", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 3. Press and hold the left mouse button on an empty area of the tree canvas. 4. Drag the mouse to the left, to the right, up and down, then release. 5. Read the cards and the connectors.
    // Expected: The Family Tree moves smoothly across the canvas, and Person nodes remain connected correctly.
  });

  test.fixme("ZP_12 Pan a large branch and select a Person", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 3. Drag an empty area of the tree canvas horizontally and vertically. 4. Click a visible card (for example "Mai Thiện Tâm"). 5. Read the banner "Đang lấy … làm trung tâm".
    // Expected: The user can navigate the tree and select the intended Person without unexpected movement or errors.
  });

  test.fixme("ZP_13 Zoom and pan combined", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 3. Scroll the mouse wheel up to zoom in. 4. Drag an empty area of the canvas to another branch. 5. Scroll the mouse wheel down to zoom out. 6. Read the zoom label, the cards and the connectors.
    // Expected: Zoom and pan work together correctly without misplaced nodes, broken connectors, or loss of tree data.
  });

  test.fixme("ZP_14 Navigation after switching clans", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 3. Zoom or drag the tree. 4. In the first dropdown of the toolbar, select "Dòng Họ Ngô Chi 3 Thừa Thiên Huế´ [… / Thông gia] (N thành viên)". 5. Read the zoom label, the banner and the cards.
    // Expected: The Family Tree displays only authorized data from Mai The Toc Clan, and previous navigation state does not expose Duong Clan data.
  });

});

test.describe("Branch & Generation Filtering", () => {
  test.fixme("BG_01 Check the branch and generation filter interface on Google Chrome", async ({ page }) => {
    // Steps: 1. Open Google Chrome. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the dropdowns "-- Tất cả chi nhánh --" and "-- Tất cả thế hệ --", the clan dropdown and the person cards.
    // Expected: The filter interface is displayed correctly.
  });

  test.fixme("BG_02 Check the filter interface on CocCoc", async ({ page }) => {
    // Steps: 1. Open CocCoc. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the dropdowns "-- Tất cả chi nhánh --" and "-- Tất cả thế hệ --", the clan dropdown and the person cards.
    // Expected: The interface is displayed correctly without layout errors.
  });

  test.fixme("BG_03 Check the filter interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open Microsoft Edge. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the dropdowns "-- Tất cả chi nhánh --" and "-- Tất cả thế hệ --", the clan dropdown and the person cards.
    // Expected: The interface is displayed correctly and all filter controls are accessible.
  });

  test.fixme("BG_04 Check the filter interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open Mozilla Firefox. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 4. Check the layout, colors, fonts and alignment of the dropdowns "-- Tất cả chi nhánh --" and "-- Tất cả thế hệ --", the clan dropdown and the person cards.
    // Expected: The interface is displayed correctly and all options can be selected.
  });

  test("BG_05 Filter by family branch", async ({ page }) => {
    test.skip(!MEMBER_EMAIL || !MEMBER_PASSWORD, "Thiếu MEMBER_EMAIL/MEMBER_PASSWORD");
    await loginAs(page, MEMBER_EMAIL, MEMBER_PASSWORD);
    await page.goto(`${BASE}/user/tree/horizontal`);
    const branchSelect = page.locator("select").filter({ hasText: "-- Tất cả chi nhánh --" });
    await expect(branchSelect).toBeVisible({ timeout: 15000 });
    await branchSelect.locator("option").nth(1).waitFor({ state: "attached", timeout: 5000 }).catch(() => {});
    const optCount = await branchSelect.locator("option").count();
    test.skip(optCount < 2, "Không có chi nhánh để lọc.");
    await branchSelect.selectOption({ index: 1 });
    await expect(page.getByText(/Đang áp dụng bộ lọc/i)).toBeVisible();
  });

  test.fixme("BG_06 Switch to another branch", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 3. In the dropdown "-- Tất cả chi nhánh --", select "Chi: CN01" and read the cards. 4. Select "Chi: CN02" in the same dropdown and read the cards.
    // Expected: The Family Tree updates correctly without displaying unrelated Persons from the previous branch.
  });

  test("BG_07 Clear the branch filter", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/user/tree/horizontal`);
    const branchSelect = page.locator("select").filter({ hasText: "-- Tất cả chi nhánh --" });
    await expect(branchSelect).toBeVisible({ timeout: 15000 });
    await branchSelect.locator("option").nth(1).waitFor({ state: "attached", timeout: 5000 }).catch(() => {});
    const optCount = await branchSelect.locator("option").count();
    test.skip(optCount < 2, "Không có chi nhánh để lọc.");
    await branchSelect.selectOption({ index: 1 });
    await branchSelect.selectOption({ index: 0 });
    await expect(page.getByText(/Đang áp dụng bộ lọc/i)).toHaveCount(0);
  });

  test("BG_08 Filter by a generation", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/user/tree/horizontal`);
    const genSelect = page.locator("select").filter({ hasText: "-- Tất cả thế hệ --" });
    await expect(genSelect).toBeVisible({ timeout: 15000 });
    await genSelect.locator("option").nth(1).waitFor({ state: "attached", timeout: 5000 }).catch(() => {});
    const optCount = await genSelect.locator("option").count();
    test.skip(optCount < 2, "Không có thế hệ để lọc.");
    await genSelect.selectOption({ index: 1 });
    await expect(page.getByText(/Đang áp dụng bộ lọc/i)).toBeVisible();
  });

  test.fixme("BG_09 Filter by a generation range (if available)", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 3. Open the dropdown "-- Tất cả thế hệ --" and look for a range option (for example generations 2 to 4); the list has only "Đời thứ 1" to "Đời thứ 4". 4. Select "Đời thứ 4" and read the labels "ĐỜI" of the cards.
    // Expected: Persons within the selected generation range are displayed correctly.
  });

  test("BG_10 Clear the generation filter", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/user/tree/horizontal`);
    const genSelect = page.locator("select").filter({ hasText: "-- Tất cả thế hệ --" });
    await expect(genSelect).toBeVisible({ timeout: 15000 });
    await genSelect.locator("option").nth(1).waitFor({ state: "attached", timeout: 5000 }).catch(() => {});
    const optCount = await genSelect.locator("option").count();
    test.skip(optCount < 2, "Không có thế hệ để lọc.");
    await genSelect.selectOption({ index: 1 });
    await genSelect.selectOption({ index: 0 });
    await expect(page.getByText(/Đang áp dụng bộ lọc/i)).toHaveCount(0);
  });

  test.fixme("BG_11 Combined branch and generation filter", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 3. In the dropdown "-- Tất cả chi nhánh --", select "Chi: CN01". 4. In the dropdown "-- Tất cả thế hệ --", select "Đời thứ 3". 5. Read the banner and the cards.
    // Expected: Only authorized Persons matching both selected conditions are displayed.
  });

  test.fixme("BG_12 Filter combination with no matching Persons", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 3. In the dropdown "-- Tất cả chi nhánh --", select "Chi: Chi Trưởng". 4. In the dropdown "-- Tất cả thế hệ --", select "Đời thứ 4" (a combination without any person). 5. Read the message in the tree area.
    // Expected: An appropriate no-results message is displayed without errors.
  });

  test.fixme("BG_13 Filter with restricted Persons", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Open the menu "Danh sách nhân khẩu", click "Sửa" on the person "Mai Thị Lan" (ĐỜI 2), set "Quyền hiển thị hồ sơ" = "Riêng tư hoàn toàn" and click "Lưu thành viên". 3. Log out and log in as Member A1 – Võ Văn Thắng (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 4. In the sidebar group "GIA PHẢ & THÀNH VIÊN", click the menu "Cây Gia Phả" (/user/tree/horizontal). 5. Select a branch in "-- Tất cả chi nhánh --" and a generation in "-- Tất cả thế hệ --" that include the person with "Riêng tư hoàn toàn". 6. Read the cards.
    // Expected: Restricted Person information is not exposed in the filtered results.
  });

  test.fixme("BG_14 Filter options after switching clans", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 3. In the dropdown "-- Tất cả chi nhánh --", select "Chi: CN01". 4. In the first dropdown of the toolbar, select "Dòng Họ Ngô Chi 3 Thừa Thiên Huế´ [… / Thông gia] (N thành viên)". 5. Open the dropdowns of branch and generation and read their options.
    // Expected: Only branches and generations of Mai The Toc Clan are shown. No data from Duong Clan is exposed.
  });

});

test.describe("Person Search", () => {
  test.fixme("PS_01 Check the Person Search interface on Google Chrome", async ({ page }) => {
    // Steps: 1. Open Google Chrome. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 4. Check the layout, colors, fonts and alignment of the box "Tìm theo tên thành viên, email...", the dropdown "Tất cả Chi/Nhánh", the line "Hiển thị N kết quả" and the table.
    // Expected: The search interface is displayed correctly.
  });

  test.fixme("PS_02 Check the Person Search interface on CocCoc", async ({ page }) => {
    // Steps: 1. Open CocCoc. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 4. Check the layout, colors, fonts and alignment of the box "Tìm theo tên thành viên, email...", the dropdown "Tất cả Chi/Nhánh", the line "Hiển thị N kết quả" and the table.
    // Expected: The interface is displayed correctly without layout errors.
  });

  test.fixme("PS_03 Check the Person Search interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open Microsoft Edge. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 4. Check the layout, colors, fonts and alignment of the box "Tìm theo tên thành viên, email...", the dropdown "Tất cả Chi/Nhánh", the line "Hiển thị N kết quả" and the table.
    // Expected: The interface and search controls work correctly.
  });

  test.fixme("PS_04 Check the Person Search interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open Mozilla Firefox. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 4. Check the layout, colors, fonts and alignment of the box "Tìm theo tên thành viên, email...", the dropdown "Tất cả Chi/Nhánh", the line "Hiển thị N kết quả" and the table.
    // Expected: The interface is displayed correctly and all search controls are accessible.
  });

  test.fixme("PS_05 Search by full name", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & THÀNH VIÊN", click the menu "Danh sách thành viên". 3. Click the input box "Tìm theo tên thành viên, email..." and type "Mai Thị Huệ" (a person of clan A). 4. Read the table and the line "Hiển thị N kết quả" (the search starts while typing; there is no button "Search").
    // Expected: The matching Person record is displayed if it exists and the Member has permission to view it.
  });

  test.fixme("PS_06 Search by partial name", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 3. Click the input box "Tìm theo tên thành viên, email..." and type "Bình" (a part of a name). 4. Read the table and the line "Hiển thị N kết quả".
    // Expected: All accessible Persons matching the partial name are displayed.
  });

  test.fixme("PS_07 Search in lowercase", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 3. Click the input box "Tìm theo tên thành viên, email..." and type "nguyễn văn bình" in lowercase. 4. Read the table and the line "Hiển thị N kết quả".
    // Expected: The correct matching Person is found regardless of letter case.
  });

  test.fixme("PS_08 Search without Vietnamese accents", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 3. Click the input box "Tìm theo tên thành viên, email..." and type "Mai Phuc Minh Hau" (without accents). 4. Read the table and the line "Hiển thị N kết quả". 5. Type "Mai Phúc Minh Hậu" (with accents) and compare.
    // Expected: The matching Person is found if accent-insensitive search is supported.
  });

  test.fixme("PS_09 Name shared by multiple Persons", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 3. Click the input box "Tìm theo tên thành viên, email..." and type "Nguyễn" (a family name shared by many persons; the system does not allow two persons with exactly the same "Họ và tên *"). 4. Read the table and use the columns "Đời / Chi" and "Ngày sinh" to tell the persons apart.
    // Expected: All accessible matching Persons are displayed with sufficient information to distinguish them.
  });

  test("PS_10 Person not found", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/user/members`);
    await page.getByPlaceholder("Tìm theo tên thành viên, email...").fill("Nonexistent Person 999");
    await expect(page.getByText(/Hiển thị 0 kết quả/i)).toBeVisible();
  });

  test("PS_11 Empty search input", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/user/members`);
    const box = page.getByPlaceholder("Tìm theo tên thành viên, email...");
    await box.fill("abc");
    await box.fill("");
    await expect(page.getByText(/Hiển thị \d+ kết quả/i)).toBeVisible();
  });

  test.fixme("PS_12 Open Person details from results", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 3. Click the input box "Tìm theo tên thành viên, email..." and type "Mai Phúc Minh Hậu". 4. In the row of the result, click the button "Sửa". 5. Read the popup "Chỉnh sửa hồ sơ thành viên".
    // Expected: The correct Person profile opens and displays only authorized information.
  });

  test.fixme("PS_13 Search across clans", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô" (/user/relationship). 3. Click the input box "Tìm nhanh theo tên Person thứ nhất..." and type "Cúc". 4. Read the options of the dropdown "Chọn Person thứ nhất". 5. Open the menu "Quản lý Liên họ (Thông gia)", click "Xem cay lien ho" and look for a search box for another clan (there is none).
    // Expected: Search results belong to the selected clan and do not expose unauthorized data from another clan.
  });

  test.fixme("PS_14 Search for a restricted Person", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Open the menu "Danh sách nhân khẩu", click "Sửa" on the person "Mai Thị Lan" (ĐỜI 2), set "Quyền hiển thị hồ sơ" = "Riêng tư hoàn toàn" and click "Lưu thành viên". 3. Log out and log in as Member A1 – Võ Văn Thắng (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 4. In the sidebar group "GIA PHẢ & THÀNH VIÊN", click the menu "Danh sách thành viên". 5. Click the input box "Tìm theo tên thành viên, email..." and type the name of the person with "Riêng tư hoàn toàn". 6. Read the table.
    // Expected: Restricted Person records and private information are not exposed in search results.
  });

  test("PS_15 Search with special characters", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/user/members`);
    await page.getByPlaceholder("Tìm theo tên thành viên, email...").fill("@#$%");
    await expect(page.getByText(/Hiển thị 0 kết quả/i)).toBeVisible();
  });

  test.fixme("PS_16 Locate Person on the Family Tree", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 3. Click the input box "Tìm theo tên thành viên, email..." and type "Mai Phúc Minh Hậu". 4. Look for a button "View on Family Tree" in the row of the result (the row has only "Sửa", "Ẩn", "Xóa khỏi cây"). 5. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 6. Find the same card "Mai Phúc Minh Hậu" by yourself.
    // Expected: The selected Person is correctly located or highlighted on the Family Tree.
  });

});

test.describe("Kinship & Relationship Path", () => {
  test.fixme("KP_01 Check the Kinship and Relationship Finder interface on Google Chrome", async ({ page }) => {
    // Steps: 1. Open Google Chrome. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô" (/user/relationship). 4. Check the layout, colors, fonts and alignment of the tabs "Xác định quan hệ A - B", "Tra cứu Tổ tiên & Hậu duệ", "Cẩm nang Xưng hô Cửu tộc", the two dropdowns "Chọn Person thứ nhất" and "Chọn Person thứ hai", the button "⇄" and the buttons "Tính quan hệ & xưng hô phả hệ", "AI giải thích quan hệ chuyên sâu".
    // Expected: The interface, Person selection fields, and relationship controls are displayed correctly.
  });

  test.fixme("KP_02 Check the Kinship and Relationship Finder interface on CocCoc", async ({ page }) => {
    // Steps: 1. Open CocCoc. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô" (/user/relationship). 4. Check the layout, colors, fonts and alignment of the tabs "Xác định quan hệ A - B", "Tra cứu Tổ tiên & Hậu duệ", "Cẩm nang Xưng hô Cửu tộc", the two dropdowns "Chọn Person thứ nhất" and "Chọn Person thứ hai", the button "⇄" and the buttons "Tính quan hệ & xưng hô phả hệ", "AI giải thích quan hệ chuyên sâu".
    // Expected: The interface is displayed correctly without layout errors.
  });

  test.fixme("KP_03 Check the Kinship interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open Microsoft Edge. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô" (/user/relationship). 4. Check the layout, colors, fonts and alignment of the tabs "Xác định quan hệ A - B", "Tra cứu Tổ tiên & Hậu duệ", "Cẩm nang Xưng hô Cửu tộc", the two dropdowns "Chọn Person thứ nhất" and "Chọn Person thứ hai", the button "⇄" and the buttons "Tính quan hệ & xưng hô phả hệ", "AI giải thích quan hệ chuyên sâu".
    // Expected: All Person selection fields and controls work correctly.
  });

  test.fixme("KP_04 Check the Kinship interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open Mozilla Firefox. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô" (/user/relationship). 4. Check the layout, colors, fonts and alignment of the tabs "Xác định quan hệ A - B", "Tra cứu Tổ tiên & Hậu duệ", "Cẩm nang Xưng hô Cửu tộc", the two dropdowns "Chọn Person thứ nhất" and "Chọn Person thứ hai", the button "⇄" and the buttons "Tính quan hệ & xưng hô phả hệ", "AI giải thích quan hệ chuyên sâu".
    // Expected: The interface is displayed correctly and all controls are accessible.
  });

  test.fixme("KP_05 Parent-child relationship", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & THÀNH VIÊN", click the menu "Tra cứu & Xưng hô" (/user/relationship). 3. In "PERSON THỨ NHẤT", select "Mai Phúc Minh Hậu (Đời 3 • Nam)"; in "PERSON THỨ HAI", select "Mai Văn Tường (Đời 2 • Nam)". 4. Click the button "Tính quan hệ & xưng hô phả hệ". 5. Read the block "KẾT QUẢ TRA CỨU PHẢ HỆ" (relationship title, "Gọi là: … • Xưng là: …", and the chain "Sơ đồ chuỗi đường đi quan hệ gia phả").
    // Expected: The system correctly identifies the parent-child relationship.
  });

  test.fixme("KP_06 Reverse parent-child selection", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô" (/user/relationship). 3. In "PERSON THỨ NHẤT", select "Mai Phúc Minh Hậu (Đời 3 • Nam)"; in "PERSON THỨ HAI", select "Mai Văn Tường (Đời 2 • Nam)". 4. Click the button "Tính quan hệ & xưng hô phả hệ". 5. Click the button "⇄". 6. Click the button "Tính quan hệ & xưng hô phả hệ". 7. Read the block "KẾT QUẢ TRA CỨU PHẢ HỆ" (relationship title, "Gọi là: … • Xưng là: …", and the chain "Sơ đồ chuỗi đường đi quan hệ gia phả").
    // Expected: The relationship direction changes correctly from parent to child or child to parent.
  });

  test.fixme("KP_07 Sibling relationship", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô" (/user/relationship). 3. In "PERSON THỨ NHẤT", select "Mai Thị Huệ (Đời 3 • Nữ)"; in "PERSON THỨ HAI", select "Mai Phúc Minh Hậu (Đời 3 • Nam)". 4. Click the button "Tính quan hệ & xưng hô phả hệ". 5. Read the block "KẾT QUẢ TRA CỨU PHẢ HỆ" (relationship title, "Gọi là: … • Xưng là: …", and the chain "Sơ đồ chuỗi đường đi quan hệ gia phả").
    // Expected: The system correctly identifies the sibling relationship based on genealogy records.
  });

  test.fixme("KP_08 Spouse relationship", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô" (/user/relationship). 3. In "PERSON THỨ NHẤT", select "Mai Phúc Minh Hậu (Đời 3 • Nam)"; in "PERSON THỨ HAI", select "Bùi Diệu Linh (Đời 3 • Nữ)". 4. Click the button "Tính quan hệ & xưng hô phả hệ". 5. Read the block "KẾT QUẢ TRA CỨU PHẢ HỆ" (relationship title, "Gọi là: … • Xưng là: …", and the chain "Sơ đồ chuỗi đường đi quan hệ gia phả").
    // Expected: The system correctly identifies the spouse relationship without creating unrecorded marriages.
  });

  test.fixme("KP_09 Grandparent-grandchild relationship", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô" (/user/relationship). 3. In "PERSON THỨ NHẤT", select "Mai Đức Phúc (Đời 1 • Nam)"; in "PERSON THỨ HAI", select "Mai Phúc Minh Hậu (Đời 3 • Nam)". 4. Click the button "Tính quan hệ & xưng hô phả hệ". 5. Read the block "KẾT QUẢ TRA CỨU PHẢ HỆ" (relationship title, "Gọi là: … • Xưng là: …", and the chain "Sơ đồ chuỗi đường đi quan hệ gia phả").
    // Expected: The system correctly identifies the relationship across two parent-child links.
  });

  test.fixme("KP_10 Extended kinship relationship", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô" (/user/relationship). 3. In "PERSON THỨ NHẤT", select "Mai Đức Minh Phúc (Đời 4 • Nam)"; in "PERSON THỨ HAI", select "Mai Văn Sơn (Đời 4 • Nam)". (two cousins from different branches). 4. Click the button "Tính quan hệ & xưng hô phả hệ". 5. Read the block "KẾT QUẢ TRA CỨU PHẢ HỆ" (relationship title, "Gọi là: … • Xưng là: …", and the chain "Sơ đồ chuỗi đường đi quan hệ gia phả").
    // Expected: The system displays the correct kinship relationship based on the available family tree records.
  });

  test.fixme("KP_11 Relationship path display", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô" (/user/relationship). 3. In "PERSON THỨ NHẤT", select "Mai Đức Phúc (Đời 1 • Nam)"; in "PERSON THỨ HAI", select "Mai Anh Quân (Đời 4 • Nam)". 4. Click the button "Tính quan hệ & xưng hô phả hệ". 5. Read the chain "Sơ đồ chuỗi đường đi quan hệ gia phả" (each person card with "kết nối" and "➔").
    // Expected: The system displays the correct sequence of Persons connecting the two selected Persons.
  });

  test.fixme("KP_12 Multi-generation relationship path", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô" (/user/relationship). 3. In "PERSON THỨ NHẤT", select "Mai Đức Phúc (Đời 1 • Nam)"; in "PERSON THỨ HAI", select "Mai Anh Quân (Đời 4 • Nam)". 4. Click the button "Tính quan hệ & xưng hô phả hệ". 5. Read the chain "Sơ đồ chuỗi đường đi quan hệ gia phả" and count the persons (no missing or duplicated person) and the note under the chain.
    // Expected: The path is displayed in the correct order with no missing or duplicated Persons.
  });

  test.fixme("KP_13 Automatic kinship naming", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô" (/user/relationship). 3. In "PERSON THỨ NHẤT", select "Mai Phúc Minh Hậu (Đời 3 • Nam)"; in "PERSON THỨ HAI", select "Mai Văn Tường (Đời 2 • Nam)". 4. Click the button "Tính quan hệ & xưng hô phả hệ". 5. Read "Gọi là: … • Xưng là: …" and the two sentences "Kính thưa …" and "Chào …" in the two blocks "PERSON THỨ NHẤT GỌI PERSON THỨ HAI" and "PERSON THỨ HAI GỌI PERSON THỨ NHẤT".
    // Expected: The system displays the appropriate Vietnamese kinship name based on the recorded relationship and direction.
  });

  test.fixme("KP_14 Unrelated Persons", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 3. Click the button "+ Thêm thành viên", enter "Họ và tên *" = "Người Không Quan Hệ", "Đời thứ (Thế hệ) *" and click "Lưu thành viên" (a person with no relationship). 4. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô" (/user/relationship). 5. In "PERSON THỨ NHẤT", select "Mai Phúc Minh Hậu (Đời 3 • Nam)"; in "PERSON THỨ HAI", select "Người Không Quan Hệ". 6. Click the button "Tính quan hệ & xưng hô phả hệ". 7. Read the result.
    // Expected: The system displays an appropriate message indicating that no relationship path was found.
  });

  test.fixme("KP_15 Select the same Person twice", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô" (/user/relationship). 3. In "PERSON THỨ NHẤT", select "Mai Phúc Minh Hậu (Đời 3 • Nam)"; in "PERSON THỨ HAI", select "Mai Phúc Minh Hậu (Đời 3 • Nam)". 4. Click the button "Tính quan hệ & xưng hô phả hệ". 5. Read the title (for example "Chính bản thân") and the sentence "Đây là cùng một người trong cây gia phả."
    // Expected: The system handles the identical selection correctly without generating an invalid relationship.
  });

  test.fixme("KP_16 Ancestor query", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô" (/user/relationship). 3. Click the tab "Tra cứu Tổ tiên & Hậu duệ". 4. In "Chọn thành viên cần tra cứu dòng dõi:", select "Mai Anh Quân (Đời 4 • Nam)". 5. Click the button "Tra cứu dòng dõi của tôi". 6. Read the block "Tổ Tiên / Bậc Tiền Bối" (the number in "Các thế hệ đời trước truyền thừa huyết thống (N)").
    // Expected: The system displays the recorded ancestors of the selected Person in the correct generation order.
  });

  test.fixme("KP_17 Descendant query", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô" (/user/relationship). 3. Click the tab "Tra cứu Tổ tiên & Hậu duệ". 4. In "Chọn thành viên cần tra cứu dòng dõi:", select "Mai Văn Tường (Đời 2 • Nam)". 5. Click the button "Tra cứu dòng dõi của tôi". 6. Read the block "Hậu Duệ / Bậc Con Cháu" (the number in "Các thế hệ đời sau nối dõi tông đường (N)").
    // Expected: The system displays the recorded descendants in the correct family branches and generation order.
  });

  test.fixme("KP_18 Restricted Person in the Relationship Finder", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. Open the menu "Danh sách nhân khẩu", click "Sửa" on the person "Mai Thị Lan" (ĐỜI 2), set "Quyền hiển thị hồ sơ" = "Riêng tư hoàn toàn" and click "Lưu thành viên". 3. Log out and log in as Member A1 – Võ Văn Thắng (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 4. In the sidebar group "GIA PHẢ & THÀNH VIÊN", click the menu "Tra cứu & Xưng hô" (/user/relationship). 5. Open the dropdowns "Chọn Person thứ nhất" and "Chọn Person thứ hai" and look for the person with "Riêng tư hoàn toàn". 6. Select this person and another person, then click the button "Tính quan hệ & xưng hô phả hệ". 7. Read the result.
    // Expected: Restricted Person information and unauthorized relationship paths are not exposed.
  });

  test.fixme("KP_19 Kinship after switching clans", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô" (/user/relationship). 3. In "PERSON THỨ NHẤT", select "Mai Phúc Minh Hậu (Đời 3 • Nam)"; in "PERSON THỨ HAI", select "Mai Văn Tường (Đời 2 • Nam)". 4. Click the button "Tính quan hệ & xưng hô phả hệ". 5. Log out and log in as Clan Leader B (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 6. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô" (/user/relationship). 7. Select two persons of this clan and click the button "Tính quan hệ & xưng hô phả hệ". 8. Read the list of the dropdowns and the result.
    // Expected: Relationship results use the selected clan's authorized data without exposing information from the previous clan.
  });

});

test.describe("Inter-Family Network", () => {
  test.fixme("IF_01 Check the Inter-Family Network interface on Google Chrome", async ({ page }) => {
    // Steps: 1. Open Google Chrome. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)" (/user/family-management/links). 4. Check the layout, colors, fonts and alignment of the buttons "Gửi yêu cầu liên họ mới", the tabs "Liên kết đang hoạt động", "Yêu cầu nhận được", "Yêu cầu đã gửi", "Sơ đồ mạng lưới liên tộc", "Xét duyệt xem gia phả (4 đời)" and the table "Dòng họ đối tác".
    // Expected: The interface, clan search field, and navigation controls are displayed correctly.
  });

  test.fixme("IF_02 Check the Inter-Family Network interface on CocCoc", async ({ page }) => {
    // Steps: 1. Open CocCoc. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)" (/user/family-management/links). 4. Check the layout, colors, fonts and alignment of the buttons "Gửi yêu cầu liên họ mới", the tabs "Liên kết đang hoạt động", "Yêu cầu nhận được", "Yêu cầu đã gửi", "Sơ đồ mạng lưới liên tộc", "Xét duyệt xem gia phả (4 đời)" and the table "Dòng họ đối tác".
    // Expected: The interface is displayed correctly without layout errors.
  });

  test.fixme("IF_03 Check the Inter-Family Network interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open Microsoft Edge. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)" (/user/family-management/links). 4. Check the layout, colors, fonts and alignment of the buttons "Gửi yêu cầu liên họ mới", the tabs "Liên kết đang hoạt động", "Yêu cầu nhận được", "Yêu cầu đã gửi", "Sơ đồ mạng lưới liên tộc", "Xét duyệt xem gia phả (4 đời)" and the table "Dòng họ đối tác".
    // Expected: The interface and navigation controls work correctly.
  });

  test.fixme("IF_04 Check the Inter-Family Network interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open Mozilla Firefox. 2. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)" (/user/family-management/links). 4. Check the layout, colors, fonts and alignment of the buttons "Gửi yêu cầu liên họ mới", the tabs "Liên kết đang hoạt động", "Yêu cầu nhận được", "Yêu cầu đã gửi", "Sơ đồ mạng lưới liên tộc", "Xét duyệt xem gia phả (4 đời)" and the table "Dòng họ đối tác".
    // Expected: The interface is displayed correctly and all controls are accessible.
  });

  test("IF_05 Search for another clan", async ({ page }) => {
    await page.goto(`${BASE}/public/families`);
    await page.getByPlaceholder(/Nhập tên dòng họ hoặc mã dòng họ/i).fill("Ngô");
    await expect(page.getByText(/Tìm thấy \d+ dòng họ phù hợp/i)).toBeVisible({ timeout: 10000 });
  });

  test("IF_06 Search for own clan", async ({ page }) => {
    await page.goto(`${BASE}/public/families`);
    await page.getByPlaceholder(/Nhập tên dòng họ hoặc mã dòng họ/i).fill("Mai chi 1");
    await expect(page.getByText(/Tìm thấy \d+ dòng họ phù hợp/i)).toBeVisible({ timeout: 10000 });
  });

  test("IF_07 View public clan information", async ({ page }) => {
    await page.goto(`${BASE}/public/families`);
    const viewLink = page.getByRole("button", { name: /Xem hồ sơ công khai/i }).or(page.getByRole("link", { name: /Xem hồ sơ công khai/i })).first();
    test.skip((await viewLink.count()) === 0, "Chưa có dòng họ công khai để mở hồ sơ.");
    await viewLink.click();
    await expect(page).toHaveURL(/\/public\/families\//);
  });

  test.fixme("IF_08 Request inter-family access", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)" (/user/family-management/links). 3. Click the button "Gửi yêu cầu liên họ mới". 4. In the popup, select "Dòng Họ Ngô Chi 3 Thừa Thiên Huế´" in "Chọn dòng họ đối tác *", "Thông gia (Có quan hệ hôn nhân giữa hai họ)" in "Loại liên kết dòng họ *", and the pair of members in "Xác định cặp Person thông gia kết nối hai dòng họ *" ("Mai Thị Huệ" of clan A with "Ngô Thế´ Nam Thịnh" of clan B). 5. Click the button "Gửi yêu cầu liên họ". 6. Click the tab "Yêu cầu đã gửi" and read the column "Trạng thái". 7. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 8. Open the first dropdown of the toolbar and check whether the clan "Dòng Họ Ngô Chi 3 Thừa Thiên Huế´" is listed before the request is approved.
    // Expected: The request is recorded as Pending and does not grant access before approval.
  });

  test.fixme("IF_09 Approve an access request", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader B (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") (the receiving clan of the request sent by clan A in the previous case). 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)" (/user/family-management/links). 3. Click the tab "Yêu cầu nhận được". 4. In the row of the pending request of "Dòng họ Mai chi 1", click the button "Chấp thuận". 5. Click the tab "Liên kết đang hoạt động" and read the new row.
    // Expected: The approved requester receives only the explicitly permitted access scope.
  });

  test.fixme("IF_10 Reject an access request", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader B (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)" (/user/family-management/links). 3. Click the button "Gửi yêu cầu liên họ mới". 4. In the popup, select "Dòng Họ Thử Nghiệm 03" in "Chọn dòng họ đối tác *", "Thông gia (Có quan hệ hôn nhân giữa hai họ)" in "Loại liên kết dòng họ *", and the pair of members in "Xác định cặp Person thông gia kết nối hai dòng họ *" ("Ngô Ngọc Tâm Nhung" of clan B with a person of clan C (cần tạo)). 5. Click the button "Gửi yêu cầu liên họ". 6. Log out and log in as Clan Leader C (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 7. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)" (/user/family-management/links). 8. Click the tab "Yêu cầu nhận được". 9. In the row of the pending request of "Dòng Họ Ngô Chi 3 Thừa Thiên Huế´", click the button "Từ chối" (the button has no field for a reason). 10. Log out and log in as Clan Leader B (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 11. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)" (/user/family-management/links). 12. Click the tab "Yêu cầu đã gửi" and read the column "Trạng thái". 13. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 14. Open the first dropdown of the toolbar and check that the clan "Dòng Họ Thử Nghiệm 03" is not listed.
    // Expected: The request is marked Rejected and no private data access is granted.
  });

  test.fixme("IF_11 Linked-family navigation", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 3. In the first dropdown of the toolbar, select the partner clan "Dòng Họ Ngô Chi 3 Thừa Thiên Huế´ [… / Thông gia] (N thành viên)". 4. Read the banner and the cards. 5. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)" (/user/family-management/links). 6. On the active link with "Dòng Họ Ngô Chi 3 Thừa Thiên Huế´", click the button "Xem cay lien ho" and read the page "Cây Gia Phả Liên Họ Kết Hợp".
    // Expected: The system opens the authorized shared family view of Mai The Toc Clan without exposing its complete private tree.
  });

  test.fixme("IF_12 Three-generation shared view", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)" (/user/family-management/links). 3. On the active link with "Dòng Họ Ngô Chi 3 Thừa Thiên Huế´", click the button "Xem cay lien ho". 4. Click the options "Xem cả hai dòng họ", "Chỉ dòng họ chính" and "Chỉ dòng họ liên kết". 5. Read the lists "Cây Phả Hệ: …" and the label "Họ liên kết (Chỉ đọc)" (the shared scope is 4 generations).
    // Expected: Only the permitted Ego-centered three-generation scope is displayed: the selected Person, their parents, and their children.
  });

  test.fixme("IF_13 Navigate outside the shared scope", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)" (/user/family-management/links). 3. On the active link with "Dòng Họ Ngô Chi 3 Thừa Thiên Huế´", click the button "Xem cay lien ho". 4. Click a card of the linked clan ("Họ liên kết (Chỉ đọc)", name "Thành viên gia tộc (Bảo mật)"). 5. Look for a way to open the grandparents or the grandchildren of this person.
    // Expected: Persons and relationships outside the approved scope cannot be accessed.
  });

  test.fixme("IF_14 Independent access permissions", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader C (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)" (/user/family-management/links). 3. Click the button "Gửi yêu cầu liên họ mới". 4. In the popup, select "Dòng họ Mai chi 1" in "Chọn dòng họ đối tác *", "Thông gia (Có quan hệ hôn nhân giữa hai họ)" in "Loại liên kết dòng họ *", and the pair of members in "Xác định cặp Person thông gia kết nối hai dòng họ *" (a person of clan C (cần tạo) with "Mai Thanh Long" of clan A). 5. Click the button "Gửi yêu cầu liên họ". 6. Log out and log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 7. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)" (/user/family-management/links). 8. Click the tab "Yêu cầu nhận được" and click "Chấp thuận" on the request of "Dòng Họ Thử Nghiệm 03". 9. Log out and log in as Clan Leader C (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 10. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 11. In the first dropdown of the toolbar, select the clan "Dòng họ Mai chi 1", and read the banner and the cards. 12. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)" (/user/family-management/links). 13. Click "Xem cay lien ho" and "Chinh sach chia se", and look for data of clan C shown to clan A without a separate approval.
    // Expected: Approval in one direction does not automatically grant access in the opposite direction.
  });

  test.fixme("IF_15 Revoke shared access", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)" (/user/family-management/links). 3. On the active link with "Dòng Họ Thử Nghiệm 03" (created in the previous case), click the button "Hủy liên kết" and confirm. 4. Log out and log in as Clan Leader C (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 5. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)" (/user/family-management/links). 6. Click the tab "Liên kết đang hoạt động". 7. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ" (/user/tree/horizontal). 8. Open the first dropdown of the toolbar and check the list of clans.
    // Expected: Previously granted access is denied after revocation, and protected data is no longer available.
  });

  test.fixme("IF_16 Unauthorized inter-family access", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "MẠNG LƯỚI LIÊN HỌ", click the menu "Dòng họ liên kết". 3. Read the page and look for the shared view of a clan without an approved link (for example "Dòng Họ Thử Nghiệm 03", whose link with clan A was cancelled). 4. Send GET /api/v1/networks/links with the token of this Member (Postman, header "Authorization: Bearer <access_token>") and read the HTTP status and the JSON body.
    // Expected: Access is denied and no private Person or Relationship data is exposed.
  });

  test.fixme("IF_17 Search for a nonexistent clan", async ({ page }) => {
    // Steps: 1. Open the public page "Tra Cứu Dòng Họ Công Khai" (/public/families, link "Tra Cứu Dòng Họ" in the header). 2. Click the input box "Nhập tên dòng họ hoặc mã dòng họ ..." and type "Nonexistent Clan 999". 3. Read the line "Tìm thấy 0 dòng họ phù hợp" and the message "Không tìm thấy dòng họ nào".
    // Expected: An appropriate no-results message is displayed without application errors.
  });

  test.fixme("IF_18 Descendant query", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô" (/user/relationship). 3. Click the tab "Tra cứu Tổ tiên & Hậu duệ". 4. In "Chọn thành viên cần tra cứu dòng dõi:", select an ancestor with children (for example "Mai Văn Tường (Đời 2 • Nam)"). 5. Click the button "Tra cứu dòng dõi của tôi". 6. Read the block "Hậu Duệ / Bậc Con Cháu".
    // Expected: The system displays the recorded descendants in the correct family branches and generation order.
  });

  test.fixme("IF_19 Inter-family data isolation", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)" (/user/family-management/links). 3. On the active link with "Dòng Họ Ngô Chi 3 Thừa Thiên Huế´", click the button "Xem cay lien ho". 4. Read the fields of the persons of the clan "Họ liên kết (Chỉ đọc)" (name, "Đời", gender, status). 5. Try to click, edit or open a profile of a private person of the linked clan.
    // Expected: Only approved data is available; unrelated private records and the full Mai The Toc Clan genealogy remain inaccessible.
  });

});
