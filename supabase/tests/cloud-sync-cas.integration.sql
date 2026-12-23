\set ON_ERROR_STOP on

-- Disposable PostgreSQL integration harness for the production Supabase schema.
-- The workflow runs this only against an empty, ephemeral database.
create role anon nologin;
create role authenticated nologin;
create schema auth;
create table auth.users (
  id uuid primary key,
  raw_user_meta_data jsonb not null default '{}'::jsonb
);
-- The production schema declares user_progress.user_id as an auth.users FK.
-- Seed both isolated identities before creating user_progress or its legacy row.
insert into auth.users (id) values
  ('11111111-1111-4111-8111-111111111111'),
  ('22222222-2222-4222-8222-222222222222');
create function auth.uid()
returns uuid
language sql
stable
as $$
  select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid
$$;
grant usage on schema auth to anon, authenticated;
grant execute on function auth.uid() to anon, authenticated;

\ir ../schema.sql

-- Seed one pre-existing unregistered row before reapplying the additive
-- migrations. The migrations must preserve it byte-for-byte.
insert into public.user_progress (user_id, storage_key, value_text, is_deleted)
values ('11111111-1111-4111-8111-111111111111', 'legacy-unregistered-v1', 'preserve-this-row', false);

\ir ../migrations/20261219_user_progress_compare_and_set.sql
\ir ../migrations/20261223_enforce_cloud_sync_storage_allowlist.sql

do $$
declare
  legacy_value text;
begin
  select value_text into legacy_value
    from public.user_progress
   where user_id = '11111111-1111-4111-8111-111111111111'
     and storage_key = 'legacy-unregistered-v1';
  if legacy_value is distinct from 'preserve-this-row' then
    raise exception 'The additive migrations changed or removed a legacy row';
  end if;

  if has_table_privilege('authenticated', 'public.user_progress', 'SELECT') is not true
     or has_table_privilege('authenticated', 'public.user_progress', 'INSERT')
     or has_table_privilege('authenticated', 'public.user_progress', 'UPDATE')
     or has_table_privilege('authenticated', 'public.user_progress', 'DELETE') then
    raise exception 'Authenticated table grants do not match the read-only contract';
  end if;

  if has_table_privilege('anon', 'public.user_progress', 'SELECT')
     or has_table_privilege('anon', 'public.user_progress', 'INSERT')
     or has_table_privilege('anon', 'public.user_progress', 'UPDATE')
     or has_table_privilege('anon', 'public.user_progress', 'DELETE') then
    raise exception 'Anonymous table grants must all be denied';
  end if;

  if not has_function_privilege('authenticated',
      'public.compare_and_set_user_progress(uuid,text,text,boolean,bigint)', 'EXECUTE')
     or has_function_privilege('anon',
      'public.compare_and_set_user_progress(uuid,text,text,boolean,bigint)', 'EXECUTE')
     or exists (
       select 1
         from pg_proc p
         cross join lateral aclexplode(coalesce(p.proacl, acldefault('f', p.proowner))) acl
        where p.oid = 'public.compare_and_set_user_progress(uuid,text,text,boolean,bigint)'::regprocedure
          and acl.grantee = 0
          and acl.privilege_type = 'EXECUTE'
     ) then
    raise exception 'CAS function execution grants are not restricted to authenticated users';
  end if;
end;
$$;

-- An authenticated user can create and advance only their own registered rows.
set role authenticated;
select set_config('request.jwt.claim.sub', '11111111-1111-4111-8111-111111111111', false);

do $$
declare
  result record;
begin
  select * into result
    from public.compare_and_set_user_progress(
      '11111111-1111-4111-8111-111111111111',
      'hc3-progress-v3',
      '{"completed":["first-device"]}',
      false,
      null
    );
  if result.outcome <> 'applied' or result.revision <> 1 then
    raise exception 'Initial CAS insert did not create revision 1';
  end if;

  select * into result
    from public.compare_and_set_user_progress(
      '11111111-1111-4111-8111-111111111111',
      'hc3-progress-v3',
      '{"completed":["second-device"]}',
      false,
      1
    );
  if result.outcome <> 'applied' or result.revision <> 2 then
    raise exception 'CAS update did not advance revision 1 to 2';
  end if;

  select * into result
    from public.compare_and_set_user_progress(
      '11111111-1111-4111-8111-111111111111',
      'hc3-progress-v3',
      '{"completed":["stale-device"]}',
      false,
      1
    );
  if result.outcome <> 'conflict'
     or result.revision <> 2
     or result.value_text <> '{"completed":["second-device"]}' then
    raise exception 'Stale CAS did not return the current cloud value as a conflict';
  end if;

  begin
    perform * from public.compare_and_set_user_progress(
      '22222222-2222-4222-8222-222222222222',
      'hc3-progress-v3',
      'cross-account',
      false,
      null
    );
    raise exception 'Cross-account CAS unexpectedly succeeded';
  exception when insufficient_privilege then
    null;
  end;

  begin
    perform * from public.compare_and_set_user_progress(
      '11111111-1111-4111-8111-111111111111',
      'not-in-registry',
      'unapproved',
      false,
      null
    );
    raise exception 'Unregistered storage key unexpectedly succeeded';
  exception when invalid_parameter_value then
    null;
  end;

  begin
    perform * from public.compare_and_set_user_progress(
      '11111111-1111-4111-8111-111111111111',
      'limitless.bookTracker.private-book',
      'device-local',
      false,
      null
    );
    raise exception 'Lectern storage key unexpectedly succeeded';
  exception when invalid_parameter_value then
    null;
  end;

  begin
    insert into public.user_progress (user_id, storage_key, value_text, is_deleted)
    values ('11111111-1111-4111-8111-111111111111', 'hc3-progress-v3-direct', 'bypass', false);
    raise exception 'Direct INSERT unexpectedly succeeded';
  exception when insufficient_privilege then
    null;
  end;

  begin
    update public.user_progress
       set value_text = 'bypass'
     where user_id = '11111111-1111-4111-8111-111111111111'
       and storage_key = 'hc3-progress-v3';
    raise exception 'Direct UPDATE unexpectedly succeeded';
  exception when insufficient_privilege then
    null;
  end;

  begin
    delete from public.user_progress
     where user_id = '11111111-1111-4111-8111-111111111111'
       and storage_key = 'hc3-progress-v3';
    raise exception 'Direct DELETE unexpectedly succeeded';
  exception when insufficient_privilege then
    null;
  end;
end;
$$;

-- RLS must hide the first user's rows from a second authenticated account.
select set_config('request.jwt.claim.sub', '22222222-2222-4222-8222-222222222222', false);
do $$
declare
  visible_rows integer;
  result record;
begin
  select count(*) into visible_rows from public.user_progress;
  if visible_rows <> 0 then
    raise exception 'RLS exposed another account''s progress rows';
  end if;

  select * into result
    from public.compare_and_set_user_progress(
      '22222222-2222-4222-8222-222222222222',
      'hc3-progress-v3',
      '{"completed":["account-two"]}',
      false,
      null
    );
  if result.outcome <> 'applied' or result.revision <> 1 then
    raise exception 'Second account could not create its own isolated row';
  end if;
end;
$$;

-- Return to the migration owner and verify the local-only legacy trigger still
-- rejects writes from pre-CAS clients without deleting unrelated rows.
reset role;
insert into public.user_progress (user_id, storage_key, value_text, is_deleted)
values ('11111111-1111-4111-8111-111111111111', 'limitless.bookTracker.legacy', 'must-not-persist', false);
do $$
begin
  if exists (
    select 1 from public.user_progress
     where user_id = '11111111-1111-4111-8111-111111111111'
       and storage_key = 'limitless.bookTracker.legacy'
  ) then
    raise exception 'The local-only Book Tracker trigger allowed a legacy write';
  end if;
end;
$$;

\echo 'PASS Supabase cloud-sync database integration: additive migrations, grants, RLS, authenticated CAS, stale conflict, allowlist rejection, device-local rejection and legacy-row preservation.'
