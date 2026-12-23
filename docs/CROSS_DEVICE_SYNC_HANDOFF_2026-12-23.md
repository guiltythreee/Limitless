# Cross-device synchronisation — implementation handoff

**Updated:** 23 December 2026  
**Repository:** `guiltythreee/Limitless`  
**Latest observed main:** `b5c4691c5cc21d3a891658b76e16a2f904559300`  
**Working branch:** `feature/cross-device-cas-mainline-20261223`  
**Current review PR:** [#1281](https://github.com/guiltythreee/Limitless/pull/1281); use the PR's live head SHA when checking CI evidence.  
**Status:** The branch is reconciled to current `main` at `a3ff9121ccc8c0e536bc2a16f3145bd2d7eb9c79`, with no behind commits. Latest merge head is `f76bf8d4993aabb7151e466c09b33ef6173afe2c`; GitHub comparison reports 102 commits ahead, 0 behind, and PR #1281 has 14 changed files. Exact merge-head CAS, P6, Logical Reasoning and Probability workflows passed. Open-source tooling has successful completed subjobs, but browser-quality was cancelled and its aggregate report remained queued at last poll. Production activation remains blocked by independent security review and real two-browser acceptance.

## User outcome

A signed-in learner can use the same approved progress records on more than one device. Local writes remain immediate and usable offline. When two devices change the same record from different revisions, Limitless preserves both versions and asks the learner which one to keep instead of silently overwriting either.

## Recovered work and current-main reconciliation

- Source: PR [#920](https://github.com/guiltythreee/Limitless/pull/920), which carries the earlier CAS implementation from PR #864.
- Original PR head: `a1798a0125e917a8ecd139639632b860a19cfdf1`; original base: `8fb15124fc296b8d058f9ab735759f8117a34dc8`.
- PR #920 is preserved as historical source material; its branch was 318 commits behind current main at the time of this reconciliation.
- The transplant carries the CAS-related runtime, test, schema, workflow and runbook paths only. It does not merge the stale branch or replace current-main tracker/handoff content.
- The branch was selectively reconciled through commit `d38c25118b5fd674976ef0947713c24fcc273774` against the earlier `main` snapshot `588aebb50739980587c12a0822aeeea2b4ddbe1b`. Re-check the live branch comparison before treating that checkpoint as current. PR #1281's stale base reference was refreshed to current `main`; the corrected PR diff is 14 files (1,938 additions, 75 deletions). The reconciliation includes the shared Downloads adapter registry, manager, service worker, controller, tests and workflow gate, plus other reviewed mainline changes. Generated static-export files were not blindly transplanted. Re-check the live branch comparison before future reconciliation; the shared tracker and offline documentation remain review-sensitive.
- Existing backup branches and PR #920 remain untouched.

## Existing architecture retained

- `supabase/cloud-sync.js` remains the adapter for the existing first-party localStorage allowlist.
- `docs/CLOUD_SYNC_STORAGE_REGISTRY.md` remains the authoritative key registry.
- `public.user_progress` remains the per-user cloud mirror.
- Existing local-first module storage formats, account/session handling, per-account outbox, tombstones, guest import and sync-status events remain the owners.
- Bookkeys and Lectern records remain device-local. The adapter must not access their IndexedDB stores or sync their localStorage namespaces.
- No new database, sync framework, dependency, generic JSON merge engine, or hosted service is introduced.
- The database RPC independently enforces the same 37 exact keys plus the one documented dynamic Codeforces-note prefix. The authenticated SELECT RLS policy is narrowed to the same registry on both fresh installs and upgrades. Existing unregistered rows remain stored unchanged but are hidden from cloud clients; unknown and explicitly device-local keys cannot be uploaded by bypassing the browser adapter.

## Reuse decision

**Decision: Borrow.** Recover and extend the existing Limitless Supabase adapter and its already-developed CAS work. The browser now sends writes only through `compare_and_set_user_progress`; there is no unconditional upsert fallback. Server revisions, not device clocks, decide whether a write is current.

**Evidence:** current Limitless paths `supabase/cloud-sync.js`, `supabase/cloud-sync.test.mjs`, `docs/CLOUD_SYNC_STORAGE_REGISTRY.md` and the recovered CAS source establish a working local-first mirror, outbox, account isolation and server revision path. Supabase's current RLS guidance supports the grant-plus-policy model and explicitly recommends pgTAP allow/deny tests; its function guidance recommends empty `search_path` on SECURITY DEFINER functions. The official documentation is linked here: [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [Database functions](https://supabase.com/docs/guides/database/functions), [pgTAP](https://supabase.com/docs/guides/database/extensions/pgtap). External sync libraries were not inspected at pinned revisions with manifests, implementation, tests and license text; they remain **unverified and not adopted**, not rejected on a technical or licensing finding.

## Implementation included

- Additive `revision bigint not null default 1` column and positive-revision constraint.
- Authenticated SECURITY DEFINER CAS RPC with fixed empty search path, user identity check, input validation and atomic revision comparison.
- Browser table grants reduced to SELECT; authenticated writes use the RPC. Anonymous/PUBLIC function execution and direct browser DML are revoked.
- Durable outbox rows record `base_revision`; missing/invalid legacy baselines fail closed.
- Stale writes and stale deletion tombstones become durable conflicts.
- Conflict UI offers “Keep this device's version” and “Use cloud version” without displaying stored payload contents.
- Tests cover offline/online races, simultaneous first inserts, in-flight same-key writes, stale tombstones, account switches, legacy outboxes, missing RPC, quota failures and explicit resolution.
- A dedicated GitHub Actions workflow runs `node supabase/cloud-sync.test.mjs`.
- A second additive migration, `supabase/migrations/20261223_enforce_cloud_sync_storage_allowlist.sql`, tightens the CAS RPC to the approved registry. The runbook requires applying the revision migration first, then the allowlist migration.

## Validation state

- Latest branch head at this checkpoint: `f76bf8d4993aabb7151e466c09b33ef6173afe2c`, a two-parent merge of the sync branch and current `main` `a3ff9121ccc8c0e536bc2a16f3145bd2d7eb9c79`. The GitHub comparison is 102 commits ahead, 0 behind; the PR diff remains 14 sync-related files.
- Exact merge-head CI:
  - Supabase Cloud Sync CAS Tests — run [51317255134](https://github.com/guiltythreee/Limitless/actions/runs/51317255134), **passed**. Node regression suite, disposable PostgreSQL 17.12 fixture, both ordered migrations and all 29 pgTAP assertions.
  - P6 Learning Player Contract Types — run [51317255101](https://github.com/guiltythreee/Limitless/actions/runs/51317255101), **passed**.
  - Logical Reasoning build — run [51317255112](https://github.com/guiltythreee/Limitless/actions/runs/51317255112), **passed**.
  - Probability build — run [51317255162](https://github.com/guiltythreee/Limitless/actions/runs/51317255162), **passed**.
  - Open-source tooling validation — run [51317255554](https://github.com/guiltythreee/Limitless/actions/runs/51317255554): workflow-security, EPUB quality, JupyterLite, release-drift, Python verifiers and OSV differential scan passed; browser-quality was **cancelled**, and aggregate integration-health-report remained queued at last poll. Manual/heavy and scheduled-only jobs were skipped. Do not label the aggregate workflow passed.
- The three newly reconciled mainline commits were independently validated on main commit `a3ff9121ccc8c0e536bc2a16f3145bd2d7eb9c79`: Lectern Tests [51316029901](https://github.com/guiltythreee/Limitless/actions/runs/51316029901) passed, Bookkeys TypeScript Migration [51316029862](https://github.com/guiltythreee/Limitless/actions/runs/51316029862) passed, and Open-source tooling validation [51316030434](https://github.com/guiltythreee/Limitless/actions/runs/51316030434) passed including browser quality and aggregate integration health.
- The mainline reconciliation brings in the Bookkeys source-file ZIP backup and its tests, the backup/restore compatibility matrix, and the Lectern real-PDF corpus audit. Bookkeys source files remain in the Bookkeys-owned IndexedDB and user-controlled ZIP backup path; neither Bookkeys nor Lectern records were added to the cloud-sync allowlist.
- The Node regression suite checks exact parity between the browser's 37-key registry and server RPC allowlist, fail-closed CAS, account isolation, offline recovery, conflict handling, tombstones and outbox durability. Its two-device race tests instantiate independent simulated browser/storage contexts against a shared fake remote-row store. This is deterministic concurrency coverage, **not a real two-browser or end-to-end Supabase acceptance test**.
- The pgTAP suite contains 32 assertions, including revision-constraint enforcement, invalid revision/tombstone rejection, initialization of existing rows at revision 1, preservation of a pre-existing unregistered row, and RLS denial of legacy Bookkeys/Lectern rows to cloud clients.
- Independent semantic verification of the SQL security boundary and actual two-browser interaction remain pending. No Supabase migration has been applied to the intended live project; no real-account data or production writes have been used.

## Mandatory release gates

1. Fresh exact-head CI, including the dedicated CAS regression suite, after any later source change.
2. Independent review of the actual client, migration, fresh-install schema, permissions, RLS context and tests.
3. Complete the current disposable PostgreSQL/pgTAP workflow on the exact PR head; its suite covers authenticated/anonymous grants, cross-account denial, allowlist denial, CAS success/conflict, tombstones, direct-DML denial and revision increments.
4. Confirm the intended Supabase project, current data/backups and active-client compatibility before applying the migration. The migration revokes direct browser DML, so already-open older clients may need to reload before cloud writes work again.
5. Apply both additive migrations in order only with explicit release authorization; run the read-only SQL checks in `docs/SUPABASE_CAS_RELEASE_RUNBOOK_2026-12-19.md`.
6. Run the disposable two-browser offline-A/online-B conflict scenario, both resolution choices, stale tombstone and account-isolation checks.
7. Verify a synthetic write against the deployed reviewed commit.

Do not merge, deploy, apply the migration, or claim production-ready cross-device sync until the applicable gates pass. Preserve all existing database rows and local outboxes. Never use real learner data as a test fixture.

## Next action

Obtain an independent review of RPC permissions/RLS and client conflict-resolution paths, then run the documented disposable two-browser offline/online conflict scenario, both resolution choices, stale tombstone and account-isolation checks. Keep production cutover separate and gated.


## Live checkpoint — 23 December 2026

- Latest mainline checkpoint: `bfb6ada295279cb70842fb9c242e737b01093923`.
- Latest PR head at the time of this checkpoint: `ff8bd4c72b93ed705f79aa54e20246e8f88ffbbc`; GitHub comparison reports 112 commits ahead and 0 behind, with the PR's diff limited to 14 sync-related files.
- The CAS SQL suite now has 32 assertions, including a positive database-level case for the documented dynamic Codeforces problem-note prefix and read-policy privacy checks for legacy device-local rows. The workflow's plan guard expects `1..32`. The workflow also watches changes to the storage registry, sync handoff, release runbook and database test fixtures.
- The earlier source head `f76bf8d` passed the CAS workflow with 29 assertions. The 32-assertion exact-head run is pending fresh CI after the migration/read-policy and regression-test updates. Do not claim the expanded suite passed until the current head's run completes.
- Current-head Open-source tooling validation was also queued; prior cancelled attempts are not treated as passes.
- The Node suite's two-device race tests use independent simulated browser/storage contexts and a shared fake remote-row store. They are not real two-browser or end-to-end Supabase acceptance.
- Independent SQL/security review, disposable real-browser two-device acceptance, both conflict choices, stale tombstone and account-isolation checks remain release gates. No migration has been applied to the live Supabase project.
- A subsequent documentation-only refresh triggers the dedicated CAS workflow because these handoff files are now included in its path filters.


## SELECT RLS correction — 23 December 2026

The final security review found that the fresh-install schema already restricted authenticated SELECT to the sync allowlist, while the upgrade migration previously left the older broader read policy in place. The current allowlist migration now replaces that policy with the same 37-key plus dynamic Codeforces-note predicate. The disposable bootstrap fixture includes legacy Bookkeys and Lectern rows for the authenticated test user; pgTAP verifies those rows are invisible to cloud clients while separate preservation assertions confirm existing data is not deleted or rewritten. This is a read-visibility boundary, not a data-cleanup operation.
