# Bookkeys production application source

This Next.js/React/TypeScript workspace is the **canonical editable source for the production Bookkeys application**.

## Production routes and build

- The production shell is `tools/typing/index.html`. It loads the built Bookkeys application in an iframe at `/tools/typing/bookkeys-app/`.
- `.github/workflows/deploy-cloudflare.yml` builds this workspace with `NEXT_PUBLIC_BOOKKEYS_BASE_PATH=/tools/typing/bookkeys-app`, stages `out/` at `tools/typing/bookkeys-app/`, deploys the Cloudflare Worker/static assets, and verifies the Bookkeys route and host iframe with Playwright.
- `.github/workflows/deploy-bookkeys-preview.yml` publishes a separate isolated preview at `/tools/typing-next-preview/`. That preview is not the production source of truth.
- Treat `tools/typing/bookkeys-app/` as generated output. Edit this source workspace and use the production workflow to generate/stage it; do not hand-edit generated output.

## Shared PDF chapter workflow

Bookkeys and Lectern use one shared PDF pipeline while retaining separate reader experiences:

- `shared/pdf/chapter-detection.mjs` — shared zero-based chapter-boundary detection. PDF outline/bookmark destinations take precedence; otherwise it analyses extracted page text, heading position, typography and chapter numbering. It returns no inferred headings for scanned or ordinary prose pages without a reliable match.
- `shared/pdf/chapter-splitter.mjs` — validated page ranges, PDF page copying, chapter metadata and ZIP output.
- `shared/pdf/chapter-metadata.mjs` — optional Crossref/Thoth DOI metadata, chapter-author mapping and embedded page-label matching.

Bookkeys keeps its PDF.js document lifecycle and outline adapter in `src/domain/pdf/pdf-importer.ts`; `src/domain/pdf/pdf-domain.ts` converts text runs into page lines/blocks and retains its legacy navigation fallback. Lectern uses the same detector through `tools/lectern/detect.mjs` and its existing PDF reader. Each app owns its own review/editing interface; neither reader duplicates the shared PDF export engine. See [the shared Bookkeys/Lectern handoff](../../docs/BOOKKEYS_LECTERN_SHARED_PDF_HANDOFF_2026-12-14.md).

The Bookkeys importer retains its existing generic approximately 20-page navigation sections when it cannot identify chapter headings. Those fallback sections preserve the existing reader flow; they are not claimed to be publisher-authored chapter titles. Users can review/edit chapter boundaries before export. EPUB continues to use its native spine/navigation and TXT remains section-based.

## Data-preservation boundary

- Preserve the existing Bookkeys IndexedDB v1 database, object stores, keys, book file bytes, artwork, book metadata, reading positions, chapter settings, typing progress, reward records and backup format; all remain on the user's device.
- Preserve existing Bookkeys localStorage keys and local backup/import contracts. Bookkeys is explicitly excluded from Supabase cloud sync: no book files, metadata, positions, chapter maps, drafts, annotations or reward fingerprints may be uploaded.
- Do not clear, migrate, rewrite or seed user storage in tests or deployment.
- Keep PDFs browser-local. Only an optional DOI identifier is sent to Crossref/Thoth; the source PDF is not uploaded for chapter detection or splitting.
- Do not replace EPUB navigation or TXT section semantics with PDF page heuristics.

## Verification

The production workflow builds and stages this application, then verifies the deployed routes, static assets, host iframe and production search index.

Related regression coverage:

- Shared detection: `node --test shared/pdf/chapter-detection.test.mjs`
- Shared chapter export: `node --test shared/pdf/chapter-splitter.test.mjs`
- Shared publisher metadata: `node --test shared/pdf/chapter-metadata.test.mjs`
- Lectern detection: `node tools/lectern/tests/test-detect.mjs`
- Lectern PDF reader: `node tools/lectern/tests/test-pdf-read.mjs`
- Full Bookkeys migration/preservation/browser workflow: `.github/workflows/bookkeys-next-scaffold.yml`
- Lectern regression workflow: `.github/workflows/test-lectern.yml`
- Production build/deploy/iframe verification: `.github/workflows/deploy-cloudflare.yml`

## Historical migration record

PR [#166](https://github.com/guiltythreee/Limitless/pull/166) was a closed, unmerged migration reconciliation attempt. Its November 2026 checkpoints are historical evidence only and do not describe the current production source or deployment state. Revalidate current `main`, the production workflow and exact-head checks before acting on old migration notes.
