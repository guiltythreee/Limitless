#!/usr/bin/env bash
set -euo pipefail
image="${OPENHANDS_IMAGE:-ghcr.io/openhands/agent-canvas:1.53.0}"
repo_root="$(git rev-parse --show-toplevel)"
command -v docker >/dev/null 2>&1 || { echo "Docker Engine/Desktop is required." >&2; exit 2; }
if [[ -n "$(git -C "$repo_root" status --porcelain)" ]]; then
  echo "The Limitless checkout has uncommitted changes. Commit or back them up first; only committed files are copied into the isolated clone." >&2
  exit 2
fi
origin="$(git -C "$repo_root" remote get-url origin)"
parent="$(dirname "$repo_root")"
stamp="$(date -u +%Y%m%d-%H%M%S)"
branch="agent/openhands-$stamp"
projects_root="$parent/Limitless-agent-workspaces/session-$stamp/projects"
project="$projects_root/Limitless"
mkdir -p "$projects_root"
git clone --no-hardlinks "$repo_root" "$project"
git -C "$project" remote set-url origin "$origin"
git -C "$project" switch -c "$branch"
echo "OpenHands project: $project"
echo "Branch: $branch"
echo "Only this separate clone is mounted into the agent container."
echo "The clone contains committed files only; uncommitted changes were not copied."
echo "Never put Cloudflare, Supabase service-role or LIMITLESS_AUTOMERGE_TOKEN credentials into Agent Canvas."
docker pull "$image"
docker run --rm -it \
  -p 127.0.0.1:8000:8000 \
  -e AGENT_CANVAS_ALLOW_LAN_SESSION_KEY=true \
  -v limitless-openhands-state:/home/openhands/.openhands \
  -v "$projects_root:/projects" \
  "$image"
echo "Agent workspace retained at: $project"
