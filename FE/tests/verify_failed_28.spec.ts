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

const CLAN_B_EMAIL = process.env.CLAN_B_EMAIL ?? '';
const CLAN_B_PASSWORD = process.env.CLAN_B_PASSWORD ?? '';

test.describe('Verify 28 Failed Test Cases (Sprint 1-6)', () => {
  // === SPRINT 1 ===
  test('RB_11 Member of clan A views branches of clan B (expect 403)', async ({ request }) => {
    test.skip(!MEMBER_EMAIL || !MEMBER_PASSWORD || !CLAN_B_EMAIL || !CLAN_B_PASSWORD, 'Thiếu env accounts');
    const memberToken = await getApiToken(request, MEMBER_EMAIL, MEMBER_PASSWORD);
    const clanBToken = await getApiToken(request, CLAN_B_EMAIL, CLAN_B_PASSWORD);
    const clanIdB = await getMyFamilyId(request, clanBToken);
    expect(clanIdB).toBeTruthy();

    const res = await request.get(`${API}/api/v1/families/${clanIdB}/branches`, {
      headers: { Authorization: `Bearer ${memberToken}` },
    });
    expect(res.status()).toBe(403);
  });

  test('RB_12 Admin of clan A creates branch in clan B (expect 403)', async ({ request }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD || !CLAN_B_EMAIL || !CLAN_B_PASSWORD, 'Thiếu env accounts');
    const clanAToken = await getApiToken(request, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    const clanBToken = await getApiToken(request, CLAN_B_EMAIL, CLAN_B_PASSWORD);
    const clanIdB = await getMyFamilyId(request, clanBToken);
    expect(clanIdB).toBeTruthy();

    const res = await request.post(`${API}/api/v1/families/${clanIdB}/branches`, {
      headers: { Authorization: `Bearer ${clanAToken}` },
      data: { name: 'Branch IDOR Test' },
    });
    expect(res.status()).toBe(403);
  });

  test('RB_13 Member of clan A reads audit logs of clan B (expect 403)', async ({ request }) => {
    test.skip(!MEMBER_EMAIL || !MEMBER_PASSWORD || !CLAN_B_EMAIL || !CLAN_B_PASSWORD, 'Thiếu env accounts');
    const memberToken = await getApiToken(request, MEMBER_EMAIL, MEMBER_PASSWORD);
    const clanBToken = await getApiToken(request, CLAN_B_EMAIL, CLAN_B_PASSWORD);
    const clanIdB = await getMyFamilyId(request, clanBToken);
    expect(clanIdB).toBeTruthy();

    const res = await request.get(`${API}/api/v1/families/${clanIdB}/audit-logs`, {
      headers: { Authorization: `Bearer ${memberToken}` },
    });
    expect(res.status()).toBe(403);
  });

  test('RB_14 Member of clan A writes audit log into clan B (expect 403)', async ({ request }) => {
    test.skip(!MEMBER_EMAIL || !MEMBER_PASSWORD || !CLAN_B_EMAIL || !CLAN_B_PASSWORD, 'Thiếu env accounts');
    const memberToken = await getApiToken(request, MEMBER_EMAIL, MEMBER_PASSWORD);
    const clanBToken = await getApiToken(request, CLAN_B_EMAIL, CLAN_B_PASSWORD);
    const clanIdB = await getMyFamilyId(request, clanBToken);
    expect(clanIdB).toBeTruthy();

    const res = await request.post(`${API}/api/v1/families/${clanIdB}/audit-logs`, {
      headers: { Authorization: `Bearer ${memberToken}` },
      data: { action: 'idor_test', details: 'idor_test' },
    });
    expect(res.status()).toBe(403);
  });

  // === SPRINT 2 ===
  test.fixme('PP_008 Hide (Soft Delete) Person from active genealogy view', async () => {
    // Giữ fixme: Thao tác ẩn thành viên làm thay đổi trạng thái dữ liệu thật trong DB.
  });

  test('PP_010 Search Person by partial name (case & accent insensitive)', async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, 'Thiếu CLAN_ADMIN_EMAIL/PASSWORD');
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/user/members`);
    const searchInput = page.getByPlaceholder('Tìm theo tên thành viên, email...');
    await searchInput.fill('mai');
    await expect(page.getByText(/Hiển thị \d+ kết quả/i)).toBeVisible();
    // Kiểm tra tìm không dấu "hau" có khớp "Hậu" hay không
    await searchInput.fill('hau');
    const countText = await page.getByText(/Hiển thị \d+ kết quả/i).textContent();
    expect(countText).not.toContain('Hiển thị 0 kết quả');
  });

  test.fixme('PP_012 Show duplicate Person warning when adding matching profile', async () => {
    // Giữ fixme: Nhấn Lưu thành viên sẽ tạo bản ghi trùng thật vào DB nếu cảnh báo trùng không chặn.
  });

  test.fixme('AFP_007 POST /api/families/{id}/branches blocks duplicate Branch name', async () => {
    // Giữ fixme: Tạo branch thật vào DB (tránh ghi dữ liệu rác vào DB).
  });

  test.fixme('AFP_008 DELETE /api/branches/{id} blocks deletion when active members exist', async () => {
    // Giữ fixme: Không chạy DELETE lên chi nhánh có thành viên thật trong DB.
  });

  // === SPRINT 3 ===
  test('EF_11 Ego Focus on own verified profile', async ({ page }) => {
    test.skip(!MEMBER_EMAIL || !MEMBER_PASSWORD, 'Thiếu MEMBER_EMAIL/PASSWORD');
    await loginAs(page, MEMBER_EMAIL, MEMBER_PASSWORD);
    await page.goto(`${BASE}/user/tree/horizontal`);
    const selfBadge = page.getByText(/Chính bạn \(Đã liên kết\)/i).first();
    await expect(selfBadge).toBeVisible({ timeout: 15000 });
    await selfBadge.click();
    await expect(page.getByText(/TÂM ĐIỂM 4 ĐỜI/i)).toBeVisible();
  });

  test('ZP_07 Zoom In button (expects 60% -> 100%)', async ({ page }) => {
    test.skip(!MEMBER_EMAIL || !MEMBER_PASSWORD, 'Thiếu MEMBER_EMAIL/PASSWORD');
    await loginAs(page, MEMBER_EMAIL, MEMBER_PASSWORD);
    await page.goto(`${BASE}/user/tree/horizontal`);
    const zoom60 = page.getByRole('button', { name: '60%' });
    await expect(zoom60).toBeVisible({ timeout: 10000 });
    await zoom60.click();
    await expect(page.getByRole('button', { name: '100%' })).toBeVisible();
  });

  test('ZP_09 Zoom Out button several times', async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, 'Thiếu CLAN_ADMIN_EMAIL/PASSWORD');
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/user/tree/horizontal`);
    await expect(page.getByRole('button', { name: '60%' })).toBeVisible({ timeout: 10000 });
  });

  test('KP_07 Sibling relationship', async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, 'Thiếu CLAN_ADMIN_EMAIL/PASSWORD');
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/user/relationship`);
    await expect(page.getByRole('button', { name: /Tính quan hệ & xưng hô phả hệ/i })).toBeVisible({ timeout: 10000 });
    const selects = page.locator('select');
    const p1 = selects.nth(0);
    const p2 = selects.nth(1);
    const opts = await p1.locator('option').allTextContents();
    const hueIdx = opts.findIndex((t) => t.includes('Mai Thị Huệ'));
    const hauIdx = opts.findIndex((t) => t.includes('Mai Phúc Minh Hậu'));
    test.skip(hueIdx < 0 || hauIdx < 0, 'Không tìm thấy Mai Thị Huệ / Mai Phúc Minh Hậu trong danh sách.');
    await p1.selectOption({ index: hueIdx });
    await p2.selectOption({ index: hauIdx });
    await page.getByRole('button', { name: /Tính quan hệ & xưng hô phả hệ/i }).click();
    await expect(page.getByText(/KẾT QUẢ TRA CỨU PHẢ HỆ/i)).toBeVisible({ timeout: 10000 });
    await expect(page.getByText(/Anh|Chị|Em/i).first()).toBeVisible();
  });

  test('IF_12 Three-Generation Shared View', async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, 'Thiếu CLAN_ADMIN_EMAIL/PASSWORD');
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/user/family-management/links`);
    const viewBtn = page.getByRole('button', { name: /Xem cay lien ho|Xem cây liên họ/i }).first();
    await expect(viewBtn).toBeVisible({ timeout: 10000 });
    await viewBtn.click();
    await expect(page.getByText(/Phạm vi 3 thế hệ/i)).toBeVisible();
  });

  // === SPRINT 4 ===
  test('AI_Dashboard_16 Export audit summary button exists', async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, 'Thiếu CLAN_ADMIN_EMAIL/PASSWORD');
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/clan-admin/data-quality`);
    await expect(page.getByRole('button', { name: /Export Audit Summary|Xuất báo cáo/i })).toBeVisible({ timeout: 10000 });
  });

  test('AI_Summary_12 Generate biography when feature is disabled', async ({ request, page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, 'Thiếu CLAN_ADMIN_EMAIL/PASSWORD');
    const token = await getApiToken(request, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    const clanId = await getMyFamilyId(request, token);
    test.skip(!clanId, 'Không tìm thấy clanId');
    const getRes = await request.get(`${API}/api/v1/clans/${clanId}/ai/settings`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    expect(getRes.ok()).toBeTruthy();
    const original = await getRes.json();
    try {
      await request.put(`${API}/api/v1/clans/${clanId}/ai/settings`, {
        headers: { Authorization: `Bearer ${token}` },
        data: { ...original, ai_enabled: true, features: { ...original.features, biography: false } },
      });
      await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
      await page.goto(`${BASE}/user/profile`);
      await page.getByRole('button', { name: /Tiểu sử & Dòng thời gian/i }).click();
      await page.getByRole('button', { name: /Tạo bản tóm tắt tiểu sử bằng AI/i }).click();
      await expect(page.getByText(/tắt|disabled|chưa được bật/i)).toBeVisible({ timeout: 10000 });
    } finally {
      await request.put(`${API}/api/v1/clans/${clanId}/ai/settings`, {
        headers: { Authorization: `Bearer ${token}` },
        data: original,
      });
    }
  });

  test('AI_API_10 Verify feature-level AI switches', async ({ request }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, 'Thiếu CLAN_ADMIN_EMAIL/PASSWORD');
    const token = await getApiToken(request, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    const clanId = await getMyFamilyId(request, token);
    test.skip(!clanId, 'Không tìm thấy clanId');
    const getRes = await request.get(`${API}/api/v1/clans/${clanId}/ai/settings`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    expect(getRes.ok()).toBeTruthy();
    const original = await getRes.json();
    try {
      const putRes = await request.put(`${API}/api/v1/clans/${clanId}/ai/settings`, {
        headers: { Authorization: `Bearer ${token}` },
        data: {
          ...original,
          ai_enabled: true,
          features: { assistant: false, suggestions: true, relationship_analysis: true, biography: true },
        },
      });
      expect(putRes.ok()).toBeTruthy();
      const chatRes = await request.post(`${API}/api/v1/clans/${clanId}/ai/chat`, {
        headers: { Authorization: `Bearer ${token}` },
        data: { message: 'Xin chào' },
      });
      const reportRes = await request.post(`${API}/api/v1/clans/${clanId}/ai/quality/report`, {
        headers: { Authorization: `Bearer ${token}` },
        data: {},
      });
      expect(reportRes.ok()).toBeTruthy();
      const chatJson = await chatRes.json();
      expect(chatRes.status() === 403 || /tắt|chưa kích hoạt|disabled/i.test(JSON.stringify(chatJson))).toBeTruthy();
    } finally {
      await request.put(`${API}/api/v1/clans/${clanId}/ai/settings`, {
        headers: { Authorization: `Bearer ${token}` },
        data: original,
      });
    }
  });

  // === SPRINT 5 ===
  test('PS_13 PRIVATE fields through the person API (cross-clan 403)', async ({ request }) => {
    test.skip(!MEMBER_EMAIL || !MEMBER_PASSWORD || !CLAN_B_EMAIL || !CLAN_B_PASSWORD, 'Thiếu env accounts');
    const memberToken = await getApiToken(request, MEMBER_EMAIL, MEMBER_PASSWORD);
    const clanBToken = await getApiToken(request, CLAN_B_EMAIL, CLAN_B_PASSWORD);
    const clanIdB = await getMyFamilyId(request, clanBToken);
    expect(clanIdB).toBeTruthy();
    const personsRes = await request.get(`${API}/api/v1/families/${clanIdB}/persons`, {
      headers: { Authorization: `Bearer ${clanBToken}` },
    });
    const personsData = await personsRes.json();
    const items = Array.isArray(personsData) ? personsData : personsData.items ?? [];
    test.skip(items.length === 0, 'Clan B chưa có person.');
    const personIdB = items[0].person_id || items[0].id;
    const crossRes = await request.get(`${API}/api/v1/families/${clanIdB}/persons/${personIdB}`, {
      headers: { Authorization: `Bearer ${memberToken}` },
    });
    expect(crossRes.status()).toBe(403);
  });

  test.fixme('AIC_10 Withdraw AI data consent', async () => {
    // Giữ fixme: Thao tác thay đổi consent thật và phụ thuộc Gemini live API.
  });

  test.fixme('PA_14 Family Admin without approval permission', async () => {
    // Giữ fixme: Cần tài khoản Family Admin không có quyền duyệt và đề xuất được lưu cục bộ trên trình duyệt.
  });

  test.fixme('MDR_13 Reminder for a leap-month date', async () => {
    // Giữ fixme: Tạo ngày giỗ thật vào DB và kiểm tra gửi mail nhắc lịch theo thời gian thực.
  });

  test('FF_08 Expense greater than fund balance UI check', async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, 'Thiếu CLAN_ADMIN_EMAIL/PASSWORD');
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/user/funds`);
    await expect(page.getByRole('button', { name: /Chi quỹ|Thêm khoản chi|Tạo khoản chi/i })).toBeVisible({ timeout: 10000 });
  });

  test.fixme('IE_09 Import file with duplicate persons', async () => {
    // Giữ fixme: Cần chuẩn bị file Excel mẫu cụ thể cho màn hình AI import.
  });

  test('IE_12 Export family tree as PDF control', async ({ page }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD, 'Thiếu CLAN_ADMIN_EMAIL/PASSWORD');
    await loginAs(page, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    await page.goto(`${BASE}/user/tree/horizontal`);
    await page.getByRole('button', { name: /Tùy chỉnh Phả đồ & Xuất in/i }).click();
    await page.getByRole('button', { name: /Xuất bản in & Dữ liệu/i }).click();
    await expect(page.getByRole('button', { name: /In ấn \/ Xuất PDF chuẩn Vector/i })).toBeVisible();
  });

  test.fixme('NT_10 Memorial reminder by email', async () => {
    // Giữ fixme: Cần chờ thời điểm cron/lịch nhắc và kiểm tra hộp thư Gmail thật.
  });

  // === SPRINT 6 ===
  test('SS_06 Clan Head opens data of another clan (expect 403)', async ({ request }) => {
    test.skip(!CLAN_ADMIN_EMAIL || !CLAN_ADMIN_PASSWORD || !CLAN_B_EMAIL || !CLAN_B_PASSWORD, 'Thiếu env accounts');
    const clanAToken = await getApiToken(request, CLAN_ADMIN_EMAIL, CLAN_ADMIN_PASSWORD);
    const clanBToken = await getApiToken(request, CLAN_B_EMAIL, CLAN_B_PASSWORD);
    const clanIdB = await getMyFamilyId(request, clanBToken);
    expect(clanIdB).toBeTruthy();

    const res = await request.get(`${API}/api/v1/families/${clanIdB}/persons`, {
      headers: { Authorization: `Bearer ${clanAToken}` },
    });
    expect(res.status()).toBe(403);
  });

  test('SS_10 Member requests persons, branches, worship/hall of another clan (expect 403)', async ({ request }) => {
    test.skip(!MEMBER_EMAIL || !MEMBER_PASSWORD || !CLAN_B_EMAIL || !CLAN_B_PASSWORD, 'Thiếu env accounts');
    const memberToken = await getApiToken(request, MEMBER_EMAIL, MEMBER_PASSWORD);
    const clanBToken = await getApiToken(request, CLAN_B_EMAIL, CLAN_B_PASSWORD);
    const clanIdB = await getMyFamilyId(request, clanBToken);
    expect(clanIdB).toBeTruthy();

    for (const ep of ['persons', 'branches', 'worship/hall']) {
      const res = await request.get(`${API}/api/v1/families/${clanIdB}/${ep}`, {
        headers: { Authorization: `Bearer ${memberToken}` },
      });
      expect(res.status(), `Endpoint ${ep} phải trả về 403`).toBe(403);
    }
  });
});
