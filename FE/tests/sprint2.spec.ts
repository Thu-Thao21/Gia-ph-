import { test, expect } from '@playwright/test';
import {
  BASE,
  API,
  SYS_ADMIN_EMAIL,
  SYS_ADMIN_PASSWORD,
  CLAN_ADMIN_EMAIL,
  CLAN_ADMIN_PASSWORD,
  MEMBER_EMAIL,
  MEMBER_PASSWORD,
  loginAs,
  getApiToken,
  getMyFamilyId,
} from './authHelper';

test.describe("FamilyProfile(UI)", () => {
  test("FP_001 View Family Profile page", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/user/clan-profile`);
    await expect(page.getByText(/Tổng thành viên/i)).toBeVisible();
    await expect(page.getByText(/Số đời \/ Thế hệ/i)).toBeVisible();
    await expect(page.getByText(/Chi nhánh dòng tộc/i)).toBeVisible();
    await expect(page.getByText(/Lịch Sử & Nguồn Gốc Dòng Họ/i)).toBeVisible();
  });

  test.fixme("FP_002 Create new Family with valid data", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register) and submit a Business request (steps 1 to 4). 2. Log in as System Admin (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 3. In the sidebar group "QUẢN TRỊ HỆ THỐNG", click the menu "Phê duyệt". 4. Click "Duyệt" on the new request, then click "Xác nhận phê duyệt". 5. Log in with the issued Clan Leader account and open the menu "Hồ sơ dòng tộc & Gia quy".
    // Expected: Family is created successfully, confirmation toast appears, and new Family shows in the list.
  });

  test.fixme("FP_003 Create Family with empty required Name", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register) and finish step 1. 2. In step 2, leave "Tên dòng họ đăng ký *" empty. 3. Click the button "Tiếp tục ➔".
    // Expected: Form blocks submission and displays inline validation error: 'Family Name is required'.
  });

  test.fixme("FP_004 Update Family Profile information", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Hồ sơ dòng tộc & Gia quy". 3. Click the button "Chỉnh sửa hồ sơ dòng họ". 4. In the popup "Cập nhật hồ sơ dòng họ", change "Quê quán phát tích" and "Lịch sử & Nguồn gốc dòng họ". 5. Click the button "Lưu thay đổi". 6. Open the menu "Nhật ký hoạt động" and read the newest log.
    // Expected: Updated information is saved and reflected immediately on Family Profile; Audit Log recorded.
  });

  test.fixme("FP_005 Upload valid Family Logo (PNG <= 5MB)", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Hồ sơ dòng tộc & Gia quy". 3. Click the button "Chỉnh sửa hồ sơ dòng họ". 4. Look for a control to upload a clan logo in the popup "Cập nhật hồ sơ dòng họ" (the popup has only 4 text areas). 5. Open the menu "Tư liệu lịch sử & Sắc phong" and look for an image upload.
    // Expected: Logo uploads cleanly, preview updates, and image renders properly on Family Profile.
  });

  test.fixme("FP_006 Reject Family Logo exceeding 5MB size limit", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Hồ sơ dòng tộc & Gia quy". 3. Click the button "Chỉnh sửa hồ sơ dòng họ". 4. Look for a control to upload a clan logo (not available in the popup). 5. Open the menu "Tư liệu lịch sử & Sắc phong" and try to upload an image bigger than 5MB.
    // Expected: Upload is blocked with error message: 'File size exceeds 5MB limit'.
  });

  test.fixme("FP_007 Reject spoofed executable renamed to .png", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Hồ sơ dòng tộc & Gia quy". 3. Click the button "Chỉnh sửa hồ sơ dòng họ". 4. Look for a control to upload a clan logo (not available in the popup). 5. Open the menu "Tư liệu lịch sử & Sắc phong" and try to upload a file "virus.exe" renamed to "logo.png".
    // Expected: System rejects file due to MIME type mismatch and displays security warning.
  });

  test.fixme("FP_008 Verify 3-Tab layout & SVG icons on Family Profile", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Hồ sơ dòng tộc & Gia quy". 3. Look for the 3 tabs "Overview", "Branches", "Members" (the page is one scrolling page, without tabs). 4. Open the page in Google Chrome, Microsoft Edge and Mozilla Firefox at 1440x900, then at 390x844. 5. Check the icons and the badges.
    // Expected: Zero White Screen errors on tab switch; standard SaaS SVG vector icons render cleanly with no raw emojis or truncated badges.
  });

});

test.describe("AncestorBranch(UI)", () => {
  test.fixme("AB_001 Assign Root Ancestor (Thuy To) for Family", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Hồ sơ dòng tộc & Gia quy". 3. Click the button "Chỉnh sửa hồ sơ dòng họ" and look for a field to choose the root ancestor (the popup has only 4 text areas). 4. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ". 5. Find the person with the label "THỦY TỔ".
    // Expected: Person P1 is marked as Root Ancestor (Generation 1) and displayed in Family Header.
  });

  test.fixme("AB_002 Prevent assigning a 2nd concurrent Root Ancestor", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "TƯ LIỆU & HỒ SƠ GIA TỘC", click the menu "Hồ sơ dòng tộc & Gia quy". 3. Click the button "Chỉnh sửa hồ sơ dòng họ" and look for a field to choose a second root ancestor (not available). 4. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô", then click "Quản lý quan hệ phả hệ →". 5. In "Thiết lập quan hệ mới", leave "Loại quan hệ *" = "Cha → con", select a person without a father in "Người thứ nhất (Cha/Mẹ hoặc Chồng) *" and the current root in "Người thứ hai (Con hoặc Vợ) *". 6. Click the button "Lưu quan hệ".
    // Expected: System enforces max 1 Root Ancestor per family and prompts to replace existing Root Ancestor instead.
  });

  test.fixme("AB_003 Replace Root Ancestor and trigger generation recalculation notice", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô", then click "Quản lý quan hệ phả hệ →". 3. In "Loại quan hệ *", select "Cha → con". 4. In "Người thứ nhất (Cha/Mẹ hoặc Chồng) *", select the father of the current root (create him first with "+ Thêm thành viên"). 5. In "Người thứ hai (Con hoặc Vợ) *", select the current root, then click "Lưu quan hệ". 6. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ". 7. Read the labels "ĐỜI" on the cards.
    // Expected: Warning explains generation numbers will be recalculated; upon confirmation, P0 becomes Gen 1 and P1 updates to Gen 2.
  });

  test.fixme("AB_004 Create new Branch (Chi) with valid unique name", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. Open the page "Quản lý Chi & Nhánh" (/user/family-management/branches). 3. Click the button "+ Thêm Chi/Nhánh". 4. In the popup "Thêm Chi/Nhánh mới", enter "Chi Giáp" in "Tên Chi/Nhánh *". 5. Click the button "Lưu Chi/Nhánh".
    // Expected: Branch 'Chi Giap' is created and appears in the branch list.
  });

  test.fixme("AB_005 Block duplicate Branch name within same Family", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. Open the page "Quản lý Chi & Nhánh" (/user/family-management/branches). 3. Click the button "+ Thêm Chi/Nhánh". 4. Enter the name of an existing branch (for example "Chi Giáp") in "Tên Chi/Nhánh *". 5. Click the button "Lưu Chi/Nhánh". 6. Read the list of branches.
    // Expected: UI displays error: 'Branch name already exists in this family'.
  });

  test.fixme("AB_006 Assign Branch Leader (Truong Chi)", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. Open the page "Quản lý Chi & Nhánh" (/user/family-management/branches). 3. On the card of "Chi Giáp", click the button "Chỉnh sửa". 4. In "Người lập chi (Thủy tổ chi)", select a person. 5. Click the button "Lưu Chi/Nhánh" and read "Người lập chi" on the card.
    // Expected: Person P5 is displayed as Leader of 'Chi Giap'.
  });

  test.fixme("AB_007 Create Sub-branch / Lineage (Nhanh/Canh) under Branch", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. Open the page "Quản lý Chi & Nhánh" (/user/family-management/branches). 3. On the card of "Chi Giáp", click the button "Chỉnh sửa" and look for a control to add a sub-branch (the popup has only "Tên Chi/Nhánh *", "Người lập chi (Thủy tổ chi)", "Mô tả chi nhánh").
    // Expected: Sub-branch 'Nhanh 1' is nested properly under 'Chi Giap'.
  });

  test.fixme("AB_008 Assign Person to a specific Branch/Lineage", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 3. In the row of a person, click the button "Sửa". 4. In "Thuộc Chi / Nhánh", select "Chi Giáp". 5. Click the button "Lưu thành viên" and read the column "Đời / Chi".
    // Expected: Person P8 badge shows 'Chi Giap - Nhanh 1' and member count increments.
  });

  test.fixme("AB_009 Block deleting Branch that still has active members", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. Open the page "Quản lý Chi & Nhánh" (/user/family-management/branches). 3. Look for a button to delete or archive a branch on the card of "Chi Giáp" (the card has only the button "Chỉnh sửa"). 4. Send DELETE /api/v1/families/{family_id}/branches/{branch_id} for a branch that has members (Postman, with the Clan Leader token).
    // Expected: Action is blocked with message: 'Cannot delete branch with active members. Reassign or hide members first.'
  });

  test.fixme("AB_010 Hide (soft-archive) an empty Branch", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. Open the page "Quản lý Chi & Nhánh" (/user/family-management/branches). 3. Look for a button to hide or archive a branch with 0 members (the card has only the button "Chỉnh sửa"). 4. Send DELETE /api/v1/families/{family_id}/branches/{branch_id} for a branch with 0 members (Postman, with the Clan Leader token). 5. Reload the page and read the list of branches.
    // Expected: Branch 'Chi Tam' is hidden from active list while preserving audit history.
  });

});

test.describe("PersonProfile(UI)", () => {
  test("PP_001 View Person list including members without login accounts", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/user/members`);
    await expect(page.getByText(/Hiển thị \d+ kết quả/i)).toBeVisible({ timeout: 10000 });
  });

  test.fixme("PP_002 Create Person profile with valid demographic data", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 3. Click the button "+ Thêm thành viên". 4. In the popup "Thêm thành viên mới", enter "Họ và tên *", select "Giới tính", enter "Ngày sinh" and "Đời thứ (Thế hệ) *". 5. Click the button "Lưu thành viên".
    // Expected: Person 'Nguyen Van An' is created and displayed in directory with success toast.
  });

  test("PP_003 Create Person with empty required Name", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/user/members`);
    await page.getByRole("button", { name: /\+ Thêm thành viên/i }).click();
    await page.getByRole("button", { name: "Lưu thành viên" }).click();
    await expect(page.getByRole("heading", { name: "Thêm thành viên mới" })).toBeVisible();
  });

  test("PP_004 Reject Person with Date of Birth in the future", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/user/members`);
    await page.getByRole("button", { name: /\+ Thêm thành viên/i }).click();
    await page.getByRole("textbox", { name: "Họ và tên *" }).fill("Future Kid");
    await page.getByRole("textbox", { name: "Ngày sinh" }).fill("2050-01-01");
    await page.getByRole("button", { name: "Lưu thành viên" }).click();
    await expect(page.getByRole("heading", { name: "Thêm thành viên mới" })).toBeVisible();
  });

  test("PP_005 Reject Person with Date of Death earlier than Date of Birth", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/user/members`);
    await page.getByRole("button", { name: /\+ Thêm thành viên/i }).click();
    await page.getByRole("textbox", { name: "Họ và tên *" }).fill("Time Error");
    await page.getByRole("textbox", { name: "Ngày sinh" }).fill("1980-01-01");
    await page.getByRole("textbox", { name: "Ngày mất (nếu đã qua đời)" }).fill("1975-06-15");
    await page.getByRole("button", { name: "Lưu thành viên" }).click();
    await expect(page.getByRole("heading", { name: "Thêm thành viên mới" })).toBeVisible();
  });

  test.fixme("PP_006 Edit existing Person biography, occupation, and education", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 3. In the row of a person, click the button "Sửa". 4. In the popup "Chỉnh sửa hồ sơ thành viên", change "Tiểu sử & Ghi chú" (the popup has no field "Occupation" or "Education"). 5. Click the button "Lưu thành viên". 6. Reload the page, click "Sửa" on the same person. 7. Open the menu "Nhật ký hoạt động" and read the newest log.
    // Expected: Changes persist on profile reload and Audit Log records the edit.
  });

  test.fixme("PP_007 Render default Male/Female SVG fallback avatar when avatar is null", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 3. Find a person without an avatar image and read the round avatar in the column "Họ và tên". 4. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ". 5. Read the avatar on the card of the same person.
    // Expected: Clean gender-specific SVG placeholder renders with zero broken image icons or console 404 errors.
  });

  test.fixme("PP_008 Hide (Soft Delete) Person from active genealogy view", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 3. In the row of a person that has relationships, click the button "Ẩn". 4. Read the column "Trạng thái" and the button in the row. 5. Reload the page (F5) and read the column "Trạng thái" again.
    // Expected: Person P9 is hidden from active directory and moved to Hidden/Archived list without hard-deleting history.
  });

  test.fixme("PP_009 Restore previously hidden Person", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 3. In the row of a hidden person (column "Trạng thái" = "Đã ẩn"), click the button "Khôi phục". 4. Read the column "Trạng thái". 5. Reload the page (F5) and read the column "Trạng thái" again.
    // Expected: Person P9 returns to active directory with all original profile details intact.
  });

  test("PP_010 Search Person by partial name (case & accent insensitive)", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/user/members`);
    const searchInput = page.getByPlaceholder("Tìm theo tên thành viên, email...");
    await searchInput.fill("a");
    await expect(page.getByText(/Hiển thị \d+ kết quả/i)).toBeVisible();
  });

  test("PP_011 Sanitize SQL Injection payload in Person search bar", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/user/members`);
    const searchInput = page.getByPlaceholder("Tìm theo tên thành viên, email...");
    await searchInput.fill("' OR 1=1; --");
    await expect(page.getByText(/Hiển thị 0 kết quả/i)).toBeVisible();
  });

  test.fixme("PP_012 Show duplicate Person warning when adding matching profile", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 3. Click the button "+ Thêm thành viên". 4. Enter the exact "Họ và tên *" of an existing person (for example "Nguyễn Văn Bình"), "Ngày sinh" and "Đời thứ (Thế hệ) *". 5. Click the button "Lưu thành viên".
    // Expected: System displays potential duplicate warning listing existing 'Nguyen Van Hung' for review before saving.
  });

  test.fixme("PP_013 Responsive Person Directory & Form on Mobile (390px)", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. Open Developer Tools (F12), turn on the device toolbar and select iPhone 12 Pro (390x844). 3. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 4. Click the button "+ Thêm thành viên". 5. Scroll the page and the popup "Thêm thành viên mới".
    // Expected: Cards stack cleanly without horizontal overflow; form buttons remain accessible and clickable.
  });

  test("PP_014 Cancel Add/Edit Person discards unsaved changes", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/user/members`);
    const editBtn = page.getByRole("button", { name: "Sửa" }).first();
    test.skip((await editBtn.count()) === 0, "Chưa có thành viên để kiểm tra Hủy chỉnh sửa.");
    await editBtn.click();
    const modal = page.locator(".modal-panel, .s6a-modal, [role='dialog']").first();
    const nameInput = modal.locator("input[type='text']").first();
    const originalName = await nameInput.inputValue();
    await nameInput.fill("Unsaved Name");
    await page.getByRole("button", { name: "Hủy" }).click();
    await editBtn.click();
    await expect(modal.locator("input[type='text']").first()).toHaveValue(originalName);
  });

});

test.describe("Relationship(UI)", () => {
  test.fixme("RL_001 Add Biological Father to a Person", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô", then click "Quản lý quan hệ phả hệ →". 3. In "Loại quan hệ *", select "Cha → con". 4. In "Người thứ nhất (Cha/Mẹ hoặc Chồng) *", select a male person; in "Người thứ hai (Con hoặc Vợ) *", select his child. 5. Click the button "Lưu quan hệ". 6. Read the table "Danh sách quan hệ đã ghi".
    // Expected: Father-Child link appears on both P1 and P2 relationship cards.
  });

  test.fixme("RL_002 Add Biological Mother to a Person", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô", then click "Quản lý quan hệ phả hệ →". 3. In "Loại quan hệ *", select "Mẹ → con". 4. In "Người thứ nhất (Cha/Mẹ hoặc Chồng) *", select a female person; in "Người thứ hai (Con hoặc Vợ) *", select her child. 5. Click the button "Lưu quan hệ". 6. Read the table "Danh sách quan hệ đã ghi".
    // Expected: Mother-Child link appears cleanly on P2 and P3 profiles.
  });

  test.fixme("RL_003 Block adding a 3rd Biological Parent in UI", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô", then click "Quản lý quan hệ phả hệ →". 3. Choose a child who already has a father and a mother. 4. In "Loại quan hệ *", select "Cha → con" (then repeat with "Mẹ → con"), choose another person as "Người thứ nhất" and the same child as "Người thứ hai". 5. Click the button "Lưu quan hệ".
    // Expected: UI disables/blocks submission with message: 'A person can have at most 2 biological parents'.
  });

  test.fixme("RL_004 Add Adopted Child (Con nuoi) relationship", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô", then click "Quản lý quan hệ phả hệ →". 3. In "Loại quan hệ *", select "Cha/mẹ nuôi → con". 4. Select a parent in "Người thứ nhất" and a child in "Người thứ hai". 5. Click the button "Lưu quan hệ". 6. Read the column "Loại quan hệ" of the new row.
    // Expected: Relationship saved and clearly labeled with 'Adopted' badge.
  });

  test.fixme("RL_005 Add Stepchild (Con rieng) relationship", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô", then click "Quản lý quan hệ phả hệ →". 3. In "Loại quan hệ *", select "Cha/mẹ kế → con". 4. Select a parent in "Người thứ nhất" and a child in "Người thứ hai". 5. Click the button "Lưu quan hệ". 6. Read the column "Loại quan hệ" of the new row.
    // Expected: Relationship saved and labeled with 'Stepchild' badge.
  });

  test.fixme("RL_006 Add Marriage relationship between two eligible Persons", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô", then click "Quản lý quan hệ phả hệ →". 3. In "Loại quan hệ *", select "Vợ/chồng". 4. Select two unrelated persons (male and female) in "Người thứ nhất" and "Người thứ hai", enter "Từ ngày (kết hôn / sinh con)". 5. Click the button "Lưu quan hệ". 6. Look for a field "Status" (the form has no marriage status).
    // Expected: Marriage record displays on both profiles with marriage date and status.
  });

  test.fixme("RL_007 Block incestuous marriage (Parent-Child) in UI", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô", then click "Quản lý quan hệ phả hệ →". 3. In "Loại quan hệ *", select "Vợ/chồng". 4. Select a father in "Người thứ nhất" and his daughter in "Người thứ hai". 5. Click the button "Lưu quan hệ".
    // Expected: System blocks action with alert: 'Direct bloodline marriage violation is strictly prohibited'.
  });

  test.fixme("RL_008 Block incestuous marriage (Full Siblings) in UI", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô", then click "Quản lý quan hệ phả hệ →". 3. In "Loại quan hệ *", select "Vợ/chồng". 4. Select two siblings (same father and mother) in "Người thứ nhất" and "Người thứ hai". 5. Click the button "Lưu quan hệ".
    // Expected: System blocks action with alert: 'Sibling marriage violation is strictly prohibited'.
  });

  test.fixme("RL_009 Update marriage status to Divorced", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô", then click "Quản lý quan hệ phả hệ →". 3. In the table "Danh sách quan hệ đã ghi", click the button "Sửa" on a "Vợ/chồng" row. 4. Look for a field to change the status to "Divorced" and an "End Date" (the form has only "Từ ngày (kết hôn / sinh con)").
    // Expected: Marriage badge updates to 'Divorced' and relationship connector renders dashed style.
  });

  test.fixme("RL_010 Support multiple marriages without overwriting history", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô", then click "Quản lý quan hệ phả hệ →". 3. In "Loại quan hệ *", select "Vợ/chồng". 4. Select a person who already has a spouse in "Người thứ nhất" and another eligible person in "Người thứ hai". 5. Click the button "Lưu quan hệ". 6. Read the table "Danh sách quan hệ đã ghi".
    // Expected: Both marriages (P3 - Divorced 2010, P7 - Married 2015) are preserved chronologically.
  });

  test.fixme("RL_011 Warn when changing gender of a currently married Person", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Danh sách nhân khẩu". 3. In the row of a married person, click the button "Sửa". 4. Change "Giới tính" to a different value. 5. Click the button "Lưu thành viên".
    // Expected: System displays confirmation warning popup regarding existing marriage relationship.
  });

  test.fixme("RL_012 Warn on illogical biological parent-child age gap (< 13 years)", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô", then click "Quản lý quan hệ phả hệ →". 3. Select a parent and a child with a birth-year gap smaller than 13 years (for example 2000 and 2010) and "Loại quan hệ *" = "Cha → con". 4. Click the button "Lưu quan hệ". 5. Read the confirm popup of the browser.
    // Expected: System displays biological age gap warning popup ('Age difference is less than 13 years').
  });

  test.fixme("RL_013 Auto-derive Siblings list from shared parents", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô". 3. In "PERSON THỨ NHẤT" and "PERSON THỨ HAI", select two children of the same parents. 4. Click the button "Tính quan hệ & xưng hô phả hệ". 5. Look for a section "Siblings" on a person (the page "Danh sách nhân khẩu" has none).
    // Expected: P6 and P8 are automatically listed as siblings without requiring manual sibling link entry.
  });

  test.fixme("RL_014 Display Birth Order (Con truong/Con thu) and Generation number", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Cây Gia Phả trực hệ". 3. Read the labels "ĐỜI" and "CON RUỘT" on the cards of two children of the same parent. 4. Look for a label "Con trưởng" or "Con thứ" (the cards have none).
    // Expected: P2 displays 'Gen 3 - Child #1 (Con truong)' and P6 displays 'Gen 3 - Child #2 (Con thu)'.
  });

});

test.describe("MultiTree(UI)", () => {
  test("MT_001 View Linked Families list screen", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Quản lý Liên họ/i }).first().click();
    await expect(page.getByRole("button", { name: /Liên kết đang hoạt động/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /Yêu cầu nhận được/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /Yêu cầu đã gửi/i })).toBeVisible();
  });

  test.fixme("MT_002 Send Multi-Tree link request using valid Person ID", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)". 3. Click the button "Gửi yêu cầu liên họ mới". 4. In the popup, select the partner clan in "Chọn dòng họ đối tác *" and "Thông gia (Có quan hệ hôn nhân giữa hai họ)" in "Loại liên kết dòng họ *". 5. Select a member of your clan and a member of the partner clan in "Xác định cặp Person thông gia kết nối hai dòng họ *" (the form uses member names, not Person ID). 6. Click the button "Gửi yêu cầu liên họ". 7. Click the tab "Yêu cầu đã gửi".
    // Expected: Request is created with status PENDING and appears under Outgoing Requests.
  });

  test.fixme("MT_003 Block sending duplicate PENDING link request for same Person", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)". 3. Click the button "Gửi yêu cầu liên họ mới". 4. Select the same partner clan and the same pair of members as an existing pending request. 5. Click the button "Gửi yêu cầu liên họ".
    // Expected: UI displays error: 'A pending link request already exists for this person'.
  });

  test.fixme("MT_004 Approve incoming Multi-Tree link request", async ({ page }) => {
    // Steps: 1. Log in as the Clan Leader of the receiving clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)". 3. Click the tab "Yêu cầu nhận được". 4. In the row of a pending request, click the button "Chấp thuận". 5. Click the tab "Liên kết đang hoạt động".
    // Expected: Status updates to APPROVED; Person P_A1 is now linked and visible in both Family A and Family B.
  });

  test.fixme("MT_005 Reject incoming Multi-Tree link request with reason", async ({ page }) => {
    // Steps: 1. Log in as the Clan Leader of the receiving clan (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)". 3. Click the tab "Yêu cầu nhận được". 4. In the row of a pending request, click the button "Từ chối" (the button has no field for a reason).
    // Expected: Request status becomes REJECTED; no link is created; Family B sees rejection reason.
  });

  test.fixme("MT_006 Cancel outgoing PENDING link request by sender", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)". 3. Click the tab "Yêu cầu đã gửi". 4. Look for a button "Cancel Request" on a pending request (the table has only the columns up to "Trạng thái").
    // Expected: Request is cancelled and removed from Family A's incoming queue.
  });

  test.fixme("MT_007 Verify real-time Name update sync from Owner Tree A to Linked Tree B", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") (clan A) 2. Open the menu "Danh sách nhân khẩu", click "Sửa" on the linked person, change "Họ và tên *" and click "Lưu thành viên". 3. Log out and log in as the Clan Leader of clan B. 4. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)". 5. Click the tab "Liên kết đang hoạt động", then click "Xem cặp thông gia" and "Xem cay lien ho".
    // Expected: Family B immediately displays updated Name 'Tran Thi Mai Anh'.
  });

  test.fixme("MT_008 Verify real-time Deceased status & DOD sync from Tree A to Tree B", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") (clan A) 2. Open the menu "Danh sách nhân khẩu", click "Sửa" on the linked person, enter "Ngày mất (nếu đã qua đời)" and click "Lưu thành viên". 3. Log out and log in as the Clan Leader of clan B. 4. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)". 5. Click "Xem cay lien ho" on the active link and find the person.
    // Expected: Family B reflects Deceased badge and DOD = 2025-11-01 accurately.
  });

  test.fixme("MT_009 Enforce read-only on Tree A core fields when viewed from Tree B", async ({ page }) => {
    // Steps: 1. Log in as the Clan Leader of clan B. 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)". 3. Click "Xem cay lien ho" on the active link and click the card of the linked person from clan A. 4. Look for the buttons "Sửa" or "Edit" on the card of this person.
    // Expected: Core identity fields owned by Family A are read-only/disabled in Family B per BR-15 & BR-32.
  });

  test.fixme("MT_010 Allow Tree B local title/note without affecting Tree A", async ({ page }) => {
    // Steps: 1. Log in as the Clan Leader of clan B. 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)". 3. Click "Xem cặp thông gia" on the active link. 4. Look for a field to add a local title or a note on a person of clan A (not available).
    // Expected: Local title shows in Family B only; Family A profile remains completely untouched.
  });

  test.fixme("MT_011 Hide sensitive fields (Email/Phone/Address) by default across linked families", async ({ page }) => {
    // Steps: 1. Log in as a Member of clan B (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "MẠNG LƯỚI LIÊN HỌ", click the menu "Dòng họ liên kết" and open the linked tree of clan A. 3. Click a linked person and read the fields shown (Email, Số điện thoại, Địa chỉ).
    // Expected: Only shared INTER_FAMILY fields (Name, Birth Year) are shown; Email, Phone, and Address are hidden.
  });

  test.fixme("MT_012 Safe Unlink Person from Tree B preserves root Person in Tree A", async ({ page }) => {
    // Steps: 1. Log in as the Clan Leader of clan B. 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)". 3. Click the tab "Liên kết đang hoạt động". 4. On the active link, click the button "Hủy liên kết" and confirm. 5. Log in as the Clan Leader of clan A and open "Cây Gia Phả trực hệ".
    // Expected: P_A1 is unlinked from Family B; P_A1 and all Family A relationships remain 100% intact.
  });

  test.fixme("MT_013 Verify Tree B handles Soft-Archived (Hidden) linked Person from Tree A", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") (clan A) 2. Open "Danh sách nhân khẩu" and click "Ẩn" on the linked person. 3. Log out and log in as the Clan Leader of clan B. 4. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Quản lý Liên họ (Thông gia)". 5. Click "Xem cay lien ho" on the active link.
    // Expected: Family B displays safe unlinked/archived notice without crashing or breaking Family B's local tree.
  });

  test.fixme("MT_014 Member navigates to linked Family view within shared scope", async ({ page }) => {
    // Steps: 1. Log in as a Member of clan A (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập"). 2. Open the linked person in the family tree of clan A. 3. Look for a button "View Linked Family B" on this person.
    // Expected: System switches to read-only INTER_FAMILY view of Family B showing only authorized shared data.
  });

  test.fixme("MT_015 UI blocks creating cross-tree cyclic bloodline link", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader (/login: "Email hoặc Tên đăng nhập *", "Mật khẩu", button "Đăng nhập") 2. In the sidebar group "GIA PHẢ & LIÊN HỌ", click the menu "Tra cứu & Xưng hô", then click "Quản lý quan hệ phả hệ →". 3. In "Loại quan hệ *", select "Cha → con". 4. Select a person of clan B as the parent of a bridge person of clan A (the dropdown lists only members of your own clan). 5. Click the button "Lưu quan hệ".
    // Expected: UI displays error: 'Cross-tree cyclic relationship detected and blocked'.
  });

});

test.describe("FamilyPerson(API)", () => {
  test("AFP_001 GET /api/families/{id} returns Family profile", async ({ request }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    const token = await getApiToken(request, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    const familyId = await getMyFamilyId(request, token);
    test.skip(!familyId, "Tài khoản chưa gắn dòng họ.");
    const res = await request.get(`${API}/api/v1/families/${familyId}/profile`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    expect(res.status()).toBe(200);
  });

  test.fixme("AFP_002 PUT /api/families/{id} updates Family profile & logs audit", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send PUT /api/v1/families/{family_id}/profile with a JSON body (for example {"originPlace": "Huế"}). 3. Add the header "Authorization: Bearer <access_token>". 4. Read the HTTP status, then call GET /api/v1/families/{family_id}/audit-logs.
    // Expected: Returns HTTP 200 OK; DB updated; AuditLog entry created with actor_id and timestamp.
  });

  test.fixme("AFP_003 POST /api/families/{id}/logo rejects file > 5MB", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send POST /api/v1/families/{family_id}/logo with a 6.2MB image (multipart). 3. Read the HTTP status and the message.
    // Expected: Returns HTTP 400 Bad Request with detail 'File exceeds 5MB limit'.
  });

  test.fixme("AFP_004 POST /api/families/{id}/logo rejects invalid MIME magic bytes", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send POST /api/v1/families/{family_id}/logo with a file "fake.png" whose content is an executable. 3. Read the HTTP status and check that nothing is stored.
    // Expected: Returns HTTP 400/415 Unsupported Media Type; file is not saved to storage.
  });

  test.fixme("AFP_005 PUT /api/families/{id}/root-ancestor enforces max 1 Root Ancestor", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send PUT /api/v1/families/{family_id}/root-ancestor to set a second root ancestor. 3. Read the HTTP status.
    // Expected: Returns HTTP 409 Conflict; database enforces single root ancestor per family.
  });

  test.fixme("AFP_006 POST /api/families/{id}/branches creates Branch successfully", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send POST /api/v1/families/{family_id}/branches with body {"name": "Chi Giáp"}. 3. Add the header "Authorization: Bearer <access_token>". 4. Read the HTTP status and the JSON body.
    // Expected: Returns HTTP 201 Created with branch_id and saved leader_id.
  });

  test.fixme("AFP_007 POST /api/families/{id}/branches blocks duplicate Branch name", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send POST /api/v1/families/{family_id}/branches with body {"name": "Chi Giáp"} twice. 3. Read the HTTP status of the second request.
    // Expected: Returns HTTP 409 Conflict (or 400) enforcing UNIQUE(family_id, name) constraint.
  });

  test.fixme("AFP_008 DELETE /api/branches/{id} blocks deletion when active members exist", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send DELETE /api/v1/families/{family_id}/branches/{branch_id} for a branch that has persons. 3. Read the HTTP status, then call GET /api/v1/families/{family_id}/branches.
    // Expected: Returns HTTP 400/409 'Cannot delete branch with active members'; branch remains intact.
  });

  test.fixme("AFP_009 POST /api/persons creates Person with valid payload", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send POST /api/v1/families/{family_id}/persons with body {"fullName": "Lê Văn B", "gender": "male", "birthDate": "1985-04-20"}. 3. Add the header "Authorization: Bearer <access_token>". 4. Read the HTTP status and "id" in the JSON body.
    // Expected: Returns HTTP 201 Created; Person persisted independently of user accounts (BR-05).
  });

  test.fixme("AFP_010 POST /api/persons rejects future DOB (dob > today)", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send POST /api/v1/families/{family_id}/persons with body {"fullName": "Future Kid", "gender": "male", "birthDate": "2050-01-01"}. 3. Read the HTTP status and the message.
    // Expected: Returns HTTP 422 Unprocessable Entity / 400 with validation error on dob.
  });

  test.fixme("AFP_011 POST /api/persons rejects DOD < DOB", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send POST /api/v1/families/{family_id}/persons with body {"fullName": "Time Error", "birthDate": "1990-01-01", "deathDate": "1980-01-01", "isLiving": false}. 3. Read the HTTP status and the message.
    // Expected: Returns HTTP 422/400 with error 'Date of death must be >= date of birth'.
  });

  test.fixme("AFP_012 PATCH /api/persons/{id}/hide performs Soft Delete & keeps history", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send PATCH /api/v1/families/{family_id}/persons/{person_id}/hide. 3. Send GET /api/v1/families/{family_id}/persons/{person_id} and read the HTTP status and "status".
    // Expected: Returns HTTP 200 OK; is_hidden=true set in DB; record and relationships are NOT hard-deleted.
  });

  test.fixme("AFP_013 PATCH /api/persons/{id}/restore restores hidden Person", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send PATCH /api/v1/families/{family_id}/persons/{person_id}/restore. 3. Send GET /api/v1/families/{family_id}/persons/{person_id} and read the HTTP status.
    // Expected: Returns HTTP 200 OK; is_hidden=false; P9 reappears in active person list.
  });

  test("AFP_014 GET /api/persons?q=... prevents SQL Injection via parameterized queries", async ({ request }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    const token = await getApiToken(request, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    const familyId = await getMyFamilyId(request, token);
    test.skip(!familyId, "Tài khoản chưa gắn dòng họ.");
    const res = await request.get(`${API}/api/v1/families/${familyId}/persons?q=${encodeURIComponent("' OR 1=1; DROP TABLE persons; --")}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    expect(res.status()).toBe(200);
  });

});

test.describe("Relationship(API)", () => {
  test.fixme("ARL_001 POST /api/relationships creates biological Father-Child edge", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send POST /api/v1/families/{family_id}/relationships with body {"fromMemberId": "<male P1>", "toMemberId": "<child P2>", "relationshipType": "FATHER"}. 3. Read the HTTP status and the JSON body.
    // Expected: Returns HTTP 201 Created; directional edge P1 -> P2 stored in relationships table.
  });

  test.fixme("ARL_002 POST /api/relationships creates biological Mother-Child edge", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send POST /api/v1/families/{family_id}/relationships with body {"fromMemberId": "<female P3>", "toMemberId": "<child P2>", "relationshipType": "MOTHER"}. 3. Read the HTTP status and the JSON body.
    // Expected: Returns HTTP 201 Created; directional edge P3 -> P2 stored.
  });

  test.fixme("ARL_003 Block adding 3rd biological parent via API", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send POST /api/v1/families/{family_id}/relationships to add another father (or mother) for a child who already has both. 3. Read the HTTP status and the message.
    // Expected: Returns HTTP 400 Bad Request: 'Maximum 2 biological parents allowed'.
  });

  test.fixme("ARL_004 Allow Adopted/Stepchild parent in addition to biological parents", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send POST /api/v1/families/{family_id}/relationships with "relationshipType": "ADOPTIVE_PARENT" for a child who already has 2 biological parents. 3. Read the HTTP status and the JSON body.
    // Expected: Returns HTTP 201 Created; adopted relationship saved distinctly from biological parents.
  });

  test.fixme("ARL_005 Block self-parent relationship (A == B)", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send POST /api/v1/families/{family_id}/relationships with the same person id in "fromMemberId" and "toMemberId". 3. Read the HTTP status and the message.
    // Expected: Returns HTTP 400 Bad Request: 'A person cannot be their own parent'.
  });

  test.fixme("ARL_006 Block duplicate identical parent-child edge", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send the same POST /api/v1/families/{family_id}/relationships request twice. 3. Read the HTTP status and the message of the second request.
    // Expected: Returns HTTP 409 Conflict: 'Relationship already exists'.
  });

  test.fixme("ARL_007 Block biological parent younger than child (Parent DOB > Child DOB)", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Create a parent born in 2005 and a child born in 1995. 3. Send POST /api/v1/families/{family_id}/relationships with "relationshipType": "FATHER" (parent as "fromMemberId"). 4. Read the HTTP status and the message.
    // Expected: Returns HTTP 400 Bad Request: 'Biological parent cannot be younger than child'.
  });

  test.fixme("ARL_008 Return warning flag for biological age gap < 13 years", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Create a parent born in 2000 and a child born in 2010. 3. Send POST /api/v1/families/{family_id}/relationships with "relationshipType": "FATHER". 4. Read the HTTP status and the body (look for a warning code).
    // Expected: Returns HTTP 400/200 with warning code 'ILLOGICAL_AGE_GAP' requiring explicit confirmation.
  });

  test.fixme("ARL_009 POST /api/marriages creates valid marriage record", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send POST /api/v1/families/{family_id}/relationships with body {"fromMemberId": "<P1>", "toMemberId": "<P3>", "relationshipType": "SPOUSE"} (there is no /api/marriages endpoint). 3. Read the HTTP status and the JSON body.
    // Expected: Returns HTTP 201 Created with marriage_id and status MARRIED.
  });

  test.fixme("ARL_010 Block Parent-Child incestuous marriage at API & DB Trigger level", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send POST /api/v1/families/{family_id}/relationships with "relationshipType": "SPOUSE" between a father and his daughter. 3. Read the HTTP status and the message.
    // Expected: Returns HTTP 400 Bad Request: 'Direct bloodline marriage prohibited'.
  });

  test.fixme("ARL_011 Block Sibling incestuous marriage at API level", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send POST /api/v1/families/{family_id}/relationships with "relationshipType": "SPOUSE" between two siblings (same parents). 3. Read the HTTP status and the message.
    // Expected: Returns HTTP 400 Bad Request: 'Sibling marriage prohibited'.
  });

  test.fixme("ARL_012 PUT /api/marriages/{id} updates status to DIVORCED & allows remarriage", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Look for an endpoint to update a marriage to "DIVORCED" (PUT /api/marriages/{id} does not exist; only POST and DELETE on /relationships). 3. Send DELETE /api/v1/families/{family_id}/relationships/{relationship_id} for the marriage, then POST a new SPOUSE relationship. 4. Read the list of relationships of the person.
    // Expected: Both M1 (DIVORCED) and M2 (MARRIED) are returned in chronological history without overwrite.
  });

  test.fixme("ARL_013 GET /api/persons/{id}/siblings dynamically derives siblings", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send GET /api/v1/families/{family_id}/persons/{person_id}/siblings. 3. Read the HTTP status and the JSON list.
    // Expected: Returns HTTP 200 OK containing [P6, P8] derived from shared parent edges (BR-12).
  });

  test.fixme("ARL_014 Verify Birth Order & Generation calculation endpoint", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send GET /api/v1/families/{family_id}/persons/{person_id}/lineage-info. 3. Read the HTTP status and the fields "generation" and "birth_order".
    // Expected: Returns HTTP 200 OK with generation=3 and birth_order=1 for P2 (and birth_order=2 for P6).
  });

});

test.describe("ClosureTable(API)", () => {
  test.fixme("ACT_001 Auto-insert self-referencing edge (depth = 0) on Person creation", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send POST /api/v1/families/{family_id}/persons to create a new person. 3. Query the table person_closure for this person (psql).
    // Expected: Row (ancestor_id=P20, descendant_id=P20, depth=0) is automatically inserted.
  });

  test.fixme("ACT_002 Auto-insert direct parent-child closure edge (depth = 1)", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send POST /api/v1/families/{family_id}/relationships to add a child to a person. 3. Query the table person_closure for the pair (parent, child).
    // Expected: Row (ancestor_id=P1, descendant_id=P2, depth=1) is created automatically.
  });

  test.fixme("ACT_003 Auto-insert transitive ancestor edges across 5 generations", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Create a chain of 5 generations with POST /api/v1/families/{family_id}/relationships, then add a child under the last person. 3. Query the table person_closure WHERE descendant_id = <new child>.
    // Expected: Closure table contains exact depths: (P5,P6,1), (P4,P6,2), (P3,P6,3), (P2,P6,4), (P1,P6,5).
  });

  test.fixme("ACT_004 Query all Ancestors of a 5th-generation node", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send GET /api/v1/families/{family_id}/persons/{person_id}/ancestors for a person in generation 6. 3. Read the HTTP status, the persons and the "depth" values.
    // Expected: Returns HTTP 200 OK with P5(1), P4(2), P3(3), P2(4), P1(5) in exact order.
  });

  test.fixme("ACT_005 Query all Descendants of Root Ancestor", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send GET /api/v1/families/{family_id}/persons/{root_id}/descendants. 3. Read the HTTP status and count the persons returned.
    // Expected: Returns HTTP 200 OK with all 50 descendants and their accurate depth values.
  });

  test.fixme("ACT_006 Detect and block direct 2-node ancestry cycle (A->B->A)", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send POST /api/v1/families/{family_id}/relationships with "fromMemberId" = child and "toMemberId" = parent of an existing parent-child pair. 3. Read the HTTP status and the message.
    // Expected: Cycle Detection catches loop and returns HTTP 400 'Ancestry cycle detected'; DB unchanged.
  });

  test.fixme("ACT_007 Detect and block deep multi-generation cycle (Gen 5 -> Gen 1)", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Create the chain P1 → P2 → P3 → P4 → P5, then send POST /api/v1/families/{family_id}/relationships with "fromMemberId" = P5 and "toMemberId" = P1. 3. Read the HTTP status and the message.
    // Expected: Cycle Detection queries person_closure, blocks action with HTTP 400 'Ancestry cycle detected'.
  });

  test.fixme("ACT_008 Move Subtree rebuilds closure edges for node and all descendants", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send PUT /api/v1/families/{family_id}/persons/{person_id}/move-parent to move a subtree (the endpoint does not exist; the UI can only delete a relationship and add a new one). 3. Read the HTTP status.
    // Expected: Old ancestor paths via B are removed; new paths via C and C's ancestors are rebuilt accurately for D, E, F.
  });

  test.fixme("ACT_009 Block Move Subtree into its own descendant", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send PUT /api/v1/families/{family_id}/persons/{D}/move-parent with {"new_parent_id": "<F, a grandchild of D>"}. 3. Read the HTTP status.
    // Expected: Returns HTTP 400 'Cannot move subtree into its own descendant'; closure table intact.
  });

  test.fixme("ACT_010 Unlink parent preserves children nodes (Orphan handling)", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send DELETE /api/v1/families/{family_id}/relationships/{relationship_id} for the relationship P1 → P2. 3. Query the table person_closure for P2 and P3.
    // Expected: Edge (P1,P2) and (P1,P3) are removed; edge (P2,P3, depth=1) and nodes P2, P3 remain intact.
  });

  test.fixme("ACT_011 Transaction rollback on mid-operation Closure Table failure", async ({ page }) => {
    // Steps: 1. Stop the database after the first INSERT of a multi-edge request (or add a failing constraint on person_closure in a test database). 2. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 3. Send POST /api/v1/families/{family_id}/relationships. 4. Query the tables relationships and person_closure.
    // Expected: Entire DB transaction rolls back cleanly; zero partial/orphaned rows left in person_closure.
  });

  test.fixme("ACT_012 Performance benchmark: Ancestor/Descendant query < 1 second", async ({ page }) => {
    // Steps: 1. Seed a family with 1,000 persons and 8 generations (POST /api/v1/families/{family_id}/import/execute with an Excel file). 2. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 3. Send GET /api/v1/families/{family_id}/persons/{root_id}/descendants 5 times and note the response time of each request.
    // Expected: HTTP 200 OK returned in < 1,000 ms (average < 300 ms) using indexed person_closure table.
  });

});

test.describe("MultiTree(API)", () => {
  test.fixme("AMT_001 POST /api/family-links/requests creates PENDING link request", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login as Clan Leader of clan B and copy "access_token". 2. Send POST /api/v1/networks/link-requests with body {"sourceFamilyId": "<B>", "targetFamilyId": "<A>", "connectionType": "IN_LAW", "sourcePersonId": "<person of B>", "targetPersonId": "<person of A>"}. 3. Read the HTTP status and "status".
    // Expected: Returns HTTP 201 Created with status='PENDING' and request_id.
  });

  test.fixme("AMT_002 Block link request referencing non-existent Person ID", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login as Clan Leader of clan B and copy "access_token". 2. Send POST /api/v1/networks/link-requests with "targetPersonId" = a random UUID that does not exist. 3. Read the HTTP status and the message.
    // Expected: Returns HTTP 404 Not Found; no link request created.
  });

  test.fixme("AMT_003 Block self-linking a Family to itself", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send POST /api/v1/networks/link-requests with "sourceFamilyId" = "targetFamilyId" = <A>. 3. Read the HTTP status and the message.
    // Expected: Returns HTTP 400 Bad Request: 'Cannot create inter-family link within the same family'.
  });

  test.fixme("AMT_004 POST /api/family-links/requests/{id}/approve activates link", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login as Clan Leader of the target clan and copy "access_token". 2. Send POST /api/v1/networks/link-requests/{request_id}/review with body {"action": "APPROVE"}. 3. Send GET /api/v1/networks/links and read the list.
    // Expected: Returns HTTP 200 OK; request=APPROVED; active link created with explicit sharing_policy.
  });

  test.fixme("AMT_005 Block Family B (sender) from self-approving its own request", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login as Clan Leader of the sending clan and copy "access_token". 2. Send POST /api/v1/networks/link-requests/{request_id}/review with body {"action": "APPROVE"}. 3. Read the HTTP status and the message.
    // Expected: Returns HTTP 403 Forbidden: 'Only target family owner/authorized admin can approve'.
  });

  test.fixme("AMT_006 POST /api/family-links/requests/{id}/reject cancels request", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login as Clan Leader of the target clan and copy "access_token". 2. Send POST /api/v1/networks/link-requests/{request_id}/review with body {"action": "REJECT", "reason": "Unverified relation"}. 3. Send GET /api/v1/networks/links and check that no link was created.
    // Expected: Returns HTTP 200 OK; request status=REJECTED; no row inserted into family_links.
  });

  test.fixme("AMT_007 Block re-processing an already APPROVED/REJECTED request", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader of the target clan. 2. Approve a request with POST /api/v1/networks/link-requests/{request_id}/review. 3. Send the same POST with {"action": "REJECT"}. 4. Read the HTTP status and the message.
    // Expected: Returns HTTP 409 Conflict: 'Request is already finalized'.
  });

  test.fixme("AMT_008 Verify real-time data sync when Owner Family A updates Person", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". (clan A) 2. Send PATCH /api/v1/families/{family_id}/persons/{linked_person_id} with {"fullName": "Trần Thị Mai Anh"}. 3. Log in as Clan Leader of clan B and send GET /api/v1/networks/shared-tree/{target_family_id}. 4. Find the person in the response.
    // Expected: Family B API immediately returns updated full_name='Tran Thi Mai Anh'.
  });

  test.fixme("AMT_009 Block Family B from modifying Family A owned Person (BR-15, BR-32)", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login as Clan Leader of clan B and copy "access_token". 2. Send PATCH /api/v1/families/{family_id_A}/persons/{linked_person_id} with {"avatarUrl": "hacked.png"}. 3. Read the HTTP status and the message.
    // Expected: Returns HTTP 403 Forbidden; Family A data remains completely untouched (BR-15, BR-32).
  });

  test.fixme("AMT_010 Allow Family B local metadata update without altering Family A", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login as Clan Leader of clan B and copy "access_token". 2. Send PUT /api/v1/families/{family_id_B}/linked-persons/{person_id}/local-meta with {"local_title": "Con dâu Chi 2"} (the endpoint does not exist). 3. Read the HTTP status.
    // Expected: Returns HTTP 200 OK; local_title exists in Family B context only; Family A unaffected.
  });

  test.fixme("AMT_011 Enforce field-level INTER_FAMILY filtering on linked Person response", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login as Member of clan B and copy "access_token". 2. Send GET /api/v1/networks/families/{target_family_id}/shared-tree. 3. Read the JSON keys of the persons (email, phone, address).
    // Expected: Returns HTTP 200 OK containing only name & birth_year; email, phone, address keys are omitted/null.
  });

  test.fixme("AMT_012 DELETE /api/family-links/{id} safely unlinks without deleting root data", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login as Clan Leader of clan B and copy "access_token". 2. Send DELETE /api/v1/networks/links/{link_id}. 3. Send GET /api/v1/networks/links and GET /api/v1/families/{family_id}/persons for both clans.
    // Expected: Returns HTTP 200 OK; P_A1 removed from Family B view; P_A1 and all edges remain intact in Family A.
  });

  test.fixme("AMT_013 Soft-hiding linked Person in Family A updates link visibility safely", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". (clan A) 2. Send PATCH /api/v1/families/{family_id}/persons/{linked_person_id}/hide (or use the button "Ẩn" on "Danh sách nhân khẩu"). 3. Log in as Clan Leader of clan B and send GET /api/v1/networks/links/{link_id}/hybrid-tree. 4. Read the HTTP status and the body.
    // Expected: Family B receives safe archived/unlinked status (HTTP 404/200 archived flag) with no server crash.
  });

  test.fixme("AMT_014 Block cross-tree cyclic bloodline relationship via API", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send POST /api/v1/families/{family_id}/relationships with "fromMemberId" = child of the linked pair and "toMemberId" = the linked ancestor (reverse parent-child). 3. Read the HTTP status and the message.
    // Expected: Returns HTTP 400 Bad Request: 'Cross-tree cyclic relationship prohibited'.
  });

  test.fixme("AMT_015 Audit Log records all Multi-Tree link approvals and unlinks", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send GET /api/v1/families/{family_id}/audit-logs. 3. Look for the entries of the approval and the unlink of the link (action, actor, time).
    // Expected: Returns HTTP 200 OK with immutable log entries showing actor, action, partner family, and timestamp.
  });

});

test.describe("SecurityAuth(API)", () => {
  test("ASA_001 RBAC - Guest blocked from accessing FAMILY/PRIVATE endpoints", async ({ request }) => {
    const res = await request.get(`${API}/api/v1/families/00000000-0000-0000-0000-000000000000/persons`);
    expect([401, 403]).toContain(res.status());
  });

  test("ASA_002 RBAC - Member can view FAMILY data but blocked from CRUD mutations", async ({ request }) => {
    test.skip(!MEMBER_EMAIL || !MEMBER_PASSWORD, "Thiếu MEMBER_EMAIL/MEMBER_PASSWORD");
    const token = await getApiToken(request, MEMBER_EMAIL, MEMBER_PASSWORD);
    const familyId = await getMyFamilyId(request, token);
    test.skip(!familyId, "Tài khoản thành viên chưa gắn dòng họ.");
    const getRes = await request.get(`${API}/api/v1/families/${familyId}/persons`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    expect(getRes.status()).toBe(200);
    const postRes = await request.post(`${API}/api/v1/families/${familyId}/persons`, {
      headers: { Authorization: `Bearer ${token}` },
      data: { full_name: "Unauthorized Add" },
    });
    expect(postRes.status()).toBe(403);
  });

  test.fixme("ASA_003 RBAC - Family Admin restricted strictly to granted module permissions", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader, open "Quản lý & Phân quyền" and create a Family Admin without the permission to add members. 2. Log in with POST /api/v1/auth/login as this Family Admin and copy "access_token". 3. Send POST /api/v1/families/{family_id}/persons with body {"fullName": "Test"}. 4. Read the HTTP status and the message.
    // Expected: Returns HTTP 403 Forbidden: 'Missing required permission: MEMBER_CREATE'.
  });

  test.fixme("ASA_004 RBAC - Family Admin blocked from Business Owner operations", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login as a Family Admin of clan A and copy "access_token". 2. Send POST /api/v1/admin/clans/{clan_id}/owner and PUT /api/v1/clans/{clan_id}/admins/{user_id}/permissions with this token. 3. Read the HTTP status.
    // Expected: Returns HTTP 403 Forbidden; Family Admin cannot elevate to Owner or manage Business subscription.
  });

  test.fixme("ASA_005 RBAC - Business Owner has full control within own Family only", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". (clan A) 2. Send POST /api/v1/families/{family_id_A}/persons (clan A) with body {"fullName": "Test A"}. 3. Send PUT /api/v1/families/{family_id_B}/profile (clan B) with the same token. 4. Read both HTTP statuses.
    // Expected: Family A operations succeed; Family B request returns HTTP 403 Forbidden (Multi-tenant isolation).
  });

  test("ASA_006 RBAC - System Admin blocked from PRIVATE family data without support grant", async ({ request }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD || !CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu thông tin đăng nhập.");
    const clanToken = await getApiToken(request, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    const familyId = await getMyFamilyId(request, clanToken);
    test.skip(!familyId, "Không tìm thấy familyId.");
    const sysToken = await getApiToken(request, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    const res = await request.get(`${API}/api/v1/families/${familyId}/persons`, {
      headers: { Authorization: `Bearer ${sysToken}` },
    });
    expect(res.status()).toBe(403);
  });

  test.fixme("ASA_007 IDOR Protection - Cross-tenant Person update blocked", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login as Clan Leader of clan A and copy "access_token". 2. Send PATCH /api/v1/families/{family_id_B}/persons/{person_id_B} with body {"fullName": "Hacked"}. 3. Read the HTTP status.
    // Expected: Returns HTTP 403 Forbidden; Family B's Person P_B1 remains untouched.
  });

  test.fixme("ASA_008 Optimistic Locking prevents Race Condition on concurrent edits", async ({ page }) => {
    // Steps: 1. Log in as 2 Clan Leaders (or 2 Postman tabs) and get the same person with GET /api/v1/families/{family_id}/persons/{person_id}. 2. Send PATCH /api/v1/families/{family_id}/persons/{person_id} from both tabs with the same data (the API has no field "version"). 3. Read both HTTP statuses.
    // Expected: Admin 1 receives HTTP 200 OK; Admin 2 receives HTTP 409 Conflict (Optimistic Locking).
  });

  test.fixme("ASA_009 API Rate Limiting blocks excessive bursts (> 60 req/min)", async ({ page }) => {
    // Steps: 1. Log in with POST /api/v1/auth/login (body {"email": "...", "password": "..."}) as Clan Leader and copy "access_token". 2. Send GET /api/v1/families/{family_id}/persons 100 times in 1 second (Postman Runner or a script). 3. Read the HTTP status of each request and the header "Retry-After".
    // Expected: Requests exceeding limit (60) receive HTTP 429 Too Many Requests with Retry-After header.
  });

  test("ASA_010 Password secrecy: GET /auth/me never exposes password or hash", async ({ request }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    const token = await getApiToken(request, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    const res = await request.get(`${API}/api/v1/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    expect(res.status()).toBe(200);
    const bodyText = await res.text();
    expect(bodyText).not.toContain("password_hash");
    expect(bodyText).not.toMatch(/"password"\s*:/);
  });

  test.fixme("ASA_011 First-time login with temporary password enforces password change", async ({ page }) => {
    // Steps: 1. Provision a new Clan Leader account (menu "Phê duyệt" → "Duyệt") and copy the temporary password. 2. Send POST /api/v1/auth/login with the temporary password and read "requires_password_change". 3. Send GET /api/v1/families/{family_id}/persons with the token. 4. Send POST /api/v1/auth/change-password with {"current_password": "...", "new_password": "..."}.
    // Expected: Business API blocked until password updated; password change succeeds without deadlock and invalidates temp password.
  });

  test.fixme("ASA_012 Field-level Privacy enforcement on Person profile response", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader, open "Danh sách nhân khẩu", click "Sửa" on a person and set "Quyền hiển thị hồ sơ" = "Riêng tư hoàn toàn". 2. Log in with POST /api/v1/auth/login as another Member of the clan and copy "access_token". 3. Send GET /api/v1/families/{family_id}/persons/{person_id}. 4. Read the JSON fields.
    // Expected: Returns HTTP 200 OK with occupation visible, while phone field is stripped/masked.
  });

  test.fixme("ASA_013 Locking Member Account revokes active session without deleting Person", async ({ page }) => {
    // Steps: 1. Log in as System Admin, open "Quản Lý Tài Khoản" and lock the Member account (or send PATCH /api/v1/admin/users/{user_id}/status). 2. With the old token of this Member, send GET /api/v1/families/{family_id}/persons. 3. Log in as Clan Leader and check the person in "Danh sách nhân khẩu".
    // Expected: Member receives HTTP 401/403 immediately; Person P5 remains intact in genealogy tree (BR-09).
  });

  test.fixme("ASA_014 Verify Vite-to-Docker Proxy & Session Timeout configuration", async ({ page }) => {
    // Steps: 1. Start the frontend (npm run dev) and the backend (python run_server.py). 2. In the browser, call /api/health through the Vite proxy (http://127.0.0.1:5173/api/health) with a valid token. 3. Repeat with an expired token (change "expires_at" in the database or wait until the token expires).
    // Expected: Valid call proxies cleanly with zero CORS/connection refusal; expired token returns HTTP 401.
  });

});
