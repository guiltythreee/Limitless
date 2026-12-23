-- Isolated fixture for the CAS migration integration test.
-- This is a disposable Postgres database; it never connects to a live Supabase project.
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'anon') THEN
    CREATE ROLE anon NOLOGIN;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'authenticated') THEN
    CREATE ROLE authenticated NOLOGIN;
  END IF;
END
$$;

CREATE SCHEMA IF NOT EXISTS auth;
CREATE OR REPLACE FUNCTION auth.uid()
RETURNS uuid
LANGUAGE sql
STABLE
AS $$
  SELECT nullif(current_setting('request.jwt.claim.sub', true), '')::uuid
$$;
GRANT USAGE ON SCHEMA auth TO anon, authenticated;
GRANT EXECUTE ON FUNCTION auth.uid() TO anon, authenticated;
GRANT USAGE ON SCHEMA public TO anon, authenticated;

CREATE TABLE IF NOT EXISTS public.user_progress (
  user_id uuid NOT NULL,
  storage_key text NOT NULL CHECK (char_length(storage_key) BETWEEN 1 AND 512),
  value_text text,
  is_deleted boolean NOT NULL DEFAULT false,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, storage_key),
  CONSTRAINT user_progress_value_state CHECK (
    (is_deleted = true AND value_text IS NULL) OR
    (is_deleted = false AND value_text IS NOT NULL)
  )
);
ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users can read their own progress" ON public.user_progress;
CREATE POLICY "Users can read their own progress" ON public.user_progress
  FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
-- Simulate a differently named legacy permissive policy. The upgrade
-- migration must remove this OR-combined escape hatch, not merely replace its
-- expected policy name.
DROP POLICY IF EXISTS "Legacy broad progress read" ON public.user_progress;
CREATE POLICY "Legacy broad progress read" ON public.user_progress
  FOR SELECT TO authenticated USING (true);
DROP POLICY IF EXISTS "Users can insert their own progress" ON public.user_progress;
CREATE POLICY "Users can insert their own progress" ON public.user_progress
  FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = user_id);
DROP POLICY IF EXISTS "Users can update their own progress" ON public.user_progress;
CREATE POLICY "Users can update their own progress" ON public.user_progress
  FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = user_id)
  WITH CHECK ((SELECT auth.uid()) = user_id);
DROP POLICY IF EXISTS "Users can delete their own progress" ON public.user_progress;
CREATE POLICY "Users can delete their own progress" ON public.user_progress
  FOR DELETE TO authenticated USING ((SELECT auth.uid()) = user_id);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.user_progress TO authenticated;

CREATE SCHEMA IF NOT EXISTS extensions;
-- The Supabase image's GraphQL DDL watchers can fail when pgTAP is
-- installed into this disposable database. Preserve each trigger's original
-- enabled mode so the fixture does not change database behavior after setup.
DO $fixture$
DECLARE
  trigger_name text;
  enabled_modes jsonb;
BEGIN
  SELECT coalesce(jsonb_object_agg(evtname, evtenabled), '{}'::jsonb)
    INTO enabled_modes
    FROM pg_event_trigger;

  PERFORM set_config(
    'limitless.fixture_event_trigger_modes',
    enabled_modes::text,
    false
  );

  FOR trigger_name IN SELECT evtname FROM pg_event_trigger LOOP
    EXECUTE format('ALTER EVENT TRIGGER %I DISABLE', trigger_name);
  END LOOP;
END
$fixture$;
CREATE EXTENSION IF NOT EXISTS pgtap WITH SCHEMA extensions;
DO $fixture$
DECLARE
  trigger_name text;
  trigger_mode text;
  enabled_modes jsonb;
BEGIN
  enabled_modes := current_setting('limitless.fixture_event_trigger_modes', true)::jsonb;
  FOR trigger_name, trigger_mode IN
    SELECT key, value FROM jsonb_each_text(enabled_modes)
  LOOP
    CASE trigger_mode
      WHEN 'A' THEN
        EXECUTE format('ALTER EVENT TRIGGER %I ENABLE ALWAYS', trigger_name);
      WHEN 'R' THEN
        EXECUTE format('ALTER EVENT TRIGGER %I ENABLE REPLICA', trigger_name);
      WHEN 'O' THEN
        EXECUTE format('ALTER EVENT TRIGGER %I ENABLE', trigger_name);
      ELSE
        NULL;
    END CASE;
  END LOOP;
  PERFORM set_config('limitless.fixture_event_trigger_modes', '', false);
END
$fixture$;
GRANT USAGE ON SCHEMA extensions TO PUBLIC;

INSERT INTO public.user_progress (user_id, storage_key, value_text, is_deleted)
VALUES
  ('00000000-0000-0000-0000-000000000001', 'hc3-progress-v3', '{"version":1}', false),
  ('00000000-0000-0000-0000-000000000001', 'limitless.lectern.private', 'legacy-reader-data', false),
  ('00000000-0000-0000-0000-000000000001', 'bookkeys:private', 'legacy-book-data', false),
  ('00000000-0000-0000-0000-000000000002', 'hc3-progress-v3', '{"version":9}', false),
  ('00000000-0000-0000-0000-000000000003', 'legacy-unregistered-v1', 'preserve-this-row', false);

-- Simulate configuration drift so the upgrade migration must re-enable RLS;
-- policy definitions alone do not protect rows while RLS is disabled.
ALTER TABLE public.user_progress DISABLE ROW LEVEL SECURITY;
