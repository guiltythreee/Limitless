# Cross-device synchronisation — implementation handoff

**Updated:** 23 December 2026  
**Repository:** `guiltythreee/Limitless`  
**Current-main base:** `9f55cc02e47c7917cd59b90cb9e8245667d1247d`  
**Working branch:** `feature/cross-device-cas-mainline-20261223`  
**Current review PR:** [#1281](https://github.com/guiltythreee/Limitless/pull/1281); use the PR's live head SHA when checking CI evidence.  
**Status:** CAS implementation is reconciled onto current main and its dedicated exact-head regression suite passes. Production activation remains blocked by independent database/security and two-device acceptance gates.

## User outcome

A signed-in learner can use the same approved progress records on more than one device. Local writes remain immediate and usable offline. When two devices change the same record from different revisions, Limitless preserves both versions and asks the learner which one to keep instead of silently overwriting either.

## Recovered work and current-main reconciliation

- Source: PR [#920](https://github.com/guiltythreee/Limitless/pull/920), which carries the earlier CAS implementation from PR #864.
- Original PR head: `a1798a0125e917a8ecd139639632b860a19cfdf1`; original base: `8fb15124fc296b8d058f9ab735759f8117a34dc8`.
- PR #920 is preserved as historical source material; its branch was 318 commits behind current main at the time of this reconciliation.
- The transplant carries the CAS-related runtime, test, schema, workflow and runbook paths only. It does not merge the stale branch or replace current-main tracker/handoff content.
- The branch was reconciled again after main advanced with documentation-only commit `9f55cc02e47c7917cd59b90cb9e8245667d1247d` (PR #1291). Merge commit `018d6178a9e4db2c7afb1452e786f4f09cd3f4e7` has the latest main commit as its first parent and the prior sync branch as its second parent. The current compare reports 51 commits ahead and 0 behind.
- Existing backup branches and PR #920 remain untouched.

## Existing architecture retained

- `supabase/cloud-sync.js` remains the adapter for the existing first-party localStorage allowlist.
- `docs/CLOUD_SYNC_STORAGE_REGISTRY.md` remains the authoritative key registry.
- `public.user_progress` remains the per-user cloud mirror.
- Existing local-first module storage formats, account/session handling, per-account outbox, tombstones, guest import and sync-status events remain the owners.
- Bookkeys and Lectern records remain device-local. The adapter must not access their IndexedDB stores or sync their localStorage namespaces.
- No new database, sync framework, dependency, generic JSON merge engine, or hosted service is introduced.
- The database RPC independently enforces the same 37 exact keys plus the one documented dynamic Codeforces-note prefix. Unknown and explicitly device-local keys cannot be uploaded by bypassing the browser adapter.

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

- Historical source-branch CI on `a1798a0125e917a8ecd139639632b860a19cfdf1` passed the Supabase CAS regression workflow [#50624797321](https://github.com/guiltythreee/Limitless/actions/runs/50624797321), along with the other checks recorded in PR #920. These results do **not** validate this current-main transplant.
- **Previous exact-head CAS regression passed:** [run #51296081893](https://github.com/guiltythreee/Limitless/actions/runs/51296081893), on PR #1281 head `52e8608618518d16d99db6320cfd4481d8ad8446`. That historical run predates the current 26-assertion suite and is not evidence for the current head. The current exact-head workflow must pass after the workflow plan-count check correction.
- The Node regression suite checks exact parity between the browser's 37-key registry and the server RPC allowlist, along with fail-closed CAS, account isolation, offline recovery, conflict handling, tombstones and outbox durability. The pgTAP suite now contains 29 assertions, including revision-constraint enforcement, invalid revision/tombstone rejection, initialization of existing rows at revision 1 and preservation of a pre-existing unregistered row across the ordered migrations.
- The repository-wide Open-source tooling validation and unrelated workflows are not part of the dedicated CAS pass; they must not be represented as CAS test failures or as successful full-PR verification.
- Independent semantic verification of the SQL security boundary and actual two-device browser interaction remain pending. The existing dedicated workflow starts the pinned Supabase PostgreSQL 17.12 image with pgTAP, applies both ordered migrations to a disposable fixture, and checks grants, RLS, CAS success/stale conflicts, tombstones, cross-account denial, allowlist/device-local rejection, direct-DML denial and legacy-row preservation. The pgTAP plan contains 26 assertions; the exact-head workflow must pass after the workflow plan-count check is corrected. The Node test uses a simulated Supabase client and is not a substitute for running PostgreSQL.
- No Supabase migration has been applied or verified in the intended project.
- No real-account data, production writes, production deployment, or two-device test has been performed.

## Mandatory release gates

1. Fresh exact-head CI, including the dedicated CAS regression suite, after any later source change.
2. Independent review of the actual client, migration, fresh-install schema, permissions, RLS context and tests.
3. Add database-level pgTAP tests for authenticated/anonymous grants, cross-account denial, allowlist denial, CAS success/conflict and revision increments; execute them against a disposable Supabase/PostgreSQL test project.
4. Confirm the intended Supabase project, current data/backups and active-client compatibility before applying the migration. The migration revokes direct browser DML, so already-open older clients may need to reload before cloud writes work again.
5. Apply both additive migrations in order only with explicit release authorization; run the read-only SQL checks in `docs/SUPABASE_CAS_RELEASE_RUNBOOK_2026-12-19.md`.
6. Run the disposable two-browser offline-A/online-B conflict scenario, both resolution choices, stale tombstone and account-isolation checks.
7. Verify a synthetic write against the deployed reviewed commit.

Do not merge, deploy, apply the migration, or claim production-ready cross-device sync until the applicable gates pass. Preserve all existing database rows and local outboxes. Never use real learner data as a test fixture.

## Next action

Complete the exact-head Supabase PostgreSQL/pgTAP run, then independently review the RPC permissions/RLS context and client conflict-resolution paths before the real two-device acceptance. Keep production cutover separate and gated.
