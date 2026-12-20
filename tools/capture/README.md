# tools/capture

Harness Playwright untuk merakam UI sebenar repo bagi video `Sebelum → Sekarang` tanpa mendedahkan data produksi.

## Fail

- `fixtures.mjs` — pengguna, rekod permohonan dan dokumen demo fiksyen; `getRecordsForVersion('before')` menghasilkan varian lama (satu tarikh konsultasi).
- `lib.mjs` — pelayan statik dengan sokongan HTTP Range, seed sesi demo (localStorage + IndexedDB `SPTB_Storage`), mock `script.google.com`, dan helper tangkapan.
- `capture.mjs` — merakam semua tangkapan untuk `current`, `before` atau `beforeInbox`.
- `explore.mjs` / `probe.mjs` / `probe_flows.mjs` — skrip penerokaan pembangunan.
- `test-carousel.mjs` — ujian Playwright pemain video carousel login (desktop, mudah alih, reduced-motion).

## Worktree sumber lama

```powershell
git worktree add --detach .capture\before d0aead9
git worktree add --detach .capture\before-inbox 9236bac
```

## Rakam semula

```powershell
cd tools\capture
npm install
node capture.mjs current
node capture.mjs before
node capture.mjs beforeInbox
```

Output dihantar ke `video-whatsnew/public/captures/{after,before,before-inbox}/`.

Selepas siap, worktree sementara boleh dibuang:

```powershell
git worktree remove .capture\before --force
git worktree remove .capture\before-inbox --force
```
