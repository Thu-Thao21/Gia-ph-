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

test.describe("3D Worship Hall", () => {
  test.fixme("WH_01 Check interface on CocCoc", async ({ page }) => {
    // Steps: 1. Open the web in CocCoc. 2. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>), then in the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số" (page "Phòng Thờ Số · Dòng họ Mai chi 1"). 3. Check the title, the 3D scene, the buttons "Tiến vào", "Lùi ra", "Về cửa", "Thắp hương" and "Viết lời viếng", and the section "Lời Viếng" against the design.
    // Expected: Show correct design
  });

  test.fixme("WH_02 Check interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open the web in Microsoft Edge. 2. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>), then in the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số" (page "Phòng Thờ Số · Dòng họ Mai chi 1"). 3. Check the title, the 3D scene, the buttons "Tiến vào", "Lùi ra", "Về cửa", "Thắp hương" and "Viết lời viếng", and the section "Lời Viếng" against the design.
    // Expected: Show correct design
  });

  test.fixme("WH_03 Check interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open the web in Mozilla Firefox. 2. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>), then in the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số" (page "Phòng Thờ Số · Dòng họ Mai chi 1"). 3. Check the title, the 3D scene, the buttons "Tiến vào", "Lùi ra", "Về cửa", "Thắp hương" and "Viết lời viếng", and the section "Lời Viếng" against the design.
    // Expected: Show correct design
  });

  test.fixme("WH_04 Check interface on chrome", async ({ page }) => {
    // Steps: 1. Open the web in Google Chrome. 2. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>), then in the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số" (page "Phòng Thờ Số · Dòng họ Mai chi 1"). 3. Check the title, the 3D scene, the buttons "Tiến vào", "Lùi ra", "Về cửa", "Thắp hương" and "Viết lời viếng", and the section "Lời Viếng" against the design.
    // Expected: Show correct design
  });

  test.fixme("WH_05 Menu \"Digital Worship Space\"", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. Open the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM". 3. Click the item "Phòng thờ số" (Clan Leader: group "TÂM LINH & ĐỜI SỐNG", item "Nhà thờ tổ số (3D)"). 4. Check the result shown by the system.
    // Expected: Open the 3D worship hall page
  });

  test.fixme("WH_06 Load the 3D scene", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số". 3. Wait until the text "Đang thắp đèn…" disappears. 4. Look at the 3D scene and open DevTools (F12) → Console to check there is no error. 5. Check the result shown by the system.
    // Expected: Render the worship hall in first-person view, no error
  });

  test.fixme("WH_07 Look around with mouse", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số". 3. Press and hold the left mouse button on the 3D scene (the cursor becomes a hand) and drag left, right, up and down. 4. Check the result shown by the system.
    // Expected: Camera rotates following the mouse
  });

  test.fixme("WH_08 Move around with keyboard", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số". 3. Click the 3D scene once to focus it. 4. Press the keys W / S (or the arrows up / down) to move, A / D (or the arrows left / right) to turn, Home to go back to the door; also scroll the mouse wheel. 5. Click the buttons "Tiến vào", "Lùi ra" and "Về cửa" under the scene. 6. Check the result shown by the system.
    // Expected: Camera moves inside the hall
  });

  test.fixme("WH_09 Altar name", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số". 3. Read the page title "Phòng Thờ Số · Dòng họ Mai chi 1" and the name written on the altar in the 3D scene. 4. Check the result shown by the system.
    // Expected: Display "Clan ..." with the registered clan name
  });

  test.fixme("WH_10 Altar tiers", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số" of clan A (the hall has ancestral tablets). 3. Look at the altar tiers in the 3D scene; if a tier has many portraits, click the arrows "…: trang trước" / "…: trang sau" under the scene. 4. Check the result shown by the system.
    // Expected: Ancestral tablets are arranged on the altar tiers
  });

  test.fixme("WH_11 Altar decorations", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số". 3. Move closer to the altar with "Tiến vào" and look at the altar table. 4. Check the result shown by the system.
    // Expected: Incense burner, fruit tray and flower vase are displayed on the altar
  });

  test.fixme("WH_12 View mode", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số". 3. Look at the area above and below the 3D scene for a switch between display modes. 4. Check the result shown by the system.
    // Expected: Only the 3D hall is shown, no 2D altar mode
  });

  test.fixme("WH_13 Clan without ancestral tablets", async ({ page }) => {
    // Steps: 1. Approve a new Business registration (menu "Phê duyệt" of System Admin) so a new clan exists. 2. Log in with the new Clan Leader account (change the temporary password first). 3. In the sidebar group "TÂM LINH & ĐỜI SỐNG", click "Nhà thờ tổ số (3D)". 4. Look at the 3D scene and the notice under it. 5. Check the result shown by the system.
    // Expected: Show an empty altar, no error
  });

  test.fixme("WH_14 Run on a laptop", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số" on a laptop. 3. Press F12 → tab Performance (or the rendering FPS counter), drag and move in the scene for about 30 seconds. 4. Check the result shown by the system.
    // Expected: 3D scene runs smoothly
  });

});

test.describe("Light Incense", () => {
  test.fixme("LI_01 Check interface on CocCoc", async ({ page }) => {
    // Steps: 1. Open the web in CocCoc. 2. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>), then in the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số" (page "Phòng Thờ Số · Dòng họ Mai chi 1"). 3. Check the line "Hôm nay đã có N lượt thắp hương dâng lên bàn thờ", the button "Thắp hương" and the altar against the design.
    // Expected: Show correct design
  });

  test.fixme("LI_02 Check interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open the web in Microsoft Edge. 2. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>), then in the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số" (page "Phòng Thờ Số · Dòng họ Mai chi 1"). 3. Check the line "Hôm nay đã có N lượt thắp hương dâng lên bàn thờ", the button "Thắp hương" and the altar against the design.
    // Expected: Show correct design
  });

  test.fixme("LI_03 Check interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open the web in Mozilla Firefox. 2. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>), then in the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số" (page "Phòng Thờ Số · Dòng họ Mai chi 1"). 3. Check the line "Hôm nay đã có N lượt thắp hương dâng lên bàn thờ", the button "Thắp hương" and the altar against the design.
    // Expected: Show correct design
  });

  test.fixme("LI_04 Check interface on chrome", async ({ page }) => {
    // Steps: 1. Open the web in Google Chrome. 2. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>), then in the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số" (page "Phòng Thờ Số · Dòng họ Mai chi 1"). 3. Check the line "Hôm nay đã có N lượt thắp hương dâng lên bàn thờ", the button "Thắp hương" and the altar against the design.
    // Expected: Show correct design
  });

  test.fixme("LI_05 Button \"Light incense\"", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số". 3. Look under the 3D scene: the line "Hôm nay đã có N lượt thắp hương dâng lên bàn thờ" and the button "Thắp hương". 4. Check the result shown by the system.
    // Expected: Button is displayed in the worship hall
  });

  test.fixme("LI_06 Click \"Light incense\" as Member", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số". 3. Click the button "Thắp hương". 4. Read the button and the line "Hôm nay đã có N lượt thắp hương dâng lên bàn thờ" after the request. 5. Check the result shown by the system.
    // Expected: Incense is lit once for the whole altar, not for each tablet
  });

  test.fixme("LI_07 Incense effect", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số". 3. Click the button "Thắp hương". 4. Look at the incense burner on the altar in the 3D scene while "Đang thắp hương…" is shown and after it. 5. Check the result shown by the system.
    // Expected: Incense effect is displayed on the altar
  });

  test.fixme("LI_08 Reload the page after lighting incense", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số" and click "Thắp hương". 3. Press F5 to reload the page. 4. Look at the button and at the line "Chuỗi ngày thắp hương". 5. Check the result shown by the system.
    // Expected: Lighting record is kept
  });

  test.fixme("LI_09 Light incense without login", async ({ page }) => {
    // Steps: 1. Open a new private (incognito) window, do not log in. 2. Open the URL of the worship hall page directly. 3. With Postman, send POST /api/v1/families/{clan_id}/worship/incense without the Authorization header. 4. Check the result shown by the system.
    // Expected: Redirect to log in page
  });

  test.fixme("LI_10 Light incense as user of another clan", async ({ page }) => {
    // Steps: 1. Take the token of Member A1 – Võ Văn Thắng (<email>) with POST /api/v1/auth/login. 2. With Postman, send POST /api/v1/families/{clan_id_B}/worship/incense (the id of ANOTHER clan). 3. Log in as Clan Leader B (/login → "Đăng nhập", account <email>), open the hall of clan B ("Dòng Họ Ngô Chi 3 Thừa Thiên Huế´") and read the number of incense. 4. Check the result shown by the system.
    // Expected: Request is rejected, no incense is lit
  });

  test.fixme("LI_11 Server error while lighting incense", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số". 3. Stop the backend (or switch DevTools → Network to "Offline"). 4. Click the button "Thắp hương". 5. Check the result shown by the system.
    // Expected: Show error message, no incense is lit
  });

});

test.describe("Memorial Messages", () => {
  test.fixme("MM_01 Check interface on CocCoc", async ({ page }) => {
    // Steps: 1. Open the web in CocCoc. 2. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>), then in the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số" (page "Phòng Thờ Số · Dòng họ Mai chi 1"). 3. Click "Viết lời viếng" and check the popup, then check the section "Lời Viếng" under the scene against the design. 4. Check the result shown by the system.
    // Expected: Show correct design
  });

  test.fixme("MM_02 Check interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open the web in Microsoft Edge. 2. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>), then in the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số" (page "Phòng Thờ Số · Dòng họ Mai chi 1"). 3. Click "Viết lời viếng" and check the popup, then check the section "Lời Viếng" under the scene against the design. 4. Check the result shown by the system.
    // Expected: Show correct design
  });

  test.fixme("MM_03 Check interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open the web in Mozilla Firefox. 2. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>), then in the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số" (page "Phòng Thờ Số · Dòng họ Mai chi 1"). 3. Click "Viết lời viếng" and check the popup, then check the section "Lời Viếng" under the scene against the design. 4. Check the result shown by the system.
    // Expected: Show correct design
  });

  test.fixme("MM_04 Check interface on chrome", async ({ page }) => {
    // Steps: 1. Open the web in Google Chrome. 2. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>), then in the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số" (page "Phòng Thờ Số · Dòng họ Mai chi 1"). 3. Click "Viết lời viếng" and check the popup, then check the section "Lời Viếng" under the scene against the design. 4. Check the result shown by the system.
    // Expected: Show correct design
  });

  test.fixme("MM_05 Input box \"Message\"", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số". 3. Click the button "Viết lời viếng" (under the altar, or "+ Viết lời viếng" in the section "Lời Viếng"). 4. In the popup "Viết lời viếng", click the input box "Nội dung lời viếng *" (placeholder "Viết lời tri ân và những điều bạn muốn lưu lại…"). 5. Type a message. 6. Check the result shown by the system.
    // Expected: Enter message text
  });

  test.fixme("MM_06 Send an empty message", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số". 3. Click the button "Viết lời viếng" (under the altar, or "+ Viết lời viếng" in the section "Lời Viếng"). 4. Leave "Nội dung lời viếng *" empty (or type only spaces). 5. Look at the button "Gửi lời viếng" and try to click it. 6. Check the result shown by the system.
    // Expected: Show validation message, message is not sent
  });

  test.fixme("MM_07 Button \"Send\"", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số". 3. Click the button "Viết lời viếng" (under the altar, or "+ Viết lời viếng" in the section "Lời Viếng"). 4. Type a respectful message in "Nội dung lời viếng *". 5. Click the button "Gửi lời viếng". 6. Check the result shown by the system.
    // Expected: Message is saved and appears in the message list
  });

  test.fixme("MM_08 Message list", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số". 3. Send a message with "Viết lời viếng" → "Gửi lời viếng". 4. Look at the first card of the section "Lời Viếng". 5. Check the result shown by the system.
    // Expected: Display author name, content and time
  });

  test.fixme("MM_09 Message in Vietnamese with accents", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số". 3. Click the button "Viết lời viếng" (under the altar, or "+ Viết lời viếng" in the section "Lời Viếng"). 4. Type a message with Vietnamese accents, for example "Con cháu thành kính tưởng nhớ tiền nhân". 5. Click "Gửi lời viếng" and read the new card. 6. Check the result shown by the system.
    // Expected: Display text correctly
  });

  test.fixme("MM_10 Very long message", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số". 3. Click the button "Viết lời viếng" (under the altar, or "+ Viết lời viếng" in the section "Lời Viếng"). 4. Paste a very long text (more than 300 characters) in "Nội dung lời viếng *". 5. Look at the counter under the box ("n/300 ký tự"). 6. Click "Gửi lời viếng" and look at the card. 7. Check the result shown by the system.
    // Expected: Show limit message or wrap text without breaking the layout
  });

  test.fixme("MM_11 Reload the page", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số" and send a message. 3. Press F5 to reload the page. 4. Look at the section "Lời Viếng". 5. Check the result shown by the system.
    // Expected: Sent messages are still displayed
  });

  test.fixme("MM_12 Send a message without login", async ({ page }) => {
    // Steps: 1. Open a new private (incognito) window, do not log in. 2. Open the URL of the worship hall page directly. 3. With Postman, send POST /api/v1/families/{clan_id}/worship/blessing without the Authorization header. 4. Check the result shown by the system.
    // Expected: Redirect to log in page
  });

});

test.describe("Tablet & Portrait", () => {
  test.fixme("TP_01 Check interface on CocCoc", async ({ page }) => {
    // Steps: 1. Open the web in CocCoc. 2. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). In the sidebar group "TÂM LINH & ĐỜI SỐNG", click "Nhà thờ tổ số (3D)". 3. Click the button "⚙ Quản lý bàn thờ" under the altar (the panel "Quản lý bàn thờ" with the badge "TRƯỞNG TỘC" opens). 4. Go through the tabs "Bài vị", "Thêm bài vị", "Tầng", "Ảnh", "Lời viếng", "Cài đặt" and check each tab against the design. 5. Check the result shown by the system.
    // Expected: Show correct design
  });

  test.fixme("TP_02 Check interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open the web in Microsoft Edge. 2. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). In the sidebar group "TÂM LINH & ĐỜI SỐNG", click "Nhà thờ tổ số (3D)". 3. Click the button "⚙ Quản lý bàn thờ" under the altar (the panel "Quản lý bàn thờ" with the badge "TRƯỞNG TỘC" opens). 4. Go through the tabs "Bài vị", "Thêm bài vị", "Tầng", "Ảnh", "Lời viếng", "Cài đặt" and check each tab against the design. 5. Check the result shown by the system.
    // Expected: Show correct design
  });

  test.fixme("TP_03 Check interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open the web in Mozilla Firefox. 2. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). In the sidebar group "TÂM LINH & ĐỜI SỐNG", click "Nhà thờ tổ số (3D)". 3. Click the button "⚙ Quản lý bàn thờ" under the altar (the panel "Quản lý bàn thờ" with the badge "TRƯỞNG TỘC" opens). 4. Go through the tabs "Bài vị", "Thêm bài vị", "Tầng", "Ảnh", "Lời viếng", "Cài đặt" and check each tab against the design. 5. Check the result shown by the system.
    // Expected: Show correct design
  });

  test.fixme("TP_04 Check interface on chrome", async ({ page }) => {
    // Steps: 1. Open the web in Google Chrome. 2. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). In the sidebar group "TÂM LINH & ĐỜI SỐNG", click "Nhà thờ tổ số (3D)". 3. Click the button "⚙ Quản lý bàn thờ" under the altar (the panel "Quản lý bàn thờ" with the badge "TRƯỞNG TỘC" opens). 4. Go through the tabs "Bài vị", "Thêm bài vị", "Tầng", "Ảnh", "Lời viếng", "Cài đặt" and check each tab against the design. 5. Check the result shown by the system.
    // Expected: Show correct design
  });

  test.fixme("TP_05 Button \"Add ancestral tablet\" as Clan Head", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). In the sidebar group "TÂM LINH & ĐỜI SỐNG", click "Nhà thờ tổ số (3D)". 2. Click the button "⚙ Quản lý bàn thờ" under the altar (the panel "Quản lý bàn thờ" with the badge "TRƯỞNG TỘC" opens). 3. In the panel, click the tab "Thêm bài vị". 4. Check the result shown by the system.
    // Expected: Open the form to add an ancestral tablet
  });

  test.fixme("TP_06 Select a deceased person", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). In the sidebar group "TÂM LINH & ĐỜI SỐNG", click "Nhà thờ tổ số (3D)". 2. Click the button "⚙ Quản lý bàn thờ" under the altar (the panel "Quản lý bàn thờ" with the badge "TRƯỞNG TỘC" opens). 3. Click the tab "Thêm bài vị". 4. In the list "Người đã mất chưa có bài vị", tick the checkbox of a deceased person (you can type a name in "Tìm theo tên", and choose "Đặt vào tầng"). 5. Check the result shown by the system.
    // Expected: Name and death date are filled from the person
  });

  test.fixme("TP_07 Button \"Save\"", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). In the sidebar group "TÂM LINH & ĐỜI SỐNG", click "Nhà thờ tổ số (3D)". 2. Click the button "⚙ Quản lý bàn thờ" under the altar (the panel "Quản lý bàn thờ" with the badge "TRƯỞNG TỘC" opens). 3. Click the tab "Thêm bài vị". 4. Tick the checkbox of a deceased person. 5. Click the button "Thêm 1 bài vị". 6. Close the panel (button ×) and look at the altar in the 3D scene. 7. Check the result shown by the system.
    // Expected: Tablet appears on the 3D altar
  });

  test.fixme("TP_08 Save with a missing required field", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). In the sidebar group "TÂM LINH & ĐỜI SỐNG", click "Nhà thờ tổ số (3D)". 2. Click the button "⚙ Quản lý bàn thờ" under the altar (the panel "Quản lý bàn thờ" with the badge "TRƯỞNG TỘC" opens). 3. Click the tab "Thêm bài vị". 4. Do not tick any checkbox. 5. Look at the line "Đã chọn 0/…" and at the button "Thêm bài vị". 6. Check the result shown by the system.
    // Expected: Show validation message, tablet is not saved
  });

  test.fixme("TP_09 Mark a person as deceased", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). In the sidebar group "TÂM LINH & ĐỜI SỐNG", click "Nhà thờ tổ số (3D)". 2. In the menu "Danh sách nhân khẩu", click "+ Thêm thành viên". 3. In the popup "Thêm thành viên mới", enter "Họ và tên *", "Ngày mất (nếu đã qua đời)" and "Đời thứ (Thế hệ) *". 4. Click the button "Lưu thành viên". 5. Open the hall again and look at the altar. 6. Check the result shown by the system.
    // Expected: Person is added to the 3D altar automatically
  });

  test.fixme("TP_10 Button \"Add portrait\" as Clan Head", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). In the sidebar group "TÂM LINH & ĐỜI SỐNG", click "Nhà thờ tổ số (3D)". 2. Click the button "⚙ Quản lý bàn thờ" under the altar (the panel "Quản lý bàn thờ" with the badge "TRƯỞNG TỘC" opens). 3. Click the tab "Ảnh". 4. In the block "Ảnh chân dung bài vị", find a tablet and click the button "Tải ảnh". 5. Check the result shown by the system.
    // Expected: Open the portrait upload
  });

  test.fixme("TP_11 Upload a valid image", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). In the sidebar group "TÂM LINH & ĐỜI SỐNG", click "Nhà thờ tổ số (3D)". 2. Click the button "⚙ Quản lý bàn thờ" under the altar (the panel "Quản lý bàn thờ" with the badge "TRƯỞNG TỘC" opens). 3. Click the tab "Ảnh". 4. Click "Tải ảnh" of a tablet and select a JPG, PNG or WebP file of 5 MB or less. 5. Check the result shown by the system.
    // Expected: Image is accepted
  });

  test.fixme("TP_12 Crop the image on upload", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). In the sidebar group "TÂM LINH & ĐỜI SỐNG", click "Nhà thờ tổ số (3D)". 2. Click the button "⚙ Quản lý bàn thờ" under the altar (the panel "Quản lý bàn thờ" with the badge "TRƯỞNG TỘC" opens). 3. Click the tab "Ảnh". 4. Click "Tải ảnh" of a tablet and select a valid image. 5. In the cropper "Kéo khung vào vùng khuôn mặt (tỉ lệ 3:4, đúng khung ảnh thờ).", drag the frame and move the slider "Thu phóng"; look at "Xem trước". 6. Click the button "Cắt và tải lên". 7. Check the result shown by the system.
    // Expected: Cropped image is saved
  });

  test.fixme("TP_13 Option black and white", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). In the sidebar group "TÂM LINH & ĐỜI SỐNG", click "Nhà thờ tổ số (3D)". 2. Click the button "⚙ Quản lý bàn thờ" under the altar (the panel "Quản lý bàn thờ" with the badge "TRƯỞNG TỘC" opens). 3. Click the tab "Cài đặt". 4. Turn on the switch "Ảnh thờ đen trắng". 5. Close the panel and look at the portraits in the 3D scene. 6. Turn the switch off again. 7. Check the result shown by the system.
    // Expected: Portrait is shown in black and white
  });

  test.fixme("TP_14 Portrait frame", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số" of clan A (a tablet with a portrait). 3. Move closer to the altar ("Tiến vào") and look at the frame of a portrait and the plate under the photo. 4. Check the result shown by the system.
    // Expected: Thick frame with glass, photo on top, name and death date below
  });

  test.fixme("TP_15 Click on a portrait", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số". 3. Click a portrait in the 3D scene. 4. Read the card of the ancestor. 5. Click the button "Đóng" of the card (or press Esc). 6. Check the result shown by the system.
    // Expected: Enlarged photo is shown
  });

  test.fixme("TP_16 Thumbnail", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). In the sidebar group "TÂM LINH & ĐỜI SỐNG", click "Nhà thờ tổ số (3D)". 2. Click the button "⚙ Quản lý bàn thờ" under the altar (the panel "Quản lý bàn thờ" with the badge "TRƯỞNG TỘC" opens). 3. Click the tab "Ảnh" and upload a portrait. 4. Look at the thumbnail of the tablet in the tab "Ảnh" and at the small portrait in the 3D scene. 5. Check the result shown by the system.
    // Expected: Thumbnail is displayed correctly
  });

  test.fixme("TP_17 Upload a file that is not an image", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). In the sidebar group "TÂM LINH & ĐỜI SỐNG", click "Nhà thờ tổ số (3D)". 2. Click the button "⚙ Quản lý bàn thờ" under the altar (the panel "Quản lý bàn thờ" with the badge "TRƯỞNG TỘC" opens). 3. Click the tab "Ảnh". 4. Click "Tải ảnh" of a tablet and select a file that is not an image (for example a .pdf or .txt file). 5. Check the result shown by the system.
    // Expected: Show error message, file is rejected
  });

});

test.describe("Death Anniversaries", () => {
  test.fixme("DA_01 Check interface on CocCoc", async ({ page }) => {
    // Steps: 1. Open the web in CocCoc. 2. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). 3. In the sidebar group "ĐỜI SỐNG DÒNG HỌ" (Clan Leader: "TÂM LINH & ĐỜI SỐNG"), click "Sự kiện & Ngày giỗ", then click the tab "Lịch ngày giỗ". 4. Check the 4 cards on the top, the toolbar and the cards of the memorial days against the design.
    // Expected: Show correct design
  });

  test.fixme("DA_02 Check interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open the web in Microsoft Edge. 2. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). 3. In the sidebar group "ĐỜI SỐNG DÒNG HỌ" (Clan Leader: "TÂM LINH & ĐỜI SỐNG"), click "Sự kiện & Ngày giỗ", then click the tab "Lịch ngày giỗ". 4. Check the 4 cards on the top, the toolbar and the cards of the memorial days against the design.
    // Expected: Show correct design
  });

  test.fixme("DA_03 Check interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open the web in Mozilla Firefox. 2. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). 3. In the sidebar group "ĐỜI SỐNG DÒNG HỌ" (Clan Leader: "TÂM LINH & ĐỜI SỐNG"), click "Sự kiện & Ngày giỗ", then click the tab "Lịch ngày giỗ". 4. Check the 4 cards on the top, the toolbar and the cards of the memorial days against the design.
    // Expected: Show correct design
  });

  test.fixme("DA_04 Check interface on chrome", async ({ page }) => {
    // Steps: 1. Open the web in Google Chrome. 2. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). 3. In the sidebar group "ĐỜI SỐNG DÒNG HỌ" (Clan Leader: "TÂM LINH & ĐỜI SỐNG"), click "Sự kiện & Ngày giỗ", then click the tab "Lịch ngày giỗ". 4. Check the 4 cards on the top, the toolbar and the cards of the memorial days against the design.
    // Expected: Show correct design
  });

  test.fixme("DA_05 Death date", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số" of clan A (a tablet with a death date). 3. Move closer to the altar ("Tiến vào") and read the plate under a portrait. 4. Click the portrait and read the field "Ngày mất" in the card. 5. Check the result shown by the system.
    // Expected: Displayed under the name of the person
  });

  test.fixme("DA_06 Death anniversary", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). 2. In the sidebar group "ĐỜI SỐNG DÒNG HỌ" (Clan Leader: "TÂM LINH & ĐỜI SỐNG"), click "Sự kiện & Ngày giỗ", then click the tab "Lịch ngày giỗ". 3. Click the button "Thêm ngày giỗ", fill the required boxes (marked *) of the popup "Thêm ngày giỗ tiền nhân" and click the button "Lưu ngày giỗ". 4. Look at the card of the new memorial day ("Ngày tưởng niệm hàng năm", "Ngày mất chính xác"). 5. Check the result shown by the system.
    // Expected: Displayed for each deceased person
  });

  test.fixme("DA_07 Date format", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). 2. In the sidebar group "ĐỜI SỐNG DÒNG HỌ" (Clan Leader: "TÂM LINH & ĐỜI SỐNG"), click "Sự kiện & Ngày giỗ", then click the tab "Lịch ngày giỗ". 3. Click "Thêm ngày giỗ" and enter "Ngày mất (Dương lịch) *" and "Ngày cúng tưởng niệm (Dương lịch) *" with the date picker. 4. Click "Lưu ngày giỗ", then read the dates on the card and in the 3D hall (plate "Mất: …"). 5. Check the result shown by the system.
    // Expected: Date is displayed in dd/mm/yyyy
  });

  test.fixme("DA_08 Person without death date", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). 2. In the menu "Danh sách nhân khẩu", click "+ Thêm thành viên". 3. Enter "Họ và tên *" and "Đời thứ (Thế hệ) *", leave "Ngày mất (nếu đã qua đời)" empty, click "Lưu thành viên". 4. Open the hall and the tab "Lịch ngày giỗ" and look for this person. 5. Check the result shown by the system.
    // Expected: No anniversary is shown, no error
  });

  test.fixme("DA_09 Edit the death date as Clan Head", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). 2. In the menu "Danh sách nhân khẩu", click "Sửa" on a deceased person, change "Ngày mất (nếu đã qua đời)" and click "Lưu thành viên". 3. Open the 3D hall and read the plate and the card of this person. 4. Open "Sự kiện & Ngày giỗ" → tab "Lịch ngày giỗ" and look for the same person. 5. Check the result shown by the system.
    // Expected: New anniversary is displayed
  });

});

test.describe("Access Control", () => {
  test.fixme("AC_01 Check interface on CocCoc", async ({ page }) => {
    // Steps: 1. Open the web in CocCoc. 2. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>), then in the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số" (page "Phòng Thờ Số · Dòng họ Mai chi 1"). 3. Compare the page of a Member with the page of Clan Leader A (button "⚙ Quản lý bàn thờ" only for the Clan Leader) against the design. 4. Check the result shown by the system.
    // Expected: Show correct design
  });

  test.fixme("AC_02 Check interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open the web in Microsoft Edge. 2. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>), then in the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số" (page "Phòng Thờ Số · Dòng họ Mai chi 1"). 3. Compare the page of a Member with the page of Clan Leader A (button "⚙ Quản lý bàn thờ" only for the Clan Leader) against the design. 4. Check the result shown by the system.
    // Expected: Show correct design
  });

  test.fixme("AC_03 Check interface on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open the web in Mozilla Firefox. 2. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>), then in the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số" (page "Phòng Thờ Số · Dòng họ Mai chi 1"). 3. Compare the page of a Member with the page of Clan Leader A (button "⚙ Quản lý bàn thờ" only for the Clan Leader) against the design. 4. Check the result shown by the system.
    // Expected: Show correct design
  });

  test.fixme("AC_04 Check interface on chrome", async ({ page }) => {
    // Steps: 1. Open the web in Google Chrome. 2. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>), then in the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số" (page "Phòng Thờ Số · Dòng họ Mai chi 1"). 3. Compare the page of a Member with the page of Clan Leader A (button "⚙ Quản lý bàn thờ" only for the Clan Leader) against the design. 4. Check the result shown by the system.
    // Expected: Show correct design
  });

  test("AC_05 Open the worship hall as Member", async ({ page }) => {
    test.skip(!MEMBER_EMAIL || !MEMBER_PASSWORD, "Thiếu MEMBER_EMAIL/MEMBER_PASSWORD");
    await loginAs(page, MEMBER_EMAIL, MEMBER_PASSWORD);
    await page.goto(`${BASE}/user/ancestral-hall`);
    await expect(page.getByText(/Phòng Thờ Số|Nhà thờ tổ/i).first()).toBeVisible({ timeout: 15000 });
  });

  test.fixme("AC_06 Light incense as Member", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số". 3. Click the button "Thắp hương". 4. Check the result shown by the system.
    // Expected: Incense is lit
  });

  test.fixme("AC_07 Write a memorial message as Member", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số". 3. Click "Viết lời viếng", type a message and click "Gửi lời viếng". 4. Check the result shown by the system.
    // Expected: Message is sent
  });

  test("AC_08 Buttons add tablet and add portrait as Member", async ({ page }) => {
    test.skip(!MEMBER_EMAIL || !MEMBER_PASSWORD, "Thiếu MEMBER_EMAIL/MEMBER_PASSWORD");
    await loginAs(page, MEMBER_EMAIL, MEMBER_PASSWORD);
    await page.goto(`${BASE}/user/ancestral-hall`);
    await expect(page.getByText(/Phòng Thờ Số|Nhà thờ tổ/i).first()).toBeVisible({ timeout: 15000 });
    await expect(page.getByRole("button", { name: /Quản lý bàn thờ/i })).toHaveCount(0);
  });

  test("AC_09 Call the add tablet API as Member", async ({ request }) => {
    test.skip(!MEMBER_EMAIL || !MEMBER_PASSWORD, "Thiếu MEMBER_EMAIL/MEMBER_PASSWORD");
    const token = await getApiToken(request, MEMBER_EMAIL, MEMBER_PASSWORD);
    const familyId = await getMyFamilyId(request, token);
    test.skip(!familyId, "Tài khoản thành viên chưa gắn dòng họ.");
    const res = await request.post(`${API}/api/v1/families/${familyId}/worship/tablets`, {
      headers: { Authorization: `Bearer ${token}` },
      data: { person_id: "00000000-0000-0000-0000-000000000000" },
    });
    expect(res.status()).toBe(403);
  });

  test.fixme("AC_10 Add an ancestral tablet as Clan Head", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). In the sidebar group "TÂM LINH & ĐỜI SỐNG", click "Nhà thờ tổ số (3D)". 2. Click the button "⚙ Quản lý bàn thờ" under the altar (the panel "Quản lý bàn thờ" with the badge "TRƯỞNG TỘC" opens). 3. Click the tab "Thêm bài vị". 4. Tick the checkbox of a deceased person and click the button "Thêm 1 bài vị". 5. Check the result shown by the system.
    // Expected: Tablet is added
  });

  test.fixme("AC_11 Add a portrait as Clan Head", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). In the sidebar group "TÂM LINH & ĐỜI SỐNG", click "Nhà thờ tổ số (3D)". 2. Click the button "⚙ Quản lý bàn thờ" under the altar (the panel "Quản lý bàn thờ" with the badge "TRƯỞNG TỘC" opens). 3. Click the tab "Ảnh". 4. Click "Tải ảnh" of a tablet, select a valid image, crop it and click "Cắt và tải lên". 5. Check the result shown by the system.
    // Expected: Portrait is added
  });

  test.fixme("AC_12 Light incense and write a message as Clan Head", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). In the sidebar group "TÂM LINH & ĐỜI SỐNG", click "Nhà thờ tổ số (3D)". 2. Click "Thắp hương". 3. Click "Viết lời viếng", type a message and click "Gửi lời viếng". 4. Check the result shown by the system.
    // Expected: Actions are allowed
  });

  test("AC_13 Open the worship hall without login", async ({ page }) => {
    await page.goto(`${BASE}/user/ancestral-hall`);
    await expect(page).toHaveURL(/\/login/);
  });

  test.fixme("AC_14 Open the worship hall of another clan", async ({ page }) => {
    // Steps: 1. Take the token of Member A1 – Võ Văn Thắng (<email>) with POST /api/v1/auth/login. 2. With Postman, send GET /api/v1/families/{clan_id_B}/worship/hall (the id of ANOTHER clan). 3. In the web, open the hall with the clan id of clan B ("Dòng Họ Ngô Chi 3 Thừa Thiên Huế´") in the URL / request. 4. Check the result shown by the system.
    // Expected: Access is denied
  });

});

test.describe("Integration Testing", () => {
  test.fixme("IT_01 Log in with a valid account", async ({ page }) => {
    // Steps: 1. Open /login. 2. Enter the email and the correct password of an active account. 3. Click the button "Đăng nhập". 4. Check the result shown by the system.
    // Expected: Redirect to the dashboard of the user role
  });

  test.fixme("IT_02 Log in with a wrong password", async ({ page }) => {
    // Steps: 1. Open /login. 2. Enter a valid email and a wrong password. 3. Click the button "Đăng nhập". 4. Check the result shown by the system.
    // Expected: Show error message, stay on the log in page
  });

  test.fixme("IT_03 Reset password by email", async ({ page }) => {
    // Steps: 1. Open /forgot-password, enter the email of the System Admin account <email> (a mailbox you can open) and click "Gửi liên kết đặt lại mật khẩu". 2. Open the link in the email, enter a new password in "Mật khẩu mới" and "Xác nhận mật khẩu mới", click "Đặt lại mật khẩu". 3. Log in on /login with the new password. 4. Check the result shown by the system.
    // Expected: Reset email is sent and the new password works
  });

  test.fixme("IT_04 First-time password change of a new Clan Head", async ({ page }) => {
    // Steps: 1. Log in with the Clan Leader account <email> (BR-4 "Dòng Họ Thử Nghiệm 04", temporary password not changed yet). 2. In the popup "Yêu cầu đổi mật khẩu lần đầu", fill the 3 boxes and click "Cập nhật mật khẩu". 3. Check the result shown by the system.
    // Expected: Forced to change password, then enter the system
  });

  test.fixme("IT_05 Log out", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). 2. On the top bar, click the user box (avatar, name, role, "▼") → "Đăng xuất". 3. Open a dashboard URL directly and press the Back button of the browser. 4. Check the result shown by the system.
    // Expected: Session ends, protected pages redirect to log in
  });

  test.fixme("IT_06 Open the system after the session expired", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). 2. Wait until the session expires (or delete the session / token in DevTools → Application). 3. Reload the page or click any menu item. 4. Check the result shown by the system.
    // Expected: Redirect to the log in page
  });

  test.fixme("IT_07 Register a Business", async ({ page }) => {
    // Steps: 1. Open /public/business-register. 2. Fill the 4 steps for the request BR-13: step 1 (rep "Người đại diện thử nghiệm 13", Gmail <Gmail test BR-13 (cần tạo)> verified with the OTP), step 2 (clan "Dòng Họ Thử Nghiệm 13", hometown "Đà Nẵng"), step 3 (plan card "Gói Tiêu Chuẩn") and click "✓ Gửi Đăng Ký Khởi Tạo Business". 3. Keep the tracking code and look it up on /public/business-register/track. 4. Check the result shown by the system.
    // Expected: Registration is saved with status pending
  });

  test.fixme("IT_08 Admin opens the Business approval list", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "QUẢN TRỊ HỆ THỐNG", click "Phê duyệt". 3. Look at the table "Danh sách hồ sơ đăng ký doanh nghiệp". 4. Check the result shown by the system.
    // Expected: New registration is listed
  });

  test.fixme("IT_09 Admin approves a Business", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"), menu "Phê duyệt". 2. Click "Duyệt" on the pending request BR-13 ("Dòng Họ Thử Nghiệm 13"), then click "Xác nhận phê duyệt". 3. Look at the result popup and at the menu "Quản Lý Tài Khoản" (new account <email>). 4. Check the result shown by the system.
    // Expected: Status changes and a Clan Head account is created
  });

  test.fixme("IT_10 Admin rejects a Business", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"), menu "Phê duyệt". 2. Click "Từ chối" on the pending request BR-14 ("Dòng Họ Thử Nghiệm 14"), enter a reason (5 characters or more) and click "Xác nhận từ chối". 3. Look at the menu "Quản Lý Tài Khoản" for a new account (there is none for <email>). 4. Check the result shown by the system.
    // Expected: Status changes and no account is created
  });

  test.fixme("IT_11 Clan Head logs in with the issued account", async ({ page }) => {
    // Steps: 1. Take the username <email> and the temporary password from the approve result popup of BR-13. 2. Log in on /login and change the temporary password in the popup "Yêu cầu đổi mật khẩu lần đầu". 3. Look at the dashboard "KHU VỰC QUẢN TRỊ TRƯỞNG TỘC". 4. Check the result shown by the system.
    // Expected: Land on the Clan Head dashboard
  });

  test.fixme("IT_12 Clan Head creates a member account", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "ĐIỀU HÀNH & PHÊ DUYỆT", click "Quản lý & Phân quyền" and find the account <email> (Võ Văn Thắng) in the list of members of clan A. 3. Log out and log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 4. Check the result shown by the system.
    // Expected: Member can log in with the new account
  });

  test.fixme("IT_13 Assign a role to a user", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. Open "Quản lý & Phân quyền" and change the role of a user. 3. Log out and log in with that user again. 4. Check the result shown by the system.
    // Expected: Permissions change at the next log in
  });

  test.fixme("IT_14 Open the family tree of a clan", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader or Member. 2. In the sidebar, click "Cây Gia Phả" (Clan Leader: "Cây Gia Phả trực hệ"). 3. Check the result shown by the system.
    // Expected: Tree is displayed from the database
  });

  test.fixme("IT_15 Search a person", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader or Member. 2. On the top bar, type a name in the search box (placeholder "Tìm kiếm nhanh tên thành viên, biệt hiệu, dòng họ hoặc ngày giỗ..."). 3. Click a result. 4. Check the result shown by the system.
    // Expected: Matching persons are listed and can be opened
  });

  test.fixme("IT_16 Kinship path between two persons", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader or Member. 2. In the sidebar, click "Tra cứu & Xưng hô" and select 2 persons. 3. Check the result shown by the system.
    // Expected: Relationship is displayed correctly
  });

  test.fixme("IT_17 Pick a location with the map picker", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the sidebar, click "Bản đồ lăng mộ & Địa điểm" and click "Thêm địa điểm dòng họ". 3. In the popup, click "Chọn vị trí trên bản đồ" and look at the button "Xác nhận vị trí" before and after clicking on the map. 4. Check the result shown by the system.
    // Expected: Confirm is enabled only after a position is chosen
  });

  test.fixme("IT_18 Save a clan location", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. Open "Bản đồ lăng mộ & Địa điểm" → "Thêm địa điểm dòng họ". 3. Enter "Tên địa điểm (*)", choose a position on the map, click "Xác nhận vị trí", enter "Địa chỉ cụ thể (*)" and click "Thêm địa điểm". 4. Check the result shown by the system.
    // Expected: Marker appears at the chosen position on the map
  });

  test.fixme("IT_19 Save a burial", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. Open the profile of a deceased person (menu "Danh sách nhân khẩu") → tab "Trạng thái & An táng". 3. Open the burial form "Cập nhật vị trí mộ phần", click "Mở bản đồ định vị ghim", choose a position, click "Xác nhận vị trí" and "Lưu vị trí mộ phần". 4. Check the result shown by the system.
    // Expected: Burial marker appears at the correct position
  });

  test.fixme("IT_20 Button \"Directions\"", async ({ page }) => {
    // Steps: 1. Open "Bản đồ lăng mộ & Địa điểm" and find a location card. 2. Click the button "Chỉ đường Google Maps" (or, in the tab "Trạng thái & An táng" of a person, "Chỉ đường bằng Google Maps đến mộ phần"). 3. Check the result shown by the system.
    // Expected: Open Google Maps with the saved destination
  });

  test.fixme("IT_21 Submit a location proposal", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. Open the tab "Trạng thái & An táng" of the deceased person "Mai Đức Phúc" (ĐỜI 1) and click "Đề xuất điều chỉnh vị trí". 3. Choose a position and send the proposal. 4. Check the result shown by the system.
    // Expected: Proposal is saved for review
  });

  test.fixme("IT_22 Open the worship hall of a clan", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số". 3. Read the title "Phòng Thờ Số · <clan name>". 4. Check the result shown by the system.
    // Expected: Hall shows the clan name
  });

  test.fixme("IT_23 Mark a person as deceased in the family tree", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the menu "Danh sách nhân khẩu", click "+ Thêm thành viên" or "Sửa", enter a "Ngày mất (nếu đã qua đời)" and click "Lưu thành viên". 3. Open the 3D hall (and the panel "⚙ Quản lý bàn thờ" → tab "Bài vị"). 4. Check the result shown by the system.
    // Expected: Person appears on the 3D altar
  });

  test.fixme("IT_24 Light incense, then reload the page", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số". 3. Click "Thắp hương". 4. Press F5 to reload the page. 5. Check the result shown by the system.
    // Expected: Lighting record is kept
  });

  test.fixme("IT_25 Send a memorial message", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (<email>) and open the hall → "Viết lời viếng" → "Gửi lời viếng". 2. Log out, log in as Member A2 – Nguyễn Quang Huy (<email>) of the same clan, open the hall and look at the section "Lời Viếng". 3. Check the result shown by the system.
    // Expected: Message is shown to other members of the clan
  });

});

test.describe("System Security", () => {
  test("SS_01 Guest opens a protected page", async ({ page }) => {
    for (const path of ["/admin", "/clan-admin", "/user"]) {
      await page.goto(`${BASE}${path}`);
      await expect(page).toHaveURL(/\/login/);
    }
  });

  test("SS_02 Member opens the clan management page", async ({ page }) => {
    test.skip(!MEMBER_EMAIL || !MEMBER_PASSWORD, "Thiếu MEMBER_EMAIL/MEMBER_PASSWORD");
    await loginAs(page, MEMBER_EMAIL, MEMBER_PASSWORD);
    await page.goto(`${BASE}/clan-admin`);
    await expect(page.getByRole("button", { name: /Quản lý & Phân quyền/i })).toHaveCount(0);
  });

  test("SS_03 Clan Head opens the Business approval page", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/admin`);
    await expect(page.getByRole("heading", { name: /Trung tâm thẩm định & duyệt hồ sơ/i })).toHaveCount(0);
  });

  test.fixme("SS_04 Admin approves a Business", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "QUẢN TRỊ HỆ THỐNG", click "Phê duyệt". 3. Click "Duyệt" on the pending request BR-15 ("Dòng Họ Thử Nghiệm 15") and click "Xác nhận phê duyệt". 4. Check the result shown by the system.
    // Expected: Action is allowed
  });

  test.fixme("SS_05 Member edits the data of another member", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. With Postman (token of Member A1), send PATCH /api/v1/families/{clan_id_A}/persons/{person_id of "Mai Phúc Hậu" (ĐỜI 13), the person linked to Clan Leader A}. 3. Check the result shown by the system.
    // Expected: Action is denied
  });

  test.fixme("SS_06 Clan Head opens the data of another clan", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. With Postman (token of the Clan Leader of clan A), send GET /api/v1/families/{clan_id_B}/persons. 3. Check the result shown by the system.
    // Expected: Access is denied
  });

  test("SS_07 Call an API without a token", async ({ request }) => {
    const res = await request.get(`${API}/api/v1/auth/me`);
    expect(res.status()).toBe(401);
  });

  test("SS_08 Call an API with an invalid or expired token", async ({ request }) => {
    const res = await request.get(`${API}/api/v1/auth/me`, {
      headers: { Authorization: "Bearer abc.def.ghi" },
    });
    expect(res.status()).toBe(401);
  });

  test("SS_09 Call an API with an insufficient role", async ({ request }) => {
    test.skip(!MEMBER_EMAIL || !MEMBER_PASSWORD, "Thiếu MEMBER_EMAIL/MEMBER_PASSWORD");
    const token = await getApiToken(request, MEMBER_EMAIL, MEMBER_PASSWORD);
    const adminRes = await request.get(`${API}/api/v1/admin/users`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    expect(adminRes.status()).toBe(403);
    const familyId = await getMyFamilyId(request, token);
    if (familyId) {
      const tabletRes = await request.post(`${API}/api/v1/families/${familyId}/worship/tablets`, {
        headers: { Authorization: `Bearer ${token}` },
        data: { person_id: "00000000-0000-0000-0000-000000000000" },
      });
      expect(tabletRes.status()).toBe(403);
    }
  });

  test.fixme("SS_10 Request data with the id of another clan", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login → "Đăng nhập", account <email>). 2. With Postman (token of the Member of clan A), replace {clan_id_A} by {clan_id_B} in GET /api/v1/families/{clan_id_B}/persons, /branches and /worship/hall. 3. Check the result shown by the system.
    // Expected: No data of the other clan is returned
  });

  test("SS_11 Search with special characters", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    const searchBox = page.getByPlaceholder(/Tìm kiếm nhanh tên thành viên/i);
    await searchBox.fill("' \" ; -- <script>alert(1)</script>");
    await searchBox.press("Enter");
    await expect(page.locator("body")).not.toBeEmpty();
  });

  test.fixme("SS_12 Check the repository", async ({ page }) => {
    // Steps: 1. Open a PowerShell terminal in the repository folder. 2. Run: git ls-files | Select-String -Pattern "\.env$|serviceAccount|secret|\.pem$" 3. Run: git log --all -p -S "PRIVATE KEY" --oneline (or use gitleaks / git-secrets). 4. Check the result shown by the system.
    // Expected: No password, key or token is committed
  });

  test.fixme("SS_13 Check the browser bundle", async ({ page }) => {
    // Steps: 1. Run in the FE folder: npm run build. 2. Search the folder dist for secrets: Select-String -Path dist\assets\*.js -Pattern "PRIVATE KEY|client_secret|password" 3. Open the keys that are found and check that only public client keys are included. 4. Check the result shown by the system.
    // Expected: Only public client keys are included
  });

  test.fixme("SS_14 Trigger a server error", async ({ page }) => {
    // Steps: 1. Stop the database (or send a request that makes the backend fail, for example a malformed body). 2. Look at the response of the API in DevTools → Network and at the message in the web. 3. Check the result shown by the system.
    // Expected: No stack trace or database detail is shown
  });

});

test.describe("System Compatibility", () => {
  test.fixme("SC_01 Main flow on CocCoc (log in, dashboard, family tree, worship hall)", async ({ page }) => {
    // Steps: 1. Open the web in CocCoc. 2. Log in (/login → "Đăng nhập") and look at the dashboard. 3. Open "Cây Gia Phả" and zoom / drag the tree. 4. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số" and move in the 3D scene. 5. Check the result shown by the system.
    // Expected: All steps work correctly
  });

  test.fixme("SC_02 Main flow on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open the web in Microsoft Edge. 2. Log in (/login → "Đăng nhập") and look at the dashboard. 3. Open "Cây Gia Phả" and zoom / drag the tree. 4. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số" and move in the 3D scene. 5. Check the result shown by the system.
    // Expected: All steps work correctly
  });

  test.fixme("SC_03 Main flow on Mozilla Firefox", async ({ page }) => {
    // Steps: 1. Open the web in Mozilla Firefox. 2. Log in (/login → "Đăng nhập") and look at the dashboard. 3. Open "Cây Gia Phả" and zoom / drag the tree. 4. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số" and move in the 3D scene. 5. Check the result shown by the system.
    // Expected: All steps work correctly
  });

  test.fixme("SC_04 Main flow on chrome", async ({ page }) => {
    // Steps: 1. Open the web in Google Chrome. 2. Log in (/login → "Đăng nhập") and look at the dashboard. 3. Open "Cây Gia Phả" and zoom / drag the tree. 4. In the sidebar group "THỜ CÚNG & ĐỊA ĐIỂM", click "Phòng thờ số" and move in the 3D scene. 5. Check the result shown by the system.
    // Expected: All steps work correctly
  });

  test.fixme("SC_05 Laptop screen", async ({ page }) => {
    // Steps: 1. Open the web on a laptop screen (about 1366 x 768). 2. Open the pages: Home, login, dashboard, family tree, worship hall. 3. Check the result shown by the system.
    // Expected: Layout is displayed correctly
  });

  test.fixme("SC_06 Tablet width", async ({ page }) => {
    // Steps: 1. Open DevTools (F12) → device toolbar, set the width to about 768 px (tablet). 2. Open the pages: Home, login, dashboard, family tree, worship hall; scroll sideways. 3. Check the result shown by the system.
    // Expected: Layout is usable, no horizontal scroll
  });

  test.fixme("SC_07 Phone width (about 400px)", async ({ page }) => {
    // Steps: 1. Open DevTools (F12) → device toolbar, set the width to about 400 px (phone). 2. Open the pages: Home, login, dashboard, family tree, worship hall; scroll sideways. 3. Check the result shown by the system.
    // Expected: Layout is usable, no horizontal scroll
  });

  test.fixme("SC_08 Open the 3D worship hall on a phone", async ({ page }) => {
    // Steps: 1. Open the web on a real phone (or the phone mode of DevTools). 2. Log in and open the sidebar item "Phòng thờ số". 3. Drag with one finger in the 3D scene and tap a portrait. 4. Check the result shown by the system.
    // Expected: Hall runs and responds to touch
  });

  test.fixme("SC_09 Slow connection", async ({ page }) => {
    // Steps: 1. Open DevTools (F12) → Network and select "Slow 3G". 2. Open the dashboard and the worship hall. 3. Check the result shown by the system.
    // Expected: Loading state is shown, no crash
  });

  test.fixme("SC_10 Server is not reachable", async ({ page }) => {
    // Steps: 1. Stop the backend (or select "Offline" in DevTools → Network). 2. Open /login and click "Đăng nhập", then open the worship hall page. 3. Check the result shown by the system.
    // Expected: Show error message
  });

});

test.describe("System Perf & Data", () => {
  test.fixme("PD_01 Open the dashboard", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login → "Đăng nhập", account <email>). 2. Open DevTools (F12) → Network, reload the dashboard and read the load time. 3. Check the result shown by the system.
    // Expected: Page loads within an acceptable time
  });

  test.fixme("PD_02 Open a large family tree", async ({ page }) => {
    // Steps: 1. Use clan A "Dòng họ Mai chi 1", which has 502 people in the database. 2. Open "Cây Gia Phả" and zoom, pan and click nodes. 3. Check the result shown by the system.
    // Expected: Tree is rendered, zoom and pan respond smoothly
  });

  test.fixme("PD_03 Walk around the 3D hall on a laptop", async ({ page }) => {
    // Steps: 1. Open the 3D worship hall on a laptop. 2. Move in the scene for about 30 seconds and watch the frame rate (DevTools → Performance). 3. Check the result shown by the system.
    // Expected: Scene runs smoothly
  });

  test.fixme("PD_04 Open list pages", async ({ page }) => {
    // Steps: 1. Open the list pages: "Danh sách nhân khẩu", "Phê duyệt", "Quản Lý Tài Khoản". 2. In DevTools → Network, read the time of each list request. 3. Check the result shown by the system.
    // Expected: Data is returned within an acceptable time
  });

  test.fixme("PD_05 Run the database migrations on an empty database", async ({ page }) => {
    // Steps: 1. Create an empty PostgreSQL database and set DATABASE_URL (BE/.env) to it. 2. In PowerShell (folder BE), set $env:ALLOW_MIGRATE="1" and $env:MIGRATE_EXPECT_FINGERPRINT (value printed by the guard), then run: alembic upgrade head 3. Count the tables of the database. 4. Check the result shown by the system.
    // Expected: All tables are created without error
  });

  test.fixme("PD_06 Restart the backend", async ({ page }) => {
    // Steps: 1. Use clan A with a person, a tablet and a message in the hall (data of Sprint 2 and Sprint 6). 2. Stop the backend (Ctrl + C) and start it again: uvicorn app.main:app. 3. Log in and open the same pages. 4. Check the result shown by the system.
    // Expected: Saved data is still available
  });

  test.fixme("PD_07 Compare the same data on several pages", async ({ page }) => {
    // Steps: 1. Use a deceased person of clan A who has a death date (for example "Mai Đức Phúc", ĐỜI 1; if the profile has no death date, add one first with "Sửa"). 2. Open the family tree, the search box on the top bar and the 3D worship hall. 3. Compare the name and the date on the 3 pages. 4. Check the result shown by the system.
    // Expected: Tree, search and worship hall show the same data
  });

  test.fixme("PD_08 Change a person", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the menu "Danh sách nhân khẩu", click "Sửa" on the person "Mai Thị Lan" (ĐỜI 2), change the name and click "Lưu thành viên". 3. Open the tree, the search and the 3D hall. 4. Check the result shown by the system.
    // Expected: Related pages show the update
  });

  test.fixme("PD_09 Save text with Vietnamese accents", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. Save a person (and a message in the hall) with Vietnamese accents, for example "Nguyễn Thị Thu Hà". 3. Reload the page and read the text on the list, the tree and the hall. 4. Check the result shown by the system.
    // Expected: Text is stored and displayed correctly
  });

  test.fixme("PD_10 Run the backend automated tests", async ({ page }) => {
    // Steps: 1. Open a PowerShell terminal in the folder BE. 2. Run: pytest -q 3. Check the result shown by the system.
    // Expected: All tests pass
  });

  test.fixme("PD_11 Run the frontend automated tests", async ({ page }) => {
    // Steps: 1. Open a PowerShell terminal in the folder FE. 2. Run: npm test 3. Check the result shown by the system.
    // Expected: All tests pass
  });

  test.fixme("PD_12 Build the frontend for production", async ({ page }) => {
    // Steps: 1. Open a PowerShell terminal in the folder FE. 2. Run: npm run build 3. Check the result shown by the system.
    // Expected: Build succeeds
  });

});
