# KAPSEN — Video Ciri Baharu Mengikut Peranan (Sebelum → Sekarang)

## Spesifikasi output

| Video | Fail | Tempoh | Saiz | Resolusi / FPS | Audio |
| --- | --- | --- | --- | --- | --- |
| Pengesyor | `pengesyor-sebelum-sekarang.mp4` | 63.8 s (3828 bingkai) | ±19.8 MB | 1920×1080 @ 60 fps | AAC 48 kHz, VO BM |
| Pelulus | `pelulus-sebelum-sekarang.mp4` | 51.9 s (3114 bingkai) | ±17.1 MB | 1920×1080 @ 60 fps | AAC 48 kHz, VO BM |
| PKA & Semua Pengguna | `pka-semua-pengguna-sebelum-sekarang.mp4` | 59.5 s (3570 bingkai) | ±19.1 MB | 1920×1080 @ 60 fps | AAC 48 kHz, VO BM |

- Codec video: H.264, `yuv420p`, CRF 18, `+faststart`.
- Kekuatan audio: sekitar −16 LUFS bersepadu; true peak bawah −4 dBTP.
- Gaya visual: 05 Glassmorphism (navy, biru diraja, sian, emas), spring `damping 16 / stiffness 110 / mass 0.9`, stagger 7 bingkai, tiada progress bar.
- Sari kata: BM perkataan demi perkataan (perkataan aktif diserlahkan), terbakar dalam video, mengikut timestamp VO sebenar.

## Kapsyen / skrip VO

### 1. Pengesyor

- `0:00` Pengesyor, ada beberapa perubahan baharu yang perlu anda tahu.
- `0:05` Sebelum ini, anda hanya boleh masukkan satu tarikh konsultasi bagi setiap jenis.
- `0:11` Tiada kemudahan lampiran dan e-mel pula perlu disalin serta ditampal secara manual.
- `0:18` Semakan SPKK dan EPF juga belum mempunyai paparan amaran khas.
- `0:24` Sekarang, semuanya lebih mudah!
- `0:26` Anda boleh masukkan beberapa tarikh konsultasi, sertakan fail atau pautan Google Drive, dan lihat semuanya terus dalam ringkasan.
- `0:36` Medan e-mel syarikat juga kini tersedia dalam borang dan cetakan.
- `0:41` Malah, draf Gmail boleh dijana secara automatik, lengkap dengan ayat bank, tandatangan dan lampiran PDF.
- `0:50` Sebelum menghantar, anda juga boleh menyemak amaran SPKK dan status EPF personel khas.
- `0:56` Lebih mudah, lebih teliti, dan lebih yakin semasa membuat pengesyoran.

### 2. Pelulus

- `0:00` Pelulus, ini pula perubahan baharu yang disediakan untuk anda.
- `0:05` Sebelum ini, paparan inbox dan notifikasi loceng disusun mengikut tugasan CIDB.
- `0:11` Ringkasan pula hanya memaparkan satu tarikh konsultasi tanpa lampiran dan amaran SPKK.
- `0:17` Kini, paparan inbox dan notifikasi disusun mengikut nama pegawai.
- `0:22` Namun, bahagian sejarah masih mengekalkan susunan mengikut CIDB.
- `0:26` Ringkasan juga lebih lengkap dengan paparan beberapa tarikh konsultasi, lampiran, amaran SPKK dan semakan EPF personel khas.
- `0:35` Dari segi kawalan keputusan, Pengesyor hanya boleh membatalkan syor selepas Pelulus melakukan undo terlebih dahulu.
- `0:42` Inbox juga kini disusun mengikut status belum baca dan tarikh.
- `0:47` Semak dengan lebih mudah. Buat keputusan dengan lebih terkawal.

### 3. PKA & Semua Pengguna

- `0:00` PKA dan semua pengguna, lihat perubahan baharu pada paparan sistem kita.
- `0:05` Sebelum ini, dashboard menggunakan tema cerah dengan carta biasa, tanpa penapis gred.
- `0:11` Rekod arkib pula masih bergantung pada tab bulanan.
- `0:14` Kini, dashboard tampil dengan tema Navy Corporate yang lebih moden.
- `0:18` Paparan turut dilengkapi kad statistik, graf trend mengikut kawasan, carta donat dan animasi loading.
- `0:25` Lebih menarik, dashboard utama, eksport CSV dan laporan harian kini boleh ditapis mengikut gred G1 hingga G7, manakala dashboard Admin dan PKA masih memaparkan semua gred.
- `0:37` Proses arkib tahunan juga kini berjalan secara automatik.
- `0:41` Rekod yang telah selesai masih boleh dilihat dan dicetak melalui bahagian Telah Syor dan Sejarah, lengkap dengan tanda arkib.
- `0:48` Selain itu, tema boleh disesuaikan mengikut pengguna dan sistem turut mempunyai fungsi log keluar automatik.
- `0:55` Lebih moden, lebih tersusun dan lebih selamat.

## Nota platform

- Video dipaparkan dalam kad **Ciri Baharu Mengikut Peranan** di skrin log masuk, menggantikan carousel poster.
- Autoplay adalah **senyap** (`muted`) mengikut polisi pelayar. Butang pembesar suara membolehkan pelawat mendengar VO.
- Carousel hanya memuatkan satu video pada satu masa; poster JPG dipaparkan sebelum video dimuatkan.
- Selepas video tamat, carousel beralih kepada peranan seterusnya secara automatik.
- `prefers-reduced-motion`: tiada autoplay; poster dan butang **Main video** dipaparkan.
- Butang **skrin penuh** (kanan bawah video) membesarkan pemain ke seluruh skrin; kawalan bunyi, tukar peranan, jeda/main dan keluar skrin penuh kekal tersedia. Kekunci `F` dan `Esc` turut berfungsi.
- Video dijeda apabila pengguna berjaya log masuk (`window.__stopRoleVideo()`).

## Sumber dan ketepatan

- **Sebelum:** commit `d0aead9` (28 Okt 2026) untuk kebanyakan perbandingan; `9236bac` (15 Dis 2026) khusus untuk paparan Inbox Pelulus sebelum pembetulan `5332cff`.
- **Kini:** `HEAD` semasa `5332cff` (V7.13.1, 20 Dis 2026).
- Semua tangkapan ialah UI sebenar repo yang dijalankan secara tempatan dengan data demo fiksyen (nama pegawai, syarikat, emel dan dokumen palsu). Tiada data peribadi produksi digunakan.
- Tangkapan penuh dan manifest terdapat dalam `public/captures/` dan `captures-manifest.md`.
- Data sari kata: `src/data/vo-data.json` (dijana oleh `scripts/transcribe_vo.py` + `scripts/build_captions.py`).
