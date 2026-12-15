param(
  [string]$CanvasVersion = "1.53.0"
)
$ErrorActionPreference = "Stop"

$repoRoot = (git rev-parse --show-toplevel).Trim()
if (-not $repoRoot) { throw "Run this script from inside the Limitless Git checkout." }
$nodeVersion = (node --version 2>$null)
if (-not $nodeVersion) { throw "Node.js 24+ is required. Install a supported Node.js release first." }
$major = [int](($nodeVersion.TrimStart("v").Split("."))[0])
if ($major -lt 24) { throw "Node.js 24+ is required; found $nodeVersion." }
if (-not (Get-Command docker -ErrorAction SilentlyContinue)) { throw "Docker is required for isolated agent sandboxes." }

$parent = Split-Path -Parent $repoRoot
$stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$branch = "agent/openhands-$stamp"
$projectsRoot = Join-Path $parent "Limitless-agent-workspaces"
$worktree = Join-Path $projectsRoot "Limitless-$stamp"
New-Item -ItemType Directory -Force -Path $projectsRoot | Out-Null

git worktree add -b $branch $worktree HEAD
if ($LASTEXITCODE -ne 0) { throw "Could not create the isolated agent worktree." }

Write-Host "OpenHands project worktree: $worktree"
Write-Host "Branch: $branch"
Write-Host "Only the isolated worktree is exposed as the agent project root."
Write-Host "Do not enter Cloudflare/Supabase/auto-merge credentials into the agent."
$env:PROJECTS_PATH = $worktree
$env:OPENHANDS_PROJECTS_PATH = $worktree
npm exec --yes --package "@openhands/agent-canvas@$CanvasVersion" -- agent-canvas
