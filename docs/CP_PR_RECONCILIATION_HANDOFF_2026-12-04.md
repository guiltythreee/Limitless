# Competitive Programming PR Reconciliation — 2026-12-04

## Working branch

- Branch: `integration/cp-reconciliation-main-20261204`
- Base: current `main` at `de2019fe17599669a4315e94bcf6b26bc79d59a0`
- Original PR branches are preserved. No existing PR was retargeted, closed, rebased, or merged.

## Why integration is not a mechanical merge

The CP PR series was built against `main` at `e6c998373398b13cfff8ddfe38a68607021582a7`. Current `main` is 136 commits ahead of that base. The intervening mainline changes overlap the CP work in:

- `competition/codeforces-sync.mjs`
- `competition/codeforces-sync.test.mjs`
- `competition/competition.js`
- `competition/competition-rewards.mjs`
- `competition/competition-rewards.test.mjs`
- `competition/learning-intelligence.mjs`
- `competition/learning-intelligence.test.mjs`
- `competition/today-plan-ui.test.mjs`
- `shared/rewards.mjs`
- `shared/rewards.d.mts`
- `codeforces-red/codeforces-red.js`

The current mainline has materially evolved these files (including the sync adapter, reward adapter, learning-intelligence integration, and CP UI). Therefore the old PR diffs cannot safely be applied as complete files or merged as a stack without reviewing the current implementation.

## Actual dependency relationships

### Main stacked history / durability chain

`#254 -> #257 -> #258 -> #259 -> #260 -> #261 -> #262`

- #254: preserve Codeforces learning history beyond the 5,000-attempt active window; adds per-account history/archive behavior.
- #257: adds durable per-problem revision scheduling and extends the account-history integration.
- #258: fail-closed Competition backup export, including account histories.
- #259: user-visible error handling for failed backup export.
- #260: reject corrupted reward-ledger records.
- #261: validate account snapshots and atomic account switching.
- #262: reject invalid sync plans before fetching submissions.

Important: #262 is based on #261 commit `0cf1c68b8b2f18d9d6a9ab63e5ea11d3dba456ec`, while the current #261 head is `ec97ea690ba2d40a89c355fb316f85ccdaa95cda`. It is one commit behind that head and must be reconciled before integration.

### Parallel / overlapping work

- #256 is a parallel reset branch from #254; it is not part of the #257 -> #262 linear stack.
- #249 overlaps #256 in reset behavior. Consolidate the reset semantics once, with explicit preservation of unrelated module stores.
- #251 and #253 both change LSR-1 reward-ledger compaction. Do not combine them blindly; inspect their exact payload schema and migration/restore semantics against current `shared/rewards.mjs`.
- #250 adds incremental submission fetching and overlaps #262's sync-plan validation/pagination boundary.
- #252 adds unresolved revision-state preservation and overlaps the durable scheduler in #257. Treat #257 as the candidate integrated scheduler, then compare behavior and tests from #252 rather than applying both wholesale.

## Verified CI evidence

- #257 head `b9776a8e6cca06209b2a1a3916e140ddba171868`: observed successful P6 contract, Bookkeys regression, Probability build, and Metallurgy regression workflow runs.
- #262 head `5710e041ab4f89d37c5d2f3aa39996435d8e5b90`: observed successful P6 contract, Bookkeys regression, Probability build, and Metallurgy regression workflow runs. These are historical runs on the old branch, not validation against current main.
- #261 head `ec97ea690ba2d40a89c355fb316f85ccdaa95cda`: P6 workflow failed in both project matrix jobs. The actual assertion mismatch at `competition/codeforces-sync.test.mjs:215` was expected `invalid-attempts-archive`, actual `invalid-active-learning-record`. The P6 adapter and UI assertions before that point passed; production builds also passed. This failure must be fixed in the reconciled code, not papered over by changing the expectation without validating the corrupted-archive path.
- Current main SHA `de2019fe17599669a4315e94bcf6b26bc79d59a0`: no pull_request workflow runs were returned for this commit by the queried endpoint; do not infer a pass from that absence.

## Safe integration sequence

1. Compare each desired behavior with the current main implementation, file by file. Keep current mainline behavior unless a specific missing CP capability is demonstrated.
2. Port the per-account history/archive contract from #254 into the current sync schema. Preserve existing active sync fields and current reward behavior; ensure corrupt archives fail closed without replacing the original stored value.
3. Port the durable per-problem revision scheduler from #257, including manual revision writes, UI refresh events, account isolation, and backup/restore validation.
4. Port backup fail-closed and error feedback (#258/#259), including every account-history store and malformed/empty JSON cases.
5. Port reward-record validation (#260) only after reconciling current reward adapter and shared ledger contracts.
6. Reconcile atomic account switching (#261) and sync-plan validation (#262), fixing the observed assertion failure and explicitly testing rollback, wrong-handle reads, invalid pagination, and no-fetch-on-invalid-plan.
7. Consolidate reset behavior (#249/#256) and incremental sync (#250) only after the account-history and sync-plan contracts are stable.
8. Compare #251/#253 compaction against the current LSR-1 archive schema. Require round-trip tests, duplicate/idempotency tests, repeat-cap retention, global-summary compatibility, and backup/restore compatibility.
9. Run all CP tests plus the P6 contract workflow, relevant full builds, and Cloudflare deployment-path checks on this branch. Only then open a reviewable integration PR against main.

## Data-safety constraints

- Never clear, overwrite, or migrate a user's active sync record if an archive or account-history payload fails validation.
- A handle switch must not expose one account's attempts, revision state, seen IDs, or sync cursor to another account.
- A backup must include the active account, inactive account histories, revision state, and reward history, or fail explicitly.
- A reset must disclose and clear only Competition-owned stores, and must roll back on failure.
- Preserve every existing PR branch as a recovery point until the consolidated PR has passed CI and review.

## Current checkpoint

The fresh branch exists and is based on current main. This handoff records the verified dependency map and CI failure. No CP implementation has yet been cherry-picked or merged into the branch because the shared files require a deliberate port against the current mainline implementation; blindly importing the old branch would risk regressions.
