# Cross-device synchronisation — implementation handoff

**Updated:** 23 December 2026  
**Repository:** `guiltythreee/Limitless`  
**Latest observed main:** `1bb60cdb1da48f296ace8c9b9267cd740e62a8cb`  
**Working branch:** `feature/cross-device-cas-mainline-20261223`  
**Current review PR:** [#1281](https://github.com/guiltythreee/Limitless/pull/1281); use the PR's live head SHA when checking CI evidence.  
**Status:** The latest observed implementation head is `01f5c9582f0b166d36362bd4feb970ba5e7f4f40`; the branch is 149 commits ahead and 6 behind current `main`, with a focused 14-file PR diff. The six mainline-only commits include Lectern mobile EPUB acceptance/corpus audit work and generated exports; none overlaps the sync paths. Logical Reasoning and Probability passed on this head; the new CAS and P6 checks were pending and tooling validation queued at last poll. A further RLS policy-surface audit is covered below. Production activation remains blocked by independent security review and real two-browser acceptance.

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

- Latest branch head: `cc439236ed411f7d2b9669e49f4decab8c7dae3f`, a two-parent merge of the sync branch and current `main` `5d70c9c6f08fe2f2efd3f13877e461a754369c9d`. GitHub comparison: 136 commits ahead, 0 behind; PR diff: 14 sync-related files.
- Exact PR-head validation on `cc439236`:
  - Supabase Cloud Sync CAS Tests — run [51321971972](https://github.com/guiltythreee/Limitless/actions/runs/51321971972), **passed**. Node regression suite, both ordered migrations on disposable PostgreSQL 17.12, and all **32 pgTAP assertions**.
  - P6 Learning Player Contract Types — run [51321971872](https://github.com/guiltythreee/Limitless/actions/runs/51321971872), **passed**.
  - Logical Reasoning build — run [51321972248](https://github.com/guiltythreee/Limitless/actions/runs/51321972248), **passed**.
  - Probability build — run [51321123328](https://github.com/guiltythreee/Limitless/actions/runs/51321123328), passed on preceding code/test head `2d50980f`; the subsequent merge adds only PDF chapter-detection files. Mainline Probability build also passed on `5d70c9c` (run [51321427414](https://github.com/guiltythreee/Limitless/actions/runs/51321427414)).
  - Open-source tooling validation — run [51321973234](https://github.com/guiltythreee/Limitless/actions/runs/51321973234), **passed**, including workflow security, browser quality, EPUB quality, JupyterLite, upstream release drift, Python verifiers, OSV differential scan and aggregate integration-health report. Manual/heavy and scheduled-only jobs were skipped by workflow conditions.
- Mainline commit `5d70c9c` was independently validated: Lectern Tests [51321427356](https://github.com/guiltythreee/Limitless/actions/runs/51321427356), Bookkeys TypeScript Migration [51321427368](https://github.com/guiltythreee/Limitless/actions/runs/51321427368), Bookkeys Regression [51321427432](https://github.com/guiltythreee/Limitless/actions/runs/51321427432), Metallurgy Regression [51321427401](https://github.com/guiltythreee/Limitless/actions/runs/51321427401), Logical Reasoning [51321427411](https://github.com/guiltythreee/Limitless/actions/runs/51321427411) and Probability [51321427414](https://github.com/guiltythreee/Limitless/actions/runs/51321427414) passed. The PDF Part-heading fix and its real-corpus tests were brought over from this validated mainline commit.
- The server RPC allowlist, upgrade-migration SELECT RLS policy and fresh-install SELECT RLS policy are checked against the same 37 exact browser keys plus the documented dynamic Codeforces-note prefix. Legacy Bookkeys/Lectern rows remain physically preserved but are hidden from authenticated cloud reads.
- Node regression coverage includes fail-closed CAS, account isolation, offline recovery, conflict handling, tombstones, quota failures, sign-out/outbox persistence, cross-tab sign-out recovery and guest-import retry. Its two-device race tests use independent simulated browser/storage contexts and a shared fake remote-row store. This is deterministic concurrency coverage, **not a real two-browser or end-to-end Supabase acceptance test**.
- The pgTAP suite contains 32 assertions covering revision/function security, grants, account isolation, allowlist enforcement, legacy-row read privacy, CAS apply/conflict, tombstones, dynamic Codeforces-note writes, direct-DML denial and preservation of existing rows.
- Independent semantic SQL/security review and real two-browser interaction remain pending. No migration has been applied to the intended live Supabase project; no real-account data, production writes or production deployment have been used.

## Latest policy-surface hardening — 23 December 2026

A second-pass security audit found that PostgreSQL combines permissive RLS policies with OR. The allowlist migration previously replaced the expected SELECT policy by name but did not remove a differently named permissive policy that could widen reads. The release runbook now also calls out this risk.

The upgrade migration and fresh-install `supabase/schema.sql` now enumerate and drop **every** policy on `public.user_progress` before creating the single reviewed authenticated SELECT policy. This removes unknown legacy SELECT and write policies instead of assuming their names. The table remains protected by RLS; the new policy still binds reads to `auth.uid()`, the 37 exact registry keys and the documented Codeforces-note prefix.

Regression coverage was strengthened:
- The disposable bootstrap adds a deliberately broad, differently named `Legacy broad progress read` policy.
- The ordered migration must remove that policy and the three old write policies.
- pgTAP now asserts exactly one policy remains on `public.user_progress`; the plan is **33 assertions**.
- Static Node checks verify that both upgrade migration and fresh-install schema enumerate `pg_policies` and drop each discovered policy.
- The workflow plan guard now expects `1..33`.

This closes the policy-name assumption in the disposable migration path. It does **not** replace the required independent review of the production project's current policies, active clients or data, and it does not authorize production migration or activation.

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
