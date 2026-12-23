# Codeforces submission-history handoff

## Completed

The problem catalogue can show up to five official submissions for a problem from the latest 1,000 synced submissions. The existing linked-handle snapshot stores the bounded detail. Older snapshots remain readable. If detailed storage fails, the status summary is still saved when possible. Pending verdicts remain distinct from accepted and failed verdicts.

## Validation

Run `node --test codeforces-red/codeforces-submission-state.test.mjs` and `node --check codeforces-red/codeforces-problems.js`. The tests cover ordering, duplicate IDs, pending verdicts and the detail cap. Browser verification and live account synchronization remain pending.

## Existing work and scope

The references numbered 1191, 1192 and 1193 are open issues in this repository. PR #1238 separately proposes durable drafts, version history and conflict recovery. PR #1239 separately proposes editor accessibility improvements. Neither is included here.

This change does not add a compiler, remote stress runner, provider integration or counterexample execution. The existing testing and provider restrictions remain unchanged. Full stress execution remains outstanding and requires an appropriately supported execution provider and independent specialist work.

Base: `d0ec17ad15afb74327b088175d12b98e89cc6e39`. Branch: `feat/codeforces-submission-history`. No production deployment was performed.
