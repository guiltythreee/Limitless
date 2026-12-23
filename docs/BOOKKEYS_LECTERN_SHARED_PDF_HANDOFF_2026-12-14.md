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


## Real-PDF corpus audit — 23 December 2026

**Current main:** `a3ff9121ccc8c0e536bc2a16f3145bd2d7eb9c79`.

- [PR #1349](https://github.com/guiltythreee/Limitless/pull/1349) merged as `a3ff9121ccc8c0e536bc2a16f3145bd2d7eb9c79`. It adds real-input coverage to the existing `pdf-importer.test.ts` and the Lectern workflow; no production importer or detector code changed.
- [PR #1351](https://github.com/guiltythreee/Limitless/pull/1351) adds two already-tracked WO200 PDFs to the same importer test. Current head: `0fdc57788a1cb469b798329e68a0eb9325b69fee`. Exact-head Lectern Tests and Bookkeys migration passed; static-export staging passed. Final Agent PR evidence rerun after the latest body update is queued (#51317224096).

### Corpus findings

| Fixture | Pages | Observed chapter map |
| --- | ---: | --- |
| `wo200-notes-parts-0-6.pdf` | 45 | 12 starts, including Parts 0 through 6 and subparts. |
| `wo200-past-papers-scan.pdf` | 6 | One generic `Beginning` fallback. The document is a collection of exam papers, not a chaptered book; its pages contain extractable exam text and it has no embedded PDF outline. |
| `wo200-test1-bottom-up-guide.pdf` | 12 | Starts on pages 1, 11 and 12. Page 1 receives a title derived from overview prose; explicit Part 1 and Part 2 heading blocks on pages 3 and 6 are missing from the chapter map. |
| `wo200-test1-model-answers.pdf` | 3 | One generic `Beginning` fallback; no chapter hierarchy established. |

The bottom-up guide is the strongest new accuracy fixture. It exposes both a likely false positive (page 1 overview prose interpreted as a chapter start) and missed real section starts (Part 1 on page 3 and Part 2 on page 6). The exact geometric cause has not yet been confirmed. The shared detector currently restricts its numbered chapter/part heading scan to lines in the upper 40% of each page; the missed headings occur after preceding explanatory text, so this position filter is a concrete candidate, not yet a proven sole cause.

### Next detector investigation

Create a separate regression/fix PR after #1351 is merged. The tests should prove:
1. Overview prose that mentions Parts 1 and 2 does not create a chapter boundary on page 1.
2. The actual Part 1 and Part 2 heading blocks are detected on pages 3 and 6, even though they occur below the page's top region.
3. Existing contents matching, bookmark precedence, appendix detection, zero-based indices, chapter order and manual boundary editing remain unchanged.

Do not broaden heading detection indiscriminately: ordinary numbered problem statements and body text must not become chapters. Keep the current architecture: `pdf-importer.ts` owns PDF.js extraction/outline adaptation; `shared/pdf/chapter-detection.mjs` owns shared detection; `shared/pdf/chapter-splitter.mjs` owns reviewed ranges and export. No second parser, detector or splitter.

### Deployment state

Mainline release run [#51316093224](https://github.com/guiltythreee/Limitless/actions/runs/51316093224) passed its freshness-check job but skipped Worker deployment because all five generated static exports were stale relative to their source inputs. Deploy and production smoke steps were skipped. No production deployment is claimed for PR #1349 or #1351.
