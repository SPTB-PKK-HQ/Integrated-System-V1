# Video Ciri Baharu Mengikut Peranan

Video ini menggantikan slaid poster dalam kad **Pengumuman & Hebahan** di skrin log masuk (`index.html` → `.role-video-card`).

| Peranan | Video | Poster | Tempoh |
| --- | --- | --- | --- |
| Pengesyor | `pengesyor-sebelum-sekarang.mp4` | `pengesyor-sebelum-sekarang.jpg` | 63.8 saat |
| Pelulus | `pelulus-sebelum-sekarang.mp4` | `pelulus-sebelum-sekarang.jpg` | 51.9 saat |
| PKA & Semua Pengguna | `pka-semua-pengguna-sebelum-sekarang.mp4` | `pka-semua-pengguna-sebelum-sekarang.jpg` | 59.5 saat |

## Spesifikasi

- 1920×1080 (16:9), 60 fps, H.264 (yuv420p) + AAC 48 kHz.
- `+faststart` untuk main serta-merta di web.
- VO Bahasa Melayu + sari kata BM terbakar (dijana daripada timestamp VO sebenar).
- Tiada progress bar dalam video.
- Saiz keseluruhan tiga video ±56 MB. Carousel hanya memuatkan video peranan yang aktif (`preload="metadata"`).

## Cara carousel menggunakan fail ini

- Peranan lalai: **Pengesyor**.
- Video main automatik secara **senyap** (`muted`, `playsinline`).
- Pengguna boleh:
  - menukar peranan melalui tab, anak panah, titik indikator, leretan (swipe) atau kekunci anak panah;
  - menjeda / main semula melalui butang jeda atau klik pada video;
  - menghidupkan bunyi VO melalui butang pembesar suara di kiri bawah video;
  - membuka **skrin penuh** melalui butang di kanan bawah video, kekunci `F` (apabila pemain difokuskan), atau butang native; `Esc` atau butang yang sama untuk keluar. Di telefon yang tidak menyokong Fullscreen API pada elemen, pemain menggunakan skrin penuh natif video.
- Selepas video tamat, carousel beralih ke peranan seterusnya.
- `prefers-reduced-motion`: video tidak autoplay; poster + butang **Main video** dipaparkan.
- Apabila log masuk berjaya, video dijeda melalui `window.__stopRoleVideo()`.

## Menjana semula

Lihat `video-whatsnew/README.md`. Sumber video, tangkapan skrin dan skrip rakaman berada dalam `video-whatsnew/` dan `tools/capture/` (tidak disalin ke `_site`).
