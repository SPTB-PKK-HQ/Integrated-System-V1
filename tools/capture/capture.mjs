import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { launchBrowser, startStaticServer, createRolePage, dismissModals, clickTab, shot, shotElement } from './lib.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..');
const target = process.argv[2] || 'current';
const only = process.argv[3] || '';

const dirs = {
  current: repoRoot,
  before: path.join(repoRoot, '.capture', 'before'),
  beforeInbox: path.join(repoRoot, '.capture', 'before-inbox'),
};
const outSub = target === 'current' ? 'after' : target === 'before' ? 'before' : 'before-inbox';
const outDir = path.join(repoRoot, 'video-whatsnew', 'public', 'captures', outSub);
fs.mkdirSync(outDir, { recursive: true });

const { server, url } = await startStaticServer(dirs[target], 0);
const browser = await launchBrowser();

const VIEW = { width: 1600, height: 900 };
const DPR = 2;

async function clean(page, opts = {}) {
  await page.evaluate((options) => {
    let css = document.getElementById('__capture_clean_css');
    if (!css) {
      css = document.createElement('style');
      css.id = '__capture_clean_css';
      document.head.appendChild(css);
    }
    css.textContent = [
      '#toastContainer,#inboxFloatToast{display:none!important;}',
      options.hideMap ? '#mapViewContainer{display:none!important;}' : '',
      options.hideTimeline ? '#pkaSpiTimelineCard,#pkaSpiTimelineWrap, #tab-pka-dashboard .dashboard-panel:last-child{display:none!important;}' : '',
      options.hideSkeleton ? '.dashboard-skeleton{display:none!important;}' : '',
    ].join('\n');
  }, opts);
}

async function newPage(role, tab, extra = {}) {
  const pageInfo = await createRolePage(browser, url, {
    role,
    tab,
    viewport: VIEW,
    deviceScaleFactor: DPR,
    version: target === 'before' ? 'before' : 'current',
    ...extra,
  });
  await dismissModals(pageInfo.page);
  await clean(pageInfo.page);
  return pageInfo;
}

async function out(name) {
  return path.join(outDir, name);
}

async function clipHeader(page, name) {
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  await page.screenshot({ path: await out(name), clip: { x: 0, y: 0, width: 1600, height: 78 }, animations: 'disabled' });
}

async function clickButtonIn(page, rootSel, textRe) {
  return page.evaluate(
    ({ root, pattern }) => {
      const re = new RegExp(pattern, 'i');
      const rootEl = document.querySelector(root);
      if (!rootEl) return false;
      const btn = Array.from(rootEl.querySelectorAll('button')).find((b) => re.test((b.innerText || b.textContent || '').trim()) && b.offsetParent !== null);
      if (!btn) return false;
      btn.click();
      return true;
    },
    { root: rootSel, pattern: textRe }
  );
}

async function confirmModal(page) {
  await page.waitForTimeout(600);
  await page.evaluate(() => {
    const overlay = document.getElementById('customModalOverlay');
    if (!overlay) return;
    const btns = Array.from(overlay.querySelectorAll('button')).filter((b) => b.offsetParent !== null);
    const ok = btns.find((b) => /ya|edit|teruskan|ok|tutup/i.test(b.innerText || '')) || btns[btns.length - 1];
    if (ok) ok.click();
  });
  await page.waitForTimeout(1000);
}

async function closeModal(page) {
  await page.evaluate(() => {
    const overlay = document.getElementById('customModalOverlay');
    if (!overlay) return;
    const btns = Array.from(overlay.querySelectorAll('button')).filter((b) => b.offsetParent !== null);
    const ok = btns.find((b) => /tutup|ok|faham/i.test(b.innerText || '')) || btns[btns.length - 1];
    if (ok) ok.click();
  });
  await page.waitForTimeout(500);
}

// ============================================================================
// CURRENT / AFTER
// ============================================================================
async function captureAfter() {
  // ---- Pengesyor: consultation form, email modal, SPKK list, email field ----
  if (!only || only === 'pengesyor') {
    {
      const { context, page, logs } = await newPage('PENGESYOR', 'db');
      await page.evaluate(() => {
        const meta = (name, id) => ({ id, name, url: `https://drive.google.com/file/d/${id}/view`, mimeType: 'application/pdf', thumbnailLink: '' });
        window.__docFiles = window.__docFiles || {};
        window.__docFiles['konsultasi_emel_2026-12-10'] = [meta('KONSULTASI_EMEL_2026-12-10.pdf', 'demo-emel-101a')];
        window.__docFiles['konsultasi_emel_2026-12-18'] = [meta('KONSULTASI_EMEL_2026-12-18.pdf', 'demo-emel-101b')];
        window.__docFiles['konsultasi_whatsapp_2026-12-12'] = [meta('KONSULTASI_WHATSAPP_2026-12-12.pdf', 'demo-wa-101')];
        window.__docFiles['konsultasi_call_2026-12-15'] = [meta('KONSULTASI_PANGGILAN_2026-12-15.pdf', 'demo-call-101')];
        // one extra Emel slot: 2 Emel dates, 1 WhatsApp, 1 Panggilan
        document.querySelector('.konsultansi-add-btn[data-jenis="emel"]')?.click();
        const setSlot = (jenis, idx, date) => {
          const slots = document.querySelectorAll(`.konsultansi-slots[data-jenis="${jenis}"] .konsultansi-slot`);
          const input = slots[idx]?.querySelector('.konsultansi-tarikh');
          if (!input) return;
          if (input._flatpickr) input._flatpickr.setDate(date, true);
          else {
            input.value = date;
            input.dispatchEvent(new Event('change', { bubbles: true }));
          }
        };
        setSlot('emel', 0, '2026-12-10');
        setSlot('emel', 1, '2026-12-18');
        setSlot('whatsapp', 0, '2026-12-12');
        setSlot('call', 0, '2026-12-15');
        const due = document.getElementById('db_due_date');
        if (due) {
          due.value = '2026-12-22';
          due.dispatchEvent(new Event('change', { bubbles: true }));
        }
      });
      await page.waitForTimeout(800);
      await clean(page);
      await page.evaluate(() => {
        const el = document.getElementById('konsultansiEntries');
        const top = (el?.getBoundingClientRect().top || 0) + window.scrollY;
        window.scrollTo(0, Math.max(0, top - 130));
      });
      await page.waitForTimeout(500);
      await clean(page);
      await shot(page, await out('pengesyor-form-konsultasi.png'));
      const konsBox = await page.evaluateHandle(() => document.getElementById('konsultansiEntries')?.closest('div[style*="background"]'));
      if (konsBox.asElement()) {
        await konsBox.asElement().screenshot({ path: await out('pengesyor-konsultasi-block.png'), animations: 'disabled' });
      }
      const state = await page.evaluate(() => ({
        dates: Array.from(document.querySelectorAll('.konsultansi-tarikh')).map((i) => ({ jenis: i.dataset.jenis, value: i.value })),
        chips: Array.from(document.querySelectorAll('.doc-upload-chip')).map((c) => c.innerText.trim().slice(0, 80)),
      }));
      console.log('[after] pengesyor consultation state', JSON.stringify(state));
      console.log(logs.filter((l) => l.includes('pageerror')).join('\n'));
      await context.close();
    }
    {
      const { context, page } = await newPage('PENGESYOR', 'drafts');
      await page.evaluate(() => window.scrollTo(0, 0));
      await clean(page);
      await shot(page, await out('pengesyor-drafts-spkk.png'));
      // Edit draft -> populates checker form
      const clicked = await clickButtonIn(page, '#applicationsList', '^Edit$');
      await confirmModal(page);
      await page.waitForTimeout(1800);
      await page.evaluate(() => window.scrollTo(0, 0));
      await clean(page);
      await page.waitForTimeout(500);
      await shot(page, await out('pengesyor-borang-top.png'));
      // Card with Emel Syarikat
      const emailCard = await page.evaluateHandle(() => {
        const input = document.getElementById('borang_emel_syarikat');
        return input ? input.closest('.card') : null;
      });
      const cardEl = emailCard.asElement();
      if (cardEl) {
        fs.mkdirSync(outDir, { recursive: true });
        await cardEl.screenshot({ path: await out('pengesyor-borang-emel-syarikat.png'), animations: 'disabled' });
      }
      // Open email generator modal
      await page.evaluate(() => document.getElementById('btnJanaAyatEmel')?.click());
      await page.waitForTimeout(1500);
      await clean(page);
      const modalState = await page.evaluate(() => ({
        display: getComputedStyle(document.getElementById('emailGenModal')).display,
        subject: document.querySelector('#emailGenPreview p:nth-child(2)')?.innerText,
        attInfo: document.getElementById('emailGenAttachmentInfo')?.innerText,
        buttons: Array.from(document.querySelectorAll('#emailGenModal .custom-modal-actions button, #emailGenModal button')).map((b) => b.innerText.trim()).filter(Boolean),
      }));
      console.log('[after] pengesyor email modal', clicked, JSON.stringify(modalState));
      await shot(page, await out('pengesyor-email-modal.png'));
      // scroll preview down a little to show signature
      await page.evaluate(() => {
        const p = document.getElementById('emailGenPreview');
        if (p) p.scrollTop = p.scrollHeight;
      });
      await page.waitForTimeout(300);
      await shot(page, await out('pengesyor-email-modal-signature.png'));
      await context.close();
    }
  }

  // ---- Pelulus: inbox, sejarah, ringkasan ----
  if (!only || only === 'pelulus') {
    const { context, page, logs } = await newPage('PELULUS', 'inbox');
    await page.evaluate(() => window.scrollTo(0, 0));
    await clean(page);
    await shot(page, await out('pelulus-inbox.png'));
    await clipHeader(page, 'header-pelulus.png');
    console.log('[after] pelulus inbox text:', JSON.stringify(await page.evaluate(() => document.getElementById('applicationsList')?.innerText.slice(0, 700))));
    // Sejarah
    await clickTab(page, 'Sejarah');
    await page.waitForTimeout(1400);
    await page.evaluate(() => window.scrollTo(0, 0));
    await clean(page);
    await shot(page, await out('pelulus-sejarah.png'));
    const list = await page.$('#applicationsList');
    if (list) {
      const box = await list.boundingBox();
      if (box && box.height > 60) {
        await list.screenshot({ path: await out('pelulus-sejarah-list.png'), animations: 'disabled' });
      }
    }
    console.log('[after] pelulus sejarah text:', JSON.stringify(await page.evaluate(() => document.getElementById('applicationsList')?.innerText.slice(0, 800))));
    // Back to Inbox, open MAJU BINA
    await clickTab(page, '1. Inbox');
    await page.waitForTimeout(1200);
    const opened = await page.evaluate(() => {
      const wrappers = Array.from(document.querySelectorAll('#applicationsList .app-item-wrapper'));
      const targetW = wrappers.find((w) => /MAJU BINA/i.test(w.innerText)) || wrappers[0];
      const btn = targetW ? Array.from(targetW.querySelectorAll('button')).find((b) => /proses/i.test(b.innerText)) : null;
      if (btn) { btn.click(); return true; }
      return false;
    });
    await page.waitForTimeout(1800);
    await clean(page, { hideMap: true });
    await page.evaluate(() => window.scrollTo(0, 0));
    await shot(page, await out('pelulus-ringkasan-top.png'));
    // Element: consultation row
    const kons = await page.evaluateHandle(() => {
      const rows = Array.from(document.querySelectorAll('#pelulus_view_content .view-row'));
      return rows.find((r) => /JENIS KONSULTASI/i.test(r.innerText)) || null;
    });
    if (kons.asElement()) {
      await kons.asElement().scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      await kons.asElement().screenshot({ path: await out('ringkasan-konsultasi.png'), animations: 'disabled' });
    }
    // Element: personnel section
    const person = await page.evaluateHandle(() => {
      const sections = Array.from(document.querySelectorAll('#pelulus_view_content .view-section'));
      return sections.find((s) => /PENGARAH, PEMEGANG SAHAM/i.test(s.innerText)) || null;
    });
    if (person.asElement()) {
      await person.asElement().scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      await person.asElement().screenshot({ path: await out('ringkasan-personel.png'), animations: 'disabled' });
    }
    console.log('[after] pelulus opened ringkasan:', opened);
    console.log(logs.filter((l) => l.includes('pageerror')).join('\n'));
    await context.close();
    // Pengesyor submitted list (Undo only before Pelulus decides)
    {
      const sub = await newPage('PENGESYOR', 'submitted');
      await sub.page.evaluate(() => window.scrollTo(0, 0));
      await clean(sub.page);
      await shot(sub.page, await out('pengesyor-submitted-after.png'));
      console.log('[after] pengesyor submitted rows:', await sub.page.evaluate(() => Array.from(document.querySelectorAll('#applicationsList .app-item-wrapper')).map((w) => ({ title: w.querySelector('.app-title')?.innerText.trim(), buttons: Array.from(w.querySelectorAll('button')).map((b) => b.innerText.trim()) }))));
      await sub.context.close();
    }
  }

  // ---- PKA & common: dashboards, grade filter, admin archive, headers ----
  if (!only || only === 'pka') {
    {
      const { context, page } = await newPage('PENGESYOR', 'dashboard');
      await page.evaluate(() => window.scrollTo(0, 0));
      await clean(page);
      await shot(page, await out('dashboard-after.png'));
      await clipHeader(page, 'header-pengesyor.png');
      // Lower dashboard charts (donut, consultation breakdown, etc.)
      await page.evaluate(() => window.scrollTo(0, 560));
      await page.waitForTimeout(500);
      await clean(page);
      await shot(page, await out('dashboard-after-charts.png'));
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(300);
      // Select grade G4
      const gradeChanged = await page.evaluate(() => {
        const sel = document.getElementById('dashboardGrade');
        if (!sel) return false;
        sel.value = 'G4';
        sel.dispatchEvent(new Event('change', { bubbles: true }));
        return true;
      });
      await page.waitForTimeout(2200);
      await clean(page);
      await page.evaluate(() => window.scrollTo(0, 0));
      await shot(page, await out('dashboard-grade-g4.png'));
      console.log('[after] grade changed', gradeChanged, await page.evaluate(() => ({ grade: document.getElementById('dashboardGrade')?.value, chip: document.getElementById('dashboardGradeChipLabel')?.innerText, total: document.getElementById('totalCount')?.innerText })));
      await context.close();
    }
    {
      const { context, page } = await newPage('PKA', 'pka-dashboard');
      // hide SPI timeline widget (loading placeholder from mocked endpoint)
      await page.evaluate(() => {
        const cards = Array.from(document.querySelectorAll('#tab-pka-dashboard .dashboard-panel, #tab-pka-dashboard .card, #tab-pka-dashboard > div'));
        cards.forEach((c) => { if (/Timeline SPI/i.test(c.innerText || '')) c.style.display = 'none'; });
      });
      await page.evaluate(() => window.scrollTo(0, 0));
      await clean(page);
      await page.waitForTimeout(400);
      await shot(page, await out('pka-dashboard-after.png'));
      await clipHeader(page, 'header-pka.png');
      await context.close();
    }
    {
      const { context, page } = await newPage('ADMIN', 'admin-dashboard');
      await page.evaluate(() => window.scrollTo(0, 0));
      await clean(page);
      await page.waitForTimeout(500);
      await shot(page, await out('admin-dashboard-after.png'));
      const archive = await page.evaluateHandle(() => document.getElementById('adminArchiveSection'));
      if (archive.asElement()) {
        await archive.asElement().scrollIntoViewIfNeeded();
        await page.waitForTimeout(300);
        await archive.asElement().screenshot({ path: await out('admin-arkib-panel.png'), animations: 'disabled' });
      }
      await context.close();
    }
  }
}

// ============================================================================
// BEFORE (d0aead9, legacy records)
// ============================================================================
async function captureBefore() {
  if (!only || only === 'pengesyor') {
    {
      const { context, page } = await newPage('PENGESYOR', 'db');
      for (const id of ['#cb_konsultansi_emel', '#cb_konsultansi_whatsapp', '#cb_konsultansi_call']) {
        try {
          await page.check(id, { timeout: 4000 });
        } catch (e) {
          await page.evaluate((sel) => {
            const cb = document.querySelector(sel);
            if (cb) {
              cb.checked = true;
              cb.dispatchEvent(new Event('change', { bubbles: true }));
            }
          }, id);
        }
      }
      const state = await page.evaluate(() => {
        const setVal = (id, val) => {
          const el = document.getElementById(id);
          if (!el) return;
          if (el._flatpickr) el._flatpickr.setDate(val, true);
          else { el.value = val; el.dispatchEvent(new Event('change', { bubbles: true })); el.dispatchEvent(new Event('input', { bubbles: true })); }
        };
        setVal('date_konsultansi_emel', '2026-12-10');
        setVal('date_konsultansi_whatsapp', '2026-12-12');
        setVal('date_konsultansi_call', '2026-12-15');
        setVal('db_due_date', '2026-12-22');
        return {
          emelVisible: getComputedStyle(document.getElementById('date_konsultansi_emel')).display,
          emelDate: document.getElementById('date_konsultansi_emel')?.value,
          due: document.getElementById('db_due_date')?.value,
        };
      });
      console.log('[before] consultation state', JSON.stringify(state));
      await page.waitForTimeout(600);
      await clean(page);
      await page.evaluate(() => {
        const el = document.getElementById('cb_konsultansi_emel');
        const box = el?.closest('div[style*="background"]') || el?.parentElement?.parentElement;
        const top = (box?.getBoundingClientRect().top || 0) + window.scrollY;
        window.scrollTo(0, Math.max(0, top - 130));
      });
      await page.waitForTimeout(500);
      await clean(page);
      await shot(page, await out('pengesyor-form-konsultasi.png'));
      const konsBox = await page.evaluateHandle(() => {
        const el = document.getElementById('cb_konsultansi_emel');
        return el?.closest('div[style*="background"]');
      });
      if (konsBox.asElement()) {
        await konsBox.asElement().screenshot({ path: await out('pengesyor-konsultasi-block.png'), animations: 'disabled' });
      }
      await context.close();
    }
    {
      const { context, page } = await newPage('PENGESYOR', 'drafts');
      await page.waitForTimeout(600);
      await page.evaluate(() => window.scrollTo(0, 0));
      await clean(page);
      await shot(page, await out('pengesyor-drafts-spkk.png'));
      const draftsText = await page.evaluate(() => document.getElementById('applicationsList')?.innerText.slice(0, 500));
      console.log('[before] drafts text', JSON.stringify(draftsText));
      const clicked = await clickButtonIn(page, '#applicationsList', '^Edit$');
      await confirmModal(page);
      await page.waitForTimeout(1800);
      await page.evaluate(() => window.scrollTo(0, 0));
      await clean(page);
      await shot(page, await out('pengesyor-borang-top.png'));
      const emailCard = await page.evaluateHandle(() => {
        const inputs = Array.from(document.querySelectorAll('#tab-checker input'));
        const phone = document.getElementById('borang_no_telefon');
        return phone ? phone.closest('.card') : null;
      });
      const cardEl = emailCard.asElement();
      if (cardEl) {
        await cardEl.screenshot({ path: await out('pengesyor-borang-emel-syarikat.png'), animations: 'disabled' });
      }
      await page.evaluate(() => document.getElementById('btnJanaAyatEmel')?.click());
      await page.waitForTimeout(1500);
      await clean(page);
      console.log('[before] email modal', clicked, await page.evaluate(() => ({
        display: getComputedStyle(document.getElementById('emailGenModal')).display,
        buttons: Array.from(document.querySelectorAll('#emailGenModal button')).map((b) => b.innerText.trim()).filter(Boolean),
        attInfo: document.getElementById('emailGenAttachmentInfo')?.innerText || null,
      })));
      await shot(page, await out('pengesyor-email-modal.png'));
      await context.close();
    }
    {
      const { context, page } = await newPage('PENGESYOR', 'submitted');
      await page.evaluate(() => window.scrollTo(0, 0));
      await clean(page);
      await shot(page, await out('pengesyor-submitted-undo.png'));
      console.log('[before] submitted rows:', await page.evaluate(() => Array.from(document.querySelectorAll('#applicationsList .app-item-wrapper')).map((w) => ({ title: w.querySelector('.app-title')?.innerText.trim(), buttons: Array.from(w.querySelectorAll('button')).map((b) => b.innerText.trim()) }))));
      await context.close();
    }
  }

  if (!only || only === 'pelulus') {
    const { context, page } = await newPage('PELULUS', 'inbox');
    await page.evaluate(() => window.scrollTo(0, 0));
    await clean(page);
    await shot(page, await out('pelulus-inbox-before.png'));
    const opened = await page.evaluate(() => {
      const wrappers = Array.from(document.querySelectorAll('#applicationsList .app-item-wrapper'));
      const targetW = wrappers.find((w) => /MAJU BINA/i.test(w.innerText)) || wrappers[0];
      const btn = targetW ? Array.from(targetW.querySelectorAll('button')).find((b) => /proses/i.test(b.innerText)) : null;
      if (btn) { btn.click(); return true; }
      return false;
    });
    await page.waitForTimeout(1800);
    await clean(page, { hideMap: true });
    await page.evaluate(() => window.scrollTo(0, 0));
    await shot(page, await out('pelulus-ringkasan-top.png'));
    const kons = await page.evaluateHandle(() => {
      const rows = Array.from(document.querySelectorAll('#pelulus_view_content .view-row'));
      return rows.find((r) => /JENIS KONSULTASI/i.test(r.innerText)) || null;
    });
    if (kons.asElement()) {
      await kons.asElement().scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      await kons.asElement().screenshot({ path: await out('ringkasan-konsultasi.png'), animations: 'disabled' });
    }
    const person = await page.evaluateHandle(() => {
      const sections = Array.from(document.querySelectorAll('#pelulus_view_content .view-section'));
      return sections.find((s) => /PENGARAH, PEMEGANG SAHAM|PERSONEL/i.test(s.innerText) && s.offsetParent !== null) || null;
    });
    if (person.asElement()) {
      await person.asElement().scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      await person.asElement().screenshot({ path: await out('ringkasan-personel.png'), animations: 'disabled' });
    } else {
      console.log('[before] personnel section not visible in old ringkasan');
    }
    // Capture the section area by scrolling and taking viewport screenshot as fallback.
    const scrolledToPerson = await page.evaluate(() => {
      const sections = Array.from(document.querySelectorAll('#pelulus_view_content .view-section'));
      const s = sections.find((x) => /PENGARAH, PEMEGANG SAHAM|PERSONEL/i.test(x.innerText) && x.offsetParent !== null);
      if (!s) return false;
      window.scrollTo(0, s.getBoundingClientRect().top + window.scrollY - 150);
      return true;
    });
    if (scrolledToPerson) {
      await page.waitForTimeout(400);
      await clean(page, { hideMap: true });
      await shot(page, await out('pelulus-ringkasan-personel.png'));
    }
    console.log('[before] pelulus opened ringkasan', opened, 'personVisible', scrolledToPerson, JSON.stringify(await page.evaluate(() => document.getElementById('pelulus_view_content')?.innerText.slice(0, 420))));
    await context.close();
  }

  if (!only || only === 'pka') {
    {
      const { context, page } = await newPage('PENGESYOR', 'dashboard');
      await page.evaluate(() => window.scrollTo(0, 0));
      await clean(page);
      await shot(page, await out('dashboard-before.png'));
      await context.close();
    }
    {
      const { context, page } = await newPage('PKA', 'pka-dashboard');
      await page.evaluate(() => {
        const cards = Array.from(document.querySelectorAll('#tab-pka-dashboard > div, #tab-pka-dashboard .card'));
        cards.forEach((c) => { if (/Timeline SPI/i.test(c.innerText || '')) c.style.display = 'none'; });
      });
      await page.evaluate(() => window.scrollTo(0, 0));
      await clean(page);
      await shot(page, await out('pka-dashboard-before.png'));
      await context.close();
    }
    {
      const { context, page } = await newPage('KETUA SEKSYEN', 'admin-dashboard');
      await page.evaluate(() => window.scrollTo(0, 0));
      await clean(page);
      await shot(page, await out('admin-dashboard-before.png'));
      const archive = await page.evaluateHandle(() => {
        const el = document.getElementById('adminArchiveSection');
        return el && el.offsetParent !== null ? el : null;
      });
      if (archive.asElement()) {
        await archive.asElement().scrollIntoViewIfNeeded();
        await page.waitForTimeout(300);
        await archive.asElement().screenshot({ path: await out('admin-arkib-before.png'), animations: 'disabled' });
      } else {
        console.log('[before] admin archive section hidden in old admin UI');
      }
      await context.close();
    }
  }
}

// ============================================================================
// BEFORE INBOX (9236bac, Pelulus Inbox by CIDB before 5332cff)
// ============================================================================
async function captureBeforeInbox() {
  const { context, page } = await newPage('PELULUS', 'inbox');
  await page.evaluate(() => window.scrollTo(0, 0));
  await clean(page);
  await shot(page, await out('pelulus-inbox.png'));
  await clipHeader(page, 'header-pelulus.png');
  console.log('[beforeInbox] inbox text:', JSON.stringify(await page.evaluate(() => document.getElementById('applicationsList')?.innerText.slice(0, 800))));
  await context.close();
}

try {
  if (target === 'current') await captureAfter();
  else if (target === 'before') await captureBefore();
  else if (target === 'beforeInbox') await captureBeforeInbox();
  else throw new Error('Unknown target: ' + target);
} finally {
  await browser.close();
  server.close();
}
