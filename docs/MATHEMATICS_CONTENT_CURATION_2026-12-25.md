# Mathematics Content Curation — 25 December 2026

**Status:** In progress; this is a curation record, not a certification of the Mathematics curriculum.  
**Governing standard:** [Mathematics Content Standard](MATHEMATICS_CONTENT_STANDARD.md).

## Scope and method

This tranche applies the permanent Mathematics Content Standard to authored Mathematics problem banks. The review prioritises removal of definition/formula recall, direct one-step substitution, repeated templates and low-value routine items. It preserves the owning course's lesson IDs, source files, routes, answer schemas and progression architecture.

This is a first curation pass, not a completed semantic review of every mathematical exercise, worked example, proof, extension module or Quant Trading assessment. The counts below describe source records inspected in this tranche. They do not imply that the retained banks already meet the six-category cognitive-demand targets.

## Changes made

| Subject / source | Before | After | Removed | Notes |
|---|---:|---:|---:|---|
| Probability final bank | 567 | 631 | 35 removed; 96 new reasoning items added; 3 existing Brownian/GBM quiz items promoted into the final bank | Removed weak/repetitive items, added distinct higher-demand items, corrected newly introduced answer-choice errors, removed five unreachable supplemental-bank source files and their dead integration. The composed bank has 631 questions across 63 lesson keys. |
| Linear Algebra rank banks | 180 | 94 | 86 | Removed formula/definition recall and repetitive direct applications from all ten rank files. All 30 lesson records and their stable IDs remain. |
| Logical Reasoning rank banks | 180 | 100 | 80 | Removed bare rule/definition recall and low-value one-step exercises from all ten rank files. All 30 lesson records and their stable IDs remain. |
| Combinatorics published bank | 27 | 10 | 17 | Removed repeated formula lookups and routine count substitutions. All nine lesson records remain. |
| Game Theory lessons and checkpoints | 191 | 175 | 16 | Removed bare definition/statement recall from exercises and checkpoints; retained applied strategic reasoning. All seven topic IDs and three stages remain. |
| Calculus core quiz layer | 12 | 4 | 8 | Removed routine substitutions and bare classification items from the four core quiz blocks. Kept a rationalisation limit, an IVT application, an implicit-derivative application and a closed-interval extremum check. The extension/depth modules still need review. |

## Assessment-validator alignment

The Linear Algebra and Logical Reasoning validators previously required at least six quiz items per lesson and at least two items at each of three difficulty labels. Those quotas incentivised keeping weak material and confused difficulty with quality. They now validate every retained question's declared difficulty, four-option structure, answer index and explanation, but do not fail a lesson for having fewer questions or an uneven per-lesson difficulty count. Lessons with fewer than three retained quiz items are reported as assessment-coverage gaps, not padded or silently certified.

The validator changes preserve the existing lesson, pathway and coverage checks. A low question count is an explicit gap to address with a genuinely distinct problem later; it is not evidence of completion. The shared Mathematics correctness regression no longer imposes a three-question minimum on every Combinatorics topic; it validates the structure of each retained item and reports thin topics as coverage gaps. The Game Theory test similarly validates each retained exercise/checkpoint record and reports thin coverage rather than enforcing five exercises and eight checkpoint questions per topic.

## Structural findings

- Probability's 631-item final bank has 63 lesson keys, unique source IDs, no exact normalized stem duplicates, and no missing required fields or malformed answer/options shapes in the structural pass performed for this tranche. This does not establish mathematical correctness or cognitive-demand compliance for all 631 items.
- The Probability validator and Content Processing Engine registration no longer require or index the deleted unreachable Sequence 07/08 supplemental bank. Its dead integration and obsolete 99-item validation quota have been removed.
- Linear Algebra retains 94 quiz records across 30 lessons. Eleven lessons have fewer than three retained questions; ols-regression currently has none. The existing theory and worked-example material remains, but independent assessment coverage is an open gap.
- Logical Reasoning retains 100 quiz records across 30 lessons. Eleven lessons have fewer than three retained questions; sequences-patterns currently has none. This is a deliberate removal of weak assessment items, not a claim that those topics no longer need assessment.
- Combinatorics retains 10 quiz records across nine topics. Several topics now have no quiz item; their practice and assessment coverage needs a later, quality-led review.

## Remaining curriculum-wide work

The following are not yet certified against the new standard:

1. Complete the semantic review of all retained Probability items, including mathematical answer verification, explanation quality, transfer demand and proof/counterexample coverage.
2. Audit all Calculus depth/extension modules and the complete assembled learner-facing practice path. The four core quiz blocks now retain four items after eight routine/recall items were removed; this is not a certification of the 13-topic Calculus curriculum.
3. Complete the semantic review of the 175 retained Game Theory exercises and checkpoints, including strategic-model assumptions, derivations and repeated templates. The first pass removed 16 recall-only items; it is not a full correctness audit.
4. Audit Quant Trading's mathematical foundations, applications, interview-practice layer, projects and checkpoints. Keep general foundations with their canonical Mathematics owners and market-specific material in Quant Trading.
5. Statistics currently has no substantive lesson bank to curate. Do not report it as compliant merely because there are no questions to remove.
6. Review planned Mathematics branches only when actual authored content exists; planned taxonomy entries are not published courses.
7. For each remaining bank, classify retained questions by the six primary cognitive-demand categories, report the actual distribution separately from difficulty, independently verify answers and document gaps. The percentages are targets, never quotas.

## Preservation

No curriculum route, lesson ID, question schema, progress store, grading contract, learner record or course ownership was intentionally migrated by this curation. The only validator policy change removes arbitrary per-lesson question-count and difficulty quotas. Future additions must be authored in the existing subject owner and meet the permanent Mathematics Content Standard before they enter the core bank.


## Quant Trading — Calculus foundations pass (in progress)

The Quant Trading single-variable Calculus course has now received a focused mathematical-rigor pass. This is not yet a complete audit of all Quant Trading modules or the full Calculus learner path.

- Qualified the compounding limit with a fixed real rate and the eventual positivity condition on the per-period gross factor.
- Clarified the interior/differentiability assumptions for Fermat's theorem and the strict second-derivative test, including why a zero second derivative is inconclusive.
- Stated the local convergence conditions and non-guarantee for Newton's method.
- Distinguished Taylor-polynomial matching from convergence of a Taylor series; added a usable remainder bound and removed the false general rule that the first omitted term automatically bounds the error.
- Added the domain for the gamma integral and derived the Gaussian normalising integral rather than asking learners to accept it.
- Tightened the Jensen/Kelly explanation with positivity and integrability assumptions and removed an unsupported variance-only claim.
- Added three multi-step applications: a non-even-odds expected-log optimisation with a strict-concavity proof; an integral proof bounding simple-return/log-return approximation error; and a growing-perpetuity derivation with the exact convergence condition.

The new problems are intended to add derivation, proof and market-transfer demand while retaining necessary foundational fluency. The full Quant Trading question bank, projects, checkpoints and the remaining Calculus extensions still require semantic review and independent answer verification.


### Calculus extension quiz curation

The nine published Calculus extension modules (integrals, integration techniques, integral applications, sequences and series, Taylor series, partial derivatives, multiple integrals, vector calculus and ODEs) each retain three quiz records, with stable lesson IDs and the existing four-option answer schema. Across these 27 slots, 17 recall-heavy or one-step prompts were replaced with reasoning-led checks. New material includes variable-limit differentiation, improper integration by parts, an exponential-distribution call-payoff expectation, limit comparison and conditional convergence, a Taylor-series error bracket, constrained optimisation, order reversal in a double integral, path-independent line integration, and mean-reverting dynamics. Ten existing questions were retained where they still served a useful conceptual or foundational role.

A focused structural pass parsed all nine authored extension modules and confirmed that each still has three questions, four options per question, an in-range integer answer index and a non-empty explanation. This structural check does not replace independent mathematical verification of every retained and newly authored answer, nor does it certify the full teaching text in all nine extensions.

The shared Mathematics correctness regression was updated to assert the new directional-derivative, constrained-minimum, Taylor-radius and alternating-series answer indices directly. The first run after quiz replacement correctly failed because its hard-coded indices still described the removed questions; the assertions were aligned to the new questions, with no coverage or validation threshold removed. The rerun on the current head is pending.


## Quant Trading — Kelly model assumptions (in progress)

A focused rigor pass has also been applied to the Position Sizing & Kelly module:

- The discrete Kelly derivation now states the independent, identically distributed bet model and positive-wealth-factor constraint needed for the long-run log-growth expression.
- The small-edge single-asset formula now distinguishes the exact second moment \(E[R^2]=\sigma^2+\mu^2\) from the common small-edge approximation that drops \(\mu^2\), and states that \(f^*\approx\mu/\sigma^2\) is not an exact identity for arbitrary discrete returns. The exact first-order condition is included.
- The full-Kelly volatility/Sharpe identity is scoped to the constant-parameter single-asset diffusion model with unconstrained leverage and no trading costs.
- The multi-asset inverse-covariance rule is scoped to its continuous-time diffusion assumptions and positive-definite covariance matrix.
- The drawdown-hitting formula now states its geometric-Brownian-motion, constant-parameter, continuous-path assumptions and is explicitly not presented as a universal discrete/jump-process result.
- The expected-wealth comparison now distinguishes positive-edge all-in betting from a non-positive-edge long-only decision, and Sharpe annualisation states the independent/stationary daily-return assumption.

This is a focused model-assumption correction, not a full independent audit of the Kelly module's complete exercise bank, simulations or all numerical claims. The broader Quant Trading modules and their problem banks remain in scope.

## Validator alignment after Calculus pruning

The learner-facing curriculum boundary test no longer requires exactly three quiz questions in every Calculus or Combinatorics lesson. It validates the retained item schemas and reports thin assessment coverage as a warning, consistent with the permanent standard's rule against count quotas and weak-item padding. The separate Mathematics correctness regression now checks the updated Calculus extension answer keys; it passed on commit 1294a52108aea6720fee1b4b009baa55314264e3.


## Quant Trading — Stochastic and derivatives assumptions (in progress)

Two additional Quant Trading foundation modules received focused assumption checks:

- Stochastic Processes now states that the standard Markov-chain convergence claim is for finite-state irreducible aperiodic chains, and defines a martingale using integrability, adaptation to the information available and the conditional-expectation property.
- Options & Derivatives now states the non-dividend-paying underlying and carry assumptions behind the simple forward-price formula, scopes put-call parity to European options, and makes the frictionless/no-dividend assumptions of the basic Black–Scholes model explicit. The European-call lower-bound statement is correspondingly qualified.

These changes tighten the models under which the formulas are valid; they do not constitute a full answer-key or numerical audit of the stochastic-process or derivatives question banks.


## Quant Trading — Statistics and Market Microstructure problem-bank pass

The Statistics and Market Microstructure exercise banks received a targeted quality pass. Six low-demand prompts were replaced rather than retained as count padding:

- Statistics: replaced a square-root scaling recall item with an AR(1)-style effective-sample-size calculation, a p-value definition check with a gross-versus-net edge inference problem, and a Type I error definition check with an explicit 40-test family-wise selection calculation.
- Market Microstructure: replaced an imbalance-range recall item with a cancellation-driven queue-imbalance calculation, a positive-markout definition with a two-horizon signed-markout comparison, and a directional inventory prompt with a quantitative reservation-price sensitivity problem.

The new questions require multi-step calculation and interpretation, and their answers state the approximations or limitations needed to avoid treating model outputs as guarantees. The AR(1) effective-sample-size expression is explicitly labelled an approximation for a stationary AR(1)-like dependence structure; the inventory reservation-price calculation remains scoped as a stylised model.

This is a targeted six-item improvement, not a complete mathematical audit of either course's remaining worked examples, exercises, checkpoint or project.

## Probability follow-up — 26 December

A further content and verification tranche is now in the same PR:

- The composed final bank is now **631 questions across 63 lesson keys**. The latest structural scan found unique source IDs, no exact normalized stem duplicates, no missing explanations, no malformed MCQ answer/options records, and no restricted betting/gambling framing. Numeric-answer records intentionally use an empty options array and a separate numeric-answer schema.
- The final bank now covers **all 63 published Probability lessons** with 631 active questions; no lesson depends on an unreviewed source-quiz fallback.
- Conditional expectation now develops the σ-algebra definition, finite-partition calculations, nested tower property, the (L^2) projection theorem, its least-squares decomposition, integrability conditions for pull-out, conditional Jensen, and total variance. A new hard assessment item tests the exact excess mean-square error from using a suboptimal information-measurable predictor.
- Joint distributions now cover support-aware conditional densities, convolution and change of variables, including transformed support and covariance-versus-independence counterexamples.
- Order statistics now include the general (k)-th order-statistic CDF/density, the Beta transform for continuous parent laws, uniform spacings, and the expected maximum of exponential samples.
- Poisson-process material now states the local increment assumptions, derives exponential and Gamma arrival times, conditional uniformity given the count, thinning and superposition, and compound-Poisson moments. An optional reproducible NumPy lab demonstrates the simulation properties.
- The measure-theoretic lesson now distinguishes monotone convergence, dominated convergence and Fatou; it also introduces uniform integrability and Vitali convergence with a counterexample showing why bounded expectations alone do not justify exchanging limits and expectations.
- The answer-expression sidecar now contains only active source IDs. Two stale checks for removed questions were deleted rather than rebound to unrelated questions. The remaining 20 sidecar expressions resolve to exactly one active question each.
- The external-source ledger now pins all seven reviewed repositories and their revisions. Complete MIT notices for zcoderz and The Quant Prep are preserved; AGPL and no-licence repositories remain research-only. The Poisson simulation lab is independently written, with no verbatim upstream code or prose.

This follow-up is still not a complete cold-solve audit of all 631 questions. The Probability build, offline lesson acceptance, Content Processing Engine and mathematics/tooling regressions passed on the preceding content head (daa1fa5). The subsequent characteristic-function, OU, measure-theory and advanced-distribution additions introduced 30 new final-bank assessments; three original Brownian/GBM items were promoted rather than counted as new. These latest additions have not yet received a fresh full PR build, so validation remains pending.

- Characteristic functions are now taught alongside PGFs/MGFs: existence for all real arguments, uniqueness, independent-sum products, Lévy continuity, and the characteristic-function derivation of the IID finite-variance CLT. The coverage ledger now maps each published lesson exactly once: 34 areas are expanded and one future stochastic-calculus/continuous-time-pricing extension is explicitly planned. Gaussian-process/Ornstein–Uhlenbeck content is included in the Brownian-motion area rather than double-mapped.

- The Brownian-motion lesson now introduces Gaussian-process covariance kernels and the Ornstein–Uhlenbeck SDE, derives its conditional Gaussian transition law, stationary covariance and mean-reversion half-life, and includes five new OU/Gaussian-process assessments while retaining the three original Brownian/GBM quiz items in the final bank.
- Four additional multi-step assessments for Gaussian vectors, copulas, heavy-tail/extreme-value and change-of-measure applications, plus two measure-theory assessments for Fatou and uniform integrability, were promoted into the final bank and are included in the 631-item count.

- Added an initial three final-bank assessments for each of those five lessons, then added focused extensions: Fatou and uniform-integrability items for measure theory and one additional multi-step application each for multivariate normal vectors, copulas, heavy tails/extremes and change of measure. The final bank has 631 items across all 63 lesson keys.

- The 590 four-option MCQs have answer positions distributed 148/179/141/122 across A–D; a distractor-length scan found no correct option more than twice as long as its longest distractor. Two obvious length cues were shortened.

- A final high-risk wording pass made IID/finite-variance assumptions explicit for studentized CLT and delta-method items, and stated independence of the Poisson count and customer marks in the compound-sum variance question.
