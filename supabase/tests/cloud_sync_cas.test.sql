-- Database-level checks for the actual ordered CAS migrations.
-- Keep the plan count aligned with all assertions, including dynamic-key suffix validation.
-- This exact-head run is the final pre-review verification checkpoint.
-- auth.uid() is a disposable JWT-claim shim; no production project or account is used.
BEGIN;
SET LOCAL search_path = public, extensions;
UPDATE public.cloud_sync_control SET generation = '00000000-0000-4000-8000-000000000001', enabled = true WHERE singleton = true;
SELECT plan(58);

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

SELECT ok(NOT has_function_privilege('authenticated',
  'public.compare_and_set_user_progress(uuid,text,text,boolean,bigint)', 'EXECUTE'),
  'authenticated cannot execute the retained legacy five-argument CAS RPC');
SELECT ok(NOT has_function_privilege('anon',
  'public.compare_and_set_user_progress(uuid,text,text,boolean,bigint)', 'EXECUTE'),
  'anon cannot execute the retained legacy five-argument CAS RPC');
SELECT ok(
  NOT EXISTS (
    SELECT 1
    FROM pg_proc p
    CROSS JOIN LATERAL aclexplode(coalesce(p.proacl, acldefault('f', p.proowner))) acl
    WHERE p.oid = 'public.compare_and_set_user_progress(uuid,text,text,boolean,bigint)'::regprocedure
      AND acl.grantee = 0
      AND acl.privilege_type = 'EXECUTE'
  ),
  'PUBLIC cannot execute the retained legacy five-argument CAS RPC'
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
    '00000000-0000-0000-0000-000000000001', 'hc3-progress-v3', '{"version":2}', false, 1, '00000000-0000-4000-8000-000000000001'
  )$$,
  $$VALUES ('applied'::text, 2::bigint)$$,
  'a write against the current revision is applied and increments the revision'
);

SELECT results_eq(
  $$SELECT outcome, revision, value_text FROM public.compare_and_set_user_progress(
    '00000000-0000-0000-0000-000000000001', 'hc3-progress-v3', '{"version":3}', false, 1, '00000000-0000-4000-8000-000000000001'
  )$$,
  $$VALUES ('conflict'::text, 2::bigint, '{"version":2}'::text)$$,
  'a stale write returns the current value without overwriting it'
);

SELECT results_eq(
  $$SELECT outcome, revision, is_deleted FROM public.compare_and_set_user_progress(
    '00000000-0000-0000-0000-000000000001', 'hc3-progress-v3', NULL, true, 2, '00000000-0000-4000-8000-000000000001'
  )$$,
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

SELECT results_eq(
  $$SELECT outcome, revision, is_deleted FROM public.compare_and_set_user_progress(
    '00000000-0000-0000-0000-000000000001', 'hc3-progress-v3', '{"resurrect":true}', false, 2, '00000000-0000-4000-8000-000000000001'
  )$$,
  $$VALUES ('conflict'::text, 3::bigint, true)$$,
  'a stale write cannot resurrect a newer tombstone'
);

SELECT results_eq(
  $$SELECT outcome, revision FROM public.compare_and_set_user_progress(
    '00000000-0000-0000-0000-000000000001', 'limitless.profile-equipment.v1', '{"title":"test"}', false, NULL, '00000000-0000-4000-8000-000000000001'
  )$$,
  $$VALUES ('applied'::text, 1::bigint)$$,
  'a first write inserts an approved key at revision one'
);

SELECT results_eq(
  $$SELECT outcome, revision FROM public.compare_and_set_user_progress(
    '00000000-0000-0000-0000-000000000001', 'limitless.competition.codeforces-note.v1.123A', 'synthetic note', false, NULL, '00000000-0000-4000-8000-000000000001'
  )$$,
  $$VALUES ('applied'::text, 1::bigint)$$,
  'the documented dynamic Codeforces problem-note prefix accepts a problem key'
);

SELECT throws_ok(
  $$SELECT * FROM public.compare_and_set_user_progress(
    '00000000-0000-0000-0000-000000000001', 'limitless.competition.codeforces-note.v1.', 'empty-suffix', false, NULL, '00000000-0000-4000-8000-000000000001'
  )$$,
  '22023', 'Storage key is not registered for cloud sync',
  'the dynamic Codeforces note prefix requires a non-empty problem key'
);

SELECT throws_ok(
  $$SELECT * FROM public.compare_and_set_user_progress(
    '00000000-0000-0000-0000-000000000002', 'hc3-progress-v3', '{"bad":true}', false, NULL, '00000000-0000-4000-8000-000000000001'
  )$$,
  '42501', 'The requested account does not match the authenticated user',
  'the RPC rejects a caller-supplied account other than auth.uid()'
);

SELECT throws_ok(
  $$SELECT * FROM public.compare_and_set_user_progress(
    '00000000-0000-0000-0000-000000000001', 'unregistered.test.key', '{"bad":true}', false, NULL, '00000000-0000-4000-8000-000000000001'
  )$$,
  '22023', 'Storage key is not registered for cloud sync',
  'the database rejects an unregistered storage key'
);

SELECT throws_ok(
  $$SELECT * FROM public.compare_and_set_user_progress(
    '00000000-0000-0000-0000-000000000001', 'limitless.bookTracker.test', '{"private":true}', false, NULL, '00000000-0000-4000-8000-000000000001'
  )$$,
  '22023', 'Storage key is not registered for cloud sync',
  'the database rejects the device-local Lectern namespace'
);

SELECT throws_ok(
  $$SELECT * FROM public.compare_and_set_user_progress(
    '00000000-0000-0000-0000-000000000001', 'hc3-progress-v3', '{"bad":true}', false, 0, '00000000-0000-4000-8000-000000000001'
  )$$,
  '22023', 'Invalid expected revision',
  'the RPC rejects zero or negative expected revisions'
);
SELECT throws_ok(
  $$SELECT * FROM public.compare_and_set_user_progress(
    '00000000-0000-0000-0000-000000000001', 'hc3-progress-v3', 'not-null-for-delete', true, 3, '00000000-0000-4000-8000-000000000001'
  )$$,
  '22023', 'Invalid progress value/tombstone state',
  'the RPC rejects malformed tombstone payloads'
);

SELECT set_config('request.jwt.claim.sub', '', true);
SELECT throws_ok(
  $$SELECT * FROM public.compare_and_set_user_progress(
    '00000000-0000-0000-0000-000000000001', 'hc3-progress-v3', '{"bad":true}', false, 3, '00000000-0000-4000-8000-000000000001'
  )$$,
  '28000', 'Authentication is required',
  'the RPC rejects calls without an authenticated user'
);
SELECT set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000001', true);

SELECT throws_ok(
  $$INSERT INTO public.user_progress (user_id, storage_key, value_text)
    VALUES ('00000000-0000-0000-0000-000000000001', 'hc3-progress-v3', 'direct')$$,
  '42501', 'permission denied for table user_progress',
  'authenticated cannot bypass CAS with a direct INSERT'
);
SELECT throws_ok(
  $$UPDATE public.user_progress SET value_text = 'direct'
    WHERE user_id = '00000000-0000-0000-0000-000000000001' AND storage_key = 'hc3-progress-v3'$$,
  '42501', 'permission denied for table user_progress',
  'authenticated cannot bypass CAS with a direct UPDATE'
);
SELECT throws_ok(
  $$DELETE FROM public.user_progress
    WHERE user_id = '00000000-0000-0000-0000-000000000001' AND storage_key = 'hc3-progress-v3'$$,
  '42501', 'permission denied for table user_progress',
  'authenticated cannot bypass CAS with a direct DELETE'
);

RESET ROLE;

SELECT ok(
  EXISTS (SELECT 1 FROM pg_trigger
    WHERE tgrelid = 'public.user_progress'::regclass
      AND tgname = 'user_progress_block_local_only_book_data'
      AND NOT tgisinternal),
  'the upgrade migration installs the Bookkeys/Lectern local-only write trigger'
);
INSERT INTO public.user_progress (user_id, storage_key, value_text, is_deleted)
VALUES ('00000000-0000-0000-0000-000000000001', 'bookkeys:new-private', 'must-not-write', false);
SELECT is(
  (SELECT count(*) FROM public.user_progress
    WHERE user_id = '00000000-0000-0000-0000-000000000001'
      AND storage_key = 'bookkeys:new-private'),
  0::bigint,
  'the server-side trigger skips new Bookkeys writes even outside the CAS RPC'
);
UPDATE public.user_progress SET value_text = 'must-not-overwrite'
 WHERE user_id = '00000000-0000-0000-0000-000000000001'
   AND storage_key = 'limitless.lectern.private';
SELECT is(
  (SELECT value_text FROM public.user_progress
    WHERE user_id = '00000000-0000-0000-0000-000000000001'
      AND storage_key = 'limitless.lectern.private'),
  'legacy-reader-data'::text,
  'the server-side trigger prevents updates to existing local-only Lectern rows'
);

UPDATE public.user_progress
   SET storage_key = 'limitless.global-activity-goal.v1', value_text = 'must-not-leak'
 WHERE user_id = '00000000-0000-0000-0000-000000000001'
   AND storage_key = 'bookkeys:private';
SELECT is(
  (SELECT count(*) FROM public.user_progress
    WHERE user_id = '00000000-0000-0000-0000-000000000001'
      AND storage_key = 'bookkeys:private'),
  1::bigint,
  'a local-only Bookkeys row cannot be renamed out of its protected namespace'
);
SELECT is(
  (SELECT count(*) FROM public.user_progress
    WHERE user_id = '00000000-0000-0000-0000-000000000001'
      AND storage_key = 'limitless.global-activity-goal.v1'),
  0::bigint,
  'a local-only Bookkeys row cannot be promoted into an approved sync key'
);

SELECT has_table('public', 'cloud_sync_control', 'the restore generation is stored outside per-record revision rows');
SELECT ok(has_function_privilege('authenticated', 'public.get_cloud_sync_generation()', 'EXECUTE'),
  'authenticated clients can read the current restore generation');
SELECT ok(NOT has_table_privilege('authenticated', 'public.cloud_sync_control', 'UPDATE'),
  'authenticated clients cannot rotate or disable the restore generation');

SELECT ok(
  (SELECT prosecdef FROM pg_proc WHERE oid = 'public.get_cloud_sync_generation()'::regprocedure),
  'the generation reader is SECURITY DEFINER'
);
SELECT ok(
  EXISTS (
    SELECT 1 FROM pg_proc p, unnest(p.proconfig) AS setting
    WHERE p.oid = 'public.get_cloud_sync_generation()'::regprocedure
      AND setting = 'search_path=""'
  ),
  'the generation reader pins an empty search_path'
);
SELECT ok(has_function_privilege('authenticated',
  'public.get_cloud_sync_generation()', 'EXECUTE'),
  'authenticated can execute the generation reader');
SELECT ok(NOT has_function_privilege('anon',
  'public.get_cloud_sync_generation()', 'EXECUTE'),
  'anon cannot execute the generation reader');
SELECT ok(
  NOT EXISTS (
    SELECT 1 FROM pg_proc p
    CROSS JOIN LATERAL aclexplode(coalesce(p.proacl, acldefault('f', p.proowner))) acl
    WHERE p.oid = 'public.get_cloud_sync_generation()'::regprocedure
      AND acl.grantee = 0
      AND acl.privilege_type = 'EXECUTE'
  ),
  'PUBLIC cannot execute the generation reader'
);
SELECT ok(NOT has_table_privilege('authenticated', 'public.cloud_sync_control', 'SELECT'),
  'authenticated cannot bypass the generation reader to inspect the control table');
SELECT ok(NOT has_table_privilege('anon', 'public.cloud_sync_control', 'SELECT'),
  'anon cannot inspect the restore control table');
SELECT is((SELECT count(*) FROM public.cloud_sync_control WHERE singleton = true AND enabled = true), 1::bigint,
  'the singleton restore fence is initialized and enabled for the disposable test');

UPDATE public.cloud_sync_control SET enabled = false WHERE singleton = true;
SET LOCAL ROLE authenticated;
SET LOCAL request.jwt.claim.sub = '00000000-0000-0000-0000-000000000001';
SELECT is((SELECT enabled FROM public.get_cloud_sync_generation()), false,
  'the authenticated generation reader reports an operator-paused sync fence');
SELECT results_eq(
  $sql$SELECT outcome FROM public.compare_and_set_user_progress(
    '00000000-0000-0000-0000-000000000001', 'hc3-progress-v3', 'paused-write', false, 3, '00000000-0000-4000-8000-000000000001'
  )$sql$,
  $expected$VALUES ('generation-conflict'::text)$expected$,
  'the disabled restore fence rejects CAS even when the supplied generation matches'
);
RESET ROLE;

SELECT is(
  (SELECT value_text FROM public.user_progress
    WHERE user_id = '00000000-0000-0000-0000-000000000003'
      AND storage_key = 'legacy-unregistered-v1'),
  'preserve-this-row'::text,
  'the ordered additive migrations preserve existing unregistered rows unchanged'
);

SELECT is(
  (SELECT revision FROM public.user_progress
    WHERE user_id = '00000000-0000-0000-0000-000000000003'
      AND storage_key = 'legacy-unregistered-v1'),
  1::bigint,
  'existing rows receive the initial revision without being rewritten'
);

SELECT * FROM finish();
ROLLBACK;
