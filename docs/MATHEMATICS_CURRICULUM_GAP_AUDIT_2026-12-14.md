# Mathematics curriculum gap audit

**Audit date:** 2026-12-14  
**Main baseline:** `ee8158740ba0126b6409acb61ec69b1a0972f8ed` (PR #369 merged)  
**Scope:** Existing Mathematics directory subjects and their registered learning content. This is a read-only audit; no curriculum, lesson, registration or learner-progress data was changed.

## Executive finding

The academic taxonomy now correctly places subjects and routes, but its current `available` state means that a route/registration exists. It does **not** reliably mean that a learner can study a complete published curriculum there. Two listed Mathematics subjects are effectively empty shells, and one partially built curriculum has a large sequence gap.

The next architecture/content step should distinguish route availability from curriculum readiness. Do not create duplicate subject pages or rewrite the shared learning engine to address these gaps.

## Subject audit

| Subject | Current evidence | Readiness finding |
|---|---|---|
| Calculus | 12 lesson IDs are published in `calculus/lessons.mjs`; the page exposes 12 lessons. Authoring metadata contains 13 topics, but ODEs is not in the published lesson set. | Partial curriculum. Multivariable content (partial derivatives, multiple integrals, vector calculus) exists; ODEs remains an authoring outline only. |
| Linear Algebra | Six published lessons across sequences 09 and 08. Sequences 07 through 00 export empty lesson arrays and explicitly say they are sealed until written. | Partial curriculum with a clear eight-sequence gap. |
| Probability | Existing multi-sequence curriculum, theory, examples, practice banks and pathway definitions are registered from its app-owned content. | Established curriculum; preserve its content and progress implementation. A full question/lesson count was not part of this targeted gap audit. |
| Statistics | The module registry contains only `meanModule`; its `lessons` array is empty. | Empty learning shell, despite a route, registration and a module title. |
| Logical Reasoning | Ten rank files are registered in teaching order, with three lesson IDs per rank. | Established multi-sequence curriculum. Preserve its question bank, pathways and progress store. |
| Game Theory | `GAME_THEORY_STAGES = []` and `GAME_THEORY_TOPICS = []`. The page renders the explicit “No lessons are available” empty state. Its Studies registration therefore contains only the course shell and an empty pathway. | Empty learning shell. The taxonomy's “Available · Related” label overstates learner-facing readiness. |

## Important distinctions

- The six existing study routes are not six equally complete courses.
- Calculus's 13-topic authoring outline is not 13 published lessons. The page filters its navigation against actual lesson exports.
- Game Theory is correctly classified academically under Applied Mathematics, but its current route has no curriculum content. The taxonomy should not imply otherwise.
- Statistics has a registered module label but no lesson content.
- Linear Algebra has six lessons, not a complete ten-sequence curriculum.
- Planned subjects in the Mathematics directory remain placeholders and must not be treated as missing routes or as data loss.

## Recommended priority

1. **Separate route state from curriculum readiness.** Keep routes and taxonomy placement unchanged; add explicit readiness semantics such as `published`, `partial`, and `planned`. Render honest labels without disabling existing routes.
2. **Game Theory curriculum recovery.** The stage/topic arrays are empty. Recover the intended user-approved stages/topics from prior project work before authoring new content. Keep the existing page's resource links and route.
3. **Statistics foundation.** Replace the empty `Mean` module shell with a reviewed, ordered introductory statistics curriculum. Keep content in the existing module registration point.
4. **Linear Algebra continuation.** Preserve sequences 09 and 08; plan sequence 07 onward against the existing progression and coverage metadata.
5. **Calculus closeout.** Decide whether ODEs belongs in the current Calculus scope; publish it only after lesson content, examples, figures and quiz material exist. Do not count the internal outline as published.
6. **Advanced Mathematics roadmap.** Prioritise multivariable calculus, stochastic processes/modelling, mathematical statistics/inference, optimisation and numerical methods as coherent dependencies for later quantitative work.

## Preservation constraints

- Do not modify `shared/studies/progress.ts`, any discipline-specific storage key, completion field, question ID, lesson ID or pathway ID as part of this audit.
- Do not change the existing course registration IDs or routes.
- Do not generate new subject pages when an existing subject route/module system already exists.
- Do not infer content readiness from a non-empty registration alone; inspect the actual content registry.
- Keep all future curriculum additions in the owning discipline's existing content source and use its existing build/regression workflows.

## Files inspected

- `shared/studies/academic-taxonomy.json`
- `shared/studies/registrations.ts`
- `calculus/registration.ts`, `calculus/curriculum-data.mjs`, `calculus/lessons.mjs`, `calculus/index.html`
- `game-theory/registration.ts`, `game-theory/curriculum-data.mjs`, `game-theory/index.html`
- `statistics-source/app/studies/registration.ts`, `statistics-source/app/content/modules/index.ts`, `statistics-source/app/content/modules/topics/mean.ts`
- `linear-algebra-source/app/studies/registration.ts`, `linear-algebra-source/app/content/index.ts`, rank 00–09 files
- `logical-reasoning-source/app/content/index.ts` and Studies registration
- `probability-source/app/content/index.ts` and Studies registration

## Audit conclusion

The most urgent problem is not the academic taxonomy or the directory renderer. It is inaccurate readiness signalling: Game Theory and Statistics look available from the catalogue while their published curriculum data is empty. Correct readiness semantics first, then recover/extend content in the existing subject implementations.