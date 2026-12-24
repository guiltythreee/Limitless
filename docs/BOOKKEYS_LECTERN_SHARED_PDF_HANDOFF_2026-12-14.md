# Current checkpoint — Bookkeys production acceptance restored — 24 December 2026

- [PR #1427](https://github.com/guiltythreee/Limitless/pull/1427) merged as `02c59b26e46bebf675ba1252ab690b21e3ffb744`.
- The compact 44px shell header hosts the existing global account control above the preserved reader iframe, preventing it from intercepting the Settings drawer controls.
- The narrowly scoped Worker route adapter permits same-origin theme images in the legacy reader CSP; production acceptance accepts Cloudflare's canonical extensionless legacy URL.
- The Bookkeys-specific production run [#51590891264](https://github.com/guiltythreee/Limitless/actions/runs/51590891264) passed; the later full-platform release [#51596214936](https://github.com/guiltythreee/Limitless/actions/runs/51596214936) also passed the version-pinned Bookkeys smoke test alongside Maths Trainer, search, static assets and all five fresh exports.
- [PR #1443](https://github.com/guiltythreee/Limitless/pull/1443) separately addresses a late IndexedDB open success after a blocked upgrade. It closes the late unowned handle only; it does not change database name/version/stores or migrate, upload or delete user books, annotations or progress. This PR is still under validation.
- The preserved standalone reader and local-first book storage remain intact; no book data, annotations, local storage, or user progress was migrated or uploaded.

Historical migration and shared-PDF detector notes below remain valid unless superseded by a later entry.

---


# Bookkeys and Lectern — shared PDF chapter detection handoff

**Date:** 2026-12-14 17:10 UTC  
**Verified main:** `fe7599c72fc4aa90be543c2013544e8254e9e7c1`  
**Implementation PR:** [#406](https://github.com/guiltythreee/Limitless/pull/406)  
**Generated-export PR:** [#408](https://github.com/guiltythreee/Limitless/pull/408)  
**Latest production deployment:** [#49342719067, attempt 2](https://github.com/guiltythreee/Limitless/actions/runs/49342719067)

## Delivered

`shared/pdf/chapter-detection.mjs` is now the canonical chapter-boundary detector for the Bookkeys PDF importer and Lectern PDF reader.

- Embedded PDF outline/bookmark entries take precedence when present.
- Otherwise, heading detection uses page position, text size, chapter numbering and numbered academic headings.
- Output chapter markers use zero-based page indices and normalized titles.
- Bookkeys keeps its PDF.js extraction and outline adapter; Lectern keeps its own reader/extraction flow.
- Chapter review/editing, PDF splitting/export and DOI metadata remain in their existing modules.
- No new dependency, storage migration, remote PDF upload or change to user-data schemas.

## Reuse and licensing

`OpenBookPublishers/chapter-splitter` was inspected. It is GPL-3.0 and is a Python PDF splitting CLI. Its code was not copied into Limitless. The implementation instead consolidates the existing Lectern heading heuristic with Bookkeys' existing PDF.js text extraction and outline resolution, and keeps the existing `shared/pdf/` module boundary.

Existing shared modules remain distinct:

- `shared/pdf/chapter-detection.mjs` — shared chapter boundary detection.
- `shared/pdf/chapter-splitter.mjs` — validated page-range splitting and ZIP/PDF export.
- `shared/pdf/chapter-metadata.mjs` — DOI/publisher chapter metadata.

## Validation evidence

- Bookkeys TypeScript migration run [#49333361436](https://github.com/guiltythreee/Limitless/actions/runs/49333361436): passed legacy preservation, persistence, chapter splitting, chapter detection, DOI metadata, typecheck, static build, browser regressions, production-path export and iframe regression.
- Bookkeys regression run [#49334018539](https://github.com/guiltythreee/Limitless/actions/runs/49334018539): passed.
- Lectern tests [#49334018541](https://github.com/guiltythreee/Limitless/actions/runs/49334018541): passed.
- Shared study engine run [#49334018555](https://github.com/guiltythreee/Limitless/actions/runs/49334018555): passed.
- Export freshness was initially blocked because the generated Linear Algebra static export referenced an older shared-module source commit. The existing publisher rebuilt the export; PR #408 merged without changing source curriculum or learner state.
- Production deployment [#49334624850](https://github.com/guiltythreee/Limitless/actions/runs/49334624850): passed export freshness, production Bookkeys build, content registry, published routes, Studies/navigation interoperability, search-index compatibility, Worker/static asset deployment, deployed Bookkeys routes/static assets, production iframe browser verification and production search-index publication.

## Data preservation

No Bookkeys IndexedDB/localStorage schema, book IDs, reading positions, chapter setting keys, annotations, source PDF bytes, Lectern storage schema, or existing bookmarks were migrated or rewritten. The detector supplies chapter markers to the existing application workflows. No browser storage was cleared.

## Production status update — 2026-12-14

- PR #410 corrected `tools/typing-next-source/README.md` to identify the current production source and corrected the tracker ownership/deployment path.
- The mainline Cloudflare deployment after PR #411, [run #49342719067 attempt 2](https://github.com/guiltythreee/Limitless/actions/runs/49342719067), passed the Bookkeys build/staging, route/static-asset smoke, production iframe Playwright test and production search-index verification.
- The first attempt saw three transient chunk 404s inside the iframe. A retry on the same main SHA passed without source or storage changes. Treat attempt 2 as the successful current production verification; don't change Bookkeys code or clear browser storage based on the first attempt alone.
- Bookkeys personal-library automated coverage includes reload persistence and a populated IndexedDB v1 record/file/artwork round trip without a schema upgrade. Original PDF/EPUB bytes, artwork, metadata, chapter maps, drafts, positions, annotations and reward fingerprints remain device-local. No Bookkeys localStorage key or IndexedDB record is synced to Supabase; the cloud-sync allowlist explicitly excludes the entire Bookkeys namespace.

## Remaining validation

1. Run the detector against representative real publisher PDFs when fixtures are available: clean chapter headings, unusual numbering, front matter, appendices, repeated headers/footers, scanned/low-text PDFs and inconsistent typography.
2. Review any false positives/negatives before changing heuristics. Keep the zero-based page marker contract stable.
3. Classify old Bookkeys/Lectern splitter branches against PR #406 and #357 before salvaging or deleting anything.
4. Do not make a storage migration or auto-overwrite user-edited chapter boundaries as part of detector tuning.

## Resume point

The shared detector is merged and deployed. Do not rebuild another splitter. Next useful work is fixture-based accuracy validation and then the separate Learning Pulse visual acceptance / Competitive Programming branch audit from `docs/PROJECT_TRACKER.md`.

## Prose-only PDF import — 23 December 2026

- PR [#1283](https://github.com/guiltythreee/Limitless/pull/1283) merged into `main` as `79459001d2fc8cf0fecabd2a5d67a70816a89f42`.
- Lectern's existing PDF import now preserves the problem-oriented outline path when problems are detected. When no exercise/problem structure is found, it adapts the shared bookmark-first/contents/heading chapter detector output into the existing one-item-per-chapter reading checklist.
- Invalid, negative and duplicate page boundaries are filtered by the shared detector; titles are normalized before outline insertion. If no reliable chapter starts exist, the manual-outline fallback remains.
- Reuse decision: Borrow `shared/pdf/chapter-detection.mjs` and the existing `parseOutline`/reading-progress contract. No second parser, splitter, dependency, store, schema migration, remote processing or PDF-byte rewrite.
- Exact PR-head Lectern Tests run [#51289862722](https://github.com/guiltythreee/Limitless/actions/runs/51289862722) passed. The repository Agent PR evidence gate's corrected run [#51290009075](https://github.com/guiltythreee/Limitless/actions/runs/51290009075) passed. The first evidence run failed on two PR-body documentation-shape requirements; those were corrected before the passing run.
- Post-merge Lectern Tests passed [#51290416753](https://github.com/guiltythreee/Limitless/actions/runs/51290416753); freshness-gated release dispatch passed [#51290416823](https://github.com/guiltythreee/Limitless/actions/runs/51290416823). Subsequent Cloudflare deployment [#51290795589](https://github.com/guiltythreee/Limitless/actions/runs/51290795589) passed against Worker `86542ddc-cb02-41b6-b2d2-a809610df18a`, including published Lectern assets and production route checks.
- Physical Android/iOS acceptance remains unverified. The change does not claim native-device validation.


## End-to-end PDF chapter splitting acceptance — 23 December 2026

- PR [#1285](https://github.com/guiltythreee/Limitless/pull/1285) merged as `a38c54bf68812276415ea72af116ad4d6144e6e7`.
- The new Playwright acceptance creates a deterministic four-page PDF, imports it through the actual Lectern browser UI, checks two detected prose chapters, edits the second title and boundary, downloads a ZIP, validates both resulting PDFs and exact page counts, and verifies the source PDF bytes and saved reading outline are unchanged.
- Exact-head Lectern Tests [#51293824725](https://github.com/guiltythreee/Limitless/actions/runs/51293824725), Bookkeys TypeScript Migration [#51293824796](https://github.com/guiltythreee/Limitless/actions/runs/51293824796), static-export staging [#51293824847](https://github.com/guiltythreee/Limitless/actions/runs/51293824847), Open-source tooling validation [#51293825317](https://github.com/guiltythreee/Limitless/actions/runs/51293825317), and Agent PR evidence [#51293954877](https://github.com/guiltythreee/Limitless/actions/runs/51293954877) all passed.
- This is actual PDF.js/pdf-lib browser processing, not a mocked parser test. The input is generated, however, so it does not establish accuracy on real publisher books. Representative publisher PDFs, front matter, appendices, irregular numbering, repeated headers/footers, scanned/low-text pages and inconsistent typography remain an open accuracy gate.
- The change is test/CI-only; no production reader code, user data, storage schema or runtime dependency changed. No new deployment was required for this acceptance-only merge.
- Android/iOS physical-device acceptance remains unverified.

- The PR #1285 merge also passed post-merge mainline Lectern Tests [#51295149112](https://github.com/guiltythreee/Limitless/actions/runs/51295149112), Bookkeys TypeScript Migration [#51295149001](https://github.com/guiltythreee/Limitless/actions/runs/51295149001), and Open-source tooling validation [#51295149696](https://github.com/guiltythreee/Limitless/actions/runs/51295149696). Current-main Cloudflare deployment [#51295313536](https://github.com/guiltythreee/Limitless/actions/runs/51295313536) passed with Worker `17429b13-e11e-4955-9ca4-487a41ceeb8a`; production smoke verified the Lectern route, PDF viewer assets, pinned pdf-lib bundle/licence, EPUB runtime and offline-shell assets.


## Appendix detection follow-up — 23 December 2026

- PR [#1294](https://github.com/guiltythreee/Limitless/pull/1294) merged as `0e7cce145469323188d2c20af2886421b4290677`.
- The shared chapter detector now recognises sequential lettered, numeric and Roman appendix headings and matches printed-contents appendix entries to actual PDF start pages. Existing bookmark precedence, chapter/part detection, manual boundary correction and zero-based page-index output are preserved.
- Exact-head Lectern Tests passed ([#51297300281](https://github.com/guiltythreee/Limitless/actions/runs/51297300281)); Agent PR evidence passed ([#51297300138](https://github.com/guiltythreee/Limitless/actions/runs/51297300138)).
- Accuracy against representative publisher PDFs remains unverified; scanned PDFs without extractable text still need manual boundaries. Android/iOS physical-device validation remains outstanding. No production deployment is claimed for this merge.



## Real-PDF detector fix, export refresh and production release — 23 December 2026

### Merged mainline state

**Release source main at deployment:** `fcf97f3cee3c0af0f0f3c7804bff2b3ff0d25cab` (deployment run #51323022874). PR #1353 subsequently merged as `1bb60cdb1da48f296ace8c9b9267cd740e62a8cb` with acceptance-only changes; documentation-only PRs #1355 and #1358 then merged as `8b68af5a0250702416a765b956719ded5af64c00` and `627647b4f52758fabc742f2a018eb3fc98feb151`. None changed the deployed runtime; Worker version `e7e86874-2c1e-43ec-b2ca-072bc72924f4` remains the production release.

- PR [#1349](https://github.com/guiltythreee/Limitless/pull/1349) merged as `a3ff9121ccc8c0e536bc2a16f3145bd2d7eb9c79`: real WO200 lecture-notes and past-paper importer coverage.
- PR [#1351](https://github.com/guiltythreee/Limitless/pull/1351) merged as `cd3222209f497e564e0ade53a4e452bcfa30d5c3`: expanded real-PDF corpus diagnostics.
- PR [#1354](https://github.com/guiltythreee/Limitless/pull/1354) merged as `5d70c9c6f08fe2f2efd3f13877e461a754369c9d`: real Part-heading detection fix.
- Generated static-export PRs merged: Statistics [#1336](https://github.com/guiltythreee/Limitless/pull/1336), Probability [#1337](https://github.com/guiltythreee/Limitless/pull/1337), Linear Algebra [#1338](https://github.com/guiltythreee/Limitless/pull/1338), Metallurgy [#1341](https://github.com/guiltythreee/Limitless/pull/1341), Logical Reasoning [#1350](https://github.com/guiltythreee/Limitless/pull/1350).
- PR [#1353](https://github.com/guiltythreee/Limitless/pull/1353) merged as `1bb60cdb1da48f296ace8c9b9267cd740e62a8cb`: mobile EPUB chapter-export acceptance. Exact-head test, worker/UI contracts and Agent evidence passed; its PR-level deployment job was correctly skipped because it is acceptance-only.
- All five static-export `.source-commit` markers point to `5d70c9c6f08fe2f2efd3f13877e461a754369c9d`. Export PRs changed generated outputs and markers only; no source curriculum or learner data was rewritten.

### Real-PDF corpus

| Fixture | Pages | Final importer result |
| --- | ---: | --- |
| `wo200-notes-parts-0-6.pdf` | 45 | 12 chapter starts. |
| `wo200-past-papers-scan.pdf` | 6 | Generic `Beginning` fallback. The exam-paper collection has extractable text but no embedded PDF outline and is not a chaptered-book accuracy fixture. |
| `wo200-test1-bottom-up-guide.pdf` | 12 | Five chapter starts on physical pages 1, 3, 6, 11 and 12. |
| `wo200-test1-model-answers.pdf` | 3 | Generic `Beginning` fallback; no meaningful chapter hierarchy established. |

### Confirmed root cause

PDF.js geometry for the bottom-up guide:

| Page | Text | Top-of-page ratio | Font size |
| ---: | --- | ---: | ---: |
| 1 | Actual Part 0 heading | 57.2% | 16 pt |
| 1 | Overview prose mentioning Parts 0/1/2 | 82.5–84.4% | 9 pt |
| 3 | Actual Part 1 heading | 83.7% | 16 pt |
| 6 | Actual Part 2 heading | 34.5% | 16 pt |

The prior detector only scanned the upper 40% of each page for chapter/part headings and did not enforce a minimum typography threshold. It accepted the 9 pt Part 1 overview sentence first, advanced the chapter sequence counter and then suppressed the actual Part 1 heading on page 3. The top-region filter also missed Part 0 on page 1 and Part 2 on page 6.

### Detector fix

PR #1354 changes only the existing shared detector and tests:

- Search chapter/part candidates across all page lines.
- Require heading typography at least 1.1× the page median for lower-page candidates.
- Reject same-size Part/Book overview prose unless it has heading-like form; retain ordinary top-region chapter-heading behavior.
- Permit an initial Part 0 without breaking the existing numbered-heading sequence.
- Preserve Part/Book/Chapter labels in heuristic titles.
- Keep appendix and numbered-subheading scans in their existing top region.

The importer regression asserts exact zero-based chapter starts `[0, 2, 5, 10, 11]` and titles Part 0 through Part 4. The synthetic shared-detector regression covers overview prose, a Part 0 heading below the top region, Part 1, a lower-page Part 2 and Parts 3/4. A Book-heading test verifies that the original label is preserved.

Architecture ownership remains unchanged:
- `tools/typing-next-source/src/domain/pdf/pdf-importer.ts`: PDF.js extraction and outline adaptation.
- `tools/typing-next-source/src/domain/pdf/pdf-domain.ts`: line geometry normalization.
- `shared/pdf/chapter-detection.mjs`: shared chapter/part/appendix detection.
- `shared/pdf/chapter-splitter.mjs`: reviewed page ranges and export.
- Existing `pdf-importer.test.ts`, shared detector tests and Lectern workflow remain the test extension points.

No second parser, detector or splitter was introduced. No PDF bytes, annotations, reading positions, learner data, storage schemas or splitter behavior were changed. Bookkeys product behavior was not changed; its TypeScript migration and regression checks passed.

### Validation

- PR #1354 exact-head Lectern Tests [#51320238686](https://github.com/guiltythreee/Limitless/actions/runs/51320238686) passed, including 13 shared detector tests, legacy `test-detect.mjs`, real importer map assertions, browser chapter acceptance, boundary editing, PDF splitting, EPUB, annotations and offline coverage.
- Bookkeys TypeScript Migration, Bookkeys Regression Tests, Metallurgy Regression Tests, shared study engine, Node.js 26 compatibility, all five static-export builds and isolated asset-tree staging [#51320238791](https://github.com/guiltythreee/Limitless/actions/runs/51320238791) passed.
- Agent PR evidence [#51321169503](https://github.com/guiltythreee/Limitless/actions/runs/51321169503) passed.
- Post-merge mainline Lectern Tests [#51321427356](https://github.com/guiltythreee/Limitless/actions/runs/51321427356) and Bookkeys TypeScript Migration [#51321427368](https://github.com/guiltythreee/Limitless/actions/runs/51321427368) passed.
- All five refreshed export PRs passed their module builds, content-engine checks, worker/UI contracts, Agent evidence and isolated Cloudflare asset-tree validation before merge.
- Mobile EPUB chapter-export acceptance PR #1353 passed exact-head testing, worker/UI contracts and Agent evidence. Physical Android/iOS acceptance is still unverified.

### Production deployment

**Latest deployment run:** [#51323999852](https://github.com/guiltythreee/Limitless/actions/runs/51323999852), from source `9c5c20a4d9eb5a1b705a183db2af295107570a19`.  
**Deployed Worker version:** `487168a8-d98d-4c2b-a32e-d0f70f0dcbe3`.  
**Earlier post-acceptance deployment:** [#51323614513](https://github.com/guiltythreee/Limitless/actions/runs/51323614513), Worker `9398d7ab-c95b-4ec7-915e-47bca547e51a`.  
**Earlier detector/export deployment:** [#51323022874](https://github.com/guiltythreee/Limitless/actions/runs/51323022874), Worker `e7e86874-2c1e-43ec-b2ca-072bc72924f4`.  
**Production origin:** https://limitless.beyondthelimits.workers.dev

The freshness gate initially skipped deployments while the five generated exports were stale. After all five refreshed exports were merged, the freshness gate passed and the Worker/static assets deployed. Every production smoke step passed:

- Root homepage, five homepage scripts, 19 published routes, anonymous dashboard denial and 14 excluded paths.
- Downloads-manager production route and worker contract.
- MT200 Papers I–IV: 22, 22, 22 and 21 questions, each with matching model solutions.
- Seven existing Open Source tooling routes/assets; no new labs were added.
- Maths Trainer production experience and progress-backup round trip.
- Production search index: 366 documents, including six searchable CP/ICPC lessons; search route and shared checklist controller reachable.

PR #1353 merged as `1bb60cdb1da48f296ace8c9b9267cd740e62a8cb`. Its PR-level deployment job was skipped because the change was acceptance-only, then the merge-triggered release dispatch ran deployment #51323614513 and deployed Worker `9398d7ab-c95b-4ec7-915e-47bca547e51a`. A subsequent mainline deployment #51323999852 deployed Worker `487168a8-d98d-4c2b-a32e-d0f70f0dcbe3`; its production smoke verified `/tools/lectern/`, `/shared/epub/chapter-splitter.mjs`, the PDF chapter modules, offline manifest/service worker, JSZip, EPUB.js and Downloads adapter registry. These are server-side production checks, not Android/iOS Appium or operating-system file-picker acceptance; physical-device validation remains unverified.

### Remaining accuracy gate

The WO200 corpus establishes real-PDF coverage, not representative publisher-wide accuracy. Continue with publisher PDFs covering front matter, appendices, unusual numbering, repeated headers/footers, scanned or low-text pages and inconsistent typography. Do not rebuild the splitter or change storage contracts. Physical Android/iOS acceptance remains unverified.

