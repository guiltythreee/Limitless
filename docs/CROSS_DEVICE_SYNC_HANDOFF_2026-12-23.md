# Cross-device synchronisation — implementation handoff

**Updated:** 23 December 2026  
**Repository:** `guiltythreee/Limitless`  
**Latest observed main:** `627647b4f52758fabc742f2a018eb3fc98feb151`  
**Working branch:** `feature/cross-device-cas-mainline-20261223`  
**Current review PR:** [#1281](https://github.com/guiltythreee/Limitless/pull/1281); use the PR's live head SHA when checking CI evidence.  
**Status:** The branch is reconciled to current `main` at `627647b4f52758fabc742f2a018eb3fc98feb151`. The current PR head `62999ab24627424d0ae7ce52f14e66ebf368deb5` is **155 commits ahead, 0 behind**, with 14 sync-related PR files. The latest mainline advance changed only the Bookkeys/Lectern handoff and project tracker documentation; both are included from main without changing the sync implementation. The preceding code checkpoint passed CAS, P6 contracts, Logical Reasoning and Probability. Fresh validation has started on the reconciled head. The PR remains draft pending independent security review and real disposable two-browser/two-account acceptance. Use the live PR head SHA when checking subsequent CI.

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

- Current branch head at this handoff checkpoint: `62999ab24627424d0ae7ce52f14e66ebf368deb5`, a two-parent merge of the sync branch and current `main` `627647b4f52758fabc742f2a018eb3fc98feb151`. GitHub comparison: **155 commits ahead, 0 behind**; PR diff: **14 sync-related files**.
- On the immediately preceding code checkpoint `7d2b8e79c4bd0ddf479d0428676624b6aeb8e55f`, Supabase CAS run [51325190011](https://github.com/guiltythreee/Limitless/actions/runs/51325190011), P6 run [51325189877](https://github.com/guiltythreee/Limitless/actions/runs/51325189877), Logical Reasoning run [51325189856](https://github.com/guiltythreee/Limitless/actions/runs/51325189856) and Probability run [51325190033](https://github.com/guiltythreee/Limitless/actions/runs/51325190033) all **passed**. CAS included the Node regression suite, both ordered migrations on disposable PostgreSQL 17.12 and all **33 pgTAP assertions**.
- Open-source tooling run [51325190485](https://github.com/guiltythreee/Limitless/actions/runs/51325190485) passed workflow security, OSV differential scan, Python verifiers, JupyterLite build, EPUB quality and upstream release-drift checks. Its browser-quality job was cancelled when a newer commit arrived; it is not counted as a pass.
- Fresh checks on the current reconciled head are running: Supabase CAS [51325709258](https://github.com/guiltythreee/Limitless/actions/runs/51325709258), P6 [51325709224](https://github.com/guiltythreee/Limitless/actions/runs/51325709224), Logical Reasoning [51325709174](https://github.com/guiltythreee/Limitless/actions/runs/51325709174), Probability [51325709193](https://github.com/guiltythreee/Limitless/actions/runs/51325709193), and Open-source tooling [51325709990](https://github.com/guiltythreee/Limitless/actions/runs/51325709990). Check these exact-head runs before treating CI as green.
- The 33 pgTAP assertions cover the RPC security boundary, grants, account isolation, allowlist enforcement, legacy Bookkeys/Lectern read isolation and preservation, CAS apply/conflict, tombstones, dynamic Codeforces-note keys, direct-DML denial and removal of unknown permissive policies.
- The Node suite exercises independent simulated browser/storage contexts, offline/online races, both conflict choices, stale tombstones, in-flight edits, account switching and quota/reload recovery. This is deterministic simulation, **not** real two-browser or end-to-end Supabase acceptance.
- Independent security review and disposable two-browser/two-account acceptance remain release gates. No migration has been applied to a live Supabase project; no production sync activation, production write, deployment or merge has occurred.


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
