import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser, startStaticServer, createRolePage, dismissModals, clickTab, shot } from './lib.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..');
const target = process.argv[2] || 'current';
const role = process.argv[3] || 'PENGESYOR';
const tab = process.argv[4] || 'Input Database';
const dirs = {
  current: repoRoot,
  before: path.join(repoRoot, '.capture', 'before'),
  beforeInbox: path.join(repoRoot, '.capture', 'before-inbox'),
};
const { server, url } = await startStaticServer(dirs[target], 0);
const browser = await launchBrowser();
const { context, page, logs } = await createRolePage(browser, url, { role, tab: '', viewport: { width: 1600, height: 1000 } });
await dismissModals(page);
// Hide toast notifications
await page.evaluate(() => {
  const t = document.getElementById('toastContainer');
  if (t) t.style.display = 'none';
});
await clickTab(page, tab);
await page.waitForTimeout(1500);
const data = await page.evaluate(() => {
  const el = document.getElementById('konsultansiEntries');
  const visible = Array.from(document.querySelectorAll('.tab-content')).filter((e) => getComputedStyle(e).display !== 'none').map((e) => e.id);
  return {
    visible,
    hasKonsultansi: !!el,
    konsultansiHtml: el ? el.outerHTML.slice(0, 2500) : '',
    emailBtn: !!document.getElementById('btnJanaAyatEmel'),
  };
});
console.log(JSON.stringify(data, null, 2));
await page.evaluate(() => {
  const el = document.getElementById('konsultansiEntries');
  if (el) el.scrollIntoView({ block: 'center' });
});
await page.waitForTimeout(500);
await shot(page, path.join(__dirname, 'out', 'probe', `${target}-${role.toLowerCase().replace(/\s+/g, '-')}-${tab.toLowerCase().replace(/\s+/g, '-')}.png`));
console.log(logs.slice(-10).join('\n'));
await context.close();
await browser.close();
server.close();
