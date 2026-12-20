# APK & Manifest Kemas Kini (Cloudflare)

Folder ini menghoskan APK Android dan manifest kemas kini untuk sistem SPTB (HQ). Ia dihidangkan oleh Cloudflare Worker yang sama dengan sistem web, jadi ia **tidak bergantung kepada GitHub Releases** dan kekal berfungsi walaupun repo GitHub dijadikan private.

## URL rasmi

- Halaman muat turun: `https://sptb-hq-v1.pkk-sptb.workers.dev/download.html`
- APK stabil: `https://sptb-hq-v1.pkk-sptb.workers.dev/assets/apk/sptb-hq-latest.apk`
- Manifest kemas kini: `https://sptb-hq-v1.pkk-sptb.workers.dev/assets/apk/version.json`
- APK versi: `https://sptb-hq-v1.pkk-sptb.workers.dev/assets/apk/sptb-hq-<versi>.apk`

## Kandungan semasa

- `version.json` — manifest untuk aplikasi Android 1.0.5+ (`apkUrl` menghala ke Worker).
- `sptb-hq-1.0.5.apk` — APK release bertandatangan (versionCode 6).
- `sptb-hq-latest.apk` — salinan stabil untuk butang muat turun halaman web.
- `*.sha256` — checksum fail.

## PENTING: Cloudflare Access

Halaman sistem web dilindungi Cloudflare Access. Laluan APK/manifest **mesti dikecualikan** daripada Access supaya aplikasi Android (OkHttp tanpa sesi pelayar) dan muat turun APK berfungsi:

1. Buka **Cloudflare Dashboard → Zero Trust → Access → Applications**.
2. Tambah aplikasi **Self-hosted** baharu:
   - Domain: `sptb-hq-v1.pkk-sptb.workers.dev`
   - Path: `assets/apk` (atau `assets/apk/*` jika dashboard meminta wildcard)
3. Tambah polisi: **Action: Bypass**, **Include: Everyone**.
4. Simpan dan uji dari luar Access:
   - `curl -I https://sptb-hq-v1.pkk-sptb.workers.dev/assets/apk/version.json` → `200`, bukan `302` ke `cloudflareaccess.com`.
   - `curl -I https://sptb-hq-v1.pkk-sptb.workers.dev/assets/apk/sptb-hq-latest.apk` → `200`.

Jika laluan ini tidak dikecualikan, semakan kemas kini Android akan menerima halaman log masuk Access dan gagal.

## Aliran release baharu

1. Kemas kini `android/version.properties` dan `android/release-notes.md`.
2. Tag `android-v<versi>` dan push (atau jalankan workflow **Android Release** dengan `publish_latest=true`).
3. Workflow akan:
   - membina & menandatangani APK;
   - mengemas kini release GitHub (manifest legasi untuk aplikasi 1.0.4 ke bawah);
   - menyalin APK + `version.json` (URL Worker) ke folder ini dan commit ke `main`;
   - Cloudflare Workers Builds akan deploy semula `_site` secara automatik.
4. Sahkan `version.json` di URL rasmi menunjukkan versi baharu.

Selepas repo GitHub dijadikan private, pastikan integrasi GitHub → Cloudflare Workers Builds masih mempunyai akses kepada repo tersebut. Untuk deploy terus dari GitHub Actions (tidak bergantung pada integrasi tersebut), tambah secrets repositori:

- `CLOUDFLARE_API_TOKEN` — token dengan kebenaran **Workers Scripts: Edit** / **Cloudflare Pages: Edit** (ikut skop akaun).
- `CLOUDFLARE_ACCOUNT_ID` — ID akaun Cloudflare.

Jika dua secrets ini wujud, langkah **Deploy terus ke Cloudflare (pilihan)** dalam workflow `android-release.yml` akan membina `_site` dan menjalankan `wrangler deploy` secara automatik.
