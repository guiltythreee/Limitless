#!/usr/bin/env bash
set -euo pipefail
CANVAS_VERSION="${CANVAS_VERSION:-1.53.0}"
repo_root="$(git rev-parse --show-toplevel)"
node_version="$(node --version 2>/dev/null || true)"
node_major="$(printf '%s\n' "$node_version" | sed 's/^v//' | cut -d. -f1)"
if [[ -z "$node_version" || "$node_major" -lt 24 ]]; then
  echo "Node.js 24+ is required." >&2
  exit 2
fi
command -v docker >/dev/null 2>&1 || { echo "Docker is required for isolated agent sandboxes." >&2; exit 2; }
parent="$(dirname "$repo_root")"
stamp="$(date -u +%Y%m%d-%H%M%S)"
branch="agent/openhands-$stamp"
projects_root="$parent/Limitless-agent-workspaces"
worktree="$projects_root/Limitless-$stamp"
mkdir -p "$projects_root"
git -C "$repo_root" worktree add -b "$branch" "$worktree" HEAD
echo "OpenHands project worktree: $worktree"
echo "Branch: $branch"
echo "Only the isolated worktree is exposed as the agent project root."
echo "Do not enter Cloudflare/Supabase/auto-merge credentials into the agent."
export PROJECTS_PATH="$worktree"
export OPENHANDS_PROJECTS_PATH="$worktree"
exec npm exec --yes --package "@openhands/agent-canvas@$CANVAS_VERSION" -- agent-canvas
