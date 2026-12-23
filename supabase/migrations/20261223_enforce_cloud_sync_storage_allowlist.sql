-- Enforce the reviewed localStorage allowlist at the database boundary.
-- This prevents direct authenticated RPC callers from turning user_progress
-- into a generic cloud bucket for unknown or explicitly local-only keys.
-- Keep the list aligned with docs/CLOUD_SYNC_STORAGE_REGISTRY.md and
-- supabase/cloud-sync.js. Existing rows are preserved and are not rewritten.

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
revoke all on function public.compare_and_set_user_progress(uuid, text, text, boolean, bigint) from public;
revoke all on function public.compare_and_set_user_progress(uuid, text, text, boolean, bigint) from anon;
grant execute on function public.compare_and_set_user_progress(uuid, text, text, boolean, bigint) to authenticated;
