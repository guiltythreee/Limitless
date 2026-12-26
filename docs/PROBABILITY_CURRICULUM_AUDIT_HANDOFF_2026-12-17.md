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


## Dashboard topic hierarchy integration — 2026-12-18

- [PR #825](https://github.com/guiltythreee/Limitless/pull/825) connects Probability's existing 35 source-owned coverage areas to the internal expandable curriculum dashboard.
- The 35 stable topic IDs were recovered from the additive ledger change in stale PR #611. After stripping only those ID fields, the PR #611 coverage ledger exactly matches current-main coverage content; the stale draft quality profile was not ported.
- The existing Probability Studies registration now projects 35 topic nodes beneath `probability-course` and all 63 existing lesson IDs beneath their unique owning topic. Registration-time checks reject missing topic IDs, duplicate lesson ownership and lessons without coverage mappings.
- `studies-catalog.js` was regenerated from the existing registration projection. It contains structural metadata only; lesson bodies, question/answer payloads and learner progress remain excluded.
- The shared Studies reference-registration test now asserts topic count, lesson count, parent integrity, unique lesson identities and full source-ledger mapping.
- Reuse decision: **Borrow** the existing `StudyContentRef.kind` / `parentId` contract, shared registry validation, Worker nested-tree builder and dashboard recursive renderer. No new registry or dashboard UI was created.
- Validation boundary: PR #825 exact-head CI and generated-catalogue freshness are pending. This integration exposes source-backed navigation structure only; it does not certify Probability curriculum quality or close any of issue #535's academic review gates.
- Preservation: lesson/question IDs, routes, pathways, grading and progress storage contracts are unchanged.


---

## Probability content and audit refresh — 26 December 2026

**Historical PR context:** [#1542](https://github.com/guiltythreee/Limitless/pull/1542), source head at the time: `9119993e1a9d33271c6bf540221b5bd62acd520a`. PR #1542 remains draft and unmerged; its Probability artifacts have been reconciled against current `main` in the Chapter 2 audit.  
**Current Chapter 2 implementation:** [PR #1589](https://github.com/guiltythreee/Limitless/pull/1589), draft and unmerged. No production deployment has been initiated.

### Current source inventory

- Coverage ledger: **35 areas** — 10 Core, 17 Elective, 7 Enrichment and 1 Planned.
- Canonical catalogue: **63 lessons** — 32 Core, 24 Elective and 7 Enrichment.
- All 63 published lessons map to exactly one coverage area; no duplicate or unresolved lesson references remain.
- Active assessment bank: **639 items across 63 lessons** — 600 multiple-choice items (including 9 multi-select items) and 39 numeric-response items. The historical catalogue contains **644 entries** (603 MCQ and 41 numeric-response), with five archived items (three MCQs and two numeric-response items).
- Current difficulty labels: 68 Easy, 314 Medium and 249 Hard. These are difficulty labels, not cognitive-demand categories; they do **not** establish the requested conceptual / routine / multi-step / unfamiliar-application / proof-counterexample / mixed-advanced distribution.
- Five learning pathways are defined over the shared lesson catalogue. A new regression test checks that every lesson assigned to a coverage area is present in each pathway named by that area. The audit found and corrected 15 omissions; the current mismatch count is zero.

### Mathematical and assessment verification added

The Probability question/grading test suite now contains 67 top-level tests covering, among other things:

- Numeric-response precision, rounding intervals and independently calculated numeric answer keys.
- Multi-select answer sets, partial-credit grading, invalid/duplicate selections and printed answer labels.
- 131 unique MCQs across 133 source-ID-pinned independent cold-solve assertions across counting, conditioning, Bayes, distributions, conditional expectation, order statistics, generating functions, stochastic processes, reliability, inference, Monte Carlo, Brownian motion, OU processes, copulas, heavy tails, MCMC, limit theorems and concentration inequalities.
- Independent calculations for all 41 catalogue numeric-response items (40 active and one archived) and a cross-check of 487 printed answer labels against active answer keys, with no mismatches.
- Assumptions behind unbounded stopping-time identities and limiting arguments in optional-stopping examples.
- The shrinking-interval Uniform(0,1) example's support boundary and continuity-from-above reasoning.
- The distinction between mutually exclusive defect types and an exhaustive partition: an item may have none of the listed defect types.
- Exact coverage-to-pathway alignment.

These checks materially improve confidence, but they do not mean that every one of the 639 questions has been independently cold-solved. The six-category cognitive-demand mix also remains unmeasured because the bank currently records difficulty rather than those cognitive categories.

### Scope boundary

The remaining Planned area is **Stochastic calculus foundations**, explicitly outside the current Probability course's taught scope. It records future work on the Itô integral, quadratic variation, Itô's lemma, SDEs and theorem-level conditions for Girsanov changes of measure. Brownian motion and change of measure are already taught prerequisites; no lesson or assessment is falsely claimed for the planned material. Continuous-time pricing and hedging applications remain in Quant Trading rather than being duplicated in Probability.

### Exact-head validation

- [Build Probability — exact head](https://github.com/guiltythreee/Limitless/actions/runs/51918327066): **passed**, including the curriculum/question-quality checks, evidence tests, numeric precision tests, TypeScript, static build/export, and downloaded-lesson offline acceptance.
- [Site navigation contract — exact head](https://github.com/guiltythreee/Limitless/actions/runs/51918327043): **passed**.
- Probability export publishing was **skipped**. The validated export was uploaded as a workflow artifact only.

The earlier 17 December source checkpoint above is historical. Its counts of 33 Core lessons and two Planned areas are superseded by this refresh: the current ledger has 32 Core lessons and one Planned area.

### Remaining acceptance work

1. Complete the full-bank independent cold-solve audit; the current automated checks cover explicit samples, not every item.
2. Add or otherwise record the six cognitive-demand categories before claiming the requested problem-bank distribution.
3. Complete accessibility and first-use review; the structural and browser build checks are not an accessibility certification.
4. Keep scheduled spaced retrieval marked as not implemented unless a deliberate, tested review schedule is added.
5. Keep Stochastic calculus foundations as a separate planned extension until its lessons, derivations and assessments are actually authored and verified.

No lesson IDs, question IDs, pathways' stable IDs, grading semantics or learner progress records were reset. PR #1542 remains Draft and unmerged.


---

## Follow-on targeted cold-solve checkpoint — 26 December 2026

**Latest verified Probability code commit:** `196457332f49e1423c814d2e13a03a4029a60468`  
**Exact-head checks:** [Build Probability passed](https://github.com/guiltythreee/Limitless/actions/runs/51923029717); [Site navigation contract passed](https://github.com/guiltythreee/Limitless/actions/runs/51923029722). Publishing was skipped; no production deployment was initiated.

- Targeted independent cold-solve audit now covers **136 questions across eleven complete lesson banks**. The lesson-by-lesson derivations are in `docs/PROBABILITY_TARGETED_COLD_SOLVE_AUDIT_2026-12-26.md`.
- Repeated exercise patterns were diversified while preserving stable question IDs: conditional probability, covariance of indicators, conditional inclusion–exclusion, and permutation cycle-type counting replaced near-duplicate calculation variants.
- The question/grading test file now has **67 top-level tests**.
- This is not full-bank certification. The six-category cognitive-demand audit, full manual review of all remaining questions, accessibility/first-use review, and scheduled spaced retrieval remain outstanding.
- Difficulty labels remain 68 Easy, 314 Medium and 249 Hard; they are not substitutes for the requested cognitive-demand classification.

The older 17 December checkpoint and the earlier 26 December sections above are historical snapshots. The current Chapter 2 work is PR #1589, draft and unmerged. PR #1542 remains a stale, unmerged draft; its Probability content is already represented on current `main`, with the differences and non-imported legacy-file deletions documented in `docs/PROBABILITY_CHAPTER2_QUESTION_BANK_AUDIT_2026-12-26.md`.


The current Chapter 2 bank-quality pass has also archived a fourth misplaced/repetitive item, `conditional-independence:9` (a standalone diagnostic-test posterior), and appended `conditional-independence:27` (`ch2-independence-05`), which derives the exact marginal covariance formula for two events that are independent within each stratum of a binary partition. The active Chapter 2 total remains 69; its provisional primary-demand classification is now 6 conceptual, 19 routine, 27 multi-step, 8 unfamiliar applications, 7 proofs/counterexamples, and 2 mixed-advanced. This remains a targeted audit, not a full-bank quality certification.