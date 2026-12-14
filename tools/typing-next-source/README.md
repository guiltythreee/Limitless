# Bookkeys application source

This Next.js/React/TypeScript workspace is the **canonical source for the production Bookkeys application**.

## Production and preview routes

- The production shell is `tools/typing/index.html`. Its iframe loads the generated application at `/tools/typing/bookkeys-app/`.
- `.github/workflows/deploy-cloudflare.yml` installs this workspace's dependencies, builds it with `NEXT_PUBLIC_BOOKKEYS_BASE_PATH=/tools/typing/bookkeys-app`, stages `out/` into `tools/typing/bookkeys-app/`, deploys Worker/static assets and verifies the production iframe with Playwright.
- The separate `.github/workflows/deploy-bookkeys-preview.yml` builds isolated migration previews at `/tools/typing-next-preview/`. Preview isolation does not mean the production reader is still the legacy HTML application.
- Treat `tools/typing/bookkeys-app/` as generated output. Edit source here and let the production workflow build and stage it; do not hand-edit generated files.

## Shared PDF chapter splitting

Bookkeys imports the canonical shared implementation:

- `shared/pdf/chapter-splitter.mjs` — validated page ranges, chapter PDF creation, metadata and ZIP download.
- `shared/pdf/chapter-metadata.mjs` — optional Crossref/Thoth DOI metadata lookup and safe mapping to PDF page labels.

Lectern consumes the same shared modules from `tools/lectern/tracker.js`. See [the integration contract](../../docs/CHAPTER_SPLITTING_INTEGRATION.md). Keep the Bookkeys and Lectern reading experiences distinct while maintaining one owner for PDF extraction and output packaging.

## Data-preservation boundary

- Preserve the existing Bookkeys IndexedDB v1 database, object stores, keys, library file bytes, book metadata, reading positions, chapter settings, typing progress, rewards and backup format.
- Preserve existing localStorage keys and the Supabase account/cloud-sync contracts.
- Do not clear, migrate, rewrite or seed user storage in tests or deployment.
- Keep PDFs browser-local. Only optional DOI identifiers may be sent to Crossref/Thoth; never upload the source PDF for chapter detection or splitting.
- Keep EPUB chapters sourced from the EPUB navigation/spine. The PDF splitter must not replace or flatten EPUB navigation or TXT section semantics.

## Verification

The production workflow runs legacy Bookkeys preservation and regression tests; TypeScript persistence/domain tests; type-check and static export build; shared PDF splitter and DOI metadata tests; Chromium end-to-end tests, including the production-path iframe test.

Lectern's separate workflow also runs detection, PDF reader, storage, annotation, backup and shared chapter-splitting tests.

Focused commands:

- `node --test shared/pdf/chapter-splitter.test.mjs`
- `node --test shared/pdf/chapter-metadata.test.mjs`
- `node tools/lectern/tests/test-detect.mjs`
- `node tools/lectern/tests/test-pdf-read.mjs`

## Historical migration notes

PR [#166](https://github.com/guiltythreee/Limitless/pull/166) was a closed, unmerged migration reconciliation attempt. Its November 2026 checkpoint below is retained as historical context only; its branch state, preview deployment and 'not cut over' conclusions are not the current production status. Revalidate current `main`, the production deployment workflow and exact-commit CI before acting on old checkpoints.
