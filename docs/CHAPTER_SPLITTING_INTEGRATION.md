# PDF chapter splitting in Bookkeys and Lectern

## Purpose

Provide one on-device PDF chapter workflow for the two reading tools while preserving their different learning experiences. The implementation is shared; the reader, review and study workflows remain app-specific.

The design takes inspiration from OpenBookPublishers' [chapter-splitter](https://github.com/OpenBookPublishers/chapter-splitter), which uses Crossref or Thoth DOI metadata for publisher-defined chapter ranges and titles. That GPL-3.0 Python CLI is primarily for DOI-indexed publisher-prepared PDFs, not general chapter detection. Limitless does not copy its code; its browser implementation is independent.

## Shared architecture and ownership

`shared/pdf/` has three separate responsibilities:

- `chapter-detection.mjs` owns the common chapter-boundary detector and stable zero-based page-marker contract. Embedded PDF outline/bookmark destinations take precedence. Without a usable outline, it examines PDF.js-extracted page lines, page position, text size, chapter numbering and numbered academic headings. It returns no inferred chapter markers for scanned PDFs or ordinary prose when no reliable heading is found.
- `chapter-splitter.mjs` owns conversion of reviewed start pages into validated, non-overlapping page ranges, PDF page copying, per-chapter PDF metadata and ZIP output. It validates page indices, duplicate starts, filenames and ZIP32 limits; it preserves front matter, unassigned gaps and trailing matter as separate ranges where applicable.
- `chapter-metadata.mjs` owns optional Crossref/Thoth DOI lookup, chapter-author attribution and mapping publisher intervals to embedded PDF page labels. It rejects overlapping or unmappable metadata rather than guessing page offsets.

Bookkeys supplies PDF.js text extraction and outline resolution through `tools/typing-next-source/src/domain/pdf/pdf-importer.ts`. Lectern calls the shared detector through `tools/lectern/detect.mjs` and retains its existing PDF reader. The two apps use the same detector and export modules but keep separate user interfaces and study workflows.

The PDF splitter and annotated-PDF export use pdf-lib 1.17.1 (MIT) for local PDF editing. The deployment workflow installs the exact package version, generates the browser bundle into `tools/lectern/vendor/`, and retains the MIT license beside it. The shared loader resolves that same-origin asset on demand; it does not contact a CDN. CI blocks external browser requests during the annotated-PDF acceptance test. PDF bytes and annotations stay in the browser; the source PDF is not uploaded.

## Boundary source priority

1. Publisher chapter metadata retrieved from Crossref or Thoth when the user supplies a DOI.
2. Embedded PDF outline/bookmarks.
3. Text/typography chapter headings from local PDF page extraction.
4. User-reviewed and manually entered page starts.

Crossref lookup follows registered parent/child work relationships; Thoth is the fallback. Only the DOI is sent to metadata services. Chapter-level author attribution is retained when provider data identifies actual chapter authors; editors or copyright holders are not silently labelled as authors.

Publisher page intervals must map to embedded PDF page labels. Without embedded labels, numeric ranges are accepted only when a contiguous one-to-one mapping from page 1 through the physical end of the PDF can be proven. Do not infer offsets for covers, roman-numbered front matter or unlabelled scans. Preserve gaps as unassigned ranges and trailing pages as end matter; reject overlapping or unmappable metadata so the user can use bookmarks, text headings or manual boundaries.

The detector's page markers are zero-based. The chapter editor shows human-facing one-based page numbers. Users must be able to review and correct titles and boundaries before export.

When the detector finds no reliable boundaries, it returns no inferred chapters. The export planner must not invent publisher-style chapters: the user may export the whole PDF as one range or add boundaries manually. **Bookkeys has an established legacy reader fallback** that creates generic approximately 20-page navigation sections when no chapter headings are detected; those generic sections preserve reader navigation and are not presented as detected publisher chapter titles.

## Bookkeys

- PDF import extracts page text and embedded outline destinations, then calls the shared detector.
- Existing chapter management remains authoritative: rename, add/remove, required/optional state and saved positions are retained.
- The reader may preserve generic legacy navigation sections if no real chapter headings are found; the user can review/edit boundaries before export.
- PDF chapter export is limited to PDF books. EPUB continues using its native spine/navigation; TXT remains page/section based.
- The Bookkeys IndexedDB v1 schema, stored files, metadata, reading positions, chapter settings, typing progress, rewards and backups are unchanged.

## Lectern

- Detect PDF bookmarks and page headings separately from the existing exercise/problem detector; chapter detection also works for prose chapters containing no exercise sections.
- Preview/edit chapter titles and starts, add/remove boundaries, re-detect and export PDF chapters.
- Existing problem detection, outline, reading progress, annotations, attachments and reader state remain separate.
- Read the current PDF from Lectern's existing local IndexedDB store; no database upgrade is required.

## Privacy, compatibility and acceptance

- Source PDF bytes stay local; no PDF upload is used for detection, DOI lookup or splitting.
- DOI metadata lookup is optional; bookmarks, text headings and manual boundaries are available without a DOI.
- No Bookkeys or Lectern storage migration is introduced. Do not clear storage, overwrite saved boundaries or mutate learner data while tuning detection.
- Scanned/image-only PDFs require manual chapter boundaries because the shared text detector cannot reliably infer headings from images.
- Validate exported PDFs open correctly and that every source page is assigned exactly once across the output ranges.
- Exercise ordinary PDFs with bookmarks, without bookmarks, unusual numbering, front matter, appendices, repeated headers/footers, duplicate/invalid boundaries and low-text/scanned pages.

## Validation entry points

- `node --test shared/pdf/chapter-detection.test.mjs`
- `node --test shared/pdf/chapter-splitter.test.mjs`
- `node --test shared/pdf/chapter-metadata.test.mjs`
- `node tools/lectern/tests/test-detect.mjs`
- `node tools/lectern/tests/test-pdf-read.mjs`
- Bookkeys: `.github/workflows/bookkeys-next-scaffold.yml`
- Lectern: `.github/workflows/test-lectern.yml`
- Production deploy and iframe: `.github/workflows/deploy-cloudflare.yml`

See [the dated implementation/validation handoff](BOOKKEYS_LECTERN_SHARED_PDF_HANDOFF_2026-12-14.md) for merged PRs, exact checks, deployment and remaining real-PDF validation.
