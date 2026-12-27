#!/usr/bin/env bash
# Move the listed branches to refs/archive/ (hidden from the branch list, still recoverable).
# Run inside a full clone:  bash scripts/archive-branches.sh [list.tsv]
# Each move is atomic: if the archive copy cannot be saved, the branch is not deleted.
# A branch that changed after it was listed is left alone.
set -u
list="${1:-docs/branch-archive/2026-12-27-archive.tsv}"
prefix="refs/archive/2026-12-27"
moved=0
skipped=0
batch=()

push_batch() {
  local leases=() specs=() row name commit
  for row in "$@"; do
    name="${row%%$'\t'*}"
    commit="${row##*$'\t'}"
    leases+=("--force-with-lease=refs/heads/$name:$commit")
    specs+=("$commit:$prefix/$name" ":refs/heads/$name")
  done
  git push --quiet --atomic "${leases[@]}" origin "${specs[@]}" 2>/dev/null
}

flush() {
  [ "${#batch[@]}" -eq 0 ] && return
  if push_batch "${batch[@]}"; then
    moved=$((moved + ${#batch[@]}))
  else
    # One bad branch fails the whole batch, so retry one at a time.
    for row in "${batch[@]}"; do
      if push_batch "$row"; then
        moved=$((moved + 1))
      else
        skipped=$((skipped + 1))
        echo "skipped: ${row%%$'\t'*}"
      fi
    done
  fi
  batch=()
  echo "moved $moved, skipped $skipped"
}

git fetch --quiet origin || exit 1
while IFS=$'\t' read -r name commit; do
  commit="${commit%$'\r'}"
  [ "$name" = branch ] && continue
  batch+=("$name"$'\t'"$commit")
  [ "${#batch[@]}" -ge 50 ] && flush
done < "$list"
flush
