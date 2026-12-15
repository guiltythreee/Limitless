#!/usr/bin/env bash
set -euo pipefail

repo_root="$(git rev-parse --show-toplevel)"
run_tag="${GITHUB_RUN_ID:-local}-$$"
container_name="limitless-openhands-smoke-${run_tag}"
volume_name="limitless-openhands-smoke-${run_tag}"
workspace_root="${RUNNER_TEMP:-/tmp}/limitless-openhands-smoke-${run_tag}"
image="${OPENHANDS_IMAGE:-ghcr.io/openhands/agent-canvas:1.54.0}"
host_port="${OPENHANDS_SMOKE_PORT:-18000}"

cleanup() {
  docker rm -f "$container_name" >/dev/null 2>&1 || true
  docker volume rm "$volume_name" >/dev/null 2>&1 || true
  sudo rm -rf "$workspace_root"
}
trap cleanup EXIT

command -v docker >/dev/null 2>&1 || { echo "Docker is required." >&2; exit 2; }
docker info >/dev/null 2>&1 || { echo "Docker daemon is unavailable." >&2; exit 2; }

project="$(python "$repo_root/tooling/openhands/prepare_workspace.py" --repo "$repo_root" --output-root "$workspace_root")"
projects_root="$(dirname "$project")"
project_relative="${project#"$projects_root"/}"

# The image runs as UID 10001. Change only the disposable CI snapshot, never
# the checkout or a user directory.
sudo chown 10001:10001 "$projects_root"
sudo chown -R 10001:10001 "$project"

docker pull "$image"
docker volume create "$volume_name" >/dev/null

docker run -d --name "$container_name" \
  --cap-drop=ALL \
  --security-opt=no-new-privileges \
  -p "127.0.0.1:${host_port}:8000" \
  -e AGENT_CANVAS_ALLOW_LAN_SESSION_KEY=true \
  -e AGENT_CANVAS_DISABLE_TELEMETRY=1 \
  -v "$volume_name:/home/openhands/.openhands" \
  -v "$projects_root:/projects" \
  "$image" >/dev/null

ready=0
for _ in $(seq 1 90); do
  if curl -fsSL --max-time 5 "http://127.0.0.1:${host_port}/canvas" -o /dev/null; then
    ready=1
    break
  fi
  sleep 2
done

if [[ "$ready" != "1" ]]; then
  echo "Agent Canvas did not serve /canvas on the loopback port." >&2
  docker logs "$container_name" >&2 || true
  exit 1
fi

docker inspect "$container_name" | python -c '
import json, sys
container = json.load(sys.stdin)[0]
host = container["NetworkSettings"]["Ports"]["8000/tcp"]
assert host and all(item["HostIp"] == "127.0.0.1" for item in host), host
assert "ALL" in container["HostConfig"]["CapDrop"], container["HostConfig"]["CapDrop"]
assert any(item in {"no-new-privileges", "no-new-privileges:true"} for item in container["HostConfig"]["SecurityOpt"]), container["HostConfig"]["SecurityOpt"]
destinations = {mount["Destination"] for mount in container["Mounts"]}
assert destinations == {"/home/openhands/.openhands", "/projects"}, destinations
env = container["Config"]["Env"]
assert "AGENT_CANVAS_DISABLE_TELEMETRY=1" in env, env
for forbidden in ("GITHUB_TOKEN=", "SUPABASE_", "CLOUDFLARE_"):
    assert not any(forbidden in item for item in env), forbidden
'

# Prove the default container user can access and edit only the mounted
# credential-free snapshot rather than the original checkout.
docker exec "$container_name" sh -c \
  "test -w /projects && touch /projects/.openhands-runtime-probe && test -f '/projects/$project_relative/openhands-workspace.json' && test -w '/projects/$project_relative' && printf smoke > '/projects/$project_relative/.openhands-runtime-smoke'"
docker exec "$container_name" sh -c \
  "test -f '/projects/.openhands-runtime-probe' && test -f '/projects/$project_relative/.openhands-runtime-smoke' && rm -f /projects/.openhands-runtime-probe"

echo "OpenHands Agent Canvas runtime smoke passed: pinned image, loopback-only port, dropped capabilities, no-new-privileges, telemetry disabled, two expected mounts, and writable isolated snapshot."
