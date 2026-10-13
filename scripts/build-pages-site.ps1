# 本地模拟 GitHub Pages 产物（输出到 site/），便于用 npx serve site 预览。
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$site = Join-Path $root "site"

if (Test-Path $site) { Remove-Item $site -Recurse -Force }
New-Item -ItemType Directory -Path $site | Out-Null
Copy-Item (Join-Path $root "pages\index.html") (Join-Path $site "index.html")
New-Item -ItemType File -Path (Join-Path $site ".nojekyll") -Force | Out-Null

$projects = @(
  "interactive-home-homelink",
  "gltf-viewer",
  "particle-waves",
  "postprocessing-bloom",
  "game-plane-rings",
  "game-spaceship-shooter",
  "model-train-showcase",
  "model-anime-chibi"
)

foreach ($dir in $projects) {
  $proj = Join-Path $root $dir
  Write-Host "Building $dir ..."
  Push-Location $proj
  if (-not (Test-Path "node_modules")) { npm install }
  npm run build
  Pop-Location
  $dest = Join-Path $site $dir
  New-Item -ItemType Directory -Path $dest -Force | Out-Null
  Copy-Item (Join-Path $proj "dist\*") $dest -Recurse -Force
}

Write-Host ""
Write-Host "Done. Preview with:  npx serve site"
Write-Host "Home:  http://localhost:3000/  (port may vary)"
