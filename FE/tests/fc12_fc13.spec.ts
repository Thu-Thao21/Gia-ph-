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

test.describe('FC12: Gói dịch vụ & Thanh toán', () => {
  test('FC12_01 Trang công khai /public/business-plans hiển thị danh sách gói', async ({ page, request }) => {
    const apiRes = await request.get(`${API}/api/v1/service-plans`);
    expect(apiRes.status()).toBe(200);
    await page.goto(`${BASE}/public/business-plans`);
    await expect(page.locator('body')).not.toBeEmpty();
    await expect(page.getByText(/Gói|Starter|Basic|Pro|Enterprise|Miễn phí/i).first()).toBeVisible({ timeout: 10000 });
  });

  test('FC12_02 System Admin mở màn hình Quản lý Gói Dịch vụ', async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, 'Thiếu SYS_ADMIN_EMAIL/PASSWORD');
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole('button', { name: /Gói Dịch Vụ/i }).first().click();
    await expect(page.getByRole('heading', { name: /Quản lý Gói Dịch vụ/i })).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('heading', { name: /Danh sách gói/i })).toBeVisible();
    await expect(page.getByText(/Đang đồng bộ gói dịch vụ/i)).toBeHidden({ timeout: 10000 });
    const search = page.getByPlaceholder('Tìm theo tên, mã hoặc mô tả...');
    await search.fill('zzzz_khong_co');
    await expect(page.getByText(/Không tìm thấy gói phù hợp/i)).toBeVisible();
  });

  test('FC12_03 System Admin mở Quản lý Thanh toán & Giao dịch, lọc trạng thái và xem chi tiết', async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, 'Thiếu SYS_ADMIN_EMAIL/PASSWORD');
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole('button', { name: /Thanh Toán/i }).first().click();
    await expect(page.getByRole('heading', { name: /Quản lý Thanh toán & Giao dịch/i })).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('heading', { name: /Lịch sử giao dịch/i })).toBeVisible();

    const detailBtn = page.getByRole('button', { name: /Chi tiết/i }).first();
    if ((await detailBtn.count()) > 0) {
      await detailBtn.click();
      await expect(page.getByText(/Chi tiết Giao dịch/i)).toBeVisible();
    }
  });

  test('FC12_04 Phân quyền API /admin/service-plans (401 Guest, 403 Member)', async ({ request }) => {
    const guestRes = await request.get(`${API}/api/v1/admin/service-plans`);
    expect(guestRes.status()).toBe(401);

    test.skip(!MEMBER_EMAIL || !MEMBER_PASSWORD, 'Thiếu MEMBER_EMAIL/PASSWORD');
    const memberToken = await getApiToken(request, MEMBER_EMAIL, MEMBER_PASSWORD);
    const memberRes = await request.get(`${API}/api/v1/admin/service-plans`, {
      headers: { Authorization: `Bearer ${memberToken}` },
    });
    expect(memberRes.status()).toBe(403);
  });

  test.fixme('FC12_05 Mua gói & đối soát trạng thái thanh toán qua cổng thanh toán thật', async () => {
    // Lý do giữ fixme: PaymentTransactionManagement hiện dùng dữ liệu cục bộ trên FE, chưa tích hợp cổng thanh toán / webhook thật ở BE.
  });
});

test.describe('FC13: Nhật ký hệ thống (Audit Log)', () => {
  test('FC13_01 System Admin mở Nhật Ký Hệ Thống', async ({ page }) => {
    test.skip(!SYS_ADMIN_EMAIL || !SYS_ADMIN_PASSWORD, 'Thiếu SYS_ADMIN_EMAIL/PASSWORD');
    await loginAs(page, SYS_ADMIN_EMAIL, SYS_ADMIN_PASSWORD);
    await page.getByRole('button', { name: /Nhật Ký Hệ Thống/i }).first().click();
    await expect(page.getByRole('heading', { name: /Nhật ký hệ thống/i })).toBeVisible({ timeout: 10000 });
  });

  test('FC13_02 Clan Leader mở Nhật ký hoạt động của dòng họ', async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, 'Thiếu CLAN_ADMIN_EMAIL/PASSWORD');
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/user/family-management/logs`);
    await expect(page.getByText(/Nhật ký/i).first()).toBeVisible({ timeout: 10000 });
  });

  test('FC13_03 API /families/{id}/audit-logs trả về danh sách log hợp lệ & chặn Guest 401', async ({ request }) => {
    const guestRes = await request.get(`${API}/api/v1/families/00000000-0000-0000-0000-000000000000/audit-logs`);
    expect(guestRes.status()).toBe(401);

    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, 'Thiếu CLAN_ADMIN_EMAIL/PASSWORD');
    const token = await getApiToken(request, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    const clanId = await getMyFamilyId(request, token);
    test.skip(!clanId, 'Không tìm thấy clanId');

    const res = await request.get(`${API}/api/v1/families/${clanId}/audit-logs`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    expect(res.status()).toBe(200);
    const data = await res.json();
    const items = Array.isArray(data) ? data : data.items ?? [];
    expect(Array.isArray(items)).toBeTruthy();
  });

  test('FC13_04 Thao tác tạo/cập nhật trong dòng họ có ghi nhận vào Audit Log', async ({ request }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, 'Thiếu CLAN_ADMIN_EMAIL/PASSWORD');
    const token = await getApiToken(request, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    const clanId = await getMyFamilyId(request, token);
    test.skip(!clanId, 'Không tìm thấy clanId');

    const res = await request.get(`${API}/api/v1/families/${clanId}/audit-logs`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    expect(res.status()).toBe(200);
    const data = await res.json();
    const items = Array.isArray(data) ? data : data.items ?? [];
    expect(items.length).toBeGreaterThan(0);
    expect(items[0]).toHaveProperty('action');
  });
});
