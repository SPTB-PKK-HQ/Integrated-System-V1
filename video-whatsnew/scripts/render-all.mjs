import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { bundle } from '@remotion/bundler';
import { selectComposition, renderMedia, renderStill } from '@remotion/renderer';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const repoRoot = path.resolve(root, '..');
const outDir = path.join(root, 'out');
const webDir = path.join(repoRoot, 'assets', 'videos', 'peranan');
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(webDir, { recursive: true });

const VIDEOS = {
  pengesyor: { id: 'PengesyorWhatNew', file: 'pengesyor-sebelum-sekarang.mp4', posterAt: 1.8 },
  pelulus: { id: 'PelulusWhatNew', file: 'pelulus-sebelum-sekarang.mp4', posterAt: 1.6 },
  pka: { id: 'PkaSemuaWhatNew', file: 'pka-semua-pengguna-sebelum-sekarang.mp4', posterAt: 1.8 },
};

const requested = process.argv.slice(2);
const keys = requested.length ? requested : Object.keys(VIDEOS);

const serveUrl = await bundle({
  entryPoint: path.join(root, 'src', 'index.ts'),
  publicDir: path.join(root, 'public'),
  onProgress: () => {},
});
console.log('Bundle ready.');

for (const key of keys) {
  const cfg = VIDEOS[key];
  if (!cfg) continue;
  const composition = await selectComposition({ serveUrl, id: cfg.id, inputProps: {} });
  const outputLocation = path.join(outDir, cfg.file);
  console.log(`Rendering ${cfg.id}: ${composition.width}x${composition.height} @ ${composition.fps}fps, ${composition.durationInFrames} frames...`);
  let lastLogged = -1;
  await renderMedia({
    composition,
    serveUrl,
    codec: 'h264',
    outputLocation,
    inputProps: {},
    crf: 18,
    pixelFormat: 'yuv420p',
    audioCodec: 'aac',
    audioBitrate: '192k',
    concurrency: null,
    onProgress: ({ progress }) => {
      const pct = Math.round(progress * 100);
      if (pct >= lastLogged + 10) {
        lastLogged = pct;
        console.log(`  ${cfg.id}: ${pct}%`);
      }
    },
  });
  console.log('Done', path.relative(root, outputLocation));

  // Web poster (shown before the video loads and for reduced-motion users).
  const posterName = cfg.file.replace(/\.mp4$/, '.jpg');
  const posterPath = path.join(webDir, posterName);
  await renderStill({
    composition,
    serveUrl,
    output: posterPath,
    frame: Math.round(cfg.posterAt * composition.fps),
    imageFormat: 'jpeg',
    jpegQuality: 84,
  });
  console.log('Poster', path.relative(repoRoot, posterPath));

  // Copy the final MP4 into the static site assets.
  const webVideoPath = path.join(webDir, cfg.file);
  fs.copyFileSync(outputLocation, webVideoPath);
  console.log('Copied', path.relative(repoRoot, webVideoPath));
}
