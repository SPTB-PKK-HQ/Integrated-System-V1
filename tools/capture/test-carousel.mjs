import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { startStaticServer } from './lib.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..');
const outDir = path.join(__dirname, 'out', 'site');
fs.mkdirSync(outDir, { recursive: true });
const { server, url } = await startStaticServer(repoRoot, 0);
const browser = await chromium.launch({ headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });

async function wait(ms) { return new Promise((r) => setTimeout(r, ms)); }

async function openPage(viewport, reducedMotion = 'no-preference') {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1, reducedMotion, locale: 'ms-MY' });
  await context.route('https://accounts.google.com/gsi/**', (route) => route.abort());
  await context.route('https://script.google.com/**', (route) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ status: 'ok' }) }));
  const page = await context.newPage();
  const errors = [];
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text().slice(0, 220)); });
  page.on('pageerror', (err) => errors.push('PAGEERROR ' + String(err).slice(0, 220)));
  await page.goto(url + '/index.html?intro=0&capture=1', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForSelector('#roleVideo', { timeout: 20000 });
  await wait(2800);
  return { context, page, errors };
}

const state = (page) => page.evaluate(() => {
  const v = document.getElementById('roleVideo');
  const vp = document.getElementById('announceViewport');
  return {
    src: v.currentSrc.split('/').slice(-1)[0],
    paused: v.paused,
    ended: v.ended,
    muted: v.muted,
    currentTime: Number(v.currentTime.toFixed(2)),
    duration: Number.isFinite(v.duration) ? Number(v.duration.toFixed(2)) : null,
    readyState: v.readyState,
    viewportClass: vp.className,
    overlayVisible: getComputedStyle(document.getElementById('roleVideoOverlayPlay')).visibility,
    badge: document.getElementById('roleVideoBadge').textContent,
    caption: document.getElementById('roleVideoCaption').textContent,
    activeTab: document.querySelector('.role-tab.is-active')?.innerText.trim(),
    pauseIcon: document.querySelector('#announcePause i')?.className,
    soundIcon: document.querySelector('#roleVideoSound i')?.className,
    soundPressed: document.getElementById('roleVideoSound').getAttribute('aria-pressed'),
  };
});

// Desktop
{
  const { context, page, errors } = await openPage({ width: 1440, height: 1000 });
  await wait(1800);
  console.log('desktop initial:', JSON.stringify(await state(page), null, 1));
  await page.screenshot({ path: path.join(outDir, 'login-desktop.png'), fullPage: false });

  await page.click('#roleTabPelulus');
  await wait(1800);
  console.log('after Pelulus tab:', JSON.stringify(await state(page)));
  await page.screenshot({ path: path.join(outDir, 'login-desktop-pelulus.png') });

  await page.click('#roleVideoSound');
  await wait(400);
  console.log('after unmute:', JSON.stringify(await state(page)));
  await page.click('#roleVideoSound');
  await wait(200);

  await page.click('#announcePause');
  await wait(400);
  console.log('after pause:', JSON.stringify(await state(page)));
  await page.click('#roleVideoOverlayPlay');
  await wait(900);
  console.log('after overlay play:', JSON.stringify(await state(page)));

  await page.focus('#roleTabPelulus');
  await page.keyboard.press('ArrowRight');
  await wait(1800);
  console.log('after keyboard ArrowRight:', JSON.stringify(await state(page)));

  // Fullscreen
  await page.click('#roleVideoFullscreen');
  await wait(900);
  const fsState = () => page.evaluate(() => {
    const v = document.getElementById('roleVideo');
    const vp = document.getElementById('announceViewport');
    const r = vp.getBoundingClientRect();
    const btn = document.getElementById('roleVideoFullscreen');
    return {
      fullscreenElement: document.fullscreenElement ? document.fullscreenElement.id : null,
      pressed: btn.getAttribute('aria-pressed'),
      label: btn.getAttribute('aria-label'),
      icon: btn.querySelector('i')?.className,
      rect: [Math.round(r.width), Math.round(r.height)],
      inner: [window.innerWidth, window.innerHeight],
      paused: v.paused,
      muted: v.muted,
      overlayVisible: getComputedStyle(document.getElementById('roleVideoOverlayPlay')).visibility,
    };
  });
  console.log('fullscreen on:', JSON.stringify(await fsState()));
  await page.screenshot({ path: path.join(outDir, 'login-desktop-fullscreen.png') });
  await page.click('#roleVideo', { position: { x: 700, y: 300 } });
  await wait(450);
  console.log('fullscreen click video (pause):', JSON.stringify(await fsState()));
  await page.click('#roleVideoOverlayPlay');
  await wait(800);
  console.log('fullscreen overlay play:', JSON.stringify(await fsState()));
  await page.click('#roleVideoFullscreen');
  await wait(900);
  console.log('fullscreen off:', JSON.stringify(await fsState()));
  console.log('errors:', JSON.stringify(errors));
  await context.close();
}

// Mobile
{
  const { context, page, errors } = await openPage({ width: 390, height: 844 });
  await wait(1600);
  console.log('mobile initial:', JSON.stringify(await state(page)));
  await page.screenshot({ path: path.join(outDir, 'login-mobile.png'), fullPage: false });
  const overflow = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth }));
  console.log('mobile overflow:', JSON.stringify(overflow), 'errors:', JSON.stringify(errors));
  await context.close();
}

// Reduced motion
{
  const { context, page, errors } = await openPage({ width: 1280, height: 900 }, 'reduce');
  await wait(600);
  console.log('reduced-motion initial:', JSON.stringify(await state(page)));
  await page.click('#roleVideoOverlayPlay');
  await wait(1200);
  console.log('reduced-motion after play:', JSON.stringify(await state(page)));
  console.log('errors:', JSON.stringify(errors));
  await context.close();
}

await browser.close();
server.close();
