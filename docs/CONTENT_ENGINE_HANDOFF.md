# Limitless Content Engine — durable handoff

Last updated: 2026-12-09  
Repository: [guiltythreee/Limitless](https://github.com/guiltythreee/Limitless)  
Long-running tracker: [Issue #311 — Content engine roadmap and durable handoff](https://github.com/guiltythreee/Limitless/issues/311)

> Read this file before continuing content-engine work after a chat or session interruption. Update it after every meaningful implementation, merge, or deployment milestone.

## Objective

Make new content added to Limitless discoverable and integrated without repeatedly hand-editing search indexes, navigation lists, resource catalogues, and validation registries.

All work stays in this repository. A separate repository is not needed.

## Production baseline

- Main commit after M3 deployment: `da165bd1f64cb16caac1351207fdbae18f8ce7d4`.
- Content-engine foundation merged in PR [#310](https://github.com/guiltythreee/Limitless/pull/310).
- Previous global-search foundation merged in PR [#309](https://github.com/guiltythreee/Limitless/pull/309).
- Latest confirmed Cloudflare deployment after M3: [workflow run 48349090363](https://github.com/guiltythreee/Limitless/actions/runs/48349090363).
- Cloudflare Worker: https://limitless.beyondthelimits.workers.dev
- Latest deployed Worker version: `97281108-abbd-407b-b3ac-cd64f05a54af`.
- Latest production content scan: 213 documents, 9 configured source adapters (includes the staged Bookkeys export); M3 also generated and validated the 4-discipline / 7-navigation registration map.
- The engine generates `content-registry.json` and `search-index.json` during deployment; these are build artifacts, not files to hand-edit.

## Completed milestones

### M0 — Global site-wide search

- PR #309 replaced the old homepage-only four-card filter.
- Search indexes published HTML pages and registered discipline content.
- Keyboard navigation, accessible result semantics, snippets and search ranking were added.
- The index is generated during Cloudflare deployment.

### M1 — Content processing foundation

- PR #310 added `content-engine.config.json` and `scripts/content-engine.mjs`.
- Commands: `scan`, `build`, `validate`, `report`.
- Generated content registry and search index.
- Added route, ID, metadata and category validation.
- Added CI checks and deployment integration.
- Updated the navigation contract so the Logical Reasoning source app is explicitly pending migration rather than silently omitted.
- Production run processed 180 documents across 9 adapters and deployed successfully.

## Completed — M2: topic metadata and relationships

- PR [#312](https://github.com/guiltythreee/Limitless/pull/312) merged as `a65f4fe17bbe19cfdabd08829e9476e5644d5791`.
- CI passed: [Content Processing Engine #48347457985](https://github.com/guiltythreee/Limitless/actions/runs/48347457985) and [Site-wide Search Validation #48347457885](https://github.com/guiltythreee/Limitless/actions/runs/48347457885).
- PR validation processed 211 documents across 9 adapters, generated 625 directed related-resource links and 379 directed cross-discipline links.
- Production deployment processed 213 documents after staging the Bookkeys static export and deployed successfully (Worker version above).
- Added deterministic topic tags to the registry and search ranking.
- Added topic-level Quant Trading documents with working hash routes and a structured Metallurgy question-bank parser.
- Added a generated relationship graph with shared topic labels, scores and cross-discipline flags.
- Excluded landing pages, metadata ledgers, aggregate question banks and exam papers from relationship matching while retaining them in search.
- Added relationship graph integrity checks and CI report summaries.
- No discipline renderer, question schema, local progress or user data was changed.

## Completed — M3: Studies and navigation interoperability

Branch: `feature/content-registry-interoperability`  
Base: `a65f4fe17bbe19cfdabd08829e9476e5644d5791`  
Status: merged in PR [#313](https://github.com/guiltythreee/Limitless/pull/313) as `9a081c6b7c44b3fd4cce223d3f1dcd07d3d71031`; deployed successfully in run #48349090363. The validator confirms all 4 disciplines and all 7 global navigation destinations.

Changes in this phase:

- Create `shared/studies/registrations.ts` as the single canonical list of the four app-owned Studies registrations.
- Refactor `scripts/generate-studies-catalog.mjs` to consume that shared list rather than maintaining a duplicate array of imports.
- Add `scripts/validate-content-registrations.mjs` to validate each discipline's category and route against the generated content registry and every global `SITE_NAV` destination against indexed pages.
- Generate `content-registration-map.json` with discipline counts, source groups, route document IDs and navigation targets.
- Add the bridge validation to content-engine CI and Cloudflare deployment.

The bridge is read-only. It inspects registration descriptors/content/pathways only and never invokes `readProgress`, reads local storage, or changes progress records. The app-owned registrations remain authoritative for capabilities, course structure and presentation.

Latest successful validation: [Content Processing Engine #48348403319](https://github.com/guiltythreee/Limitless/actions/runs/48348403319). It matched Probability (74 indexed docs / 58 registered items), Logical Reasoning (19 / 31), Metallurgy (70 / 65), and Quant Trading (37 / 37), plus all 7 global navigation destinations. Existing regression/build workflows also passed: [P6 contracts #48348403192](https://github.com/guiltythreee/Limitless/actions/runs/48348403192), [Metallurgy #48348403692](https://github.com/guiltythreee/Limitless/actions/runs/48348403692), [Probability #48348403435](https://github.com/guiltythreee/Limitless/actions/runs/48348403435), [Logical Reasoning #48348403405](https://github.com/guiltythreee/Limitless/actions/runs/48348403405), and [Bookkeys #48348403147](https://github.com/guiltythreee/Limitless/actions/runs/48348403147).

## Commands

Run from the repository root with Node.js 22:

```sh
node scripts/content-engine.mjs scan
node scripts/content-engine.mjs build
node scripts/content-engine.mjs validate
node scripts/content-engine.mjs report
node scripts/test-content-engine.mjs
node scripts/test-search-index.mjs
node scripts/sync-site-nav.mjs --check
```

The Cloudflare deployment workflow runs the content build, route/registry validation, search compatibility checks, then publishes static assets.

## Current architecture and boundaries

- `content-engine.config.json`: configured source adapters, exclusions, categories and topic vocabulary.
- `scripts/content-engine.mjs`: discovery, parsing, normalisation, registry generation, search index generation, relationship graph generation and validation.
- `content-registry.json`: generated canonical resource metadata.
- `search-index.json`: generated search corpus.
- `content-relationships.json`: generated related-resource graph.
- `content-registration-map.json`: generated read-only bridge to Studies registrations and global navigation.
- `shared/studies/registrations.ts`: canonical app-owned registration list consumed by the catalogue generator and interoperability validator.
- `site-search.js`: consumes the search index.
- `studies-catalog.js`: still generated from app-owned Studies registrations by `scripts/generate-studies-catalog.mjs`.
- `shared/site-nav.mjs`: remains the single source for global navigation destinations.
- `scripts/sync-site-nav.mjs`: still has a separate list of plain-HTML pages and strict/pending Next.js apps.

Keep discovery generic but preserve discipline-specific rendering, course models, question schemas and route semantics. Do not edit generated static exports by hand. Do not modify local progress, Supabase data or user records.

## CI reporting

The content-engine workflow now runs the site-wide search compatibility test after generating the index and publishes the category/source/relationship report in the GitHub Actions step summary. This makes the actual processed coverage visible on every relevant pull request without opening raw logs.

## Known limitations

1. Topic extraction currently uses curated regex rules. Review false positives and missed topics before exposing relationships in the UI.
2. Generic TypeScript/TSX source extraction indexes string literals; domain-specific adapters should be added for structured formats where AST or schema-level parsing is needed.
3. The relationship graph is generated but not yet consumed by page renderers.
4. The registration map is a validation/discovery bridge, not a replacement for richer app-owned course registrations or global navigation.
5. New content roots still need one adapter entry. Existing registered roots are discovered automatically.
6. PDFs, embedded media, and arbitrary binary formats are not parsed by this engine.

## Current work — M4: safe source coverage expansion

Branch: `feature/content-source-coverage-cp`  
Base: `da165bd1f64cb16caac1351207fdbae18f8ce7d4`  
Status: PR [#314](https://github.com/guiltythreee/Limitless/pull/314) is open; CI passed on commit `1bba62fa2045eda7966d406999b90e2bf3ef1039`. The adapter processes 30 unique static modules. The PR scan now processes 241 documents across 10 adapters, with 690 directed related-resource links and 452 cross-discipline links. Search compatibility and the privacy assertion passed.

Source audit findings:

- Bookkeys imported books and chapter text are user-owned content stored in browser IndexedDB; do not scan or upload them. The published Bookkeys page is already indexed.
- Lectern books, annotations, attachments and reading progress are local IndexedDB/user data; do not index them. Its public landing page is already indexed.
- Competition and Meta scripts contain live contest/account state or personal progress. Keep their static HTML pages searchable, but do not parse runtime state.
- `codeforces-red/cp-learning-centre.js` contains a static 30-module syllabus array alongside local-storage progress logic. The adapter extracts only the literal syllabus array, without executing the script or reading/writing user progress. A CI assertion checks that neither `localStorage` nor the CP progress key appears in the indexed module text.

## Next milestones

1. **M2 complete and deployed:** PR #312.
2. **M3 complete and deployed:** PR #313; all four Studies disciplines and seven navigation destinations validated.
3. **Finish M4:** complete and validate the CP syllabus adapter, then audit any remaining safe public structured content sources.
4. **M5 — Relationship UI:** after relationship quality review, expose related links in appropriate study/resource views with clear labels and no changes to existing learning workflows.
5. **M6 — PR reporting:** add source-diff reporting; category/source/relationship reports already appear in CI summaries.


## Resume procedure

1. Read this file and Issue #311.
2. Inspect the current `main` SHA, the open PR for `feature/content-registry-interoperability`, and its GitHub Actions checks.
3. If checks fail, inspect the failing job logs and fix the root cause; do not merge a red build.
4. If checks pass, review the generated discipline/navigation map and merge only after validation.
5. Update this handoff with the new main commit, PR, CI/deployment links, processed document count, and next unchecked milestone.
6. Continue from M4; do not restart M0–M3 or create another repository.

## Current pull request

- PR [#314 — Index the static Competitive Programming syllabus](https://github.com/guiltythreee/Limitless/pull/314), branch `feature/content-source-coverage-cp`.
- Latest successful content validation: [Content Processing Engine #48350241791](https://github.com/guiltythreee/Limitless/actions/runs/48350241791).
- The scan found 241 documents across 10 adapters, including 30 CP curriculum modules; it generated 690 related-resource links and 452 cross-discipline links.
- The workflow validates the generated Studies catalogue, the 4-discipline/7-navigation bridge, search compatibility, and the CP progress-data exclusion assertion.
- Cloudflare deployment already generates and validates `content-registration-map.json` before publishing.

## Change log

- 2026-12-09: M0/M1 production baseline documented after PRs #309 and #310.
- 2026-12-09: M2 topic tagging, relationship graph and search topic ranking merged in PR #312 and deployed to Cloudflare.
- 2026-12-09: M3 registration interoperability bridge merged in PR #313 and deployed; all four discipline routes and seven navigation destinations validated.
- 2026-12-09: M4 CP syllabus adapter added on `feature/content-source-coverage-cp`; 30 modules parsed without executing the file or indexing its progress state. CI passed with 241 docs / 10 adapters.
- 2026-12-09: PR #312 reached green CI at `e2f9038f6c79245fab433efae3109f05455e5ad1`: 211 documents, 625 related-resource links and 379 cross-discipline links; search compatibility and content-engine validation both passed.
- 2026-12-09: Quant Trading aggregate index replaced by 36 topic-level documents with direct hash routes; relationships restricted to content documents. The first report exposed aggregate-file tag bleed, so topic tags now use the topic's own descriptors and generic extraction is capped at 6,000 characters.
- 2026-12-09: Second report identified pathway/coverage ledgers and the generic word `derivative` as additional noisy relationship signals. Added explicit relationship exclusions for metadata/coverage/pathway, multi-lesson bank files and aggregate exam papers; removed `derivative` from the finance topic rule.
- 2026-12-09: Added a structured Metallurgy qbank parser so its topic tags come from topic titles and subtopics, not all question text. CI rerun and relationship samples pending.
- 2026-12-09: M2 CI passed; initial report showed 670 directed links and 537 cross-discipline links. Manual log review exposed aggregate Quant Trading Topics/Resources documents dominating matches (false-positive hub behaviour). Corrective change: expand Quant Trading's 36 topic records into individual docs, and build relationships only between structured content docs. New CI review is pending.
