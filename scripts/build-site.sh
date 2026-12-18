#!/usr/bin/env bash
# Bina folder _site untuk GitHub Pages / Cloudflare Pages.
# Hanya fail frontend dihantar — kod backend (code.gs), appsscript.json,
# dokumen dan fail Android TIDAK disertakan.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT="$ROOT/_site"

rm -rf "$OUT"
mkdir -p "$OUT/.well-known"

files=(
  index.html
  app.js
  style.css
  theme-navy.css
  intro.css
  intro.js
  manifest.json
  download.html
  banks.js
  icon.png
  jata.svg
)

for f in "${files[@]}"; do
  if [ -f "$ROOT/$f" ]; then
    cp "$ROOT/$f" "$OUT/$f"
  else
    echo "RALAT: fail wajib tidak dijumpai: $f" >&2
    exit 1
  fi
done

for d in assets audio banks icons; do
  if [ -d "$ROOT/$d" ]; then
    cp -R "$ROOT/$d" "$OUT/$d"
  else
    echo "RALAT: folder wajib tidak dijumpai: $d" >&2
    exit 1
  fi
done

# Header HTTP (Cloudflare Pages baca fail ini; GitHub Pages abaikan).
cp "$ROOT/_headers" "$OUT/_headers"

# Halang enjin carian mengindeks sistem.
cp "$ROOT/robots.txt" "$OUT/robots.txt"

# Digital Asset Links untuk pengesahan TWA (mesti di root domain).
cp "$ROOT/android/assetlinks/assetlinks.json" "$OUT/.well-known/assetlinks.json"

# Elak Jekyll memproses fail (untuk GitHub Pages).
touch "$OUT/.nojekyll"

echo "Siap: $OUT"
ls -1 "$OUT"
