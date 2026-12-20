# Academic taxonomy and Mathematics curriculum — handoff

**Last updated:** 2026-12-19 (IST; Games & Strategy taxonomy extension in draft PR #894).
**Repository:** `guiltythreee/Limitless`  
**Main baseline observed:** `59d14e9636589b3607b3c12935b0f5f5f382b718`  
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

Issue #415 is closed Done and production-verified through Cloudflare run #49475593915 on main `2d6fa847`. The first-base PR #450 is closed unmerged as superseded by PR #454. Issue #417 (cross-section curriculum integrity audit) is now closed Completed by PR #490. The resulting report establishes the source-only integrity baseline and identifies the missing stable cross-discipline reference contract; issue #416 is now unblocked and is the next active architecture task. Issue #422 remains behind that contract.

The implementation preserves existing page routes, visible breadcrumb labels and search category names. It changes no lesson/question/pathway IDs, registrations, grading, progress contracts, localStorage/IndexedDB keys, Supabase rows or learner records. Direct browser visual inspection of the breadcrumb pages has not been separately claimed; generated-output, route, search-index and production smoke checks passed.
## Current PR #422 implementation — 2026-12-15

- Dependencies #415, #417 and #416 are closed. The governed Quant/Mathematics migration is underway in draft [PR #422](https://github.com/guiltythreee/Limitless/pull/422), branch `feat/quant-canonical-math-references-20261215`.
- The implementation reuses `StudyContentReference`, `resolveStudyContentReference`, the shared registration list and the taxonomy readiness index. It does not create a parallel registry.
- Quant Trading exposes stable owner/content IDs for its 48 existing topics; the generated projection contains 83 references across 39 topics. Purposes distinguish canonical lessons, contextual prerequisites and recommendations.
- Probability, Linear Algebra and Calculus have stable lesson routes where content is published. Calculus's 13 real lesson IDs are declared once in `calculus/lessons.mjs` and consumed by both the page and its Studies registration.
- Statistics remains empty; Game Theory is partial. The current `game-theory/curriculum-data.mjs` contains two stages and five topics, each with authored lessons and checkpoints. Its `/game-theory/` route is usable and may be linked, but the partial readiness label must remain until broader coverage is reviewed. Do not downgrade it to empty based on the superseded 2026-12-14 audit snapshot.
- Quant's seven course modules, 9 notes, 48 curated resource entries, 29 labs and 13 solutions are retained. No progress/bookmark/account/local or Supabase state is read or changed.
- Full source inventory and ownership decisions: [Quant–Mathematics migration matrix](QUANT_MATHEMATICS_MIGRATION_MATRIX_2026-12-15.md). Lesson-level equivalence and transfer/retirement are outstanding until each academic destination is substantive, published and reviewed.
- The PR remains draft pending exact-head CI, generated-catalogue parity, affected app regressions and learner-facing route verification. Re-read the latest PR head and checks before relying on any status.


## Current mainline and automation state — 2026-12-15

- Current `main` is `3fc9efc1e330499e8d60d8345cf2498fb2f51ba5`. It includes the seven-unit Metallurgy Study Path (#469/#473), the verified PR auto-merge workflow and publisher integration (#470/#474), Quant Trading → Mathematics links (#475), the cross-section integrity audit (#490) and the refreshed five-module exports (#493–#497).
- Latest successful production release is Cloudflare [run #49489613400](https://github.com/guiltythreee/Limitless/actions/runs/49489613400) on `3fc9efc`. The five-export freshness gate, Worker/static assets, Bookkeys production iframe smoke and 296-document production search-index check all passed. The Study Path route remains part of the deployed Metallurgy export; its curriculum, course ownership and progress boundaries are in [the Metallurgy Study Path handoff](METALLURGY_STUDY_PATH_HANDOFF_2026-12-15.md).
- PR #475's Quant Trading → Mathematics contextual links are included in the deployed mainline `3fc9efc`; Studies/navigation interoperability and production search checks passed in Cloudflare run #49489613400. Direct browser rendering and user-facing click-through remain unverified.
- The five publishers were rerun successfully after `LIMITLESS_AUTOMERGE_TOKEN` was configured. Generated-export PRs #493 (Statistics), #494 (Logical Reasoning), #495 (Probability), #496 (Linear Algebra) and #497 (Metallurgy) all merged with `.source-commit` set to the same source SHA `5f9142b30bade06c986fafdf9d6cf846f21515a9`. Cloudflare run #49489613400 passed the freshness gate and full production checks.
- The earlier publisher failures did not roll back the prior `356b6d9` release. They are now resolved: the scoped token is configured, all five publishers completed, PRs #493–#497 merged with matching source markers, and Cloudflare run #49489613400 deployed the refreshed output successfully. PR #475's Quant Trading → Mathematics links are now included in production; direct visual click-through remains unverified.
- PR #490 implements the source-only audit foundation: 10 sections, 294 registry/search documents, 48 Quant Trading topics, 168 curated resource links, zero hard structural errors, 37 advisories and zero exact duplicate candidates. External link checks classified 145 as reachable and 23 as blocked/inconclusive; blocked is not treated as a dead link. The report never reads learner progress.
- Historical baseline from PR #490 (before the #422 migration): the report marked stable cross-discipline lesson references as `not-established`; the old links resolved only to Studies catalogue sections. Issue #416 has since established the stable content-reference contract, and PR #422 now projects canonical lesson IDs and readiness-aware routes for 39 of the 48 Quant topics. Treat the earlier zero-reference figure as a dated audit result, not the current state.

## Current readiness snapshot

The six route-backed Mathematics subjects currently resolve as follows:

| Readiness | Subjects | Evidence |
|---|---|---|
| Published | Probability, Logical Reasoning | Existing discipline-owned lesson arrays and pathways; Logical Reasoning has 30 lessons across ten ranks. |
| Partial | Calculus, Linear Algebra | Calculus now has 13 published lessons, including Differential equations, merged in [PR #401](https://github.com/guiltythreee/Limitless/pull/401). Linear Algebra has six lessons across sequences 09 and 08. |
| Empty | Statistics | Statistics' Mean module has an empty lesson array. |

The taxonomy also contains 24 planned Mathematics subjects. Their planned status is intentional and must not be interpreted as data loss.

## Current follow-up

The readiness signalling problem is already fixed by PR #372. The remaining work is curriculum recovery/coverage, not more taxonomy engineering:

1. Preserve the five authored Game Theory topics across Static games and Dynamic games. Review their existing lessons/checkpoints against the intended full scope before adding further material; the current state is partial, not empty.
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

- Historical note (2026-12-14): an earlier read-only audit found the Game Theory arrays empty. That snapshot has been superseded by the current main source, which now contains two stages and five authored topics with lessons/checkpoints. The current source is the authority; do not repeat the older empty-state recommendation.
- Statistics' Mean module history contains only the initial scaffold from PR #332; the registered module's `lessons` array remains empty. Keep future Statistics content inside `statistics-source/app/content/modules/`.
- The old `audit-math-skill-progression` branch concerns the retired `tools/math-refactored/` Math Trainer implementation (17 commits ahead, 1,625 behind main). Closed PR #13 says it was not merged because the current Math Trainer has moved on. Preserve the branch but do not treat it as Mathematics course curriculum or merge it wholesale.
- Quant Trading's merged PR #352 includes its own Stochastic Processes module. Keep that within the Quant Trading owner unless a separate Mathematics course is explicitly scoped.

**Current recommendation:** retain Game Theory as a partial, usable course and keep its existing stable IDs/routes. Statistics is the only empty route-backed Mathematics course. Linear Algebra's six existing lessons and Calculus' 13 lessons remain intact. No learner progress model is changed by the Quant cross-reference tranche.

## Games & Strategy learning-domain extension — PR #894 (19 December 2026)

- The canonical `shared/studies/academic-taxonomy.json` now has a separate `games-strategy` directory alongside Studies & Disciplines and Interdisciplinary Paths.
- Game Theory moved from Mathematics → Applied Mathematics to Games & Strategy. Its existing `game-theory` ID, `/game-theory/` route, `GAME_THEORY_STUDIES_REGISTRATION` content owner, lesson IDs and partial readiness are unchanged.
- Chess is represented as a `learning-domain` with reserved route `chess/`, `status: planned` and `curriculumReadiness: partial`. It points to the existing `chess-source/` workspace but is intentionally omitted from homepage links until static-export publisher/freshness integration is complete.
- `scripts/render-academic-directories.mjs` generates the Games & Strategy homepage card from the same taxonomy; planned entries are not rendered as links. `scripts/render-academic-navigation.mjs` derives Game Theory breadcrumbs and the Chess route hierarchy. `shared/studies/academic-navigation.json` is generated output, not another source registry.
- No second registration, catalogue, course engine, progress store or route publisher is introduced. The existing Game Theory registration continues to own its content; Chess learner persistence and engine integration are future work.
- Validation is running on the exact PR head. Do not mark Chess as production-published, do not enable the homepage Chess link, and do not deploy `/chess/` until publisher, route freshness and canonical discovery gates are separately complete.
