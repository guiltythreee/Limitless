#!/usr/bin/env bash
set -euo pipefail

# Keep this revision aligned with the one inspected in the Reuse Before Build receipt.
AUDIT_REF="v0.1.2"
AUDIT_SHA="46024e005996495c65ef609368e11ab39c4222e3"
ALLOW="propext,Classical.choice,Quot.sound"
WORKDIR="$(mktemp -d)"
FIXTURE="LimitlessProbability/AxiomAuditRegression.lean"
FIXTURE_OLEAN=".lake/build/lib/LimitlessProbability/AxiomAuditRegression.olean"
AUDIT_LOG="$WORKDIR/negative-audit.log"

cleanup() {
  rm -f "$FIXTURE" "$FIXTURE_OLEAN" "${FIXTURE_OLEAN%.olean}.ilean"
  rm -rf "$WORKDIR"
}
trap cleanup EXIT

git clone --quiet --depth 1 --branch "$AUDIT_REF" \
  https://github.com/leanprover-community/axiom-audit.git "$WORKDIR/axiom-audit"
ACTUAL_SHA="$(git -C "$WORKDIR/axiom-audit" rev-parse HEAD)"
if [[ "$ACTUAL_SHA" != "$AUDIT_SHA" ]]; then
  echo "axiom-audit tag resolved to $ACTUAL_SHA; expected $AUDIT_SHA" >&2
  exit 1
fi

cp lean-toolchain "$WORKDIR/axiom-audit/lean-toolchain"
(
  cd "$WORKDIR/axiom-audit"
  lake build
)

AUDIT_BIN="$WORKDIR/axiom-audit/.lake/build/bin/axiom-audit"

echo "Checking the real project against the approved axiom allowlist."
lake env "$AUDIT_BIN" --root LimitlessProbability --allow "$ALLOW"

echo "Checking that an unfinished proof is rejected."
mkdir -p "$(dirname "$FIXTURE_OLEAN")"
cat > "$FIXTURE" <<'LEAN'
import Mathlib

namespace LimitlessProbability.AxiomAuditRegression

theorem intentionally_unfinished : True := by
  sorry

end LimitlessProbability.AxiomAuditRegression
LEAN

lake env lean -o "$FIXTURE_OLEAN" "$FIXTURE"

if lake env "$AUDIT_BIN" --root LimitlessProbability \
    --modules LimitlessProbability.AxiomAuditRegression --allow "$ALLOW" \
    >"$AUDIT_LOG" 2>&1; then
  echo "Axiom audit unexpectedly accepted the unfinished-proof fixture." >&2
  cat "$AUDIT_LOG" >&2
  exit 1
fi

if ! grep -q "sorryAx" "$AUDIT_LOG"; then
  echo "Axiom audit failed for an unexpected reason; expected a sorryAx violation." >&2
  cat "$AUDIT_LOG" >&2
  exit 1
fi

echo "Axiom-audit regression passed: sorryAx is rejected."
