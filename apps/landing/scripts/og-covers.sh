#!/bin/sh
# Satori (next/og) cannot decode WebP. This script makes small JPEG copies of the
# work covers for the per-work Open Graph images: the cover fills a 540x630 panel.
# Run it after you add or change a work cover, then commit the result.
# It needs macOS (sips).
set -eu
cd "$(dirname "$0")/.."
out=shared/assets/og-covers
W=540
H=630
rm -rf "$out"
mkdir -p "$out"
# Only the covers of the static works; gallery images do not need a preview.
covers=$(sed -n 's/.*cover: "\/\(images\/[^"]*\.webp\)".*/\1/p' features/portfolio/model/works.ts)
for rel in $covers; do
    src="public/$rel"
    name=$(basename "$src" .webp)
    w=$(sips -g pixelWidth "$src" | awk '/pixelWidth/ {print $2}')
    h=$(sips -g pixelHeight "$src" | awk '/pixelHeight/ {print $2}')
    # Scale the short side to the panel, then cut the middle out.
    if [ $((w * H)) -gt $((h * W)) ]; then fit="--resampleHeight $H"; else fit="--resampleWidth $W"; fi
    # shellcheck disable=SC2086
    sips -s format jpeg $fit "$src" --out "$out/$name.jpg" >/dev/null
    sips -s formatOptions 62 -c $H $W "$out/$name.jpg" >/dev/null
done
echo "covers: $(ls "$out" | wc -l | tr -d ' ')"
