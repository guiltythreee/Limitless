# Bookkeys and Lectern — shared PDF chapter detection handoff

**Date:** 2026-12-14 16:27 UTC  
**Verified main:** `62f4f118fff49dc5d7decb76a495f3b2cdba4f8c`  
**Implementation PR:** [#406](https://github.com/guiltythreee/Limitless/pull/406)  
**Generated-export PR:** [#408](https://github.com/guiltythreee/Limitless/pull/408)  
**Production deployment:** [#49334624850](https://github.com/guiltythreee/Limitless/actions/runs/49334624850)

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

## Remaining validation

1. Run the detector against representative real publisher PDFs when fixtures are available: clean chapter headings, unusual numbering, front matter, appendices, repeated headers/footers, scanned/low-text PDFs and inconsistent typography.
2. Review any false positives/negatives before changing heuristics. Keep the zero-based page marker contract stable.
3. Classify old Bookkeys/Lectern splitter branches against PR #406 and #357 before salvaging or deleting anything.
4. Do not make a storage migration or auto-overwrite user-edited chapter boundaries as part of detector tuning.

## Resume point

The shared detector is merged and deployed. Do not rebuild another splitter. Next useful work is fixture-based accuracy validation and then the separate Learning Pulse visual acceptance / Competitive Programming branch audit from `docs/PROJECT_TRACKER.md`.