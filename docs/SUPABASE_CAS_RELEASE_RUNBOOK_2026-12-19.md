# Supabase cross-device CAS release runbook

**Scope:** PR #864, the existing `public.user_progress` mirror and the CAS-enabled browser adapter.

**Release status:** Not production-ready until the migration is applied and the authenticated two-device acceptance test passes. This document is an operator procedure; it does not assert that the live project has been changed.

## Rollout sequence for an empty product

The product currently has no active users, so there is no learner maintenance window or user-notification dependency. Treat this as a controlled first deployment instead:

1. Confirm the target Supabase project and preserve any existing database rows; an empty user base does not prove the database has no data.
2. Apply and verify the migration before publishing the CAS-enabled client.
3. Deploy the reviewed client immediately after the RPC is available.
4. Run the disposable two-device acceptance test before declaring cross-device sync production-ready.

The migration revokes direct `INSERT`, `UPDATE` and `DELETE` privileges on `public.user_progress` from `authenticated`; the new client writes only through the RPC. There should be no active learner tabs using the old upsert path, but do not assume that test/developer sessions or existing rows are absent. The new client fails closed when the RPC is missing and retains its outbox.

## 1. Preflight

Before running SQL:

1. Confirm PR #864 is still based on the intended current `main`, its exact-head checks are green, and the migration file matches the reviewed commit.
2. Confirm the Supabase project/ref is the intended production project. Never paste service-role keys or access tokens into GitHub, chat, browser console output, or screenshots.
3. Capture a pre-migration schema snapshot and row count; confirm the normal Supabase restore procedure is available. No learner maintenance notice is required while the product has no active users.
4. Confirm the browser client can be deployed immediately after the migration. Since there are no active users, this is a first-deployment sequencing check rather than a learner maintenance window.
5. Use a dedicated disposable test account and synthetic progress keys for all mutation tests. Never use a learner's real progress as a test fixture.

## 2. Apply the migration

In Supabase Dashboard → SQL Editor, apply the exact contents of:

`supabase/migrations/20261219_user_progress_compare_and_set.sql`

Do not manually edit the SQL during the production run. Record the project reference, migration timestamp, migration checksum/commit SHA, operator and result in the release record. Do not include credentials.

## 3. Read-only database verification

Run these queries in SQL Editor after the migration. They inspect schema and privileges; they do not mutate learner rows.

### Revision column and constraint

```sql
select
  column_name,
  data_type,
  is_nullable,
  column_default
from information_schema.columns
where table_schema = 'public'
  and table_name = 'user_progress'
  and column_name = 'revision';

select
  conname,
  pg_get_constraintdef(oid) as definition
from pg_constraint
where conrelid = 'public.user_progress'::regclass
  and conname = 'user_progress_revision_positive';
```

Expected: `revision` exists as non-null `bigint` with default `1`; the check constraint requires revision >= 1.

### RPC signature, security and execute grants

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
    'public.compare_and_set_user_progress(uuid,text,text,boolean,bigint)',
    'EXECUTE') as authenticated_can_execute,
  has_function_privilege('anon',
    'public.compare_and_set_user_progress(uuid,text,text,boolean,bigint)',
    'EXECUTE') as anon_can_execute,
  coalesce((
    select bool_or(acl.grantee = 0 and acl.privilege_type = 'EXECUTE')
    from aclexplode(coalesce(p.proacl, acldefault('f', p.proowner))) as acl
  ), false) as public_can_execute
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and p.proname = 'compare_and_set_user_progress'
  and p.oid = 'public.compare_and_set_user_progress(uuid,text,text,boolean,bigint)'::regprocedure;
```

Expected: exactly the five-argument UUID/text/text/boolean/bigint function exists; `security_definer` is true; its settings include an empty search path; authenticated execute is true; anon and public execute are false.


### SECURITY DEFINER owner and RLS execution context

The RPC performs its INSERT/UPDATE inside a SECURITY DEFINER function while row-level security is enabled on `user_progress`. Verify that the function owner can legitimately perform those writes and is not subject to an unexpected forced-RLS policy:

```sql
select
  pg_get_userbyid(p.proowner) as function_owner,
  owner_role.rolsuper as owner_is_superuser,
  owner_role.rolbypassrls as owner_bypasses_rls,
  table_owner.rolname as table_owner,
  c.relforcerowsecurity as force_row_level_security,
  has_table_privilege(pg_get_userbyid(p.proowner), c.oid, 'SELECT') as owner_can_select,
  has_table_privilege(pg_get_userbyid(p.proowner), c.oid, 'INSERT') as owner_can_insert,
  has_table_privilege(pg_get_userbyid(p.proowner), c.oid, 'UPDATE') as owner_can_update
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
join pg_class c on c.oid = 'public.user_progress'::regclass
join pg_roles owner_role on owner_role.oid = p.proowner
join pg_roles table_owner on table_owner.oid = c.relowner
where n.nspname = 'public'
  and p.proname = 'compare_and_set_user_progress'
  and p.oid = 'public.compare_and_set_user_progress(uuid,text,text,boolean,bigint)'::regprocedure;
```

Expected: the function owner has SELECT, INSERT and UPDATE privileges, and can bypass RLS either because `rolbypassrls` is true or because it owns the table while `force_row_level_security` is false. If the owner is neither an RLS-bypass role nor the non-forced table owner, stop: the RPC may fail under RLS despite having SECURITY DEFINER. Do not solve this by weakening the table's user-scoped RLS policies or granting browser write privileges; correct the function ownership/privilege configuration through a separately reviewed migration.


### Effective table privileges and direct grants

First verify the privileges each API role can actually exercise. `has_table_privilege` evaluates effective privileges, including privileges inherited through `PUBLIC` or role membership:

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
```

Expected: `authenticated_select = true`; all other columns are `false`. Stop rollout if any effective privilege differs.

Then inspect the direct grants, including grants made to `PUBLIC`:

```sql
select
  grantee,
  privilege_type
from information_schema.table_privileges
where table_schema = 'public'
  and table_name = 'user_progress'
  and grantee in ('anon', 'authenticated', 'PUBLIC')
order by grantee, privilege_type;
```

Expected: authenticated has SELECT only; anon and PUBLIC have no direct table privileges. `table_privileges` includes PUBLIC grants; the preceding `has_table_privilege` check verifies effective access as well. If either result differs, stop rollout and investigate before publishing the client.

### Existing rows remain intact

```sql
select
  count(*) as row_count,
  count(*) filter (where revision < 1 or revision is null) as invalid_revisions
from public.user_progress;
```

Expected: `invalid_revisions = 0`. Compare `row_count` against the pre-migration snapshot/count if one was captured. The migration is additive and must not delete existing rows.

## 4. Deploy and reload

1. Publish the CAS-enabled client only after the RPC and permissions are verified.
2. Confirm the deployed asset/version corresponds to the reviewed PR commit.
3. Reload the test account's browser sessions. Keep old tabs closed during the acceptance test.
4. Confirm normal cloud hydration succeeds and the sync status does not report a missing RPC or permission error.
5. Do not claim success based solely on a successful page load; verify a real RPC write and returned revision.

## 5. Disposable two-device acceptance

Use two independent browser profiles/devices signed into the same disposable account. Use a synthetic key already included in the approved sync registry, or a test fixture explicitly supported by the adapter. Do not use Bookkeys or Lectern keys.

1. Start both devices from the same cloud value at revision R.
2. Disconnect device A from the network. Change the synthetic key and confirm its durable outbox stores the local value with base revision R.
3. Keep A offline. On device B, change the same key and wait for the RPC to commit. Verify the remote revision advances to R+1 and the B value is present.
4. Reconnect A. Its stale compare-and-set must return a conflict; it must not overwrite B. Verify A still has its local value, the cloud still has B's value, and the conflict UI offers explicit local/cloud choices.
5. Choose the cloud version on A. Verify A re-fetches the latest remote row, adopts B's value and clears only the resolved pending record.
6. Repeat from a fresh synthetic key, but choose A's local version. Verify A explicitly rebases against the latest revision and successfully writes; the revision advances exactly once.
7. Test a stale deletion: A queues a delete offline, B writes a newer value, then A reconnects. The tombstone must conflict and must not delete B's value.
8. Sign out of the disposable account and verify no account-scoped pending data is replayed into another account.
9. Remove the synthetic test keys and account only through the normal, explicitly authorized test-data cleanup procedure after capturing the test result. Do not run broad table deletes.

Record browser versions, commit SHA, synthetic key names, observed revisions, expected/actual results and screenshots with account identifiers and secrets redacted.

## 6. Stop and recovery conditions

Stop rollout if any of the following occurs:

- The RPC is absent, has the wrong signature, is not SECURITY DEFINER, or its grants differ from the expected state.
- Authenticated direct table write privileges remain available, or anon/public can execute the RPC.
- Existing rows are missing or have invalid revisions.
- A stale offline write or tombstone overwrites a newer cloud value.
- A conflict choice clears a newer local edit or applies a stale cloud snapshot.
- The client reports successful sync without a committed revision.
- Local outbox data disappears after a failed RPC, quota failure or account switch.

If the client deployment fails after the migration, do not restore unconditional browser table writes as a shortcut. Keep the outbox and local data intact, restore the compatible client release, and use the reviewed database recovery procedure. Any database rollback must be separately reviewed for data preservation and security; do not drop revisions or re-enable direct writes without a tested plan.

## 7. Release sign-off

The release is complete only when all are true:

- [ ] Migration applied to the intended Supabase project.
- [ ] Revision column and constraint verified.
- [ ] RPC signature, SECURITY DEFINER/search_path and grants verified.
- [ ] SECURITY DEFINER owner privileges and RLS execution context verified.
- [ ] Direct browser table writes are revoked as intended.
- [ ] Existing row count/data preservation checked.
- [ ] CAS-enabled client deployed and exact version recorded.
- [ ] Two-device stale-write conflict test passed.
- [ ] Explicit cloud and local conflict resolutions passed.
- [ ] Stale tombstone test passed.
- [ ] Account-isolation test passed.
- [ ] No Bookkeys/Lectern data was used or transmitted.
- [ ] Production smoke check completed and release evidence recorded.

Until sign-off, PR #864 must remain draft/unmerged and the tracker must describe CAS as implemented but not production-active.
