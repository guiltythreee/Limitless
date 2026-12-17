# Data durability, safe major updates and offline sections

**Status:** Project registered; Phase 0 reconnaissance is next. No runtime implementation or data migration has started.
**Tracking issue:** [#697 — Data durability, safe major updates, and downloadable offline sections](https://github.com/guiltythreee/Limitless/issues/697)
**Initial base:** `7ddc7a01210f65f010e8a7b8197975ebaa1f9844` (17 December 2026).
**Production:** Cloudflare Worker, `https://limitless.beyondthelimits.workers.dev`.

## User outcome

A user can update Limitless without losing any existing work, recover their data if browser storage or an update fails, and deliberately download selected study sections for offline use. Offline capability must be described accurately per section and feature; no blanket offline promise.

## Current architecture evidence

- `docs/CLOUD_SYNC_STORAGE_REGISTRY.md` is the explicit allowlist for localStorage keys mirrored by `supabase/cloud-sync.js`. Unknown keys remain local-only.
- `supabase/README.md` documents local-first localStorage mirroring, account-scoped Supabase `user_progress`, per-account outbox/replay, tombstones, account-switch isolation and foreground hydration. The adapter does not cover IndexedDB-only or server-side data.
- Bookkeys' original PDF/EPUB bytes and artwork live in the `bookkeys-lib` IndexedDB database (`meta` and `files` stores); they are not synced across devices. Existing Bookkeys backup/import and preservation tests are mandatory reuse targets.
- Math Trainer Phase 6 PR #658 verifies selected records across its storage adapter, JSON serialization and additive import path, but the tracker records that a real browser download/upload round-trip remains unverified.
- A repository search for service-worker registration returned no first-party registration match. This is an initial search result, not proof that no PWA/offline mechanism exists; Phase 0 must inspect the full current tree and build outputs.
- Repository-wide rules already require protection of localStorage, IndexedDB, imported books, annotations, progress, rewards, account state, Supabase rows and migrations. This project makes those protections executable for major releases.

## Scope A — data durability and release safety

1. Inventory every data owner and store: localStorage, IndexedDB, durable session state, Supabase records, cloud outbox/tombstones, guest/account transitions, Bookkeys files/metadata/annotations/reading positions, and course-owned progress.
2. Keep ownership in existing modules. Add versioned migration manifests and compatibility contracts per owner; do not create a global replacement datastore.
3. Require additive, idempotent and ordered migrations, pre-migration recovery snapshots, integrity validation, atomic commit where supported, and a tested failure/recovery path.
4. Preserve unknown and newer records. Older clients must not downgrade or overwrite data written by a newer schema.
5. Test account switching, sign-out, guest import, concurrent tabs, interrupted writes, offline outbox replay and storage quota exhaustion.
6. Provide a user-controlled full export/restore for supported local and cloud-backed data, with schema metadata, checksums, timestamps, explicit omissions and validation before apply. Exclude auth tokens, secrets and unrelated origin data.
7. Add a major-release gate: storage-contract diff, legacy fixture compatibility, backup/restore browser round-trip, interrupted-migration tests and explicit review for destructive/incompatible changes.

## Scope B — section downloads and offline use

1. Inventory each section's asset/dependency graph and classify capabilities as fully offline, offline with limitations, or online-only.
2. Let users choose a section/subsection, download it explicitly, inspect size/progress, pause/cancel, remove and update it.
3. Use versioned per-section manifests, integrity checks and atomic updates. Keep the last-known-good package until a replacement is verified; recover from interrupted downloads.
4. Cache only approved public same-origin assets. Never place auth responses, private account data, tokens or user uploads in shared caches.
5. Persist progress through each existing module's storage contract and replay sync through the existing Supabase outbox after reconnect. No second progress store or generic JSON merge.
6. Handle quota, eviction, private browsing, cache cleanup, service-worker update races and multi-tab access.
7. Clearly label external embeds, remote APIs, AI features and other online-only dependencies. Interactive features count as offline only when all runtime/data dependencies are bundled and tested.

## Phases and gates

- [ ] **0 — Reconnaissance/threat model:** full storage-owner inventory, migration/backup formats, service-worker/PWA state, section asset graphs, data classification, failure modes, existing tests and Take/Borrow/Build decision.
- [ ] **1 — Preservation contract/release gate:** versioning, compatibility, no-downgrade rules, backup-before-migration and CI contracts using representative fixtures from each owner.
- [ ] **2 — Backup/restore:** complete user export/import journey, validation, integrity/omissions report, recoverable pre-import snapshot and actual browser download/upload round-trip.
- [ ] **3 — Offline foundation:** minimal platform-compatible service worker/cache/manifest approach, package lifecycle, integrity, atomic update and quota/eviction handling.
- [ ] **4 — Pilot:** one representative section; verify download, airplane-mode reload, content and supported exercises, local progress, reconnect sync, update and rollback. Do not expand before human acceptance.
- [ ] **5 — Rollout:** section-by-section expansion with size budgets, capability matrix, compatibility, accessibility and mobile/browser acceptance.

## Acceptance criteria

- Pre-release data fixtures restore with semantic equivalence, including Bookkeys IndexedDB bytes/metadata/annotations/reading positions, local progress, Math Trainer attempts/reviews, account-scoped Supabase keys and pending outbox writes.
- Browser export -> download -> clean test profile -> import -> restore is exercised; unknown/legacy keys survive and destructive import requires explicit confirmation plus recovery.
- Fault injection at each migration step leaves either the old valid state or fully committed new state, never partial state.
- Newer-schema/downgrade tests prove old clients cannot overwrite newer data.
- Guest/account switching and cross-device sync cannot leak data between identities or silently discard offline work.
- Offline package download resumes after reload; checksum, quota and network failures recover; updates retain the prior valid package until verification.
- Every capability labelled offline works after airplane-mode reload; unsupported controls explain their connectivity requirement.
- Cache tests prove private/auth responses and user uploads are excluded.
- Keyboard, screen-reader, responsive/mobile and reduced-motion acceptance is recorded.
- Exact-head CI and production smoke pass; deployment itself performs no destructive migration.

## Reuse decision (initial)

**Borrow, pending Phase 0.** Extend the current storage registry, Supabase local-first/outbox semantics, Bookkeys IndexedDB and backup implementation, Math Trainer additive import contract, and existing CI/browser runners. No new datastore, migration framework, PWA framework or offline download manager is approved yet. Full local inspection and browser-platform capability checks must precede that decision.

## Checkpoint

- Issue created: #697.
- Initial repository base: `7ddc7a01210f65f010e8a7b8197975ebaa1f9844`.
- No application source, user data, schema, generated export, Supabase row or Cloudflare asset was changed by project registration.
- Next action: complete Phase 0 inventory and record the exact storage owners, migration/backup capabilities, offline asset boundaries, reusable implementations, test gaps and release-risk matrix.
