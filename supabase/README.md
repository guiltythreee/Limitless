# Limitless + Supabase

## Current scope
Limitless authentication and account-scoped cloud progress are provided by the browser Supabase client. The cloud adapter mirrors first-party `localStorage` records without changing the modules' existing storage formats or reward calculations.

Covered entry points:
- Limitless hub and Meta Progression
- Competition Tracker
- Math Trainer
- Probability and Metallurgy landing applications
- Bookkeys shell (the standalone Bookkeys document remains intact; its Bookkeys storage stays local and is explicitly excluded from cloud sync)

The sync layer keeps the existing module APIs local-first. When signed in, writes are mirrored to `public.user_progress`; after sign-in on another device, cloud values hydrate the same storage keys. The Supabase auth session keys and the site's theme preference are excluded.

## Database setup
Run the **complete current** `schema.sql` in Supabase Dashboard → SQL Editor. It creates:
- `profiles`, populated by the auth-user trigger
- `user_progress`, a per-user key/value mirror protected by Row Level Security and revision-checked writes

If you previously ran an earlier version of `schema.sql`, the complete current file installs the revision-aware CAS RPC, the 37-key server allowlist, the Bookkeys/Lectern write-blocking trigger, and the restore-generation control/fence. For an existing deployment, apply all three additive migrations in this exact order before deploying the CAS-enabled browser adapter: `20261219000000_user_progress_compare_and_set.sql`, `20261223000000_enforce_cloud_sync_storage_allowlist.sql`, then `20261223201000_cloud_sync_restore_generation.sql`. The second migration installs the exact-key registry and documented dynamic Codeforces-note prefix while keeping the legacy five-argument RPC revoked; the third adds the generation check, reasserts that legacy revocation, grants only the six-argument generation-fenced RPC, and installs the local-only namespace trigger for privileged INSERT/UPDATE paths. These migrations preserve existing rows; the local-only trigger is not a DELETE guard or cleanup operation. The restore-generation value must be rotated after a database restore while application/API traffic remains blocked. Follow [`docs/SUPABASE_CAS_RELEASE_RUNBOOK_2026-12-19.md`](../docs/SUPABASE_CAS_RELEASE_RUNBOOK_2026-12-19.md); do not apply migrations without confirming the target project, backups, active-client compatibility and restore procedure.

## Authentication configuration
1. In Authentication → URL Configuration, set the Site URL to the deployed Limitless origin.
2. Add any local development origin to Redirect URLs.
3. In Authentication → Providers → Email, choose whether email confirmation is required.

## Browser configuration
`config.js` contains the project URL and publishable key. A publishable key is intended for browser clients; never put a service-role or secret key in this repository. Database access is controlled by Row Level Security.

## Sync behaviour and boundaries
- Cloud values hydrate keys when there is no competing local pending change. Cross-device writes use an atomic compare-and-set RPC with both a server revision and restore generation; a stale offline write never unconditionally overwrites a newer cloud value. Divergent local/cloud values are preserved as an explicit conflict until the user chooses a version.
- Only explicitly registered keys are eligible for cloud sync. The browser adapter and database RPC independently enforce the same 37 exact keys plus the documented dynamic Codeforces-note prefix. Unknown and explicitly local-only keys remain on the device. Unowned allowlisted guest records are kept in a local snapshot and imported only after the user chooses to do so.
- A browser remembers which account last hydrated it; switching accounts clears the previous account's mirrored local keys before loading the new account.
- Deletes are represented by revision-checked tombstones so a stale offline delete cannot erase a newer value committed by another device.
- Local writes are batched and sent after a short debounce. Pending writes are also kept in a per-account local outbox with the server revision on which each write is based; replay after reload still passes through the same atomic compare-and-set check.
- The adapter makes a best-effort flush when the page is backgrounded or closed; localStorage remains the immediate durable copy.
- When an already-open page returns to the foreground, it refreshes the signed-in account's cloud snapshot (throttled to once every 15 seconds). Modules listening for `limitless:cloud-sync-hydrated` can redraw from the refreshed local mirror. This is foreground refresh, not continuous realtime subscription.
- In-flight uploads are isolated from account switches, so one account's pending queue cannot be written into another account's outbox.
- Browser clients have SELECT access only on `user_progress`; direct INSERT/UPDATE/DELETE are revoked. Authenticated writes use `compare_and_set_user_progress`, which validates `auth.uid()` and returns either an applied revision or the latest conflicting remote row. Missing RPC/migration errors fail closed and retain the outbox.
- Conflict resolution is explicit: keep the local version (rebased against the latest known server revision) or use a freshly re-read cloud version. A later concurrent write can still cause another conflict; client timestamps are never used as concurrency authority.
- The bridge intentionally excludes Supabase auth tokens, internal test keys, theme preferences, all `bookkeys:*`/`bookkeys-lsr1-*` keys and all `limitless.bookTracker.*`/`limitless.lectern.*` keys.
- The database trigger independently skips INSERTs into and UPDATEs of those local-only Bookkeys/Lectern namespaces, including attempts to rename an existing local-only row into an approved sync key. For a fresh install, this guard is included in `schema.sql`; for an existing deployment, apply the third ordered migration in the release runbook rather than re-running the fresh-install schema. The browser code alone cannot protect against older deployed clients.
- The adapter mirrors only the explicit registry of approved `localStorage` keys. The entire Bookkeys namespace, Bookkeys reward fingerprints, Lectern reading state and Lectern PDF fingerprints are excluded. Bookkeys files remain in local IndexedDB; Lectern files/annotations/attachments remain in its local IndexedDB store. Neither product's book data is covered by cloud sync.

## Verification
1. For a fresh project, run the current `schema.sql`. For an existing project, follow the ordered additive migration procedure in the release runbook; do not re-run the fresh-install schema against live data without review.
2. Sign in to Limitless.
3. Open Meta Progression, Competition and Math Trainer; create disposable test records in these approved sync modules.
4. In Supabase Table Editor, confirm only approved module rows appear in `user_progress`. Bookkeys and Lectern records must never appear there. Verify the RPC rejects an unregistered key and a Bookkeys/Lectern key.
5. Open the site in another browser/device, sign in to the same account, and confirm the records hydrate.
6. Delete a disposable test record and verify the revision-checked tombstone propagates on the other device.
7. For the CAS release, also complete the full offline-A/online-B stale-write, local/cloud conflict-resolution, stale-tombstone and account-isolation acceptance procedure in the release runbook. Do not treat a basic two-browser hydration check as proof of concurrency safety.

The cloud adapter does not rewrite reward rules, award historical EXP, or replace the standalone Bookkeys implementation.
