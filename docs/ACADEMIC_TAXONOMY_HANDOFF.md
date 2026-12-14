# Academic taxonomy registry — handoff

**Last updated:** 2026-12-14 13:40 UTC  
**Repository:** `guiltythreee/Limitless`  
**Main base:** `19ed8c2e6320552237a52ac1bd3c4323f8d87c91`  
**Registry PR:** [#368 — establish canonical academic taxonomy registry](https://github.com/guiltythreee/Limitless/pull/368), merged at `19ed8c2e6320552237a52ac1bd3c4323f8d87c91`.
**Follow-up branch:** `feat/registry-driven-study-directories-20261214`  
**Follow-up PR:** [#369 — generate academic directories from the registry](https://github.com/guiltythreee/Limitless/pull/369)  
**Follow-up implementation:** homepage and Mathematics directory generation in progress.  
**Production:** Cloudflare Worker; no post-#366 deployment verification is claimed.

## Goal

Establish one authoritative map of academic placement without duplicating the existing app-owned Studies content registrations. This is an internal architecture and CI integrity phase, not a new learner-facing feature.

## Architecture boundary

- `shared/studies/registrations.ts` remains the source of truth for discipline registrations, content, pathways and learning capabilities.
- `shared/studies/registry.ts` remains responsible for validating those registrations.
- `shared/studies/academic-taxonomy.json` (introduced in PR #368) models where disciplines, subjects and tools belong in the academic hierarchy.
- `shared/site-nav.mjs` remains the independent global navigation source.
- `content-engine.config.json` remains the search category configuration.
- PR #368 established and validated the academic hierarchy. The follow-up branch adds `scripts/render-academic-directories.mjs`, which generates the Studies & Disciplines cards, Interdisciplinary Paths cards and Mathematics branch/subject cards from the taxonomy. Existing wrappers, copy, CSS classes, routes, subject descriptions and visual hierarchy are retained.

## Taxonomy recorded

- Studies & Disciplines: Mathematics, Metallurgy, Humanities.
- Mathematics: nine branches; six existing active study routes; 24 planned subjects.
- Game Theory remains under Applied Mathematics and retains `game-theory/`.
- Interdisciplinary Paths: Quantitative Finance & Trading, retaining `quant-trading/` and the Quantitative Finance search category.
- Math Trainer remains a learning tool, not an academic discipline.
- Every app-owned Studies registration must be placed exactly once.

## Changes in PR #368

- Add `shared/studies/academic-taxonomy.json`.
- Add `scripts/test-academic-taxonomy.mjs`.
- Extend `.github/workflows/test-site-nav.yml` to run the taxonomy test on relevant changes.
- Update the project tracker with the #366 merge and #368 work.

The test checks taxonomy IDs, all route targets, registration coverage and route agreement, exact academic/interdisciplinary group placement, Mathematics branch and subject counts, no routes on planned subjects, homepage links, Mathematics subject links and the two relevant search categories.

## Preservation boundaries

No course content, lesson IDs, grading, progress formats, localStorage/IndexedDB data, Supabase records, user records or route destinations are changed. No curriculum registration files are modified.

## Validation and current state

- PR #368 merged on 2026-12-14 as `19ed8c2e6320552237a52ac1bd3c4323f8d87c91`; all 10 exact-head workflows passed.
- PR #369 head `da5f001f46348f5cdcad02a2f63e51c772090299`: Site navigation contract [#49299571782](https://github.com/guiltythreee/Limitless/actions/runs/49299571782) passed, including the renderer `--check`; Site-wide Search Validation [#49299571708](https://github.com/guiltythreee/Limitless/actions/runs/49299571708) passed; Bookkeys Regression Tests [#49299571743](https://github.com/guiltythreee/Limitless/actions/runs/49299571743) passed; Statistics build [#49299571996](https://github.com/guiltythreee/Limitless/actions/runs/49299571996) passed. Shared engine, Probability, Linear Algebra, Logical Reasoning, Metallurgy, Content Processing Engine and P6 contract workflows remain in progress.
- Cloudflare deployment workflow [#49299107031](https://github.com/guiltythreee/Limitless/actions/runs/49299107031) succeeded for the merged #368 commit. Direct live-route verification remains unconfirmed.
- Local execution was not available through the GitHub connector; the renderer is wired into the existing Node 22 Site navigation contract workflow.

## Known limitation / next phase

The registry is currently validated against manually rendered pages; the pages are not yet generated from it. After PR #368 passes and is merged, create a separate, reviewable change that:
1. Generates the Studies & Disciplines and Interdisciplinary Paths cards from this registry.
2. Generates the Mathematics branch/subject directory from this registry.
3. Preserves existing classes, visual hierarchy, copy, routes, keyboard/accessibility behaviour and responsive layout.
4. Makes generated output deterministic and CI-checkable.
5. Keeps app-owned registrations as the source for content and capabilities.
6. Adds a regression test proving generated output is current and no route/progress data was lost.

Do not begin curriculum content audits or shared learning-player refactors in this branch. Keep this PR limited to the academic taxonomy contract.
