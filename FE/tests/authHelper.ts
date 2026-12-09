import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { expect, type APIRequestContext, type BrowserContext, type Page } from '@playwright/test';

export const BASE = process.env.BASE_URL ?? 'http://localhost:5173';
export const API = process.env.API_URL ?? 'http://localhost:8010';
export const SYS_ADMIN_EMAIL = process.env.SYS_ADMIN_EMAIL ?? '';
export const SYS_ADMIN_PASSWORD = process.env.SYS_ADMIN_PASSWORD ?? '';
export const CLAN_ADMIN_EMAIL = process.env.CLAN_ADMIN_EMAIL ?? '';
export const CLAN_ADMIN_PASSWORD = process.env.CLAN_ADMIN_PASSWORD ?? '';
export const MEMBER_EMAIL = process.env.MEMBER_EMAIL ?? '';
export const MEMBER_PASSWORD = process.env.MEMBER_PASSWORD ?? '';

const CACHE_FILE = path.join(os.tmpdir(), 'mfg-pw-auth-cache.json');

interface CachedEntry {
  landingUrl: string;
  storageState: Awaited<ReturnType<BrowserContext['storageState']>>;
  sessionStorage: Record<string, string>;
  savedAt: number;
}

function readCache(): Record<string, CachedEntry> {
  try {
    if (!fs.existsSync(CACHE_FILE)) return {};
    return JSON.parse(fs.readFileSync(CACHE_FILE, 'utf-8'));
  } catch {
    return {};
  }
}

function writeCache(cache: Record<string, CachedEntry>) {
  try {
    fs.mkdirSync(path.dirname(CACHE_FILE), { recursive: true });
    fs.writeFileSync(CACHE_FILE, JSON.stringify(cache), 'utf-8');
  } catch {
    // ignore cache write failures
  }
}

export async function loginAs(page: Page, email: string, password: string) {
  const cache = readCache();
  const cached = cache[email];
  if (cached && Date.now() - cached.savedAt < 20 * 60 * 1000) {
    if (cached.storageState.cookies.length) {
      await page.context().addCookies(cached.storageState.cookies);
    }
    await page.goto(`${BASE}/login`);
    const originState = cached.storageState.origins.find((o) => o.origin === BASE);
    await page.evaluate(
      ({ ls, ss }) => {
        for (const { name, value } of ls) localStorage.setItem(name, value);
        for (const [k, v] of Object.entries(ss)) sessionStorage.setItem(k, v);
      },
      { ls: originState?.localStorage ?? [], ss: cached.sessionStorage ?? {} }
    );
    await page.goto(cached.landingUrl || `${BASE}/`);
    if (!/\/login/.test(page.url())) {
      return;
    }
  }

  await page.goto(`${BASE}/login`);
  await page.getByPlaceholder('VD: nguyenvana@gmail.com').fill(email);
  await page.getByPlaceholder('Nhập mật khẩu').fill(password);
  await page.getByRole('button', { name: 'Đăng nhập' }).click();
  await expect(page).not.toHaveURL(/\/login/, { timeout: 15000 });

  cache[email] = {
    landingUrl: page.url(),
    storageState: await page.context().storageState(),
    sessionStorage: await page.evaluate(() => ({ ...sessionStorage })),
    savedAt: Date.now(),
  };
  writeCache(cache);
}

const TOKEN_CACHE_FILE = path.join(os.tmpdir(), 'mfg-pw-token-cache.json');

export async function getApiToken(request: APIRequestContext, email: string, password: string): Promise<string> {
  try {
    if (fs.existsSync(TOKEN_CACHE_FILE)) {
      const tc = JSON.parse(fs.readFileSync(TOKEN_CACHE_FILE, 'utf-8'));
      const entry = tc[email];
      if (entry && Date.now() - entry.savedAt < 20 * 60 * 1000) {
        const check = await request.get(`${API}/api/v1/auth/me`, {
          headers: { Authorization: `Bearer ${entry.token}` },
        });
        if (check.ok()) return entry.token;
      }
    }
  } catch {
    // ignore cache error
  }
  const res = await request.post(`${API}/api/v1/auth/login`, {
    data: { email, password },
  });
  expect(res.ok()).toBeTruthy();
  const token: string = (await res.json()).access_token;
  try {
    const tc = fs.existsSync(TOKEN_CACHE_FILE) ? JSON.parse(fs.readFileSync(TOKEN_CACHE_FILE, 'utf-8')) : {};
    tc[email] = { token, savedAt: Date.now() };
    fs.mkdirSync(path.dirname(TOKEN_CACHE_FILE), { recursive: true });
    fs.writeFileSync(TOKEN_CACHE_FILE, JSON.stringify(tc), 'utf-8');
  } catch {
    // ignore cache error
  }
  return token;
}

export async function getMyFamilyId(request: APIRequestContext, token: string): Promise<string | null> {
  const meRes = await request.get(`${API}/api/v1/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!meRes.ok()) return null;
  const me = await meRes.json();
  return (
    me?.active_family_id ||
    me?.family_id ||
    me?.memberships?.[0]?.clan_id ||
    me?.memberships?.[0]?.family_id ||
    null
  );
}
