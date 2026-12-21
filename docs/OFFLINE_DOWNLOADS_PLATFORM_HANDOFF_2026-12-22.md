# Limitless downloadable learning and offline platform

**Status:** Shared Downloads manager and first offline-learning pilots are merged and production-verified. This handoff is the current continuation point for issue [#697](https://github.com/guiltythreee/Limitless/issues/697).
**Production baseline:** The root Worker and static assets were deployed and smoke-tested from main `547d4dcfcbc67273e3d6349656ef3ce33de543a0` by [run #50914030895](https://github.com/guiltythreee/Limitless/actions/runs/50914030895). Production Worker version: `c6bae783-bf11-463a-bf99-4e72f52bdf75` (22 December 2026). No database migration, learner-data migration, paid infrastructure or global service worker was introduced.

## Current delivery

- [PR #1065](https://github.com/guiltythreee/Limitless/pull/1065) added the central `/downloads/` page and metadata aggregator. It lists existing Codeforces and Math Trainer packages without relocating their data. Its `/downloads/` service worker caches only the manager shell and is restricted to that path.
- [PR #1067](https://github.com/guiltythreee/Limitless/pull/1067) added MT200 paper/model-solution downloads and a practice-workspace download action. Chromium verified all eight paper/solution files and selected-paper behavior.
- [PR #1070](https://github.com/guiltythreee/Limitless/pull/1070) published the fresh Metallurgy static export through the protected-main publisher. The exact source build, course regressions, MT200 browser acceptance, five-module isolated asset-tree assembly and Wrangler dry-run passed before merge.
- [PR #1073](https://github.com/guiltythreee/Limitless/pull/1073) extended the existing exact-Worker-version production smoke to verify `/downloads/`, its CSS/module/worker/shared adapter assets, and the `/downloads/` worker-scope boundary.
- [PR #1074](https://github.com/guiltythreee/Limitless/pull/1074) fixed the Downloads refresh control so it is re-enabled after an asynchronous refresh attempt.
- [PR #1064](https://github.com/guiltythreee/Limitless/pull/1064) added a single-file Logical Reasoning problem-set export. It preserves stable question keys and the module's single-select, multi-select and numeric grading/answer semantics; it excludes learner progress.
- [PR #1077](https://github.com/guiltythreee/Limitless/pull/1077) added selected-lesson offline HTML downloads to Probability. The file includes objective, theory, formulas, worked examples and any available quiz questions; preserves the Probability single/multi/numeric grading rules; and excludes prerequisites and learner state. Exact-head unit/grader parity, static build and disconnected Chromium acceptance passed.
- [PR #1079](https://github.com/guiltythreee/Limitless/pull/1079) published the fresh Probability static export containing the lesson download action.
- [PR #1082](https://github.com/guiltythreee/Limitless/pull/1082) extracted `shared/offline/lesson-export.ts`, a dependency-free selected-lesson HTML/CSP/quiz renderer with shared single/multi/numeric grading. Probability and Linear Algebra use thin module-owned wrappers for branding and explicit exclusions; the shared Chromium audit is used by both source workflows.
- [PR #1087](https://github.com/guiltythreee/Limitless/pull/1087) published the fresh Linear Algebra export containing the selected-lesson download action. The Matrix Lab, chapter tests, Analysis/Coverage and Experiment tabs are explicitly excluded.
- The shared-renderer source release refreshed all five generated exports: Statistics #1083, Logical Reasoning #1084, Probability #1085, Metallurgy #1086 and Linear Algebra #1087. All five were validated and merged before the production freshness gate ran.
- Production run [#50914030895](https://github.com/guiltythreee/Limitless/actions/runs/50914030895) deployed Worker `c6bae783-bf11-463a-bf99-4e72f52bdf75` after all five export freshness gates passed. Exact-version production verification passed for `/probability/`, `/linear-algebra/`, `/downloads/`, the Downloads CSS/module/worker/shared adapter assets and worker-scope contract, the remaining published routes/assets, Maths Trainer production browser/progress-backup acceptance, and the 353-document production search index.

### Central Downloads v1 boundary

- The central page currently discovers structured packages owned by Codeforces and Math Trainer. It reports section, package kind/version, capabilities/limitations, available size metadata and storage usage.
- The manager can remove a Codeforces problem package or Math Trainer static pack only when the section adapter explicitly advertises removal. Codeforces `customTests` and drafts are preserved; Math Trainer removal deletes only its own pack/stage caches. Learner progress remains separate.
- Section-owned pages still own download/update initiation. Standalone HTML exports (Guesstimation, Calculus, Game Theory, Logical Reasoning, selected Probability lessons and selected Linear Algebra lessons) and direct Metallurgy paper files are browser/OS-managed downloads; they are not falsely presented as central-library packages.
- The central page's shell can reopen offline after one successful online visit. Its service worker caches only manager shell assets under `/downloads/`; it does not cache packages, learner data or other sections.
- Storage persistence is user-initiated and best-effort. Browser eviction, manual site-data clearing, profile loss and device loss remain possible.

## User outcome

A learner can select a useful lesson, chapter, paper, problem set or practice collection, save it on their device, disconnect from the internet, reopen it and continue the supported learning activity. The UI must state exactly which activities remain online-only.

This is selective offline learning, not a blanket claim that every Limitless feature works offline.

## Reuse decision

**Decision: Borrow existing first-party implementations; do not create a competing package store or global service worker.**

Evidence inspected on the baseline:
- `docs/OFFLINE_DOWNLOADS_STANDARD.md` — existing artifact-selection, privacy, package, validation and release rules.
- `shared/offline/standalone-export.js` — shared whole-page standalone HTML packaging helper used by the Guesstimation, Calculus and Game Theory exports.
- `logical-reasoning-source/app/lib/offline-export.ts` and `probability-source/app/lib/offline-export.ts` — module-owned selected-content renderers for question sets and lessons. They serialize only content and grading data, not the surrounding application or learner-progress store.
- `codeforces-red/codeforces-offline.js` and `codeforces-red/codeforces-offline-sw.js` — Codeforces package/library lifecycle, IndexedDB records, scoped shell cache, refresh/remove and local drafts.
- `tools/math/offline.js`, `tools/math/offline-sw.js`, `tools/math/offline-manifest.cjs` — Math Trainer's scoped static asset package, staged cache promotion and failure recovery.
- `shared/site-nav.mjs` and root `index.html` — canonical global navigation and home entry points.
- Merged PR [#1011](https://github.com/guiltythreee/Limitless/pull/1011) — Codeforces offline problem library.
- Merged PR [#1032](https://github.com/guiltythreee/Limitless/pull/1032) — Math Trainer offline pack.
- Merged PR [#1047](https://github.com/guiltythreee/Limitless/pull/1047) — Guesstimation standalone export.
- Merged PR [#1056](https://github.com/guiltythreee/Limitless/pull/1056) — Calculus and Game Theory standalone exports.

**Architecture decision:** The shared standalone exporter owns whole-page app-snapshot packaging for self-contained experiences. `shared/offline/lesson-export.ts` owns selected-lesson HTML/CSP/quiz packaging and its stateless grader; Probability and Linear Algebra keep thin module-owned wrappers for discipline metadata and exclusion notes. Logical Reasoning retains its module-owned question-set renderer because its content schema differs. Codeforces and Math Trainer retain their section-scoped IndexedDB/Cache Storage implementations. The common Downloads view and its first two adapters are implemented; v1 federates package metadata and safe removal without moving section data into a new global database. Section-owned UIs remain responsible for initiating downloads and updates.

No external dependency is justified by the inspected local code. Browser-native Blob, Fetch, IndexedDB, Cache Storage and StorageManager APIs remain the default primitives. Do not add Workbox, a second PWA framework, a global service worker or a new database without a demonstrated compatibility gap and a separate reuse decision.

## Platform design

### 1. Shared Downloads experience

Add a single Downloads entry to the canonical site navigation. The production page aggregates supported packages from the Codeforces and Math Trainer adapters and exposes:
- downloaded item, owning section and package type;
- package/content version and last update time where available;
- stored/estimated size and section-reported status;
- offline capabilities and explicit online-only limitations;
- a link back to the owning section for open/update/download actions, plus remove only when the adapter explicitly supports safe removal;
- origin storage usage/quota estimate where supported, with user-initiated best-effort persistence and honest browser limitations.

The view must not claim that browser-managed downloads can always be enumerated. Standalone HTML exports saved through the browser/OS download flow remain user-managed files unless a browser-supported, explicit import/index flow is added later. Do not imply that a browser download automatically appears in the central library.

### 2. Adapter contract, not a second package store

Keep the shared adapter interface small and section-owned. The current v1 adapters implement:
- `list()` — return normalized metadata for packages the section already owns;
- `remove(packageId)` — remove only the selected package, never adjacent learner data, and only when safe removal is supported;
- capability/limitation metadata for each package.

Download, update and open remain actions of the owning section UI in v1; the central page links back to that section instead of pretending to own those workflows. Future adapters may add those operations only after their own interruption, rollback, integrity and learner-data preservation contracts are tested. The aggregator tolerates an unavailable section adapter and shows a truthful partial state rather than blocking all downloads. Keep package payloads and learner progress in the owning section's existing store; central aggregation is metadata/action federation, not data relocation.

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
| Codeforces | Selected problem packages: statement, bounded images, public samples and local drafts | Implemented; central Downloads lists packages and supports targeted removal. Judge0 compilation/execution remains online; hidden tests and official verdicts are not part of the package. | Keep existing adapter/store; do not migrate custom tests or drafts. |
| Math Trainer | Offline practice/static asset pack | Implemented; central Downloads lists/removes the pack; production browser/progress-backup acceptance passed. Progress remains separate from static package. | Retain existing scoped worker and staged replacement behavior. |
| Guesstimation | Single-file HTML lesson/practice export | Implemented; disconnected-browser acceptance passed. | Keep browser-managed file export; do not misrepresent it as centrally managed storage. |
| Calculus | Single-file HTML course export | Implemented in #1056; disconnected-browser acceptance passed. | Keep shared exporter; update course content version metadata if needed. |
| Game Theory | Single-file HTML course export | Implemented in #1056; disconnected-browser acceptance passed. | Keep shared exporter; external Evolution of Trust simulation remains online. |
| Probability | One selected lesson as self-contained HTML | Implemented in #1077; shared renderer in #1082; refreshed export #1085 production-published. Includes objective, theory, formulas, examples and available quiz; single/multi/numeric grading parity and disconnected Chromium acceptance passed. Prerequisites and progress are excluded. | Keep lesson-scoped and browser-managed; no full-course or central-library claim. |
| Statistics | Selected chapter or exercise pack | No offline download action. Static export #1083 was refreshed with the shared source release, but chapter/question content still needs a dedicated audit. | Audit stable IDs, dataset licensing/size, short-answer validation and solution reveal before selecting a complete offline task. |
| Linear Algebra | One selected lesson with formulas, worked examples and graded practice | Implemented in #1082 and production-published in #1087. Uses the shared selected-lesson renderer; the module's grader is parity-tested. Matrix Lab, chapter tests, Analysis/Coverage and Experiment tabs, prerequisites and learner state are excluded. | Keep lesson-scoped and browser-managed; do not imply Matrix Lab or the whole app is offline. |
| Logical Reasoning | Selected topic/sequence/archive question-set HTML | Implemented in #1064; refreshed export #1084 production-published. Single-file export preserves stable IDs, grading and answer reveal, excludes progress. | Keep as user-managed HTML; no full-app copy or central-library claim. |
| Metallurgy | Individual papers/model solutions | MT200 exposes all four paper/solution pairs and the practice workspace offers the selected pair; refreshed export #1086 is production-published. | Extend only to other course-scoped resources with explicit rights, size and task value; do not package the whole app. |
| CSES and other problem catalogues | Selected problem sets, statements and public samples | No shared adoption is claimed. | Audit actual integration/source access and terms before implementation; do not assume all CSES assets are redistributable. |
| Quant Trading | Quant-specific notes, case studies and exercises | Candidate only. | Download only material not already owned by Mathematics; avoid duplicate probability/statistics/linear-algebra packages. |
| Game Theory / Guesstimation / interview preparation | Exercises, case studies and reference sheets | Some existing exports already cover Game Theory and Guesstimation. | Add only distinct, complete resources with clear offline value. |
| Bookkeys | User-imported books and local reading assets | Existing original books remain local in Bookkeys IndexedDB. | Preserve current local reader; never copy imported book files into generic shared downloads/caches. |
| Lectern | User-selected PDFs and local reading state | Local-first reader; source PDFs remain device-local. | Preserve existing local storage; no server upload or progress sync. |

## Delivery sequence

1. **Platform contract and inventory:** complete for the first adapters; keep future additions narrow and evidence-based.
2. **Central Downloads UI:** complete and production-verified at `/downloads/`; v1 aggregates Codeforces and Math Trainer structured packages.
3. **Integrate existing implementations:** complete for Codeforces and Math Trainer without changing their package formats or migrating learner data. Guesstimation, Calculus and Game Theory remain browser-managed standalone HTML exports.
4. **Academic content pilots:** Logical Reasoning's question-set export is implemented. Probability, Statistics and Linear Algebra still need stable task manifests and progress/answer boundaries before a selected-pack pilot.
5. **Metallurgy resources:** MT200 paper/solution downloads are implemented and production-published. Other courses require their own rights, size and complete-task audit.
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
- No new production deployment, database migration, destructive storage cleanup or user-data migration is authorized by this handoff. The production deployment recorded above is complete and is not permission to bypass future release gates.
