# Interdisciplinary Exploration — implementation handoff

**Repository:** `guiltythreee/Limitless`  
**Branch:** `feat/interdisciplinary-exploration-current-main-20261222`  
**Base:** current `main` (verified before branch creation).  
**Status:** implementation prepared; exact-head CI and learner-facing review pending.

## Product decision

Interdisciplinary Exploration is a first-class Limitless learning area, not an academic field and not a subcategory of Humanities. It is intended to let a learner begin with a question, concept, place, event, process or entity and follow supported connections across disciplines.

## Current implementation

- The homepage's existing Interdisciplinary Paths section is renamed **Interdisciplinary Exploration**, retaining its stable internal ID and anchor. Its first card opens the dedicated question-led hub at `/explore/`.
- Quantitative Finance & Trading remains the active substantive interdisciplinary pathway. Its route, registration and content are unchanged.
- Mathematics, Computer Science and Metallurgy remain in the academic directory and receive explicit Limitless disciplinary-family and ISCED-F 2013 metadata.
- Humanities is moved to the interdisciplinary domain layer. It is not assigned a single academic field. Its existing route and registration remain intact, but its homepage card is hidden. The existing graph model is reused by `/explore/`, which now publishes one sourced forest question with four connected ideas, three source records and evidence-backed relationships. Other graph records remain draft.
- The navigation projection carries classification and visibility metadata. Generated files remain generated from the canonical taxonomy.
- Mathematics' nine branches and planned subjects remain visible; planned subjects are non-clickable **Coming Soon** cards, preserving the intent of PR #1112.

## Reuse decision

**Decision: Borrow.** Extend the existing `shared/studies/academic-taxonomy.json`, `shared/studies/academic-taxonomy.mjs`, `scripts/render-academic-directories.mjs` and `humanities/graph/` architecture. The taxonomy already owns placement, routes, search categories and navigation projections; the Humanities graph already models concepts, entities, places, questions, disciplines, evidence and typed relationships. A second catalogue or graph would duplicate ownership and risk route/search/progress drift. Build only the missing classification metadata, visibility behavior, policy and tests.

## Boundaries

- No routes, registration IDs, lesson IDs, question IDs, learner progress, local storage, IndexedDB, Supabase records or account data are migrated or reset.
- Only the forest question and four evidence-backed concepts are published. Other draft graph records are not promoted.
- No new external dependency, paid service or datastore is introduced.
- The internal classification policy is not rendered to learners.

## Validation required before merge

- `node scripts/render-academic-navigation.mjs --check`
- `node scripts/test-academic-taxonomy.mjs`
- `node scripts/render-academic-directories.mjs --check`
- `node humanities/graph/knowledge-graph.test.mjs`
- Site navigation, Content Processing Engine and Agent PR evidence workflows on the exact PR head.
- Direct review of the homepage, Mathematics page, `/explore/` and Humanities route. Only the published forest exploration should be discoverable; draft graph records and source records must not appear as browseable ideas.

## Coordination

This branch is based on the latest main rather than the earlier draft PR branch. The Mathematics Coming Soon changes from PR #1112 have been integrated into the same renderer/test changes to avoid competing updates.
