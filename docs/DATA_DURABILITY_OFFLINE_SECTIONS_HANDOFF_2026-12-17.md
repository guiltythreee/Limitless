# Data durability, safe major updates and offline sections

**Status:** Phase 0 remains open. Privacy correction [PR #713](https://github.com/guiltythreee/Limitless/pull/713), Math Trainer silent-save recovery [PR #740](https://github.com/guiltythreee/Limitless/pull/740), CP local checklist backup [PR #747](https://github.com/guiltythreee/Limitless/pull/747), deterministic Statistics build [PR #749](https://github.com/guiltythreee/Limitless/pull/749), Math Trainer runtime dependency audit [PR #753](https://github.com/guiltythreee/Limitless/pull/753) and deterministic Statistics export [PR #754](https://github.com/guiltythreee/Limitless/pull/754) are merged. Cloudflare deployment [#50122391969](https://github.com/guiltythreee/Limitless/actions/runs/50122391969) passed on Worker version `c4a1a2ff-4f96-442e-b16e-08c15319e485`. Build-and-stage prototype [#736](https://github.com/guiltythreee/Limitless/pull/736) passed its non-production staging validation and Wrangler dry-run in run #50122868597. Legacy Supabase Bookkeys/Lectern rows remain untouched; no cleanup or destructive migration is authorized.
**Tracking issue:** [#697 — Data durability, safe major updates, and downloadable offline sections](https://github.com/guiltythreee/Limitless/issues/697)
**Current base at evidence capture:** `bca5ee264f5f478c4f6d8b07fe150fa957a6b760` (17 December 2026).
**Production:** Cloudflare Worker, `https://limitless.beyondthelimits.workers.dev`.

## User outcome

A user can update Limitless without losing any existing work, recover their data if browser storage or an update fails, and deliberately download selected study sections for offline use. Offline capability must be described accurately per section and feature; no blanket offline promise.

## Current architecture evidence

- `docs/CLOUD_SYNC_STORAGE_REGISTRY.md` is the explicit allowlist for localStorage keys mirrored by `supabase/cloud-sync.js`. Unknown keys remain local-only.
- `supabase/README.md` documents local-first localStorage mirroring, account-scoped Supabase `user_progress`, per-account outbox/replay, tombstones, account-switch isolation and foreground hydration. The adapter does not cover IndexedDB-only or server-side data.
- Bookkeys' original PDF/EPUB bytes and artwork live in the `bookkeys-lib` IndexedDB database (`meta` and `files` stores). The existing cloud-sync allowlist was also syncing book-specific localStorage records; PR #713 corrects this. Preserve Bookkeys backup/import and preservation tests.
- Math Trainer Phase 6 PR #658 verifies selected records across its storage adapter, JSON serialization and additive import path. The production browser download/upload round-trip and post-reload persistence passed in Cloudflare deployment #50122391969; airplane-mode reload remains untested.
- A recursive current-main tree inspection now covers 1,601 paths and finds no service-worker/Workbox/Cache Storage/web-manifest implementation path; code search finds no `navigator.serviceWorker`, `caches.open`, `navigator.storage.persist()` or `navigator.storage.estimate()` use. This makes a first-party section-download architecture not yet established; inspect build outputs and runtime dependencies before choosing one.
- Repository-wide rules already require protection of localStorage, IndexedDB, imported books, annotations, progress, rewards, account state, Supabase rows and migrations. This project makes those protections executable for major releases.



## Phase 0 audit: privacy and storage boundary findings — 17 December 2026

### Confirmed issue

The existing `supabase/cloud-sync.js` allowlist was not aligned with the local-only book-data requirements:

- It explicitly allowed Bookkeys settings, game state, shelves, reward ledger and background migration flags.
- It accepted all `bookkeys:chap:`, `bookkeys:draft:`, `bookkeys:lib:` and other `bookkeys:*` keys by prefix, including chapter maps, user-authored typing drafts, book positions and library identifiers.
- It explicitly allowed `limitless.bookTracker.v1`, which belongs to Lectern. Lectern's own project plan says its reading data remains on-device and is not sent to Supabase.
- Bookkeys LSR-1 reward records can contain page fingerprints/derived identifiers; these are not suitable for cloud sync under the owner's privacy boundary.

### Remediation merged

PR [#713](https://github.com/guiltythreee/Limitless/pull/713) merged as `e1d40c8632ba68c3e8bb0949f8c7ce82445534db`.

1. The merged adapter rejects the entire `bookkeys:*` namespace plus all `bookkeys-lsr1-*`, `limitless.bookTracker.*` and `limitless.lectern.*` keys from sync, guest import-to-cloud and outbox replay.
2. All existing legacy Bookkeys/Lectern rows in `user_progress` remain untouched. No cleanup query, deletion, or account-wide data operation was included.
3. The server-side `BEFORE INSERT OR UPDATE` trigger is included in `supabase/schema.sql` as a write-prevention safeguard for older deployed clients. **Production application of this SQL is not verified**; applying it adds protection against future writes and does not remove existing rows.
4. The merged adapter filters legacy Bookkeys/Lectern namespace entries from stored sync outboxes. If an older release moved Bookkeys records into the local guest snapshot, it restores them to localStorage when absent and preserves those snapshot rows; it never uploads them.
5. Regression tests for current/future Bookkeys/Lectern namespace records, reward fingerprints, ignored legacy cloud rows and recovery of guest/outbox records passed in the merged PR workflow.
6. The existing Build Logical Reasoning workflow validates cloud-sync regression: `logical-reasoning-source`'s `npm run test:rewards` runs `node ../supabase/cloud-sync.test.mjs`, and its path filter includes `supabase/**`. No duplicate workflow was added..

### Confirmed boundaries and remaining questions

- Original user files and artwork are in IndexedDB `bookkeys-lib` stores `meta` and `files`; the cloud-sync adapter has no IndexedDB data path. Do not introduce one.
- The existing Bookkeys JSON backup exports Bookkeys localStorage keys but excludes IndexedDB book blobs. It is a user-controlled local download, not a server upload. Preserve that distinction.
- All Lectern `limitless.bookTracker.*` and `limitless.lectern.*` records remain device-local. The server-side trigger blocks future writes from older clients after the updated schema is applied; it does not delete legacy rows.
- The storage registry is an allowlist; the updated Supabase trigger enforces the Bookkeys/Lectern local-only boundary even for outdated clients after schema application. Existing legacy rows remain untouched. No global replacement datastore or cleanup job is needed; scope is to correct the allowlist and add release contracts.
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
| CP Learning Centre / Road to Red | `limitless.cp.learning-centre.v1`, `limitless.codeforces-red.training.v1` | Device-local; not in the sync allowlist | Included in Competition backup v4; PR #747 merged with validation, rollback, legacy-import and reset-isolation tests | Existing Competition export/import supports user-controlled cross-device transfer; records remain local-only until a user imports a backup. |
| Approved course progress | `hc3-progress-v3`, `la-progress-v1`, `lr-progress-v1`, `mm-mt*-v1`, and other registered keys | Account-scoped Supabase mirror via the explicit allowlist | Existing local-first progress and outbox; Math Trainer export path exists | Validate each module's migration/backup coverage and account-switch behavior. |
| Competition / CP problem data | Registered regional-qualification, account, Codeforces problemset, mistake-tag, note and virtual-contest keys | Account-scoped Supabase mirror | Competition has a module backup; several CP subrecords are mirrored | Check local recovery snapshots and module-level export completeness; keep local-only CP checklist separate. |

This table is a first-pass classification from the inspected owners and registry, not a claim that every key/store has been inventoried. Continue the Phase 0 scan before selecting a generic backup format.

### Additional failure-mode findings

- **Math Trainer silent persistence failure — fixed:** PR #740 (`4d795f31`) adds a persistent accessible warning, in-memory retry for failed writes, and write-blocking after failed reads so fallback data cannot overwrite an existing record. The exact-head Node regression and existing Playwright suite passed (2/2 browser tests). Browser eviction and deliberate site-data clearing remain possible; this does not replace export or persistent-storage requests.
- **Bookkeys backup scope:** the existing Bookkeys v1 backup serializes Bookkeys localStorage keys only; the original PDF/EPUB Blob records and artwork stored in IndexedDB are not included. This is consistent with the owner's instruction not to upload books, but it means a browser data eviction/site-data clear can remove the device's imported copy. Keep the source file with the user so they can re-import it; do not add automatic server backup or cloud book identification.
- **Lectern backup scope:** the JSON backup includes outlines/ticks, annotations, fingerprints and optional annotation attachments, but not the original source PDF from the browser's local file store. Retain the original PDF with the user.
- **Storage quota:** no first-party shared browser-storage health/eviction handling was found. In addition to `navigator.storage.persist()`/`estimate()`, individual IndexedDB transactions and localStorage writes need surfaced errors. Math Trainer is a confirmed silent-failure case, not merely a theoretical risk.


### Offline runtime dependency audit — Math Trainer candidate (17 December 2026)

The current-main recursive tree contains 1,601 tracked files. No service worker, Workbox, Cache Storage, web manifest or first-party offline package manager exists. Code searches found no navigator.serviceWorker, caches.open, navigator.storage.persist(), navigator.storage.estimate() or explicit QuotaExceededError handling.

Math Trainer is the strongest first pilot candidate because its practice engine is local-first and its dependency closure is compact:

- **Page and styles:** tools/math/index.html; base.css, math.css, math-theme.css, and root theme-backgrounds.css.
- **Local scripts:** site-theme.js, math-theme.js, math-rewards.mjs, skill-taxonomy.js, engine.js, storage.js, math-ui.js, math-xp.js, learner-model.js, exercise-planner.js, retention-review.js, math-coach.js, run-state.js, trick-progression.js, assessment.js, and game.js.
- **Transitive modules:** math-rewards.mjs imports shared/rewards.mjs; game.js dynamically imports learning-intelligence.mjs, which imports shared/studies/intelligence.mjs.
- **Images:** root shared theme images under themes/shared/ and Math Trainer portrait/landscape images under tools/math/themes/{dark,light}/; root favicon /favicon.svg.
- **Only remote script:** https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2, used for optional account authentication and cloud sync. supabase/client.js, supabase/cloud-sync.js and supabase/auth.js fail closed when the SDK/client is unavailable; local practice does not require the remote service. PR [#753](https://github.com/guiltythreee/Limitless/pull/753) defers the SDK and dependent scripts so the CDN request does not block HTML parsing, and adds a static dependency-closure test to the existing Maths Trainer regression runner; its exact-head checks passed and it merged as `b6ab9be`.
- **Local progress boundary:** limitless.math.v1.runs, .attempts, .prefs, .meta, .profile, .assessments, .assessmentDraft are localStorage records; .topic is sessionStorage; limitless-math-lsr1-v1 is the separate local reward ledger. Do not place any user progress, reward, account, auth or upload data in a shared static cache.

This is a dependency inventory, **not an offline-capability claim**. There is still no service worker or user-controlled section download, and no airplane-mode reload test. Before the pilot can be labelled offline, the future package must precache the complete local dependency closure, keep Supabase sign-in/sync explicitly online-only, verify reload and supported exercises in airplane mode, and prove cache updates are atomic with rollback to the last-known-good package. Other sections require their own full dependency graphs before rollout.

### Storage write-failure audit — first pass (17 December 2026)

The first cross-module scan confirms that Math Trainer was not the only silent-write risk. The full owner/caller audit is still in progress; the following are concrete code paths, not a claim that every storage path has been reviewed:

| Owner | Current write/error behavior observed | Follow-up |
|---|---|---|
| Math Trainer | PR #740 surfaces read/write errors, holds failed writes for retry, and blocks fallback writes after failed reads. | Merged and tested. |
| Probability / Linear Algebra / Logical Reasoning | Each app's app/lib/store.ts catches localStorage write errors and returns false from persist(); commit() returns that boolean, but startup/migration/hydration writes ignore it. UI handling of commit(false) still needs tracing. | Add a visible degraded-save state and ensure all mutation/startup paths report failures; preserve reward semantics and cloud-hydration ordering. |
| Metallurgy course progress | app/lib/progress.ts and app/platform/course-progress.ts catch and discard localStorage write failures; callers receive no save result. | Surface failures through the course UI and test per-course progress/reward writes. |
| CP Learning Centre / Road to Red / Codeforces problem and contest state | cp-learning-centre.js and codeforces-red.js swallow save exceptions; codeforces-problems.js and codeforces-contests.js also suppress failures for saved problems, notes, mistake tags and contest state. | Keep local-only keys local; add visible failure reporting and verify existing Competition backup v4 recovery. |
| Competition | competition.js verifies the saved JSON by reading it back and updates its storage-note UI on success/failure; unreadable previous data is copied to a .recovery key when storage permits. | Keep this as the stronger existing pattern; test recovery-copy failure and import rollback. |
| Lectern IndexedDB | tools/lectern/store.mjs rejects request and transaction errors/aborts rather than swallowing them. | Audit UI callers to confirm rejected writes become visible and do not discard in-memory edits. |
| Bookkeys IndexedDB | bookkeys-v1-database.ts rejects request errors and transaction abort/error events. | Preserve; verify all import/write UI callers present recoverable failure states. |
| Course drafts / Meta / theme preferences | Course drafts and Meta use direct localStorage writes; theme helpers catch preference failures silently. | Classify user-authored drafts/rewards as important; theme preference can remain best-effort. |

No module calls navigator.storage.persist() or navigator.storage.estimate(), and no common storage-health UI/event contract exists. The local platform API is the first candidate: request persistence only after an explicit user action, show the grant/denial result, estimate usage/quota, and report actual write/transaction failures from the owning module. A persistence grant is best-effort, not a backup. Do not introduce a second data store or claim that a shared quota estimate prevents write failures.

### Phase 0 follow-on implementation checkpoints

- **Math Trainer persistence:** PR #740 merged; failed browser-storage reads/writes are visible and retryable, with regression and browser checks passed.
- **CP local recovery:** PR #747 merged; the existing Competition backup v4 includes both local-only CP checklists, validates before restore and rolls back partial writes. The reset path intentionally leaves these separate records untouched.
- **Statistics export reproducibility:** PR #749 merged; the source build ran twice with identical source-derived build IDs and produced byte-identical output. The generated Statistics export is now being republished through the existing publisher; do not revive or merge the closed build-churn PR #748.
- **Cloudflare publication:** the earlier deployment attempt failed at the static-export freshness gate. Probability and Logical Reasoning export refreshes have merged; the Statistics export must be generated and merged before retrying production deployment.
- **Supabase server guard:** the SQL trigger is present in the merged schema file, but production application is unverified. No Supabase cleanup or row deletion is allowed.

### Safety decision

Bookkeys book files, book-identifying metadata, chapter maps, drafts, positions, annotations and reward fingerprints stay local. Bookkeys progress sync/backup across devices is deferred. Lectern's local reading tracker/fingerprints also stay local. Existing local user data must remain intact. The owner confirmed that legacy Supabase Bookkeys/Lectern rows are insubstantial and must remain untouched; current clients ignore them, and no cleanup is planned.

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


## Latest integration and deployment evidence — 17 December 2026

- Current integration base at capture: `bca5ee264f5f478c4f6d8b07fe150fa957a6b760`.
- Cloudflare deployment #50122391969 passed all production deployment and verification steps after Statistics export PR #754. Worker version: `c4a1a2ff-4f96-442e-b16e-08c15319e485`.
- All five export `.source-commit` markers match their declared source pathspecs at the current main checkpoint. No deployment freshness bypass was introduced.
- Math Trainer dependency-closure PR #753 passed and merged. PR #759 was closed unmerged as a duplicate; its exact code/test files already match main.
- The build-and-stage prototype run #50122868597 passed all five module builds, isolated stage-tree validation, source/cache exclusion checks, Statistics repeat-build determinism and Wrangler dry-run. The 47,356,712-byte stage artifact was uploaded. This does not validate live Worker cache/version skew, interrupted rollout or rollback.
- **Still not verified:** production application of the `supabase/schema.sql` write-prevention trigger. Cloudflare deployment does not apply Supabase SQL. Do not claim the older-client server-side guard is active until the schema change is applied and inspected through the Supabase migration path.
- **Data preservation:** no Supabase cleanup/deletion, local book upload, user-data migration or destructive operation occurred.


## Latest production verification — 17 December 2026

Cloudflare deployment run #50127284611 succeeded on Worker version `8ddf6067-b3a1-48a5-acbb-07fdcc8dcd3b`. The deployment includes the merged Bookkeys client-side local-only guard (PR #713), Maths Trainer storage-failure retry path (PR #740), Math Trainer offline dependency-closure foundation (PR #753), and local CP backup (PR #747). Production smoke tests verified Bookkeys routes/assets and iframe rendering, Math Trainer HTML/retention scheduler, the published study routes, and the 300-document search index.

**Important remaining boundary:** the PostgreSQL trigger in `supabase/schema.sql` is not applied by Cloudflare deployment. A live Supabase migration is still required before older clients are blocked server-side. The current client-side guard prevents the new client from uploading Bookkeys book content, but do not claim the server-side boundary is active until the migration is applied and verified.
