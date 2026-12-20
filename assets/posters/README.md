# Poster & Video Pengumuman

## Carousel video peranan (skrin log masuk)

Sejak V7.14.0, carousel **Pengumuman & Hebahan** di halaman login menggunakan tiga video "Sebelum → Sekarang" mengikut peranan. Fail video dan poster berada dalam:

`assets/videos/peranan/`

- `pengesyor-sebelum-sekarang.mp4` / `.jpg`
- `pelulus-sebelum-sekarang.mp4` / `.jpg`
- `pka-semua-pengguna-sebelum-sekarang.mp4` / `.jpg`

Struktur HTML ialah `.role-video-card` dalam `index.html`, dan logik pemain berada dalam `initRoleVideoCarousel()` (`app.js`). Lihat `assets/videos/peranan/README.md`.

## Poster lama (arkib)

Poster JPG dalam folder ini tidak lagi dipaparkan dalam carousel login. Fail dikekalkan sebagai arkib dan untuk **poster aluan pegawai** selepas log masuk (`WELCOME_POSTERS` dalam `app.js`).

- `poster-noorain.jpg`, `poster-norhamizi.jpg`, `poster-nur-ilyanadia.jpg`, `poster-wan-khairul.jpg`, `poster-nor-aini.jpg`, `poster-zariff.jpg`, `poster-rozaan.jpg`, `poster-norhafidah.jpg` — poster aluan per pegawai.
- `poster-pengesyor.jpg`, `poster-pelulus.jpg`, `poster-pka.jpg`, `poster-surat-arahan-sptb.jpg`, `poster-ciri-baharu-v8.jpg` — poster kempen lama (arkib).
