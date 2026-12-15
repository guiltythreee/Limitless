param(
  [string]$Image = "ghcr.io/openhands/agent-canvas:1.53.0"
)
$ErrorActionPreference = "Stop"

$repoRoot = (git rev-parse --show-toplevel).Trim()
if (-not $repoRoot) { throw "Run this script from inside the Limitless Git checkout." }
if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
  throw "Docker Desktop is required. Start Docker Desktop and retry."
}
$status = git -C $repoRoot status --porcelain
if ($status) {
  throw "The Limitless checkout has uncommitted changes. Commit or back them up first; the agent receives a separate clone of committed files only."
}
$origin = (git -C $repoRoot remote get-url origin).Trim()
if (-not $origin) { throw "The Limitless checkout has no origin remote." }

$parent = Split-Path -Parent $repoRoot
$stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$branch = "agent/openhands-$stamp"
$sessionRoot = Join-Path $parent "Limitless-agent-workspaces"
$projectsRoot = Join-Path $sessionRoot "session-$stamp\projects"
$project = Join-Path $projectsRoot "Limitless"
New-Item -ItemType Directory -Force -Path $projectsRoot | Out-Null

git clone --no-hardlinks $repoRoot $project
if ($LASTEXITCODE -ne 0) { throw "Could not create the isolated source clone." }
git -C $project remote set-url origin $origin
git -C $project switch -c $branch
if ($LASTEXITCODE -ne 0) { throw "Could not create the isolated agent branch." }

Write-Host "OpenHands project: $project"
Write-Host "Branch: $branch"
Write-Host "Only this separate clone is mounted into the agent container."
Write-Host "The clone contains committed files only; uncommitted changes in the original checkout were not copied."
Write-Host "Never put Cloudflare, Supabase service-role or LIMITLESS_AUTOMERGE_TOKEN credentials into Agent Canvas."

docker pull $Image
if ($LASTEXITCODE -ne 0) { throw "Could not pull the pinned OpenHands image." }
docker run --rm -it \`
  -p 127.0.0.1:8000:8000 \`
  -e AGENT_CANVAS_ALLOW_LAN_SESSION_KEY=true \`
  -v limitless-openhands-state:/home/openhands/.openhands \`
  -v "$($projectsRoot):/projects" \`
  $Image
if ($LASTEXITCODE -ne 0) { throw "OpenHands exited with an error. The isolated clone remains at $project." }
Write-Host "Agent workspace retained at: $project"
