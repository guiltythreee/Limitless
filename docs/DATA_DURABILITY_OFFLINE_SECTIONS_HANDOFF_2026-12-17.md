# Data durability, safe major updates and offline sections

**Status:** Phase 0 audit underway; privacy correction is in [PR #713](https://github.com/guiltythreee/Limitless/pull/713), and all applicable exact-head CI checks passed. Merge/deploy is held for owner approval of the destructive legacy cloud-row cleanup. No migration of learner records or Bookkeys files has been run.
**Tracking issue:** [#697 — Data durability, safe major updates, and downloadable offline sections](https://github.com/guiltythreee/Limitless/issues/697)
**Current base:** `d2cf37d18edbd9efc81e14b56a892437093d2f61` (17 December 2026).
**Production:** Cloudflare Worker, `https://limitless.beyondthelimits.workers.dev`.

## User outcome

A user can update Limitless without losing any existing work, recover their data if browser storage or an update fails, and deliberately download selected study sections for offline use. Offline capability must be described accurately per section and feature; no blanket offline promise.

## Current architecture evidence

- `docs/CLOUD_SYNC_STORAGE_REGISTRY.md` is the explicit allowlist for localStorage keys mirrored by `supabase/cloud-sync.js`. Unknown keys remain local-only.
- `supabase/README.md` documents local-first localStorage mirroring, account-scoped Supabase `user_progress`, per-account outbox/replay, tombstones, account-switch isolation and foreground hydration. The adapter does not cover IndexedDB-only or server-side data.
- Bookkeys' original PDF/EPUB bytes and artwork live in the `bookkeys-lib` IndexedDB database (`meta` and `files` stores). The existing cloud-sync allowlist was also syncing book-specific localStorage records; this is being corrected. Preserve Bookkeys backup/import and preservation tests.
- Math Trainer Phase 6 PR #658 verifies selected records across its storage adapter, JSON serialization and additive import path, but the tracker records that a real browser download/upload round-trip remains unverified.
- A recursive current-main tree inspection covered 1,840 paths and found no service-worker/Workbox/Cache Storage/web-manifest implementation path; code search found no `navigator.serviceWorker` or `caches.open` use. This makes a first-party section-download architecture not yet established; inspect build outputs and runtime dependencies before choosing one.
- Repository-wide rules already require protection of localStorage, IndexedDB, imported books, annotations, progress, rewards, account state, Supabase rows and migrations. This project makes those protections executable for major releases.



## Phase 0 audit: privacy and storage boundary findings — 17 December 2026

### Confirmed issue

The existing `supabase/cloud-sync.js` allowlist was not aligned with the local-only book-data requirements:

- It explicitly allowed Bookkeys settings, game state, shelves, reward ledger and background migration flags.
- It accepted all `bookkeys:chap:`, `bookkeys:draft:`, `bookkeys:lib:` and other `bookkeys:*` keys by prefix, including chapter maps, user-authored typing drafts, book positions and library identifiers.
- It explicitly allowed `limitless.bookTracker.v1`, which belongs to Lectern. Lectern's own project plan says its reading data remains on-device and is not sent to Supabase.
- Bookkeys LSR-1 reward records can contain page fingerprints/derived identifiers; these are not suitable for cloud sync under the owner's privacy boundary.

### Remediation in progress

Branch: `fix/local-only-book-data-cloud-sync-20261217-v2`; PR [#713](https://github.com/guiltythreee/Limitless/pull/713).

1. Reject the entire `bookkeys:*` namespace plus all `bookkeys-lsr1-*`, `limitless.bookTracker.*` and `limitless.lectern.*` keys from sync, guest import-to-cloud and outbox replay.
2. Before account hydration or new uploads, delete the signed-in user's legacy Bookkeys/Lectern rows from `user_progress`. The existing Supabase RLS policy restricts deletion to the authenticated owner. If cleanup fails, cloud sync fails closed; local records are not deleted.
3. Add a server-side `BEFORE INSERT OR UPDATE` trigger to `user_progress` that silently skips all Bookkeys/Lectern namespace rows, preventing older deployed clients from re-uploading them. The current `schema.sql` must be reapplied in Supabase for this guard to take effect.
4. Filter legacy Bookkeys/Lectern namespace entries from stored sync outboxes. If an older release moved Bookkeys records into the local guest snapshot, restore them to localStorage when absent and preserve those snapshot rows; never upload them.
5. Extend cloud-sync tests to assert that all current and future Bookkeys/Lectern namespace records and reward fingerprints remain local, legacy cloud rows are purged, cleanup failure blocks uploads, and old guest/outbox records are recovered without loss.
6. Reuse the existing Build Logical Reasoning workflow for cloud-sync regression validation: `logical-reasoning-source`'s `npm run test:rewards` runs `node ../supabase/cloud-sync.test.mjs`, and the workflow path filter includes `supabase/**`. No duplicate workflow is needed.

### Confirmed boundaries and remaining questions

- Original user files and artwork are in IndexedDB `bookkeys-lib` stores `meta` and `files`; the cloud-sync adapter has no IndexedDB data path. Do not introduce one.
- The existing Bookkeys JSON backup exports Bookkeys localStorage keys but excludes IndexedDB book blobs. It is a user-controlled local download, not a server upload. Preserve that distinction.
- All Lectern `limitless.bookTracker.*` and `limitless.lectern.*` records remain device-local. The server-side trigger blocks future writes from older clients after the updated schema is applied.
- The storage registry is an allowlist; the updated Supabase trigger enforces the Bookkeys/Lectern local-only boundary even for outdated clients after schema application. No global replacement datastore is needed. Current scope should be to correct owners/allowlist and add release contracts, not to move learner records into a new database.
- A full 1,840-path recursive tree scan found no service-worker/Workbox/Cache Storage/web-manifest path, and code search found no `navigator.serviceWorker` or `caches.open` implementation. Offline section downloads therefore need a platform-first design after asset/dependency inventory.
- No `navigator.storage.persist()`, `navigator.storage.estimate()` or explicit quota-handling call was found in the current code search. Bookkeys/ Lectern local-only data is still subject to browser eviction, quota exhaustion and user-cleared site data. Phase 1 must request persistence where supported, estimate quota, surface failures and keep user-controlled local recovery paths. This is not a guarantee against deliberate clearing or device loss.
- The optional DOI chapter-metadata feature is a separate user-initiated request: it sends only the DOI to Crossref/Thoth, never the PDF bytes. It is not used for automatic book identification or progress sync; retain it as an explicit action unless the owner separately asks to disable it.
- All localStorage/sessionStorage owners, other IndexedDB stores, migration versions, Supabase row schema and full backup/restore coverage still require inventory. Phase 0 remains open.

### Initial storage-owner inventory (not yet exhaustive)

| Owner | Local store / keys | Cloud behavior after PR #713 | Existing recovery | Remaining gap |
|---|---|---|---|---|
| Bookkeys | IndexedDB `bookkeys-lib` (`meta`/`files`); localStorage `bookkeys:*`, `bookkeys-lsr1-v1` | Device-local; excluded from Supabase | Existing JSON backup covers Bookkeys localStorage state, not original IndexedDB PDF/EPUB blobs | Browser eviction/site-data clearing can remove stored books; original file must be retained by the user or re-imported. |
| Lectern | IndexedDB files/annotations/attachments; `limitless.bookTracker.v1`, `limitless.lectern.fingerprints` | Device-local; excluded from Supabase | User-controlled JSON backup covers outlines, ticks, annotations, fingerprints and optional attachments; not original PDF bytes | Browser eviction/site-data clearing can remove source PDFs and local records. |
| Math Trainer first-use assessment | `limitless.math.v1.assessments`, `limitless.math.v1.assessmentDraft` | Device-local by design | Included in Math Trainer progress export/import | Validate the real browser download/upload round-trip; not a cloud-sync defect. |
| CP Learning Centre / Road to Red | `limitless.cp.learning-centre.v1`, `limitless.codeforces-red.training.v1` | Device-local; not in the sync allowlist | No export/restore path found in the current page/controller audit | Add these records to the full-backup coverage decision before claiming cross-device recovery. |
| Approved course progress | `hc3-progress-v3`, `la-progress-v1`, `lr-progress-v1`, `mm-mt*-v1`, and other registered keys | Account-scoped Supabase mirror via the explicit allowlist | Existing local-first progress and outbox; Math Trainer export path exists | Validate each module's migration/backup coverage and account-switch behavior. |
| Competition / CP problem data | Registered regional-qualification, account, Codeforces problemset, mistake-tag, note and virtual-contest keys | Account-scoped Supabase mirror | Competition has a module backup; several CP subrecords are mirrored | Check local recovery snapshots and module-level export completeness; keep local-only CP checklist separate. |

This table is a first-pass classification from the inspected owners and registry, not a claim that every key/store has been inventoried. Continue the Phase 0 scan before selecting a generic backup format.

### Additional failure-mode findings

- **Math Trainer silent persistence failure:** `tools/math/storage.js` catches storage/quota/disabled-storage errors, returns the fallback from `load()` and `false` from `save()`, but intentionally hides the error. Multiple callers in `tools/math/game.js` and `tools/math/math-xp.js` ignore the return value. A full/denied browser store can therefore make a learner believe progress was saved when it was not. Add visible degraded-save state and retry/export guidance before silently continuing; never overwrite an existing good record with a fallback merely because a read failed.
- **Bookkeys backup scope:** the existing Bookkeys v1 backup serializes Bookkeys localStorage keys only; the original PDF/EPUB Blob records and artwork stored in IndexedDB are not included. This is consistent with the owner's instruction not to upload books, but it means a browser data eviction/site-data clear can remove the device's imported copy. Keep the source file with the user so they can re-import it; do not add automatic server backup or cloud book identification.
- **Lectern backup scope:** the JSON backup includes outlines/ticks, annotations, fingerprints and optional annotation attachments, but not the original source PDF from the browser's local file store. Retain the original PDF with the user.
- **Storage quota:** no first-party shared browser-storage health/eviction handling was found. In addition to `navigator.storage.persist()`/`estimate()`, individual IndexedDB transactions and localStorage writes need surfaced errors. Math Trainer is a confirmed silent-failure case, not merely a theoretical risk.


### Safety decision

Bookkeys book files, book-identifying metadata, chapter maps, drafts, positions, annotations and reward fingerprints stay local. Bookkeys progress sync/backup across devices is deferred. Lectern's local reading tracker/fingerprints also stay local. Existing local user data must remain intact; the only remote deletion is the signed-in user's obsolete Bookkeys/Lectern rows from Supabase after successful authenticated access. The owner confirmed that at most one user's data exists and approved removal of those obsolete cloud-only rows.

## Scope A — data durability and release safety

1. Inventory every data owner and store: localStorage, IndexedDB, durable session state, Supabase records, cloud outbox/tombstones, guest/account transitions, Bookkeys files/metadata/annotations/reading positions, and course-owned progress.
2. Keep ownership in existing modules. Add versioned migration manifests and compatibility contracts per owner; do not create a global replacement datastore.
3. Require additive, idempotent and ordered migrations, pre-migration recovery snapshots, integrity validation, atomic commit where supported, and a tested failure/recovery path.
4. Preserve unknown and newer records. Older clients must not downgrade or overwrite data written by a newer schema.
5. Test account switching, sign-out, guest import, concurrent tabs, interrupted writes, offline outbox replay and storage quota exhaustion.
6. Provide a user-controlled export/restore for supported data, with schema metadata, checksums, timestamps, explicit omissions and validation before apply. Exclude auth tokens, secrets, unrelated origin data and all Bookkeys/ Lectern cloud sync. Bookkeys book blobs remain local; any future file backup must be a user-initiated local download, never a server upload.
7. Where supported, request persistent browser storage for data-heavy local modules after a clear user action; inspect `navigator.storage.estimate()`, handle `QuotaExceededError`/transaction aborts, explain when persistence is denied, and keep recovery/export available. Persistent-storage grants are best-effort and do not protect against users clearing site data or device loss.
7. Add a major-release gate: storage-contract diff, legacy fixture compatibility, backup/restore browser round-trip, interrupted-migration tests and explicit review for destructive/incompatible changes.

## Scope B — section downloads and offline use

1. Inventory each section's asset/dependency graph and classify capabilities as fully offline, offline with limitations, or online-only.
2. Let users choose a section/subsection, download it explicitly, inspect size/progress, pause/cancel, remove and update it.
3. Use versioned per-section manifests, integrity checks and atomic updates. Keep the last-known-good package until a replacement is verified; recover from interrupted downloads.
4. Cache only approved public same-origin assets. Never place auth responses, private account data, tokens or user uploads in shared caches.
5. Persist progress through each existing module's storage contract and replay only approved cloud-syncable records through the existing Supabase outbox after reconnect. Bookkeys and Lectern progress remain device-local; no second progress store or generic JSON merge.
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
