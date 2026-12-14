# Mathematics curriculum gap audit

**Audit date:** 2026-12-14  
**Main baseline:** `87e45caf08dec7d9f370c3dfe724d4f65308c8ff`  
**Source snapshot:** `e07016f2df9af35c676f3eeb32b1dd56756003a4`; the only subsequent main change before this audit was the generated Metallurgy export publication in PR #396.  
**Scope:** Read-only audit of the six route-backed Mathematics subjects and their published course data. No curriculum content, route, registration, lesson ID, question ID, learner record or progress store was changed.

## Executive finding

The Mathematics directory now distinguishes route availability from curriculum readiness. PR #372 already implemented that correction by adding `curriculumReadiness` metadata to the canonical academic taxonomy and rendering published, partial, empty and planned states while keeping existing routes clickable. This audit does **not** propose repeating that work.

The remaining gap is substantive curriculum coverage. Two route-backed subjects have published curricula, two are partial, and two currently have empty published learning data. The six routes are not six equally complete courses.

## Current route-backed subjects

| Subject | Verified source evidence | Current readiness | Finding |
|---|---|---|---|
| Calculus | `calculus/lessons.mjs` contains four core lesson objects and adds eight reviewed extensions: integrals, techniques, integral applications, sequences, Taylor series, partial derivatives, multiple integrals and vector calculus. | Partial | 12 published lessons. `calculus/curriculum-data.mjs` has 13 authoring topics, including ODEs, but ODEs has no corresponding published lesson. Internal outline metadata is not published content. |
| Linear Algebra | `linear-algebra-source/app/content/index.ts` registers three lessons in rank 09 and three in rank 08. `rank07.ts` is an empty array; ranks 06–00 are likewise sealed/empty. | Partial | Six published lessons across sequences 09 and 08; sequences 07–00 remain unwritten. |
| Probability | `probability-source/app/studies/registration.ts` projects the app-owned lesson set and pathways into Studies; the taxonomy marks the subject published. | Published | Established multi-sequence curriculum. A complete lesson/question inventory was outside this targeted gap audit. |
| Statistics | `statistics-source/app/content/modules/index.ts` registers `meanModule`; `statistics-source/app/content/modules/topics/mean.ts` has `lessons: []`. | Empty | A module title and route exist, but the registered Mean module has no published lessons. |
| Logical Reasoning | `logical-reasoning-source/app/content/index.ts` orders ten ranks, each containing three lesson IDs; its Studies registration projects the actual lesson array and pathways. | Published | 30 registered lessons across sequences 09–00. |
| Game Theory | `game-theory/curriculum-data.mjs` exports `GAME_THEORY_STAGES = []` and `GAME_THEORY_TOPICS = []`; `game-theory/registration.ts` consequently has no published topic entries. | Empty | The course shell and route remain, but the learner-facing page displays its no-lessons state. |

The taxonomy contains six route-backed Mathematics subjects and 24 planned subject entries. The current readiness metadata records two published, two partial and two empty route-backed curricula. Planned subjects remain placeholders; they are not missing routes or evidence of data loss.

## What is already fixed

PR #372 — [Distinguish curriculum readiness from route availability](https://github.com/guiltythreee/Limitless/pull/372), merged as `ce6913262e3b18a954d7572ba14dcf7e5842d092), completed the first architectural recommendation from the original #371 audit:

- `status` continues to describe whether a route exists.
- `curriculumReadiness` separately records `published`, `partial`, `empty` or `planned`.
- Existing subject links remain active; the readiness label informs the learner without removing the route.
- The canonical owner remains `shared/studies/academic-taxonomy.json`; registrations and lesson content remain in their owning discipline projects.

Do not add a second readiness field, catalogue, subject directory or course registry.

## Recommended follow-up order

1. **Game Theory recovery.** Before authoring, inspect prior branches and user-approved planning to recover the intended stage/topic structure and useful resources. Keep the existing `game-theory/curriculum-data.mjs` as the sole curriculum source, retain the current route and registration IDs, and make the existing page usable through real lessons/examples/exercises rather than a larger topic list.
2. **Statistics foundation.** Use the existing Statistics module-registration boundary in `statistics-source/app/content/modules/`. The Mean module must contain substantive lessons, worked examples and practice before the subject is reclassified as partial or published. Do not add a parallel course engine.
3. **Linear Algebra continuation.** Preserve all six current lessons in sequences 09 and 08. Build sequence 07 onward only in the owning source project and run its existing content-quality, build and export workflows.
4. **Calculus closeout.** Decide whether ODEs belongs in the current scope. Publish it only when lesson material, examples, equations and practice have been reviewed; do not treat its authoring outline as a published lesson.
5. **Advanced Mathematics dependencies.** When the core gaps are addressed, sequence stochastic processes/modelling, mathematical statistics/inference, optimisation and numerical methods around their prerequisites.

This PR is an audit and handoff only. It does not author or alter any course content.

## Preservation constraints

- Do not modify `shared/studies/progress.ts`, discipline-specific storage keys, completion fields, lesson IDs, question IDs, pathway IDs or registration IDs as part of the audit.
- Keep the existing course routes and navigation entries active.
- Do not replace the owning discipline's current content architecture or create duplicate subject pages.
- Do not infer readiness from a non-empty course registration. Inspect the actual lesson/topic arrays and published build output.
- Keep all future content in each discipline's existing source project and validate it with the owning workflow.
- Preserve the current Calculus, Linear Algebra, Probability, Statistics, Logical Reasoning and Game Theory user records and local progress formats.

## Evidence inspected

- `shared/studies/academic-taxonomy.json` and `shared/studies/registrations.ts`.
- `calculus/lessons.mjs`, `calculus/lesson-extensions/*.mjs`, `calculus/curriculum-data.mjs` and `calculus/registration.ts`.
- `linear-algebra-source/app/content/index.ts`, rank 09 through rank 00 sources and its Studies registration.
- `statistics-source/app/content/modules/index.ts`, `statistics-source/app/content/modules/topics/mean.ts` and its Studies registration.
- `logical-reasoning-source/app/content/index.ts` and its Studies registration.
- `probability-source/app/studies/registration.ts`.
- `game-theory/curriculum-data.mjs`, `game-theory/registration.ts` and the existing learner-facing empty state.
- PR #372's readiness implementation and current merged taxonomy state.

## Audit conclusion

The catalogue now communicates course readiness honestly. The next valuable work is to recover and build actual Game Theory and Statistics learning experiences in their existing owners, then continue Linear Algebra and close Calculus scope. No new curriculum content is included in this audit.
