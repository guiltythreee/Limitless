-- Limitless initial Supabase schema. Run once in Supabase Dashboard > SQL Editor.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text, avatar_url text,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
drop policy if exists "Users can read their own profile" on public.profiles;
create policy "Users can read their own profile" on public.profiles for select to authenticated using ((select auth.uid()) = id);
drop policy if exists "Users can create their own profile" on public.profiles;
create policy "Users can create their own profile" on public.profiles for insert to authenticated with check ((select auth.uid()) = id);
drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile" on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = '' as $$
begin insert into public.profiles (id, display_name) values (new.id, nullif(new.raw_user_meta_data ->> 'display_name', '')) on conflict (id) do nothing; return new; end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();
create or replace function public.set_updated_at() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end; $$;
drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at before update on public.profiles for each row execute procedure public.set_updated_at();


-- Per-user cloud mirror for first-party module progress. Values remain strings
-- so existing localStorage formats can be restored without schema conversion.
create table if not exists public.user_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  storage_key text not null check (char_length(storage_key) between 1 and 512),
  value_text text,
  is_deleted boolean not null default false,
  updated_at timestamptz not null default now(),
  revision bigint not null default 1,
  primary key (user_id, storage_key),
  constraint user_progress_value_state check (
    (is_deleted = true and value_text is null) or
    (is_deleted = false and value_text is not null)
  )
);
alter table public.user_progress enable row level security;
-- Keep the mirror's policy surface deterministic even when this schema is
-- applied over a database that already has local policies. Permissive policies
-- are OR-combined, so unknown broad SELECT policies must not survive.
do $drop_user_progress_policies$
declare
  existing_policy record;
begin
  for existing_policy in
    select policyname
      from pg_policies
     where schemaname = 'public'
       and tablename = 'user_progress'
  loop
    execute format('drop policy %I on public.user_progress', existing_policy.policyname);
  end loop;
end;
$drop_user_progress_policies$;

create policy "Users can read their own progress" on public.user_progress
  for select to authenticated using (
    (select auth.uid()) = user_id
    and (
    storage_key = any (array[
      'limitless.profile-equipment.v1',
      'limitless-lsr1-project-registry-v1',
      'limitless.global-level-notifications.v1',
      'limitless.global-activity-goal.v1',
      'limitless.competition.regional-qualification.v1',
      'limitless.competition.linked-accounts.v1',
      'limitless.competition.codeforces-learning.v1',
      'limitless.competition.codeforces-learning-accounts.v1',
      'limitless-competitive-programming-lsr1-v1',
      'limitless.competition.codeforces-problemset.v2',
      'limitless.competition.codeforces-mistake-tags.v1',
      'limitless.competition.codeforces-notes.v1',
      'limitless.competition.codeforces-shelf-snapshot.v1',
      'limitless.competition.codeforces-replacement-snapshot.v1',
      'limitless.codeforces.virtual-contests.v1',
      'limitless.math.v1.runs',
      'limitless.math.v1.attempts',
      'limitless.math.v1.prefs',
      'limitless.math.v1.meta',
      'limitless.math.v1.profile',
      'limitless-math-lsr1-v1',
      'hc3-progress-v1',
      'hc3-progress-v2',
      'hc3-progress-v3',
      'limitless.reward.probability-activated-at.v1',
      'limitless.quant.career-track.v1',
      'mm-mt200-v1',
      'mm-mt200-practice-v1',
      'mm-mt201-v1',
      'mm-mt202-v1',
      'mm-mt203-v1',
      'mm-degree-planner-v1',
      'mm-mt201-drafts-v1',
      'mm-mt202-drafts-v1',
      'mm-mt203-drafts-v1',
      'mm-theme-v1',
      'limitless.study.mistake-classifications.v1'
    ]::text[])
    or (storage_key like 'limitless.competition.codeforces-note.v1.%'
        and char_length(storage_key) > char_length('limitless.competition.codeforces-note.v1.'))
  )
  );

-- Server-side privacy boundary: reject Bookkeys and Lectern data even from
-- older clients that still include these keys in a cloud-sync upsert. Returning
-- NULL from a BEFORE trigger skips only that row, allowing unrelated approved
-- progress in the same batch to be written.
create or replace function public.block_local_only_book_data_progress()
returns trigger language plpgsql set search_path = '' as $$
begin
  if new.storage_key like 'bookkeys:%'
    or new.storage_key like 'bookkeys-lsr1-%'
    or new.storage_key like 'limitless.bookTracker.%'
    or new.storage_key like 'limitless.lectern.%' then
    return null;
  end if;
  if tg_op = 'UPDATE' and (
       old.storage_key like 'bookkeys:%'
    or old.storage_key like 'bookkeys-lsr1-%'
    or old.storage_key like 'limitless.bookTracker.%'
    or old.storage_key like 'limitless.lectern.%'
  ) then
    return null;
  end if;
  return new;
end;
$$;
drop trigger if exists user_progress_block_local_only_book_data on public.user_progress;
create trigger user_progress_block_local_only_book_data
  before insert or update on public.user_progress
  for each row execute function public.block_local_only_book_data_progress();

create or replace function public.set_user_progress_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end; $$;
drop trigger if exists user_progress_set_updated_at on public.user_progress;
create trigger user_progress_set_updated_at before update on public.user_progress
  for each row execute procedure public.set_user_progress_updated_at();


-- Revision-aware writes are also included in the fresh-install schema.
-- Cross-device optimistic concurrency for the existing user_progress mirror.
-- Apply this migration before deploying the CAS-enabled browser adapter.
-- Existing rows are preserved and start at revision 1.

alter table public.user_progress
  add column if not exists revision bigint not null default 1;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'user_progress_revision_positive'
      and conrelid = 'public.user_progress'::regclass
  ) then
    alter table public.user_progress
      add constraint user_progress_revision_positive check (revision >= 1);
  end if;
end;
$$;


create or replace function public.compare_and_set_user_progress(
  p_user_id uuid,
  p_storage_key text,
  p_value_text text,
  p_is_deleted boolean,
  p_expected_revision bigint
)
returns table (
  outcome text,
  revision bigint,
  value_text text,
  is_deleted boolean,
  updated_at timestamptz
)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_row public.user_progress%rowtype;
begin
  if v_user_id is null then
    raise exception 'Authentication is required'
      using errcode = '28000';
  end if;

  if p_user_id is distinct from v_user_id then
    raise exception 'The requested account does not match the authenticated user'
      using errcode = '42501';
  end if;

  if p_storage_key is null or char_length(p_storage_key) < 1
     or char_length(p_storage_key) > 512 then
    raise exception 'Invalid storage key'
      using errcode = '22023';
  end if;

  if p_expected_revision is not null and p_expected_revision < 1 then
    raise exception 'Invalid expected revision'
      using errcode = '22023';
  end if;

  if p_is_deleted is null
     or (p_is_deleted and p_value_text is not null)
     or (not p_is_deleted and p_value_text is null) then
    raise exception 'Invalid progress value/tombstone state'
      using errcode = '22023';
  end if;

  if not (
    p_storage_key = any (array[
      'limitless.profile-equipment.v1',
      'limitless-lsr1-project-registry-v1',
      'limitless.global-level-notifications.v1',
      'limitless.global-activity-goal.v1',
      'limitless.competition.regional-qualification.v1',
      'limitless.competition.linked-accounts.v1',
      'limitless.competition.codeforces-learning.v1',
      'limitless.competition.codeforces-learning-accounts.v1',
      'limitless-competitive-programming-lsr1-v1',
      'limitless.competition.codeforces-problemset.v2',
      'limitless.competition.codeforces-mistake-tags.v1',
      'limitless.competition.codeforces-notes.v1',
      'limitless.competition.codeforces-shelf-snapshot.v1',
      'limitless.competition.codeforces-replacement-snapshot.v1',
      'limitless.codeforces.virtual-contests.v1',
      'limitless.math.v1.runs',
      'limitless.math.v1.attempts',
      'limitless.math.v1.prefs',
      'limitless.math.v1.meta',
      'limitless.math.v1.profile',
      'limitless-math-lsr1-v1',
      'hc3-progress-v1',
      'hc3-progress-v2',
      'hc3-progress-v3',
      'limitless.reward.probability-activated-at.v1',
      'limitless.quant.career-track.v1',
      'mm-mt200-v1',
      'mm-mt200-practice-v1',
      'mm-mt201-v1',
      'mm-mt202-v1',
      'mm-mt203-v1',
      'mm-degree-planner-v1',
      'mm-mt201-drafts-v1',
      'mm-mt202-drafts-v1',
      'mm-mt203-drafts-v1',
      'mm-theme-v1',
      'limitless.study.mistake-classifications.v1'
    ]::text[])
    or (p_storage_key like 'limitless.competition.codeforces-note.v1.%'
        and char_length(p_storage_key) > char_length('limitless.competition.codeforces-note.v1.'))
  ) then
    raise exception 'Storage key is not registered for cloud sync'
      using errcode = '22023';
  end if;

  if p_storage_key like 'bookkeys:%'
     or p_storage_key like 'bookkeys-lsr1-%'
     or p_storage_key like 'limitless.bookTracker.%'
     or p_storage_key like 'limitless.lectern.%' then
    raise exception 'This storage namespace is device-local'
      using errcode = '22023';
  end if;

  if p_expected_revision is null then
    insert into public.user_progress (
      user_id, storage_key, value_text, is_deleted, revision
    ) values (
      v_user_id, p_storage_key, p_value_text, p_is_deleted, 1
    )
    on conflict (user_id, storage_key) do nothing
    returning * into v_row;
  else
    update public.user_progress as up
       set value_text = p_value_text,
           is_deleted = p_is_deleted,
           revision = up.revision + 1
     where up.user_id = v_user_id
       and up.storage_key = p_storage_key
       and up.revision = p_expected_revision
    returning up.* into v_row;
  end if;

  if found then
    return query select
      'applied'::text, v_row.revision, v_row.value_text,
      v_row.is_deleted, v_row.updated_at;
    return;
  end if;

  select * into v_row
    from public.user_progress as up
   where up.user_id = v_user_id
     and up.storage_key = p_storage_key;

  if found then
    return query select
      'conflict'::text, v_row.revision, v_row.value_text,
      v_row.is_deleted, v_row.updated_at;
  else
    return query select
      'conflict'::text, null::bigint, null::text,
      null::boolean, null::timestamptz;
  end if;
end;
$$;

-- All browser writes must pass through the revision check. The SECURITY
-- DEFINER RPC validates auth.uid() itself; direct PostgREST writes are denied.
revoke all on table public.user_progress from public, anon, authenticated;
grant select on public.user_progress to authenticated;
revoke all on function public.compare_and_set_user_progress(uuid, text, text, boolean, bigint) from public;
revoke all on function public.compare_and_set_user_progress(uuid, text, text, boolean, bigint) from anon;
grant execute on function public.compare_and_set_user_progress(uuid, text, text, boolean, bigint) to authenticated;


-- Restore-generation fence (kept in sync with the additive migration).
-- Add a restore-generation fence to the reviewed cloud-sync CAS boundary.
-- This prevents direct authenticated RPC callers from turning user_progress
-- into a generic cloud bucket for unknown or explicitly local-only keys.
-- Keep the list aligned with docs/CLOUD_SYNC_STORAGE_REGISTRY.md and
-- supabase/cloud-sync.js. Existing rows are preserved and are not rewritten.

-- Fresh-install schema keeps the legacy overload inert for compatibility with
-- schema re-application; only the six-argument fenced RPC is executable.
revoke all on function public.compare_and_set_user_progress(uuid, text, text, boolean, bigint) from public, anon, authenticated;

-- Fresh-install generation control is independent of progress row revisions.
create table if not exists public.cloud_sync_control (
  singleton boolean primary key default true check (singleton),
  generation uuid not null default gen_random_uuid(),
  enabled boolean not null default false,
  rotated_at timestamptz not null default now()
);
insert into public.cloud_sync_control (singleton) values (true)
on conflict (singleton) do nothing;
revoke all on public.cloud_sync_control from public, anon, authenticated;

create or replace function public.get_cloud_sync_generation()
returns table (generation uuid, enabled boolean)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
begin
  if v_user_id is null then
    raise exception 'Authentication is required' using errcode = '28000';
  end if;
  return query select c.generation, c.enabled
    from public.cloud_sync_control as c where c.singleton = true;
end;
$$;
revoke all on function public.get_cloud_sync_generation() from public, anon;
grant execute on function public.get_cloud_sync_generation() to authenticated;

create or replace function public.compare_and_set_user_progress(
  p_user_id uuid,
  p_storage_key text,
  p_value_text text,
  p_is_deleted boolean,
  p_expected_revision bigint,
  p_expected_generation uuid
)
returns table (
  outcome text,
  revision bigint,
  value_text text,
  is_deleted boolean,
  updated_at timestamptz
)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_row public.user_progress%rowtype;
  v_generation uuid;
  v_enabled boolean;
begin
  if v_user_id is null then
    raise exception 'Authentication is required'
      using errcode = '28000';
  end if;

  if p_user_id is distinct from v_user_id then
    raise exception 'The requested account does not match the authenticated user'
      using errcode = '42501';
  end if;

  -- FOR SHARE serializes a CAS against an operator generation rotation.
  select c.generation, c.enabled into v_generation, v_enabled
    from public.cloud_sync_control as c
   where c.singleton = true
   for share;
  if not found or not v_enabled or p_expected_generation is null
     or p_expected_generation is distinct from v_generation then
    return query select 'generation-conflict'::text, null::bigint, null::text,
      null::boolean, null::timestamptz;
    return;
  end if;

  if p_storage_key is null or char_length(p_storage_key) < 1
     or char_length(p_storage_key) > 512 then
    raise exception 'Invalid storage key'
      using errcode = '22023';
  end if;

  if p_expected_revision is not null and p_expected_revision < 1 then
    raise exception 'Invalid expected revision'
      using errcode = '22023';
  end if;

  if p_is_deleted is null
     or (p_is_deleted and p_value_text is not null)
     or (not p_is_deleted and p_value_text is null) then
    raise exception 'Invalid progress value/tombstone state'
      using errcode = '22023';
  end if;

  if not (
    p_storage_key = any (array[
      'limitless.profile-equipment.v1',
      'limitless-lsr1-project-registry-v1',
      'limitless.global-level-notifications.v1',
      'limitless.global-activity-goal.v1',
      'limitless.competition.regional-qualification.v1',
      'limitless.competition.linked-accounts.v1',
      'limitless.competition.codeforces-learning.v1',
      'limitless.competition.codeforces-learning-accounts.v1',
      'limitless-competitive-programming-lsr1-v1',
      'limitless.competition.codeforces-problemset.v2',
      'limitless.competition.codeforces-mistake-tags.v1',
      'limitless.competition.codeforces-notes.v1',
      'limitless.competition.codeforces-shelf-snapshot.v1',
      'limitless.competition.codeforces-replacement-snapshot.v1',
      'limitless.codeforces.virtual-contests.v1',
      'limitless.math.v1.runs',
      'limitless.math.v1.attempts',
      'limitless.math.v1.prefs',
      'limitless.math.v1.meta',
      'limitless.math.v1.profile',
      'limitless-math-lsr1-v1',
      'hc3-progress-v1',
      'hc3-progress-v2',
      'hc3-progress-v3',
      'limitless.reward.probability-activated-at.v1',
      'limitless.quant.career-track.v1',
      'mm-mt200-v1',
      'mm-mt200-practice-v1',
      'mm-mt201-v1',
      'mm-mt202-v1',
      'mm-mt203-v1',
      'mm-degree-planner-v1',
      'mm-mt201-drafts-v1',
      'mm-mt202-drafts-v1',
      'mm-mt203-drafts-v1',
      'mm-theme-v1',
      'limitless.study.mistake-classifications.v1'
    ]::text[])
    or (p_storage_key like 'limitless.competition.codeforces-note.v1.%'
        and char_length(p_storage_key) > char_length('limitless.competition.codeforces-note.v1.'))
  ) then
    raise exception 'Storage key is not registered for cloud sync'
      using errcode = '22023';
  end if;

  if p_storage_key like 'bookkeys:%'
     or p_storage_key like 'bookkeys-lsr1-%'
     or p_storage_key like 'limitless.bookTracker.%'
     or p_storage_key like 'limitless.lectern.%' then
    raise exception 'This storage namespace is device-local'
      using errcode = '22023';
  end if;

  if p_expected_revision is null then
    insert into public.user_progress (
      user_id, storage_key, value_text, is_deleted, revision
    ) values (
      v_user_id, p_storage_key, p_value_text, p_is_deleted, 1
    )
    on conflict (user_id, storage_key) do nothing
    returning * into v_row;
  else
    update public.user_progress as up
       set value_text = p_value_text,
           is_deleted = p_is_deleted,
           revision = up.revision + 1
     where up.user_id = v_user_id
       and up.storage_key = p_storage_key
       and up.revision = p_expected_revision
    returning up.* into v_row;
  end if;

  if found then
    return query select
      'applied'::text, v_row.revision, v_row.value_text,
      v_row.is_deleted, v_row.updated_at;
    return;
  end if;

  select * into v_row
    from public.user_progress as up
   where up.user_id = v_user_id
     and up.storage_key = p_storage_key;

  if found then
    return query select
      'conflict'::text, v_row.revision, v_row.value_text,
      v_row.is_deleted, v_row.updated_at;
  else
    return query select
      'conflict'::text, null::bigint, null::text,
      null::boolean, null::timestamptz;
  end if;
end;
$$;

ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;

-- PostgreSQL combines permissive policies with OR. Remove every pre-existing
-- policy on this mirror, including unknown legacy SELECT policies, before
-- installing the single reviewed allowlist policy below.
do $drop_user_progress_policies$
declare
  existing_policy record;
begin
  for existing_policy in
    select policyname
      from pg_policies
     where schemaname = 'public'
       and tablename = 'user_progress'
  loop
    execute format('drop policy %I on public.user_progress', existing_policy.policyname);
  end loop;
end;
$drop_user_progress_policies$;

create policy "Users can read their own progress" on public.user_progress
  for select to authenticated using (
    (select auth.uid()) = user_id
    and (
    storage_key = any (array[
      'limitless.profile-equipment.v1',
      'limitless-lsr1-project-registry-v1',
      'limitless.global-level-notifications.v1',
      'limitless.global-activity-goal.v1',
      'limitless.competition.regional-qualification.v1',
      'limitless.competition.linked-accounts.v1',
      'limitless.competition.codeforces-learning.v1',
      'limitless.competition.codeforces-learning-accounts.v1',
      'limitless-competitive-programming-lsr1-v1',
      'limitless.competition.codeforces-problemset.v2',
      'limitless.competition.codeforces-mistake-tags.v1',
      'limitless.competition.codeforces-notes.v1',
      'limitless.competition.codeforces-shelf-snapshot.v1',
      'limitless.competition.codeforces-replacement-snapshot.v1',
      'limitless.codeforces.virtual-contests.v1',
      'limitless.math.v1.runs',
      'limitless.math.v1.attempts',
      'limitless.math.v1.prefs',
      'limitless.math.v1.meta',
      'limitless.math.v1.profile',
      'limitless-math-lsr1-v1',
      'hc3-progress-v1',
      'hc3-progress-v2',
      'hc3-progress-v3',
      'limitless.reward.probability-activated-at.v1',
      'limitless.quant.career-track.v1',
      'mm-mt200-v1',
      'mm-mt200-practice-v1',
      'mm-mt201-v1',
      'mm-mt202-v1',
      'mm-mt203-v1',
      'mm-degree-planner-v1',
      'mm-mt201-drafts-v1',
      'mm-mt202-drafts-v1',
      'mm-mt203-drafts-v1',
      'mm-theme-v1',
      'limitless.study.mistake-classifications.v1'
    ]::text[])
    or (storage_key like 'limitless.competition.codeforces-note.v1.%'
        and char_length(storage_key) > char_length('limitless.competition.codeforces-note.v1.'))
  )
  );

-- CREATE OR REPLACE preserves the existing function ACL. Reassert the intended
-- browser execution boundary so reruns and manually-created installs agree.
revoke all on function public.compare_and_set_user_progress(uuid, text, text, boolean, bigint, uuid) from public;
revoke all on function public.compare_and_set_user_progress(uuid, text, text, boolean, bigint, uuid) from anon;
grant execute on function public.compare_and_set_user_progress(uuid, text, text, boolean, bigint, uuid) to authenticated;


-- Restore recovery is deliberately an operator-only SQL action. After a restore,
-- keep the external application/API traffic gate closed, rotate this value, verify
-- it through get_cloud_sync_generation, then reopen traffic. Never rely on a
-- generation value restored from the same database backup.
