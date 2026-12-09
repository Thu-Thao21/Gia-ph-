import { test, expect } from '@playwright/test';

const BASE = process.env.BASE_URL ?? 'http://localhost:5173';
const API = process.env.API_URL ?? 'http://localhost:8010';

for (const path of ['/admin', '/clan-admin', '/user']) {
  test(`RB_01 chưa đăng nhập mở ${path} thì về trang login`, async ({ page }) => {
    await page.goto(BASE + path);
    await expect(page).toHaveURL(/\/login/);
  });
}

test('RB_02 gọi API không có phiên thì bị 401', async ({ request }) => {
  const res = await request.get(`${API}/api/v1/auth/me`);
  expect(res.status()).toBe(401);
});

for (const path of [
  '/',
  '/public/families',
  '/public/business-plans',
  '/public/business-register',
  '/public/business-register/track',
]) {
  test(`RB_04 trang công khai ${path} mở được`, async ({ page }) => {
    await page.goto(BASE + path);
    await page.waitForLoadState('networkidle');
    await expect(page).not.toHaveURL(/\/login/);
    await expect(page.locator('body')).not.toBeEmpty();
  });
}
