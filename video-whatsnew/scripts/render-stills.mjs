import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { bundle } from '@remotion/bundler';
import { selectComposition, renderStill } from '@remotion/renderer';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'out', 'stills');
fs.mkdirSync(outDir, { recursive: true });

const PRESETS = {
  pengesyor: [
    [2.5, 'hook'],
    [8.2, 'sebelum-tarikh'],
    [15.0, 'sebelum-emel'],
    [21.2, 'sebelum-amaran'],
    [25.2, 'transition'],
    [28.4, 'sekarang-tarikh'],
    [33.2, 'sekarang-lampiran'],
    [38.5, 'sekarang-emel-syarikat'],
    [46.4, 'draf-gmail'],
    [53.0, 'semakan-spkk-epf'],
    [60.2, 'penutup'],
  ],
  pelulus: [
    [2.4, 'hook'],
    [7.8, 'sebelum-inbox'],
    [13.8, 'sebelum-ringkasan'],
    [19.2, 'kini-inbox'],
    [24.0, 'sejarah-cidb'],
    [28.8, 'ringkasan-konsultasi'],
    [33.4, 'semakan-spkk-epf'],
    [39.0, 'kawalan-keputusan'],
    [44.4, 'inbox-unread'],
    [49.2, 'penutup'],
  ],
  pka: [
    [2.8, 'hook'],
    [8.0, 'sebelum-dashboard'],
    [12.2, 'sebelum-arkib'],
    [16.2, 'kini-tema'],
    [20.4, 'kad-trend'],
    [23.6, 'donut'],
    [29.0, 'penapis-gred'],
    [35.0, 'admin-pka'],
    [39.2, 'arkib-automatik'],
    [44.5, 'arkib-kekal'],
    [51.4, 'tema-logout'],
    [56.8, 'penutup'],
  ],
};

const map = {
  pengesyor: { id: 'PengesyorWhatNew', prefix: 'peng' },
  pelulus: { id: 'PelulusWhatNew', prefix: 'pel' },
  pka: { id: 'PkaSemuaWhatNew', prefix: 'pka' },
};

const requested = process.argv.slice(2);
const keys = requested.length ? requested : ['pengesyor', 'pelulus', 'pka'];

const serveUrl = await bundle({
  entryPoint: path.join(root, 'src', 'index.ts'),
  publicDir: path.join(root, 'public'),
  onProgress: () => {},
});
console.log('Bundled once.');

for (const key of keys) {
  const cfg = map[key];
  if (!cfg) continue;
  const composition = await selectComposition({ serveUrl, id: cfg.id, inputProps: {} });
  for (const [seconds, name] of PRESETS[key]) {
    const frame = Math.min(composition.durationInFrames - 1, Math.round(seconds * 60));
    const output = path.join(outDir, `${cfg.prefix}-${name}.png`);
    await renderStill({
      composition,
      serveUrl,
      output,
      frame,
      imageFormat: 'png',
    });
    console.log('still', path.relative(root, output), 'frame', frame);
  }
}
