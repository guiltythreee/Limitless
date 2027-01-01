# Curriculum quality audit and correction project

## Status and scope

Planning only. No course, lesson, question, progress record or learner interface has been changed. Baseline is main at 60149039cfb0d26d60f8df1886419341ef903c71. The strengthened reasoning and engineering guidance is proposed in [PR 1378](https://github.com/guiltythreee/Limitless/pull/1378); apply the current Curriculum Design Standard and use that proposal as the additional review lens.

This is a repository inventory and representative source review. It is not a complete lesson-by-lesson audit. The review inspected the academic taxonomy, registrations, selected quality profiles, and representative theory, practice and pathway sources. It did not render routes, run course validators, solve every problem cold, or obtain independent subject review. The findings below separate observed gaps from questions for the full audit. No course is certified compliant.

## Review criteria

A learner should be able to explain the idea, state assumptions, choose and justify a method, work an example, check a result and transfer the skill to a new problem. Engineering needs physical interpretation, units, constraints and design decisions. Data should support inference and judgement. Avoid repetitive lookup, memorised tables and theory without application. Use subject appropriate depth and preserve formal mathematics and humanities methods.

For every essential outcome, trace the actual explanation, representation, worked example, independent practice and assessment where appropriate. Review prerequisites, feedback and recovery. Treat structural checks as evidence of structure only.

## Findings by study area

Priority indicates review order. High means an observed boundary or evidence gap warrants early review. Medium means targeted review is needed. Preservation means retain planned entries and assess when material is authored. These are planning priorities, not quality scores.

| Area | Evidence and finding | Proposed correction scope | Priority |
| --- | --- | --- | --- |
| Quant Trading | [quant-trading/curriculum-quality-profile.ts](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/quant-trading/curriculum-quality-profile.ts) says the programme has outlines and external practice with no native assessment bank. [quant-trading/curriculum.mjs](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/quant-trading/curriculum.mjs) and [quant-trading/curriculum-statistics.mjs](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/quant-trading/curriculum-statistics.mjs) contain worked and exercise fields. The profile and authored modules need reconciliation; whether each field is rendered or graded remains unverified. | Trace module content through the actual route and distinguish authored exercises, graded assessments and external resources. Review research design, uncertainty, costs and validation in trading applications. Link canonical mathematics. | High |
| Statistics | [statistics-source/app/studies/curriculum-quality-profile.ts](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/statistics-source/app/studies/curriculum-quality-profile.ts) has pending scope and prerequisite review, empty outcomes and references. [statistics-source/content/chapters/chapter-01-theory.md](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/statistics-source/content/chapters/chapter-01-theory.md) includes a worked mean and median example with an outlier; [statistics-source/content/chapters/chapter-01-problems.md](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/statistics-source/content/chapters/chapter-01-problems.md) declares tiers. Coverage evidence is incomplete, not proof that teaching is absent. | Map inference and estimation outcomes to actual chapters and problems. Review uncertainty, assumptions, model choice and interpretation on unfamiliar data. Consolidate repeated calculations only after checking the full bank. | High |
| Computer Science | [computer-science/registration.ts](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/computer-science/registration.ts) describes a directory of external resources. [computer-science/curriculum-quality-profile.ts](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/computer-science/curriculum-quality-profile.ts) marks teaching and practice outside its current scope and scope review pending. Planned branches are not internal courses. | Decide which branches should become authored courses. For each approved course, plan explanations, traces, implementation exercises, correctness and complexity reasoning. Preserve the directory and planned labels. | High |
| Humanities | [humanities/curriculum-data.mjs](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/humanities/curriculum-data.mjs) declares a planned NCERT mapping requiring source verification. [humanities/registration.ts](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/humanities/registration.ts) describes draft knowledge anchors and no assessment or progress. | Review source editions, context and competing interpretations. If building courses, add guided source analysis, worked arguments and evidence based independent tasks. Keep the explorer useful as a distinct surface. | High |
| Game Theory | [game-theory/content/curriculum.md](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/game-theory/content/curriculum.md) still describes a content neutral placeholder. [game-theory/curriculum-data.mjs](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/game-theory/curriculum-data.mjs) contains teaching, worked examples and exercises, and [game-theory/registration.ts](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/game-theory/registration.ts) registers a theory only discipline. The markdown is out of sync with the canonical data. | Reconcile the description and trace actual games, payoff matrices, strategic reasoning and sequential examples to independent tasks. Determine whether checkpoints provide meaningful feedback in the rendered route. | High |
| Combinatorics | [combinatorics/published-topics.mjs](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/combinatorics/published-topics.mjs) explicitly keeps internal outline topics out of the learner list. [combinatorics/lessons.mjs](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/combinatorics/lessons.mjs) includes counting examples with reasoning. The published only rule needs review against the direction to preserve upcoming math topics. | Plan a separate upcoming label and navigation audit. Keep planned entries visible without presenting empty lessons as complete. Review restrictions, bijections and recurrences in core practice. | High |
| Metallurgy and engineering | [metallurgy-source/app/data/lessons.ts](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/metallurgy-source/app/data/lessons.ts) includes physical explanations and numeric property ranges. [metallurgy-source/app/data/lessons-mt203.ts](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/metallurgy-source/app/data/lessons-mt203.ts) contains examples and memorise fields. [metallurgy-source/app/studies/curriculum-quality-profiles.ts](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/metallurgy-source/app/studies/curriculum-quality-profiles.ts) marks independent sample and accessibility review pending. A memorise field alone does not establish overreliance on recall. | Review MT202 and MT203 and WO200 separately. Trace units, assumptions, diagrams, process and property reasoning, design constraints and failure cases. Check whether questions reward interpretation rather than recall. Preserve course specific banks. | High |
| Probability | [probability-source/app/content/chapter1-theory.ts](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/probability-source/app/content/chapter1-theory.ts) includes element chasing and a multiple testing interpretation. [probability-source/app/content/chapter1-problems-a.ts](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/probability-source/app/content/chapter1-problems-a.ts) has worked problems. [probability-source/app/content/pathway-lessons-quant.ts](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/probability-source/app/content/pathway-lessons-quant.ts) includes portfolio volatility with changing correlation. | Retain the reasoning examples. Audit the assembled core and quant paths for hidden prerequisites, transfer and repeated substitution. Verify actual answers and cold solvability before declaring compliance. | Medium |
| Linear Algebra | [linear-algebra-source/app/content/rank00.ts](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/linear-algebra-source/app/content/rank00.ts) includes a worked regression example and cautions about R² and numerical methods. [linear-algebra-source/app/content/pathways.ts](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/linear-algebra-source/app/content/pathways.ts) reuses lesson IDs. | Check that learners can derive projections and interpret nonunique or ill-conditioned cases across the full sequence. Audit numerical examples and feedback. Preserve shared IDs and pathways. | Medium |
| Calculus | [calculus/depth/derivatives.mjs](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/calculus/depth/derivatives.mjs) explains the chain rule through local changes and includes numerical differentiation. [calculus/lessons.mjs](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/calculus/lessons.mjs) imports lesson extensions. | Review assembled lessons and extensions for proof, units, limiting cases and independent modelling where appropriate. Check that linked depth actually appears in the learner view. | Medium |
| Logical Reasoning | [logical-reasoning-source/app/content/rank00.ts](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/logical-reasoning-source/app/content/rank00.ts) has weighing and information counting examples. [logical-reasoning-source/app/studies/curriculum-quality-profile.ts](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/logical-reasoning-source/app/studies/curriculum-quality-profile.ts) maps outcomes to lesson IDs. | Verify that core arguments and counterexamples are taught before puzzles. Separate optional insight challenges from required proof and reasoning. Review cold solutions and trace the outcome mappings. | Medium |
| Guesstimation | [guesstimation/practice.mjs](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/guesstimation/practice.mjs) supplies needed anchors and compares rounded and exact estimates. [guesstimation/lessons.mjs](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/guesstimation/lessons.mjs) introduces reasoned estimation. | Review assumptions, sensitivity ranges, units and uncertainty in unfamiliar problems. Keep anchors available and avoid requiring memorised population or market figures. | Medium |
| Competition practice | [codeforces-red/codeforces-problems.js](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/codeforces-red/codeforces-problems.js) includes mistake categories for conceptual errors, algorithm choice and boundary conditions. The competition workspace also includes practice recommendations and reading sections. | Review representative problems and explanations against prerequisites. Ensure practice teaches patterns and debugging of reasoning, with transfer and reflection. External problem availability and full solution review remain unverified. | Medium |
| Planned mathematics and CS branches | [shared/studies/academic-taxonomy.json](https://github.com/guiltythreee/Limitless/blob/60149039cfb0d26d60f8df1886419341ef903c71/shared/studies/academic-taxonomy.json) distinguishes route status from readiness. Planned topics are not evidence of delivered lessons. | Preserve all planned topics and identifiers. Record prerequisites and intended outcomes when authoring is approved. Do not fabricate assessments or remove empty topics. | Preservation |

## Planned inventory

The following entries are marked planned in the baseline taxonomy. Keep them discoverable with truthful readiness labels. Future work needs a scoped teaching and assessment review once material exists.

- Real Analysis
- Complex Analysis
- Functional Analysis
- Abstract Algebra
- Group Theory
- Ring Theory
- Elementary Number Theory
- Analytic Number Theory
- Euclidean Geometry
- Differential Geometry
- Topology
- Stochastic Processes
- Mathematical Statistics
- Statistical Inference
- Mathematical Logic
- Set Theory
- Proof Theory
- Graph Theory
- Discrete Structures
- Optimization
- Numerical Analysis
- Mathematical Modelling
- Operations Research
- Algorithms and Complexity
- Automata and Formal Languages
- Computability and Complexity Theory
- Algorithm Design and Analysis
- Data Structures
- Graph Algorithms
- String Algorithms
- Programming Paradigms
- C and C++
- Language Semantics
- Compilers and Interpreters
- Computer Architecture
- Operating Systems
- Memory and Systems Programming
- Parallel and Distributed Systems
- Software Design and Architecture
- Testing and Verification
- Version Control and Collaboration
- Software Reliability

## Correction project backlog

### Stage 1  Evidence and scope

- [ ] Assign a discipline owner and independent reviewer for each area.
- [ ] Resolve current main and open changes before starting. Reconcile the proposed standard with any merged updates.
- [ ] Inventory canonical outcomes, lessons, exercises, solutions, prerequisites and rendered routes using existing coverage ledgers.
- [ ] For each outcome record covered, partial, missing, unreviewed or outside scope, with exact source and problem IDs. Separate profile completeness from teaching quality.
- [ ] Sample routine, boundary and transfer problems cold. Record the reviewer, evidence, corrections needed and unresolved assumptions.

### Stage 2  Resolve high priority gaps

- [ ] Quant Trading  reconcile profile and actual module ownership and review research validation tasks.
- [ ] Statistics  complete scope and outcome evidence and review inference reasoning.
- [ ] Engineering  review MT202, MT203 and WO200 for physical models, units and constrained design.
- [ ] Computer Science and Humanities  decide the authored course boundary and build scoped plans where approved.
- [ ] Game Theory  align documentation with canonical material and review strategic tasks.
- [ ] Combinatorics  preserve upcoming topic discovery and verify core topic coverage.

### Stage 3  Review remaining published courses

- [ ] Probability  audit assumptions, quant applications and prerequisite continuity.
- [ ] Linear Algebra  audit derivations, numerical interpretation and transfer.
- [ ] Calculus  audit assembled lessons, examples and applications.
- [ ] Logical Reasoning  distinguish core reasoning from enrichment.
- [ ] Guesstimation  review uncertainty and sensitivity without fact memorisation.
- [ ] Competition practice  review explanation quality and progression.
- [ ] Revisit interdisciplinary exploration and any new sections in the current taxonomy.

### Stage 4  Acceptance for future corrections

- [ ] Use discipline owned sources and existing progress contracts. Preserve stable IDs and planned topics.
- [ ] Link each correction to an outcome and an independently checked task. Replace redundant data lookups only after reviewing the full problem set.
- [ ] Review the rendered first use and returning learner journey, including diagrams, accessible notation and feedback.
- [ ] Run applicable validators and record exact results. Obtain independent subject review and cold solvability evidence.
- [ ] Update the project tracker and this report with verified status, remaining gaps and the next action.

## Project boundaries

This project is a backlog and audit record. No content corrections are authorized by this planning task. Future changes should be small, reviewed by discipline, and based on current evidence. No wholesale rewriting or deletion of existing courses is implied.

## Evidence limitations

The sources linked above are pinned to the baseline. They establish the stated source observations, including pending profile reviews and documentation discrepancies. They do not establish the correctness of every answer, the balance of every question bank, or the behaviour of deployed pages. Full course audits and independent reviews remain outstanding.
