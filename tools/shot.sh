#!/bin/sh
# Draw the page and render it to entry.png. Needs a Chrome or Chromium binary;
# CHROME overrides the path. The render is byte-identical for the same build
# because the page has no animation and no clock in it.
set -e
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
mkdir -p build
node tools/page.mjs
"$CHROME" --headless --disable-gpu --hide-scrollbars \
  --user-data-dir="$(mktemp -d)" --window-size=1024,1024 \
  --screenshot=build/shot.png --virtual-time-budget=3000 \
  "file://$PWD/build/page.html"
cp build/shot.png entry.png
node -e "const b=require('fs').readFileSync('entry.png');console.log('entry.png',b.readUInt32BE(16)+'x'+b.readUInt32BE(20),b.length,'bytes')"
