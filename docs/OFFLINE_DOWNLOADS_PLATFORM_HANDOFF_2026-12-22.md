# Limitless downloadable learning and offline platform

**Status:** Platform initiative active; existing offline work is preserved. This handoff is the current continuation point for issue [#697](https://github.com/guiltythreee/Limitless/issues/697).
**Baseline:** `main` at `ace4741ce9ccc04d63059f5fce180740140f5478` (22 December 2026).
**Production boundary:** Documentation and project coordination only in this checkpoint. No runtime, learner data, Supabase schema, Cloudflare configuration or production deployment was changed.

## User outcome

A learner can select a useful lesson, chapter, paper, problem set or practice collection, save it on their device, disconnect from the internet, reopen it and continue the supported learning activity. The UI must state exactly which activities remain online-only.

This is selective offline learning, not a blanket claim that every Limitless feature works offline.

## Reuse decision

**Decision: Borrow existing first-party implementations; do not create a competing package store or global service worker.**

Evidence inspected on the baseline:
- `docs/OFFLINE_DOWNLOADS_STANDARD.md` — existing artifact-selection, privacy, package, validation and release rules.
- `shared/offline/standalone-export.js` — shared standalone HTML packaging helper used by the Guesstimation, Calculus and Game Theory exports.
- `codeforces-red/codeforces-offline.js` and `codeforces-red/codeforces-offline-sw.js` — Codeforces package/library lifecycle, IndexedDB records, scoped shell cache, refresh/remove and local drafts.
- `tools/math/offline.js`, `tools/math/offline-sw.js`, `tools/math/offline-manifest.cjs` — Math Trainer's scoped static asset package, staged cache promotion and failure recovery.
- `shared/site-nav.mjs` and root `index.html` — canonical global navigation and home entry points.
- Merged PR [#1011](https://github.com/guiltythreee/Limitless/pull/1011) — Codeforces offline problem library.
- Merged PR [#1032](https://github.com/guiltythreee/Limitless/pull/1032) — Math Trainer offline pack.
- Merged PR [#1047](https://github.com/guiltythreee/Limitless/pull/1047) — Guesstimation standalone export.
- Merged PR [#1056](https://github.com/guiltythreee/Limitless/pull/1056) — Calculus and Game Theory standalone exports.

**Architecture decision:** The existing implementations own their own data and runtime boundaries. The shared standalone exporter owns portable single-file HTML packaging only. Codeforces and Math Trainer retain their section-scoped IndexedDB/Cache Storage implementations. The missing platform capability is a common user-facing Downloads view and a small adapter contract that can aggregate package metadata/actions without moving section data into a new global database.

No external dependency is justified by the inspected local code. Browser-native Blob, Fetch, IndexedDB, Cache Storage and StorageManager APIs remain the default primitives. Do not add Workbox, a second PWA framework, a global service worker or a new database without a demonstrated compatibility gap and a separate reuse decision.

## Platform design

### 1. Shared Downloads experience

Add a single Downloads entry to the canonical site navigation. The page aggregates supported packages from registered section adapters and exposes:
- downloaded item, owning section and package type;
- package/content version and last update time;
- stored size and integrity/availability status when the adapter can provide them;
- offline capabilities and explicit online-only limitations;
- open, update/refresh, remove and retry actions only when the adapter supports them;
- storage usage/quota estimate where supported, with best-effort persistence status and honest browser limitations.

The view must not claim that browser-managed downloads can always be enumerated. Standalone HTML exports saved through the browser/OS download flow remain user-managed files unless a browser-supported, explicit import/index flow is added later. Do not imply that a browser download automatically appears in the central library.

### 2. Adapter contract, not a second package store

Define a small shared adapter interface for section-owned packages. Each adapter owns its existing store and implements the applicable operations:
- `list()` — return normalized metadata for packages the section already owns;
- `download(selection)` — start an explicit user-initiated package download;
- `update(packageId)` — stage and validate a replacement while preserving the last-known-good package and learner-authored data;
- `remove(packageId)` — remove only the selected package, never adjacent learner data;
- `open(packageId)` — open the offline entry point;
- `getCapabilities(packageId)` — describe supported offline activities and online-only dependencies.

Adapters may omit unsupported operations. The aggregator must tolerate an unavailable section adapter and show a truthful partial state rather than blocking all downloads. Keep package payloads and learner progress in the owning section's existing store; central aggregation is metadata/action federation, not data relocation.

### 3. Package contract

Structured packages should expose:
- stable package ID and section ID;
- package schema version and source content version/revision;
- created/updated timestamps;
- required asset list or content manifest;
- integrity metadata (SHA-256 where the package format supports deterministic byte verification);
- byte size and optional license/attribution metadata;
- supported offline capabilities and explicit omissions.

Downloads must fail closed when required assets, modules, images or integrity checks fail. Updates must stage separately, verify completeness, then promote atomically where the storage API permits. Preserve the previous complete package on interruption, quota failure or failed validation. Never silently overwrite drafts, progress, bookmarks, mastery, annotations or other learner-authored state.

### 4. Storage and privacy

- Prefer each module's existing IndexedDB/Cache Storage owner. Do not introduce a global package database.
- Request persistent storage only after a clear user action and only where supported; show that a grant is best-effort. Display `navigator.storage.estimate()` data when available and handle quota/transaction errors.
- Keep auth tokens, Supabase responses, private/account data, cloud-sync outboxes, telemetry, user uploads and learner progress out of static package caches.
- Bookkeys-imported PDF/EPUB bytes and derived content/identifiers stay in the existing local Bookkeys IndexedDB. They must never enter shared Cache Storage, a server package, telemetry or cloud sync.
- Lectern source PDFs and local reading records remain device-local. Do not add book/progress server records or cross-device sync as part of offline downloads.
- Remove only package-owned entries. Never clear origin-wide caches or IndexedDB databases.

### 5. Service-worker boundary

Do not install a global service worker as part of this initiative. Keep existing section-scoped workers scoped. A new worker is permitted only when a section's verified offline task requires it and its scope, cache names, navigation fallback and upgrade lifecycle are independently tested. Static standalone exports should continue to work without a service worker.

## Adoption register

| Section | Preferred artifact | Current status | Next decision/action |
|---|---|---|---|
| Codeforces | Selected problem packages: statement, bounded images, public samples and local drafts | Implemented; offline reading/editing works. Judge0 compilation/execution remains online; hidden tests and official verdicts are not part of the package. | Keep existing adapter/store; expose package metadata/actions to the shared Downloads view. |
| Math Trainer | Offline practice/static asset pack | Implemented and merged; progress remains separate from static package. | Expose its package metadata/actions; retain existing scoped worker and staged replacement behavior. |
| Guesstimation | Single-file HTML lesson/practice export | Implemented; disconnected-browser acceptance passed. | Keep browser-managed file export; do not misrepresent it as centrally managed storage. |
| Calculus | Single-file HTML course export | Implemented in #1056; disconnected-browser acceptance passed. | Keep shared exporter; update course content version metadata if needed. |
| Game Theory | Single-file HTML course export | Implemented in #1056; disconnected-browser acceptance passed. | Keep shared exporter; external Evolution of Trust simulation remains online. |
| Probability | Selected topic/lesson packs | Not yet implemented. Static export exists; stable portable lesson manifest and progress boundary must be verified. | Audit canonical lesson IDs, prerequisites, assets and answer-reveal behavior before selecting a pilot pack. |
| Statistics | Selected topic/dataset/exercise packs | Not yet implemented. Static export exists. | Audit stable IDs, dataset licensing/size and renderer dependencies; do not clone the Next.js app. |
| Linear Algebra | Selected topic packs with formulas, figures and exercises | Not yet implemented. Static export exists. | Audit stable IDs, figures and practice dependencies; preserve current progress contract. |
| Logical Reasoning | Selected problem-set packs with answer/explanation separation | Not yet implemented. Static export exists. | Audit stable IDs and answer reveal; package only complete learner tasks. |
| Metallurgy | Individual papers/model solutions and selected course packs | Paper/solution assets already exist; whole-app offline packaging is not appropriate. | Inventory downloadable files, licensing/attribution and course-scoped bundles. |
| CSES and other problem catalogues | Selected problem sets, statements and public samples | No shared adoption is claimed. | Audit actual integration/source access and terms before implementation; do not assume all CSES assets are redistributable. |
| Quant Trading | Quant-specific notes, case studies and exercises | Candidate only. | Download only material not already owned by Mathematics; avoid duplicate probability/statistics/linear-algebra packages. |
| Game Theory / Guesstimation / interview preparation | Exercises, case studies and reference sheets | Some existing exports already cover Game Theory and Guesstimation. | Add only distinct, complete resources with clear offline value. |
| Bookkeys | User-imported books and local reading assets | Existing original books remain local in Bookkeys IndexedDB. | Preserve current local reader; never copy imported book files into generic shared downloads/caches. |
| Lectern | User-selected PDFs and local reading state | Local-first reader; source PDFs remain device-local. | Preserve existing local storage; no server upload or progress sync. |

## Delivery sequence

1. **Platform contract and inventory:** confirm adapter API, package metadata, current storage owners, section capabilities, rights/licences and existing test runners. Keep this contract small; do not force standalone exports into structured-package lifecycle.
2. **Central Downloads UI:** add canonical navigation entry and a responsive page that aggregates only adapters that can safely report package metadata. Start with Codeforces and Math Trainer. Show useful empty, partial, quota and storage-unavailable states.
3. **Integrate existing implementations:** add adapters for Codeforces and Math Trainer without changing their package formats or migrating learner data. Keep Guesstimation/Calculus/Game Theory as browser-managed file exports.
4. **Academic content pilots:** audit and implement selected packs for Probability, Statistics, Linear Algebra and Logical Reasoning only after stable IDs, asset closure, answer separation and progress boundaries are demonstrated.
5. **Metallurgy resources:** expose individual papers/model solutions and course-scoped resources with explicit licence and size metadata.
6. **Programming practice expansion:** audit CSES and other catalogues, terms, statement/sample availability and offline execution boundaries before adoption.
7. **Quantitative learning:** add distinct Quant Trading, Game Theory and Guesstimation reference/practice resources where they add value and do not duplicate canonical Mathematics content.
8. **Reading integration:** retain Bookkeys/Lectern local-only files and reading data; add no shared-cache or server path for imported books.
9. **Cross-section acceptance:** test download, interruption/retry, update rollback, remove isolation, quota failure, cold reload and actual disconnected use in a fresh browser context for each adapter.

## Acceptance gates

A section is not marked offline-ready because a file downloaded successfully. For each advertised package:
- download it while online;
- verify required assets and package integrity;
- close the original tab and open a fresh browser context with network disabled;
- reopen the section/package and complete its advertised reading, navigation, practice or editing task;
- assert there are no failed required-resource requests, uncaught page errors or hidden network dependencies;
- verify online-only actions are visibly labelled and fail gracefully;
- interrupt a download and verify no partial package is advertised as complete;
- update a package and verify the previous complete version and all learner-authored data survive failure;
- remove a package and verify unrelated packages, drafts, progress, books, annotations and caches remain intact;
- test storage quota/persistence behavior and responsive keyboard/screen-reader use.

The release gate must run against the exact PR head. Production deployment remains governed by the existing five-export freshness guard and normal Cloudflare release workflow; no offline change may bypass it.

## Known limitations and non-goals

- Offline availability is device/browser-profile specific; browser storage may be evicted or cleared by the user.
- Cloud sync, authentication, live leaderboards, contests, AI tutoring and external APIs remain online unless separately implemented and tested.
- Codeforces offline packages do not include Judge0 or official hidden tests.
- A standalone HTML file is a user-managed download, not automatically part of the central Downloads inventory.
- This initiative does not provision hosted compilers, Judge0 infrastructure, paid services or new external storage.
- No Copilot capability, token, subscription or workflow is assumed.
- No production deployment, database migration, destructive storage cleanup or user-data migration is authorized by this handoff.
