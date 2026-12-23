# Chapter splitting in Bookkeys and Lectern

## Purpose

Provide on-device chapter workflows for PDF and EPUB books while preserving each reader's native structure and different learning experience. PDF boundaries use physical page indices; EPUB boundaries use native spine itemrefs and navigation. The implementations stay format-specific, while reader, review and study workflows remain app-specific.

The design takes inspiration from OpenBookPublishers' [chapter-splitter](https://github.com/OpenBookPublishers/chapter-splitter), which uses Crossref or Thoth DOI metadata for publisher-defined chapter ranges and titles. That GPL-3.0 Python CLI is primarily for DOI-indexed publisher-prepared PDFs, not general chapter detection. Limitless does not copy its code; its browser implementation is independent.

## Shared architecture and ownership

`shared/pdf/` has three separate responsibilities:

- `chapter-detection.mjs` owns the common chapter-boundary detector and stable zero-based page-marker contract. Embedded PDF outline/bookmark destinations take precedence. Without a usable outline, it examines PDF.js-extracted page lines, page position, text size, chapter numbering and numbered academic headings. It returns no inferred chapter markers for scanned PDFs or ordinary prose when no reliable heading is found.
- `chapter-splitter.mjs` owns conversion of reviewed start pages into validated, non-overlapping page ranges, PDF page copying, per-chapter PDF metadata and ZIP output. It validates page indices, duplicate starts, filenames and ZIP32 limits; it preserves front matter, unassigned gaps and trailing matter as separate ranges where applicable.
- `chapter-metadata.mjs` owns optional Crossref/Thoth DOI lookup, chapter-author attribution and mapping publisher intervals to embedded PDF page labels. It rejects overlapping or unmappable metadata rather than guessing page offsets.

Bookkeys supplies PDF.js text extraction and outline resolution through `tools/typing-next-source/src/domain/pdf/pdf-importer.ts`. Lectern calls the shared detector through `tools/lectern/detect.mjs` and retains its existing PDF reader. The two apps use the same detector and export modules but keep separate user interfaces and study workflows.

`shared/epub/epub-reader.mjs` remains the canonical EPUB navigation/spine parser shared by Bookkeys and Lectern. Lectern's `tools/lectern/epub-reader.mjs` adapter maps native TOC entries to spine item indices for review. `shared/epub/chapter-splitter.mjs` packages reviewed contiguous spine ranges as separate EPUB files using the existing locally vendored JSZip 3.10.1 runtime; it does not add a parser or dependency. Each output keeps the selected spine documents plus the recursively referenced local content, stylesheets, images, fonts, media and auxiliary linked pages. Unreferenced chapter documents and assets are removed from the output package; its OPF spine and EPUB navigation expose only the selected reading range. If an unsupported dependency pattern such as XML base paths or scripted resource imports is encountered, the splitter conservatively retains the full source package rather than risk broken links.

The PDF splitter uses pdf-lib 1.17.1 (MIT) for page copying and loads it on demand. PDF bytes stay in the browser. The source PDF is not sent to Limitless or the PDF library CDN.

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
- Bookkeys PDF chapter export uses reviewed physical-page ranges and produces chapter PDFs in a ZIP. Bookkeys EPUB continues to use its native spine/navigation; this EPUB export workflow is currently in Lectern.
- TXT remains page/section based.
- The Bookkeys IndexedDB v1 schema, stored files, metadata, reading positions, chapter settings, typing progress, rewards and backups are unchanged.

## Lectern

- Detect PDF bookmarks and page headings separately from the existing exercise/problem detector; chapter detection also works for prose chapters containing no exercise sections.
- Preview/edit chapter titles and starts, add/remove boundaries, re-detect and export PDF chapters.
- Existing problem detection, outline, reading progress, annotations, attachments and reader state remain separate.
- Read the current PDF or EPUB from Lectern's existing local IndexedDB store; no database upgrade is required.
- EPUB chapter exports use the same local JSZip bundle already used by the EPUB reader and are included in Lectern's offline asset manifest. The original EPUB bytes, annotations, CFI anchors, reading position and study outline are not rewritten.
- The EPUB splitter maps native TOC entries to spine positions, then lets the user review, rename, move, remove or add chapter boundaries. It emits one EPUB package per contiguous spine range in a ZIP. A dependency-closure pass keeps the selected XHTML, recursively referenced local resources and linked auxiliary pages, and removes unreferenced spine documents/assets. Unsupported dependency patterns fall back to retaining the full source package to avoid broken links. Multiple TOC headings inside one XHTML spine document remain one export unit because splitting within a document requires content/anchor rewriting.

## Privacy, compatibility and acceptance

- Source PDF bytes stay local; no PDF upload is used for detection, DOI lookup or splitting.
- DOI metadata lookup is optional; bookmarks, text headings and manual boundaries are available without a DOI.
- No Bookkeys or Lectern storage migration is introduced. Do not clear storage, overwrite saved boundaries or mutate learner data while tuning detection.
- Scanned/image-only PDFs require manual chapter boundaries because the shared text detector cannot reliably infer headings from images.
- Validate exported PDFs open correctly and that every source page is assigned exactly once across the output ranges.
- Exercise ordinary PDFs with bookmarks, without bookmarks, unusual numbering, front matter, appendices, repeated headers/footers, duplicate/invalid boundaries and low-text/scanned pages.


## Current implementation status — 23 December 2026

- Lectern PDF/EPUB reading, annotations, backup/restore and chapter review/export remain in the existing reader architecture. No new storage layer or migration was introduced.
- [PR #1349](https://github.com/guiltythreee/Limitless/pull/1349) added real WO200 PDF importer coverage; [PR #1351](https://github.com/guiltythreee/Limitless/pull/1351) expanded corpus diagnostics.
- [PR #1354](https://github.com/guiltythreee/Limitless/pull/1354) corrected shared Part-heading detection using the real 12-page WO200 bottom-up guide. The canonical importer now detects Part 0–4 at zero-based pages 0, 2, 5, 10 and 11. It distinguishes 16 pt typographic headings from 9 pt overview prose and searches the full page body for chapter/part headings.
- [PR #1353](https://github.com/guiltythreee/Limitless/pull/1353) extended the existing Appium harness and EPUB contract tests through import, boundary review, ZIP export, OPF/navigation filtering, resource closure, EPUB reopening and source-byte/outline preservation. Exact-head Lectern Tests passed. Physical Android/iOS and OS file-picker acceptance remain unverified.
- [PR #1343](https://github.com/guiltythreee/Limitless/pull/1343) added production assertions for the shared EPUB/PDF chapter modules, Lectern offline-manifest entries and Downloads adapter registry.
- Mainline deployment [run #51323999852](https://github.com/guiltythreee/Limitless/actions/runs/51323999852) passed its freshness and pre-deploy checks, deployed Worker `487168a8-d98d-4c2b-a32e-d0f70f0dcbe3`, and passed the exact-version production smoke. It verified all new shared chapter assets and the Downloads adapter registry over HTTP.
- Real-PDF observations: WO200 lecture notes (45 pages) yield 12 chapter starts; the past-paper scan (6 pages) and model answers (3 pages) yield generic `Beginning` fallbacks; the bottom-up guide now yields five meaningful Part starts.
- The shared detector's page markers remain zero-based. Manual boundary review remains available. PDF/EPUB bytes, annotations, attachments, reading positions and learner progress remain feature-owned and unchanged.
- Remaining acceptance gaps are representative publisher EPUB fixtures and physical Android/iOS execution with manual OS file-picker validation. Bookkeys migration remains deferred.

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

## Representative EPUB corpus acceptance — 23 December 2026

The existing Lectern browser acceptance already exercises a synthetic EPUB and the pinned EDRLab `large-tables.epub` fixture (5,801 bytes; Git blob `a2eccdbb92d02d38b18c5ce04016ea52663f0eb0`, fetched from Thorium test-suite commit `c1be2e7bacb98befcbd1223fd7c9d37fbecf17c8`). The EDRLab fixture covers front matter, multiple XHTML spine documents, a non-linear navigation item and package-root-style TOC href repair.

The expanded acceptance adds six checksum-pinned fixtures selected from xberg-io's EPUB edge-case corpus at revision `e0c684de8beb8817b16d1ba451d56bdc38b7df72`. The corpus's `EPUB_EDGE_CASES.md` and `ATTRIBUTIONS.md` document per-file provenance and rights. CI fetches the content-addressed objects from the public xberg bucket into its temporary directory, checks both byte length and SHA-256, and does not commit or publish the binaries.

| Fixture | Rights recorded by corpus | Additional coverage |
| --- | --- | --- |
| IDPF Children's Literature | Public domain in the USA, stated in its package document | EPUB3 navigation document included in the spine; image-only cover |
| Project Gutenberg #1661, The Adventures of Sherlock Holmes | Public domain in the USA | EPUB2 NCX navigation, including manifest discovery when the spine omits its optional `toc` attribute, and a long multi-chapter work |
| W3C `nav-spine_in-spine` | W3C Software and Document License | Minimal navigation-document-in-spine conformance case |
| W3C `pkg-spine-order-svg` | W3C Software and Document License | SVG spine items and exact spine-order preservation |
| W3C `ocf-url_link-leaking-relative` | W3C Software and Document License | Relative-resource paths across package directories |
| Standard Ebooks, Frankenstein | CC0 1.0, stated in package metadata | Long-form reflowable publication with a substantial spine |

Each fixture is passed through the canonical `shared/epub/chapter-splitter.mjs` in Chromium. Acceptance checks the EPUB/OCF container, first uncompressed `mimetype` entry, selected spine order, manifest-to-archive resource closure, retained EPUB3 navigation and EPUB2 NCX where declared, distinct chapter identifiers, and source-byte immutability. The existing EDRLab UI acceptance remains the end-to-end import/review/export/reopen/annotation/offline test.

A generated in-memory regression additionally places a nested TOC entry under Chapter One, adds `xml:base` to that selected document, and adds an unreferenced sentinel resource. The splitter must prune the nested TOC to each selected range, retain the complete source package for the `xml:base`-uncertain chapter, and still prune the sentinel from the supported sibling chapter. This covers conservative fallback without committing another fixture binary.

**Reuse decision:** Borrow the xberg corpus's provenance, content-addressed object URLs, and per-document SHA-256 pins; no parser, runtime dependency, storage layer, or competing test framework is introduced. The existing Lectern Playwright audit and shared splitter remain the owners. The EDRLab fixture remains independently pinned to its upstream Git blob.

**Validation state for this change:** exact-head Lectern Tests and Agent PR evidence are pending. This corpus expansion does not establish physical Android Chrome/iOS Safari or native file-picker acceptance. Bookkeys remains deferred; no production deployment is part of this acceptance-only change.

