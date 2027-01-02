# Limitless Content Processing Engine

The content engine discovers published HTML pages and registered academic-content sources, then generates two derived artifacts:

- `content-registry.json`: compact metadata catalogue (stable ID, title, route, category, source and resource kind).
- `search-index.json`: the same resource catalogue with searchable text and inferred topic tags for the site-wide search UI.
- `content-relationships.json`: deterministic related-resource links based on shared, specific topic tags. Cross-discipline links are marked separately.
- `content-registration-map.json`: read-only bridge between the app-owned Studies registrations, the generated content registry and global navigation.

All four files are generated during deployment. Do not edit generated artifacts by hand.

## Commands

Run these from the repository root with Node.js 22:

```sh
node scripts/content-engine.mjs scan      # discover and process all configured sources
node scripts/content-engine.mjs build     # same as scan
node scripts/content-engine.mjs validate  # validate IDs, metadata, categories and published routes
node scripts/content-engine.mjs report    # print totals by category and relationship links
node --experimental-strip-types --experimental-loader ./shared/learning-player/ts-extension-loader.mjs scripts/generate-studies-catalog.mjs # validate the generated Studies catalogue
node --experimental-strip-types --experimental-loader ./shared/learning-player/ts-extension-loader.mjs scripts/validate-content-registrations.mjs # validate discipline and navigation routes
node scripts/test-content-engine.mjs     # run the processing contract test
```

The existing `node scripts/build-search-index.mjs` command remains supported for the Cloudflare deployment workflow and delegates to the engine.

## Adding content

1. Add content to an existing registered source directory. New supported files are discovered automatically; no index or navigation edits are needed.
2. For a new format or a new content root, add one adapter entry to `content-engine.config.json` with its ID, root, category, published route and supported extensions.
3. Keep the content's actual renderer and app-specific schema in its owning discipline. The engine only discovers, normalises and indexes content; it does not rewrite academic material or change the presentation layer.
4. Run the commands above, then commit the source content and any required adapter change.

Supported source formats are HTML pages, Markdown, plain text, JSON, and text-bearing TypeScript/TSX/JavaScript modules. JSON is flattened into searchable text; generic source modules contribute their string literals. A source adapter may provide a domain-specific parser: Quant Trading expands its registered structured topic records and topic-specific resources into individual documents with working hash routes; Metallurgy question-bank TypeScript modules are loaded as structured topic records; Competitive Programming extracts the 30 static Learning Centre modules from its JavaScript source, including optional expanded lesson text nested in the existing module records. The CP adapter never executes that file or reads its local-storage progress key. The Competitive Programming HTML page has a 50,000-character page-specific search cap because it contains multiple nested workspaces and their authored lessons; other pages retain the 24,000-character cap. Topic classification uses curated topic descriptors rather than the full resource descriptions, and generic topic extraction is bounded to the first 6,000 characters to limit tag bleed from large banks. Tests, build output, dependency folders and the retired Bookkeys legacy file are excluded.

## Architecture boundary

Content discovery is generic. Rendering remains app-specific. Probability, Metallurgy, Logical Reasoning, Quant Trading, Bookkeys and other tools can retain their own content models and interfaces while sharing the same discovery, metadata, route validation and search pipeline.

The registry, search index, relationship graph and registration map are generated at build time. The checked-in configuration is the source of truth for content adapters and topic vocabulary; generated artifacts are never hand-maintained.

The Content Processing Engine is not a pedagogical-quality or mastery validator. Successful discovery, indexing, route checks or registration checks do not prove that a course covers its standard scope, teaches its canonical examples, or has a solvable core problem path. Curriculum authors and reviewers must apply the [Curriculum Design Standard](CURRICULUM_DESIGN_STANDARD.md) and the discipline's own validators and subject-matter review.

## Topic tagging and relationships

The engine applies deterministic regex-based topic rules from `content-engine.config.json` to each document's title and extracted text. Tags are included in registry metadata and search ranking. Related-resource links are generated from shared, relatively specific tags; high-frequency tags are excluded from relationship generation to reduce generic matches. Each content document receives up to five related links, with cross-discipline relationships explicitly marked. Published HTML pages remain searchable but are not relationship candidates, preventing landing pages from becoming noisy recommendation hubs. Adapter metadata/coverage/pathway and multi-lesson question-bank aggregators can also be excluded from relationships while remaining fully searchable. This is an explainable baseline, not an AI-generated recommendation system. Review topic rules as the curriculum grows.

The relationship graph is published as `/content-relationships.json`. It is data-only; discipline-specific renderers are not changed.

## Studies and navigation interoperability

`shared/studies/registrations.ts` is the single canonical list of app-owned Studies registrations. Both `scripts/generate-studies-catalog.mjs` and `scripts/validate-content-registrations.mjs` consume it. The validator checks that every registered discipline has an indexed category and published route, and that every global `SITE_NAV` destination resolves to an indexed page. It generates `/content-registration-map.json` with counts and source groups for future consumers.

This is deliberately a read-only bridge. It inspects only registration descriptors, content metadata and pathways. It never invokes `readProgress`, reads local storage, hydrates app stores, or mutates Supabase/user data. Course-specific capability models and renderers remain owned by each discipline.
