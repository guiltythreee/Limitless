# Limitless Content Engine — durable handoff

Last updated: 2026-12-09  
Repository: [guiltythreee/Limitless](https://github.com/guiltythreee/Limitless)  
Long-running tracker: [Issue #311 — Content engine roadmap and durable handoff](https://github.com/guiltythreee/Limitless/issues/311)

> Read this file before continuing content-engine work after a chat or session interruption. Update it after every meaningful implementation, merge, or deployment milestone.

## Objective

Make new content added to Limitless discoverable and integrated without repeatedly hand-editing search indexes, navigation lists, resource catalogues, and validation registries.

All work stays in this repository. A separate repository is not needed.

## Production baseline

- Main commit: `9da1472879ea3ebb3a7b17e57458adbb95e999b7`.
- Content-engine foundation merged in PR [#310](https://github.com/guiltythreee/Limitless/pull/310).
- Previous global-search foundation merged in PR [#309](https://github.com/guiltythreee/Limitless/pull/309).
- Last confirmed Cloudflare deployment: [workflow run 48342417425](https://github.com/guiltythreee/Limitless/actions/runs/48342417425).
- Cloudflare Worker: https://limitless.beyondthelimits.workers.dev
- Deployment version observed in Wrangler logs: `28e47128-2dbf-4e44-b9ba-6a6f0ade76d5`.
- Production content scan at that point: 180 documents, 9 configured source adapters.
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

## Current work — M2: topic metadata and relationships

Branch: `feature/content-relationships-and-handoff`  
Base commit: `9da1472879ea3ebb3a7b17e57458adbb95e999b7`  
Status: CI passed on `875d894d0e85ece6c115acac8a007784d31e2c0e`; report review found overly broad matches from the aggregate Quant Trading Topics/Resources files. The adapter now emits individual topic documents and relationships are restricted to content documents. A further refinement separates topic descriptors from resource copy and caps generic tag extraction at 6,000 characters to reduce tag bleed from large source modules. The latest report still showed pathway/coverage ledger files acting as broad concept hubs and the word `derivative` incorrectly implying finance; those aggregator sources are now excluded from relationship matching and that finance keyword was removed. Multi-lesson Probability additions and question-bank aggregate files are excluded from relationship matching as well, while remaining searchable. Aggregated Metallurgy exam papers are excluded for the same reason. Rerun CI and inspect revised examples before merge.

Changes in this phase:

- Adds a deterministic topic vocabulary to `content-engine.config.json`.
- Adds a domain-specific Quant Trading adapter that expands its 36 topic records plus topic-specific resources into individual search documents and deep links (`/quant-trading/#<topic-id>`).
- Restricts relationship candidates to structured content documents; general HTML landing pages remain searchable but do not become recommendation hubs.
- Extracts topic tags from each document's title and text.
- Adds `sourceGroup` and `topics` to registry metadata.
- Adds topic tags to search ranking.
- Generates `content-relationships.json`, with up to five related resources per document.
- Marks links crossing site categories as cross-discipline links.
- Excludes very high-frequency topics from relationship matching to reduce generic links.
- Extends validation to check graph node/edge references, shared topics, unique IDs and artifact counts.
- Extends the content report with source-group counts, total and cross-discipline relationship counts, and representative cross-discipline examples.
- Strengthens validation for known source groups, topic-count consistency, five-link limits, topic-label correctness and category-consistent cross-discipline flags.
- The first CI attempt caught a trailing escaped newline in the generated JSON configuration; this was corrected in commit `875d894d0e85ece6c115acac8a007784d31e2c0e`.
- Updates contributor documentation and the README.

The relationship graph is data-only in this phase. CI on `875d894d0e85ece6c115acac8a007784d31e2c0e` passed both the Content Processing Engine and Site-wide Search Validation workflows. The PR content scan found 178 docs, 670 directed related-resource links and 537 directed cross-discipline links. PR validation does not stage the generated Bookkeys export; the production deployment does stage it first, which explains the earlier 180-document production count. The next validation step is to inspect representative relationship samples from the CI report. Do not add the graph to user-facing recommendations until those matches have been reviewed against real content. Topic rules are deterministic and explainable; they do not rewrite or alter academic material.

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
- `site-search.js`: consumes the search index.
- `studies-catalog.js`: still generated from app-owned Studies registrations by `scripts/generate-studies-catalog.mjs`.
- `shared/site-nav.mjs`: remains the single source for global navigation destinations.
- `scripts/sync-site-nav.mjs`: still has a separate list of plain-HTML pages and strict/pending Next.js apps.

Keep discovery generic but preserve discipline-specific rendering, course models, question schemas and route semantics. Do not edit generated static exports by hand. Do not modify local progress, Supabase data or user records.

## CI reporting

The content-engine workflow now runs the site-wide search compatibility test after generating the index and publishes the category/source/relationship report in the GitHub Actions step summary. This makes the actual processed coverage visible on every relevant pull request without opening raw logs.

## Known limitations

1. Topic extraction currently uses curated regex rules. Review false positives and missed topics before exposing relationships in the UI.
2. TypeScript/TSX source extraction indexes string literals; it is not a full AST or semantic parser.
3. The relationship graph is generated but not yet consumed by page renderers.
4. The content registry does not yet replace the app-owned Studies registrations or the global navigation registry. Those have richer semantics and must not be overwritten by a flat page index.
5. New content roots still need one adapter entry. Existing registered roots are discovered automatically.
6. PDFs, embedded media, and arbitrary binary formats are not parsed by this engine.

## Next milestones

1. **M2 complete, pending merge:** topic-level Quant Trading and Metallurgy content parsing, relationship graph validation, source exclusions, search compatibility and CI report publication are implemented. Latest green runs: [Content Processing Engine #48347212012](https://github.com/guiltythreee/Limitless/actions/runs/48347212012); [Site-wide Search Validation #48347211782](https://github.com/guiltythreee/Limitless/actions/runs/48347211782).
2. **M3 — Registry interoperability:** compare content registry IDs/routes with Studies registrations and global navigation. Build a read-only validation/bridge first; only consolidate sources where semantics are truly identical. Do not replace course capability/pathway registrations with inferred metadata.
3. **M4 — Source coverage audit:** inventory structured content currently missed by adapters (including Bookkeys, Lectern, Competition, Codeforces and other tools). Add only source adapters whose schemas and ownership are understood.
4. **M5 — Relationship UI:** after M2 quality review, expose related links in appropriate study/resource views with clear labels and no changes to existing learning workflows.
5. **M6 — PR reporting:** publish added/changed/missing content counts and source coverage in CI summaries.

## Resume procedure

1. Read this file and Issue #311.
2. Inspect the current `main` SHA, the open PR for `feature/content-relationships-and-handoff`, and its GitHub Actions checks.
3. If checks fail, inspect the failing job logs and fix the root cause; do not merge a red build.
4. If checks pass, review relationship quality and merge only after validation.
5. Update this handoff with the new main commit, PR, CI/deployment links, processed document count, and next unchecked milestone.
6. Continue from M3; do not restart M0/M1 or create another repository.

## Current pull request

- PR [#312 — Add topic tagging and cross-discipline content relationships](https://github.com/guiltythreee/Limitless/pull/312).
- Latest branch commit: `e2f9038f6c79245fab433efae3109f05455e5ad1`.
- PR checks: Content Processing Engine and Site-wide Search Validation both successful.
- The Content Processing Engine workflow now also runs `scripts/test-search-index.mjs` and publishes its report in the GitHub Actions summary.

## Change log

- 2026-12-09: M0/M1 production baseline documented after PRs #309 and #310.
- 2026-12-09: M2 topic tagging, relationship graph, search topic ranking and durable issue tracker prepared on `feature/content-relationships-and-handoff`.
- 2026-12-09: PR #312 reached green CI at `e2f9038f6c79245fab433efae3109f05455e5ad1`: 211 documents, 625 related-resource links and 379 cross-discipline links; search compatibility and content-engine validation both passed.
- 2026-12-09: Quant Trading aggregate index replaced by 36 topic-level documents with direct hash routes; relationships restricted to content documents. The first report exposed aggregate-file tag bleed, so topic tags now use the topic's own descriptors and generic extraction is capped at 6,000 characters.
- 2026-12-09: Second report identified pathway/coverage ledgers and the generic word `derivative` as additional noisy relationship signals. Added explicit relationship exclusions for metadata/coverage/pathway, multi-lesson bank files and aggregate exam papers; removed `derivative` from the finance topic rule.
- 2026-12-09: Added a structured Metallurgy qbank parser so its topic tags come from topic titles and subtopics, not all question text. CI rerun and relationship samples pending.
- 2026-12-09: M2 CI passed; initial report showed 670 directed links and 537 cross-discipline links. Manual log review exposed aggregate Quant Trading Topics/Resources documents dominating matches (false-positive hub behaviour). Corrective change: expand Quant Trading's 36 topic records into individual docs, and build relationships only between structured content docs. New CI review is pending.
