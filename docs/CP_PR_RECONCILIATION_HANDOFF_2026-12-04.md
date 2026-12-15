# Competitive Programming PR Reconciliation — completed 2026-12-12; updated 2026-12-14

## Historical integration branch (preserved)

- Integration branch: `integration/cp-reconciliation-main-20261204`.
- Original integration base: `main` at `de2019fe17599669a4315e94bcf6b26bc79d59a0`.
- Integrated code PR: [#298 — preserve per-account Codeforces learning history](https://github.com/guiltythreee/Limitless/pull/298), merged on 2026-12-12. Its consolidated code owns the account-history, durable revisions, incremental sync, backup/restore, reset and reward archive behavior described below.
- The earlier source branches and PRs were not merged wholesale. They remain preserved as historical recovery/source branches.
- PR [#411 — persist per-account Codeforces history across devices](https://github.com/guiltythreee/Limitless/pull/411) merged on 2026-12-14 as main commit `5240e78493c2896626fe6a86ffae1dcf8c207405`. It added the existing `limitless.competition.codeforces-learning-accounts.v1` archive to the explicit Supabase cloud-sync registry, documented it, and added an upload/second-device hydration regression.
- Issue #297 is closed as completed. Issue [#290](https://github.com/guiltythreee/Limitless/issues/290) remains open for authenticated production acceptance; no user account or Supabase data was accessed or changed in this work.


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

## Post-merge verification and current follow-ups

1. **Integration status:** PR #298 is merged. Its original acceptance scope is now the canonical current-main implementation; do not revive the stacked PR chain.
2. **Cloud-sync portability:** PR #411 closes the missing archive-key registration gap. The exact-head Build Probability cloud-sync regression passed, including a second-device hydration assertion for archived handles, and Agent PR evidence passed. Cloudflare run [#49342719067, attempt 2](https://github.com/guiltythreee/Limitless/actions/runs/49342719067) deployed successfully.
3. **Unverified real-account acceptance:** the tests use the existing Supabase/localStorage mock harness. No authenticated production account A → sign out → guest → account B flow or real second-device sign-in was performed. Issue #290 stays open until that test is completed in the actual signed-in product context.
4. **Backup and data safety:** existing export/restore/reset tests prove the app-level schemas and rollback cases; this work has not read, altered, migrated or reset user-owned CP records.
5. **Historical source branches:** the old CP account-history, reset, backup, reward and revision branches overlap PR #298 and are not wholesale merge candidates. Issue [#414](https://github.com/guiltythreee/Limitless/issues/414) tracks the broader 700-branch census and the remaining separate UI salvage candidates.


## Data-safety constraints

- Never clear or replace active sync data if account history or an attempt/reward archive fails validation.
- A handle switch must not leak attempts, revision state, seen IDs, contest IDs or cursors between accounts.
- A backup must include every Competition-owned Codeforces and reward store or fail explicitly.
- A reset must touch only Competition-owned keys and roll back on failure.
- Preserve all original PR branches until the consolidated replacement is merged and verified.


## Current mainline data contract follow-up — 2026-12-14

The canonical account-history implementation writes two distinct localStorage records: the active selected-handle record `limitless.competition.codeforces-learning.v1` and the inactive per-handle archive `limitless.competition.codeforces-learning-accounts.v1`. PR #359 had registered the first key but omitted the second. PR #411 adds the archive key to `supabase/cloud-sync.js` and `docs/CLOUD_SYNC_STORAGE_REGISTRY.md`, and extends `supabase/cloud-sync.test.mjs` to prove that archived records upload and hydrate in a second session for the same account. The adapter treats the archive payload as an opaque string; the account-history schema remains owned by `competition/codeforces-sync.mjs`.


## CP/ICPC production route verification — 2026-12-15

- PR [#460](https://github.com/guiltythreee/Limitless/pull/460) added production assertions for the live `/codeforces-red/` route, ICPC stage/lesson markup, the shared controller asset and all six searchable lessons. PR [#463](https://github.com/guiltythreee/Limitless/pull/463) corrected the page-document lookup to distinguish the HTML page from lesson records that intentionally share the same destination URL.
- Cloudflare run [#49473570679](https://github.com/guiltythreee/Limitless/actions/runs/49473570679) verified 295 search documents, all six CP/ICPC lessons, the production route, ICPC checklist/controller and its use of the existing `limitless.competition.regional-qualification.v1` record with nested `icpcTeam`.
- Follow-up production deployment [#49474619133](https://github.com/guiltythreee/Limitless/actions/runs/49474619133) passed after the Metallurgy Career Pathways export refresh; it also passed the five-export freshness gate, Bookkeys iframe and production search-index checks.
- Issue [#424](https://github.com/guiltythreee/Limitless/issues/424) is closed as completed. No second ICPC key, data migration, account reset or user-record mutation was introduced.
- Issue [#290](https://github.com/guiltythreee/Limitless/issues/290) remains open for authenticated account A → sign out → guest → account B transitions and real second-device sign-in. The current tests use mocks and must not be represented as real-user acceptance.
