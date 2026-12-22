# Limitless downloadable learning and offline platform

## Latest checkpoint — Downloads worker rollback and browser-process cold reopen — 22 December 2026

**Main:** `92d4efb306986c613a782c15d550829d0b4f9ef4`.
**Production:** Cloudflare Worker `4f700b5c-798b-4b08-b927-60b088bbf3a6`, version `aef38dd8-c207-4099-afd8-f7d2fa7e0bc7`, deployed by [run #51010260452](https://github.com/guiltythreee/Limitless/actions/runs/51010260452). Main subsequently received documentation-only PR #1117; this production build remains current for the deployed code.

### PR #1115 — central Downloads service-worker update rollback

Merged as `98b76c4b93856a5411772aa64cc774ebb3ac99cd`.

- The Downloads worker now uses `limitless-downloads-shell-v2` for this release. Bump the cache version when changing the shell asset set or worker behavior.
- Install failure deletes the incomplete v2 cache and rejects installation. The previous v1 shell stays intact; activation removes old Downloads shell versions only after the replacement installs successfully.
- Cache ownership remains narrow: only names beginning `limitless-downloads-shell-` are cleaned up, and fetch interception remains limited to same-origin GET requests for the exact `/downloads/` shell allowlist.
- Node lifecycle/adapter contract: 4/4 passed. It simulates partial v2 cache writes followed by failure, checks v1 and the Codeforces cache survive, then checks successful activation removes only v1.
- Chromium manager acceptance: 3/3 passed. It closes and reopens the same persistent browser profile with networking disabled, then confirms the Downloads shell and saved Codeforces package reopen.
- Exact run: [#51009413762](https://github.com/guiltythreee/Limitless/actions/runs/51009413762).
- Known-good backup: `backup/downloads-manager-worker-update-rollback-green-20261222` at `ab5e364b59d3ac700bbb00cd8319c2bcf8ec7c43`.

### Production result

[Deployment #51010260452](https://github.com/guiltythreee/Limitless/actions/runs/51010260452) passed. It deployed Worker `4f700b5c-798b-4b08-b927-60b088bbf3a6`, version `aef38dd8-c207-4099-afd8-f7d2fa7e0bc7`. Production Math Trainer offline acceptance passed 7/7; diagnostics showed the reward adapter initialized, no page errors, and first-use practice succeeded offline. The only failed offline requests were intentionally excluded Supabase config/client/cloud-sync/auth resources. The 358-document search index and published route/asset checks passed.

### Codeforces package refresh/recovery — already covered; do not duplicate

The earlier handoff incorrectly listed this as missing. The existing browser audit already exercises the failure and recovery paths:

- `tooling/web-quality/audit-codeforces-practice.mjs` is run by the `browser-quality` job in `.github/workflows/open-source-tooling.yml`.
- It simulates IndexedDB `QuotaExceededError` during `IDBObjectStore.put`, confirms the failure is surfaced, clicks the actual storage-health retry action, and verifies the complete problem package is persisted after storage recovers.
- It deliberately returns HTTP 503 during a saved-package refresh and verifies the prior package's `savedAt` remains unchanged; it then retries successfully and verifies the new timestamp.
- It reloads the app, opens a fresh offline tab, and verifies the saved statement, local solution draft and custom tests are available; custom-test execution and refresh are correctly disabled while offline.
- `tooling/web-quality/audit-codeforces-storage.mjs` separately verifies blocked Virtual Contests reads preserve the prior record and pause actions, and quota failures retain the pending write until Retry save succeeds.
- Exact current-main browser-quality run [#51010215542](https://github.com/guiltythreee/Limitless/actions/runs/51010215542) passed both audits.

**Decision: Take existing coverage.** No additional Codeforces recovery implementation or duplicate browser test is justified. The cross-section recovery list is now covered by Math Trainer, the central Downloads manager, Lectern and Codeforces. Future offline work should be driven by a complete learner task, resource/rights closure and clear learner-state boundaries—not by adding a download action for every section.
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
| Maths Trainer | Existing section-owned offline practice pack | Cloud sync remains separate; learner progress is not owned by the central manager |
| Guesstimation | Standalone HTML lesson/practice experience | External links require internet |
| Calculus | Standalone HTML course/practice experience | External links require internet; no progress sync |
| Game Theory | Standalone HTML course/practice experience | Evolution of Trust and publisher resources require internet |
| Logical Reasoning | Selected question-set HTML | Learner progress is excluded |
| Probability | One selected lesson as standalone HTML | Prerequisites and learner progress are excluded |
| Statistics | One complete chapter as standalone HTML, with all registry-declared sections and native expandable answers | Learner progress/account state is excluded |
| Linear Algebra | One selected lesson as standalone HTML | Prerequisites, chapter tests, Analysis/Coverage, Experiment and Matrix Lab are excluded |
| Metallurgy | Individual MT200 paper and model-solution files | Not a whole-course offline application |

The central Downloads manager lists structured packages from **Codeforces and Maths Trainer only**. Standalone HTML and direct paper files remain browser/OS-managed downloads; they are not represented as centrally indexed packages.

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
