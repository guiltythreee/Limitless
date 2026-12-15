# Academic taxonomy and Mathematics curriculum — handoff

**Last updated:** 2026-12-15 12:00 IST  
**Repository:** `guiltythreee/Limitless`  
**Main baseline observed:** `9602c6dad15f874e063e21541b07255b62015257`  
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

<badge color="success">Merged and production-verified</badge>

PR #454 merged as `405d365faf6b423980dee32bbb9110491b110e40`. It completes issue #415 by keeping `shared/studies/academic-taxonomy.json` as the single owner of academic/interdisciplinary placement, display descriptions, route hierarchy and academic search categories. The navigation manifest is a generated projection, not another editable registry.

- `shared/studies/academic-taxonomy.mjs` derives stable node IDs, parent/child links, route ancestry, breadcrumbs and academic search rules.
- `scripts/render-academic-navigation.mjs` generates `shared/studies/academic-navigation.json` and the Mathematics/Quant Trading breadcrumb consumers.
- `scripts/render-academic-directories.mjs` now reads directory, Mathematics branch and subject descriptions from the taxonomy rather than maintaining duplicates.
- `scripts/content-engine.mjs` combines taxonomy-derived academic categories with the four remaining non-academic categories in `content-engine.config.json`: `tools/`, `competition/`, `codeforces-red/` and `meta/`.
- `shared/site-nav.mjs` remains the owner of global navigation. Discipline registrations and source modules remain the owners of lessons, exercises, grading and progress.

The initial five exports became stale because the shared taxonomy file is an input to every generated application. They were rebuilt by the existing workflows and published in PRs #455–#459. Cloudflare run [#49474619133](https://github.com/guiltythreee/Limitless/actions/runs/49474619133) succeeded on `5b4a28e5`; subsequent [run #49475593915](https://github.com/guiltythreee/Limitless/actions/runs/49475593915) succeeded on main `2d6fa847`, confirming the academic taxonomy convergence was deployed. After the Metallurgy Study Path source/export PRs #469/#473 merged, Cloudflare [run #49478700914](https://github.com/guiltythreee/Limitless/actions/runs/49478700914) passed on retry for main `356b6d9`. It passed export freshness, Bookkeys build/staging, content registry/routes, Studies/navigation interoperability, search compatibility, Worker/static deployment, deployed Bookkeys assets, production iframe smoke and production search-index publication. The first attempt hit a transient Bookkeys CSS asset-verifier 404; the retry passed without a source or data change.

Issue #415 is closed Done and production-verified through Cloudflare run #49475593915 on main `2d6fa847`. The first-base PR #450 is closed unmerged as superseded by PR #454. Issue #417 (cross-section curriculum integrity audit) is Todo in Engineering Backlog Project #1 and is the next active architecture task. Issue #416 remains Blocked until #417 establishes the evidence-based curriculum/content contract.

The implementation preserves existing page routes, visible breadcrumb labels and search category names. It changes no lesson/question/pathway IDs, registrations, grading, progress contracts, localStorage/IndexedDB keys, Supabase rows or learner records. Direct browser visual inspection of the breadcrumb pages has not been separately claimed; generated-output, route, search-index and production smoke checks passed.
## Current mainline and automation state — 2026-12-15

- Current `main` is `9602c6dad15f874e063e21541b07255b62015257`. It includes the seven-unit Metallurgy Study Path source/export (#469/#473), verified PR auto-merge workflow (#470), publisher integration/manual-hold policy (#474), the Study Path handoff (#476), and Quant Trading → Mathematics contextual links from PR #475.
- The latest successful production release remains Cloudflare [run #49478700914](https://github.com/guiltythreee/Limitless/actions/runs/49478700914) on `356b6d9`. The Study Path route is part of that deployed export. PR #476 records the course ownership, seven-unit curriculum, read-only activity indicators and native MT201 theory gap in [the Metallurgy Study Path handoff](METALLURGY_STUDY_PATH_HANDOFF_2026-12-15.md).
- PR #475 merged, and its Site navigation contract check passed in run #49480017757. The subsequent Cloudflare run [#49480017616](https://github.com/guiltythreee/Limitless/actions/runs/49480017616) failed at the static-export freshness gate because the Probability export was stale. The new Quant Trading links are therefore merged in source but are not yet confirmed in production. Its PR body also records that the rendered page and click-through were not browser-verified.
- The post-#474 publisher runs #49479114984 (Probability), #49479115035 (Statistics), #49479115157 (Logical Reasoning), #49479115499 (Linear Algebra) and #49479114970 (Metallurgy) failed at their publish steps with the explicit `Configure LIMITLESS_AUTOMERGE_TOKEN` error. The scoped-token setup is documented in `docs/PR_AUTOMATION.md`. The failed deploys #49479115248 and #49480017616 both stopped at export freshness; the latter specifically reported stale Probability output.
- The automation failures do not roll back the successful `356b6d9` production release. The Worker remains at that verified deployment until the owner adds the secret, all five publishers succeed and a new Cloudflare deployment passes. Do not treat PR #475's Quant links as production-published yet.
- Issue #417 is the next active architecture task (Todo); issue #416 remains Blocked pending the audit findings. The integrity audit must use static source and synthetic fixtures only, never real learner records.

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
