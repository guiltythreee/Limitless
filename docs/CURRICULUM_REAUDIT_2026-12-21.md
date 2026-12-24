# Curriculum re-audit — 21 December 2026

## Decision and scope

**The published catalogue cannot yet be certified as complete.** This review uses the existing 16 quality parameters in `shared/studies/curriculum-quality-parameters.json` and examines the assembled lesson, practice and assessment paths. It identifies concrete correctness and grading issues as well as unresolved coverage. It is a source review with selected independent calculations, not an independent expert sign-off or a browser accessibility test.

Snapshot [`62ad75612f8d`](https://github.com/guiltythreee/Limitless/commit/62ad75612f8d5a42ee772844f72617a5a9a59f2e). Twelve registered discipline owners are accounted for below. Course boundaries differ. A directory, planned mapping, exam pool and taught lesson are distinct things. The inventory is limited to the listed source owners and published composition paths. No inference of completeness follows from a passing structural check.

## Corrections to the earlier audit

The earlier Calculus review missed `calculus/depth/` and `calculus/figures*.mjs`, both imported by `calculus/index.html`. All 13 lessons have a rendered Go deeper section with 143 answer-reveal practice prompts in total. Nine lessons have separate SVG figures. Claims that first-principles reasoning, FTC proofs, error control or resonance are absent across the published path were overstated. The detailed corrected assessment appears below. The three core quiz items per lesson remain separate from the extra practice.

The earlier inventory also omitted the newly registered Guesstimation owner. Its lesson and scoring paths are reviewed below.

The earlier Statistics review noted chapter 5 has no MCQ section. It does have 54 long problems and 54 matching solutions. Do not describe it as having no practice. The earlier Linear Algebra and Logical Reasoning lesson-level findings remain useful as review targets, with correctness and rendering checks still needed.

## Priority findings with reproducible evidence

| Priority | Owner and locator | Finding and repair |
| --- | --- | --- |
| Blocker | Probability, `app/lib/questions.ts` grade and `conditional` numeric question about three children | The prompt requests four decimal places, the stored value is 0.571429 with tolerance 0.0005, and grading accepts absolute error ≤ tolerance. Thus 0.5710 is accepted despite the four-decimal answer 0.5714. Audit all numeric prompts against their precision and adopt a consistent rounding policy. Of 41 numeric items, 33 explicitly request four decimal places. |
| Blocker | Quant Trading, `curriculum-position-sizing-kelly.mjs`, Lesson 2 | The discrete expansion substitutes variance for E[R²]. In general E[R²] = σ² + μ². The expression fμ − f²σ²/2 is exact for the stated constant-coefficient geometric Brownian model, or an approximation with an additional small-mean assumption. Separate the models and state the wealth-domain restriction 1+fR>0. |
| Major | Game Theory, `decisions-and-utility` checkpoint | The claim that concavity implies a strict preference for sure expected wealth is too strong. Jensen gives u(E[W]) ≥ E[u(W)]. Strict inequality needs appropriate strict concavity and a non-degenerate gamble. For u(w)=w the two are equal. |
| Major | Statistics, `chapter-01-theory.md` §1.5 | Positive excess kurtosis does not guarantee sharper peak or heavier asymptotic tails than normal. A bounded variable with mass 0.9 at 0 and 0.05 at each ±√10 has variance 1 and kurtosis 10. Explain the fourth-moment interpretation and use plots. |
| Major | Statistics, `chapter-05-theory.md` introduction | Consistency, asymptotic normality and efficiency of MLEs require conditions. The introduction sounds unconditional despite later discussion of regularity. Move the assumptions forward and contrast a boundary or nonregular model. |
| Major | Calculus, `depth/limits.mjs`, composition paragraph | With g(x)=0 and f(y)=1 for y≠0, f(0)=0, the stated equality lim f(g(x))=f(0) still holds. The proposed counterexample fails to establish its point. Use g(x)=x as x→0. |
| Major | Linear Algebra, `rank01.ts` SVD; `rank00.ts` OLS and covariance; `rank02.ts` definiteness | Previously identified issues persist in the inspected lesson records. Clarify symmetric-matrix guarantees and full column rank, use at least two paired observations for sample covariance, and test the indefinite matrix [[0,1],[1,0]]. See the earlier lesson-level audit. |
| Major | WO200, `app/wo200/learn/lessons.ts`, beam statics | Counting reaction unknowns alone does not establish stability or the degree of indeterminacy. Explain the rank of the equilibrium equations and the independent-constraint/stability assumptions. Review the generated source `scripts/wo200-bank/lessons.py` before changing the generated file. |
| Major | Guesstimation, `practice.mjs` pt-1 and `scoring.mjs` | The task asks for a one-digit rounded estimate, 20,000, but scoring compares only with the exact 27,140. An answer of 40,000 receives “Excellent” because its error factor is about 1.47. Require the requested method or use a rubric that distinguishes rounding from numerical closeness. |
| Major | Logical Reasoning, all 30 `rank*.ts` files and `app/components/Practice.tsx` | The fixed option order puts 102 of 180 correct answers in position B and only 4 in D. The component maps options in source order. This is a predictability signal, not proof that any individual answer is wrong. Review positional cues and preserve answer mapping when varying positions. |

## Universal quality parameters

The following names come from the existing contract. Evidence below describes checks actually performed and open work. Deterministic checks, source-review signals and independent subject review have different evidentiary weight.

| Parameter | Evidence checked and remaining work |
| --- | --- |
| `course.boundary-and-outcomes` | Compared registered promises with actual lessons, including Humanities planned mappings, Computer Science directory and MT201 theory availability. Explicitly approve intended level and exclusions. |
| `course.reference-baseline` | Compared selected mathematics, statistics, game theory and materials topics with references below. Full edition-by-edition discipline sign-off remains open. |
| `topic.standard-coverage` | Followed assembled exports and supplemental content. Check named results against specific reference sections and record justified exclusions. |
| `topic.prerequisite-integrity` | Read lesson sequencing and prerequisite declarations. Verify each dependent problem against the actual taught path and cross-course links. |
| `lesson.theory-and-explanation` | Reviewed representative derivations and hypotheses, including FTC, MLE and the Kelly expansion. Independent proof review remains open. |
| `topic.illustration-coverage` | Counted actual figure exports and checked their rendering imports. Captions and accessible names exist in Calculus and Combinatorics. Review correctness, contrast and interpretation in the live view. |
| `topic.worked-example-coverage` | Counted examples after composition. Check method choice, intermediate steps, interpretation and a verification rather than title counts. |
| `topic.practice-family-progression` | Inspected worked examples and task formats. Distinguish repeated substitution from proof, modelling, counterexamples and transfer. |
| `assessment.outcome-alignment` | Compared published outcomes with sampled questions and checkpoints. Outcome-by-outcome independent mapping is incomplete. |
| `question.traceability-and-objective-fit` | Checked IDs and question shapes where extractable. Resolve each item to its taught prerequisite and specific outcome. |
| `question.format-and-stem-quality` | Checked option counts, duplicate options and stems in the extracted mathematics banks. Cold-solve ambiguous wording and specify assumptions. |
| `question.single-choice-options-and-distractors` | Checked correct-position distributions and explanation labels. Review distractor plausibility and semantic equivalence by hand. |
| `question.answer-solution-and-feedback` | Independently recomputed the 41 Probability numeric targets within their stored tolerances. Found the precision mismatch above. Review worked reasoning and feedback independently. |
| `assessment.bank-level-quality` | Compared difficulty formats, duplicate stems and position distributions. Test near-duplicate families and coverage by outcome, not only exact duplicate strings. |
| `course.mastery-and-cold-solvability` | Examined checkpoints and problem/solution presence. Independent cold-solving with only taught prerequisites remains outstanding. |
| `course.accessibility-and-representation` | Inspected SVG accessible labels and source reader support. Verify keyboard operation, screen-reader experience, colour independence and responsive layout in the running product. |
| `course.provenance-review-and-exceptions` | Pinned the source revision and recorded gaps here. Obtain independent reviewer decisions and owners for exceptions. |

## Findings by discipline

### Linear Algebra

All 30 assembled lesson records were inspected for structure. There are 90 worked examples and 180 quiz items, with 3 examples and 6 items per lesson. Each example has 3–5 steps. Correct positions are 42/48/46/44 across A–D. No exact duplicate stems, duplicate options or out-of-range answer indexes were found in this pass. These checks cannot certify derivations or distinct problem families.

The Illustration view in `linear-algebra-source/app/components/Sections.tsx` displays text examples. Draft PR #1401 addresses the highest-risk correctness items: OLS full-rank assumptions and conditioning, a valid multi-observation covariance calculation, the SVD/eigenvalue statement and a rectangular rank-deficient SVD, the zero-leading-minor definiteness counterexample, singular covariance Cholesky, dependent-column Gram–Schmidt, and Markov convergence conditions. The remaining visual review is still important, particularly for projection, SVD geometry and eigenvector action; all 30 lessons still need independent cold-solving. The [earlier audit](CURRICULUM_DEPTH_AUDIT_2026-12-21.md#linear-algebra--all-30-lessons) lists the remaining depth targets.

### Logical Reasoning

All 30 lesson records contain 3 worked examples and 6 quiz items. Examples have 3–4 steps. All 180 items have an explanation and valid answer index. The fixed position imbalance is documented above. A proof of an information lower bound does not construct a weighing strategy. In `information-counting`, the 12-coin discussion explicitly stops at the bound. Add the construction only if the course promises it. Verify the assumptions for hat probabilities and cold-solve parity, Nim and induction variations. See the [30 lesson targets](CURRICULUM_DEPTH_AUDIT_2026-12-21.md#logical-reasoning--all-30-lessons).

### Calculus

The core has 39 quiz items. The imported depth modules contain 143 additional answer-reveal prompts. The figure export has entries for 9 of 13 topics. The counts below describe source evidence. They do not measure how well the learner understands it.

| Topic | SVG figures | Depth prompts | Reasoning or assessment work |
| --- | --- | --- | --- |
| `limits` | 6 | 11 | The depth lesson proves a quadratic ε–δ limit and contrasts sequences. Draft PR #1401 replaces the invalid composition counterexample with g(x)=x and a discontinuous outer function for which the composition limit differs from f(b). |
| `continuity` | 4 | 10 | The depth lesson covers IVT, EVT and bisection, and includes a task asking what additional fact gives uniqueness. Continue checking endpoint and continuity assumptions in independent assessment. |
| `derivatives` | 3 | 10 | Rules, first-principles derivations, related rates and linearisation appear in the depth section. Draft PR #1401 states x>0 for real logarithmic differentiation of x^x and y≠0 for the implicit-circle slope; a diagram-led modelling task remains. |
| `applications` | 4 | 10 | The depth lesson includes MVT, optimisation and Newton's method. Verify a full sign chart and global extrema with endpoints in independent practice. |
| `integrals` | 2 | 11 | The depth section includes FTC proofs and numerical integration. Ask learners to reconstruct the shrinking-interval argument and distinguish signed from total area from a graph. |
| `techniques` | 0 | 11 | Method selection is taught in the depth section. Add a rendered comparison of plausible methods and a mixed problem requiring a derivative check; a graph is optional here. |
| `int-apps` | 2 | 12 | The depth section covers slicing, work and improper integrals. Add a labelled shell/washer comparison and a two-sided interior-singularity check. |
| `sequences` | 1 | 12 | The depth section includes test selection and error control. Assess a case where the ratio test is inconclusive and a case requiring a guaranteed approximation tolerance. |
| `taylor` | 1 | 10 | The depth section includes the remainder, endpoint tests and a nonanalytic example. Ask learners to select a degree from an explicit error tolerance and justify the bound. |
| `partials` | 0 | 12 | The depth section works Hessians, constrained extrema and gradient descent. Add a surface/contour representation and a boundary case to independent assessment. |
| `multiple` | 1 | 11 | The depth section works order reversal and a linear Jacobian. Add a labelled region and a nonpolar Jacobian task that asks why the absolute determinant is used. |
| `vector` | 0 | 11 | The depth section checks Green and Gauss and includes a flat-disc Stokes check. Add a nonflat or explicitly parametrised oriented surface and reverse its orientation; use a diagram to explain the boundary. |
| `odes` | 0 | 12 | The depth section includes initial-value solutions, resonance and Euler stability. Draft PR #1401 adds a resonant initial-value problem with initial conditions and a substitution check; broader independent practice remains. |

### Probability

The assembled `app/content/index.ts` path contains 63 distinct lessons and 585 quiz items after additions and final-bank replacement. There are 535 single-choice, 9 multi-select and 41 numeric items. The 41 numeric targets were independently recalculated within stored tolerance for the stated models. The current bank has 34 prompts that explicitly request decimal places and seven that do not; configured tolerances are 7 × 0, 31 × 0.0005, 1 × 0.001, 1 × 0.0002 and 1 × 0.002. Draft PR #1401 caps grading tolerance at the requested rounding interval for the 34 explicit-precision items and adds regression coverage for all 41 numeric answers. The `gamblers-ruin` lesson has one worked example and 13 items. Check whether learners can derive the recurrence and distinguish finite-target ruin from infinite-horizon survival. The advanced `multivariate-normal`, `copulas-dependence`, `brownian-motion`, `change-of-measure` and `measure-theoretic-foundations` lessons each have three quiz items. Check proof, assumptions and counterexample coverage before expanding question counts.

### Statistics

Chapters 1–4 each have 165 MCQs with matching explanation letters and four options in the source, plus 54 long problems and 54 matching solutions. Chapter 5 has 54 long problems and solutions, with MCQs disabled by `chapterSections`. Across the five chapters this is 660 MCQs and 270 long problems. No image references were found in the theory Markdown, and the current Markdown reader has no image renderer. Tables are present. Draft PR #1401 corrects the fourth-moment interpretation of excess kurtosis with a bounded-support counterexample, and qualifies MLE asymptotics with an explicit Uniform(0, θ) boundary-MLE derivation whose limit is exponential rather than normal. Accessible plots or equivalent representations for Anscombe's quartet, sampling distributions and likelihood curves remain outstanding. Chapter 5 MCQs are an optional format decision if long problems meet the stated outcome.

### Combinatorics

Nine learner-facing lessons are now registered: counting, permutations, combinations, binomial theorem, stars and bars, inclusion–exclusion, recurrence relations, pigeonhole principle and generating functions. The lesson registry, published-topic list and figure registry agree on these nine IDs, and the registration filters out any topic without a lesson record. The earlier four-lesson inventory is obsolete. Each topic currently has a three-question core quiz, so breadth of teaching exceeds assessment depth. Draft PR #1401 handles the repeated-zero-root recurrence as a degenerate case and distinguishes formal power-series coefficient extraction from analytic convergence. Continue with independent cold-solving and transfer review: overlapping cases, repeated objects, adjacency restrictions, lower/upper bounds in stars and bars, inclusion–exclusion intersections, recurrence initial conditions, pigeonhole assumptions, and coefficient extraction in generating functions. Distinguish “not all together” from “no two adjacent.”

### Game Theory

Seven topics have worked material and checkpoints. Counts come from `game-theory/curriculum-data.mjs`.

| Topic | Lessons | Worked | Exercises | Checkpoint |
| --- | --- | --- | --- | --- |
| `decisions-and-utility` | 2 | 4 | 12 | 8 |
| `normal-form-and-nash` | 2 | 4 | 12 | 8 |
| `mixed-strategies-and-minimax` | 2 | 4 | 12 | 8 |
| `extensive-form-and-bargaining` | 3 | 6 | 18 | 8 |
| `repeated-games` | 2 | 4 | 12 | 8 |
| `incomplete-information-and-adverse-selection` | 3 | 6 | 18 | 8 |
| `auctions-and-winners-curse` | 3 | 6 | 17 | 8 |

Correct the concavity claim. For `extensive-form-and-bargaining`, test off-path actions and orientation of the game tree. For `mixed-strategies-and-minimax`, include degenerate and non-square cases. For auctions, distinguish independent private values from common values. Check the repeated-game punishment assumptions and Bayesian best responses for each type. Full cold-solving remains open.

### Metallurgy

| Course | Source evidence and remaining work |
| --- | --- |
| MT201 | `public/data/mt201/ch01..ch17.json` contains 379 questions with detailed explanations. Theory files exist for chapters 1–8, each with 2–8 examples. Chapters 9–17 have question banks and `hasLesson: false` in the manifest. Prioritize theory, diagram and worked derivations for those chapters if they are intended to be taught. |
| MT202 | The built-in `app/data/lessons.ts` contains eight theory lessons. The nine chapter banks contain 522 questions with detailed explanations. Chapter 9 is explicitly a revision exam. Check whether each theory section has an independently worked numerical example and a figure where needed. |
| MT203 | `app/data/lessons-mt203.ts` has 11 topic records with sections, formulas and memorisation material. The entry uses separate topic question chunks. Check model assumptions, source-page coverage and diagrams against the course's existing source-to-lesson reviews. |
| WO200 | Seven generated lesson records exist in `app/wo200/learn/lessons.ts`. The source is `scripts/wo200-bank/lessons.py`. Check free-body diagrams, constraint independence, units and the worked paper solutions, including the statics issue above. |
| MT200 | Paper, solution and figure files exist under `public/data/mt200/`. Review paper-by-paper against the original question, including the diagram, sign conventions and complete solution. No full paper cold-solve was performed here. |

### Quant Trading

The assembled `quant-trading/curriculum.mjs` includes the following modules. This is an inventory of teaching and assessment assets, not approval of each calculation.

| Module | Lessons | Worked | Exercises | Checkpoint |
| --- | --- | --- | --- | --- |
| `calculus` | 7 | 17 | 42 | 10 |
| `linear-algebra` | 8 | 16 | 48 | 10 |
| `market-making` | 6 | 12 | 36 | 10 |
| `market-microstructure` | 6 | 12 | 30 | 8 |
| `options-derivatives` | 6 | 12 | 36 | 10 |
| `position-sizing-kelly` | 6 | 12 | 36 | 10 |
| `python` | 6 | 12 | 30 | 8 |
| `quant-interview-prep` | 6 | 12 | 30 | 8 |
| `real-analysis` | 7 | 14 | 42 | 10 |
| `statistics` | 6 | 12 | 30 | 8 |
| `stochastic-processes` | 6 | 12 | 36 | 10 |

The discrete Kelly expansion needs correction. Check out-of-sample and transaction-cost assumptions in market microstructure and market making, numerical stability and data leakage in the Python project, model conditions in options and stochastic processes, and multiple-testing design in statistics. General mathematics modules overlap the canonical Mathematics owners. Check the placement policy and destination usability before removing any teaching. Verify all projects and checkpoints independently.

### Humanities

`humanities/curriculum-data.mjs` marks the NCERT classes 6–12 mapping planned, with an empty mapping list and no learning paths. The graph is a separate source of discovery. Record edition, class, subject and section before claiming taught coverage. Review actual source reading, argument, context and evidence-based tasks per subject.

### Computer Science

`computer-science/registration.ts` describes an academic directory. Treat resource curation and authored course completion as different promises. Check resource availability, prerequisite labels and the intended path for each listed resource. This review does not certify individual external courses.

### Guesstimation

Six lessons and 23 practice tasks are published. The practice roles include 12 core, 5 canonical, 5 mastery and 1 challenge. All 22 non-challenge tasks have a variant in `variants.mjs`. Four topics have separate figures. The coverage ledger maps outcomes and mastery IDs, but `index.html` scores only the numeric ratio. It cannot establish the unit chain, independent cross-check or explanation promised by the outcomes. Add a way to inspect the reasoning for `de-3`, `ms-4` and `eu-4`, and check correlated-error cases. The scoring bands are teaching feedback and should match the specific task.

## Probability lesson inventory

This table follows the composed source, including bank replacement. Counts are signals only. Individual topic reasoning and all nonnumeric answers still require independent review.

| Lesson | Rank | Worked | Quiz |
| --- | --- | --- | --- |
| `axioms` | 9 | 9 | 10 |
| `bayes` | undefined | 2 | 10 |
| `combinations` | 9 | 11 | 10 |
| `conditional` | undefined | 4 | 19 |
| `continuity` | 9 | 4 | 10 |
| `counting` | 9 | 7 | 9 |
| `de-morgan` | 9 | 5 | 9 |
| `gamblers-ruin` | 7 | 1 | 13 |
| `continuous-rv` | 4 | 3 | 9 |
| `concentration-inequalities` | 2 | 3 | 9 |
| `distributions` | undefined | 2 | 8 |
| `equally-likely` | 9 | 5 | 13 |
| `events-operations` | 9 | 4 | 9 |
| `exhaustive-partitions` | 9 | 5 | 8 |
| `geometric-probability` | 9 | 9 | 13 |
| `conditional-independence` | 7 | 5 | 23 |
| `discrete-distributions` | 5 | 6 | 9 |
| `expectation-variance` | 4 | 3 | 11 |
| `limit-theorems` | undefined | 2 | 9 |
| `markov` | undefined | 2 | 9 |
| `multinomials` | 9 | 6 | 8 |
| `mutually-exclusive` | 9 | 3 | 8 |
| `probability-counting` | 9 | 8 | 10 |
| `properties` | 9 | 10 | 13 |
| `random-permutations` | 8 | 3 | 15 |
| `simpson-prosecutor` | 7 | 2 | 8 |
| `bayesian-inference` | 6 | 3 | 9 |
| `negative-binomial` | 5 | 3 | 9 |
| `gamma-beta-distributions` | 4 | 3 | 9 |
| `normal-distribution` | 4 | 3 | 9 |
| `conditional-expectation` | 3 | 3 | 11 |
| `copulas-dependence` | 3 | 3 | 3 |
| `generating-functions` | 3 | 3 | 8 |
| `joint-distributions` | 3 | 3 | 9 |
| `joint-transformations` | 3 | 3 | 9 |
| `multivariate-normal` | 3 | 3 | 3 |
| `order-statistics` | 3 | 3 | 8 |
| `sums-convolution` | 3 | 3 | 8 |
| `chernoff-hoeffding` | 2 | 3 | 8 |
| `confidence-hypothesis-tests` | 2 | 3 | 9 |
| `heavy-tails-extremes` | 2 | 3 | 3 |
| `likelihood-estimation` | 2 | 3 | 9 |
| `branching-processes` | 1 | 3 | 9 |
| `brownian-motion` | 1 | 3 | 3 |
| `markov-chain-analysis` | 1 | 3 | 11 |
| `random-walks` | 1 | 3 | 8 |
| `reliability-hazards` | 1 | 3 | 9 |
| `bayesian-computation` | 0 | 3 | 9 |
| `martingales` | 0 | 3 | 8 |
| `mcmc` | 0 | 2 | 9 |
| `monte-carlo` | 0 | 2 | 9 |
| `random-variables` | undefined | 4 | 9 |
| `sample-space` | 9 | 3 | 11 |
| `set-theory` | 9 | 3 | 9 |
| `advanced-counting` | 8 | 5 | 9 |
| `occupancy-coupon` | 8 | 4 | 19 |
| `total-probability` | 7 | 3 | 9 |
| `borel-cantelli` | 2 | 7 | 6 |
| `limit-theorems-deep` | 2 | 3 | 9 |
| `poisson-processes` | 1 | 3 | 9 |
| `change-of-measure` | 0 | 3 | 3 |
| `measure-theoretic-foundations` | 0 | 3 | 3 |
| `renewal-queueing` | 0 | 2 | 8 |

## Reference baseline

The following are scope comparisons. They do not establish that every topic in a more advanced course is required here.

- [MIT 18.01SC Single Variable Calculus syllabus](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/pages/syllabus/) and [18.02SC Multivariable Calculus syllabus](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/pages/syllabus/).
- [MIT 18.440 Probability and Random Variables syllabus](https://ocw.mit.edu/courses/18-440-probability-and-random-variables-spring-2014/pages/syllabus/) and [18.175 Theory of Probability syllabus](https://ocw.mit.edu/courses/18-175-theory-of-probability-spring-2014/pages/syllabus/).
- [MIT 14.381 Statistical Method in Economics syllabus](https://ocw.mit.edu/courses/14-381-statistical-method-in-economics-fall-2018/pages/syllabus/) and [14.126 Game Theory syllabus](https://ocw.mit.edu/courses/14-126-game-theory-spring-2016/pages/syllabus/).
- [MIT 6.042J Mathematics for Computer Science syllabus](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/pages/syllabus/) and [3.012 Fundamentals of Materials Science syllabus](https://ocw.mit.edu/courses/3-012-fundamentals-of-materials-science-fall-2005/pages/syllabus/).

## Review sequence

1. Correct the numeric grading mismatch and confirmed mathematical statements. Assign owners and link the affected lesson or question IDs.
2. Review canonical scope against level-appropriate reference editions. Record exclusions and ownership of overlapping topics.
3. Solve representative core tasks cold, including boundary cases, distractors and transfer. Independently verify every changed answer and high-stakes proof.
4. Inspect actual rendered figures, answer-reveal paths, feedback, accessibility and prerequisite navigation. Record the reviewer and source revision.
5. Revisit only affected evidence when sources change. Keep unresolved core findings open. No course has been independently certified by this report.
