# 在已登录 gh 或配置好 SSH 后，创建私人仓库并推送。
# 用法: powershell -ExecutionPolicy Bypass -File .\scripts\push-to-github.ps1
# 可选: -RepoName my-threejs -Private
param(
  [string]$RepoName = "threejs",
  [switch]$Private = $true
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
Set-Location $root

$env:Path = [System.Environment]::GetEnvironmentVariable("Path", "Machine") + ";" +
  [System.Environment]::GetEnvironmentVariable("Path", "User")

if (-not (Test-Path ".git")) {
  git init -b main
  git add -A
  git commit -m "Initial commit: Three.js demos collection"
}

$vis = if ($Private) { "--private" } else { "--public" }
Write-Host "Creating GitHub repo '$RepoName' ($vis) ..."
gh repo create $RepoName $vis --source=. --remote=origin --push

Write-Host "Done. Open: gh repo view --web"
