# video-whatsnew

Projek Remotion 60 fps untuk tiga video **Sebelum → Sekarang** bagi carousel log masuk SPTB.

## Output

- `out/pengesyor-sebelum-sekarang.mp4` — 63.8 s
- `out/pelulus-sebelum-sekarang.mp4` — 51.9 s
- `out/pka-semua-pengguna-sebelum-sekarang.mp4` — 59.5 s

Salinan web + poster berada di `../assets/videos/peranan/`.

## Struktur

```
video-whatsnew/
  public/vo/                  VO asal dinormalkan (-16 LUFS, 48 kHz mono WAV)
  public/captures/after/      Tangkapan UI semasa (HEAD 5332cff, V7.13.1)
  public/captures/before/     Tangkapan UI lama (d0aead9, 28 Okt 2026)
  public/captures/before-inbox/ Tangkapan Inbox Pelulus sebelum pembetulan 5332cff (9236bac)
  scripts/transcribe_vo.py    Transkripsi VO (faster-whisper, word timestamps)
  scripts/build_captions.py   Pembersihan ejaan + kad sari kata → src/data/vo-data.json
  scripts/render-all.mjs      Render 3 MP4 + poster ke assets/videos/peranan
  scripts/render-stills.mjs   Semak bingkai utama dengan pantas
  src/                        Komposisi Remotion
  KAPSEN.md                   Kapsyen VO, nota platform dan sumber
```

## Arahan

```powershell
cd video-whatsnew
npm install
npm run studio                      # pratonton
node scripts/render-all.mjs         # render ketiga-tiga video + poster + salin ke assets/
node scripts/render-stills.mjs      # render bingkai semakan ke out/stills/
python scripts/transcribe_vo.py     # transkripsi semula daripada public/vo/*.wav
python scripts/build_captions.py    # bina semula src/data/vo-data.json
```

Render satu video sahaja:

```powershell
node scripts/render-all.mjs pengesyor
```

## Tangkapan semula UI

Lihat `../tools/capture/README.md`. Tangkapan dibuat daripada UI sebenar repo menggunakan data demo; tiada data peribadi sebenar digunakan.

## Nota VO

VO asal daripada pengguna: `VO Pengesyor.mp3`, `VO Pelulus.mp3`, `VO PKA.mp3` (di root repo). Salinan WAV ternormal berada di `public/vo/`. Sari kata dibina daripada transkripsi VO sebenar dan disemak mengikut konteks (Pengesyor, syor, arkib, gred, Telah Syor, dsb.).
