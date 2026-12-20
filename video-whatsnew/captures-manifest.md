# Manifest tangkapan UI

Tangkapan dibuat dengan `tools/capture/capture.mjs` menggunakan Playwright Chromium, viewport 1600 CSS px, DPR 2 (kebanyakan tangkapan penuh 3200×1800). Semua data ialah data demo fiksyen dalam `tools/capture/fixtures.mjs`.

| Folder | Sumber | Tujuan |
| --- | --- | --- |
| `public/captures/after/` | `HEAD` (`5332cff`, V7.13.1) | Paparan "Sekarang" |
| `public/captures/before/` | `d0aead9` (28 Okt 2026) | Paparan "Sebelum" bagi konsultasi, e-mel, SPKK/EPF, Ringkasan, dashboard dan Sejarah lama |
| `public/captures/before-inbox/` | `9236bac` (15 Dis 2026) | Inbox Pelulus sebelum pembetulan `5332cff` (tapis mengikut CIDB) |

## Senarai tangkapan utama

### Selepas (`after/`)
- `pengesyor-form-konsultasi.png`, `pengesyor-konsultasi-block.png` — Input Database: tarikh berbilang + lampiran.
- `pengesyor-drafts-spkk.png` — Senarai Belum Hantar dengan amaran SPKK.
- `pengesyor-borang-emel-syarikat.png`, `pengesyor-borang-top.png` — Borang Semakan dengan medan Emel Syarikat.
- `pengesyor-email-modal.png`, `pengesyor-email-modal-signature.png` — Draf Gmail penuh + lampiran PDF bank.
- `pengesyor-submitted-after.png` — Senarai Telah Disyor (Undo disembunyikan untuk rekod diputuskan).
- `pelulus-inbox.png`, `pelulus-inbox-panel.png` — Inbox ikut nama pegawai; panel notifikasi belum dibaca.
- `pelulus-sejarah.png` — Sejarah ikut CIDB dengan rekod ARKIB.
- `ringkasan-konsultasi.png`, `ringkasan-personel.png`, `pelulus-ringkasan-top.png` — Ringkasan Permohonan semasa.
- `dashboard-after.png`, `dashboard-after-charts.png`, `dashboard-grade-g4.png` — Dashboard utama, carta, penapis gred G4.
- `pka-dashboard-after.png`, `admin-dashboard-after.png`, `admin-arkib-panel.png` — Dashboard PKA/Admin dan panel arkib.
- `header-pengesyor.png`, `header-pelulus.png`, `header-pka.png` — Header setiap peranan.

### Sebelum (`before/`)
- `pengesyor-form-konsultasi.png`, `pengesyor-konsultasi-block.png` — Satu tarikh bagi setiap jenis, tiada lampiran.
- `pengesyor-email-modal.png` — Jana Ayat Emel lama (salin/tampal manual).
- `pengesyor-drafts-spkk.png` — Senarai lama tanpa amaran SPKK.
- `pengesyor-borang-emel-syarikat.png`, `pengesyor-borang-top.png` — Borang Semakan lama tanpa medan Emel Syarikat.
- `pengesyor-submitted-undo.png` — Senarai lama masih memaparkan Undo selepas keputusan Pelulus.
- `pelulus-ringkasan-top.png`, `ringkasan-konsultasi.png` — Ringkasan lama dengan satu tarikh.
- `dashboard-before.png`, `pka-dashboard-before.png` — Dashboard lama (tema cerah, carta biasa, tiada penapis gred).
- `admin-dashboard-before.png`, `ks-sejarah-before.png` — Paparan lama Admin/Ketua Seksyen.

### Sebelum Inbox Pelulus (`before-inbox/`)
- `pelulus-inbox.png` — Inbox Pelulus mengikut tugasan CIDB (3 rekod, termasuk SRI KENANGA daripada pegawai lain; ALFA dan BUMI JAYA tiada).
