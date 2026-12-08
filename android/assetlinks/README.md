# Digital Asset Links untuk TWA

Fail `assetlinks.json` mesti diterbitkan di **root domain** hos yang dibuka oleh aplikasi.

## Hos baharu — Cloudflare Worker (`https://sptb-hq-v1.pkk-sptb.workers.dev`)

Tiada langkah manual. `scripts/build-site.sh` menyalin fail ini ke:

```text
_site/.well-known/assetlinks.json
```

`wrangler.toml` menetapkan `[assets] directory = "./_site"`, jadi fail tersedia di:

```text
https://sptb-hq-v1.pkk-sptb.workers.dev/.well-known/assetlinks.json
```

**Penting:** Dalam Cloudflare Access, path `/.well-known/assetlinks.json` mesti dikecualikan
(Access application berasingan dengan policy **Bypass → Everyone**). Jika tidak, pengesahan TWA
gagal dan address bar Chrome akan muncul.

Sahkan dengan Google Digital Asset Links API:

```text
https://digitalassetlinks.googleapis.com/v1/statements:list?source.web.site=https://sptb-hq-v1.pkk-sptb.workers.dev&relation=delegate_permission/common.handle_all_urls
```

## Hos lama — GitHub Pages (`https://sptb-pkk-hq.github.io`)

GitHub Pages tidak menyediakan fail bermula dengan titik (`.well-known`) daripada artifact projek,
jadi ia perlu dihoskan di repo root domain yang berasingan:

1. Cipta repo awam `SPTB-PKK-HQ/sptb-pkk-hq.github.io`.
2. Salin `assetlinks.json` ke `.well-known/assetlinks.json`.
3. Tambah fail kosong `.nojekyll` di root repo.
4. Aktifkan GitHub Pages untuk branch `main`, folder `/ (root)`.

```text
https://sptb-pkk-hq.github.io/.well-known/assetlinks.json
```

## Jika keystore bertukar

Tukar nilai `sha256_cert_fingerprints` kepada fingerprint keystore baharu. Jika keystore bertukar
tanpa mengemas kini fail ini, TWA akan menunjukkan address bar.
