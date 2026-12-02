#!/usr/bin/env bash
# Regenerates output/*.pdf and output/*.png from data/*.json (one set of three rankings per grade).
# Needs Python 3, Google Chrome (or Chromium) and ImageMagick 7.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/output"
BUILD="$ROOT/build/images"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
rm -rf "$BUILD"
mkdir -p "$BUILD" "$OUT"

python3 -B "$ROOT/src/build_images.py" "$BUILD"

chrome() {
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --no-first-run \
    --no-default-browser-check --user-data-dir="$ROOT/build/chrome-profile" "$@" >/dev/null 2>&1
}

# Viewport tall enough for the longest table; the trim below removes the empty space.
height() { echo $(( 1100 + 62 * $(grep -o '<tr>' "$1" | wc -l) )); }

for page in "$BUILD"/*.html; do
  name="$(basename "$page" .html)"
  # The page sets its own @page size, so the PDF is one page with no header or footer.
  chrome --no-pdf-header-footer --virtual-time-budget=5000 --window-size=2048,1600 --print-to-pdf="$OUT/$name.pdf" "file://$page"
  chrome --force-device-scale-factor=2 --window-size=2048,"$(height "$page")" --screenshot="$BUILD/$name-raw.png" "file://$page"
  magick "$BUILD/$name-raw.png" -fuzz 1% -trim +repage -bordercolor '#f3f5f7' -border 72 \
    -filter Lanczos -resize 2048x "$OUT/$name.png"
  echo "wrote output/$name.{pdf,png}"
done

# Link-preview cards for Facebook and other sites, drawn at 2x and scaled to 1200x630.
SHARE="$ROOT/web/public/og"
mkdir -p "$SHARE"
python3 -B "$ROOT/src/build_share.py" "$BUILD/share"
for lang in en bn; do
  chrome --force-device-scale-factor=2 --window-size=1200,630 --screenshot="$BUILD/share-$lang.png" "file://$BUILD/share/$lang.html"
  magick "$BUILD/share-$lang.png" -filter Lanczos -resize 1200x630 -strip "$SHARE/$lang.png"
  echo "wrote web/public/og/$lang.png"
done
