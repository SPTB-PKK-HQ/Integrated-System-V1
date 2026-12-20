import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser, startStaticServer, createRolePage, dismissModals, shot } from './lib.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..');
const outDir = path.join(__dirname, 'out', 'explore');

const target = process.argv[2] || 'current';
const dirMap = {
  current: repoRoot,
  before: path.join(repoRoot, '.capture', 'before'),
  beforeInbox: path.join(repoRoot, '.capture', 'before-inbox'),
};
const rootDir = dirMap[target] || repoRoot;

const { server, url } = await startStaticServer(rootDir, 0);
const browser = await launchBrowser();
const roles = [
  ['PENGESYOR', 'dashboard'],
  ['PELULUS', 'inbox'],
  ['PKA', 'pka-dashboard'],
  ['KETUA SEKSYEN', 'admin-dashboard'],
];
for (const [role, tab] of roles) {
  const slug = role.toLowerCase().replace(/\s+/g, '-');
  const { context, page, logs } = await createRolePage(browser, url, { role, tab, viewport: { width: 1600, height: 900 } });
  await dismissModals(page);
  const info = await page.evaluate(() => ({
    appVisible: getComputedStyle(document.getElementById('app-container')).display,
    loginVisible: getComputedStyle(document.getElementById('login-screen')).display,
    badge: document.getElementById('userBadge')?.innerText,
    tabs: Array.from(document.querySelectorAll('.tab-btn')).map((b) => b.textContent.trim().replace(/\s+/g, ' ')),
    visibleTab: Array.from(document.querySelectorAll('.tab-content')).filter((e) => getComputedStyle(e).display !== 'none').map((e) => e.id),
    bodyText: document.body.innerText.slice(0, 500).replace(/\s+/g, ' '),
  }));
  console.log('===', role, tab, '===');
  console.log(JSON.stringify(info, null, 2));
  console.log(logs.slice(-12).join('\n'));
  await shot(page, path.join(outDir, `${target}-${slug}-${tab}.png`));
  await context.close();
}
await browser.close();
server.close();
