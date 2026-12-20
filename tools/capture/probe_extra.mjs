import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser, startStaticServer, createRolePage, dismissModals, clickTab, shot } from './lib.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..');
const outDir = path.join(__dirname, 'out', 'extra');
const target = process.argv[2] || 'current';
const dirs = { current: repoRoot, before: path.join(repoRoot, '.capture', 'before') };
const { server, url } = await startStaticServer(dirs[target], 0);
const browser = await launchBrowser();

async function clean(page) {
  await page.evaluate(() => {
    const css = document.createElement('style');
    css.textContent = '#toastContainer,#inboxFloatToast{display:none!important;}';
    document.head.appendChild(css);
  });
}

if (target === 'current') {
  const { context, page, logs } = await createRolePage(browser, url, { role: 'PELULUS', tab: 'inbox', viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 });
  await dismissModals(page);
  await clean(page);
  const info = await page.evaluate(() => {
    const els = Array.from(document.querySelectorAll('*')).filter((el) => {
      const t = (el.innerText || '').trim();
      return /^Inbox\s*\d*$/i.test(t) && el.children.length <= 3 && el.offsetParent !== null;
    });
    return els.map((el) => ({ tag: el.tagName, id: el.id, cls: el.className, text: el.innerText.trim(), html: el.outerHTML.slice(0, 300) }));
  });
  console.log('inbox candidates', JSON.stringify(info, null, 1).slice(0, 1500));
  // Click the header bell-style element (id/class may vary)
  const clicked = await page.evaluate(() => {
    const cand = Array.from(document.querySelectorAll('button, [role="button"], a, div, span')).find((el) => {
      const t = (el.innerText || '').trim();
      return /^Inbox\s*\d+$/i.test(t) && el.offsetParent !== null && el.children.length <= 4;
    });
    if (cand) { cand.click(); return cand.outerHTML.slice(0, 250); }
    // fallback: element with id containing inboxBell / bell
    const bell = document.querySelector('[id*="inbox" i][id*="bell" i], #inboxBell, #notifBell, [data-inbox-toggle]');
    if (bell) { bell.click(); return bell.outerHTML.slice(0, 250); }
    return null;
  });
  await page.waitForTimeout(1200);
  const overlay = await page.evaluate(() => {
    const o = document.getElementById('stbInboxOverlay');
    return { clicked: true, exists: !!o, cls: o?.className, display: o ? getComputedStyle(o).display : null, text: o?.innerText?.slice(0, 600) };
  });
  console.log('overlay', clicked, JSON.stringify(overlay));
  await clean(page);
  await shot(page, path.join(outDir, 'pelulus-inbox-panel.png'));
  console.log(logs.filter((l) => l.includes('pageerror')).join('\n'));
  await context.close();
} else {
  const { context, page } = await createRolePage(browser, url, { role: 'KETUA SEKSYEN', tab: 'admin-dashboard', viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2, version: 'before' });
  await dismissModals(page);
  await clean(page);
  await clickTab(page, 'Sejarah');
  await page.waitForTimeout(1400);
  await clean(page);
  await shot(page, path.join(outDir, 'ks-sejarah-before.png'));
  console.log('before ks sejarah text', await page.evaluate(() => document.body.innerText.slice(0, 1200)));
  await context.close();
}
await browser.close();
server.close();
