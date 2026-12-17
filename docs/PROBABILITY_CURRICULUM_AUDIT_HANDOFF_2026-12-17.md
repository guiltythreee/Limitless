# Probability curriculum operationalisation — pilot handoff

**Date:** 2026-12-17 (IST)  
**Issue:** [#535 Operationalise the Curriculum Design Standard across existing courses](https://github.com/guiltythreee/Limitless/issues/535)  
**Base main:** `f9f62fde7f1eccb87e417c9c53053ce81ad16f9b`  
**Pilot:** Probability, owned by `probability-source/`  
**Implementation branch:** `feat/probability-curriculum-evidence-mainline-20261217`

## Decision and scope

Probability was selected because it is already registered as a published Mathematics subject, has a 63-lesson canonical catalogue, five overlapping learning pathways, an owning coverage ledger, lesson-level quizzes, cumulative tests and a module-specific curriculum validator. The pilot extends those existing owners. It does not add a global curriculum registry or a second source of truth.

The work in this pilot is deliberately limited to source-level curriculum evidence and deterministic validation. It does not rewrite lessons, questions, pathways, stable IDs, routes, grading, progress storage or learner records.

## Existing owners reused

| Concern | Existing owner | Pilot use |
|---|---|---|
| Canonical lesson identities and teaching order | `probability-source/app/content/index.ts` | Source of the 63 lesson IDs and assembled lesson catalogue |
| Learning outcomes and lesson content | `probability-source/app/content/*.ts` | Each lesson's `objective`, `body`, `examples`, formulas and quiz/question content |
| Topic coverage | `probability-source/app/content/coverage.ts` | Extended in place; no parallel ledger |
| Learning pathways | `probability-source/app/content/pathways.ts` | Existing Foundations, Statistics, Quant Finance, Stochastic and Computation routes |
| Topic navigation | `probability-source/app/components/TopicTree.tsx` | Existing optional focus filters the shared catalogue; full curriculum remains available |
| Cumulative assessment | `probability-source/app/components/Test.tsx` | Existing learner-selected, mixed-topic tests and test history |
| Curriculum validation | `probability-source/scripts/validate-curriculum.mjs` | Existing validator now invokes the evidence gate |
| CI | `.github/workflows/build-probability.yml` | Existing Probability build runs the evidence regression tests before type-check/build |

## Reference baseline and scope decisions

The coverage ledger now records, for every one of its 35 topic areas:

- Scope classification: **core**, **elective**, **enrichment** or **planned**.
- A chapter-level crosswalk to the stated editions of both reference textbooks.
- Stable teaching lesson IDs.
- Stable prerequisite lesson IDs.
- Assessment-bearing lesson IDs, checked against the lesson source.

Canonical references used to establish the broad subject map:

1. Joseph K. Blitzstein and Jessica Hwang, *Introduction to Probability*, 2nd edition, Chapman & Hall/CRC. The official Routledge table of contents lists the core sequence from Probability and Counting through Markov Chain Monte Carlo and Poisson Processes: https://www.routledge.com/Introduction-to-Probability-Second-Edition/Blitzstein-Hwang/p/book/9781138369917
2. Sheldon M. Ross, *A First Course in Probability*, 10th edition, Pearson. Pearson's official table of contents gives the ten-chapter structure, including combinatorial analysis, axioms, conditional probability, random variables, continuous and joint distributions, expectation, limit theorems, additional topics and simulation: https://www.pearson.com/en-us/subject-catalog/p/first-course-in-probability-a/P200000006334/9780138027889

**Reference limitation:** this is a chapter-level scope crosswalk based on the publishers' official tables of contents. It is not a claim that every cited textbook section or exercise has been read, reproduced or exhausted. Advanced topics outside the introductory textbook scope are explicitly identified as extensions rather than silently treated as canonical first-course coverage. A deeper section-by-section comparison belongs in the human subject review.

The two planned areas remain explicitly planned and have no fabricated lesson or assessment links:
- Characteristic functions and a proof of the CLT.
- Gaussian processes and mean-reverting models.

## Framework application

### Constructive alignment — Carnegie Mellon Eberly Center

The Eberly Center requires observable learning objectives to align with the instructional activities and the assessments used to measure them:

- Learning objectives: https://www.cmu.edu/teaching/designteach/syllabus/newcourse/learningobjectives.html
- Alignment of objectives, assessment and instruction: https://www.cmu.edu/teaching/assessment/basics/alignment.html

**Applied in the pilot:** every published coverage area maps to actual lesson records. The evidence validator resolves those IDs and requires each mapped lesson to contain an objective, a teaching body and a quiz/question structure. Assessment links must resolve to lessons that are also linked as taught material. This is a structural alignment gate; a subject reviewer must still decide whether the question actually measures the stated objective at the intended level.

### Learning science — *How People Learn II*

The National Academies' 2018 report identifies retrieval practice, spaced practice, interleaved/varied practice, summarising/drawing and explanatory/self-explanation strategies as promising approaches: https://www.nationalacademies.org/read/24783/chapter/7

**Applied / observed:**
- Retrieval: lesson quizzes and the cumulative test system give learners opportunities to retrieve knowledge rather than only reread lesson text.
- Interleaving: the existing test builder can combine questions across learner-selected lessons or a whole pathway, with random selection from the selected pool.
- Explanation: lesson questions include worked explanations/answer feedback where authored.

**Gap recorded, not hidden:** the inspected Probability workflow does not provide an automatic spaced-retrieval scheduler. Reopening lessons or choosing another test is learner-directed revisit, not evidence of scheduled spacing. Do not claim that spacing is implemented until a deliberate, tested review schedule exists. No scheduler was added in this pilot.

### Accessibility and learner variability — CAST UDL Guidelines 3.0

CAST UDL 3.0 (2024) covers multiple means of engagement, representation, and action/expression: https://udlguidelines.cast.org/

**Applied / observed:** the course offers multiple topic pathways over one shared lesson catalogue, and lessons use text, formulas, worked examples and varied question forms. The pathways are alternate routes through the same stable content, not duplicate lessons.

**Human review still required:** this source audit does not certify screen-reader output, keyboard-only operation, mathematical notation accessibility, contrast, alternative representations for visually dependent explanations, or equivalent ways to demonstrate learning. These require direct accessibility and first-use review.

## Deterministic evidence gate

The new `probability-source/scripts/curriculum-evidence.mjs` validator is called by the existing `validate-curriculum.mjs`. It checks:

1. Every coverage row has a valid status, scope classification, existing pathway, and edition-specific references for both textbooks.
2. Every authored coverage area links to at least one existing teaching lesson and one assessment-bearing lesson.
3. Every lesson ID resolves against the canonical lesson source catalogue.
4. Every mapped lesson source contains a learning objective, teaching body and quiz/question structure.
5. Every assessment lesson is also represented as taught material.
6. Every prerequisite resolves to an existing lesson; self-prerequisites and duplicate links are rejected.
7. The prerequisite graph is acyclic.
8. Every Core lesson contains at least two worked examples with explicit solution steps, and every assessment question has an answer and explanation field.
9. Every currently published lesson ID is mapped to at least one coverage area.
10. Planned-only areas do not claim lesson or assessment evidence.

Regression tests cover a valid record, the parser, unresolved lesson links, missing assessments, unresolved prerequisites, prerequisite cycles and planned-scope handling. The Probability workflow runs these tests as a separate CI step.

### Source-level pilot checkpoint

- Coverage areas: **35**
- Canonical lesson IDs: **63**
- Lesson IDs mapped to coverage areas: **63 / 63**
- Unmapped published lesson IDs: **0**
- Unresolved lesson/prerequisite/assessment references in the local source-level audit: **0**
- Preregistered prerequisite cycles: **0**
- Core lessons with at least two worked examples, solution steps, answer fields and explanation fields: **33 / 33**
- Planned areas: **2**, with no invented teaching or assessment evidence

These counts are source-structure evidence only. The Core check verifies the presence of worked-example steps and per-question answer/explanation fields, not the mathematical completeness or quality of those solutions. They do not establish that every exercise is fair or solvable, or that learners have mastered the outcomes.

## Human review and readiness

**Independent subject-matter review is not complete.** No independent reviewer has yet signed off the Probability syllabus map, theorem statements, derivations, worked solutions, question answer keys or core solvability. A reviewer must:

1. Compare the core scope against the stated textbook baselines and relevant university syllabi.
2. Cold-solve a representative sample of Core problems without relying on the supplied solutions.
3. Check assumptions, edge cases, derivations, answer keys and whether explanations teach the required reasoning.
4. Review the distinction between Core, elective and quant/stochastic enrichment.
5. Record named review evidence and unresolved gaps before the pilot is called complete.

The Mathematics taxonomy currently labels Probability `published`. This pilot does not change that route/readiness metadata: the route and a substantial curriculum exist, while the taxonomy label is not a pedagogical certification. The evidence gate and this handoff must not be used to claim that Probability has passed the independent review.

## Preservation and deployment

- No learner progress, attempts, rewards, accounts, localStorage, IndexedDB, Supabase rows or database schemas were changed.
- No stable lesson, question, pathway, route or registration IDs were changed.
- No lesson/question content was rewritten.
- No generated production export was edited by hand.
- The existing Probability publisher remains responsible for generating and proposing the static export after a merge. This source-only curriculum change must pass the existing build and export checks before publication.

## Remaining work within issue #535

1. Complete the independent mathematics review and cold-solving checkpoint above.
2. Review accessibility and first-use behaviour against CAST UDL 3.0.
3. Decide whether a deliberate spaced-review feature is justified; do not add one without a measured learning need and a separate product design.
4. Correct any gaps found by human review and record their exact lesson/question IDs in this owning coverage ledger.
5. Use the validated Probability pilot as the pattern for the next discipline-specific audit; do not clone its schema into a global registry.


## Mainline integration refresh — 2026-12-17

Historical refresh note: the original Probability evidence implementation was consolidated through PR #567, then replayed onto the mainline in PR #580 after the curriculum-quality contract landed. PR #567 was closed unmerged as superseded; its branch remains available as recovery history. PR #580 is the merged implementation. It carries the eight Probability-owned source/workflow/handoff files without rewriting lesson IDs, question IDs, pathways, grading or learner state.


## Current-main reconciliation — 2026-12-17

PR #580 was based on main `e4e0b24e4ab0a8cea46787dcc407b02d83011c80`, after the curriculum quality contract PR #570 was merged. PR #580 merged as `4313b69cd1f01080754e1a60c229293c60820096`; the current main has since advanced to `f9f62fde7f1eccb87e417c9c53053ce81ad16f9b`. The Probability implementation remains limited to its eight owning files; it does not import unrelated PR changes or modify learner-facing behaviour/data.

The preceding candidate PR #565 passed Probability, Content Engine, shared-study, tooling/security, navigation and Agent PR checks on its own exact head, but main advanced afterwards. Those results are historical for this branch. All required validators and Agent PR evidence must pass again against this branch's exact head before review/merge. Independent subject-matter review, Core cold-solving, solution/answer-key verification, and accessibility/first-use review remain outstanding.


## Current mainline refresh — 2026-12-17

The Probability evidence implementation was replayed onto current main after PR #570 and merged as PR #580. Exact-head checks passed on `03b48f9c7355cfae38f9279d4e39a443e959941c`: Probability curriculum validator and evidence fixtures, TypeScript, production build/static export, Content Engine, shared study engine, navigation, tooling/security and Agent PR evidence. Independent Probability subject-matter review, Core cold-solving, answer/solution verification and accessibility/first-use review remain outstanding.


## Current handoff state — 17 December 2026

- Current main: `f9f62fde7f1eccb87e417c9c53053ce81ad16f9b`.
- Merged implementation: [PR #580](https://github.com/guiltythreee/Limitless/pull/580), merge commit `4313b69cd1f01080754e1a60c229293c60820096`.
- The evidence gate is deterministic and structural. It does not prove mathematical correctness, pedagogy, accessibility or mastery. This file is an internal maintainer handoff, not learner-facing course content.
- Remaining Probability acceptance: independent review of the scope/reference baseline, theorem statements and derivations, worked solutions and answer keys; cold-solving a representative Core sample; accessibility and first-use review; record exact defects against the owning coverage ledger.
- Issue #535 remains open; do not claim cross-discipline completion or close it until all 12 issue gates have evidence.

Validation boundary: the passing PR #580 workflow is historical implementation evidence tied to its exact source head; this handoff correction does not rerun that application build or substitute for the independent academic and accessibility reviews listed above.


## Shared curriculum-quality profile integration — 17 December 2026

The Probability registration now exposes one discipline-owned draft profile through the existing `curriculumQualityProfiles` contract. It reuses the 35 coverage rows as stable topic records and maps the 63 canonical lesson objectives to their existing lesson IDs. Prerequisite links, scope classes, reference crosswalks and source paths are projected from the existing Probability ledger and source catalogue.

This is deliberately **not** an approval or certification. Reference verification, scope/prerequisite review, accessibility review and independent cold-solving remain pending. Core topic concepts, canonical elements, illustration decisions/assets, complete worked-example evidence and staged practice-family evidence are not fabricated; the draft profile leaves those fields empty so the shared audit reports the actual gaps. The topic dependency graph can now identify the 35 topic records and their source/lesson links while concept-level evidence is progressively authored.



## Current shared-profile integration PR — 17 December 2026

- [PR #611](https://github.com/guiltythreee/Limitless/pull/611) adds stable IDs to the 35 coverage areas and attaches a draft `CurriculumQualityProfile` to the existing Probability Studies registration.
- The profile maps the existing 63 lesson objectives and their lesson-level teaching, example, quiz and assessment references. It projects the existing topic scope, reference crosswalk and prerequisite IDs.
- Core topic concept records, canonical elements, illustration decisions/assets, complete worked-example records and staged practice families remain unpopulated; the shared audit should report these as review gaps. No evidence is inferred from the mere existence of a lesson or quiz.
- Scope/reference/prerequisite review, accessibility and independent cold-solving remain pending. The profile stays `draft`; it must not be approved or certified by CI.
- Exact-head Probability build, Content Engine profile report, shared Studies, P6, navigation and Agent PR evidence are required before merge. Production export freshness and Cloudflare deployment remain separate release gates.
- Branch base: `96017572dc44202943a383c732570338bca021f4`. This handoff is internal maintainer evidence, not learner-facing content.
