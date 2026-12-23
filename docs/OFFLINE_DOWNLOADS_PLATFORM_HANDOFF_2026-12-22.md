## Latest verified checkpoint — 23 December 2026

**Current main:** `23cb0ff2fcb349bb3a49ec770faec6bcdbee62b6` (latest commits update project handoff documents only; latest code-bearing commit is `b5ac32055f0d0ace19ffd06717b7f76261aff0a1`).

- Central Downloads adapter registry PR [#1305](https://github.com/guiltythreee/Limitless/pull/1305) merged as `f2fc01e0da3e450fcb52e7051f42007eb020f127`. It extends the existing manager and leaves feature-owned stores/workers in Codeforces and Math Trainer. Exact-head browser and repository validation passed; all five static exports and isolated Cloudflare staging passed. No production deployment was triggered by this PR.
- Lectern EPUB chapter splitter PR [#1312](https://github.com/guiltythreee/Limitless/pull/1312) merged as `198321e897d4844f9055738645c39da179fcc66b`. It uses the shared EPUB navigation/spine parser and existing local JSZip runtime, exports contiguous spine ranges, filters EPUB3/NCX navigation and local resource dependencies, and preserves original EPUB bytes plus CFI annotations/attachments.
- EPUB resume acceptance correction PR [#1320](https://github.com/guiltythreee/Limitless/pull/1320) merged as `b5ac32055f0d0ace19ffd06717b7f76261aff0a1`. Exact-head Lectern Tests run [#51305603285](https://github.com/guiltythreee/Limitless/actions/runs/51305603285) passed the full Chromium EPUB acceptance. Duplicate follow-ups #1321 and #1322 were closed as superseded.
- Mainline Lectern Tests passed on exact main head `b5ac32055f0d0ace19ffd06717b7f76261aff0a1` in [#51305962364](https://github.com/guiltythreee/Limitless/actions/runs/51305962364). Bookkeys TypeScript Migration [#51305962308](https://github.com/guiltythreee/Limitless/actions/runs/51305962308) was still running at checkpoint time; recheck before claiming that check complete.
- Mainline release dispatch [#51305962212](https://github.com/guiltythreee/Limitless/actions/runs/51305962212) succeeded, but that workflow only dispatches the Cloudflare release owner. It does not itself prove a Worker deployment. No new deployment is claimed.

Known remaining scope: the EPUB splitter groups multiple TOC entries in a single XHTML spine document into one export unit. Supporting intra-document boundaries requires careful XHTML fragment/anchor rewriting and EPUB/CFI regression coverage. Real Android/iOS acceptance and representative publisher-PDF chapter-detection calibration are also outstanding. Do not alter source books, annotations, reading positions or learner data while extending this work.

---

# Limitless downloadable learning and offline platform

## Lectern offline reader update — 23 December 2026

- [PR #1274](https://github.com/guiltythreee/Limitless/pull/1274) is merged. Lectern has a feature-scoped service worker and reviewed application-shell manifest.
- [PR #1275](https://github.com/guiltythreee/Limitless/pull/1275) is merged as `b34232878985bebf58596da82872581f47c15e52`. Lectern now imports and reads EPUBs alongside PDFs, with TOC/spine chapter detection, CFI positions, CFI-anchored highlights/notes/markers and version-4 backups.
- Production deployment: [run #51280790454](https://github.com/guiltythreee/Limitless/actions/runs/51277954069), Worker version `58a9e24f-b62b-43a6-acd9-690050fd98e7`, deployed from main commit `3a0c0bee20a067fd0d77dcd2395cb085f64a1e59`.
- The production smoke passed the freshness gate for all five generated exports, verified the Lectern route, PDF viewer assets and all 12 EPUB/offline reader assets, and passed the broader route, asset-exclusion, Maths Trainer and search-index checks.
- [PR #1277](https://github.com/guiltythreee/Limitless/pull/1277) is merged. Post-merge production release [run #51280790454](https://github.com/guiltythreee/Limitless/actions/runs/51280790454) verified the EPUB runtime, parser modules, vendor licences and offline manifest/worker against deployed Worker `58a9e24f-b62b-43a6-acd9-690050fd98e7`.
- The worker caches only reader code, styles, fonts, local libraries and other reviewed application assets. It does not cache course content, PDFs, EPUBs, learner annotations, attachments, progress, account state or API responses.
- Existing site-wide Downloads manager remains separate. Lectern's offline shell is app-functionality availability, not a content-download package and not cloud sync.
- Authentication, Supabase sync and other network-dependent services remain online-only. The optional Appium harness is syntax-checked; real Android/iOS device execution is not claimed.

## Product-scope correction — offline feature availability

**Decision:** New cross-section offline work must make application functionality available offline; it must not let learners bulk-download Limitless-owned academic content. PR #1257 was closed because its generated per-course content packs violated this boundary.

- Cache reviewed application shells and feature code only. Keep course lessons, examples, question banks, answer keys and other academic content out of new shared offline bundles.
- Do not cache account/authentication state, Supabase responses, cloud-sync payloads, private API responses or learner records. Existing feature-owned local progress remains in its current storage.
- Keep service workers scoped to the owning feature. No global worker, duplicate package database or cross-feature storage migration.
- If app code and academic content are embedded in the same HTML/JS asset, do not cache it under an application-only claim until they are separated or the exact asset has been reviewed and classified.
- Preserve existing Codeforces and Math Trainer offline implementations. This scope correction does not delete existing local problem packages or change learner data. Any changes to those capabilities require their own explicit acceptance.
- Acceptance requires a real feature interaction after a cold offline reopen, with network-dependent data clearly unavailable and no false claim that backend functions work offline.

## Latest release checkpoint — 22 December 2026

**Production source commit:** `b124b2455084522f260f1c747f23aaaa2d9d12c7`.
**Production:** Cloudflare Worker version `cee20987-783a-4140-8555-a24a066f452f`, deployed and fully smoke-verified by [run #51032525082](https://github.com/guiltythreee/Limitless/actions/runs/51032525082).

- The shared Downloads manager, scoped service worker, static-export pipeline and existing module adapters remain the site-wide infrastructure. Do not build a separate download engine for each chapter.
- All five generated academic exports are current and deployed: Probability, Statistics, Linear Algebra, Logical Reasoning and Metallurgy. The export PRs were validated through the existing protected-main publisher and assembled into the same Cloudflare asset tree.
- The production smoke verified 19 routes, including `/downloads/`, `/metallurgy/mt200/`, `/metallurgy/mt200/practice/` and `/explore/`; it also checked the shared Downloads shell and graph assets.
- MT200 now has an in-app practice workspace with four papers, 87 questions and matching model solutions. The production smoke independently verified 22 + 22 + 22 + 21 question/solution pairs. Learners can reveal a question's model solution or open the complete marking scheme without leaving the course workspace.
- MT200 practice is an in-app learner workflow, not another download button or chapter-specific download engine. The course overview and practice workspace do not expose file-download controls; the existing shared platform remains responsible for the published static module and offline shell.
- Probability standalone HTML lesson export and the five academic static exports continue to use the existing shared standalone exporter and module-specific adapters. Offline reading, local practice, local saving and code execution remain separate capabilities.
- Maths Trainer production offline/progress-backup acceptance passed 7/7; production search verified 364 documents, including six CP/ICPC lessons.
- Bookkeys remains deliberately bypassed/deferred while the HTML-to-Node migration is unresolved. No Bookkeys migration or parallel service was added.

## Previous checkpoint — cross-section offline recovery acceptance complete — 22 December 2026

**Historical main:** `699f6fa908e5da356db4653e6268f223e34e5608`.
**Historical production:** Worker `927d54b7-ad8e-46db-a3d2-26c0d758eaa8`, version `4c8dde6b-60e7-40c6-a392-0127e9912615`, deployed by [run #51014444007](https://github.com/guiltythreee/Limitless/actions/runs/51014444007).

### PR #1115 — central Downloads service-worker update rollback

Merged as `98b76c4b93856a5411772aa64cc774ebb3ac99cd`.

- The Downloads worker uses `limitless-downloads-shell-v2` for this release. Bump the cache version when changing the shell asset set or worker behavior.
- Failed installation deletes only the incomplete v2 cache and rejects installation. The previous v1 shell remains intact; activation removes old Downloads shell versions only after the replacement installs successfully.
- Cache cleanup is limited to names beginning `limitless-downloads-shell-`; fetch interception remains limited to same-origin GET requests for the exact `/downloads/` shell allowlist.
- Node lifecycle/adapter contract: 4/4 passed. Chromium manager acceptance: 3/3 passed, including closing and reopening the same persistent browser profile with networking disabled and recovering the manager plus a saved Codeforces package.
- Exact run: [#51009413762](https://github.com/guiltythreee/Limitless/actions/runs/51009413762).
- Known-good backup: `backup/downloads-manager-worker-update-rollback-green-20261222` at `ab5e364b59d3ac700bbb00cd8319c2bcf8ec7c43`.

### PR #1125 — Codeforces last-known-good refresh under quota failure

Merged as `699f6fa908e5da356db4653e6268f223e34e5608`.

- Extended the existing `tooling/web-quality/audit-codeforces-practice.mjs` browser audit; no new framework or workflow.
- After an HTTP 503 refresh failure, the test verifies the old package timestamp, statement and embedded image metadata remain intact, then opens that old statement and checks the local solution draft and custom tests are still available.
- It separately injects a one-shot `QuotaExceededError` into the Codeforces `problems` object store during refresh, verifies the previous package remains unchanged, and invokes the actual storage-health **Retry save** action to commit the staged replacement. The fault injection restores the native `put` method and does not affect the separate custom-test store.
- Exact-head Open Source tooling validation passed [#51012924267](https://github.com/guiltythreee/Limitless/actions/runs/51012924267); Agent PR evidence passed [#51013641985](https://github.com/guiltythreee/Limitless/actions/runs/51013641985).
- Known-good backup: `backup/codeforces-refresh-quota-rollback-current-main-green-20261222` at `603a654d17f241950e7a1b8f57187965c842c71a`.

### Production verification

[Deployment #51014444007](https://github.com/guiltythreee/Limitless/actions/runs/51014444007) passed. It deployed Worker `927d54b7-ad8e-46db-a3d2-26c0d758eaa8`, version `4c8dde6b-60e7-40c6-a392-0127e9912615`. Production Math Trainer offline acceptance passed 7/7; diagnostics showed the reward adapter initialized, no page errors and successful first-use practice offline. Only intentionally excluded Supabase config/client/cloud-sync/auth resources failed while disconnected. Search index: 358 documents; six CP/ICPC lessons searchable.

### Cross-section recovery status and next work

- **Math Trainer:** interrupted staging, quota exhaustion, last-known-good preservation, retry and cold offline first-use practice.
- **Central Downloads:** failed service-worker update rollback, unrelated-cache isolation and persistent-profile browser restart.
- **Codeforces:** initial download quota recovery, failed network refresh, quota during refresh, preservation/opening of the old package, separate draft/custom-test preservation, Retry save and cold offline-tab reopen.
- **Lectern:** disconnected export/import round-trip, attachment handling and corrupt-progress fail-closed behavior.
- **Standalone chapter exports:** existing shared exporter and module adapters with offline-reading acceptance.

**Decision:** the shared offline platform and the identified recovery acceptance gates are complete for these existing download types. Do not add another generic download engine, global storage layer or chapter-specific download implementation. Add offline capability to another section only when it supports a complete learner task and its assets, licensing, size limits and learner-state boundaries are verified.
---


**Status:** The shared Downloads manager and selective offline-learning pilots are merged and production-verified.
**Production:** Cloudflare Worker `efea733b-1b55-42d2-b16c-9ed7d11e8d75`, deployed from main `d866f5533b836698db2d60510d779cc4367af814` and verified by [run #50996587525](https://github.com/guiltythreee/Limitless/actions/runs/50996587525) on 22 December 2026. All five academic exports passed the source-freshness gate. Production route/asset checks, Maths Trainer browser/progress-backup acceptance and the 358-document search-index verification passed.

**Tracking issue:** [#697 — Cross-section offline downloads](https://github.com/guiltythreee/Limitless/issues/697).

## Current delivery

- [PR #1065](https://github.com/guiltythreee/Limitless/pull/1065) ships the central `/downloads/` page. It federates existing Codeforces and Math Trainer package metadata and safe removal; it does not move payloads into a global database.
- [PR #1067](https://github.com/guiltythreee/Limitless/pull/1067) adds MT200 paper/model-solution downloads and the selected-paper practice download action. Exact-head browser acceptance verified all eight files.
- [PR #1064](https://github.com/guiltythreee/Limitless/pull/1064) adds standalone Logical Reasoning question-set exports with stable IDs and the module's single-select, multi-select and numeric grading semantics.
- [PR #1077](https://github.com/guiltythreee/Limitless/pull/1077) adds selected-lesson Probability HTML downloads.
- [PR #1082](https://github.com/guiltythreee/Limitless/pull/1082) extracts `shared/offline/lesson-export.ts`, a dependency-free selected-lesson HTML/CSP/quiz renderer with shared single/multi/numeric grading. Probability and Linear Algebra use thin module-owned wrappers.
- [PR #1090](https://github.com/guiltythreee/Limitless/pull/1090) adds the complete Statistics offline-chapter route. It reuses the canonical Markdown reader and `shared/offline/standalone-export.js`; it does not add a second renderer. Chapter 1 includes all five sections and 165 expandable MCQ answers. Chapter 5 correctly contains only its three available sections because MCQ practice is disabled.
- The five refreshed exports were validated and merged: [#1091 Logical Reasoning](https://github.com/guiltythreee/Limitless/pull/1091), [#1092 Statistics](https://github.com/guiltythreee/Limitless/pull/1092), [#1093 Linear Algebra](https://github.com/guiltythreee/Limitless/pull/1093), [#1094 Metallurgy](https://github.com/guiltythreee/Limitless/pull/1094) and [#1095 Probability](https://github.com/guiltythreee/Limitless/pull/1095).

## Offline capability register

| Section | Downloaded artifact | Exclusions / online-only behavior |
|---|---|---|
| Codeforces | Selected problem statements, embedded assets, public samples and local drafts; custom tests remain separate local data | Judge0 compilation/execution and official verdicts require internet |
| Maths Trainer | Feature-owned app/runtime cache, prepared automatically on first online visit | No manual app download or course-content bundle; local learner progress remains in the existing Math Trainer store |
| Guesstimation | Standalone HTML lesson/practice experience | External links require internet |
| Calculus | Standalone HTML course/practice experience | External links require internet; no progress sync |
| Game Theory | Standalone HTML course/practice experience | Evolution of Trust and publisher resources require internet |
| Logical Reasoning | Selected question-set HTML | Learner progress is excluded |
| Probability | One selected lesson as standalone HTML | Prerequisites and learner progress are excluded |
| Statistics | One complete chapter as standalone HTML, with all registry-declared sections and native expandable answers | Learner progress/account state is excluded |
| Linear Algebra | One selected lesson as standalone HTML | Prerequisites, chapter tests, Analysis/Coverage, Experiment and Matrix Lab are excluded |
| Metallurgy | Individual MT200 paper and model-solution files | Not a whole-course offline application |

The central Downloads manager lists optional public Codeforces problem copies and reports Math Trainer's feature-owned app-cache status. It does not copy either feature's records into a global store. Standalone HTML and direct paper files remain browser/OS-managed exports; they are not represented as centrally indexed packages.

## Architecture and preservation boundaries

- Curriculum modules own content, stable IDs, prerequisites, answer semantics and lesson/chapter contracts.
- `shared/offline/standalone-export.js` packages self-contained whole-page experiences and the Statistics chapter view.
- `shared/offline/lesson-export.ts` packages selected Probability and Linear Algebra lessons. Logical Reasoning retains its schema-specific question-set renderer.
- Codeforces and Maths Trainer retain their own IndexedDB/Cache Storage implementations. The central manager reads adapter metadata and invokes removal only when an adapter explicitly supports it.
- The Downloads service worker is scoped to `/downloads/` and caches only its shell assets. It does not cache course payloads or learner data.
- Bookkeys original books and Lectern source PDFs/reading records remain device-local.
- No global package database, global service worker, cloud progress copy, paid service, hosted compiler, schema migration or learner-data migration is introduced.

## Validation and release evidence

- Shared Probability and Linear Algebra lesson export tests passed, including grader parity and disconnected Chromium acceptance: [Probability run #50911862698](https://github.com/guiltythreee/Limitless/actions/runs/50911862698) and [Linear Algebra run #50911862701](https://github.com/guiltythreee/Limitless/actions/runs/50911862701).
- Statistics chapter export was validated by [PR #1090](https://github.com/guiltythreee/Limitless/pull/1090), including the static build, complete-chapter contract and disconnected Chromium acceptance. The browser audit downloaded Chapters 1 and 5 from the actual UI, reopened Chapter 1 from a local file with networking disabled, exercised native answer disclosures and verified that Chapter 5 did not invent disabled MCQs.
- Production [run #50996587525](https://github.com/guiltythreee/Limitless/actions/runs/50996587525) deployed Worker `efea733b-1b55-42d2-b16c-9ed7d11e8d75`. It verified all five export build IDs, the static-asset exclusion policy, route/navigation contracts, published Open Source tooling assets, Maths Trainer browser/progress-backup behavior and 358 searchable documents.

## Adjacent data-durability work

- [PR #1098](https://github.com/guiltythreee/Limitless/pull/1098) adds a disconnected Chromium export/import round-trip for Lectern's existing local backup format. It preserves progress, notes, fingerprints and user-selected note attachments while excluding original PDF bytes and filenames. It also verifies corrupt saved progress cannot be overwritten by an ordinary UI save.
- [PR #1099](https://github.com/guiltythreee/Limitless/pull/1099) extends Math Trainer's offline-pack test to simulate Cache Storage quota exhaustion during staging. The old complete pack remains active, incomplete caches are removed, and retry succeeds.
- The exact production release [#50996587525](https://github.com/guiltythreee/Limitless/actions/runs/50996587525) passed after both changes. No Bookkeys/Lectern source books, cloud data or Supabase records were uploaded or migrated.
- Cross-device CAS PR #920 is stale (137 commits behind current main) and remains draft. A fresh current-main reconciliation, independent review, live Supabase migration/security verification and disposable two-browser test are still required. Do not merge or apply the migration yet.
- Bookkeys remains deliberately deferred while the HTML-to-Node migration is bypassed.

## Next engineering priorities

1. Complete cross-section recovery acceptance for interrupted downloads, quota exhaustion, retry, update rollback, removal isolation, cold reopen and fresh browser contexts.
2. Add further artifacts only where they deliver a complete task with stable IDs, closed resource dependencies, licensing evidence and explicit learner-state boundaries.
3. Keep the central Downloads manager limited to formats existing section adapters can safely discover/remove.
4. Keep Codeforces execution online-only until a local compiler passes GNU++17 compatibility, sandbox, resource-limit, weak-device and offline-cache acceptance.

**Operating rule:** A download is complete only when the saved artifact reopens with networking disabled and supports the activity promised by its UI. Offline reading, local practice, local saving and code execution are separate capabilities.


## Central Downloads adapter registry — validation follow-up — 23 December 2026

- The original [PR #1293](https://github.com/guiltythreee/Limitless/pull/1293) was closed without merging because its base was stale. Its current-main reconciliation is [PR #1305](https://github.com/guiltythreee/Limitless/pull/1300), based on main `615ae5880a82cb3f2b15d94404ef95d1bab22bf0`.
- The registry reuses the existing Downloads manager and the Codeforces/Math Trainer feature-owned stores. It does not create a new package store, download engine or feature worker.
- The existing `/downloads/` shell worker was updated to cache `downloads-adapter-registry.mjs` and bump the shell cache from v4 to v5. Browser fixtures now explicitly refresh after their IndexedDB seed transaction completes; contract tests assert the new shell asset and cache version.
- The first corrected browser run failed on an invalid regex in the worker contract test; the current-main replacement corrects that assertion, adds failure diagnostics and asserts that the registry module is inside the service worker precache list. A fresh exact-head Downloads browser run is still required before merge. PR #1305 is unmerged; no deployment or new feature offline capability is claimed.
