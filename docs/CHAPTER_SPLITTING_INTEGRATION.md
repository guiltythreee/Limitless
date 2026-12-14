# PDF chapter splitting in Bookkeys and Lectern

## Purpose

Provide a common, on-device chapter-to-PDF export capability for the two reading tools while preserving their different learning workflows.

The design takes inspiration from OpenBookPublishers' [chapter-splitter](https://github.com/OpenBookPublishers/chapter-splitter), which uses Crossref or Thoth DOI metadata to retrieve publisher-defined chapter page ranges and titles. Its CLI is primarily for publisher-prepared, DOI-indexed books. It is not a general chapter detector.

The reference implementation is GPL-3.0. Limitless does not copy its code. The shared browser implementation is an independent implementation of the relevant workflow.

## Shared implementation

`shared/pdf/chapter-splitter.mjs` owns the PDF-output mechanics:

- Convert zero-based chapter start pages to non-overlapping, inclusive page ranges.
- Preserve front matter as its own range when the first chapter begins after the first PDF page.
- Validate page indices, duplicate starts, output filenames and ZIP32 limits.
- Copy page ranges from the source PDF, write chapter-level PDF metadata and package the extracts as one ZIP.
- Keep all book bytes in the browser. Only the PDF processing library is downloaded from the pinned CDN URL; the user's book is not sent to that CDN or to a Limitless server.

The module uses pdf-lib 1.17.1 (MIT-licensed) for PDF page copying. It is loaded on demand when a user starts an export. Chapter PDFs are packaged using a small ZIP writer that uses the ZIP "store" method because PDF content is already compressed.

## Chapter boundary sources

Use sources in this order:

1. Publisher chapter metadata fetched from Crossref or Thoth when the user supplies the book DOI.
2. PDF outline/bookmarks, when available.
3. Text-based chapter headings detected from PDF page text and typography.
4. User-reviewed and manually edited page starts.

The optional DOI lookup follows the parent book's registered child-work relationships. Crossref is queried using the `relation.type:is-part-of` and `relation.object:https://doi.org/{DOI}` filters; Thoth's public GraphQL endpoint is the fallback. This avoids title-only matching, which could mix chapters from different books that share a title. Only the DOI is sent to metadata services. The PDF itself remains local.

Chapter-level author attribution is retained when the provider supplies it. Crossref's chapter `author` contributors are used directly; Thoth contributors are used only when their contribution type is `AUTHOR` (copyright holders and editors are not silently labelled as authors). The author is carried through Bookkeys chapter settings and the Lectern split plan, then written into each chapter PDF's metadata. When a chapter has no chapter-specific author, the book-level author from the source PDF or Bookkeys book record is used as a fallback.

Publisher page intervals must map to embedded PDF page labels. When a PDF has no embedded labels, the importer accepts numeric ranges only when they prove a contiguous, one-to-one mapping from page 1 through the physical end of the PDF. It does not guess offsets for cover pages, roman-numbered front matter or unlabelled scans. Gaps in publisher page ranges are preserved as separate unassigned ranges; trailing pages are preserved as end matter. Overlapping or unmappable metadata is rejected so users can fall back to PDF bookmarks, heading detection or manual boundaries.

A user must be able to correct the detected titles and start pages before export. Page numbers in the editor are human-facing and 1-based; stored chapter starts remain zero-based.

If no chapters can be detected, the tool must not invent splits. Present the whole PDF as one range and let the user add boundaries manually.

## Bookkeys

- PDF page/heading/bookmark detection supplies chapter starts.
- Existing chapter management remains authoritative: rename, add, remove, required/optional state and saved positions are retained.
- A user can move an existing chapter start to the current reading page and export the resulting PDF ranges.
- PDF export is offered only for PDF books. EPUB reading already derives chapters from the EPUB navigation/spine and continues using that native structure; TXT remains page/section based.
- The original Bookkeys IndexedDB v1 schema, stored files, library metadata, reading position, typing progress, rewards and backups are unchanged.

## Lectern

- Read PDF bookmarks and page text separately from the existing exercise/problem detector. Chapter splitting must still work for prose chapters that contain no problem sections.
- Preview and edit chapter titles/page starts for the current PDF, add/remove boundaries, re-detect and export chapter PDFs.
- Existing problem-number detection, outline, progress, annotations, attachments and reader remain separate and unchanged.
- The current stored PDF is read from Lectern's existing local IndexedDB store; no database upgrade is needed.

## Safety and acceptance

- Source PDF bytes are never uploaded.
- No Crossref/Thoth API call is required for ordinary user books. DOI metadata lookup is optional; bookmarks, heading detection and manual boundaries remain available without a DOI.
- No Bookkeys or Lectern user data is migrated or rewritten.
- Verify ordinary PDFs with bookmarks, ordinary PDFs without bookmarks, unusual numbering, front matter, duplicate/invalid boundaries, and scanned/image-only PDFs. Scanned PDFs need manual boundaries because text detection cannot reliably infer their chapter headings.
- Verify that split output opens as valid PDFs and that every source page belongs to exactly one output range.

## Validation entry points

- `node --test shared/pdf/chapter-splitter.test.mjs`
- `node tools/lectern/tests/test-detect.mjs`
- `node tools/lectern/tests/test-pdf-read.mjs`
- Bookkeys TypeScript migration workflow: `.github/workflows/bookkeys-next-scaffold.yml`
- Lectern regression workflow: `.github/workflows/test-lectern.yml`
