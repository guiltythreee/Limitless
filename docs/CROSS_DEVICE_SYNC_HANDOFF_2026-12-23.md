# Cross-device synchronisation — implementation handoff

**Updated:** 23 December 2026  
**Repository:** `guiltythreee/Limitless`  
**Latest observed main:** `588aebb50739980587c12a0822aeeea2b4ddbe1b`  
**Working branch:** `feature/cross-device-cas-mainline-20261223`  
**Current review PR:** [#1281](https://github.com/guiltythreee/Limitless/pull/1281); use the PR's live head SHA when checking CI evidence.  
**Status:** The working branch is reconciled to current `main` with no behind commits at latest head `43aa48a66f28af309f0551b1dca141633a011b63`. GitHub comparison reports 96 commits ahead, 0 behind; after refreshing the PR base to the current `main` SHA, PR #1281 reports 14 changed files. The code-validation evidence below is from code commit `d38c25118b5fd674976ef0947713c24fcc273774`; fresh validation on documentation head `886bab67785f3022f3a27d4ea2cef0e61e6e2904` was later cancelled as newer documentation commits superseded it; latest head `64c0c6409246385f4e156c9a809d3522367cd572` changes only this handoff document and has no reported workflow runs. Production activation remains blocked by independent security review and real two-device acceptance.

## User outcome

A signed-in learner can use the same approved progress records on more than one device. Local writes remain immediate and usable offline. When two devices change the same record from different revisions, Limitless preserves both versions and asks the learner which one to keep instead of silently overwriting either.

## Recovered work and current-main reconciliation

- Source: PR [#920](https://github.com/guiltythreee/Limitless/pull/920), which carries the earlier CAS implementation from PR #864.
- Original PR head: `a1798a0125e917a8ecd139639632b860a19cfdf1`; original base: `8fb15124fc296b8d058f9ab735759f8117a34dc8`.
- PR #920 is preserved as historical source material; its branch was 318 commits behind current main at the time of this reconciliation.
- The transplant carries the CAS-related runtime, test, schema, workflow and runbook paths only. It does not merge the stale branch or replace current-main tracker/handoff content.
- The branch was selectively reconciled through commit `d38c25118b5fd674976ef0947713c24fcc273774` against `main` `588aebb50739980587c12a0822aeeea2b4ddbe1b`. The latest GitHub compare reports 96 commits ahead and 0 behind. PR #1281's stale base reference was refreshed to current `main`; the corrected PR diff is 14 files (1,938 additions, 75 deletions). The reconciliation includes the shared Downloads adapter registry, manager, service worker, controller, tests and workflow gate, plus other reviewed mainline changes. Generated static-export files were not blindly transplanted. Re-check the live branch comparison before future reconciliation; the shared tracker and offline documentation remain review-sensitive.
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
- The CAS workflow passed on code commit `d38c25118b5fd674976ef0947713c24fcc273774`, including the Node regression suite, disposable PostgreSQL bootstrap, ordered migrations and all 29 pgTAP assertions. Site navigation, Development dashboard security/contracts and P6 Learning Player contract workflows also passed on that code head. Open-source tooling run `51313168437` had successful workflow-security, browser-quality, EPUB, JupyterLite, release-drift, Python-verifier, OSV differential-scan and aggregate integration-health-report jobs; manual/heavy and scheduled-only jobs were skipped. The overall run was later marked cancelled, so only individually successful jobs are claimed. Fresh validation on documentation head `886bab67785f3022f3a27d4ea2cef0e61e6e2904` was cancelled after newer documentation commits superseded it: CAS `51314405183`, P6 contracts `51314405180` and Logical Reasoning build `51314405182` concluded cancelled; Open-source tooling `51314406140` had workflow-security pass, but its other jobs were cancelled and the aggregate report remained queued at last poll. The subsequent commits `43aa48a66f28af309f0551b1dca141633a011b63` and `64c0c6409246385f4e156c9a809d3522367cd572` only correct this handoff document; no workflow runs were reported for those commits. Do not treat cancelled or queued jobs as passes.
- The Node regression suite checks exact parity between the browser's 37-key registry and the server RPC allowlist, along with fail-closed CAS, account isolation, offline recovery, conflict handling, tombstones and outbox durability. The pgTAP suite now contains 29 assertions, including revision-constraint enforcement, invalid revision/tombstone rejection, initialization of existing rows at revision 1 and preservation of a pre-existing unregistered row across the ordered migrations.
- The repository-wide Open-source tooling validation and unrelated workflows are not part of the dedicated CAS pass; they must not be represented as CAS test failures or as successful full-PR verification.
- Independent semantic verification of the SQL security boundary and actual two-device browser interaction remain pending. The existing dedicated workflow starts the pinned Supabase PostgreSQL 17.12 image with pgTAP, applies both ordered migrations to a disposable fixture, and checks grants, RLS, CAS success/stale conflicts, tombstones, cross-account denial, allowlist/device-local rejection, direct-DML denial and legacy-row preservation. The pgTAP plan contains 29 assertions. The full CAS workflow passed on `c973524abfb8aa823dc65ba8b3c7b35025a8651a`. The readiness-loop ShellCheck correction on `4ef18bf7a11a2cc1f0517587193913cc92782239` is under a job-only CI rerun (run `51303705556`, attempt 2). The Node test uses a simulated Supabase client and is not a substitute for running PostgreSQL.
- No Supabase migration has been applied or verified in the intended project.
- No real-account data, production writes, production deployment, or two-device test has been performed.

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

Complete the corrected exact-head PostgreSQL/pgTAP run, reconcile the five newer mainline commits deliberately, then obtain independent review of RPC permissions/RLS and client conflict-resolution paths before real two-device acceptance. Keep production cutover separate and gated.
