# Academic taxonomy registry — handoff

**Last updated:** 2026-12-14 13:50 UTC  
**Repository:** `guiltythreee/Limitless`  
**Main base:** `ee8158740ba0126b6409acb61ec69b1a0972f8ed`  
**Registry PR:** [#368 — establish canonical academic taxonomy registry](https://github.com/guiltythreee/Limitless/pull/368), merged at `19ed8c2e6320552237a52ac1bd3c4323f8d87c91`.
**Follow-up branch:** `feat/registry-driven-study-directories-20261214`  
**Follow-up PR:** [#369 — generate academic directories from the registry](https://github.com/guiltythreee/Limitless/pull/369)  
**Follow-up implementation:** PR #369 merged at `ee8158740ba0126b6409acb61ec69b1a0972f8ed`; homepage and Mathematics directories are generated from the taxonomy.  
**Production:** Cloudflare Worker; PR #369 post-merge deployment was queued at last check, pending confirmation.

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

- PR #368 merged as `19ed8c2e6320552237a52ac1bd3c4323f8d87c91`; all 10 exact-head workflows passed.
- PR #369 merged as `ee8158740ba0126b6409acb61ec69b1a0972f8ed`; all 16 exact-head checks passed, including the Cloudflare Workers build and deterministic generated-directory check.
- Post-merge workflows for #369 were still in progress at the time of the audit; verify the production deploy before claiming the live site is updated.
- Read-only curriculum findings are recorded in `docs/MATHEMATICS_CURRICULUM_GAP_AUDIT_2026-12-14.md`.

## Next phase: curriculum readiness and content gaps

The directory renderer is complete, but taxonomy route status must not be mistaken for published curriculum readiness. The audit found:
- Game Theory has empty stage/topic arrays and renders an explicit no-lessons state.
- Statistics has one registered Mean module with an empty lessons array.
- Linear Algebra currently has six lessons in sequences 09 and 08; sequences 07–00 are empty.
- Calculus has 12 published lessons; ODEs exists only in internal authoring metadata.

See `docs/MATHEMATICS_CURRICULUM_GAP_AUDIT_2026-12-14.md`. First separate route availability from curriculum readiness without changing existing routes or IDs. Then recover Game Theory curriculum and build the Statistics foundation in their existing content systems. Preserve every progress store and existing lesson ID.
