-- Cross-device optimistic concurrency for the existing user_progress mirror.
-- Apply this migration before deploying the CAS-enabled browser adapter.
-- Existing rows are preserved and start at revision 1.

alter table public.user_progress
  add column if not exists revision bigint not null default 1;

-- The migrations are applied in order. Fail closed during the interval before
-- the allowlist migration installs the sole authenticated SELECT policy.
-- If RLS was disabled or permissive legacy policies drifted, do not expose rows.
alter table public.user_progress enable row level security;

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
-- Keep the RPC unavailable to browser clients until the following migration
-- installs the exact storage-key allowlist. The second migration grants EXECUTE
-- only after replacing this function with its allowlist-enforcing definition.
revoke all on function public.compare_and_set_user_progress(uuid, text, text, boolean, bigint) from authenticated;
