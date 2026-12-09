# Limitless Content Processing Engine

The content engine discovers published HTML pages and registered academic-content sources, then generates two derived artifacts:

- `content-registry.json`: compact metadata catalogue (stable ID, title, route, category, source and resource kind).
- `search-index.json`: the same resource catalogue with searchable text for the site-wide search UI.

Both files are generated during deployment. Do not edit either file by hand.

## Commands

Run these from the repository root with Node.js 22:

```sh
node scripts/content-engine.mjs scan      # discover and process all configured sources
node scripts/content-engine.mjs build     # same as scan
node scripts/content-engine.mjs validate  # validate IDs, metadata, categories and published routes
node scripts/content-engine.mjs report    # print totals by category
node scripts/test-content-engine.mjs     # run the processing contract test
```

The existing `node scripts/build-search-index.mjs` command remains supported for the Cloudflare deployment workflow and delegates to the engine.

## Adding content

1. Add content to an existing registered source directory. New supported files are discovered automatically; no index or navigation edits are needed.
2. For a new format or a new content root, add one adapter entry to `content-engine.config.json` with its ID, root, category, published route and supported extensions.
3. Keep the content's actual renderer and app-specific schema in its owning discipline. The engine only discovers, normalises and indexes content; it does not rewrite academic material or change the presentation layer.
4. Run the commands above, then commit the source content and any required adapter change.

Supported source formats are HTML pages, Markdown, plain text, JSON, and text-bearing TypeScript/TSX/JavaScript modules. JSON is flattened into searchable text; source modules contribute their string literals. Tests, build output, dependency folders and the retired Bookkeys legacy file are excluded.

## Architecture boundary

Content discovery is generic. Rendering remains app-specific. Probability, Metallurgy, Logical Reasoning, Quant Trading, Bookkeys and other tools can retain their own content models and interfaces while sharing the same discovery, metadata, route validation and search pipeline.

The registry is intentionally generated at build time. The checked-in configuration is the source of truth for content adapters; generated artifacts are never hand-maintained.
