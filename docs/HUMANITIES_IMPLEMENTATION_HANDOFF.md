# Humanities engineering handoff

**Repository:** guiltythreee/Limitless  
**Feature branch:** feature/humanities-knowledge-graph-foundation-20261213  
**Base:** main  
**Integration base:** d3956e8307d345e66523cc1bc399d4f8f8fa8ffc
**Integration commit:** 5cf505d8d68b9eeebd978cac88a510ee34454377  
**Main merge commit:** 40b6f63ed89768ebe8d0b72f5ca7817951227655  
**Production target:** Cloudflare Worker  
**Pull request:** https://github.com/guiltythreee/Limitless/pull/327  
**Release state:** merged into `main` via PR #327 on 2026-12-12. Production deployment is tracked separately in the Cloudflare workflow.

## Product boundary — important\n\nThe architecture and curriculum plan are internal tools for designing, researching, sequencing and validating content. They are not a learner-facing syllabus or a description of every planned teaching method. Do not expose curriculum maps, class-wise coverage tables, source-to-lesson mappings, the full teaching sequence, internal roadmap, draft graph records, candidate relationships, editorial states or engineering metadata to learners. Learner-facing pages should contain authored explanations and only the contextual connections and next steps that help at that moment.\n\nThe initial graph fixture is an internal schema/UI test fixture. It must remain invisible in the public experience until records and relationships have been sourced, reviewed and published. Do not display draft labels or placeholder concepts as curriculum.\n\n## Repository findings
- shared/studies/registrations.ts is the canonical Studies registration list.
- studies-catalog.js is generated and must not be edited as source of truth.
- content-engine.config.json registers source adapters and HTML categories.
- scripts/sync-site-nav.mjs explicitly registers static index.html pages.
- The content engine generates site-wide search and related-resource indexes.
- Humanities should reuse these systems, not create a parallel search platform.
- Game Theory already exists on main and must remain unchanged.

## Latest validation

- Humanities graph and published-concept search-adapter contract tests passed in Content Processing Engine CI.
- Global search contains the Humanities landing page and overview; draft graph nodes are intentionally excluded. The adapter will index concepts only after evidence review and publication.
- Content discovery, registry/route validation, generated Studies catalogue, Studies registration interoperability and site-wide search compatibility passed.
- Site navigation and generated feature-parity matrix passed after the generated matrix was refreshed for the new Humanities course.
- Existing Probability and Metallurgy builds and shared-contract type checks passed on the feature head.
- One initial site-navigation run exposed two integration issues: the new page's marker formatting and the generated parity matrix being stale. Both were corrected; the subsequent navigation/parity run passed.
- Main-branch regression builds (Probability, Logical Reasoning, Metallurgy and Bookkeys) are being validated; generated exports are committed by their existing workflows.
- Cloudflare production deployment must complete successfully before treating the live site as updated.

## Foundation scope
- Humanities registration, homepage card and generated catalogue entry.
- Static Humanities route and navigation generator registration.
- Content-engine source adapter and category rule, including a tested adapter that indexes only published graph concepts and deep-links them into the explorer.
- Published graph nodes feed global search through a dedicated graph adapter; draft/reviewed nodes are excluded, and search results deep-link to the selected concept.
- Typed graph node/relationship vocabulary, traversal and validation tests.
- Architecture and graph-authoring documentation.
- Draft prototype records only; no supplied curriculum has been published.

## Current learner-facing behaviour\n\nThe public Humanities landing page must not expose the draft graph scaffold or the team's teaching plan. Until published material exists, show a simple, neutral empty state. When content is approved and published, expose only relevant starting points, explanations and connections. Never surface draft/reviewed records in global search or the public explorer.\n\n## Safety and data boundaries
- Prototype nodes/edges are draft, not verified curriculum.
- No learner progress, Supabase schema, rewards, existing course storage or account data is modified.
- Published factual relationships require evidence and editorial review.
- Never index private user content or imported user documents.
- Never hand-edit generated indexes/catalogues.

## Validation commands (Node 22)
    node humanities/graph/knowledge-graph.test.mjs
    node humanities/graph/search-adapter.test.mjs
    node --experimental-strip-types --experimental-loader ./shared/learning-player/ts-extension-loader.mjs scripts/generate-studies-catalog.mjs
    node --experimental-strip-types --experimental-loader ./shared/learning-player/ts-extension-loader.mjs scripts/validate-content-registrations.mjs
    node scripts/content-engine.mjs scan
    node scripts/content-engine.mjs validate
    node scripts/test-content-engine.mjs
    node scripts/test-search-index.mjs
    node scripts/sync-site-nav.mjs --check

Also run existing navigation, homepage and module regression workflows. Validate Cloudflare production only after approved merge/deployment.

## Next work
1. Run GitHub Actions and fix actual failures.
2. Review generated catalogue and Humanities registration map.
3. Replace the draft fixture with supplied, sourced curriculum.
4. Add short lessons and quizzes with source references.
5. Add NCERT class/subject/edition mappings without copying textbook structure.
6. Expand graph exploration as relationship quality and volume justify it.
7. Update this handoff after meaningful milestones.

## Release boundary
This is a foundation and section scaffold. Prototype graph records remain draft and must not be represented as verified curriculum. The feature branch preserves the complete implementation history. Cloudflare production deployment is triggered by the normal main-branch workflow after merge.
