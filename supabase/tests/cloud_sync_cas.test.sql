-- Database-level checks for the actual ordered CAS migrations.
-- Keep plan(35) aligned with all assertions, including dynamic-key suffix validation.
-- This exact-head run is the final pre-review verification checkpoint.
-- auth.uid() is a disposable JWT-claim shim; no production project or account is used.
BEGIN;
SET LOCAL search_path = public, extensions;
UPDATE public.cloud_sync_control SET generation = '00000000-0000-4000-8000-000000000001', enabled = true WHERE singleton = true;
SELECT plan(41);

SELECT has_column('public', 'user_progress', 'revision',
  'the first migration adds the server revision column');
SELECT ok(
  (SELECT relrowsecurity FROM pg_class WHERE oid = 'public.user_progress'::regclass),
  'the upgrade migration explicitly enables row-level security on the mirror'
);
SELECT ok(
  EXISTS (SELECT 1 FROM pg_constraint
    WHERE conrelid = 'public.user_progress'::regclass
      AND conname = 'user_progress_revision_positive'),
  'the revision column rejects non-positive values'
);
SELECT ok(
  (SELECT prosecdef FROM pg_proc WHERE oid = 'public.compare_and_set_user_progress(uuid,text,text,boolean,bigint,uuid)'::regprocedure),
  'the CAS RPC is SECURITY DEFINER'
);
SELECT ok(
  EXISTS (
    SELECT 1
    FROM pg_proc p, unnest(p.proconfig) AS setting
    WHERE p.oid = 'public.compare_and_set_user_progress(uuid,text,text,boolean,bigint,uuid)'::regprocedure
      AND setting = 'search_path=""'
  ),
  'the SECURITY DEFINER RPC pins an empty search_path'
);
SELECT ok(
  EXISTS (
    SELECT 1
    FROM pg_proc p
    JOIN pg_roles r ON r.oid = p.proowner
    WHERE p.oid = 'public.compare_and_set_user_progress(uuid,text,text,boolean,bigint,uuid)'::regprocedure
      AND (r.rolsuper OR r.rolbypassrls)
  ),
  'the function owner can perform the protected table operations despite RLS'
);
SELECT ok(has_table_privilege('authenticated', 'public.user_progress', 'SELECT'),
  'authenticated retains SELECT on the mirror');
SELECT ok(NOT has_table_privilege('authenticated', 'public.user_progress', 'INSERT'),
  'authenticated cannot INSERT directly');
SELECT ok(NOT has_table_privilege('authenticated', 'public.user_progress', 'UPDATE'),
  'authenticated cannot UPDATE directly');
SELECT ok(NOT has_table_privilege('authenticated', 'public.user_progress', 'DELETE'),
  'authenticated cannot DELETE directly');
SELECT ok(has_function_privilege('authenticated',
  'public.compare_and_set_user_progress(uuid,text,text,boolean,bigint,uuid)', 'EXECUTE'),
  'authenticated can execute the CAS RPC');
SELECT ok(NOT has_function_privilege('anon',
  'public.compare_and_set_user_progress(uuid,text,text,boolean,bigint,uuid)', 'EXECUTE'),
  'anon cannot execute the CAS RPC');
SELECT ok(
  NOT EXISTS (
    SELECT 1
    FROM pg_proc p
    CROSS JOIN LATERAL aclexplode(coalesce(p.proacl, acldefault('f', p.proowner))) acl
    WHERE p.oid = 'public.compare_and_set_user_progress(uuid,text,text,boolean,bigint,uuid)'::regprocedure
      AND acl.grantee = 0
      AND acl.privilege_type = 'EXECUTE'
  ),
  'PUBLIC cannot execute the CAS RPC'
);

SELECT is(
  (SELECT count(*) FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'user_progress'),
  1::bigint,
  'the upgrade removes unknown permissive policies and leaves one reviewed SELECT policy'
);

SET LOCAL ROLE authenticated;
SET LOCAL request.jwt.claim.sub = '00000000-0000-0000-0000-000000000001';

SELECT is((SELECT count(*) FROM public.user_progress), 1::bigint,
  'RLS exposes only approved cloud-sync rows for the authenticated account');
SELECT is((SELECT count(*) FROM public.user_progress WHERE storage_key = 'limitless.lectern.private'), 0::bigint,
  'RLS hides legacy Lectern rows from cloud clients');
SELECT is((SELECT count(*) FROM public.user_progress WHERE storage_key = 'bookkeys:private'), 0::bigint,
  'RLS hides legacy Bookkeys rows from cloud clients');

SELECT results_eq(
  $$SELECT outcome, revision FROM public.compare_and_set_user_progress(
    '00000000-0000-0000-0000-000000000001', 'hc3-progress-v3', '{"version":2}', false, 1
  , '00000000-0000-4000-8000-000000000001')$$,
  $$VALUES ('applied'::text, 2::bigint)$$,
  'a write against the current revision is applied and increments the revision'
);

SELECT results_eq(
  $$SELECT outcome, revision, value_text FROM public.compare_and_set_user_progress(
    '00000000-0000-0000-0000-000000000001', 'hc3-progress-v3', '{"version":3}', false, 1
  , '00000000-0000-4000-8000-000000000001')$$,
  $$VALUES ('conflict'::text, 2::bigint, '{"version":2}'::text)$$,
  'a stale write returns the current value without overwriting it'
);

SELECT results_eq(
  $$SELECT outcome, revision, is_deleted FROM public.compare_and_set_user_progress(
    '00000000-0000-0000-0000-000000000001', 'hc3-progress-v3', NULL, true, 2
  , '00000000-0000-4000-8000-000000000001')$$,
  $$VALUES ('applied'::text, 3::bigint, true)$$,
  'a current tombstone is applied as the next revision'
);

SELECT results_eq(
  $$SELECT outcome FROM public.compare_and_set_user_progress(
    '00000000-0000-0000-0000-000000000001', 'hc3-progress-v3', '{"stale_after_restore":true}', false, 3, '00000000-0000-4000-8000-000000000002'
  )$$,
  $$VALUES ('generation-conflict'::text)$$,
  'a pre-restore generation is rejected even when its integer revision matches'
);
SELECT is(
  (SELECT is_deleted FROM public.user_progress
    WHERE user_id = '00000000-0000-0000-0000-000000000001'
      AND storage_key = 'hc3-progress-v3'),
  true,
  'a generation mismatch cannot overwrite the restored row or resurrect its tombstone'
);

SELECT * FROM finish();
ROLLBACK;
