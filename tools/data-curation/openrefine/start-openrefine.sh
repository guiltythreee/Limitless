#!/usr/bin/env bash
set -euo pipefail
OPENREFINE_HOME="${OPENREFINE_HOME:-}"
PORT="${PORT:-3333}"
if [[ -z "$OPENREFINE_HOME" ]]; then
  echo "Set OPENREFINE_HOME to the extracted official OpenRefine 3.10.0 folder." >&2
  echo "Download: https://openrefine.org/download.html" >&2
  exit 2
fi
launcher="$OPENREFINE_HOME/refine"
if [[ ! -x "$launcher" ]]; then
  echo "Could not find executable $launcher" >&2
  exit 2
fi
data_dir="$HOME/.limitless-openrefine"
mkdir -p "$data_dir"
echo "Starting local-only OpenRefine at http://127.0.0.1:$PORT/"
echo "Project data: $data_dir"
echo "Do not bind this unauthenticated service to a public interface."
exec "$launcher" -i 127.0.0.1 -p "$PORT" -d "$data_dir"
