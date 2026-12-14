# Academic taxonomy and Mathematics curriculum — handoff

**Last updated:** 2026-12-14 15:31 UTC  
**Repository:** `guiltythreee/Limitless`  
**Main baseline:** `87e45caf08dec7d9f370c3dfe724d4f65308c8ff`  
**Production target:** [Cloudflare Worker](https://limitless.beyondthelimits.workers.dev)

## Canonical implementation and merged milestones

- [PR #368](https://github.com/guiltythreee/Limitless/pull/368) established `shared/studies/academic-taxonomy.json`, the academic placement map and its integrity checks.
- [PR #369](https://github.com/guiltythreee/Limitless/pull/369) added deterministic generation of Studies & Disciplines, Interdisciplinary Paths and Mathematics directory markup from the taxonomy.
- [PR #372](https://github.com/guiltythreee/Limitless/pull/372), merged as `ce6913262e3b18a954d7572ba14dcf7e5842d092`, separated route availability from curriculum readiness. The existing route remains clickable; `curriculumReadiness` is a separate `published`, `partial`, `empty` or `planned` field.

## Architecture boundary

- `shared/studies/registrations.ts` remains the source of truth for discipline registrations, content, pathways and learning capabilities.
- `shared/studies/registry.ts` validates those registrations.
- `shared/studies/academic-taxonomy.json` models academic placement and learner-facing readiness; it does not copy curriculum content.
- `scripts/render-academic-directories.mjs` generates the homepage and Mathematics directory using the existing markup wrappers and classes.
- `shared/site-nav.mjs` remains the independent global navigation source; `content-engine.config.json` remains the search-category configuration.

Do not create another catalogue, subject directory, registration system or shared progress store.

## Current readiness snapshot

The six route-backed Mathematics subjects currently resolve as follows:

| Readiness | Subjects | Evidence |
|---|---|---|
| Published | Probability, Logical Reasoning | Existing discipline-owned lesson arrays and pathways; Logical Reasoning has 30 lessons across ten ranks. |
| Partial | Calculus, Linear Algebra | Calculus has 12 published lessons; Linear Algebra has six lessons across sequences 09 and 08. |
| Empty | Statistics, Game Theory | Statistics' Mean module has an empty lesson array; Game Theory's stage and topic arrays are empty. |

The taxonomy also contains 24 planned Mathematics subjects. Their planned status is intentional and must not be interpreted as data loss.

## Current follow-up

The readiness signalling problem is already fixed by PR #372. The remaining work is curriculum recovery/coverage, not more taxonomy engineering:

1. Recover the intended Game Theory stages/topics and resources from earlier user-approved work before authoring anything new.
2. Build a substantive Statistics foundation in the existing `statistics-source/app/content/modules/` registration system.
3. Continue Linear Algebra from sequence 07 while preserving all six published lessons.
4. Decide whether ODEs belongs in Calculus and publish it only with complete learning material.

The read-only evidence and preservation constraints are recorded in [the Mathematics curriculum gap audit](MATHEMATICS_CURRICULUM_GAP_AUDIT_2026-12-14.md). No course content is authored or changed by that audit.

## Preservation

Do not change routes, registration IDs, lesson/question/pathway IDs, grading, existing progress fields, localStorage/IndexedDB keys, Supabase records or learner data as part of readiness/audit work. Future curriculum additions belong in their current discipline source projects and must use their established validation/build/export workflows.

## Validation reference

The canonical taxonomy and generated directory workflows were validated in PRs #368 and #369. PR #372 added the readiness assertions and preserved active route links. This handoff is documentation only; direct UI validation is not applicable to the audit itself. Verify the latest Cloudflare deployment before claiming a new learner-facing change is live.
