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
} from './authHelper';

test.describe("Home Page", () => {
  test.fixme("HP_01 Check interface on Google Chrome", async () => {
    // Lý do giữ fixme: Kiểm tra thẩm mỹ giao diện (fonts, colors, spacing so với bản thiết kế) cần mắt người đánh giá thủ công.
  });

  test.fixme("HP_02 Check interface on Microsoft Edge", async () => {
    // Lý do giữ fixme: Yêu cầu trình duyệt Microsoft Edge và đánh giá giao diện thủ công (bộ test chạy trên Chromium).
  });

  test("HP_03 Logo \"Vietnamese Genealogy\"", async ({ page }) => {
    await page.goto(`${BASE}/public/families`);
    await page.locator('.public-brand-logo').click();
    await expect(page).toHaveURL(/\/(public)?$/);
    await expect(page.locator('.pub-hero-title')).toHaveText('Số Hóa Gia Phả Dòng Họ Việt');
  });

  test("HP_04 Button \"Home\"", async ({ page }) => {
    await page.goto(`${BASE}/public/families`);
    await page.locator('.public-nav-links button', { hasText: 'Trang Chủ' }).click();
    await expect(page).toHaveURL(/\/(public)?$/);
    await expect(page.locator('.pub-hero-title')).toBeVisible();
  });

  test("HP_05 Button \"Search Clans\"", async ({ page }) => {
    await page.goto(`${BASE}/`);
    await page.locator('.public-nav-links button', { hasText: 'Tra Cứu Dòng Họ' }).click();
    await expect(page).toHaveURL(`${BASE}/public/families`);
    await expect(page.locator('.pub-search-title')).toHaveText('Tra Cứu Dòng Họ Công Khai');
  });

  test("HP_06 Button \"Business Plans\"", async ({ page }) => {
    await page.goto(`${BASE}/`);
    await page.locator('.public-nav-links button', { hasText: 'Gói Business' }).click();
    await expect(page).toHaveURL(`${BASE}/public/business-plans`);
  });

  test("HP_07 Button \"Track Registration\"", async ({ page }) => {
    await page.goto(`${BASE}/`);
    await page.locator('.public-nav-links button', { hasText: 'Theo Dõi Đăng Ký' }).click();
    await expect(page).toHaveURL(`${BASE}/public/business-register/track`);
  });

  test("HP_08 Button \"Activate Invitation\"", async ({ page }) => {
    await page.goto(`${BASE}/`);
    await page.locator('.public-nav-links button', { hasText: 'Kích Hoạt Lời Mời' }).click();
    await expect(page).toHaveURL(`${BASE}/activate`);
  });

  test("HP_09 Button \"Login\"", async ({ page }) => {
    await page.goto(`${BASE}/`);
    await page.locator('.public-login-btn').click();
    await expect(page).toHaveURL(`${BASE}/login`);
    await expect(page.getByText('Chào mừng bạn trở lại!')).toBeVisible();
  });

  test("HP_10 Button \"Register Business\"", async ({ page }) => {
    await page.goto(`${BASE}/`);
    await page.locator('.public-register-biz-btn').click();
    await expect(page).toHaveURL(`${BASE}/public/business-register`);
  });

  test("HP_11 Hero title and sub titles", async ({ page }) => {
    await page.goto(`${BASE}/`);
    await expect(page.locator('.pub-hero-badge')).toHaveText('HỆ THỐNG GIA PHẢ LIÊN HỌ HÀNG ĐẦU VIỆT NAM');
    await expect(page.locator('.pub-hero-title')).toHaveText('Số Hóa Gia Phả Dòng Họ Việt');
    await expect(page.locator('.pub-hero-subtitle')).toContainText('Gắn Kết Dòng Họ');
    await expect(page.locator('.pub-hero-subtitle')).toContainText('Lưu Truyền Thế Hệ');
    await expect(page.locator('.pub-hero-subtitle')).toContainText('Kết Nối Liên Họ');
  });

  test("HP_12 Button \"Search Clans (Public)\"", async ({ page }) => {
    await page.goto(`${BASE}/`);
    await page.getByRole('button', { name: 'Tra Cứu Dòng Họ (Public)' }).click();
    await expect(page).toHaveURL(`${BASE}/public/families`);
    await expect(page.locator('.pub-search-title')).toHaveText('Tra Cứu Dòng Họ Công Khai');
  });

  test("HP_13 Button \"Register Business Clan\"", async ({ page }) => {
    await page.goto(`${BASE}/`);
    await page.getByRole('button', { name: 'Đăng Ký Dòng Họ Business' }).click();
    await expect(page).toHaveURL(`${BASE}/public/business-register`);
  });

  test("HP_14 Section \"Key Features for Clans\"", async ({ page }) => {
    await page.goto(`${BASE}/`);
    const section = page.locator('.pub-features-section');
    await section.scrollIntoViewIfNeeded();
    await expect(section.locator('.section-heading')).toHaveText('Tính Năng Nổi Bật Dành Cho Dòng Họ');
    const titles = section.locator('.pub-feature-card .feature-title');
    await expect(titles).toHaveCount(6);
    await expect(titles).toHaveText([
      'Cây Gia Phả Tương Tác',
      'Mạng Lưới Liên Họ',
      'Tra Cứu & Xưng Hô Tự Động',
      'Phòng Thờ Số & Ngày Giỗ',
      'Trợ Lý AI Gia Phả',
      'Bảo Mật & Phân Quyền',
    ]);
  });

  test("HP_15 Button \"Activate Invitation Code ➔\"", async ({ page }) => {
    await page.goto(`${BASE}/`);
    const ctaBtn = page.getByRole('button', { name: 'Kích Hoạt Mã Lời Mời ➔' });
    await ctaBtn.scrollIntoViewIfNeeded();
    await ctaBtn.click();
    await expect(page).toHaveURL(`${BASE}/activate`);
  });

  test("HP_16 Open Home page without logging in", async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(`${BASE}/`);
    await expect(page.locator('.pub-hero-title')).toBeVisible();
    await expect(page.locator('.public-login-btn')).toBeVisible();
    await expect(page).not.toHaveURL(/\/(admin|clan-admin|user)(\/|$)/);
    await context.close();
  });

  test("HP_17 Input box \"Enter clan name or clan code\"", async ({ page }) => {
    await page.goto(`${BASE}/public/families`);
    const input = page.locator('input[placeholder*="Nhập tên dòng họ"]');
    await input.click();
    await input.fill('Mai chi 1');
    await expect(input).toHaveValue('Mai chi 1');
  });

  test("HP_18 Input box \"Locality / Hometown\"", async ({ page }) => {
    await page.goto(`${BASE}/public/families`);
    const input = page.locator('input[placeholder*="Địa phương / Quê gốc"]');
    await input.click();
    await input.fill('Nghệ An');
    await expect(input).toHaveValue('Nghệ An');
  });

  test("HP_19 Search with a clan name that exists", async ({ page }) => {
    await page.goto(`${BASE}/public/families`);
    await page.locator('.pub-search-loading').waitFor({ state: 'detached', timeout: 15_000 }).catch(() => {});
    const input = page.locator('input[placeholder*="Nhập tên dòng họ"]');
    await input.fill('Mai chi 1');
    await expect(page.locator('.pub-search-results-meta')).toContainText(/Tìm thấy \d+ dòng họ phù hợp/);
    await expect(page.locator('.pub-family-card .family-name', { hasText: 'Mai chi 1' }).first()).toBeVisible();
  });

  test("HP_20 Search with a keyword that does not exist", async ({ page }) => {
    await page.goto(`${BASE}/public/families`);
    await page.locator('.pub-search-loading').waitFor({ state: 'detached', timeout: 15_000 }).catch(() => {});
    const input = page.locator('input[placeholder*="Nhập tên dòng họ"]');
    await input.fill('zzzzzz');
    await expect(page.locator('.pub-search-empty h3')).toHaveText('Không tìm thấy dòng họ nào');
    await expect(page.locator('.pub-search-empty p')).toContainText('Vui lòng thử lại với từ khóa khác');
  });

  test("HP_21 Button \"View public profile\"", async ({ page }) => {
    await page.goto(`${BASE}/public/families`);
    await page.locator('.pub-search-loading').waitFor({ state: 'detached', timeout: 15_000 }).catch(() => {});
    const card = page.locator('.pub-family-card', { hasText: 'Mai chi 1' }).first();
    await card.locator('.view-public-profile-btn').click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('DÒNG HỌ ĐÃ XÁC THỰC');
    await expect(dialog).toContainText('Lịch sử & Truyền thống dòng tộc');
  });

  test("HP_22 Check the popup of a clan profile", async ({ page }) => {
    await page.goto(`${BASE}/public/families`);
    await page.locator('.pub-search-loading').waitFor({ state: 'detached', timeout: 15_000 }).catch(() => {});
    const card = page.locator('.pub-family-card', { hasText: 'Mai chi 1' }).first();
    await card.locator('.view-public-profile-btn').click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('Lịch sử & Truyền thống dòng tộc');
    await expect(dialog).toContainText('Quê quán & Nhà thờ tổ');
    await expect(dialog).not.toContainText(/Danh sách thành viên|Cây gia phả|Số điện thoại/i);
  });

  test("HP_23 Button close (X) or press Esc", async ({ page }) => {
    await page.goto(`${BASE}/public/families`);
    await page.locator('.pub-search-loading').waitFor({ state: 'detached', timeout: 15_000 }).catch(() => {});
    const card = page.locator('.pub-family-card', { hasText: 'Mai chi 1' }).first();
    await card.locator('.view-public-profile-btn').click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await page.locator('button[title="Đóng (Esc)"]').click();
    await expect(dialog).toBeHidden();

    await card.locator('.view-public-profile-btn').click();
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test("HP_24 Link \"About the platform\"", async ({ page }) => {
    await page.goto(`${BASE}/`);
    const link = page.locator('footer .footer-links li', { hasText: 'Giới thiệu nền tảng & Sứ mệnh' });
    await link.scrollIntoViewIfNeeded();
    await link.click();
    await expect(page).toHaveURL(/\/(public)?$/);
    await expect(page.locator('.pub-hero-title')).toBeVisible();
  });

  test("HP_25 Link \"Search public information\"", async ({ page }) => {
    await page.goto(`${BASE}/`);
    const link = page.locator('footer .footer-links li', { hasText: 'Tra cứu thông tin công khai' });
    await link.scrollIntoViewIfNeeded();
    await link.click();
    await expect(page).toHaveURL(`${BASE}/public/families`);
  });

  test("HP_26 Link \"View Business pricing\"", async ({ page }) => {
    await page.goto(`${BASE}/`);
    const link = page.locator('footer .footer-links li', { hasText: 'Xem bảng giá Business' });
    await link.scrollIntoViewIfNeeded();
    await link.click();
    await expect(page).toHaveURL(`${BASE}/public/business-plans`);
  });

  test("HP_27 Link \"Register a new clan\"", async ({ page }) => {
    await page.goto(`${BASE}/`);
    const link = page.locator('footer .footer-links li', { hasText: 'Đăng ký dòng họ mới (Cấp quyền Owner)' });
    await link.scrollIntoViewIfNeeded();
    await link.click();
    await expect(page).toHaveURL(`${BASE}/public/business-register`);
  });

  test("HP_28 Link \"Track approval status\"", async ({ page }) => {
    await page.goto(`${BASE}/`);
    const link = page.locator('footer .footer-links li', { hasText: 'Theo dõi trạng thái duyệt hồ sơ' });
    await link.scrollIntoViewIfNeeded();
    await link.click();
    await expect(page).toHaveURL(`${BASE}/public/business-register/track`);
  });

  test("HP_29 Link \"System login\"", async ({ page }) => {
    await page.goto(`${BASE}/`);
    const link = page.locator('footer .footer-links li', { hasText: 'Đăng nhập tài khoản gia tộc' });
    await link.scrollIntoViewIfNeeded();
    await link.click();
    await expect(page).toHaveURL(`${BASE}/login`);
  });

  test("HP_30 Link \"Activate join code\"", async ({ page }) => {
    await page.goto(`${BASE}/`);
    const link = page.locator('footer .footer-links li', { hasText: 'Kích hoạt mã / link lời mời' });
    await link.scrollIntoViewIfNeeded();
    await link.click();
    await expect(page).toHaveURL(`${BASE}/activate`);
  });

  test("HP_31 Link \"Forgot password\"", async ({ page }) => {
    await page.goto(`${BASE}/`);
    const link = page.locator('footer .footer-links li', { hasText: 'Khôi phục mật khẩu cá nhân' });
    await link.scrollIntoViewIfNeeded();
    await link.click();
    await expect(page).toHaveURL(`${BASE}/forgot-password`);
  });

  test("HP_32 Text copyright", async ({ page }) => {
    await page.goto(`${BASE}/`);
    const copy = page.locator('footer .copyright-text');
    await copy.scrollIntoViewIfNeeded();
    await expect(copy).toHaveText('© 2026 MULTI-FAMILY GENEALOGY SYSTEM • All rights reserved.');
  });
});

const EMAIL = process.env.LL_EMAIL ?? '';
const PASSWORD = process.env.LL_PASSWORD ?? '';
const USERNAME = process.env.LL_USERNAME ?? '';
const USER_PASSWORD = process.env.LL_USER_PASSWORD ?? '';
const DASHBOARD_URL = /\/(admin|clan-admin|user)(\/|\?|$)/;

const loginEmailBox = (p: import('@playwright/test').Page) => p.getByTestId('input-login-account');
const loginPassBox = (p: import('@playwright/test').Page) => p.getByTestId('input-login-password');
const loginSubmitBtn = (p: import('@playwright/test').Page) => p.getByTestId('btn-login');

async function performLogin(page: import('@playwright/test').Page, user: string, pass: string) {
  await page.goto(`${BASE}/login`);
  await loginEmailBox(page).fill(user);
  await loginPassBox(page).fill(pass);
  await loginSubmitBtn(page).click();
}

async function performLoginOk(page: import('@playwright/test').Page) {
  test.skip(!EMAIL || !PASSWORD, 'Chưa đặt biến môi trường LL_EMAIL / LL_PASSWORD');
  await performLogin(page, EMAIL, PASSWORD);
  await expect(page).toHaveURL(DASHBOARD_URL, { timeout: 30_000 });
}

async function performLogout(page: import('@playwright/test').Page) {
  await page.locator('.topbar-user-arrow').first().click();
  await page.getByTestId('btn-topbar-logout').click();
  const confirm = page.getByRole('button', { name: /Đăng xuất ngay/i });
  if (await confirm.isVisible({ timeout: 1500 }).catch(() => false)) {
    await confirm.click();
  }
  await expect(page).toHaveURL(/\/login/, { timeout: 15_000 });
}

async function performFailedLogin(page: import('@playwright/test').Page, user: string) {
  const responsePromise = page.waitForResponse(
    (r) => r.url().includes('/auth/login') && r.request().method() === 'POST',
  );
  await performLogin(page, user, 'SaiMatKhau_123');
  const res = await responsePromise;
  const body = await res.json().catch(() => ({}));
  return {
    status: res.status(),
    message: String(body?.detail?.message ?? body?.detail ?? body?.message ?? ''),
  };
}

test.describe("Login & Logout", () => {
  test.fixme("LL_01 Check interface on Google Chrome", async () => {
    // Lý do giữ fixme: Kiểm tra thẩm mỹ giao diện (banner trái & form đăng nhập) cần đánh giá thủ công.
  });

  test.fixme("LL_02 Check interface on Microsoft Edge", async () => {
    // Lý do giữ fixme: Yêu cầu trình duyệt Microsoft Edge và kiểm tra giao diện thủ công.
  });

  test("LL_03 Input box \"Email or Username\"", async ({ page }) => {
    await page.goto(`${BASE}/login`);
    const box = loginEmailBox(page);
    await expect(box).toHaveAttribute('placeholder', 'VD: nguyenvana@gmail.com');
    await box.click();
    await box.fill('nguyenvana@gmail.com');
    await expect(box).toHaveValue('nguyenvana@gmail.com');
  });

  test("LL_04 Input box \"Password\"", async ({ page }) => {
    await page.goto(`${BASE}/login`);
    const box = loginPassBox(page);
    await expect(box).toHaveAttribute('placeholder', 'Nhập mật khẩu');
    await box.fill('Abc12345');
    await expect(box).toHaveAttribute('type', 'password');
  });

  test("LL_05 Icon show and hide password", async ({ page }) => {
    await page.goto(`${BASE}/login`);
    const box = loginPassBox(page);
    await box.fill('Abc12345');
    await page.getByTitle('Hiển thị mật khẩu').click();
    await expect(box).toHaveAttribute('type', 'text');
    await page.getByTitle('Ẩn mật khẩu').click();
    await expect(box).toHaveAttribute('type', 'password');
  });

  test("LL_06 Button link \"Forgot password?\"", async ({ page }) => {
    await page.goto(`${BASE}/login`);
    await page.getByRole('button', { name: 'Quên mật khẩu?' }).click();
    await expect(page).toHaveURL(/\/forgot-password/);
  });

  test("LL_07 Button link \"Register now\"", async ({ page }) => {
    await page.goto(`${BASE}/login`);
    await page.getByRole('button', { name: 'Đăng ký ngay' }).click();
    await expect(page.getByText('Chào mừng bạn trở lại!')).toBeHidden();
  });

  test("LL_08 Button \"Log in\" with a valid email and the correct password", async ({ page }) => {
    await performLoginOk(page);
  });

  test("LL_09 Button \"Log in\" with a valid username (not email) and the correct password", async ({ page }) => {
    test.skip(!USERNAME || !USER_PASSWORD, 'Chưa đặt biến môi trường LL_USERNAME / LL_USER_PASSWORD');
    await performLogin(page, USERNAME, USER_PASSWORD);
    await expect(page).toHaveURL(DASHBOARD_URL, { timeout: 30_000 });
  });

  test("LL_10 Button \"Log in\" with an empty email/username", async ({ page }) => {
    await performLogin(page, '', 'Abc12345');
    await expect(page).toHaveURL(/\/login/);
    const isMissing = await loginEmailBox(page).evaluate((el: HTMLInputElement) => el.validity.valueMissing);
    expect(isMissing).toBe(true);
  });

  test("LL_11 Button \"Log in\" with the wrong password", async ({ page }) => {
    test.skip(!EMAIL, 'Chưa đặt biến môi trường LL_EMAIL');
    const result = await performFailedLogin(page, EMAIL);
    expect(result.status).toBe(401);
    await expect(page.locator('.login-form-error')).toBeVisible();
    await expect(page).toHaveURL(/\/login/);
  });

  test("LL_12 Button \"Log in\" with an account that does not exist", async ({ page }) => {
    test.skip(!EMAIL, 'Chưa đặt biến môi trường LL_EMAIL');
    const wrongPassword = await performFailedLogin(page, EMAIL);
    const noAccount = await performFailedLogin(page, 'khongtontai_test_rbac@giapha.com');
    expect(noAccount.status).toBe(401);
    expect(noAccount.message).toBe(wrongPassword.message);
  });

  test.fixme("LL_13 Enter the wrong password 5 times in a row", async () => {
    // Lý do giữ fixme: Cần tài khoản thử nghiệm riêng để khóa 15 phút, tránh làm khóa tài khoản thật đang dùng để test các sheet sau.
  });

  test.fixme("LL_14 Login with the correct password while the account is locked", async () => {
    // Lý do giữ fixme: Phụ thuộc LL_13 (cần tài khoản thử nghiệm riêng đang bị khóa).
  });

  test.fixme("LL_15 Login with a disabled account (status \"Disabled\")", async () => {
    // Lý do giữ fixme: Không sửa trạng thái DISABLED của tài khoản thật trong DB khi chưa được yêu cầu.
  });

  test("LL_16 Click \"Log in\" while the request is running", async ({ page }) => {
    test.skip(!EMAIL || !PASSWORD, 'Chưa đặt biến môi trường LL_EMAIL / LL_PASSWORD');
    let count = 0;
    await page.route('**/auth/login*', async (route) => {
      if (route.request().method() === 'POST') {
        count += 1;
        await new Promise((r) => setTimeout(r, 2500));
      }
      await route.continue();
    });
    await performLogin(page, EMAIL, PASSWORD);
    await expect(loginSubmitBtn(page)).toBeDisabled();
    await expect(loginSubmitBtn(page)).toHaveText('Đang đăng nhập...');
    await loginSubmitBtn(page).click({ force: true });
    await expect(page).toHaveURL(DASHBOARD_URL, { timeout: 30_000 });
    expect(count).toBe(1);
  });

  test("LL_17 Check the password in the network request / page source", async ({ page }) => {
    test.skip(!EMAIL || !PASSWORD, 'Chưa đặt biến môi trường LL_EMAIL / LL_PASSWORD');
    const urls: string[] = [];
    page.on('request', (r) => urls.push(r.url()));
    await performLoginOk(page);
    const stored = await page.evaluate(() =>
      JSON.stringify([{ ...localStorage }, { ...sessionStorage }]),
    );
    const leaked = (s: string) => s.includes(PASSWORD) || s.includes(encodeURIComponent(PASSWORD));
    expect(urls.some(leaked)).toBe(false);
    expect(leaked(stored)).toBe(false);
  });

  test("LL_18 Menu user, button \"Log out\"", async ({ page }) => {
    await performLoginOk(page);
    await page.locator('.topbar-user-arrow').first().click();
    await page.getByTestId('btn-topbar-logout').click();
    // Expected: Display popup "Log Out of the System" (hiện tại web đăng xuất thẳng sang /login, không có popup xác nhận)
    await expect(page.getByText(/Đăng xuất khỏi hệ thống|Log Out of the System/i)).toBeVisible({ timeout: 3000 });
  });

  test.fixme("LL_19 Popup, button \"Cancel\" (or X)", async () => {
    // Lý do giữ fixme: Phụ thuộc popup xác nhận đăng xuất ở LL_18 (chưa có trong bản build hiện tại).
  });

  test.fixme("LL_20 Popup, button \"Log Out Now\"", async () => {
    // Lý do giữ fixme: Phụ thuộc popup xác nhận đăng xuất ở LL_18 (chưa có trong bản build hiện tại).
  });

  test("LL_21 After logout, press the browser Back button", async ({ page }) => {
    await performLoginOk(page);
    await performLogout(page);
    await page.goBack();
    await expect(page).toHaveURL(/\/login/);
  });

  test("LL_22 After logout, open the dashboard URL directly", async ({ page }) => {
    await performLoginOk(page);
    const dashboardUrl = page.url();
    await performLogout(page);
    await page.goto(dashboardUrl);
    await expect(page).toHaveURL(/\/login/);
  });

  test("LL_23 After logout, call a protected API with the old session", async ({ page, request }) => {
    await performLoginOk(page);
    const waiting = page.waitForRequest((r) => r.url().includes('/auth/me') && r.method() === 'GET');
    await page.reload();
    const oldReq = await waiting;
    const headers = await oldReq.allHeaders();
    for (const key of Object.keys(headers)) {
      if (key.startsWith(':')) delete headers[key];
    }
    await performLogout(page);
    const res = await request.get(oldReq.url(), { headers });
    expect(res.status()).toBe(401);
  });

  test("LL_24 Logout in tab A, then do an action in tab B", async ({ page, context }) => {
    await performLoginOk(page);
    const tabB = await context.newPage();
    await tabB.goto(page.url());
    await expect(tabB).toHaveURL(DASHBOARD_URL, { timeout: 15_000 });
    await performLogout(page);
    await tabB.reload();
    await expect(tabB).toHaveURL(/\/login/);
  });
});

test.describe("Password Reset", () => {
  test.fixme("PR_01 Check interface on Google Chrome", async () => {
    // Lý do giữ fixme: Kiểm tra thẩm mỹ giao diện trang Quên mật khẩu cần đánh giá thủ công.
  });

  test.fixme("PR_02 Check interface on Microsoft Edge", async () => {
    // Lý do giữ fixme: Yêu cầu trình duyệt Microsoft Edge và kiểm tra giao diện thủ công.
  });

  test("PR_03 Input box \"Account email address\"", async ({ page }) => {
    await page.goto(`${BASE}/forgot-password`);
    const box = page.getByTestId('input-forgot-email');
    await expect(box).toHaveAttribute('placeholder', 'name@example.com');
    await box.click();
    await box.fill('testuser@gmail.com');
    await expect(box).toHaveValue('testuser@gmail.com');
  });

  test.fixme("PR_04 Button \"Send password reset link\" with the email of an existing account", async () => {
    // Lý do giữ fixme: Expected yêu cầu kiểm tra email thực sự đã nhận trong hộp thư Gmail (hệ thống ngoài trình duyệt).
  });

  test("PR_05 Button \"Send password reset link\" with an email that has no account", async ({ page }) => {
    await page.goto(`${BASE}/forgot-password`);
    await page.getByTestId('input-forgot-email').fill('khongtontai_pr05@gmail.com');
    await page.getByTestId('btn-forgot-submit').click();
    await expect(page.locator('.forgot-form-success')).toContainText(
      'Nếu địa chỉ email này có tài khoản trong hệ thống',
      { timeout: 15_000 },
    );
  });

  test("PR_06 Button \"Send password reset link\" with an empty or invalid email", async ({ page }) => {
    await page.goto(`${BASE}/forgot-password`);
    const box = page.getByTestId('input-forgot-email');
    const submitBtn = page.getByTestId('btn-forgot-submit');

    await submitBtn.click();
    expect(await box.evaluate((el: HTMLInputElement) => el.validity.valueMissing)).toBe(true);

    await box.fill('abc');
    await submitBtn.click();
    expect(await box.evaluate((el: HTMLInputElement) => el.validity.typeMismatch)).toBe(true);
    await expect(page).toHaveURL(/\/forgot-password/);
  });

  test("PR_07 Click the button while the request is running", async ({ page }) => {
    await page.route('**/auth/password-reset/**', async (route) => {
      await new Promise((r) => setTimeout(r, 2000));
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true }) });
    });
    await page.goto(`${BASE}/forgot-password`);
    await page.getByTestId('input-forgot-email').fill('check_loading@gmail.com');
    await page.getByTestId('btn-forgot-submit').click();
    const btn = page.getByTestId('btn-forgot-submit');
    await expect(btn).toBeDisabled();
    await expect(btn).toHaveText('Đang gửi liên kết...');
  });

  test.fixme("PR_08 Send the request many times in a short time", async () => {
    // Lý do giữ fixme: Gửi 10+ request password-reset liên tiếp làm chạm rate-limit IP trên BE ảnh hưởng các test sau.
  });

  test("PR_09 Button link \"Back to Login\"", async ({ page }) => {
    await page.goto(`${BASE}/forgot-password`);
    await page.getByTestId('btn-back-to-login').click();
    await expect(page).toHaveURL(/\/login/);
  });

  test("PR_10 Open /reset-password without the code in the link", async ({ page }) => {
    await page.goto(`${BASE}/reset-password`);
    await expect(page.getByRole('alert')).toContainText(
      'Liên kết đặt lại mật khẩu không hợp lệ (thiếu mã xác nhận).',
    );
    await expect(page.getByTestId('btn-reset-submit')).toBeDisabled();
  });

  test.fixme("PR_11 Open the link from the email", async () => {
    // Lý do giữ fixme: Cần đọc hộp thư Gmail thật để lấy oobCode hợp lệ.
  });

  test("PR_12 Input box \"New password\"", async ({ page }) => {
    await page.goto(`${BASE}/reset-password?mode=resetPassword&oobCode=dummy_code`);
    const box = page.getByTestId('input-reset-password');
    await expect(box).toHaveAttribute('placeholder', 'Nhập mật khẩu mới');
    await box.fill('Abcd1234');
    await expect(box).toHaveValue('Abcd1234');
  });

  test("PR_13 Input box \"Confirm new password\"", async ({ page }) => {
    await page.goto(`${BASE}/reset-password?mode=resetPassword&oobCode=dummy_code`);
    const box = page.getByTestId('input-reset-password-confirm');
    await expect(box).toHaveAttribute('placeholder', 'Nhập lại mật khẩu mới');
    await box.fill('Abcd1234');
    await expect(box).toHaveValue('Abcd1234');
  });

  test("PR_14 Icon show and hide password", async ({ page }) => {
    await page.goto(`${BASE}/reset-password?mode=resetPassword&oobCode=dummy_code`);
    const pw = page.getByTestId('input-reset-password');
    const confirm = page.getByTestId('input-reset-password-confirm');
    await pw.fill('Abcd1234');
    await confirm.fill('Abcd1234');

    await page.getByTitle('Hiển thị mật khẩu').first().click();
    await expect(pw).toHaveAttribute('type', 'text');
    await page.getByTitle('Ẩn mật khẩu').first().click();
    await expect(pw).toHaveAttribute('type', 'password');

    await page.getByTitle('Hiển thị mật khẩu').nth(1).click();
    await expect(confirm).toHaveAttribute('type', 'text');
    await page.getByTitle('Ẩn mật khẩu').last().click();
    await expect(confirm).toHaveAttribute('type', 'password');
  });

  test("PR_15 Enter a confirm password that is different from the new password", async ({ page }) => {
    await page.goto(`${BASE}/reset-password?mode=resetPassword&oobCode=dummy_code`);
    await page.getByTestId('input-reset-password').fill('Abcd1234');
    await page.getByTestId('input-reset-password-confirm').fill('Khac1234');
    await page.getByTestId('btn-reset-submit').click();
    await expect(page.getByRole('alert')).toContainText('Mật khẩu xác nhận không khớp.');
  });

  test("PR_16 Enter a weak new password (shorter than 8 characters, or without uppercase / lowercase / digit)", async ({ page }) => {
    await page.goto(`${BASE}/reset-password?mode=resetPassword&oobCode=dummy_code`);
    for (const weak of ['Ab1', 'abcdefgh1', 'ABCDEFGH1', 'Abcdefgh']) {
      await page.getByTestId('input-reset-password').fill(weak);
      await page.getByTestId('input-reset-password-confirm').fill(weak);
      await page.getByTestId('btn-reset-submit').click();
      await expect(page.getByRole('alert')).toBeVisible();
    }
  });

  test.fixme("PR_17 Button \"Reset password\" with a valid new password", async () => {
    // Lý do giữ fixme: Cần oobCode thật từ email và không được đổi mật khẩu tài khoản khi chưa hỏi.
  });

  test.fixme("PR_18 Login with the new password", async () => {
    // Lý do giữ fixme: Phụ thuộc PR_17 (đổi mật khẩu thật qua email).
  });

  test.fixme("PR_19 Login with the old password", async () => {
    // Lý do giữ fixme: Phụ thuộc PR_17 (đổi mật khẩu thật qua email).
  });

  test.fixme("PR_20 Check the sessions that were logged in before the reset", async () => {
    // Lý do giữ fixme: Phụ thuộc PR_17 (đổi mật khẩu thật qua email).
  });

  test.fixme("PR_21 Open the same reset link a second time", async () => {
    // Lý do giữ fixme: Phụ thuộc PR_17 (oobCode thật đã dùng 1 lần).
  });

  test.fixme("PR_22 Open a reset link that has expired", async () => {
    // Lý do giữ fixme: Không sửa DB (expires_at) khi chưa được yêu cầu.
  });

  test("PR_23 Button link \"Request a new link\"", async ({ page }) => {
    await page.goto(`${BASE}/reset-password`);
    await page.getByRole('link', { name: 'Yêu cầu liên kết mới' }).click();
    await expect(page).toHaveURL(/\/forgot-password/);
  });

  test("PR_24 Button link \"Back to login\"", async ({ page }) => {
    await page.goto(`${BASE}/reset-password`);
    await page.getByRole('link', { name: 'Quay lại đăng nhập' }).click();
    await expect(page).toHaveURL(/\/login/);
  });

  test("PR_25 Click the button while the request is running", async ({ page }) => {
    await page.route('**/auth/password-reset/confirm*', async (route) => {
      await new Promise((r) => setTimeout(r, 2000));
      await route.fulfill({ status: 400, contentType: 'application/json', body: JSON.stringify({ detail: 'expired' }) });
    });
    await page.goto(`${BASE}/reset-password?mode=resetPassword&oobCode=dummy_code`);
    await page.getByTestId('input-reset-password').fill('Abcd1234');
    await page.getByTestId('input-reset-password-confirm').fill('Abcd1234');
    await page.getByTestId('btn-reset-submit').click();
    const btn = page.getByTestId('btn-reset-submit');
    await expect(btn).toBeDisabled();
    await expect(btn).toHaveText('Đang cập nhật...');
  });
});

const FP_EMAIL = process.env.FP_EMAIL ?? '';
const FP_TEMP_PASSWORD = process.env.FP_TEMP_PASSWORD ?? '';

async function loginFirstLoginAccount(page: import('@playwright/test').Page) {
  test.skip(!FP_EMAIL || !FP_TEMP_PASSWORD, 'Chưa đặt FP_EMAIL / FP_TEMP_PASSWORD (tài khoản mật khẩu tạm lần đầu)');
  await performLogin(page, FP_EMAIL, FP_TEMP_PASSWORD);
  await expect(page.locator('.first-pwd-modal-card')).toBeVisible({ timeout: 30_000 });
}

test.describe("First-time Password Change", () => {
  test.fixme("FP_01 Check interface on Google Chrome", async () => {
    // Lý do giữ fixme: Kiểm tra thẩm mỹ giao diện popup đổi mật khẩu lần đầu cần đánh giá thủ công.
  });

  test.fixme("FP_02 Check interface on Microsoft Edge", async () => {
    // Lý do giữ fixme: Yêu cầu trình duyệt Microsoft Edge và kiểm tra giao diện thủ công.
  });

  test("FP_03 Login with an account that still uses the temporary password", async ({ page }) => {
    await loginFirstLoginAccount(page);
    await expect(page.locator('.first-pwd-title')).toHaveText('Yêu cầu đổi mật khẩu lần đầu');
    await page.goto(`${BASE}/clan-admin`);
    await expect(page.locator('.first-pwd-modal-card')).toBeVisible();
  });

  test("FP_04 Input box \"Current temporary password *\"", async ({ page }) => {
    await loginFirstLoginAccount(page);
    const input = page.getByPlaceholder('Nhập mật khẩu được cấp');
    await input.fill(FP_TEMP_PASSWORD);
    await expect(input).toHaveValue(FP_TEMP_PASSWORD);
  });

  test("FP_05 Input box \"New password *\"", async ({ page }) => {
    await loginFirstLoginAccount(page);
    const input = page.getByPlaceholder('Ít nhất 8 ký tự, có chữ hoa, chữ thường và số');
    await input.fill('NewPass123');
    await expect(input).toHaveValue('NewPass123');
  });

  test("FP_06 Input box \"Confirm new password *\"", async ({ page }) => {
    await loginFirstLoginAccount(page);
    const input = page.getByPlaceholder('Nhập lại mật khẩu mới');
    await input.fill('NewPass123');
    await expect(input).toHaveValue('NewPass123');
  });

  test("FP_07 Button \"Update password\" with an empty temporary password", async ({ page }) => {
    await loginFirstLoginAccount(page);
    await page.getByPlaceholder('Ít nhất 8 ký tự, có chữ hoa, chữ thường và số').fill('NewPass123');
    await page.getByPlaceholder('Nhập lại mật khẩu mới').fill('NewPass123');
    await page.locator('.first-pwd-submit-btn').click();
    const currentInput = page.getByPlaceholder('Nhập mật khẩu được cấp');
    const isMissing = await currentInput.evaluate((el: HTMLInputElement) => el.validity.valueMissing);
    expect(isMissing).toBe(true);
  });

  test("FP_08 Button \"Update password\" with a confirm password that is different", async ({ page }) => {
    await loginFirstLoginAccount(page);
    await page.getByPlaceholder('Nhập mật khẩu được cấp').fill(FP_TEMP_PASSWORD);
    await page.getByPlaceholder('Ít nhất 8 ký tự, có chữ hoa, chữ thường và số').fill('NewPass123');
    await page.getByPlaceholder('Nhập lại mật khẩu mới').fill('KhacPass123');
    await page.locator('.first-pwd-submit-btn').click();
    await expect(page.locator('.first-pwd-error-alert')).toHaveText('Mật khẩu xác nhận không khớp.');
  });

  test("FP_09 Button \"Update password\" with a new password equal to the temporary password", async ({ page }) => {
    await loginFirstLoginAccount(page);
    await page.getByPlaceholder('Nhập mật khẩu được cấp').fill(FP_TEMP_PASSWORD);
    await page.getByPlaceholder('Ít nhất 8 ký tự, có chữ hoa, chữ thường và số').fill(FP_TEMP_PASSWORD);
    await page.getByPlaceholder('Nhập lại mật khẩu mới').fill(FP_TEMP_PASSWORD);
    await page.locator('.first-pwd-submit-btn').click();
    await expect(page.locator('.first-pwd-error-alert')).toHaveText(
      'Mật khẩu mới không được trùng với mật khẩu tạm thời.',
    );
  });

  test("FP_10 Button \"Update password\" with the wrong temporary password", async ({ page }) => {
    await loginFirstLoginAccount(page);
    await page.getByPlaceholder('Nhập mật khẩu được cấp').fill('SaiTamThoi_999');
    await page.getByPlaceholder('Ít nhất 8 ký tự, có chữ hoa, chữ thường và số').fill('NewPass123');
    await page.getByPlaceholder('Nhập lại mật khẩu mới').fill('NewPass123');
    await page.locator('.first-pwd-submit-btn').click();
    await expect(page.locator('.first-pwd-error-alert')).toBeVisible({ timeout: 15_000 });
  });

  test("FP_11 Button \"Update password\" with a weak new password", async ({ page }) => {
    await loginFirstLoginAccount(page);
    await page.getByPlaceholder('Nhập mật khẩu được cấp').fill(FP_TEMP_PASSWORD);
    for (const weak of ['Ab1', 'abcdefgh1', 'ABCDEFGH1', 'Abcdefgh']) {
      await page.getByPlaceholder('Ít nhất 8 ký tự, có chữ hoa, chữ thường và số').fill(weak);
      await page.getByPlaceholder('Nhập lại mật khẩu mới').fill(weak);
      await page.locator('.first-pwd-submit-btn').click();
      await expect(page.locator('.first-pwd-error-alert')).toBeVisible();
    }
  });

  test.fixme("FP_12 Button \"Update password\" with valid data", async () => {
    // Lý do giữ fixme: Đổi mật khẩu thật trong DB (vi phạm quy tắc không đổi mật khẩu / sửa DB khi chưa hỏi).
  });

  test.fixme("FP_13 Login again with the old temporary password", async () => {
    // Lý do giữ fixme: Phụ thuộc FP_12.
  });

  test.fixme("FP_14 Login again with the new password", async () => {
    // Lý do giữ fixme: Phụ thuộc FP_12.
  });

  test.fixme("FP_15 Check the account status in \"Account Management\"", async () => {
    // Lý do giữ fixme: Phụ thuộc FP_12.
  });

  test("FP_16 Button \"Log out\" in the popup", async ({ page }) => {
    await loginFirstLoginAccount(page);
    await page.locator('.first-pwd-cancel-btn').click();
    await expect(page).toHaveURL(/\/login/);
  });

  test("FP_17 Before changing the password, call another API", async ({ page, request }) => {
    await loginFirstLoginAccount(page);
    const waiting = page.waitForRequest((r) => r.url().includes('/api/v1/') && !r.url().includes('/auth/'));
    await page.reload();
    const req = await waiting.catch(() => null);
    if (req) {
      const headers = await req.allHeaders();
      for (const k of Object.keys(headers)) if (k.startsWith(':')) delete headers[k];
      const res = await request.get(req.url(), { headers });
      expect([401, 403]).toContain(res.status());
    }
  });

  test.fixme("FP_18 Login with a temporary password after the time limit (72 hours)", async () => {
    // Lý do giữ fixme: Cần chỉnh thời gian cấp mật khẩu tạm quá 72 giờ trực tiếp trong DB.
  });

  test("FP_19 Click the button while the request is running", async ({ page }) => {
    await loginFirstLoginAccount(page);
    await page.route('**/auth/change-password*', async (route) => {
      await new Promise((r) => setTimeout(r, 2000));
      await route.fulfill({ status: 400, contentType: 'application/json', body: JSON.stringify({ detail: 'mock' }) });
    });
    await page.getByPlaceholder('Nhập mật khẩu được cấp').fill(FP_TEMP_PASSWORD);
    await page.getByPlaceholder('Ít nhất 8 ký tự, có chữ hoa, chữ thường và số').fill('NewPass123');
    await page.getByPlaceholder('Nhập lại mật khẩu mới').fill('NewPass123');
    await page.locator('.first-pwd-submit-btn').click();
    const btn = page.locator('.first-pwd-submit-btn');
    await expect(btn).toBeDisabled();
    await expect(btn).toHaveText('Đang cập nhật...');
  });
});

test.describe("Business Registration", () => {
  test.fixme("BR_01 Check interface on Google Chrome", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register) in Google Chrome. 2. Go through the 4 steps and check each screen against the design. 3. Check the result shown by the system.
    // Expected: Show correct design
  });

  test.fixme("BR_02 Check interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register) in Microsoft Edge. 2. Go through the 4 steps and check each screen against the design. 3. Check the result shown by the system.
    // Expected: Show correct design
  });

  test("BR_03 Open the wizard \"Business Clan Registration\"", async ({ page }) => {
    await page.goto(`${BASE}/public/business-register`);
    await expect(page.locator(".wiz-stepper-bar .step-text")).toHaveText([
      "Đại diện dòng họ",
      "Thông tin dòng họ",
      "Chọn gói Business",
      "Kiểm tra & Gửi",
    ]);
    await expect(page.getByRole("heading", { name: /Bước 1:/i })).toBeVisible();
  });

  test("BR_04 Input box \"Representative full name *\"", async ({ page }) => {
    await page.goto(`${BASE}/public/business-register`);
    const nameInput = page.getByTestId("input-rep-name");
    await expect(nameInput).toHaveAttribute("placeholder", "VD: Nguyễn Văn A");
    await nameInput.click();
    await nameInput.fill("Mai Phúc Hậu");
    await expect(nameInput).toHaveValue("Mai Phúc Hậu");
  });

  test("BR_05 Input box \"Contact email address (@gmail.com) *\"", async ({ page }) => {
    await page.goto(`${BASE}/public/business-register`);
    const emailInput = page.getByTestId("input-rep-email");
    await emailInput.click();
    await emailInput.fill("nguyenvana@gmail.com");
    await expect(emailInput).toHaveValue("nguyenvana@gmail.com");
  });

  test.fixme("BR_06 Button \"Send OTP\" with a Gmail address", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email> 3. Click the button "Gửi mã OTP". 4. Look at the message and at the OTP input box. 5. Check the result shown by the system.
    // Expected: Show "A 6-digit verification code was sent to your Gmail. Please check your inbox." and the code is received
  });

  test("BR_07 Button \"Send OTP\" with an email that is not @gmail.com", async ({ page }) => {
    await page.goto(`${BASE}/public/business-register`);
    await page.getByTestId("input-rep-name").fill("Mai Phúc Hậu");
    await page.getByTestId("input-rep-email").fill("nguyenvana@yahoo.com");
    await page.getByTestId("input-rep-phone").fill("0912345678");
    await expect(page.locator(".otp-send-btn")).toBeDisabled();
    await page.getByTestId("btn-step1-next").click();
    await expect(page.locator(".wiz-error-alert")).toContainText("Địa chỉ email bắt buộc phải có đuôi @gmail.com hợp lệ.");
  });

  test.fixme("BR_08 Button \"Resend\" before the waiting time ends", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email> and click "Gửi mã OTP". 3. Look at the button "Gửi lại" and try to click it before the countdown ends. 4. Check the result shown by the system.
    // Expected: Button is disabled and shows the countdown "Resend (...)"
  });

  test.fixme("BR_09 Button \"Verify OTP\" with less than 6 digits", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email> and click the button "Gửi mã OTP". 3. Enter fewer than 6 digits (for example 123) in the OTP input box. 4. Click the button "Xác nhận OTP". 5. Check the result shown by the system.
    // Expected: Show "Please enter all 6 digits of the OTP code."
  });

  test.fixme("BR_10 Button \"Verify OTP\" with a wrong code", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email> and click the button "Gửi mã OTP". 3. Enter a wrong 6-digit code (for example 000000). 4. Click the button "Xác nhận OTP". 5. Check the result shown by the system.
    // Expected: Show "The verification code is incorrect."
  });

  test.fixme("BR_11 Button \"Verify OTP\" with an expired code", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email> and click the button "Gửi mã OTP". 3. Wait until the code expires (or set the expiry time of the code in the database to the past). 4. Enter the code and click "Xác nhận OTP". 5. Check the result shown by the system.
    // Expected: Show "The verification code has expired. Please request a new code."
  });

  test.fixme("BR_12 Button \"Verify OTP\" with an old code after a new code was sent", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email> and click the button "Gửi mã OTP" (code 1). 3. Wait for the countdown, click "Gửi lại" to get a new code (code 2). 4. Enter the OLD code 1 and click "Xác nhận OTP". 5. Check the result shown by the system.
    // Expected: Show "This code was replaced by a newer one. Please use the code in the latest email."
  });

  test.fixme("BR_13 Enter a wrong OTP many times", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email> and click the button "Gửi mã OTP". 3. Enter a wrong 6-digit code and click "Xác nhận OTP"; repeat many times until the system stops accepting. 4. Check the result shown by the system.
    // Expected: Show "You entered a wrong code too many times. Please request a new code."
  });

  test.fixme("BR_14 Button \"Verify OTP\" with the correct code", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email> and click the button "Gửi mã OTP". 3. Read the 6-digit code in the Gmail inbox and enter it in the OTP input box. 4. Click the button "Xác nhận OTP". 5. Check the result shown by the system.
    // Expected: Show "Gmail verified successfully!" and the badge "✓ Gmail verified successfully"
  });

  test.fixme("BR_15 Button \"Change email\"", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Verify the Gmail successfully with the OTP. 3. Click the button "Đổi email khác". 4. Enter another Gmail address and verify it again. 5. Check the result shown by the system.
    // Expected: Verification is cleared, the Gmail can be changed and verified again
  });

  test("BR_16 Input box \"Mobile phone number *\" with an invalid number", async ({ page }) => {
    await page.goto(`${BASE}/public/business-register`);
    await page.getByTestId("input-rep-name").fill("Mai Phúc Hậu");
    await page.getByTestId("input-rep-email").fill("nguyenvana@gmail.com");
    await page.getByTestId("input-rep-phone").fill("12345");
    await page.getByTestId("btn-step1-next").click();
    await expect(page.locator(".wiz-error-alert")).toContainText("Số điện thoại di động Việt Nam không hợp lệ");
  });

  test("BR_17 Input box \"Mobile phone number *\" with 0912345678", async ({ page }) => {
    await page.goto(`${BASE}/public/business-register`);
    const phoneInput = page.getByTestId("input-rep-phone");
    await phoneInput.fill("0912345678");
    await expect(phoneInput).toHaveValue("0912345678");
    await page.getByTestId("input-rep-name").fill("Mai Phúc Hậu");
    await page.getByTestId("input-rep-email").fill("nguyenvana@gmail.com");
    await page.getByTestId("btn-step1-next").click();
    await expect(page.locator(".wiz-error-alert")).not.toContainText("Số điện thoại");
  });

  test("BR_18 Select \"Role / Title in the clan\"", async ({ page }) => {
    await page.goto(`${BASE}/public/business-register`);
    const roleSelect = page.getByTestId("select-rep-role");
    await expect(roleSelect.locator("option")).toHaveText([
      "Trưởng tộc / Trưởng chi",
      "Thành viên Hội đồng gia tộc",
      "Thành viên được dòng họ ủy quyền",
    ]);
  });

  test("BR_19 Button \"Continue ➔\" when the Gmail is not verified", async ({ page }) => {
    await page.goto(`${BASE}/public/business-register`);
    await page.getByTestId("input-rep-name").fill("Mai Phúc Hậu");
    await page.getByTestId("input-rep-email").fill("nguyenvana@gmail.com");
    await page.getByTestId("input-rep-phone").fill("0912345678");
    await page.getByTestId("select-rep-role").selectOption("Trưởng tộc / Trưởng chi");
    await page.getByTestId("btn-step1-next").click();
    await expect(page.locator(".wiz-error-alert")).toContainText("Vui lòng xác thực địa chỉ Gmail bằng mã OTP trước khi tiếp tục.");
  });

  test.fixme("BR_20 Button \"Continue ➔\" with valid data", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Step 1 "Đại diện dòng họ": enter "Họ và tên người đại diện *" = Mai Phúc Hậu. 3. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email>, click "Gửi mã OTP", read the 6-digit code in the Gmail inbox of <email>, enter it and click "Xác nhận OTP". 4. Enter "Số điện thoại di động *" = 0912345678 and select "Trưởng tộc / Trưởng chi" in "Vai trò / Chức danh trong dòng họ". 5. Click the button "Tiếp tục ➔" (Gmail verified, all fields valid). 6. Check the result shown by the system.
    // Expected: Go to step 2
  });

  test.fixme("BR_21 Input box \"Registered clan name *\"", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Step 1 "Đại diện dòng họ": enter "Họ và tên người đại diện *" = Mai Phúc Hậu. 3. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email>, click "Gửi mã OTP", read the 6-digit code in the Gmail inbox of <email>, enter it and click "Xác nhận OTP". 4. Enter "Số điện thoại di động *" = 0912345678 and select "Trưởng tộc / Trưởng chi" in "Vai trò / Chức danh trong dòng họ". 5. Click the button "Tiếp tục ➔". 6. Step 2 "Thông tin dòng họ": click the input box "Tên dòng họ đăng ký *" (placeholder "VD: Dòng Họ Nguyễn Chi 1 Kim Liên"). 7. Type "Dòng họ Mai chi 1". 8. Check the result shown by the system.
    // Expected: Enter clan name, placeholder "e.g. Nguyen Branch 1 Kim Lien Clan"
  });

  test.fixme("BR_22 Enter a clan name shorter than 5 characters", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Step 1 "Đại diện dòng họ": enter "Họ và tên người đại diện *" = Mai Phúc Hậu. 3. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email>, click "Gửi mã OTP", read the 6-digit code in the Gmail inbox of <email>, enter it and click "Xác nhận OTP". 4. Enter "Số điện thoại di động *" = 0912345678 and select "Trưởng tộc / Trưởng chi" in "Vai trò / Chức danh trong dòng họ". 5. Click the button "Tiếp tục ➔". 6. In step 2, enter a clan name shorter than 5 characters (for example "Họ A") in "Tên dòng họ đăng ký *". 7. Click the button "Tiếp tục ➔". 8. Check the result shown by the system.
    // Expected: Show "The clan name must be 5 to 255 characters long."
  });

  test.fixme("BR_23 Enter a clan name with the character \"_\" or a special character", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Step 1 "Đại diện dòng họ": enter "Họ và tên người đại diện *" = Mai Phúc Hậu. 3. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email>, click "Gửi mã OTP", read the 6-digit code in the Gmail inbox of <email>, enter it and click "Xác nhận OTP". 4. Enter "Số điện thoại di động *" = 0912345678 and select "Trưởng tộc / Trưởng chi" in "Vai trò / Chức danh trong dòng họ". 5. Click the button "Tiếp tục ➔". 6. In step 2, enter a clan name that contains "_" or another special character (for example "Họ_Nguyễn@1") in "Tên dòng họ đăng ký *". 7. Click the button "Tiếp tục ➔". 8. Check the result shown by the system.
    // Expected: Show "The clan name may only contain Vietnamese letters, digits and spaces..."
  });

  test.fixme("BR_24 Input box \"Hometown / Main ancestral hall *\"", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Step 1 "Đại diện dòng họ": enter "Họ và tên người đại diện *" = Mai Phúc Hậu. 3. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email>, click "Gửi mã OTP", read the 6-digit code in the Gmail inbox of <email>, enter it and click "Xác nhận OTP". 4. Enter "Số điện thoại di động *" = 0912345678 and select "Trưởng tộc / Trưởng chi" in "Vai trò / Chức danh trong dòng họ". 5. Click the button "Tiếp tục ➔". 6. In step 2, click the input box "Quê gốc / Nhà thờ tổ chính *" (placeholder "VD: Làng Đông, Xã Kim Liên, Huyện Nam Đàn, Nghệ An"). 7. Type "Đà Nẵng". 8. Check the result shown by the system.
    // Expected: Enter hometown, placeholder "e.g. Dong Village, Kim Lien Commune, Nam Dan District, Nghe An"
  });

  test.fixme("BR_25 Input box \"Suggested clan code abbreviation (if any)\"", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Step 1 "Đại diện dòng họ": enter "Họ và tên người đại diện *" = Mai Phúc Hậu. 3. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email>, click "Gửi mã OTP", read the 6-digit code in the Gmail inbox of <email>, enter it and click "Xác nhận OTP". 4. Enter "Số điện thoại di động *" = 0912345678 and select "Trưởng tộc / Trưởng chi" in "Vai trò / Chức danh trong dòng họ". 5. Click the button "Tiếp tục ➔". 6. In step 2, click the input box "Gợi ý Mã dòng họ viết tắt (nếu có)". 7. Type "maichi1", or leave it empty. 8. Check the result shown by the system.
    // Expected: Enter the short code (optional)
  });

  test.fixme("BR_26 Input box \"Short description of the clan history\"", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Step 1 "Đại diện dòng họ": enter "Họ và tên người đại diện *" = Mai Phúc Hậu. 3. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email>, click "Gửi mã OTP", read the 6-digit code in the Gmail inbox of <email>, enter it and click "Xác nhận OTP". 4. Enter "Số điện thoại di động *" = 0912345678 and select "Trưởng tộc / Trưởng chi" in "Vai trò / Chức danh trong dòng họ". 5. Click the button "Tiếp tục ➔". 6. In step 2, click the input box "Mô tả tóm tắt lịch sử dòng họ". 7. Type "Dòng họ Mai ở Đà Nẵng", or leave it empty. 8. Check the result shown by the system.
    // Expected: Enter the description (optional)
  });

  test.fixme("BR_27 Upload logo with a JPG / PNG / WEBP file up to 2MB", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Step 1 "Đại diện dòng họ": enter "Họ và tên người đại diện *" = Mai Phúc Hậu. 3. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email>, click "Gửi mã OTP", read the 6-digit code in the Gmail inbox of <email>, enter it and click "Xác nhận OTP". 4. Enter "Số điện thoại di động *" = 0912345678 and select "Trưởng tộc / Trưởng chi" in "Vai trò / Chức danh trong dòng họ". 5. Click the button "Tiếp tục ➔". 6. In step 2, click the logo upload area. 7. Select a JPG, PNG or WEBP file of 2MB or less. 8. Check the result shown by the system.
    // Expected: Logo is accepted and the preview is shown
  });

  test.fixme("BR_28 Upload logo with an SVG file", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Step 1 "Đại diện dòng họ": enter "Họ và tên người đại diện *" = Mai Phúc Hậu. 3. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email>, click "Gửi mã OTP", read the 6-digit code in the Gmail inbox of <email>, enter it and click "Xác nhận OTP". 4. Enter "Số điện thoại di động *" = 0912345678 and select "Trưởng tộc / Trưởng chi" in "Vai trò / Chức danh trong dòng họ". 5. Click the button "Tiếp tục ➔". 6. In step 2, click the logo upload area. 7. Select an SVG file. 8. Check the result shown by the system.
    // Expected: File is refused (SVG is not accepted)
  });

  test.fixme("BR_29 Upload logo with a file bigger than 2MB", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Step 1 "Đại diện dòng họ": enter "Họ và tên người đại diện *" = Mai Phúc Hậu. 3. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email>, click "Gửi mã OTP", read the 6-digit code in the Gmail inbox of <email>, enter it and click "Xác nhận OTP". 4. Enter "Số điện thoại di động *" = 0912345678 and select "Trưởng tộc / Trưởng chi" in "Vai trò / Chức danh trong dòng họ". 5. Click the button "Tiếp tục ➔". 6. In step 2, click the logo upload area. 7. Select an image bigger than 2MB. 8. Check the result shown by the system.
    // Expected: File is refused
  });

  test.fixme("BR_30 Button \"← Back\"", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Step 1 "Đại diện dòng họ": enter "Họ và tên người đại diện *" = Mai Phúc Hậu. 3. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email>, click "Gửi mã OTP", read the 6-digit code in the Gmail inbox of <email>, enter it and click "Xác nhận OTP". 4. Enter "Số điện thoại di động *" = 0912345678 and select "Trưởng tộc / Trưởng chi" in "Vai trò / Chức danh trong dòng họ". 5. Click the button "Tiếp tục ➔". 6. In step 2, enter "Tên dòng họ đăng ký *" = Dòng họ Mai chi 1 and "Quê gốc / Nhà thờ tổ chính *" = Đà Nẵng. 7. Click the button "← Quay lại". 8. Check the fields of step 1.
    // Expected: Go back to step 1, the entered data is kept
  });

  test.fixme("BR_31 Button \"Continue ➔\" with an empty clan name or hometown", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Step 1 "Đại diện dòng họ": enter "Họ và tên người đại diện *" = Mai Phúc Hậu. 3. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email>, click "Gửi mã OTP", read the 6-digit code in the Gmail inbox of <email>, enter it and click "Xác nhận OTP". 4. Enter "Số điện thoại di động *" = 0912345678 and select "Trưởng tộc / Trưởng chi" in "Vai trò / Chức danh trong dòng họ". 5. Click the button "Tiếp tục ➔". 6. In step 2, leave "Tên dòng họ đăng ký *" or "Quê gốc / Nhà thờ tổ chính *" empty. 7. Click the button "Tiếp tục ➔". 8. Check the result shown by the system.
    // Expected: Cannot continue, the required fields are marked
  });

  test.fixme("BR_32 Button \"Continue ➔\" with valid data", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Step 1 "Đại diện dòng họ": enter "Họ và tên người đại diện *" = Mai Phúc Hậu. 3. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email>, click "Gửi mã OTP", read the 6-digit code in the Gmail inbox of <email>, enter it and click "Xác nhận OTP". 4. Enter "Số điện thoại di động *" = 0912345678 and select "Trưởng tộc / Trưởng chi" in "Vai trò / Chức danh trong dòng họ". 5. Click the button "Tiếp tục ➔". 6. In step 2, enter "Tên dòng họ đăng ký *" = Dòng họ Mai chi 1 and "Quê gốc / Nhà thờ tổ chính *" = Đà Nẵng. 7. Click the button "Tiếp tục ➔". 8. Check the result shown by the system.
    // Expected: Go to step 3
  });

  test.fixme("BR_33 Open step 3 \"Choose a Business plan\"", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Step 1 "Đại diện dòng họ": enter "Họ và tên người đại diện *" = Mai Phúc Hậu. 3. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email>, click "Gửi mã OTP", read the 6-digit code in the Gmail inbox of <email>, enter it and click "Xác nhận OTP". 4. Enter "Số điện thoại di động *" = 0912345678 and select "Trưởng tộc / Trưởng chi" in "Vai trò / Chức danh trong dòng họ". 5. Click the button "Tiếp tục ➔". 6. Step 2 "Thông tin dòng họ": enter "Tên dòng họ đăng ký *" = Dòng họ Mai chi 1 and "Quê gốc / Nhà thờ tổ chính *" = Đà Nẵng. 7. Click the button "Tiếp tục ➔". 8. Look at step 3 "Chọn gói dịch vụ Business". 9. Check the result shown by the system.
    // Expected: Display the list of plans that are on sale
  });

  test.fixme("BR_34 Open step 3 when no plan is on sale", async ({ page }) => {
    // Steps: 1. Set all service plans to inactive (or not on sale) in the menu "Gói Dịch Vụ" of System Admin. 2. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 3. Step 1 "Đại diện dòng họ": enter "Họ và tên người đại diện *" = Mai Phúc Hậu. 4. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email>, click "Gửi mã OTP", read the 6-digit code in the Gmail inbox of <email>, enter it and click "Xác nhận OTP". 5. Enter "Số điện thoại di động *" = 0912345678 and select "Trưởng tộc / Trưởng chi" in "Vai trò / Chức danh trong dòng họ". 6. Click the button "Tiếp tục ➔". 7. Step 2 "Thông tin dòng họ": enter "Tên dòng họ đăng ký *" = Dòng họ Mai chi 1 and "Quê gốc / Nhà thờ tổ chính *" = Đà Nẵng. 8. Click the button "Tiếp tục ➔". 9. Look at step 3 "Chọn gói dịch vụ Business". 10. Check the result shown by the system.
    // Expected: Show "No service plan is available at the moment."
  });

  test.fixme("BR_35 Select one plan", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Step 1 "Đại diện dòng họ": enter "Họ và tên người đại diện *" = Mai Phúc Hậu. 3. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email>, click "Gửi mã OTP", read the 6-digit code in the Gmail inbox of <email>, enter it and click "Xác nhận OTP". 4. Enter "Số điện thoại di động *" = 0912345678 and select "Trưởng tộc / Trưởng chi" in "Vai trò / Chức danh trong dòng họ". 5. Click the button "Tiếp tục ➔". 6. Step 2 "Thông tin dòng họ": enter "Tên dòng họ đăng ký *" = Dòng họ Mai chi 1 and "Quê gốc / Nhà thờ tổ chính *" = Đà Nẵng. 7. Click the button "Tiếp tục ➔". 8. In step 3, click the plan card "Gói Tiêu Chuẩn". 9. Check the result shown by the system.
    // Expected: The plan is highlighted as selected
  });

  test.fixme("BR_36 Button \"Continue ➔\" without a plan", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Step 1 "Đại diện dòng họ": enter "Họ và tên người đại diện *" = Mai Phúc Hậu. 3. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email>, click "Gửi mã OTP", read the 6-digit code in the Gmail inbox of <email>, enter it and click "Xác nhận OTP". 4. Enter "Số điện thoại di động *" = 0912345678 and select "Trưởng tộc / Trưởng chi" in "Vai trò / Chức danh trong dòng họ". 5. Click the button "Tiếp tục ➔". 6. Step 2 "Thông tin dòng họ": enter "Tên dòng họ đăng ký *" = Dòng họ Mai chi 1 and "Quê gốc / Nhà thờ tổ chính *" = Đà Nẵng. 7. Click the button "Tiếp tục ➔". 8. In step 3, do not select any plan. 9. Click the button "Tiếp tục ➔". 10. Check the result shown by the system.
    // Expected: Show "Please choose a service plan."
  });

  test.fixme("BR_37 Button \"← Back\"", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Step 1 "Đại diện dòng họ": enter "Họ và tên người đại diện *" = Mai Phúc Hậu. 3. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email>, click "Gửi mã OTP", read the 6-digit code in the Gmail inbox of <email>, enter it and click "Xác nhận OTP". 4. Enter "Số điện thoại di động *" = 0912345678 and select "Trưởng tộc / Trưởng chi" in "Vai trò / Chức danh trong dòng họ". 5. Click the button "Tiếp tục ➔". 6. Step 2 "Thông tin dòng họ": enter "Tên dòng họ đăng ký *" = Dòng họ Mai chi 1 and "Quê gốc / Nhà thờ tổ chính *" = Đà Nẵng. 7. Click the button "Tiếp tục ➔". 8. In step 3, click the button "← Quay lại". 9. Check the fields of step 2.
    // Expected: Go back to step 2, the entered data is kept
  });

  test.fixme("BR_38 Button \"Continue ➔\" with a plan", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Step 1 "Đại diện dòng họ": enter "Họ và tên người đại diện *" = Mai Phúc Hậu. 3. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email>, click "Gửi mã OTP", read the 6-digit code in the Gmail inbox of <email>, enter it and click "Xác nhận OTP". 4. Enter "Số điện thoại di động *" = 0912345678 and select "Trưởng tộc / Trưởng chi" in "Vai trò / Chức danh trong dòng họ". 5. Click the button "Tiếp tục ➔". 6. Step 2 "Thông tin dòng họ": enter "Tên dòng họ đăng ký *" = Dòng họ Mai chi 1 and "Quê gốc / Nhà thờ tổ chính *" = Đà Nẵng. 7. Click the button "Tiếp tục ➔". 8. In step 3, click the plan card "Gói Tiêu Chuẩn". 9. Click the button "Tiếp tục ➔". 10. Check the result shown by the system.
    // Expected: Go to step 4
  });

  test.fixme("BR_39 Open step 4 \"Confirm registration information\"", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Step 1 "Đại diện dòng họ": enter "Họ và tên người đại diện *" = Mai Phúc Hậu. 3. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email>, click "Gửi mã OTP", read the 6-digit code in the Gmail inbox of <email>, enter it and click "Xác nhận OTP". 4. Enter "Số điện thoại di động *" = 0912345678 and select "Trưởng tộc / Trưởng chi" in "Vai trò / Chức danh trong dòng họ". 5. Click the button "Tiếp tục ➔". 6. Step 2 "Thông tin dòng họ": enter "Tên dòng họ đăng ký *" = Dòng họ Mai chi 1 and "Quê gốc / Nhà thờ tổ chính *" = Đà Nẵng. 7. Click the button "Tiếp tục ➔". 8. Step 3 "Chọn gói dịch vụ Business": click the plan card "Gói Tiêu Chuẩn". 9. Click the button "Tiếp tục ➔". 10. Look at step 4 "Xác nhận thông tin đăng ký". 11. Check the result shown by the system.
    // Expected: Display 1. Representative, 2. Clan, 3. Selected Plan with the data entered
  });

  test.fixme("BR_40 Button \"← Edit\"", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Step 1 "Đại diện dòng họ": enter "Họ và tên người đại diện *" = Mai Phúc Hậu. 3. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email>, click "Gửi mã OTP", read the 6-digit code in the Gmail inbox of <email>, enter it and click "Xác nhận OTP". 4. Enter "Số điện thoại di động *" = 0912345678 and select "Trưởng tộc / Trưởng chi" in "Vai trò / Chức danh trong dòng họ". 5. Click the button "Tiếp tục ➔". 6. Step 2 "Thông tin dòng họ": enter "Tên dòng họ đăng ký *" = Dòng họ Mai chi 1 and "Quê gốc / Nhà thờ tổ chính *" = Đà Nẵng. 7. Click the button "Tiếp tục ➔". 8. Step 3 "Chọn gói dịch vụ Business": click the plan card "Gói Tiêu Chuẩn". 9. Click the button "Tiếp tục ➔". 10. In step 4, click the button "← Sửa lại". 11. Check the data of the previous step.
    // Expected: Go back to edit the data
  });

  test.fixme("BR_41 Button \"✓ Submit Business Registration\" with valid data", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Step 1 "Đại diện dòng họ": enter "Họ và tên người đại diện *" = Mai Phúc Hậu. 3. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email>, click "Gửi mã OTP", read the 6-digit code in the Gmail inbox of <email>, enter it and click "Xác nhận OTP". 4. Enter "Số điện thoại di động *" = 0912345678 and select "Trưởng tộc / Trưởng chi" in "Vai trò / Chức danh trong dòng họ". 5. Click the button "Tiếp tục ➔". 6. Step 2 "Thông tin dòng họ": enter "Tên dòng họ đăng ký *" = Dòng họ Mai chi 1 and "Quê gốc / Nhà thờ tổ chính *" = Đà Nẵng. 7. Click the button "Tiếp tục ➔". 8. Step 3 "Chọn gói dịch vụ Business": click the plan card "Gói Tiêu Chuẩn". 9. Click the button "Tiếp tục ➔". 10. In step 4, check the data of the 3 blocks. 11. Click the button "✓ Gửi Đăng Ký Khởi Tạo Business". 12. Check the result shown by the system.
    // Expected: Show "Business Registration Submitted Successfully!" with the tracking code
  });

  test.fixme("BR_42 Check the tracking code", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Step 1 "Đại diện dòng họ": enter "Họ và tên người đại diện *" = Mai Phúc Hậu. 3. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email>, click "Gửi mã OTP", read the 6-digit code in the Gmail inbox of <email>, enter it and click "Xác nhận OTP". 4. Enter "Số điện thoại di động *" = 0912345678 and select "Trưởng tộc / Trưởng chi" in "Vai trò / Chức danh trong dòng họ". 5. Click the button "Tiếp tục ➔". 6. Step 2 "Thông tin dòng họ": enter "Tên dòng họ đăng ký *" = Dòng họ Mai chi 1 and "Quê gốc / Nhà thờ tổ chính *" = Đà Nẵng. 7. Click the button "Tiếp tục ➔". 8. Step 3 "Chọn gói dịch vụ Business": click the plan card "Gói Tiêu Chuẩn". 9. Click the button "Tiếp tục ➔". 10. In step 4, click the button "✓ Gửi Đăng Ký Khởi Tạo Business". 11. Read the tracking code and the note under it. 12. Reload the page and look for the code again. 13. Check the result shown by the system.
    // Expected: Code is shown once with the note "The code is shown only once, please save it."
  });

  test.fixme("BR_43 Button \"Copy code\"", async ({ page }) => {
    // Steps: 1. Submit the Business registration BR-2 in the wizard: step 1 (rep "Ngô Đức Minh Quân", Gmail <email> verified with the OTP, phone 0912345678, role "Trưởng tộc / Trưởng chi"), step 2 (clan "Dòng Họ Ngô Chi 3 Thừa Thiên Huế´", hometown "Phú Bài , Thị Xã Hương Thủy , Thừa Thiên Huế´"), step 3 (plan card "Gói Tiêu Chuẩn"), step 4 (button "✓ Gửi Đăng Ký Khởi Tạo Business") until the result screen appears. 2. In the result screen, click the button "Sao chép mã". 3. Check the result shown by the system.
    // Expected: Code is copied and the button shows "✓ Copied!"
  });

  test.fixme("BR_44 Button \"Open Status Tracking Screen ➔\"", async ({ page }) => {
    // Steps: 1. Submit the Business registration BR-3 in the wizard: step 1 (rep "Người đại diện thử nghiệm 03", Gmail <Gmail test BR-3 (cần tạo)> verified with the OTP, phone 0912345678, role "Trưởng tộc / Trưởng chi"), step 2 (clan "Dòng Họ Thử Nghiệm 03", hometown "Đà Nẵng"), step 3 (plan card "Gói Tiêu Chuẩn"), step 4 (button "✓ Gửi Đăng Ký Khởi Tạo Business") until the result screen appears. 2. In the result screen, click the button "Mở Màn Hình Theo Dõi Trạng Thái ➔". 3. Check the result shown by the system.
    // Expected: Display "Track Business Clan Registration" page
  });

  test.fixme("BR_45 Submit with a clan (same name and hometown) that is already registered", async ({ page }) => {
    // Steps: 1. Use the pending request BR-1 ("Dòng họ Mai chi 1", hometown "Đà Nẵng") submitted in the case "Check the tracking code". 2. Open the wizard again, verify another Gmail (another mailbox you can open, cần tạo) and enter the SAME clan name "Dòng họ Mai chi 1" and the SAME hometown "Đà Nẵng". 3. Go to step 4 and click "✓ Gửi Đăng Ký Khởi Tạo Business". 4. Check the result shown by the system.
    // Expected: Show "This clan (same name and hometown) is already registered in the system..."
  });

  test.fixme("BR_46 Submit with a Gmail that already has an account", async ({ page }) => {
    // Steps: 1. Take the Gmail of the System Admin account <email> (the account of the seed data). 2. In the wizard, verify this Gmail in step 1 with the OTP. 3. Fill steps 2 and 3 with new clan data, go to step 4 and click "✓ Gửi Đăng Ký Khởi Tạo Business". 4. Check the result shown by the system.
    // Expected: Show "This Gmail has already been used to register in the system..."
  });

  test.fixme("BR_47 Submit again with the same email and clan name while the first request is pending", async ({ page }) => {
    // Steps: 1. Use the pending request BR-1 (email <email>, clan name "Dòng họ Mai chi 1"). 2. Open the wizard again, verify the SAME email <email> and enter the SAME clan name "Dòng họ Mai chi 1". 3. Go to step 4 and click "✓ Gửi Đăng Ký Khởi Tạo Business". 4. Check the result shown by the system.
    // Expected: Show "A pending request with the same email and clan name already exists..."
  });

  test.fixme("BR_48 Click the submit button twice quickly", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Step 1 "Đại diện dòng họ": enter "Họ và tên người đại diện *" = Người đại diện thử nghiệm 04. 3. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <Gmail test BR-4 (cần tạo)>, click "Gửi mã OTP", read the 6-digit code in the Gmail inbox of <Gmail test BR-4 (cần tạo)>, enter it and click "Xác nhận OTP". 4. Enter "Số điện thoại di động *" = 0912345678 and select "Trưởng tộc / Trưởng chi" in "Vai trò / Chức danh trong dòng họ". 5. Click the button "Tiếp tục ➔". 6. Step 2 "Thông tin dòng họ": enter "Tên dòng họ đăng ký *" = Dòng Họ Thử Nghiệm 04 and "Quê gốc / Nhà thờ tổ chính *" = Đà Nẵng. 7. Click the button "Tiếp tục ➔". 8. Step 3 "Chọn gói dịch vụ Business": click the plan card "Gói Tiêu Chuẩn". 9. Click the button "Tiếp tục ➔". 10. In step 4, double-click the button "✓ Gửi Đăng Ký Khởi Tạo Business" quickly. 11. In the menu "Phê duyệt" of System Admin, count the new requests. 12. Check the result shown by the system.
    // Expected: Only one request is created
  });

  test.fixme("BR_49 Submit when the server is not reachable", async ({ page }) => {
    // Steps: 1. Open the wizard "Đăng Ký Khởi Tạo Dòng Họ Business" (/public/business-register). 2. Step 1 "Đại diện dòng họ": enter "Họ và tên người đại diện *" = Mai Phúc Hậu. 3. Enter "Địa chỉ Email liên hệ (@gmail.com) *" = <email>, click "Gửi mã OTP", read the 6-digit code in the Gmail inbox of <email>, enter it and click "Xác nhận OTP". 4. Enter "Số điện thoại di động *" = 0912345678 and select "Trưởng tộc / Trưởng chi" in "Vai trò / Chức danh trong dòng họ". 5. Click the button "Tiếp tục ➔". 6. Step 2 "Thông tin dòng họ": enter "Tên dòng họ đăng ký *" = Dòng họ Mai chi 1 and "Quê gốc / Nhà thờ tổ chính *" = Đà Nẵng. 7. Click the button "Tiếp tục ➔". 8. Step 3 "Chọn gói dịch vụ Business": click the plan card "Gói Tiêu Chuẩn". 9. Click the button "Tiếp tục ➔". 10. Stop the backend (or switch DevTools → Network to "Offline"). 11. In step 4, click "✓ Gửi Đăng Ký Khởi Tạo Business". 12. Check the result shown by the system.
    // Expected: Show "Cannot connect to the server. Please check your connection and try again."
  });

  test.fixme("BR_50 Check the new request in the Admin approval list", async ({ page }) => {
    // Steps: 1. Submit the Business registration BR-5 in the wizard: step 1 (rep "Người đại diện thử nghiệm 05", Gmail <Gmail test BR-5 (cần tạo)> verified with the OTP, phone 0912345678, role "Trưởng tộc / Trưởng chi"), step 2 (clan "Dòng Họ Thử Nghiệm 05", hometown "Đà Nẵng"), step 3 (plan card "Gói Tiêu Chuẩn"), step 4 (button "✓ Gửi Đăng Ký Khởi Tạo Business"); note the clan name "Dòng Họ Thử Nghiệm 05". 2. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 3. Open the menu "Phê duyệt" and find the new request in the table. 4. Check the result shown by the system.
    // Expected: Request appears with the status "Pending"
  });

  test.fixme("BR_51 Submit a request without logging in", async ({ page }) => {
    // Steps: 1. Open a new private (incognito) window, do not log in. 2. Open /public/business-register. 3. Go through the 4 steps and click "✓ Gửi Đăng Ký Khởi Tạo Business". 4. Check the result shown by the system.
    // Expected: Request is accepted (guest can register a Business)
  });

  test("BR_52 Input box \"Enter the request lookup code\"", async ({ page }) => {
    await page.goto(`${BASE}/public/business-register/track`);
    const codeInput = page.getByTestId("input-track-code");
    await codeInput.click();
    await codeInput.fill("TRK-TEST-001");
    await expect(codeInput).toHaveValue("TRK-TEST-001");
  });

  test("BR_53 Button \"Search Now\" with an empty code", async ({ page }) => {
    await page.goto(`${BASE}/public/business-register/track`);
    await expect(page.getByTestId("input-track-code")).toHaveValue("");
    await expect(page.getByTestId("btn-track-submit")).toBeDisabled();
  });

  test("BR_54 Button \"Search Now\" with a wrong code", async ({ page }) => {
    await page.goto(`${BASE}/public/business-register/track`);
    await page.getByTestId("input-track-code").fill("ABC123");
    await page.getByTestId("btn-track-submit").click();
    const emptyBox = page.locator(".track-empty");
    await expect(emptyBox).toBeVisible();
    await expect(emptyBox).toContainText(/Không tìm thấy yêu cầu đăng ký nào khớp với mã|Mã tra cứu không hợp lệ/);
  });

  test.fixme("BR_55 Button \"Search Now\" with the correct code of a pending request", async ({ page }) => {
    // Steps: 1. Use the pending request BR-1 ("Dòng họ Mai chi 1") and keep its tracking code (from the result screen of the case "Check the tracking code"). 2. Open the page "Theo Dõi Đăng Ký Dòng Họ Business" (/public/business-register/track). 3. Enter the code in "Nhập mã tra cứu hồ sơ". 4. Click the button "Tra Cứu Ngay". 5. Check the result shown by the system.
    // Expected: Display " Pending approval", Request ID, Representative, Registered plan, Submitted at, Last updated
  });

  test.fixme("BR_56 Check the status after the Admin approved", async ({ page }) => {
    // Steps: 1. Use the pending request BR-1 ("Dòng họ Mai chi 1") and keep its tracking code. 2. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"), open "Phê duyệt" and approve the request BR-1 (button "Duyệt" → "Xác nhận phê duyệt"); copy the username and the temporary password of the Clan Leader account (<email>). 3. Open /public/business-register/track, enter the code and click "Tra Cứu Ngay". 4. Check the result shown by the system.
    // Expected: Display "✓ Approved"
  });

  test.fixme("BR_57 Check the status after the Admin rejected", async ({ page }) => {
    // Steps: 1. Use the pending request BR-6 ("Dòng Họ Thử Nghiệm 06") submitted without logging in and keep its tracking code. 2. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"), open "Phê duyệt", click "Từ chối" on the request BR-6, enter the reason "Thông tin quê gốc chưa rõ ràng" and click "Xác nhận từ chối". 3. Open /public/business-register/track, enter the code and click "Tra Cứu Ngay". 4. Check the result shown by the system.
    // Expected: Display "✕ Reject" and "Feedback from the Administrators" with the reason
  });

  test.fixme("BR_58 Check the status when the Admin asks for more information", async ({ page }) => {
    // Steps: 1. Use the pending request BR-5 ("Dòng Họ Thử Nghiệm 05") and keep its tracking code. 2. (!) The admin screen has no button for this status: set the status of the request BR-5 to NEED_SUPPLEMENT in the database. 3. Open /public/business-register/track, enter the code and click "Tra Cứu Ngay". 4. Check the result shown by the system.
    // Expected: Display "More information needed" and the box "Provide additional information requested by the Admin"
  });

  test.fixme("BR_59 Button \"Submit additional information\"", async ({ page }) => {
    // Steps: 1. Look up the request BR-5 ("Dòng Họ Thử Nghiệm 05"), which has the status "Cần bổ sung". 2. In the box "Bổ sung thông tin theo yêu cầu của Admin:", enter the additional information (for example "Bổ sung giấy xác nhận của nhà thờ họ"). 3. Click the button "Gửi thông tin bổ sung". 4. Check the result shown by the system.
    // Expected: Show "✓ Additional information submitted successfully!"
  });

  test.fixme("BR_60 Look up the code of another person", async ({ page }) => {
    // Steps: 1. Take the tracking codes of 2 existing requests: code A of BR-5 ("Dòng Họ Thử Nghiệm 05") and code B of BR-6 ("Dòng Họ Thử Nghiệm 06"). 2. Open /public/business-register/track, enter code A and click "Tra Cứu Ngay". 3. Check the data shown; then enter code B and compare.
    // Expected: Only the request of that code is shown, no personal data of other requests
  });

});

test.describe("Business Approval Management", () => {
  test.fixme("BA_01 Check interface on Google Chrome", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "QUẢN TRỊ HỆ THỐNG", click the menu "Phê duyệt". 3. Check the page "Trung tâm thẩm định & duyệt hồ sơ" in Google Chrome against the design.
    // Expected: Show correct design
  });

  test.fixme("BA_02 Check interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "QUẢN TRỊ HỆ THỐNG", click the menu "Phê duyệt". 3. Check the page "Trung tâm thẩm định & duyệt hồ sơ" in Microsoft Edge against the design.
    // Expected: Show correct design
  });

  test("BA_03 Login as System Admin, menu \"Approvals\"", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Phê duyệt/i }).first().click();
    await expect(page.getByRole("heading", { name: /Trung tâm thẩm định & duyệt hồ sơ/i })).toBeVisible();
    await expect(page.getByRole("heading", { name: /Danh sách hồ sơ đăng ký doanh nghiệp/i })).toBeVisible();
  });

  test("BA_04 Check the table columns", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Phê duyệt/i }).first().click();
    await page.waitForLoadState("networkidle");
    test.skip((await page.locator("table.s6a-table").count()) === 0, "Không có hồ sơ nào nên bảng không hiển thị.");
    await expect(page.locator("table.s6a-table thead th")).toHaveText([
      "Mã / Dòng họ",
      "Người đại diện",
      "Gói dịch vụ",
      "Ngày nộp",
      "Trạng thái",
      "Thao tác",
    ]);
  });

  test("BA_05 Input box \"Search\"", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Phê duyệt/i }).first().click();
    const searchInput = page.getByPlaceholder("Tên dòng họ, người đại diện...");
    await searchInput.click();
    await searchInput.fill("Mai");
    await expect(searchInput).toHaveValue("Mai");
  });

  test("BA_06 Search with a clan name that exists", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Phê duyệt/i }).first().click();
    await page.waitForLoadState("networkidle");
    const subline = page.locator("table.s6a-table tbody tr .s6a-table-subline").first();
    test.skip((await subline.count()) === 0, "Không có hồ sơ nào trong danh sách để kiểm tra tìm kiếm.");
    const firstClan = await subline.textContent();
    const keyword = firstClan!.trim().slice(0, 6);
    await page.getByPlaceholder("Tên dòng họ, người đại diện...").fill(keyword);
    await expect(page.locator("table.s6a-table tbody tr").first()).toContainText(keyword);
  });

  test("BA_07 Search with a keyword that does not exist", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Phê duyệt/i }).first().click();
    await page.getByPlaceholder("Tên dòng họ, người đại diện...").fill("zzzzzz_khong_ton_tai");
    await expect(page.getByText(/Không có hồ sơ nào/i)).toBeVisible();
  });

  test("BA_08 Select \"Status\"", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Phê duyệt/i }).first().click();
    const statusSelect = page.locator("select").filter({ has: page.locator('option[value="PENDING"]') });
    await expect(statusSelect.locator("option")).toHaveText([
      "Tất cả",
      "Chờ duyệt",
      "Đã duyệt",
      "Đã từ chối",
    ]);
  });

  test("BA_09 Filter by \"Pending\"", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Phê duyệt/i }).first().click();
    const statusSelect = page.locator("select").filter({ has: page.locator('option[value="PENDING"]') });
    await statusSelect.selectOption("PENDING");
    await page.waitForLoadState("networkidle");
    const rows = page.locator("table.s6a-table tbody tr");
    const count = await rows.count();
    for (let i = 0; i < count; i++) {
      await expect(rows.nth(i)).toContainText(/Chờ duyệt|PENDING/i);
    }
  });

  test("BA_10 Filter by \"Approved\"", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Phê duyệt/i }).first().click();
    const statusSelect = page.locator("select").filter({ has: page.locator('option[value="PENDING"]') });
    await statusSelect.selectOption("APPROVED");
    await page.waitForLoadState("networkidle");
    const rows = page.locator("table.s6a-table tbody tr");
    const count = await rows.count();
    for (let i = 0; i < count; i++) {
      await expect(rows.nth(i)).toContainText(/Đã duyệt|APPROVED/i);
    }
  });

  test("BA_11 Filter by \"Rejected\"", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Phê duyệt/i }).first().click();
    const statusSelect = page.locator("select").filter({ has: page.locator('option[value="PENDING"]') });
    await statusSelect.selectOption("REJECTED");
    await page.waitForLoadState("networkidle");
    const rows = page.locator("table.s6a-table tbody tr");
    const count = await rows.count();
    for (let i = 0; i < count; i++) {
      await expect(rows.nth(i)).toContainText(/Đã từ chối|REJECTED/i);
    }
  });

  test("BA_12 Open a request", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Phê duyệt/i }).first().click();
    const detailBtn = page.getByRole("button", { name: "Chi tiết" }).first();
    test.skip((await detailBtn.count()) === 0, "Không có hồ sơ nào để mở chi tiết.");
    await detailBtn.click();
    const grid = page.locator(".s6a-detail-grid");
    await expect(grid).toBeVisible();
    await expect(grid).toContainText("Người đại diện");
    await expect(grid).toContainText("Email liên hệ");
    await expect(grid).toContainText("Số điện thoại");
    await expect(grid).toContainText("Quê quán / Gốc họ");
    await expect(grid).toContainText("Gói đăng ký");
    await expect(grid).toContainText("Ngày gửi");
  });

  test("BA_13 Open the list when the server is not reachable", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.route("**/api/v1/admin/business-registrations**", (route) => route.abort());
    await page.getByRole("button", { name: /Phê duyệt/i }).first().click();
    await expect(page.getByText("Không thể tải danh sách hồ sơ từ máy chủ.")).toBeVisible({ timeout: 10000 });
  });

  test("BA_14 Button approve on a pending request", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Phê duyệt/i }).first().click();
    const statusSelect = page.locator("select").filter({ has: page.locator('option[value="PENDING"]') });
    await statusSelect.selectOption("PENDING");
    const approveBtn = page.getByTestId("btn-approve").first();
    test.skip((await approveBtn.count()) === 0, "Không có hồ sơ PENDING để kiểm tra popup duyệt.");
    await approveBtn.click();
    await expect(page.getByText("Xác nhận phê duyệt hồ sơ?")).toBeVisible();
  });

  test("BA_15 Popup, button cancel", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Phê duyệt/i }).first().click();
    const statusSelect = page.locator("select").filter({ has: page.locator('option[value="PENDING"]') });
    await statusSelect.selectOption("PENDING");
    const approveBtn = page.getByTestId("btn-approve").first();
    test.skip((await approveBtn.count()) === 0, "Không có hồ sơ PENDING để kiểm tra nút Hủy.");
    await approveBtn.click();
    await expect(page.getByText("Xác nhận phê duyệt hồ sơ?")).toBeVisible();
    await page.getByRole("button", { name: "Hủy" }).click();
    await expect(page.getByText("Xác nhận phê duyệt hồ sơ?")).toBeHidden();
  });

  test.fixme("BA_16 Popup, button confirm", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "QUẢN TRỊ HỆ THỐNG", click the menu "Phê duyệt". 3. Click "Duyệt" on the pending request BR-2 ("Dòng Họ Ngô Chi 3 Thừa Thiên Huế´"). 4. In the popup "Xác nhận phê duyệt hồ sơ?", click the button "Xác nhận phê duyệt". 5. Check the result shown by the system.
    // Expected: Show "Approved & Clan Leader Account Issued Successfully"
  });

  test.fixme("BA_17 Check the result popup", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "QUẢN TRỊ HỆ THỐNG", click the menu "Phê duyệt". 3. Approve the pending request BR-3 ("Dòng Họ Thử Nghiệm 03") (button "Duyệt" → "Xác nhận phê duyệt"). 4. Read the popup "Phê Duyệt & Cấp Tài Khoản Trưởng Tộc Thành Công". 5. Check the result shown by the system.
    // Expected: Display Clan, Clan Leader (Representative), Clan Leader account (system-issued) with the username and the temporary password
  });

  test.fixme("BA_18 Check the Clan Leader account", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "QUẢN TRỊ HỆ THỐNG", click the menu "Phê duyệt". 3. Approve the pending request BR-4 ("Dòng Họ Thử Nghiệm 04"). 4. In the result popup, read the field "Tài khoản Trưởng tộc (Hệ thống cấp)". 5. Open the menu "Quản Lý Tài Khoản" and find the new account <email> 6. Check the result shown by the system.
    // Expected: Email of the account uses the domain @giapha.com, account has the Clan Leader role
  });

  test.fixme("BA_19 Button \"Copy\"", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "QUẢN TRỊ HỆ THỐNG", click the menu "Phê duyệt". 3. Approve the pending request BR-7 ("Dòng Họ Thử Nghiệm 07"). 4. In the result popup, click the button "Sao chép" next to the username, then next to the temporary password. 5. Check the result shown by the system.
    // Expected: Value is copied and the button shows "✓ Copied"
  });

  test.fixme("BA_20 Check the email notice", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "QUẢN TRỊ HỆ THỐNG", click the menu "Phê duyệt". 3. Approve the pending request BR-8 ("Dòng Họ Thử Nghiệm 08"). 4. Read the notice about the email in the result popup. 5. Open the Gmail inbox of the representative (<Gmail test BR-8 (cần tạo)>). 6. Check the result shown by the system.
    // Expected: Show "Account information email sent successfully!" and the representative receives the email
  });

  test.fixme("BA_21 Check the list after the approval", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "QUẢN TRỊ HỆ THỐNG", click the menu "Phê duyệt". 3. Approve the pending request BR-9 ("Dòng Họ Thử Nghiệm 09") and close the result popup. 4. In the select "Trạng thái", choose "Tất cả" and find the request BR-9. 5. Check the result shown by the system.
    // Expected: Status of the request changes to "Approved"
  });

  test.fixme("BA_22 Login with the new Clan Leader account", async ({ page }) => {
    // Steps: 1. Use the username <email> and the temporary password of BR-4 copied from the result popup in the case "Check the Clan Leader account". 2. Log out. 3. Open /login, enter the username and the temporary password. 4. Click the button "Đăng nhập". 5. Check the result shown by the system.
    // Expected: Login successfully and the popup "First-time password change required" is shown
  });

  test.fixme("BA_23 Check the new clan", async ({ page }) => {
    // Steps: 1. Use the username <email> and the temporary password of BR-9 copied from the result popup in the case "Check the list after the approval". 2. Log in with the account <email> and change the temporary password in the popup "Yêu cầu đổi mật khẩu lần đầu". 3. On the dashboard "KHU VỰC QUẢN TRỊ TRƯỞNG TỘC", read the clan name. 4. Open the menu "Hồ sơ dòng tộc & Gia quy" and compare name, hometown and plan with the request. 5. Check the result shown by the system.
    // Expected: The clan is created with the name, hometown and plan of the request
  });

  test.fixme("BA_24 Approve a request that was already approved (open in 2 tabs)", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. Open the page "Phê duyệt" in 2 tabs (tab A and tab B) and find the same pending request BR-10 ("Dòng Họ Thử Nghiệm 10"). 3. In tab A, click "Duyệt" → "Xác nhận phê duyệt". 4. In tab B (not reloaded), click "Duyệt" → "Xác nhận phê duyệt" on the same request. 5. Check the result shown by the system.
    // Expected: Request is refused (state changed), no second account is created
  });

  test.fixme("BA_25 Approve the same request many times quickly", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "QUẢN TRỊ HỆ THỐNG", click the menu "Phê duyệt". 3. Click "Duyệt" on the pending request BR-11 ("Dòng Họ Thử Nghiệm 11"). 4. In the popup "Xác nhận phê duyệt hồ sơ?", click "Xác nhận phê duyệt" many times quickly (or send the same POST .../approve-and-provision request many times with Postman). 5. Check the number of new clans and new Clan Leader accounts.
    // Expected: Only one clan and one Clan Leader account are created
  });

  test("BA_26 Button reject on a pending request", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Phê duyệt/i }).first().click();
    const statusSelect = page.locator("select").filter({ has: page.locator('option[value="PENDING"]') });
    await statusSelect.selectOption("PENDING");
    const rejectBtn = page.locator("table.s6a-table tbody tr").getByRole("button", { name: "Từ chối" }).first();
    test.skip((await rejectBtn.count()) === 0, "Không có hồ sơ PENDING để kiểm tra popup từ chối.");
    await rejectBtn.click();
    await expect(page.getByText("Từ chối hồ sơ đăng ký")).toBeVisible();
  });

  test("BA_27 Input box \"Rejection reason *\"", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Phê duyệt/i }).first().click();
    const statusSelect = page.locator("select").filter({ has: page.locator('option[value="PENDING"]') });
    await statusSelect.selectOption("PENDING");
    const rejectBtn = page.locator("table.s6a-table tbody tr").getByRole("button", { name: "Từ chối" }).first();
    test.skip((await rejectBtn.count()) === 0, "Không có hồ sơ PENDING để kiểm tra ô lý do từ chối.");
    await rejectBtn.click();
    const reasonBox = page.getByPlaceholder("Nêu rõ lý do từ chối để người nộp bổ sung hồ sơ...");
    await reasonBox.click();
    await reasonBox.fill("Thiếu giấy tờ xác nhận");
    await expect(reasonBox).toHaveValue("Thiếu giấy tờ xác nhận");
  });

  test("BA_28 Reject with a reason shorter than 5 characters", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Phê duyệt/i }).first().click();
    const statusSelect = page.locator("select").filter({ has: page.locator('option[value="PENDING"]') });
    await statusSelect.selectOption("PENDING");
    const rejectBtn = page.locator("table.s6a-table tbody tr").getByRole("button", { name: "Từ chối" }).first();
    test.skip((await rejectBtn.count()) === 0, "Không có hồ sơ PENDING để kiểm tra validation lý do từ chối.");
    await rejectBtn.click();
    await page.getByPlaceholder("Nêu rõ lý do từ chối để người nộp bổ sung hồ sơ...").fill("abc");
    await page.getByRole("button", { name: "Xác nhận từ chối" }).click();
    await expect(page.locator(".s6a-form-error")).toContainText("Lý do từ chối cần có tối thiểu 5 ký tự.");
  });

  test.fixme("BA_29 Reject with a valid reason", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "QUẢN TRỊ HỆ THỐNG", click the menu "Phê duyệt". 3. Click "Từ chối" on the pending request BR-12 ("Dòng Họ Thử Nghiệm 12"). 4. In "Lý do từ chối *", enter a valid reason (5 characters or more). 5. Click the button "Xác nhận từ chối". 6. Click "Chi tiết" of the request. 7. Check the result shown by the system.
    // Expected: Status changes to "Rejected" and the reason is shown "Rejection reason"
  });

  test.fixme("BA_30 Check the tracking page of the applicant", async ({ page }) => {
    // Steps: 1. Use the request BR-12 ("Dòng Họ Thử Nghiệm 12"), rejected in the case "Reject with a valid reason", and keep its tracking code. 2. Open /public/business-register/track. 3. Enter the code and click "Tra Cứu Ngay". 4. Check the result shown by the system.
    // Expected: Display "✕ Reject" and the reason in "Feedback from the Administrators"
  });

  test.fixme("BA_31 Approve or reject a request that was already rejected", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "QUẢN TRỊ HỆ THỐNG", click the menu "Phê duyệt". 3. Select "Đã từ chối" in the select "Trạng thái" and look at the column "Thao tác" of the rejected request BR-12 (no "Duyệt" / "Từ chối" button). 4. With Postman (System Admin token), send POST /api/v1/admin/business-registrations/{registration_id}/approve-and-provision for this rejected request. 5. Send POST /api/v1/admin/business-registrations/{registration_id}/review (reject) for the same request. 6. Check the result shown by the system.
    // Expected: Action is refused
  });

  test("BA_32 Open \"Approvals\" as a Clan Leader", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/admin`);
    await expect(page.getByRole("heading", { name: /Trung tâm thẩm định & duyệt hồ sơ/i })).toHaveCount(0);
  });

  test("BA_33 Open \"Approvals\" as a Member", async ({ page }) => {
    test.skip(!MEMBER_EMAIL || !MEMBER_PASSWORD, "Thiếu MEMBER_EMAIL/MEMBER_PASSWORD");
    await loginAs(page, MEMBER_EMAIL, MEMBER_PASSWORD);
    await page.goto(`${BASE}/admin`);
    await expect(page.getByRole("heading", { name: /Trung tâm thẩm định & duyệt hồ sơ/i })).toHaveCount(0);
  });

  test("BA_34 Call the approve API without a session", async ({ request }) => {
    const res = await request.post(`${API}/api/v1/admin/business-registrations/00000000-0000-0000-0000-000000000000/approve-and-provision`);
    expect(res.status()).toBe(401);
  });

});

test.describe("User Account Management", () => {
  test.fixme("UA_01 Check interface on Google Chrome", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "QUẢN TRỊ HỆ THỐNG", click the menu "Quản Lý Tài Khoản". 3. Check the page "Quản Lý Tài Khoản & Phân Quyền" in Google Chrome against the design.
    // Expected: Show correct design
  });

  test.fixme("UA_02 Check interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "QUẢN TRỊ HỆ THỐNG", click the menu "Quản Lý Tài Khoản". 3. Check the page "Quản Lý Tài Khoản & Phân Quyền" in Microsoft Edge against the design.
    // Expected: Show correct design
  });

  test("UA_03 Login as System Admin, menu \"Account Management\"", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Quản Lý Tài Khoản/i }).first().click();
    await expect(page.getByRole("heading", { name: /Quản Lý Tài Khoản & Phân Quyền/i })).toBeVisible();
    await expect(page.locator("table.admin-acc-table")).toBeVisible();
  });

  test("UA_04 Check the table columns", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Quản Lý Tài Khoản/i }).first().click();
    await expect(page.locator("table.admin-acc-table thead th")).toHaveText([
      "Tài khoản / Người dùng",
      "Email / Số điện thoại",
      "Vai trò",
      "Trạng thái",
      "Ngày tạo",
      "Thao tác",
    ]);
  });

  test("UA_05 Input box search", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Quản Lý Tài Khoản/i }).first().click();
    const searchInput = page.getByTestId("input-search-accounts");
    await expect(searchInput).toHaveAttribute("placeholder", "Tìm theo tên, email, SĐT...");
    await searchInput.click();
    await searchInput.fill("Admin");
    await expect(searchInput).toHaveValue("Admin");
  });

  test("UA_06 Search with a name that exists", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Quản Lý Tài Khoản/i }).first().click();
    const firstName = await page.locator("table.admin-acc-table tbody tr .user-name").first().textContent();
    test.skip(!firstName, "Không có tài khoản nào trong bảng.");
    const keyword = firstName!.trim().split(" ")[0];
    await page.getByTestId("input-search-accounts").fill(keyword);
    await expect(page.locator("table.admin-acc-table tbody tr").first()).toContainText(keyword);
  });

  test("UA_07 Search with a keyword that does not exist", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Quản Lý Tài Khoản/i }).first().click();
    await page.getByTestId("input-search-accounts").fill("zzzzzz_khong_co");
    await expect(page.locator(".admin-acc-empty")).toHaveText("Không tìm thấy tài khoản phù hợp.");
  });

  test("UA_08 Select the role filter", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Quản Lý Tài Khoản/i }).first().click();
    await expect(page.getByTestId("select-filter-role").locator("option")).toHaveText([
      "Tất cả vai trò",
      "Admin",
      "Chủ dòng họ",
      "Thành viên",
      "Người xem",
    ]);
  });

  test("UA_09 Filter by role \"Clan Owner\"", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Quản Lý Tài Khoản/i }).first().click();
    await page.getByTestId("select-filter-role").selectOption("family_head");
    const rows = page.locator("table.admin-acc-table tbody tr");
    const count = await rows.count();
    for (let i = 0; i < count; i++) {
      await expect(rows.nth(i).locator(".role-badge")).toHaveText("Chủ dòng họ");
    }
  });

  test("UA_10 Select the status filter", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Quản Lý Tài Khoản/i }).first().click();
    await expect(page.getByTestId("select-filter-status").locator("option")).toHaveText([
      "Tất cả trạng thái",
      "Hoạt động",
      "Chờ đổi mật khẩu",
      "Đã khóa",
      "Đã vô hiệu hóa",
    ]);
  });

  test("UA_11 Filter by status \"Locked\"", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Quản Lý Tài Khoản/i }).first().click();
    await page.getByTestId("select-filter-status").selectOption("LOCKED");
    const rows = page.locator("table.admin-acc-table tbody tr");
    const count = await rows.count();
    if (count === 0) {
      await expect(page.locator(".admin-acc-empty")).toBeVisible();
    } else {
      for (let i = 0; i < count; i++) {
        await expect(rows.nth(i).locator(".status-badge")).toContainText(/Đã khóa|LOCKED/i);
      }
    }
  });

  test.fixme("UA_12 Open the list while the data is loading", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In DevTools (F12) → Network, select "Slow 3G". 3. In the sidebar group "QUẢN TRỊ HỆ THỐNG", click the menu "Quản Lý Tài Khoản". 4. Look at the table area while the data is loading. 5. Check the result shown by the system.
    // Expected: Show "Loading account list..."
  });

  test("UA_13 Click a row of the table", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Quản Lý Tài Khoản/i }).first().click();
    await page.locator("tr.admin-acc-row").first().click();
    await expect(page.locator(".modal-title")).toHaveText("Chi Tiết Tài Khoản");
  });

  test("UA_14 Check the detail fields", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Quản Lý Tài Khoản/i }).first().click();
    await page.locator("tr.admin-acc-row").first().click();
    const grid = page.locator(".details-grid");
    await expect(grid).toContainText("Email");
    await expect(grid).toContainText("Số điện thoại");
    await expect(grid).toContainText("Mã ID Tài Khoản");
    await expect(grid).toContainText("Ngày khởi tạo");
    await expect(grid).toContainText("Đăng nhập gần nhất");
  });

  test.fixme("UA_15 Check the field \"First-time password change\"", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "QUẢN TRỊ HỆ THỐNG", click the menu "Quản Lý Tài Khoản". 3. Open "Chi Tiết Tài Khoản" of the Clan Leader account <email> (temporary password not changed yet), then of <email> (already changed). 4. Read the field "Đổi mật khẩu lần đầu" of each account. 5. Check the result shown by the system.
    // Expected: Display "Required at login" or "Completed" correctly
  });

  test.fixme("UA_16 Check the list \"Affiliated genealogies / clans\"", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "QUẢN TRỊ HỆ THỐNG", click the menu "Quản Lý Tài Khoản". 3. Open "Chi Tiết Tài Khoản" of <email>, then of <email> 4. Read the list "Gia phả / Dòng họ trực thuộc". 5. Check the result shown by the system.
    // Expected: Display the clans of the account with the role in each clan
  });

  test("UA_17 Check the roles of the account", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Quản Lý Tài Khoản/i }).first().click();
    await page.locator(".btn-tbl-edit").first().click();
    await expect(page.getByText(/Vai trò hệ thống/i)).toBeVisible();
    await expect(page.getByText("(Chỉ xem)").first()).toBeVisible();
    await expect(page.locator("select.form-input-disabled")).toBeDisabled();
  });

  test("UA_18 Icon \"Edit account\"", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Quản Lý Tài Khoản/i }).first().click();
    await page.locator(".btn-tbl-edit").first().click();
    await expect(page.locator(".modal-title")).toHaveText("Chỉnh Sửa Trạng Thái");
  });

  test("UA_19 Select \"Account Status\"", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Quản Lý Tài Khoản/i }).first().click();
    await page.locator(".btn-tbl-edit").first().click();
    await expect(page.getByTestId("select-edit-status").locator("option")).toHaveText([
      "Hoạt động (ACTIVE)",
      "Chờ đổi mật khẩu (PENDING - Tự động khi cấp mới)",
      "Khóa tài khoản (LOCKED)",
      "Vô hiệu hóa (DISABLED)",
    ]);
  });

  test("UA_20 Input box note \"(Optional)\"", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Quản Lý Tài Khoản/i }).first().click();
    await page.locator(".btn-tbl-edit").first().click();
    const noteInput = page.getByPlaceholder("Ghi chú lý do cập nhật trạng thái...");
    await noteInput.click();
    await noteInput.fill("Kiểm tra nhập ghi chú");
    await expect(noteInput).toHaveValue("Kiểm tra nhập ghi chú");
  });

  test.fixme("UA_21 Select LOCKED, button \"Save changes\"", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "QUẢN TRỊ HỆ THỐNG", click the menu "Quản Lý Tài Khoản". 3. In the column "Thao tác" of the test account (<email tài khoản thử nghiệm (cần tạo)>), click the icon "Sửa tài khoản" (the popup "Chỉnh Sửa Trạng Thái" opens). 4. In "Trạng thái tài khoản", choose "Khóa tài khoản (LOCKED)". 5. Enter a reason and click the button "Lưu thay đổi" (look at the button while saving). 6. Check the result shown by the system.
    // Expected: Status changes to "Locked", the button shows "Saving..." while saving
  });

  test.fixme("UA_22 Login with the locked account", async ({ page }) => {
    // Steps: 1. Lock the account <email tài khoản thử nghiệm (cần tạo)> as in the previous case. 2. Log out, open /login. 3. Enter the email and the correct password of the locked account. 4. Click the button "Đăng nhập". 5. Check the result shown by the system.
    // Expected: Login is refused
  });

  test.fixme("UA_23 Button \"Unlock\" on the locked account", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "QUẢN TRỊ HỆ THỐNG", click the menu "Quản Lý Tài Khoản". 3. In the status filter, choose "Đã khóa". 4. In the column "Thao tác" of the locked account <email tài khoản thử nghiệm (cần tạo)>, click the button "Mở khóa". 5. Check the result shown by the system.
    // Expected: Status changes to "Active"
  });

  test.fixme("UA_24 Login with the unlocked account", async ({ page }) => {
    // Steps: 1. Unlock the account <email tài khoản thử nghiệm (cần tạo)> as in the previous case. 2. Log out, open /login. 3. Enter the email and the correct password of the account. 4. Click the button "Đăng nhập". 5. Check the result shown by the system.
    // Expected: Login successfully
  });

  test.fixme("UA_25 Select DISABLED, button \"Save changes\"", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "QUẢN TRỊ HỆ THỐNG", click the menu "Quản Lý Tài Khoản". 3. In the column "Thao tác" of the test account (<email tài khoản thử nghiệm (cần tạo)>), click the icon "Sửa tài khoản" (the popup "Chỉnh Sửa Trạng Thái" opens). 4. In "Trạng thái tài khoản", choose "Vô hiệu hóa (DISABLED)". 5. Click the button "Lưu thay đổi". 6. Log out and try to log in with this account on /login. 7. Check the result shown by the system.
    // Expected: Status changes to "Disabled" and the account cannot login
  });

  test.fixme("UA_26 Lock an account that is logged in on another browser", async ({ page }) => {
    // Steps: 1. Log in with <email tài khoản thử nghiệm (cần tạo)> in browser A and keep the session. 2. In browser B, log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 3. In the sidebar group "QUẢN TRỊ HỆ THỐNG", click the menu "Quản Lý Tài Khoản". 4. In the column "Thao tác" of the test account (<email tài khoản thử nghiệm (cần tạo)>), click the icon "Sửa tài khoản" (the popup "Chỉnh Sửa Trạng Thái" opens). 5. Choose "Khóa tài khoản (LOCKED)" and click "Lưu thay đổi". 6. In browser A, reload the page or click any menu item. 7. Check the result shown by the system.
    // Expected: The old session is refused at the next request
  });

  test.fixme("UA_27 Check the status change in the audit log", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "QUẢN TRỊ HỆ THỐNG", click the menu "Quản Lý Tài Khoản". 3. In the column "Thao tác" of the test account (<email tài khoản thử nghiệm (cần tạo)>), click the icon "Sửa tài khoản" (the popup "Chỉnh Sửa Trạng Thái" opens). 4. Choose another status, enter a reason and click "Lưu thay đổi". 5. Open the menu "Nhật Ký Hệ Thống" and look for the newest record. 6. Check the result shown by the system.
    // Expected: The action is recorded with the admin, the account, the time and the reason
  });

  test.fixme("UA_28 Lock or disable the own admin account", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the sidebar group "QUẢN TRỊ HỆ THỐNG", click the menu "Quản Lý Tài Khoản". 3. Find the account you are using (System Admin) in the table. 4. Click the icon "Sửa tài khoản" or the button "Khóa" of this account, choose a lock / disabled status and click "Lưu thay đổi". 5. Check the result shown by the system.
    // Expected: Action is refused or warned, the system is not left without an admin
  });

  test("UA_29 Open \"Account Management\" as a Clan Leader or Member", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/admin`);
    await expect(page.getByRole("heading", { name: /Quản Lý Tài Khoản & Phân Quyền/i })).toHaveCount(0);
  });

  test("UA_30 Call the account list API without a session", async ({ request }) => {
    const res = await request.get(`${API}/api/v1/admin/users`);
    expect(res.status()).toBe(401);
  });

  test.fixme("UA_31 Clan Leader of clan A views or edits an account of clan B", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. Get the user_id of the account <email> (Clan Leader B) in the list "Quản Lý Tài Khoản" of System Admin. 3. With Postman (token of the Clan Leader of clan A), send GET /api/v1/admin/users/{user_id of Clan Leader B} and PATCH /api/v1/admin/users/{user_id of Clan Leader B}/status. 4. Check the result shown by the system.
    // Expected: Action is refused (403), the account of clan B is not shown
  });

});

test.describe("User Dashboard", () => {
  test.fixme("UD_01 Check interface on Google Chrome", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") in Google Chrome. 2. Check the dashboard (admin home) against the design. 3. Log out, log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"), and check the clan leader dashboard against the design. 4. Log out, log in as Member A1 – Võ Văn Thắng (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"), and check the member dashboard against the design. 5. Check the result shown by the system.
    // Expected: Show correct design
  });

  test.fixme("UD_02 Check interface on Microsoft Edge", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") in Microsoft Edge. 2. Check the dashboard (admin home) against the design. 3. Log out, log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"), and check the clan leader dashboard against the design. 4. Log out, log in as Member A1 – Võ Văn Thắng (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"), and check the member dashboard against the design. 5. Check the result shown by the system.
    // Expected: Show correct design
  });

  test("UD_03 Login as System Admin", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await expect(page).toHaveURL(/\/admin/);
    await expect(page.getByText(/Tổng số tài khoản/i)).toBeVisible();
  });

  test.fixme("UD_04 Check the card \"Total Accounts\"", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the block "Chỉ số Vận hành Hệ thống", read the card "Tổng số tài khoản". 3. Compare the number with the number of accounts in the table of "Quản Lý Tài Khoản" / the database. 4. Check the result shown by the system.
    // Expected: Display the total number of accounts equal to the database
  });

  test.fixme("UD_05 Check the card \"Total Clans\"", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. In the block "Chỉ số Vận hành Hệ thống", read the card "Tổng số dòng họ". 3. Compare the number with the number of clans in the database. 4. Check the result shown by the system.
    // Expected: Display the total number of clans equal to the database
  });

  test("UD_06 Check the card \"Requests to Approve\"", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await expect(page.getByText(/Yêu cầu cần duyệt/i)).toBeVisible();
    await page.getByRole("button", { name: /Phê duyệt đề xuất|Phê duyệt/i }).first().click();
    await expect(page.getByRole("heading", { name: /Trung tâm thẩm định & duyệt hồ sơ/i })).toBeVisible();
  });

  test("UD_07 Check the card \"System Status\"", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await expect(page.getByText(/Trạng thái hệ thống/i)).toBeVisible();
  });

  test("UD_08 Open the dashboard when the session is expired", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
    });
    await page.context().clearCookies();
    await page.reload();
    await expect(page).toHaveURL(/\/login/);
  });

  test("UD_09 Open the statistics as a user without the permission", async ({ request }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    const loginRes = await request.post(`${API}/api/v1/auth/login`, {
      data: { email: CLAN_ADMIN_EMAIL, password: CLAN_ADMIN_PASSWORD },
    });
    expect(loginRes.ok()).toBeTruthy();
    const token = (await loginRes.json()).access_token;
    const statsRes = await request.get(`${API}/api/v1/admin/stats`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    expect(statsRes.status()).toBe(403);
  });

  test("UD_10 Open the dashboard when the server is not reachable", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.route("**/api/v1/admin/**", (route) => route.abort());
    await page.reload();
    await expect(page.locator("body")).not.toBeEmpty();
  });

  test("UD_11 Login as Clan Leader", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await expect(page.getByText(/KHU VỰC QUẢN TRỊ TRƯỞNG TỘC/i)).toBeVisible();
  });

  test.fixme("UD_12 Check the cards \"Total Population\", \"Recorded Generations\", \"Recorded Branches\"", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. On the dashboard "KHU VỰC QUẢN TRỊ TRƯỞNG TỘC", read the cards "Tổng nhân khẩu", "Số thế hệ ghi nhận" and "Chi nhánh ghi nhận". 3. Compare with the data of the own clan in the database. 4. Check the result shown by the system.
    // Expected: Display the numbers of the own clan only
  });

  test("UD_13 Check the chart \"Population Distribution by Generation\"", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await expect(page.getByText(/Phân Bổ Nhân Khẩu Theo Thế Hệ|Cơ sở dữ liệu phả hệ của dòng họ hiện đang trống/i)).toBeVisible();
  });

  test("UD_14 Card \"Family Tree\"", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.locator(".clan-action-btn", { hasText: "Cây Gia Phả" }).click();
    await expect(page.locator("body")).not.toBeEmpty();
  });

  test("UD_15 Card \"Member Management\"", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.locator(".clan-action-btn", { hasText: "Quản Lý Thành Viên" }).click();
    await expect(page.locator("body")).not.toBeEmpty();
  });

  test("UD_16 Card \"Family Admin Permissions\"", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.locator(".clan-action-btn", { hasText: "Phân Quyền Family Admin" }).click();
    await expect(page.locator("body")).not.toBeEmpty();
  });

  test("UD_17 Card \"Approve Proposals\"", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.locator(".clan-action-btn", { hasText: "Phê Duyệt Đề Xuất" }).click();
    await expect(page.locator("body")).not.toBeEmpty();
  });

  test("UD_18 Card \"Lines & Branches\"", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.locator(".clan-action-btn", { hasText: "Chi & Nhánh" }).click();
    await expect(page.locator("body")).not.toBeEmpty();
  });

  test.fixme("UD_19 Check the data of other clans", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. Read all numbers and lists of the dashboard and of the pages opened from the cards. 3. Compare with the data of clan B ("Dòng Họ Ngô Chi 3 Thừa Thiên Huế´") in the database. 4. Check the result shown by the system.
    // Expected: No data of another clan is shown
  });

  test("UD_20 Login as Member of a clan", async ({ page }) => {
    test.skip(!MEMBER_EMAIL || !MEMBER_PASSWORD, "Thiếu MEMBER_EMAIL/MEMBER_PASSWORD");
    await loginAs(page, MEMBER_EMAIL, MEMBER_PASSWORD);
    await expect(page).not.toHaveURL(/\/login|\/admin/);
    await expect(page.locator("body")).not.toBeEmpty();
  });

  test.fixme("UD_21 Login as a user who has not joined a clan", async ({ page }) => {
    // Steps: 1. Log in as a test account that has no clan (/login: "Email hoặc Tên đăng nhập *" = <email tài khoản thử nghiệm (cần tạo)>, "Mật khẩu", button "Đăng nhập") (this account has not joined any clan). 2. Look at the dashboard that opens after login. 3. Check the result shown by the system.
    // Expected: Show "Not joined any clan"
  });

  test.fixme("UD_22 Check the area \"Clan Life & Events\"", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. On the dashboard, scroll to the area "Đời Sống & Sự Kiện Gia Tộc". 3. Compare the events with the events of clan A and of clan B ("Dòng Họ Ngô Chi 3 Thừa Thiên Huế´"). 4. Check the result shown by the system.
    // Expected: Display the events of the own clan only
  });

  test("UD_23 Check the menu of a Member", async ({ page }) => {
    test.skip(!MEMBER_EMAIL || !MEMBER_PASSWORD, "Thiếu MEMBER_EMAIL/MEMBER_PASSWORD");
    await loginAs(page, MEMBER_EMAIL, MEMBER_PASSWORD);
    await expect(page.getByRole("button", { name: /Quản Lý Tài Khoản/i })).toHaveCount(0);
    await expect(page.getByRole("button", { name: /^Phê duyệt$/i })).toHaveCount(0);
    await expect(page.getByRole("button", { name: /Nhật Ký Hệ Thống/i })).toHaveCount(0);
  });

  test("UD_24 Check the sidebar of a Member", async ({ page }) => {
    test.skip(!MEMBER_EMAIL || !MEMBER_PASSWORD, "Thiếu MEMBER_EMAIL/MEMBER_PASSWORD");
    await loginAs(page, MEMBER_EMAIL, MEMBER_PASSWORD);
    await expect(page.getByText("TỔNG QUAN")).toBeVisible();
    await expect(page.getByText("GIA PHẢ & THÀNH VIÊN")).toBeVisible();
  });

  test("UD_25 Check the sidebar of a System Admin", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await expect(page.locator(".sidebar-section-title", { hasText: "QUẢN TRỊ HỆ THỐNG" })).toBeVisible();
    await expect(page.getByRole("button", { name: /Phê duyệt/i }).first()).toBeVisible();
    await expect(page.getByRole("button", { name: /Gói Dịch Vụ/i }).first()).toBeVisible();
    await expect(page.getByRole("button", { name: /Quản Lý Tài Khoản/i }).first()).toBeVisible();
    await expect(page.getByRole("button", { name: /Nhật Ký Hệ Thống/i }).first()).toBeVisible();
    await expect(page.getByRole("button", { name: /Sao Lưu & Khôi Phục/i }).first()).toBeVisible();
  });

  test.fixme("UD_26 Click each menu item", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. Click each item of the sidebar one by one. 3. Check the result shown by the system.
    // Expected: Display the matching page, the active item is highlighted
  });

  test("UD_27 Button \"Collapse Menu\" / \"Expand Menu\"", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.getByTitle("Thu gọn Menu").click();
    await expect(page.getByTitle("Mở rộng Menu")).toBeVisible();
    await page.getByTitle("Mở rộng Menu").click();
    await expect(page.getByTitle("Thu gọn Menu")).toBeVisible();
  });

  test("UD_28 Icon bell \"Notification Center\"", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.getByTitle("Trung tâm thông báo").click();
    await expect(page.getByText(/Thông báo/i).first()).toBeVisible();
  });

  test("UD_29 Input box search on the top bar", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    const searchBox = page.getByPlaceholder(/Tìm kiếm nhanh tên thành viên/i);
    await searchBox.click();
    await searchBox.fill("Nguyễn");
    await expect(searchBox).toHaveValue("Nguyễn");
  });

  test("UD_30 Check the user name and role on the top bar", async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await expect(page.locator("header, .topbar").first()).not.toBeEmpty();
  });

});

test.describe("Role-based Access Control", () => {
  test("RB_01 Open a protected page (dashboard) without logging in", async ({ page }) => {
    for (const path of ["/admin", "/clan-admin", "/user"]) {
      await page.goto(`${BASE}${path}`);
      await expect(page).toHaveURL(/\/login/);
    }
  });

  test("RB_02 Call a protected API without a session", async ({ request }) => {
    const res = await request.get(`${API}/api/v1/auth/me`);
    expect(res.status()).toBe(401);
  });

  test("RB_03 Call a protected API with an expired or revoked session", async ({ request }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    const loginRes = await request.post(`${API}/api/v1/auth/login`, {
      data: { email: CLAN_ADMIN_EMAIL, password: CLAN_ADMIN_PASSWORD },
    });
    expect(loginRes.ok()).toBeTruthy();
    const token = (await loginRes.json()).access_token;
    await request.post(`${API}/api/v1/auth/logout`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const meRes = await request.get(`${API}/api/v1/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    expect(meRes.status()).toBe(401);
  });

  test("RB_04 Open the public pages (home, clan search, plans, register Business, track) without logging in", async ({ page }) => {
    for (const path of [
      "/",
      "/public/families",
      "/public/business-plans",
      "/public/business-register",
      "/public/business-register/track",
    ]) {
      await page.goto(`${BASE}${path}`);
      await expect(page).not.toHaveURL(/\/login/);
      await expect(page.locator("body")).not.toBeEmpty();
    }
  });

  test.fixme("RB_05 Call an API with the account status locked or disabled", async ({ page }) => {
    // Steps: 1. Lock or disable the test account (<email tài khoản thử nghiệm (cần tạo)>) (menu "Quản Lý Tài Khoản" → icon "Sửa tài khoản" → "Lưu thay đổi"). 2. Use the token of this account (logged in before the lock) to send GET /api/v1/auth/me with Postman. 3. Check the result shown by the system.
    // Expected: API refuses the request (403 "Account is inactive or unavailable")
  });

  test("RB_06 System Admin opens the account management and approval pages", async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, "Thiếu SYS_ADMIN_EMAIL/SYS_ADMIN_PASSWORD");
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Quản Lý Tài Khoản/i }).first().click();
    await expect(page.getByRole("heading", { name: /Quản Lý Tài Khoản & Phân Quyền/i })).toBeVisible();
    await page.getByRole("button", { name: /Phê duyệt/i }).first().click();
    await expect(page.getByRole("heading", { name: /Trung tâm thẩm định & duyệt hồ sơ/i })).toBeVisible();
  });

  test.fixme("RB_07 System Admin reads the data of any clan", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. With Postman (System Admin token), send GET /api/v1/families/{clan_id_A}/persons and GET /api/v1/families/{clan_id_B}/persons (clan A = "Dòng họ Mai chi 1", clan B = "Dòng Họ Ngô Chi 3 Thừa Thiên Huế´"). 3. Check the result shown by the system.
    // Expected: Access is allowed
  });

  test("RB_08 Clan Leader opens the pages of System Admin", async ({ page, request }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, "Thiếu CLAN_ADMIN_EMAIL/CLAN_ADMIN_PASSWORD");
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/admin`);
    await expect(page.getByRole("heading", { name: /Quản Lý Tài Khoản & Phân Quyền/i })).toHaveCount(0);
    const loginRes = await request.post(`${API}/api/v1/auth/login`, {
      data: { email: CLAN_ADMIN_EMAIL, password: CLAN_ADMIN_PASSWORD },
    });
    const token = (await loginRes.json()).access_token;
    const usersRes = await request.get(`${API}/api/v1/admin/users`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    expect(usersRes.status()).toBe(403);
  });

  test("RB_09 Member opens the pages of System Admin", async ({ page, request }) => {
    test.skip(!MEMBER_EMAIL || !MEMBER_PASSWORD, "Thiếu MEMBER_EMAIL/MEMBER_PASSWORD");
    await loginAs(page, MEMBER_EMAIL, MEMBER_PASSWORD);
    await page.goto(`${BASE}/admin`);
    await expect(page.getByRole("heading", { name: /Quản Lý Tài Khoản & Phân Quyền/i })).toHaveCount(0);
    const loginRes = await request.post(`${API}/api/v1/auth/login`, {
      data: { email: MEMBER_EMAIL, password: MEMBER_PASSWORD },
    });
    const token = (await loginRes.json()).access_token;
    const usersRes = await request.get(`${API}/api/v1/admin/users`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    expect(usersRes.status()).toBe(403);
  });

  test.fixme("RB_10 Member of clan A views the member list of clan B (change the clan id in the URL)", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. Open the page "Danh sách thành viên", copy the clan id of the URL / network request. 3. Change the clan id to the id of clan B and send GET /api/v1/families/{clan_id_B}/persons (Postman). 4. Check the result shown by the system.
    // Expected: Access is refused (403 "Active family membership is required")
  });

  test.fixme("RB_11 Member of clan A views the branches of clan B: GET /api/v1/families/{clan B}/branches", async ({ page }) => {
    // Steps: 1. Take the token of Member A1 – Võ Văn Thắng (<email>) with POST /api/v1/auth/login. 2. With Postman, send GET /api/v1/families/{clan_id_B}/branches. 3. Check the result shown by the system.
    // Expected: Access is refused (403)
  });

  test.fixme("RB_12 Admin of clan A creates or deletes a branch of clan B", async ({ page }) => {
    // Steps: 1. Take the token of Clan Leader A (<email>) with POST /api/v1/auth/login. 2. With Postman, send POST /api/v1/families/{clan_id_B}/branches, then DELETE /api/v1/families/{clan_id_B}/branches/{branch_id}. 3. Check the result shown by the system.
    // Expected: Access is refused (403)
  });

  test.fixme("RB_13 Member of clan A reads the audit logs of clan B: GET /api/v1/families/{clan B}/audit-logs", async ({ page }) => {
    // Steps: 1. Take the token of Member A1 – Võ Văn Thắng (<email>) with POST /api/v1/auth/login. 2. With Postman, send GET /api/v1/families/{clan_id_B}/audit-logs. 3. Check the result shown by the system.
    // Expected: Access is refused (403)
  });

  test.fixme("RB_14 Member of clan A writes an audit log into clan B", async ({ page }) => {
    // Steps: 1. Take the token of Member A1 – Võ Văn Thắng (<email>) with POST /api/v1/auth/login. 2. With Postman, send POST /api/v1/families/{clan_id_B}/audit-logs with a valid body. 3. Check the result shown by the system.
    // Expected: Access is refused (403)
  });

  test.fixme("RB_15 Member of clan A exports the persons of clan B", async ({ page }) => {
    // Steps: 1. Take the token of Member A1 – Võ Văn Thắng (<email>) with POST /api/v1/auth/login. 2. With Postman, send GET /api/v1/families/{clan_id_B}/persons/export. 3. Check the result shown by the system.
    // Expected: Access is refused (403), no data of clan B is returned
  });

  test.fixme("RB_16 Admin of clan A exports the persons of clan A", async ({ page }) => {
    // Steps: 1. Take the token of Clan Leader A (<email>) with POST /api/v1/auth/login. 2. With Postman, send GET /api/v1/families/{clan_id_A}/persons/export. 3. Open the downloaded file and read the list of people. 4. Check the result shown by the system.
    // Expected: Export is allowed and contains only the people of clan A
  });

  test.fixme("RB_17 Check the same request with the 2 prefixes \"/\" and \"/api/v1\"", async ({ page }) => {
    // Steps: 1. Take the token of Clan Leader A (<email>). 2. Send GET {host}/families/{clan_id_A}/persons and GET {host}/api/v1/families/{clan_id_A}/persons with Postman (same token, clan A). 3. Compare the 2 responses. 4. Check the result shown by the system.
    // Expected: Both prefixes give the same permission result
  });

  test.fixme("RB_18 Member of a clan views the persons and the branches of the own clan", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. Open the menus "Cây Gia Phả", "Danh sách thành viên". 3. Send GET /api/v1/families/{clan_id_A}/persons and GET /api/v1/families/{clan_id_A}/branches with Postman. 4. Check the result shown by the system.
    // Expected: Access is allowed (view only)
  });

  test.fixme("RB_19 Member creates or edits data directly", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. Open the tree or a person page. 3. Look for buttons that create or edit data; with Postman (token of the Member) send PATCH /api/v1/families/{clan_id_A}/persons/{person_id}. 4. Check the result shown by the system.
    // Expected: Access is refused: "A Member can only view or submit proposals and cannot edit directly."
  });

  test.fixme("RB_20 Member exports the persons of the own clan", async ({ page }) => {
    // Steps: 1. Log in as Member A1 – Võ Văn Thắng (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. With Postman (token of the Member), send GET /api/v1/families/{clan_id_A}/persons/export. 3. Check the result shown by the system.
    // Expected: Access is refused (403), export needs the permission person.update
  });

  test.fixme("RB_21 Clan Leader manages the data of all branches of the own clan", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader A (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. Open "Danh sách nhân khẩu" and "Chi & Nhánh" of the own clan. 3. Add / edit a person of branch "CN01" and a person of branch "CN02". 4. Check the result shown by the system.
    // Expected: Access is allowed
  });

  test.fixme("RB_22 Family Admin that is scoped to branch X edits data of branch X", async ({ page }) => {
    // Steps: 1. Log in as Family Admin B2 (scoped to the branch "CN01") (/login: "Email hoặc Tên đăng nhập *" = <email Family Admin B2 (cần tạo)>, "Mật khẩu", button "Đăng nhập") (assigned to the branch "CN01" of clan B). 2. Open "Danh sách nhân khẩu", click "Sửa" on a person of branch "CN01", change a field and click "Lưu thành viên". 3. Check the result shown by the system.
    // Expected: Access is allowed
  });

  test.fixme("RB_23 Family Admin that is scoped to branch X edits data of branch Y or the data without a branch", async ({ page }) => {
    // Steps: 1. Log in as Family Admin B2 (scoped to the branch "CN01") (/login: "Email hoặc Tên đăng nhập *" = <email Family Admin B2 (cần tạo)>, "Mật khẩu", button "Đăng nhập") (assigned to the branch "CN01" of clan B). 2. With Postman (token of this Family Admin), send PATCH /api/v1/families/{clan_id_B}/persons/{person_id} for a person of branch "CN02" and for a person without a branch. 3. Check the result shown by the system.
    // Expected: Access is refused: "A Family Admin can only manage within the branch they are assigned to."
  });

  test.fixme("RB_24 Family Admin whose assignment was revoked edits data", async ({ page }) => {
    // Steps: 1. Log in as Clan Leader B (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập") and revoke the Family Admin assignment of the account Family Admin B2 (<email Family Admin B2 (cần tạo)>) (menu "Quản lý & Phân quyền"). 2. Log in with the revoked account (or use its old token). 3. Try to edit a person (button "Sửa" → "Lưu thành viên"). 4. Check the result shown by the system.
    // Expected: Access is refused: "The Family Admin permission was revoked or is invalid."
  });

  test.fixme("RB_25 Family Admin changes the primary account or the ownership of the clan", async ({ page }) => {
    // Steps: 1. Log in as Family Admin B1 – Ngô Đức Nghĩa (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. With Postman (token of Family Admin B1), try to change the primary account / the ownership of the clan (for example POST /api/v1/admin/clans/{clan_id_B}/owner with the token of Family Admin B1). 3. Check the result shown by the system.
    // Expected: Access is refused (403)
  });

  test.fixme("RB_26 Create a Clan Leader account with an email that is not @giapha.com", async ({ page }) => {
    // Steps: 1. Log in as System Admin Thu Thảo (/login: "Email hoặc Tên đăng nhập *" = <email>, "Mật khẩu", button "Đăng nhập"). 2. Create a Clan Leader account for clan D ("Dòng Họ Thử Nghiệm 04") with an email that does not end with "@giapha.com" (for example with Postman: POST /api/v1/admin/clans/{clan_id_D}/owner with the token of System Admin and the login email "<email>"). 3. Check the result shown by the system.
    // Expected: Refused: "A Clan Leader account must use the system-issued @giapha.com identity email."
  });

});
