# EPUBCheck and Ace for Bookkeys

This adds two complementary local checks for an explicitly selected EPUB file:

- **W3C EPUBCheck 5.4.0** validates EPUB 2/3 package conformance.
- **DAISY Ace 1.4.6** audits accessibility metadata and document structure and writes JSON/HTML reports.

Install Java and the pinned tools separately, then run:

`EPUBCHECK_JAR=/path/to/epubcheck.jar node tools/typing-next-source/scripts/validate-epub.mjs ./book.epub --reports ./epub-reports`

The validator reads only the supplied filesystem path. It does not scan Bookkeys IndexedDB, the library, reading positions, annotations, localStorage, Supabase or account state. The EPUB is not uploaded to a remote service.

Automated reports are not a complete accessibility certification. Review reading order, screen-reader behaviour, keyboard navigation, headings, table structure, image alternatives, colour/contrast and visual rendering before publication. Keep the original EPUB unchanged and validate a copy before release.
