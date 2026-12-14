# Academic taxonomy and Mathematics curriculum — handoff

**Last updated:** 2026-12-15 01:03 IST  
**Repository:** `guiltythreee/Limitless`  
**Main baseline observed for PR #454:** `07a6ab46cd2d0e70703055ec709c0271557ba934`  
**Production target:** [Cloudflare Worker](https://limitless.beyondthelimits.workers.dev)

## Canonical implementation and merged milestones

- [PR #368](https://github.com/guiltythreee/Limitless/pull/368) established `shared/studies/academic-taxonomy.json`, the academic placement map and its integrity checks.
- [PR #369](https://github.com/guiltythreee/Limitless/pull/369) added deterministic generation of Studies & Disciplines, Interdisciplinary Paths and Mathematics directory markup from the taxonomy.
- [PR #372](https://github.com/guiltythreee/Limitless/pull/372), merged as `ce6913262e3b18a954d7572ba14dcf7e5842d092`, separated route availability from curriculum readiness. The existing route remains clickable; `curriculumReadiness` is a separate `published`, `partial`, `empty` or `planned` field.

## Architecture boundary

- `shared/studies/registrations.ts` remains the source of truth for discipline registrations, content, pathways and learning capabilities.
- `shared/studies/registry.ts` validates those registrations.
- `shared/studies/academic-taxonomy.json` is the canonical academic/interdisciplinary hierarchy and learner-facing readiness source. It now also owns display descriptions and the search-category label for each academic route.
- `shared/studies/registrations.ts` and discipline-owned source registries remain authoritative for actual lessons, exercises, grading, capabilities and progress.
- `scripts/render-academic-directories.mjs` generates the homepage and Mathematics directory using existing markup wrappers and classes; their descriptions are read from the taxonomy.
- **PR [#454](https://github.com/guiltythreee/Limitless/pull/454), linked to issue #415,** adds `shared/studies/academic-taxonomy.mjs` and deterministic `shared/studies/academic-navigation.json` output. It derives IDs, parent/child relationships, route ancestry, breadcrumb data and search-category rules from the taxonomy.
- `scripts/render-academic-navigation.mjs` generates taxonomy-backed Mathematics and Quant Trading breadcrumb blocks. The route hierarchy is stored for all taxonomy routes; the two existing breadcrumb consumers are the first integrated page consumers.
- `scripts/content-engine.mjs` combines taxonomy-derived academic search categories with the non-academic rules left in `content-engine.config.json` (`tools/`, `competition/`, `codeforces-red/`, `meta/`).
- `shared/site-nav.mjs` remains the owner of global site-wide navigation. It is intentionally not merged into the academic taxonomy.

Do not create another catalogue, subject directory, registration system or shared progress store.

## Academic registry consumer convergence — PR #454

The implementation is under review and must not be treated as merged or production-deployed until its exact-head CI and Cloudflare checks pass. It does not change the academic route URLs, global nav labels, discipline registrations, course content or learner progress. The generated navigation file is a deterministic projection, not another editable registry.

## Current readiness snapshot

The six route-backed Mathematics subjects currently resolve as follows:

| Readiness | Subjects | Evidence |
|---|---|---|
| Published | Probability, Logical Reasoning | Existing discipline-owned lesson arrays and pathways; Logical Reasoning has 30 lessons across ten ranks. |
| Partial | Calculus, Linear Algebra | Calculus now has 13 published lessons, including Differential equations, merged in [PR #401](https://github.com/guiltythreee/Limitless/pull/401). Linear Algebra has six lessons across sequences 09 and 08. |
| Empty | Statistics, Game Theory | Statistics' Mean module has an empty lesson array; Game Theory's stage and topic arrays are empty. |

The taxonomy also contains 24 planned Mathematics subjects. Their planned status is intentional and must not be interpreted as data loss.

## Current follow-up

The readiness signalling problem is already fixed by PR #372. The remaining work is curriculum recovery/coverage, not more taxonomy engineering:

1. Recover the intended Game Theory stages/topics and resources from earlier user-approved work before authoring anything new.
2. Build a substantive Statistics foundation in the existing `statistics-source/app/content/modules/` registration system.
3. Continue Linear Algebra from sequence 07 while preserving all six published lessons.
4. ODE placement is resolved and Differential equations is published through the existing Calculus lesson registry. PR #401 passed exact-head checks and Cloudflare deployment #49331499676; retain the current lesson and progress contracts.

The read-only evidence and preservation constraints are recorded in [the Mathematics curriculum gap audit](MATHEMATICS_CURRICULUM_GAP_AUDIT_2026-12-14.md). No course content is authored or changed by that audit.

## Preservation

Do not change routes, registration IDs, lesson/question/pathway IDs, grading, existing progress fields, localStorage/IndexedDB keys, Supabase records or learner data as part of readiness/audit work. Future curriculum additions belong in their current discipline source projects and must use their established validation/build/export workflows.

## Validation reference

The canonical taxonomy and generated directory workflows were validated in PRs #368 and #369. PR #372 added the readiness assertions and preserved active route links. This handoff is documentation only; direct UI validation is not applicable to the audit itself. Calculus PR #401 merged as `07744019ab52a31eae2ec9097ea8d17450859ad7`; exact-head checks `site-nav`, `validate`, `content-engine` (including the learner-facing curriculum-boundary test), and `Agent PR evidence` all passed on `b8e636ecba2b6c89ca6512c0752992ef2f4711ef`. Cloudflare deployment [#49331499676](https://github.com/guiltythreee/Limitless/actions/runs/49331499676) completed successfully; content registry and published routes, Studies/navigation interoperability, Worker/static asset deployment, Bookkeys production iframe smoke, and 292-document production search index verification passed.


## Historical recovery findings

The follow-up source-history check found no hidden course material to restore:

- Game Theory's only `curriculum-data.mjs` commit is `564c2fe6ea39f1cfb3e6bcccbc26ee6801364f55` (2026-12-12), whose commit message says the stage/topic data was intentionally left empty pending user-provided material. Do not invent or claim to recover an old syllabus; wait for user-provided material or explicit authoring direction.
- Statistics' Mean module history contains only the initial scaffold from PR #332; the registered module's `lessons` array remains empty. Keep future Statistics content inside `statistics-source/app/content/modules/`.
- The old `audit-math-skill-progression` branch concerns the retired `tools/math-refactored/` Math Trainer implementation (17 commits ahead, 1,625 behind main). Closed PR #13 says it was not merged because the current Math Trainer has moved on. Preserve the branch but do not treat it as Mathematics course curriculum or merge it wholesale.
- Quant Trading's merged PR #352 includes its own Stochastic Processes module. Keep that within the Quant Trading owner unless a separate Mathematics course is explicitly scoped.

**Current recommendation:** do not start Game Theory content without source material/authorization. Statistics is the clearest empty-course candidate, but curriculum authoring remains a separate decision from this audit. Linear Algebra's six existing lessons and Calculus' 12 pre-existing lessons remain intact. PR #401 added the 13th Calculus lesson without changing the existing lessons or learner progress model.
