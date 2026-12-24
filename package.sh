#!/bin/sh
# Builds the ZIP to upload to the Chrome Web Store and Microsoft Edge Add-ons.
# An explicit allowlist keeps source-only files (icons/icon.svg, store/, this script)
# and macOS litter such as .DS_Store out of the package.
set -eu

cd "$(dirname "$0")"

version=$(python3 -c 'import json; print(json.load(open("manifest.json"))["version"])')
out="dist/minimal-new-tab-$version.zip"

mkdir -p dist
rm -f "$out"
zip -X -q "$out" \
  manifest.json \
  blank.html newtab.css newtab.js settings.js theme.js favicon.svg \
  options.html options.css options.js \
  icons/icon-16.png icons/icon-32.png icons/icon-48.png icons/icon-128.png \
  _locales/en/messages.json _locales/ja/messages.json

echo "$out"
