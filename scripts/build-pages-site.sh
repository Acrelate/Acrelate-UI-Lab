#!/usr/bin/env bash
# CI / Linux：与 build-pages-site.ps1 相同，供 GitHub Actions 复用。
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
site="$root/site"
dir="interactive-home-homelink"

rm -rf "$site"
mkdir -p "$site"
cp "$root/pages/index.html" "$site/index.html"
touch "$site/.nojekyll"

echo "Building $dir ..."
npm ci --prefix "$root/$dir"
npm run build --prefix "$root/$dir"
mkdir -p "$site/$dir"
cp -r "$root/$dir/dist/"* "$site/$dir/"

echo "Site ready at $site"
