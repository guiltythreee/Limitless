param(
  [string]$Image = "ghcr.io/openhands/agent-canvas:1.54.0",
  [string]$WorkspaceRoot = (Join-Path (Split-Path -Parent (git rev-parse --show-toplevel).Trim()) "Limitless-agent-workspaces")
)
$ErrorActionPreference = "Stop"

$repoRoot = (git rev-parse --show-toplevel).Trim()
if (-not $repoRoot) { throw "Run this script from inside the Limitless Git checkout." }
if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
  throw "Docker Desktop is required. Install and start Docker Desktop, then retry."
}
docker info *> $null
if ($LASTEXITCODE -ne 0) { throw "Docker is not running. Start Docker Desktop first." }

$project = & python (Join-Path $repoRoot "tooling/openhands/prepare_workspace.py") --repo $repoRoot --output-root $WorkspaceRoot
if ($LASTEXITCODE -ne 0) { throw "Could not create the isolated source snapshot." }
$project = ($project | Select-Object -Last 1).Trim()
$projectsRoot = Split-Path -Parent $project

Write-Host "Isolated workspace: $project"
Write-Host "The container receives only this committed snapshot, not your original checkout or .git history."
Write-Host "The sandbox has no Git remote and receives no GitHub, Cloudflare or Supabase credentials."
Write-Host "Do not add Limitless, GitHub, Cloudflare, Supabase or other production credentials or private datasets. Configure only a dedicated model-provider key in Agent Canvas settings; it is stored in the named OpenHands volume."

docker pull $Image
if ($LASTEXITCODE -ne 0) { throw "Could not pull $Image." }

# Check the actual container UID can write the mounted session root and
# project directory before starting the interactive application.
$projectName = Split-Path -Leaf $project
$probePath = Join-Path $projectsRoot ".openhands-write-probe"
$probeCommand = "test -w /projects && test -w /projects/$projectName && touch /projects/.openhands-write-probe"
docker run --rm --cap-drop=ALL --security-opt=no-new-privileges --entrypoint sh -v "$($projectsRoot):/projects" $Image -c $probeCommand
if ($LASTEXITCODE -ne 0) {
  throw "Docker Desktop cannot grant the Agent Canvas UID write access to the session mount and snapshot. Use a Docker Desktop-shared/WSL2 workspace with writable bind mounts; no broad host permissions were changed."
}
if (Test-Path -LiteralPath $probePath) {
  Remove-Item -LiteralPath $probePath -Force
}

docker run --rm -it --cap-drop=ALL --security-opt=no-new-privileges -p 127.0.0.1:8000:8000 -e AGENT_CANVAS_ALLOW_LAN_SESSION_KEY=true -e AGENT_CANVAS_DISABLE_TELEMETRY=1 -v limitless-openhands-state:/home/openhands/.openhands -v "$($projectsRoot):/projects" $Image
if ($LASTEXITCODE -ne 0) {
  throw "Agent Canvas exited with an error. The isolated workspace remains at $project."
}
Write-Host "Workspace retained at: $project"
Write-Host "Review and export agent commits using tooling/openhands/export_patch.py."
