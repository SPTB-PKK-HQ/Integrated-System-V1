import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser, startStaticServer, createRolePage, dismissModals, clickTab, shot } from './lib.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..');
const outDir = path.join(__dirname, 'out', 'flows');
const { server, url } = await startStaticServer(repoRoot, 0);
const browser = await launchBrowser();

async function clean(page) {
  await page.evaluate(() => {
    const css = document.createElement('style');
    css.textContent = '#toastContainer,#inboxFloatToast{display:none!important;}';
    document.head.appendChild(css);
  });
}

// 1. Pengesyor: edit draft -> email modal
{
  const { context, page, logs } = await createRolePage(browser, url, { role: 'PENGESYOR', tab: 'drafts', viewport: { width: 1600, height: 1000 } });
  await dismissModals(page);
  await clean(page);
  console.log('--- draft tab ---');
  const info = await page.evaluate(() => ({
    visible: Array.from(document.querySelectorAll('.tab-content')).filter((e) => getComputedStyle(e).display !== 'none').map((e) => e.id),
    listText: document.getElementById('applicationsList')?.innerText.slice(0, 500),
    buttons: Array.from(document.querySelectorAll('#applicationsList button')).map((b) => b.innerText.trim()),
  }));
  console.log(JSON.stringify(info, null, 2));
  await shot(page, path.join(outDir, 'pengesyor-drafts.png'));
  // click first Edit button
  const clicked = await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('#applicationsList button')).find((b) => /edit/i.test(b.innerText));
    if (!btn) return false;
    btn.click();
    return true;
  });
  await page.waitForTimeout(800);
  // confirm modal
  await page.evaluate(() => {
    const overlay = document.getElementById('customModalOverlay');
    if (!overlay) return;
    const btns = Array.from(overlay.querySelectorAll('button'));
    const ok = btns.find((b) => /ya|edit|teruskan/i.test(b.innerText)) || btns[btns.length - 1];
    ok?.click();
  });
  await page.waitForTimeout(2000);
  console.log('after edit', await page.evaluate(() => ({
    visible: Array.from(document.querySelectorAll('.tab-content')).filter((e) => getComputedStyle(e).display !== 'none').map((e) => e.id),
    syarikat: document.getElementById('borang_syarikat')?.value,
    emel: document.getElementById('borang_emel_syarikat')?.value,
    personCards: document.querySelectorAll('#personnelList .person-card').length,
  })));
  await clean(page);
  await shot(page, path.join(outDir, 'pengesyor-form-after-edit.png'));
  // click Jana Ayat Emel
  await page.evaluate(() => document.getElementById('btnJanaAyatEmel')?.click());
  await page.waitForTimeout(1600);
  console.log('email modal', await page.evaluate(() => {
    const m = document.getElementById('emailGenModal');
    return {
      display: m ? getComputedStyle(m).display : 'none',
      buttons: Array.from(document.querySelectorAll('#emailGenModal button')).map((b) => b.innerText.trim().replace(/\s+/g, ' ')).slice(0, 12),
      attInfo: document.getElementById('emailGenAttachmentInfo')?.innerText,
      previewLen: document.getElementById('emailGenPreview')?.innerText.length,
    };
  }));
  await shot(page, path.join(outDir, 'pengesyor-email-modal.png'));
  console.log(logs.filter((l) => l.includes('console.error') || l.includes('pageerror')).slice(-5).join('\n'));
  await context.close();
}

// 2. Pelulus: click Process -> ringkasan
{
  const { context, page, logs } = await createRolePage(browser, url, { role: 'PELULUS', tab: 'inbox', viewport: { width: 1600, height: 1000 } });
  await dismissModals(page);
  await clean(page);
  const clicked = await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('#applicationsList button')).find((b) => /proses/i.test(b.innerText));
    if (!btn) return false;
    btn.click();
    return true;
  });
  await page.waitForTimeout(2200);
  await clean(page);
  console.log('--- pelulus after process', clicked, await page.evaluate(() => ({
    visible: Array.from(document.querySelectorAll('.tab-content')).filter((e) => getComputedStyle(e).display !== 'none').map((e) => e.id),
    content: document.getElementById('pelulus_view_content')?.innerText.slice(0, 900),
  })));
  await shot(page, path.join(outDir, 'pelulus-ringkasan.png'));
  await page.evaluate(() => {
    const el = Array.from(document.querySelectorAll('#pelulus_view_content .view-row')).find((r) => /JENIS KONSULTASI/i.test(r.innerText));
    el?.scrollIntoView({ block: 'center' });
  });
  await page.waitForTimeout(500);
  await shot(page, path.join(outDir, 'pelulus-ringkasan-konsultasi.png'));
  await page.evaluate(() => {
    const el = Array.from(document.querySelectorAll('#pelulus_view_content .view-section-header')).find((r) => /PENGARAH, PEMEGANG SAHAM/i.test(r.innerText));
    el?.scrollIntoView({ block: 'start' });
  });
  await page.waitForTimeout(500);
  await shot(page, path.join(outDir, 'pelulus-ringkasan-personel.png'));
  console.log(logs.filter((l) => l.includes('console.error') || l.includes('pageerror')).slice(-5).join('\n'));
  await context.close();
}

// 3. Pengesyor: Undo alert on submitted
{
  const { context, page } = await createRolePage(browser, url, { role: 'PENGESYOR', tab: 'submitted', viewport: { width: 1600, height: 1000 } });
  await dismissModals(page);
  await clean(page);
  console.log('--- submitted tab ---', await page.evaluate(() => ({
    listText: document.getElementById('applicationsList')?.innerText.slice(0, 800),
    buttons: Array.from(document.querySelectorAll('#applicationsList button')).map((b) => b.innerText.trim()),
  })));
  await shot(page, path.join(outDir, 'pengesyor-submitted.png'));
  // find row with GEMILANG and click its Undo button (second undo maybe)
  const clickedUndo = await page.evaluate(() => {
    const wrappers = Array.from(document.querySelectorAll('#applicationsList .app-item-wrapper'));
    for (const w of wrappers) {
      if (/GEMILANG/i.test(w.innerText)) {
        const btn = Array.from(w.querySelectorAll('button')).find((b) => /undo/i.test(b.innerText));
        if (btn) { btn.click(); return w.innerText.slice(0, 200); }
      }
    }
    return null;
  });
  await page.waitForTimeout(900);
  console.log('undo clicked', clickedUndo);
  console.log('modal', await page.evaluate(() => ({
    overlay: getComputedStyle(document.getElementById('customModalOverlay')).display,
    title: document.getElementById('customModalTitle')?.innerText,
    msg: document.getElementById('customModalMessage')?.innerText.slice(0, 400),
  })));
  await clean(page);
  await shot(page, path.join(outDir, 'pengesyor-undo-modal.png'));
  await context.close();
}

await browser.close();
server.close();
