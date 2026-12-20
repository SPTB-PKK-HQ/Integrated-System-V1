import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import { DEMO_RECORDS, DEMO_USERS, buildSessionUser, getRecordsForVersion, handleAction } from './fixtures.mjs';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};

export function startStaticServer(rootDir, port = 0) {
  const root = path.resolve(rootDir);
  const server = http.createServer((req, res) => {
    try {
      const urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      let rel = urlPath.replace(/^\/+/, '');
      if (!rel || rel.endsWith('/')) rel += 'index.html';
      const filePath = path.resolve(root, rel);
      if (!filePath.startsWith(root)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      const stat = fs.statSync(filePath);
      const baseHeaders = {
        'Content-Type': MIME[ext] || 'application/octet-stream',
        'Cache-Control': 'no-store',
        'Access-Control-Allow-Origin': '*',
        'Accept-Ranges': 'bytes',
      };
      const range = req.headers.range;
      if (range) {
        const m = /^bytes=(\d*)-(\d*)$/.exec(String(range).trim());
        if (!m) {
          res.writeHead(416, { ...baseHeaders, 'Content-Range': `bytes */${stat.size}` });
          res.end();
          return;
        }
        let start = m[1] === '' ? null : parseInt(m[1], 10);
        let end = m[2] === '' ? null : parseInt(m[2], 10);
        if (start === null && end !== null) {
          start = Math.max(0, stat.size - end);
          end = stat.size - 1;
        } else if (start !== null && end === null) {
          end = stat.size - 1;
        } else if (start === null && end === null) {
          start = 0;
          end = stat.size - 1;
        }
        if (start > end || start >= stat.size || end < 0) {
          res.writeHead(416, { ...baseHeaders, 'Content-Range': `bytes */${stat.size}` });
          res.end();
          return;
        }
        end = Math.min(end, stat.size - 1);
        res.writeHead(206, {
          ...baseHeaders,
          'Content-Range': `bytes ${start}-${end}/${stat.size}`,
          'Content-Length': end - start + 1,
        });
        fs.createReadStream(filePath, { start, end }).pipe(res);
        return;
      }
      res.writeHead(200, {
        ...baseHeaders,
        'Content-Length': stat.size,
      });
      fs.createReadStream(filePath).pipe(res);
    } catch (err) {
      res.writeHead(500);
      res.end(String(err));
    }
  });
  return new Promise((resolve) => {
    server.listen(port, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port, url: `http://127.0.0.1:${addr.port}` });
    });
  });
}

export async function launchBrowser() {
  return chromium.launch({
    headless: true,
    args: ['--force-color-profile=srgb', '--font-render-hinting=none', '--hide-scrollbars'],
  });
}

function fakeSessionToken() {
  // Session tokens are base64url(payload).signature; exp is in milliseconds.
  const payload = Buffer.from(
    JSON.stringify({
      v: 1,
      email: 'demo@example.test',
      iat: Date.now(),
      exp: 4102444800000,
      demo: true,
    })
  ).toString('base64url');
  return `${payload}.demo-signature`;
}

export async function seedDemoState(page, { role, tab, records = DEMO_RECORDS, users = DEMO_USERS, version = 'current' }) {
  const sessionUser = buildSessionUser(role);
  const token = fakeSessionToken();
  const todayStr = await page.evaluate(() => new Date().toDateString());
  await page.evaluate(
    async ({ user, tokenValue, today, recordsData, usersData, tabName }) => {
      // IndexedDB large keys
      await new Promise((resolve, reject) => {
        const req = indexedDB.open('SPTB_Storage', 1);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains('cache')) db.createObjectStore('cache');
        };
        req.onerror = () => reject(req.error);
        req.onsuccess = () => {
          const db = req.result;
          const tx = db.transaction('cache', 'readwrite');
          const store = tx.objectStore('cache');
          store.put(recordsData, 'stb_data_cache');
          store.put(usersData, 'stb_users_cache');
          store.put(Date.now(), 'stb_cache_timestamp');
          store.put('demo-v1', 'stb_data_version');
          store.put('', 'stb_data_window');
          store.put(null, 'stb_dashboard_data');
          tx.oncomplete = () => {
            db.close();
            resolve();
          };
          tx.onerror = () => reject(tx.error);
        };
      });

      localStorage.clear();
      sessionStorage.clear();
      localStorage.setItem('stb_session', JSON.stringify(user));
      localStorage.setItem('stb_login_date', JSON.stringify(today));
      localStorage.setItem('stb_session_token', JSON.stringify(tokenValue));
      if (tabName) localStorage.setItem('stb_last_active_tab', JSON.stringify(tabName));
      localStorage.setItem('stb_color_mode', 'light');
      localStorage.setItem('stb_bgm_volume', '0');
      localStorage.setItem('stb_sfx_volume', '0');
      localStorage.setItem('stb_music_playing', 'false');
      sessionStorage.setItem('stb_intro_seen_v1', '1');
    },
    { user: sessionUser, tokenValue: token, today: todayStr, recordsData: records, usersData: users, tabName: tab }
  );
  return sessionUser;
}

export async function createRolePage(browser, baseUrl, options = {}) {
  const {
    role = 'PENGESYOR',
    tab = '',
    viewport = { width: 1600, height: 900 },
    deviceScaleFactor = 1,
    reducedMotion = 'no-preference',
    version = 'current',
    records = getRecordsForVersion(version),
    users = DEMO_USERS,
  } = options;
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor,
    reducedMotion,
    locale: 'ms-MY',
    timezoneId: 'Asia/Kuala_Lumpur',
  });
  const logs = [];
  await context.route('https://script.google.com/**', async (route) => {
    const req = route.request();
    let action = '';
    let payload = {};
    try {
      const u = new URL(req.url());
      action = u.searchParams.get('action') || '';
      if (req.method() !== 'GET' && req.postData()) {
        try {
          payload = JSON.parse(req.postData());
          if (payload.action) action = payload.action;
        } catch (e) {}
      }
    } catch (e) {}
    let body = handleAction(action, payload);
    if (action === 'getData' && version === 'before') body = getRecordsForVersion('before');
    logs.push(`[gas] ${req.method()} ${action} -> ${Array.isArray(body) ? `array(${body.length})` : body && body.status ? body.status : 'ok'}`);
    await route.fulfill({
      status: 200,
      contentType: 'application/json; charset=utf-8',
      headers: { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' },
      body: JSON.stringify(body),
    });
  });
  // Keep capture deterministic: identity / firebase services are not used by the demo views.
  const blockPatterns = [
    /https:\/\/accounts\.google\.com\/gsi\/.*/,
    /https:\/\/identitytoolkit\.googleapis\.com\/.*/,
    /https:\/\/securetoken\.googleapis\.com\/.*/,
    /https:\/\/firestore\.googleapis\.com\/.*/,
    /https:\/\/firebaseinstallations\.googleapis\.com\/.*/,
    /https:\/\/www\.google\.com\/recaptcha\/.*/,
  ];
  for (const pattern of blockPatterns) {
    await context.route(pattern, (route) => route.abort());
  }
  await context.addInitScript(() => {
    try {
      sessionStorage.setItem('stb_intro_seen_v1', '1');
    } catch (e) {}
  });
  const page = await context.newPage();
  page.on('console', (msg) => {
    if (msg.type() === 'error' || msg.type() === 'warning') logs.push(`[console.${msg.type()}] ${msg.text().slice(0, 300)}`);
  });
  page.on('pageerror', (err) => logs.push(`[pageerror] ${String(err).slice(0, 400)}`));
  page.on('dialog', async (d) => {
    logs.push(`[dialog] ${d.type()}: ${d.message().slice(0, 160)}`);
    await d.dismiss().catch(() => {});
  });

  const urlWithTab = tab ? `?intro=0&capture=1&tab=${encodeURIComponent(tab)}` : '?intro=0&capture=1';
  await page.goto(baseUrl + '/index.html' + urlWithTab, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(1200);
  await seedDemoState(page, { role, tab, records, users, version });
  await page.goto(baseUrl + '/index.html' + urlWithTab, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForFunction(
    () => {
      const app = document.getElementById('app-container');
      const login = document.getElementById('login-screen');
      return (app && getComputedStyle(app).display !== 'none') || (login && getComputedStyle(login).display !== 'none');
    },
    { timeout: 30000 }
  );
  await page.waitForTimeout(2500);
  return { context, page, logs };
}

export async function dismissModals(page) {
  // Close greeting / informational modals that appear after login.
  for (let i = 0; i < 4; i++) {
    const clicked = await page.evaluate(() => {
      const overlay = document.getElementById('customModalOverlay');
      if (!overlay || getComputedStyle(overlay).display === 'none') return false;
      const btns = Array.from(overlay.querySelectorAll('button')).filter((b) => b.offsetParent !== null);
      if (!btns.length) return false;
      const preferred = btns.find((b) => /tutup|ok|faham|teruskan|ya/i.test(b.textContent || '')) || btns[btns.length - 1];
      preferred.click();
      return true;
    });
    if (!clicked) break;
    await page.waitForTimeout(450);
  }
  val: {
    const banner = await page.$('#welcomePosterOverlay.show');
    if (banner) {
      await page.evaluate(() => {
        const btn = document.getElementById('welcomePosterClose');
        if (btn) btn.click();
      });
      await page.waitForTimeout(450);
    }
  }
}

export async function clickTab(page, label) {
  const ok = await page.evaluate((text) => {
    const wanted = text.toLowerCase();
    const btn = Array.from(document.querySelectorAll('.tab-btn')).find((b) => (b.textContent || '').toLowerCase().includes(wanted));
    if (!btn) return false;
    btn.click();
    return true;
  }, label);
  await page.waitForTimeout(1800);
  return ok;
}

export async function waitForIdle(page, ms = 1200) {
  await page.waitForTimeout(ms);
}

export async function shot(page, outPath, opts = {}) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  await page.screenshot({ path: outPath, fullPage: false, animations: 'disabled', ...opts });
}

export async function shotElement(page, selector, outPath) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const el = await page.$(selector);
  if (!el) throw new Error(`Element not found: ${selector}`);
  await el.screenshot({ path: outPath, animations: 'disabled' });
}

export { DEMO_RECORDS, DEMO_USERS };
