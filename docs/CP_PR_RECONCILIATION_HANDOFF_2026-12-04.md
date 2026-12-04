# Competitive Programming PR Reconciliation — 2026-12-04

## Working branch

- Branch: `integration/cp-reconciliation-main-20261204`
- Base: current `main` at `de2019fe17599669a4315e94bcf6b26bc79d59a0`
- Draft PR: #298 — `[Draft] CP: preserve per-account Codeforces learning history`
- Current branch head at this handoff update: `4907ea0c2bbe01c600408248e9ffb00f17eafd6d`
- Original CP PR branches remain untouched; nothing has been merged into `main`.

## Implemented on the integration branch

### Per-account Codeforces history

- Preserves attempts beyond the 5,000-record expanded window in a dictionary-backed archive.
- Restores a handle's own attempts, seen submission IDs, seen contest IDs, cursor and revision state when switching back.
- Validates active and inactive account records before changing either store.
- Corrupt attempt archives and malformed account histories fail closed; sync and manual revision writes do not overwrite the damaged source.
- Codeforces Red reads the selected handle's saved cursor; homepage and Competition learning insights consume decoded archived attempts.

### Durable revision scheduling

- Adds compact per-problem revision snapshots independent of the raw-attempt window.
- Preserves failed attempts and successful revision intervals across syncs and handle switches.
- Manual revision feedback uses the archive-aware persistence helper.
- Revision candidates remain available after raw attempts are compacted.

### Incremental sync and API pagination

- Existing handles use a 24-hour overlap fetch plan; new handles establish a full baseline.
- Pagination validates submission record shape, descending ID/time order and page boundaries.
- Full and incremental scans recheck the newest submission ID before committing the returned page set.
- Invalid or moving pagination fails rather than saving a partial baseline/update.
- Account linking surfaces sync errors while keeping public rating data usable.

### Backup, restore, reset and rewards

- Competition backups include active and inactive Codeforces histories and revision snapshots.
- Backup export fails closed on unreadable, malformed or structurally invalid stores.
- Restore validates archived attempts, account histories and reward archives before any writes; existing rollback behavior is retained.
- Reset atomically clears Competition progress, all Codeforces account histories and Competition-only rewards, without touching other modules.
- LSR-1 reward records use a dictionary-backed `rewardLedgerArchive`; the Competition adapter opts into compaction to the newest 20 expanded records while the generic adapter preserves other modules' existing storage format.
- The shared ledger adapter rejects malformed/duplicate recent records and invalid archives instead of overwriting them.
- Global reward summaries and backup/restore include archived reward records.

## PR dependency decisions

| PR | Treatment |
|---|---|
| #254 | Ported account-history foundation, adapted to current mainline contest tracking |
| #257 | Ported durable revision scheduler, backup/reset contracts and incremental sync plan |
| #258 | Ported fail-closed backup export |
| #259 | Ported explicit export failure feedback |
| #260 | Ported malformed/duplicate recent reward-record rejection into the shared ledger adapter |
| #261 | Account record validation ported; the old archive-error assertion ordering is corrected |
| #262 | Pagination validation and newest-ID verification ported |
| #249 / #256 | Reset overlap consolidated into one atomic reset implementation |
| #250 | Incremental fetch behavior consolidated into the account-aware fetch plan |
| #251 / #253 | Selected #253's lossless dictionary archive; did not combine the incompatible #251 aggregate archive schema |
| #252 | Durable revision snapshot behavior superseded by the #257 scheduler implementation |

## Validation

A dedicated integration test is wired into the P6 workflow. It covers:

- More than 5,000 attempts and archive round-trip.
- Account switching and restoration, including revision state and independent cursors.
- Corrupt archive/account-history rejection without overwriting stored values.
- Manual revision persistence and durable scheduling.
- Backup/restore of archived rewards and account histories.
- Atomic reset and rollback behavior.

The Codeforces API test suite was upgraded with the #262 pagination cases. On head `802e006`, the P6 Learning Player Contract Types workflow and Bookkeys Regression Tests workflow passed. Probability build, Metallurgy regression and Bookkeys TypeScript migration were still running at the time of this update. The Cloudflare production deploy was not run: this branch does not change Worker configuration, and the production deploy workflow is main-branch gated. Earlier CI iterations exposed and fixed:
- Test storage mocks that incorrectly returned the active record for every storage key.
- A compact reward archive count expectation in the new test.
- Missing incremental-pagination state initialization.
- Reward backup assertions that compared normalized records too strictly.

## Remaining before merge

1. Confirm the latest P6, Probability, Metallurgy and Bookkeys workflows pass on the current PR head.
2. Fix any remaining failures; do not waive unrelated regression checks.
3. Review the complete diff against current `main`, especially reward-ledger compatibility and account-switch rollback.
4. Run the Cloudflare production-path checks. Do not deploy or merge from this branch before the full validation is green.
5. Only then request review and merge the consolidated PR.

## Data-safety constraints

- Never clear or replace active sync data if account history or an attempt/reward archive fails validation.
- A handle switch must not leak attempts, revision state, seen IDs, contest IDs or cursors between accounts.
- A backup must include every Competition-owned Codeforces and reward store or fail explicitly.
- A reset must touch only Competition-owned keys and roll back on failure.
- Preserve all original PR branches until the consolidated replacement is merged and verified.
