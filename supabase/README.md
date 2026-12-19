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
- `user_progress`, a per-user key/value mirror protected by Row Level Security

For a fresh project, run the complete `schema.sql`. For an existing project, apply `migrations/20261219_user_progress_compare_and_set.sql` in Supabase Dashboard → SQL Editor **before deploying the CAS-enabled browser adapter**. The migration is additive: existing `user_progress` rows are preserved and begin at revision 1. It creates the authenticated `compare_and_set_user_progress` RPC and revokes direct browser INSERT/UPDATE/DELETE privileges so older clients cannot bypass the revision check. Do not deploy the new client before this migration is applied: it intentionally has no unconditional-upsert fallback, so missing RPC/schema support leaves the durable local outbox queued and reports a sync error.

The schema also installs the server-side `user_progress_block_local_only_book_data` trigger so older clients cannot upload Bookkeys/Lectern keys. The CAS RPC independently rejects those device-local namespaces.

## Authentication configuration
1. In Authentication → URL Configuration, set the Site URL to the deployed Limitless origin.
2. Add any local development origin to Redirect URLs.
3. In Authentication → Providers → Email, choose whether email confirmation is required.

## Browser configuration
`config.js` contains the project URL and publishable key. A publishable key is intended for browser clients; never put a service-role or secret key in this repository. Database access is controlled by Row Level Security.

## Sync behaviour and boundaries
- Each cloud row has a server-owned monotonic revision. A write succeeds only when its expected revision matches the current row; the database performs the compare-and-set atomically. There is no client-clock last-write-wins policy.
- Only explicitly registered keys are eligible for cloud sync. Unknown and explicitly local-only keys remain on the device. Unowned allowlisted guest records are kept in a local snapshot and imported only after the user chooses to do so.
- A browser remembers which account last hydrated it; switching accounts clears the previous account's mirrored local keys before loading the new account.
- Deletes are represented by tombstones and are revision-checked like ordinary values; a stale delete cannot erase a newer edit.
- Local writes are sent after a short debounce through the compare-and-set RPC. Pending writes are kept in a per-account local outbox and replayed after reload if the network or browser interrupts an upload. Every queued write records the server revision it was based on.
- The adapter makes a best-effort flush when the page is backgrounded or closed; localStorage remains the immediate durable copy.
- When an already-open page returns to the foreground, it refreshes the signed-in account's cloud snapshot (throttled to once every 15 seconds). Modules listening for `limitless:cloud-sync-hydrated` can redraw from the refreshed local mirror. This is foreground refresh, not continuous realtime subscription.
- In-flight writes are isolated from account switches, so one account's pending queue cannot be written into another account's outbox.
- If another device has advanced a row, the server returns a conflict. The adapter preserves the local value, remote value, revision and outbox entry; it does not merge or overwrite either version. A shared conflict panel requires an explicit choice to keep this device's value or use the cloud value.
- Outbox entries created by older releases without a trustworthy base revision are not replayed automatically. They are surfaced as conflicts for explicit recovery rather than being assigned the latest revision.
- The bridge intentionally excludes Supabase auth tokens, internal test keys, theme preferences, all `bookkeys:*`/`bookkeys-lsr1-*` keys and all `limitless.bookTracker.*`/`limitless.lectern.*` keys.
- The database trigger independently rejects writes to those local-only Bookkeys/Lectern namespaces. Re-run the current `schema.sql` in Supabase Dashboard → SQL Editor to apply this server-side protection; the browser code alone cannot protect against older deployed clients.
- The adapter mirrors only the explicit registry of approved `localStorage` keys. The entire Bookkeys namespace, Bookkeys reward fingerprints, Lectern reading state and Lectern PDF fingerprints are excluded. Bookkeys files remain in local IndexedDB; Lectern files/annotations/attachments remain in its local IndexedDB store. Neither product's book data is covered by cloud sync.

## Verification
1. On an existing project, apply `migrations/20261219_user_progress_compare_and_set.sql` in Supabase SQL Editor before deploying the new browser adapter. On a fresh project, run the complete `schema.sql` instead.
2. Sign in to Limitless.
3. Open Meta Progression, Competition and Math Trainer; create disposable test records in these approved sync modules.
4. In Supabase Table Editor, confirm only approved module rows appear in `user_progress`. Bookkeys and Lectern records must never appear there. A test insert using an old Bookkeys key must be skipped by the database trigger.
5. Open the site in another browser/device, sign in to the same account, and confirm the records hydrate.
6. Delete a disposable test record and verify the deletion propagates on the other device.
7. Test two devices editing the same key: device A goes offline, device B commits, then A reconnects. Verify B remains in cloud, A remains in its local outbox, the conflict panel shows both versions, and neither version changes until an explicit choice.
8. Verify a stale offline tombstone cannot delete a newer cloud edit, and that an outbox from a pre-revision release is never replayed automatically.

The cloud adapter does not rewrite reward rules, award historical EXP, or replace the standalone Bookkeys implementation.
