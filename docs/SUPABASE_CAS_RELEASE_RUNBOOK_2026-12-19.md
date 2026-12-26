# Supabase cross-device CAS release runbook

**Scope:** PR #1281's reconciled CAS implementation (recovered from historical PR #920), the existing `public.user_progress` mirror and CAS-enabled browser adapter.

**Release context:** The active-learner count, active-client versions and existing `user_progress` row population have not been verified. Treat the table as production data. Do not assume an empty database, no active learners or no legacy clients. Preserve every existing row and its value/tombstone state. The migrations add a revision column and RPC, revoke direct browser DML privileges, and narrow authenticated SELECT RLS to the approved sync-key registry. Older clients that still write directly to `user_progress` will be rejected after cutover. Existing unregistered legacy rows remain stored unchanged but are no longer visible through the authenticated PostgREST read policy.

## Minimal rollout

1. Confirm the intended Supabase project and exact reviewed PR commit.
2. Close the external application/API traffic gate so no client can read or write `user_progress` during the migration sequence.
3. Apply `supabase/migrations/20261219000000_user_progress_compare_and_set.sql`.
4. Apply `supabase/migrations/20261223000000_enforce_cloud_sync_storage_allowlist.sql`.
5. Immediately apply `supabase/migrations/20261223201000_cloud_sync_restore_generation.sql` before reopening any client traffic. Migration two keeps the legacy five-argument RPC revoked; migration three installs and grants only the six-argument generation-fenced RPC. Keep the external gate closed throughout all three migrations.
6. Run the read-only checks in section 2. Stop if any expected permission/security result differs.
7. Deploy the compatible client while the gate remains closed, then run the synthetic two-browser test in section 4.
8. Verify one synthetic progress write with the disposable test account/key and record the deployed commit. Reopen traffic only after the approved cutover checks pass.

**Release blocker:** No production cutover is authorized. The restore-generation fence is implemented and its disposable database rewind/rotation test now passes, but backup/PITR coverage, active-client compatibility, independent security review and an approved recovery/cutover procedure remain unverified. The steps below describe the eventual cutover sequence only; they are not instructions to proceed today.

Do not apply the migration until the owner has verified the intended project, existing data/backups, active-client compatibility and an approved cutover plan. Older already-open clients that still write directly to `user_progress` will have cloud writes rejected after privilege revocation until they reload to the CAS-compatible client. Their local outbox must remain preserved; verify that behavior before rollout. If this interruption is unacceptable or active clients cannot be assessed, stop and design a staged compatibility rollout. Do not use real learner records as test fixtures. Never paste service-role keys or access tokens into chat, GitHub, screenshots or browser output.

## 1. Apply migration

Apply all three migrations in this exact order, with the external application/API traffic gate closed for the entire sequence:

1. `supabase/migrations/20261219000000_user_progress_compare_and_set.sql`
2. `supabase/migrations/20261223000000_enforce_cloud_sync_storage_allowlist.sql`
3. `supabase/migrations/20261223201000_cloud_sync_restore_generation.sql`

Do not edit the SQL during application. Record only the project reference, migration commits, timestamp and pass/fail result. The first migration adds the revision column and initial CAS RPC, revokes browser execution and removes all existing RLS policies. The second tightens the allowlist and installs the authenticated SELECT policy while keeping browser execution of the five-argument CAS overload revoked. The third creates the restore-generation control row and read RPC, keeps the legacy five-argument overload revoked, installs and grants only the six-argument generation-fenced CAS RPC, installs the Bookkeys/Lectern `BEFORE INSERT OR UPDATE` local-only guard trigger, and reasserts the single allowlisted SELECT policy. For protected Bookkeys/Lectern rows, the trigger returns `NULL` to skip the INSERT or UPDATE (including namespace-promotion attempts); it does not delete or rewrite legacy rows and is not a DELETE guard. Because the legacy five-argument RPC remains revoked throughout the sequence, there is no intermediate browser-write path; nevertheless, **do not reopen traffic or allow clients to connect between migrations two and three**. Existing unregistered rows remain physically preserved but hidden from cloud clients; no migration deletes or rewrites them. CI verifies the intentionally fail-closed state after migration one, then applies migrations two and three before running pgTAP and the restore rehearsal.

## 2. Read-only verification

Run these checks after applying the migration.

### Revision column

```sql
select column_name, data_type, is_nullable, column_default
from information_schema.columns
where table_schema = 'public'
  and table_name = 'user_progress'
  and column_name = 'revision';

select conname, pg_get_constraintdef(oid) as definition
from pg_constraint
where conrelid = 'public.user_progress'::regclass
  and conname = 'user_progress_revision_positive';
```

Expected: non-null `bigint`, default `1`, and a check requiring revision >= 1.

### RPC security and grants

```sql
select
  p.oid::regprocedure as function_signature,
  p.prosecdef as security_definer,
  p.proconfig as function_settings,
  pg_get_userbyid(p.proowner) as function_owner
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and p.proname = 'compare_and_set_user_progress';

select
  has_function_privilege('authenticated',
    'public.compare_and_set_user_progress(uuid,text,text,boolean,bigint,uuid)',
    'EXECUTE') as authenticated_can_execute,
  has_function_privilege('anon',
    'public.compare_and_set_user_progress(uuid,text,text,boolean,bigint,uuid)',
    'EXECUTE') as anon_can_execute,
  coalesce((
    select bool_or(acl.grantee = 0 and acl.privilege_type = 'EXECUTE')
    from aclexplode(coalesce(p.proacl, acldefault('f', p.proowner))) as acl
  ), false) as public_can_execute
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and p.oid = 'public.compare_and_set_user_progress(uuid,text,text,boolean,bigint,uuid)'::regprocedure;
```

Expected: the six-argument generation-fenced overload is SECURITY DEFINER with an empty search_path; authenticated EXECUTE is true; anon and PUBLIC EXECUTE are false. The legacy five-argument overload may remain as an inert object for dependency stability, but authenticated, anon and PUBLIC EXECUTE must all be false for it. The six-argument RPC must reject missing or stale generations and storage keys outside the server-side allowlist.

Verify the retained legacy overload is inert:

```sql
select
  has_function_privilege('authenticated',
    'public.compare_and_set_user_progress(uuid,text,text,boolean,bigint)',
    'EXECUTE') as legacy_authenticated_can_execute,
  has_function_privilege('anon',
    'public.compare_and_set_user_progress(uuid,text,text,boolean,bigint)',
    'EXECUTE') as legacy_anon_can_execute,
  coalesce((
    select bool_or(acl.grantee = 0 and acl.privilege_type = 'EXECUTE')
    from pg_proc p
    cross join lateral aclexplode(coalesce(p.proacl, acldefault('f', p.proowner))) as acl
    where p.oid = 'public.compare_and_set_user_progress(uuid,text,text,boolean,bigint)'::regprocedure
  ), false) as legacy_public_can_execute;
```

Expected: all three values are false. Stop if the legacy overload remains executable by any browser role or PUBLIC.

### Server-side storage allowlist

```sql
select
  position('Storage key is not registered for cloud sync' in
    pg_get_functiondef('public.compare_and_set_user_progress(uuid,text,text,boolean,bigint,uuid)'::regprocedure)
  ) > 0 as allowlist_guard_present,
  position('hc3-progress-v3' in
    pg_get_functiondef('public.compare_and_set_user_progress(uuid,text,text,boolean,bigint,uuid)'::regprocedure)
  ) > 0 as approved_key_present,
  position('limitless.competition.codeforces-note.v1.%' in
    pg_get_functiondef('public.compare_and_set_user_progress(uuid,text,text,boolean,bigint,uuid)'::regprocedure)
  ) > 0 as documented_dynamic_prefix_present;
```

Expected: all three values are true. If any is false, the third generation-fence migration has not been applied correctly; stop before deploying the CAS client.


### Authenticated SELECT RLS allowlist

```sql
select policyname, permissive, roles, cmd, qual, with_check
from pg_policies
where schemaname = 'public'
  and tablename = 'user_progress'
order by policyname;
```

First verify that `relrowsecurity` is true for `public.user_progress`:

```sql
select relrowsecurity, relforcerowsecurity
from pg_class
where oid = 'public.user_progress'::regclass;
```

Expected: `relrowsecurity = true`. The migration explicitly enables RLS before replacing policies; do not rely on policy definitions when RLS is disabled. Then expect exactly one policy on `public.user_progress`: `Users can read their own progress`, with command `SELECT`, role `authenticated`, and a predicate bound to `auth.uid() = user_id` plus the same 37 exact storage keys and documented dynamic Codeforces-note prefix. The migration must remove all pre-existing policies first, including differently named broad SELECT policies; no INSERT/UPDATE/DELETE policy may remain. There must be no additional SELECT policy (especially another permissive policy) and no INSERT/UPDATE/DELETE policies. PostgreSQL combines permissive policies with OR, so an unexpected extra SELECT policy could widen visibility even when the named allowlist policy is correct. Stop and obtain review if any additional policy appears. The second migration removes every existing policy on `public.user_progress` before creating the single allowlisted SELECT policy; this also removes differently named permissive legacy policies that would otherwise be OR-combined with the allowlist. Fresh-install `schema.sql` performs the same cleanup before creating its one policy. Legacy Bookkeys, Lectern and other unregistered rows remain in the table but are not exposed through the authenticated read policy.

### Table permissions and function owner

```sql
select
  has_table_privilege('authenticated', 'public.user_progress', 'SELECT') as authenticated_select,
  has_table_privilege('authenticated', 'public.user_progress', 'INSERT') as authenticated_insert,
  has_table_privilege('authenticated', 'public.user_progress', 'UPDATE') as authenticated_update,
  has_table_privilege('authenticated', 'public.user_progress', 'DELETE') as authenticated_delete,
  has_table_privilege('anon', 'public.user_progress', 'SELECT') as anon_select,
  has_table_privilege('anon', 'public.user_progress', 'INSERT') as anon_insert,
  has_table_privilege('anon', 'public.user_progress', 'UPDATE') as anon_update,
  has_table_privilege('anon', 'public.user_progress', 'DELETE') as anon_delete;

select
  pg_get_userbyid(p.proowner) as function_owner,
  owner_role.rolbypassrls as owner_bypasses_rls,
  c.relforcerowsecurity as force_row_level_security,
  (p.proowner = c.relowner) as owner_is_table_owner,
  has_table_privilege(pg_get_userbyid(p.proowner), c.oid, 'SELECT') as owner_can_select,
  has_table_privilege(pg_get_userbyid(p.proowner), c.oid, 'INSERT') as owner_can_insert,
  has_table_privilege(pg_get_userbyid(p.proowner), c.oid, 'UPDATE') as owner_can_update
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
join pg_class c on c.oid = 'public.user_progress'::regclass
join pg_roles owner_role on owner_role.oid = p.proowner
where n.nspname = 'public'
  and p.oid = 'public.compare_and_set_user_progress(uuid,text,text,boolean,bigint,uuid)'::regprocedure;
```

Expected: authenticated SELECT true and all other listed table privileges false. The function owner must have SELECT/INSERT/UPDATE and bypass RLS, or own the table while forced RLS is false. Stop if not.

This is not a verified no-user rollout. The revision column's default initializes existing rows at revision 1; their `value_text`, `is_deleted`, `user_id` and `storage_key` values must remain unchanged. Do not delete, rewrite or clean up any pre-existing row.

## 3. Backup/restore and revision-recovery gate

Feature-owned browser exports are not a backup of the Supabase cloud mirror. The existing feature backup formats intentionally exclude authentication data, cloud-sync owner/outbox internals and the server-side `public.user_progress` table. Verify the Supabase project's own database backup/PITR coverage, retention and restore procedure separately; do not treat the feature backup compatibility matrix as coverage for this table.

**The restore-generation fence is implemented, and an earlier disposable PostgreSQL rehearsal passed; the expanded current-head verification is still pending. Full production backup/restore compatibility is not established.** The ordered migrations create a singleton `public.cloud_sync_control` row; the six-argument CAS RPC compares the outbox generation under a row-level shared lock; and the client persists the generation with each outbox entry. The authenticated browser role can read the generation but cannot update or rotate the control row. The legacy five-argument RPC is retained only as an object and revoked from browser roles.

**The generation is stored in the same database and therefore is not independently durable across a restore.** The safety property depends on the external recovery gate: block application writes and all CAS/API traffic before restoring; keep the gate closed after restore; rotate the generation using a privileged operator SQL session; verify the new generation differs from the value recorded outside the restored database and that the authenticated read RPC reports it enabled; only then reopen traffic. CAS takes `FOR SHARE` on the control row, so an in-flight CAS and a generation rotation serialize. Browser roles cannot rotate or disable the fence. If rotation or verification fails, keep traffic blocked.

The earlier CI run [#51423381339](https://github.com/guiltythreee/Limitless/actions/runs/51423381339) passed on commit `56607d76d3eabf391e8de608d9acacdecba3eba9` (not the current PR head). Its disposable PostgreSQL restore rehearsal used a data-only dump of both `public.user_progress` and `public.cloud_sync_control`, changed the live fixture, truncated and restored those tables, verified that the snapshot revision and old database generation had both been rewound, rotated the generation through a privileged SQL session, and confirmed that an old-generation CAS returned `generation-conflict` at the same integer revision. That earlier run passed 51 pgTAP assertions and the real two-browser/two-account local Supabase acceptance test.

The pgTAP plan was subsequently expanded to 58 assertions, including SECURITY DEFINER/search_path and generation-reader permission checks. At the preceding implementation head `9b43e346290672cd030d49aee4bcf351caf59599`, workflow run [#51432260114](https://github.com/guiltythreee/Limitless/actions/runs/51432260114) had both `test` and `browser-acceptance` jobs queued; the 58-assertion suite and client recovery regressions were therefore **not** verified on that head. Later changes added regressions for failed recovery-journal writes and signed-out guest edits at `2be9a27e560c35ed20c023e386f052e6fbc11c5a`, followed by an atomic paused-clear journal failure regression at `d5bdeff4f2eb932e4de41c30ffd68b7ba2ab6067`. The current PR head is `3d5d6e053dfad0ff94d367b4080a18db5cf61eec`; exact-head workflow run [#51435095045](https://github.com/guiltythreee/Limitless/actions/runs/51435095045) has both `test` and `browser-acceptance` jobs queued. Neither job has started, so the 58-assertion suite and latest client recovery regressions have **not** passed on the current PR head. Do not treat the earlier 51-assertion result as evidence for the expanded suite or current source.

This is evidence for the database-level dump/restore and generation-rotation sequence in a disposable PostgreSQL environment. It does **not** exercise an external traffic gate, Supabase-managed PITR, the live project's backup configuration/retention, or the production restore operator procedure. Those remain unverified. The client fetches the current row revision before presenting the restore conflict, allowing the user to choose the cloud version or a local replacement against the new generation.

Until the external traffic-gate procedure is independently exercised, the live project's backup/PITR coverage is confirmed, and independent human review passes, do not claim production backup/restore compatibility or resume sync after a production restore.

## 3a. Emergency sync pause and resume

The singleton control row is also an operator-only emergency write gate. Use a
privileged database session; browser roles cannot update this table. These
commands serialize with in-flight CAS calls because each CAS holds a shared
row lock on `cloud_sync_control`.

To pause new cloud writes:

```sql
UPDATE public.cloud_sync_control
   SET enabled = false,
       generation = gen_random_uuid(),
       rotated_at = now()
 WHERE singleton = true
RETURNING generation, enabled, rotated_at;
```

Verify exactly one row is returned and `enabled = false`. The update waits for
any CAS transaction already holding the row lock; after it commits, subsequent
CAS calls fail with `generation-conflict`. The authenticated generation reader
reports the disabled state and the client retains its outbox.

To resume after the incident is understood and the release owner authorizes it,
rotate again while setting the fence enabled:

```sql
UPDATE public.cloud_sync_control
   SET generation = gen_random_uuid(),
       enabled = true,
       rotated_at = now()
 WHERE singleton = true
RETURNING generation, enabled, rotated_at;
```

Verify exactly one row is returned and `enabled = true`. Record the new
generation outside the database. Rotating on resume is mandatory: it prevents
outboxes created before or during the pause from silently replaying. Those
outboxes become explicit conflicts and require the user's local/cloud choice.
If either update returns no row, more than one row, or an unexpected state,
leave the external traffic gate closed and investigate.

This database switch stops CAS writes; it does not block all application/API
traffic and is **not** a substitute for the external traffic gate required
during a database restore. Never use these commands against production without
the approved incident/release authorization and an independently verified
operator procedure.

## 4. Synthetic acceptance test

Use two independent browser profiles signed into one disposable test account and one approved synthetic progress key. Do not use Bookkeys or Lectern keys.

1. Start both profiles from the same cloud value at revision R.
2. Take profile A offline and edit the key. Confirm its outbox retains the value with base revision R.
3. While A remains offline, edit the same key in profile B. Confirm the RPC commits revision R+1.
4. Reconnect A. Confirm it receives a conflict, retains its local value, and does not overwrite B's cloud value.
5. On A, choose **Use cloud version** and verify the latest B value is adopted.
6. Repeat with a fresh synthetic key and choose **Keep this device's version**. Verify the explicit choice writes against the latest revision.
7. Repeat the offline/online race with A queuing a deletion and B writing a newer value. Confirm A's stale tombstone cannot delete B's value.
8. Confirm account switching does not replay A's pending data into another account.
9. Check the conflict panel with keyboard navigation and a narrow viewport.
10. Remove only the synthetic test records/account through the normal test cleanup path, if one exists. Never run broad table deletes.

Record the tested commit, browser versions, synthetic key, observed revisions and pass/fail outcomes. Redact account identifiers and secrets.

## 5. Stop conditions

Stop if:
- the RPC signature, SECURITY DEFINER/search_path or grants are wrong;
- browser roles retain direct table write privileges, or anon/PUBLIC can execute the RPC;
- the function owner cannot perform the required writes under the table's RLS configuration;
- a stale write or tombstone replaces a newer cloud value;
- either conflict choice loses the other version or clears a newer edit;
- the client reports success without a committed revision;
- a restored database can accept a pre-restore outbox without a recovery fence; or
- an RPC/quota/account-switch failure discards the local outbox.

If client deployment fails after migration, restore a compatible client. Do not re-enable unconditional browser writes as a workaround. Any database rollback must be separately reviewed; do not drop revisions or restore direct DML grants casually.

## Sign-off

- [ ] All three ordered migrations applied to the intended Supabase project with the external traffic gate closed throughout.
- [ ] Server-side allowlist exactly matches the browser sync registry plus the documented dynamic Codeforces-note prefix; local-only Bookkeys/Lectern namespaces remain excluded.
- [ ] Revision column/constraint and RPC security/grants verified.
- [ ] Function-owner privileges and RLS context verified.
- [ ] Direct browser table writes denied.
- [ ] CAS client deployed at the reviewed commit.
- [ ] Synthetic two-browser stale-write and both resolution paths passed.
- [ ] Stale tombstone and account-isolation tests passed.
- [ ] Conflict UI keyboard and narrow-viewport checks passed.
- [ ] Disposable PostgreSQL dump/restore rehearsal and post-restore generation rotation passed on the reviewed head.
- [ ] External application/API traffic gate has been independently exercised and verified to remain closed through restore, rotation and validation.
- [ ] Supabase-managed backup/PITR coverage, retention and restore procedure have been confirmed for the intended project.
- [ ] Active legacy-client population and coordinated CAS-compatible client cutover have been assessed.
- [ ] One deployed progress write verified.

Until these checks pass, keep PR #1281 draft/unmerged and describe CAS as implemented but not production-active.

## Restore-generation fence (added 23 December 2026)

The CAS protocol now carries a server-issued restore generation in every durable
client outbox row and every CAS RPC call. The database stores the active generation
in the singleton `public.cloud_sync_control` table, separate from per-record
integer revisions. The RPC takes a shared lock on this row and returns
`generation-conflict` without writing if the supplied generation is missing,
disabled, or stale. The authenticated read RPC is
`public.get_cloud_sync_generation()`; browser roles cannot update the control
table or rotate the generation.

**Restore procedure — mandatory external traffic gate:** before any database
restore, block application writes and CAS/API traffic outside the database and
keep that gate closed throughout restore and verification. A generation stored
inside the restored database is itself restored and is not a safe signal. After
the restore, while the external gate remains closed, rotate the generation using
a privileged SQL session:

```sql
UPDATE public.cloud_sync_control
   SET generation = gen_random_uuid(),
       enabled = true,
       rotated_at = now()
 WHERE singleton = true
RETURNING generation, enabled, rotated_at;
```

Verify exactly one row is returned, `enabled = true`, and the new generation is
different from the pre-restore value recorded outside the restored database.
Only then reopen the external application/API traffic gate. Old offline outboxes
carry the previous generation and become explicit conflicts; they cannot be
silently replayed even if their integer revision matches a restored row. If the
rotation or verification cannot be completed, keep traffic blocked. Never
manually rewrite client outboxes or adopt a generation from the restored backup.

The migration and client changes have not been applied to any production
project. The exact-head disposable PostgreSQL dump/restore rehearsal passed in
CI run [#51423381339](https://github.com/guiltythreee/Limitless/actions/runs/51423381339) on commit `56607d76d3eabf391e8de608d9acacdecba3eba9`.
External traffic-gate operation, Supabase-managed PITR/backup coverage and the
live restore procedure remain unverified; independent human review is also
required before production authorization.


## Current-main safety correction — 26 December 2026

- The restore-generation control row is now **disabled by default** in both the fresh-install schema and the ordered upgrade migration. Applying the migration does not activate cloud sync.
- The disposable two-browser CI harness explicitly enables the fence only inside its ephemeral local Supabase database. The pgTAP fixture enables it only for the test transaction.
- Production activation remains a separate operator action after backup/PITR restore evidence, a closed traffic-gate rehearsal, active-client compatibility review and explicit authorization. After any production restore, keep traffic closed, rotate the generation, verify the new generation, then enable the fence and reopen traffic.
- Migration files use standard 14-digit Supabase timestamp prefixes. The upgrade order remains revision/CAS, allowlist/RLS, then restore-generation fencing.
- Current reconciliation PR: #1614. Exact-head Node, disposable PostgreSQL/pgTAP, local two-browser acceptance and cross-workflow validation are pending. No production migration, database write, sync activation or deployment has occurred.
