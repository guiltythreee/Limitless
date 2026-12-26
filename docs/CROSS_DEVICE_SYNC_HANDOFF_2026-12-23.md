# Cross-device synchronisation — implementation handoff

**Updated:** 23 December 2026  
**Repository:** `guiltythreee/Limitless`  
**Latest main:** `26e6fabe485d585606d055b0a0b8ac6041ae6d01`  
**Working branch:** `feature/cross-device-cas-mainline-20261223`  
**Review PR:** [#1281](https://github.com/guiltythreee/Limitless/pull/1281)  
**Current PR head:** `2816d11ef4f10961f14e4afa968b2bcb5509e89a`, 174 commits ahead and 0 behind `main`; 14 files in the PR diff. PR #1281 remains open and draft; GitHub reports it mergeable. Current exact-head CI and remaining scope are recorded in the latest checkpoint at the end of this handoff.

## User outcome

A signed-in learner can use the same approved progress records on more than one device. Local writes remain immediate and usable offline. When two devices change the same record from different revisions, Limitless preserves both versions and asks the learner which one to keep instead of silently overwriting either.

## Recovered work and reconciliation

- Source: PR [#920](https://github.com/guiltythreee/Limitless/pull/920), which carries earlier CAS implementation from PR #864. PR #920 and backup branches remain untouched as historical source material.
- The transplant carries the CAS-related runtime, tests, schema, workflow and runbook paths only; generated static exports were not blindly transplanted.
- Latest mainline documentation changes were reconciled into the sync branch. They affect Bookkeys/Lectern handoff, chapter-splitting integration and project tracker documentation only.
- The PR diff remains a focused 14-file sync change.

## Existing architecture retained

- `supabase/cloud-sync.js` remains the adapter for the existing first-party localStorage allowlist.
- `docs/CLOUD_SYNC_STORAGE_REGISTRY.md` remains the authoritative key registry.
- `public.user_progress` remains the per-user cloud mirror.
- Existing local-first module storage formats, account/session handling, per-account outbox, tombstones, guest import and sync-status events remain the owners.
- Bookkeys and Lectern records remain device-local. The adapter must not access their IndexedDB stores or sync their localStorage namespaces.
- No new database, sync framework, dependency, generic JSON merge engine, or hosted service is introduced.
- The database RPC independently enforces the same 37 exact keys plus the documented dynamic Codeforces-note prefix. Authenticated SELECT RLS is narrowed to the same registry on both fresh installs and upgrades. Existing unregistered rows remain stored unchanged but are hidden from cloud clients.

## Reuse decision

**Decision: Borrow.** Recover and extend the existing Limitless Supabase adapter and its already-developed CAS work. Browser writes use `compare_and_set_user_progress`; there is no unconditional upsert fallback. Server revisions, not device clocks, decide whether a write is current.

Supabase's [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [database function](https://supabase.com/docs/guides/database/functions) and [pgTAP](https://supabase.com/docs/guides/database/extensions/pgtap) guidance inform the grant-plus-policy model and database allow/deny tests. External sync libraries were not inspected at pinned revisions with manifests, implementation, tests and license text; they remain **unverified and not adopted**, not rejected on a technical or licensing finding.

## Implementation included

- Additive `revision bigint not null default 1` column and positive-revision constraint.
- Authenticated SECURITY DEFINER CAS RPC with fixed empty search path, user identity check, input validation and atomic revision comparison.
- Browser table grants reduced to SELECT; authenticated writes use the RPC. Anonymous/PUBLIC function execution and direct browser DML are revoked.
- Durable outbox rows record `base_revision`; missing/invalid legacy baselines fail closed.
- Stale writes and stale deletion tombstones become durable conflicts.
- Conflict UI offers “Keep this device's version” and “Use cloud version” without displaying stored payload contents.
- Tests cover offline/online races, simultaneous first inserts, in-flight same-key writes, stale tombstones, account switches, legacy outboxes, missing RPC, quota failures and explicit resolution.
- Dedicated GitHub Actions workflow runs the Node regression suite and both ordered migrations against disposable PostgreSQL with pgTAP.
- The first migration enables RLS and removes every existing `user_progress` policy. The intermediate state intentionally has no SELECT policy and therefore fails closed; CI verifies this before the second migration installs the sole allowlisted SELECT policy and tightens the RPC.
- Fresh-install `schema.sql` installs the same allowlisted read policy and CAS boundary.

## Validation state

Exact-head checks on `2ab200cc`:

- Supabase Cloud Sync CAS [run 51327310660](https://github.com/guiltythreee/Limitless/actions/runs/51327310660), **passed**: Node regression suite, revision migration, explicit intermediate fail-closed check, allowlist migration, and all **34 pgTAP assertions** on disposable PostgreSQL 17.12.
- P6 Learning Player Contract Types [run 51327310538](https://github.com/guiltythreee/Limitless/actions/runs/51327310538), **passed**.
- Logical Reasoning build [run 51327310698](https://github.com/guiltythreee/Limitless/actions/runs/51327310698): running at last inspection.
- Probability build [run 51327310541](https://github.com/guiltythreee/Limitless/actions/runs/51327310541): running at last inspection; Node.js 26 compatibility passed.
- Open-source tooling [run 51327311261](https://github.com/guiltythreee/Limitless/actions/runs/51327311261): running at last inspection. Workflow security, Python verifiers, JupyterLite, upstream release drift and OSV differential scan had passed; browser-quality and EPUB validation remained in progress. Scheduled/manual-heavy jobs were skipped by workflow conditions.
- The 34 pgTAP assertions cover the RPC security boundary, grants, account isolation, allowlist enforcement, legacy Bookkeys/Lectern read isolation and row preservation, CAS apply/conflict, tombstones, dynamic Codeforces-note keys, direct-DML denial, removal of unknown permissive policies, and re-enabling RLS when the fixture starts with RLS disabled.
- Node two-device race tests use independent simulated browser/storage contexts and a shared fake remote-row store. This is deterministic simulation, **not** real two-browser or end-to-end Supabase acceptance.
- A preceding run failed because a test regex was over-escaped; the assertion was corrected in `2ab200cc`, and the fresh exact-head CAS run above passed.

## Mandatory release gates

1. Finish the outstanding exact-head build and tooling workflows.
2. Independent review of client conflict resolution, SQL permissions, migration/fresh-install parity, grants, RLS and account isolation.
3. Disposable two-browser/two-account acceptance using [the release runbook](docs/SUPABASE_CAS_RELEASE_RUNBOOK_2026-12-19.md): offline edit, concurrent edit, both conflict choices, stale tombstone, account isolation, keyboard and narrow viewport.
4. Confirm the intended Supabase project, current data/backups and active-client compatibility before applying either migration. Older already-open clients that still write directly to `user_progress` may need to reload after privilege revocation.
5. Apply the two additive migrations in order only with explicit release authorization; run the read-only SQL checks in the runbook.
6. Verify a synthetic write against the deployed reviewed commit.

No migration has been applied to a live Supabase project. No production sync activation, production write, deployment or merge has occurred. Do not merge, deploy or claim production-ready cross-device sync until the applicable gates pass. Preserve existing database rows and local outboxes; never use real learner data as a test fixture.

## Next action

Complete the exact-head build/tooling workflows, obtain independent security review, then run the documented disposable two-browser offline/online conflict scenario and account-isolation checks. Keep production cutover separate and gated.

## Security follow-up — 23 December 2026

A final migration-boundary review found that the first migration revoked browser table DML and removed all read policies, but temporarily granted authenticated users EXECUTE on the broad CAS function before the second migration installed the exact-key allowlist. Although that interval exposed no cross-account reads, it allowed authenticated callers to create hidden, unregistered rows during the migration gap.

The branch now closes that gap:

- Commit `1b20a730` revokes EXECUTE from `authenticated` in the first migration as well as from `PUBLIC` and `anon`.
- The second migration replaces the function with the exact allowlist-enforcing body, then grants EXECUTE to `authenticated`.
- Commit `ce25f0e8` extends the disposable PostgreSQL workflow's intermediate-state check to assert all three conditions before migration two: RLS enabled, zero policies, and no authenticated EXECUTE privilege on the CAS RPC.
- The existing final-state pgTAP assertion still verifies that authenticated users regain EXECUTE after migration two.

This is an additional hardening change after the previously recorded passing CAS run. The prior 34/34 result does **not** validate these latest commits; a fresh exact-head CAS run is required. The open-source tooling workflow also needs a complete non-cancelled run on the latest head. Independent reviewer sign-off and disposable real-browser/two-account acceptance remain outstanding.

## Hardened exact-head CI — 23 December 2026

Latest tested implementation and documentation head: `cdd7145c785f4ddc39f311d63f5daaa144245708`.

- [Supabase Cloud Sync CAS run 51328533986](https://github.com/guiltythreee/Limitless/actions/runs/51328533986): **passed**. Node regression suite passed; disposable Supabase PostgreSQL 17.12 started; both ordered migrations applied; intermediate state verified RLS enabled, zero policies and no authenticated EXECUTE privilege; final state passed all **34/34 pgTAP assertions**.
- [Open-source tooling run 51328534525](https://github.com/guiltythreee/Limitless/actions/runs/51328534525): **passed on attempt 2**, including browser-quality, workflow-security, JupyterLite, EPUB, Python verifiers, OSV differential scan, upstream release drift and integration-health-report.
- [Build Probability run 51328533735](https://github.com/guiltythreee/Limitless/actions/runs/51328533735): passed, including Node.js 26 compatibility.
- [Build Logical Reasoning run 51328533844](https://github.com/guiltythreee/Limitless/actions/runs/51328533844): passed.
- [P6 Learning Player Contract Types run 51328533751](https://github.com/guiltythreee/Limitless/actions/runs/51328533751): passed, including generated catalogue and shared-contract checks.
- The exact-head check suite has no failed checks. Conditional manual-heavy and publishing jobs were skipped as expected; skipped jobs are not represented as completed validations.

The pgTAP output explicitly reports `1..34` and all 34 assertions as `ok`, including direct-DML denial, account isolation, exact-key policy, hidden Bookkeys/Lectern legacy rows, CAS conflict/tombstone behavior, ordered migration privilege gap, and preservation of pre-existing rows.

These CI results validate the code and migration behavior in disposable CI infrastructure only. They do not substitute for an independent human security review or the documented two-browser/two-account disposable Supabase acceptance. Production migrations, activation, deployment and merge remain blocked pending those gates and explicit release authorization.


## Current checkpoint — 23 December 2026, PR head 1f22807a

**Branch/main reconciliation**
- PR head: `1f22807abd36eddcdd2f07ce419e1fe609d3eb68`.
- Main: `26e6fabe485d585606d055b0a0b8ac6041ae6d01`.
- Comparison: **173 commits ahead, 0 behind**; the PR remains a 14-file change.
- PR #1281 is open, draft and mergeable. No merge, deployment, production migration, production write or sync activation has occurred.

**Exact-head checks**
- [Supabase Cloud Sync CAS run 51332180938](https://github.com/guiltythreee/Limitless/actions/runs/51332180938): **passed**. The dedicated CAS test job completed successfully.
- [P6 Learning Player Contract Types run 51332180883](https://github.com/guiltythreee/Limitless/actions/runs/51332180883): **passed**.
- [Build Logical Reasoning run 51332180823](https://github.com/guiltythreee/Limitless/actions/runs/51332180823): **passed**.
- [Build Probability run 51332180918](https://github.com/guiltythreee/Limitless/actions/runs/51332180918): **passed**.
- [Open-source tooling validation run 51332181741](https://github.com/guiltythreee/Limitless/actions/runs/51332181741): **failed** in the browser-quality job's Codeforces practice-workspace/offline-library audit. Other completed jobs in that workflow passed, including workflow security, Python verifiers, JupyterLite, EPUB quality, OSV differential scan, upstream release drift and integration-health report. This is outside the cross-device-sync implementation scope and is intentionally not being changed in this workstream.
- Engineering Backlog automation succeeded. Conditional/manual-heavy jobs were skipped and are not counted as passed validations.

**Review and acceptance gates**
- No submitted PR reviews or inline review threads are present.
- Independent human review of SQL permissions, RLS, grants, migration/fresh-install parity, account isolation and client conflict handling remains outstanding.
- Disposable real two-browser/two-account acceptance remains outstanding. Existing Node tests use simulated independent browser/storage contexts and do not replace that acceptance.
- Confirm backups and active-client compatibility before any migration. Keep the PR draft until the independent review and disposable acceptance pass.

**Scope for the current workstream**
- Continue only cross-device sync implementation, tests, security review preparation and sync documentation.
- Do not modify compiler functionality or competitive-programming/Codeforces section functionality as part of this workstream.
- No production migration, deployment, merge or sync activation without explicit release authorization.


## Current checkpoint — 23 December 2026, PR head 2816d11e

**Branch/main reconciliation**
- PR head: `2816d11ef4f10961f14e4afa968b2bcb5509e89a`.
- Main: `26e6fabe485d585606d055b0a0b8ac6041ae6d01`.
- Comparison: **174 commits ahead, 0 behind**; 14 files in the PR diff.
- The latest commit is documentation-only. Sync runtime, migrations, schema and regression tests are unchanged from the previously validated implementation.
- PR #1281 remains open, draft and mergeable. No merge, deployment, production migration, production write or sync activation has occurred.

**Current-head validation**
- [Supabase Cloud Sync CAS run 51334959557](https://github.com/guiltythreee/Limitless/actions/runs/51334959557): **passed** on this PR head.
- [P6 Learning Player Contract Types run 51334959566](https://github.com/guiltythreee/Limitless/actions/runs/51334959566): **passed**.
- [Build Probability run 51334959533](https://github.com/guiltythreee/Limitless/actions/runs/51334959533): **passed**.
- [Build Logical Reasoning run 51334959630](https://github.com/guiltythreee/Limitless/actions/runs/51334959630): **passed**.
- The open-source tooling validation was still in progress when this checkpoint was recorded; no outcome is claimed here.
- Conditional/manual-heavy jobs are not counted as completed validations.

**Outstanding release gates**
- No submitted PR reviews or inline review threads are present.
- Independent human review of SQL permissions, RLS, grants, migration/fresh-install parity, account isolation and client conflict handling remains outstanding.
- Disposable real two-browser/two-account acceptance remains outstanding. Existing Node tests use simulated independent browser/storage contexts and do not replace that acceptance.
- Confirm backups and active-client compatibility before any migration. Keep the PR draft until independent review and disposable acceptance pass.

**Scope**
- Continue only cross-device sync implementation, tests, security-review preparation and sync documentation.
- Compiler and competitive-programming section development are outside this workstream and remain untouched.
- No production migration, deployment, merge or sync activation without explicit release authorization.


## Current checkpoint — 23 December 2026, PR head 9b11fd77

**Branch/main reconciliation**
- PR head: `9b11fd776150aad8782715a714efcb62352237af`.
- Main: `26e6fabe485d585606d055b0a0b8ac6041ae6d01`.
- Comparison: **186 commits ahead, 0 behind**; the PR remains a 14-file change.
- PR #1281 remains open and draft. No merge, production deployment, live migration, production write or sync activation has occurred.

**Latest shared sync-boundary hardening**
- The dynamic `limitless.competition.codeforces-note.v1.` namespace now requires a non-empty suffix in the browser adapter, CAS RPC allowlist and authenticated SELECT policy; fresh-install schema and upgrade migration are aligned.
- The browser adapter regression and pgTAP assertion cover the empty-suffix rejection. The pgTAP plan is now 35 assertions.
- The first corrected exact-head CAS attempt, run [51336190766](https://github.com/guiltythreee/Limitless/actions/runs/51336190766), passed the Node suite, disposable PostgreSQL startup, fixture, ordered migrations and intermediate fail-closed check, but its new pgTAP assertion had a malformed dollar-quote delimiter. No pgTAP assertions ran on that attempt.
- Corrected the SQL delimiter in commit [9b11fd7](https://github.com/guiltythreee/Limitless/commit/9b11fd776150aad8782715a714efcb62352237af).

**Exact-head validation**
- Supabase Cloud Sync CAS [run 51336862366](https://github.com/guiltythreee/Limitless/actions/runs/51336862366): **passed** on `9b11fd7`. Node regression suite passed; disposable PostgreSQL 17.12 fixture bootstrapped; both migrations applied; intermediate fail-closed permissions checked; all **35/35 pgTAP assertions passed**; disposable database stopped successfully.
- Open-source tooling [run 51336863053](https://github.com/guiltythreee/Limitless/actions/runs/51336863053): queued at checkpoint time.
- P6 contracts [run 51336862716](https://github.com/guiltythreee/Limitless/actions/runs/51336862716): queued at checkpoint time.
- Probability build [run 51336862396](https://github.com/guiltythreee/Limitless/actions/runs/51336862396) and Logical Reasoning build [run 51336862360](https://github.com/guiltythreee/Limitless/actions/runs/51336862360): in progress at checkpoint time.
- Conditional/manual-heavy jobs are not counted as passed validations.

**Remaining acceptance gates**
- Existing Node tests simulate independent storage/browser contexts against a fake remote-row store. They are not real browser acceptance against Supabase Auth/PostgREST/RPC.
- The release runbook's disposable two-profile flow remains outstanding: offline edit vs remote edit, both conflict choices, stale tombstone, account isolation, keyboard and narrow-viewport checks.
- Independent security review of client conflict handling, SQL permissions/RLS/grants, migration/fresh-install parity, backup/restore compatibility and active-client compatibility remains outstanding.
- Do not apply migrations to a live Supabase project or deploy/activate the client. PR stays draft until the review and disposable browser gates pass and release authorization is explicit.

**Scope**
- Continue only cross-device sync implementation, tests, security-review preparation and sync documentation.
- Compiler and competitive-programming section development remain outside this workstream and untouched. The dynamic namespace rule is a shared sync security boundary only.
- Production remains untouched.


## Revalidated checkpoint — 23 December 2026, PR #1281 head e7a4306

- Branch `feature/cross-device-cas-mainline-20261223`: `e7a43061e790531d17df0d9c72d71bfad1ac551f`.
- Main: `26e6fabe485d585606d055b0a0b8ac6041ae6d01`; comparison remains **188 ahead, 0 behind**; PR #1281 remains open/draft/unmerged with 15 changed files.
- Exact-head workflows all passed: CAS `51337614874` (Node regression, disposable PostgreSQL 17.12, ordered migrations, intermediate fail-closed verification, 35/35 pgTAP assertions and cleanup); open-source tooling `51337615534`; dashboard security/contracts `51337614813`; Logical Reasoning `51337614824`; Probability `51337614871`; P6 contracts `51337615014`.
- The PR description was consolidated to remove contradictory historical checkpoint claims and now records the exact current head, green checks, scope, reuse decision and remaining release gates.
- Browser acceptance remains outstanding. The Node two-context suite is simulated storage/remote-row coverage, not real browser acceptance. Reuse decision: extend the existing cloud-sync adapter and tests; borrow the repository's Playwright 1.66.0 dependency and the official Supabase CLI local stack; no second browser framework or competing sync architecture. A standalone local Auth/PostgREST/two-browser harness has not yet been implemented or passed.
- Remaining gates: real disposable two-browser/two-account acceptance (offline/concurrent edits, both conflict choices, stale tombstone, account isolation, keyboard and narrow viewport); independent human security review; backup/restore and active-client compatibility.
- No production Supabase project, learner data, production migration, deployment, merge or activation was touched. Compiler and competitive-programming section development/content remain out of scope and unchanged.


## Disposable browser acceptance harness — 23 December 2026

**Reuse decision: Borrow.** The harness reuses the existing Playwright 1.66.0 dependency in `tooling/web-quality/package.json` and its lockfile, plus the static-server pattern in `scripts/test-downloads-manager-browser.mjs`. It uses the official Supabase CLI local stack rather than a hosted test project. No new test framework, sync framework, datastore or paid service is introduced.

**External tooling receipt**
- Artifact: `supabase/setup-cli` tag `v3.0.1`, pinned commit `45a513f8c64c0bc8e0e3dfe572b5c95be85f6359`.
- Compatibility: `action.yml` exposes a fixed CLI `version` input; README documents CLI `2.84.2` and local `supabase start` / `supabase status -o env`.
- Behavior: `src/main.ts` resolves a fixed npm CLI version and installs it on the runner; it does not link a hosted project or deploy migrations.
- Corroboration: the pinned repository's `.github/workflows/e2e.yml` runs the action, initializes a project and starts the local stack.
- Rights: the pinned revision's `LICENSE` is MIT.
- Official Supabase documentation confirms that the CLI runs a local stack and exports local API/database URLs and keys. This workflow uses only those local values; it has no hosted project reference, access token or production URL.

**Harness scope**
- `supabase/config.toml` defines a local-only Auth/PostgREST/Postgres stack and disables automatic migration replay because the existing upgrade migrations intentionally expect a pre-existing table. The browser job applies the reviewed fresh-install `supabase/schema.sql` to the disposable local database.
- `scripts/test-supabase-cloud-sync-browser.mjs` launches two independent Chromium browser contexts and creates two disposable local Auth users through the local-only admin endpoint. Both contexts first sign into account A; device A then switches to account B.
- The test covers first-write hydration, offline A versus online B revision conflict, keyboard activation of both conflict choices, stale offline tombstone protection, a 390px viewport, sign-out account cleanup and PostgREST RLS/account isolation. It checks server rows and revisions, not only UI state.
- Test users are deleted through the local Auth admin endpoint in a `finally` cleanup path. No hosted credentials or real learner records are used.
- The existing standalone PostgreSQL/pgTAP migration workflow continues to test the ordered upgrade path and intermediate fail-closed state.

**Status:** harness and workflow are added; execution is pending the exact-head GitHub Actions run. Do not describe browser acceptance as passed until the `browser-acceptance` job succeeds. The PR remains draft; production migrations, deployment, activation and merge remain out of scope.


## Restore-generation fence implementation checkpoint — 23 December 2026

The runtime outbox now persists the server generation and sends it as
`p_expected_generation` to the CAS RPC. Hydration obtains the current epoch
through `get_cloud_sync_generation`; old or mismatched outbox rows become
explicit conflicts. The additive migration adds `cloud_sync_control`, revokes
browser access to it, and serializes CAS against generation rotation with a
row-level shared lock. Fresh-install schema and disposable CI migration order
are updated. A post-restore rotation must occur while an external application
and CAS traffic gate remains closed; see the release runbook for the exact
operator sequence.

This is an implementation checkpoint, not a release claim: exact-head Node,
pgTAP, real-browser and broader workflows must pass, and a disposable restore
rehearsal plus independent human review remain mandatory. PR stays draft;
production remains untouched. Compiler and CP development remain out of scope.


## Current implementation checkpoint — 24 December 2026

- PR [#1281](https://github.com/guiltythreee/Limitless/pull/1281) remains open, draft and unmerged at `3f442627a6cd4685b1f60eeb452a52aa3b206dd7`. The PR contains 17 sync-scoped files.
- The branch comparison against `main` is **315 commits ahead and 35 behind**. Do not merge or rebase `main` into this branch as part of sync work: that would import unrelated compiler/CP development, which remains explicitly out of scope.
- Exact-head workflow [run #51435515953](https://github.com/guiltythreee/Limitless/actions/runs/51435515953) is `in_progress`; this is not a pass until its jobs report success.
- The fresh-install schema and ordered migrations retain the same 37 exact allowlist keys and the same four protected local-only namespaces. Bookkeys and Lectern remain excluded from cloud sync.
- Recent focused inspection of the client outbox, conflict resolution, CAS flush path, allowlist enforcement and restore-generation migration found no concrete defect that justifies another code change. Avoid speculative edits and redundant test runs; prioritize implementation changes only when a real behavior gap is identified.
- Current work remains sync-only. No compiler/CP files, production Supabase project, learner data, production migration, deployment, merge or activation was changed.
- Remaining release gates are exact-head CI success, independent human security review, production backup/PITR and restore evidence, external traffic-gate verification, active-client compatibility review, and an explicitly authorized rollout. Automated disposable-database rehearsal is not production restore evidence.


## Current implementation checkpoint — 24 December 2026, head `b7e86ffa301706db93aab927e683d805cae4d118`

- PR #1281 remains open, draft and unmerged; current head is `b7e86ffa301706db93aab927e683d805cae4d118`.
- The sync adapter now reads the account snapshot with ordered keyset pagination (`storage_key > last_key`, ascending order, 500 rows per page). This avoids silently truncating hydration at the usual PostgREST response cap. The new regression seeds 1,105 remote Codeforces-note rows and asserts that a record beyond the first page is hydrated.
- Exact-head sync workflow [run #51438620431](https://github.com/guiltythreee/Limitless/actions/runs/51438620431) has both `test` and `browser-acceptance` queued without assigned runners. The pagination regression and the current 58-assertion pgTAP suite are not yet CI-verified at this head.
- Current branch comparison is **318 commits ahead and 36 behind** `main`. No rebase or merge was attempted: the incoming mainline contains unrelated compiler/CP development, which remains outside this sync task.
- No PR reviews or inline review threads are recorded. The older successful run on a previous SHA is not evidence for this head.
- Scope remains the 17 sync-only files. Bookkeys/Lectern remain device-local. No production project, learner data, production migration, deployment, merge or sync activation was touched.


## Current implementation checkpoint — 24 December 2026

- Current PR #1281 head: `59814b43b9a2c1162364e50a52b06548c90b9b95`; PR remains open, draft and unmerged with 17 sync-scoped files.
- Account hydration now validates every returned page before applying any snapshot: page size cannot exceed the requested limit; keys must be non-empty, strictly increasing across page boundaries; tombstone/value shape and positive integer revision must be valid. Malformed or unordered pages fail closed.
- Added a focused regression that corrupts the first page's key ordering and verifies that no partial remote snapshot is hydrated. Existing 1,105-record regression still covers pagination beyond the first 500-row page.
- Exact-head sync workflow [run #51439786687](https://github.com/guiltythreee/Limitless/actions/runs/51439786687) is queued. No test result is claimed until it completes.
- Branch comparison is 325 commits ahead and 36 behind `main`. No rebase or merge was attempted; compiler/CP changes remain outside scope.
- No production Supabase project, production data, migration, deployment, merge or sync activation was touched.


## Current-main reconciliation checkpoint — 26 December 2026

- PR #1614 ports the CAS implementation to current main in a new branch; the original PR #1281 and its branch remain preserved as historical evidence.
- The current-main guarded storage access is retained. The CAS adapter includes durable outbox recovery, revision checks, explicit conflicts, keyset hydration and restore-generation fencing.
- Fresh-install schema and upgrade migration now default the restore-generation control row to disabled. The disposable browser test explicitly enables sync only in its isolated local database; no production activation occurs.
- Migration filenames use standard 14-digit timestamps and are tested in the order revision/CAS → allowlist/RLS → restore-generation fence.
- Exact-head tests are running. Independent SQL/RLS review, production backup/PITR restore evidence, closed traffic-gate rehearsal and active-client cutover review remain release gates.
- Bookkeys and Lectern data remain device-local. No Lectern application or data files were changed.


## Current-main correction — legacy CAS migration gap closed

The earlier migration-boundary finding above is now closed in the current-main reconciliation. The allowlist migration no longer grants authenticated execution of the five-argument, unfenced RPC; it explicitly revokes that privilege. Only the third migration grants the six-argument generation-fenced RPC. The disposable PostgreSQL workflow now verifies the legacy RPC remains unavailable after migration two and that exactly one allowlisted authenticated SELECT policy exists before migration three. The Node regression suite also asserts that migration two cannot reintroduce the unfenced grant. This reduces the intermediate migration window to a fail-closed state even if the operator pauses between migrations two and three. It does not remove the requirement to keep the external traffic gate closed throughout the full sequence.
