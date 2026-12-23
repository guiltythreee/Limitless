#!/usr/bin/env bash
set -euo pipefail

image="${OPENHANDS_IMAGE:-ghcr.io/openhands/agent-canvas:1.54.0}"
repo_root="$(git rev-parse --show-toplevel)"
workspace_root="${OPENHANDS_WORKSPACE_ROOT:-$(dirname "$repo_root")/Limitless-agent-workspaces}"

command -v docker >/dev/null 2>&1 || { echo "Docker Engine/Desktop is required." >&2; exit 2; }
docker info >/dev/null 2>&1 || { echo "Docker is not running. Start the local Docker daemon first." >&2; exit 2; }

project="$(python "$repo_root/tooling/openhands/prepare_workspace.py" --repo "$repo_root" --output-root "$workspace_root")"
projects_root="$(dirname "$project")"

if [[ "$(id -u)" != "10001" ]]; then
  if command -v setfacl >/dev/null 2>&1; then
    setfacl -m u:10001:rwx,d:u:10001:rwx "$projects_root"
    find "$project" -type d -exec setfacl -m u:10001:rwx,d:u:10001:rwx {} +
    find "$project" -type f -exec setfacl -m u:10001:rw- {} +
  else
    echo "The container needs UID 10001 write access to the disposable /projects mount root and snapshot: $projects_root" >&2
    echo "Install setfacl, then grant that UID access only to those paths." >&2
    echo "No broad chmod or ownership changes were applied." >&2
    exit 2
  fi
fi

echo "Isolated workspace: $project"
echo "The container receives only this committed snapshot, not your original checkout or .git history."
echo "The sandbox has no Git remote and receives no GitHub, Cloudflare or Supabase credentials."
echo "Do not add Limitless, GitHub, Cloudflare, Supabase or other production credentials or private datasets. Configure only a dedicated model-provider key in Agent Canvas settings; it is stored in the named OpenHands volume."

docker pull "$image"
docker run --rm -it \
  --cap-drop=ALL \
  --security-opt=no-new-privileges \
  -p 127.0.0.1:8000:8000 \
  -e AGENT_CANVAS_ALLOW_LAN_SESSION_KEY=true \
  -e AGENT_CANVAS_DISABLE_TELEMETRY=1 \
  -v limitless-openhands-state:/home/openhands/.openhands \
  -v "$projects_root:/projects" \
  "$image"

echo "Workspace retained at: $project"
echo "Review and export agent commits using tooling/openhands/export_patch.py."
