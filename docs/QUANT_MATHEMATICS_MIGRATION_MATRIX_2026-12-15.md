# Quant Trading ↔ Mathematics migration matrix

**Status:** initial source-level audit and stable-reference tranche, 2026-12-15  
**Base:** `main` at `59d14e9636589b3607b3c12935b0f5f5f382b718`  
**Working branch:** `feat/quant-canonical-math-references-20261215`  
**Scope:** issue [#422](https://github.com/guiltythreee/Limitless/issues/422)

## Decision boundary

Mathematics owns general theory and broadly reusable examples/exercises. Quant Trading retains finance-specific interpretation, assumptions, applications, strategy work, market models, backtests, labs and implementation. A reference does not imply that a destination has complete curriculum coverage. The generated route is suppressed for `empty` and `planned` destinations; partial courses expose only the published lesson being referenced.

This matrix inventories all 48 topic IDs and their associated Quant assets. It is an ownership and readiness record, **not** a claim that content has been deleted or transferred. No Quant content, resource, topic ID, lab, solution, local progress or account record has been removed in this tranche.

## Inventory legend

- **C** — complete Quant curriculum module (7 modules across source + imported modules).
- **N** — original Quant teaching note (9 modules).
- **R** — curated Quant resource entry (48; every topic has one).
- **L** — original Quant lab (29).
- **S** — lab solution (13).

The table records asset presence, not a quality score. Curriculum modules and labs were read at source; the final content equivalence decision remains lesson-by-lesson for any proposed retirement.

## 48-topic source inventory

| Topic ID · title | Current stage | Canonical reference(s) and readiness | Quant assets | Ownership and migration decision |
|---|---|---|---|---|
| `calculus` · Single-variable Calculus | Mathematical foundations | Calculus: [Derivatives](/calculus/#topic-derivatives) — canonical | C, R | Mathematics → Calculus (partial; published lesson links). Quant course retained pending lesson-level equivalence review. |
| `linear-algebra` · Linear Algebra | Mathematical foundations | Linear Algebra: [Matrix algebra](/linear-algebra/?lesson=matrix-algebra) — canonical | C, R | Mathematics → Linear Algebra (partial; published lesson links). Quant course retained pending coverage review. |
| `real-analysis` · Real Analysis | Mathematical foundations | Calculus: [Functions and limits](/calculus/#topic-limits) — context | C, R, L | Mathematics → Real Analysis (planned). Calculus limits are a prerequisite link, not a substitute; keep Quant module. |
| `probability` · Probability | Mathematical foundations | Probability: [Conditional probability](/probability/?lesson=conditional) — canonical | R | Mathematics → Probability (published); existing deep links reused. |
| `combinatorics` · Combinatorics | Mathematical foundations | Probability: [Counting](/probability/?lesson=counting) — canonical | R | Mathematics → Probability (published Counting lesson). |
| `game-theory` · Game Theory & Decision-Making | Mathematical foundations | Game Theory: [Game Theory workspace](/game-theory/) — canonical | R, L | Mathematics → Game Theory (partial; five topics across two stages with lessons and checkpoints). |
| `statistics` · Statistics | Mathematical foundations | Statistics: Statistics · Mean module (no route; empty) — canonical | R | Mathematics → Statistics (empty). Keep all Quant material; no Statistics course route. |
| `mathematical-statistics` · Mathematical Statistics | Mathematical foundations | Statistics: Statistics · Mean module (no route; empty) — canonical<br>Probability: [Likelihood and estimation](/probability/?lesson=likelihood-estimation) — context | R | Mathematics → Statistics (empty) plus Probability prerequisites; no empty route exposed. |
| `statistical-inference` · Statistical Inference | Mathematical foundations | Statistics: Statistics · Mean module (no route; empty) — canonical | R, L | Mathematics → Statistics (empty) plus Probability prerequisites; no empty route exposed. |
| `multivariate-statistics` · Multivariate Statistics | Mathematical foundations | Statistics: Statistics · Mean module (no route; empty) — canonical<br>Linear Algebra: [Matrix algebra](/linear-algebra/?lesson=matrix-algebra) — context | R, L | Mathematics → Statistics (empty) plus Linear Algebra prerequisite; no empty route exposed. |
| `multivariable-calculus` · Multivariable Calculus | Mathematical foundations | Calculus: [Partial derivatives](/calculus/#topic-partials) — canonical | R | Mathematics → Calculus (partial; Partial derivatives link). |
| `differential-equations` · Differential Equations | Mathematical foundations | Calculus: [Differential equations](/calculus/#topic-odes) — canonical | R | Mathematics → Calculus (partial; Differential equations lesson link). |
| `number-theory` · Number Theory | Mathematical foundations | — | R | Mathematics → Number Theory (planned; not a usable course). |
| `optimization` · Optimization | Mathematical foundations | Calculus: [Partial derivatives](/calculus/#topic-partials) — context<br>Calculus: [Applications of derivatives](/calculus/#topic-applications) — context<br>Linear Algebra: [Matrix algebra](/linear-algebra/?lesson=matrix-algebra) — context | R | Mathematics → Optimization (planned); Calculus and Linear Algebra links are prerequisite/context only. |
| `mathematical-modelling` · Mathematical Modelling | Mathematical foundations | Calculus: [Applications of derivatives](/calculus/#topic-applications) — context<br>Calculus: [Partial derivatives](/calculus/#topic-partials) — context | R, L | General Mathematics/Applied Mathematics; existing Calculus links are supporting foundations. No course is retired. |
| `python` · Python | Computational foundations | — | R | Computational foundations; no Mathematics transfer. |
| `scientific-python` · NumPy, Pandas & SciPy | Computational foundations | Linear Algebra: [Matrix algebra](/linear-algebra/?lesson=matrix-algebra) — context<br>Statistics: Statistics · Mean module (no route; empty) — canonical | R | Computational methods; Linear Algebra is a contextual prerequisite link. |
| `cpp` · C++ | Computational foundations | — | R | Computing foundations; no Mathematics transfer. |
| `data-structures-algorithms` · Data Structures & Algorithms | Computational foundations | — | R | Computing foundations; no Mathematics transfer. |
| `competitive-programming` · Competitive Programming | Computational foundations | — | R | Computing practice; no Mathematics transfer. |
| `trading-systems-engineering` · Trading Systems & Engineering | Computational foundations | — | R, L | Quant-specific implementation; retain in Quant Trading. |
| `numerical-methods` · Numerical Methods | Computational foundations | Linear Algebra: [Linear systems](/linear-algebra/?lesson=linear-systems) — context<br>Calculus: [Definite and indefinite integrals](/calculus/#topic-integrals) — context | R, L, S | Mathematics → Numerical Analysis is planned; available Calculus/Linear Algebra links are prerequisites only. |
| `stochastic-processes` · Stochastic Processes | Quantitative research | Probability: [Markov chains](/probability/?lesson=markov) — context<br>Probability: [Poisson processes](/probability/?lesson=poisson-processes) — context | C, R, L, S | Probability has published Markov/Poisson/Martingale foundations; Quant's complete finance-oriented course remains until lesson-level content split is reviewed. |
| `regression` · Regression | Quantitative research | Statistics: Statistics · Mean module (no route; empty) — canonical<br>Linear Algebra: [Linear systems](/linear-algebra/?lesson=linear-systems) — context | R | Mathematics → Statistics is empty; Linear Algebra is a prerequisite link. Keep Quant material. |
| `hypothesis-testing` · Hypothesis Testing | Quantitative research | Statistics: Statistics · Mean module (no route; empty) — canonical | R, L | Mathematics → Statistics is empty; no route to empty content. |
| `time-series` · Time-Series Analysis | Quantitative research | Statistics: Statistics · Mean module (no route; empty) — canonical<br>Probability: [Markov chains](/probability/?lesson=markov) — context | R | Mathematics → Statistics is empty; Probability Markov lesson is contextual only. |
| `econometrics` · Econometrics | Quantitative research | Statistics: Statistics · Mean module (no route; empty) — canonical<br>Linear Algebra: [Matrix algebra](/linear-algebra/?lesson=matrix-algebra) — context | R, L | Mathematics → Statistics is empty; Linear Algebra is contextual only. Finance applications stay in Quant. |
| `stochastic-modelling` · Stochastic Modelling | Quantitative research | Probability: [Poisson processes](/probability/?lesson=poisson-processes) — context<br>Probability: [Probability distributions](/probability/?lesson=distributions) — context | R, L, S | Stochastic Modelling/Processes Mathematics destination is not yet a published independent course; Probability foundations are contextual. |
| `monte-carlo-methods` · Monte Carlo Methods & Simulation | Quantitative research | Probability: [Monte Carlo simulation](/probability/?lesson=monte-carlo) — canonical<br>Statistics: Statistics · Mean module (no route; empty) — context | R, L, S | Probability has a published Monte Carlo lesson; Statistics is empty. Retain Quant simulations and financial applications. |
| `bayesian-statistics` · Bayesian Statistics | Quantitative research | Probability: [Bayesian inference](/probability/?lesson=bayesian-inference) — canonical<br>Statistics: Statistics · Mean module (no route; empty) — context | R | Probability has published Bayesian inference; Statistics destination remains empty. |
| `statistical-learning` · Statistical Learning & Machine Learning | Quantitative research | Statistics: Statistics · Mean module (no route; empty) — context<br>Linear Algebra: [Matrix algebra](/linear-algebra/?lesson=matrix-algebra) — context<br>Calculus: [Partial derivatives](/calculus/#topic-partials) — context | R | Statistics is empty; Linear Algebra/optimisation links are prerequisites. Keep modelling/application content. |
| `stochastic-calculus` · Stochastic Calculus | Quantitative research | Probability: [Poisson processes](/probability/?lesson=poisson-processes) — context<br>Calculus: [Derivatives](/calculus/#topic-derivatives) — context<br>Probability: [Martingales](/probability/?lesson=martingales) — context | R, L | No dedicated Mathematics stochastic-calculus course is published; Probability/Calculus links are prerequisite context. |
| `volatility-modelling` · Volatility Modelling | Quantitative research | Statistics: Statistics · Mean module (no route; empty) — canonical<br>Probability: [Markov chains](/probability/?lesson=markov) — context | R, L, S | Statistics is empty; Probability/Markov foundations are contextual. Retain volatility models. |
| `factor-models-alpha` · Factor Models & Alpha Research | Quantitative research | Linear Algebra: [Matrix algebra](/linear-algebra/?lesson=matrix-algebra) — canonical<br>Statistics: Statistics · Mean module (no route; empty) — canonical | R, L | Linear Algebra provides matrix foundations; statistics destination is empty. Alpha/factor research remains Quant. |
| `financial-machine-learning` · Financial Machine Learning | Quantitative research | Statistics: Statistics · Mean module (no route; empty) — context<br>Linear Algebra: [Matrix algebra](/linear-algebra/?lesson=matrix-algebra) — context<br>Calculus: [Partial derivatives](/calculus/#topic-partials) — context | R, L | Quant application; Statistics is empty and LA is a prerequisite. Keep financial ML content. |
| `financial-markets` · Financial Markets & Instruments | Financial applications | — | R, L | Finance application; retain in Quant Trading. |
| `indian-markets-regulation` · Indian Markets & Regulation | Financial applications | — | R, L | Jurisdiction-specific finance; retain in Quant Trading. |
| `market-microstructure` · Market Microstructure | Financial applications | Game Theory: Game Theory workspace (no route; empty) — canonical<br>Probability: [Conditional probability](/probability/?lesson=conditional) — canonical | R, L, S | Finance application; Probability foundation linked; Game Theory course is empty. |
| `options-derivatives` · Options & Derivatives | Financial applications | Calculus: [Derivatives](/calculus/#topic-derivatives) — canonical<br>Probability: [Expectation and variance](/probability/?lesson=expectation-variance) — canonical<br>Probability: [Markov chains](/probability/?lesson=markov) — context | C, R, L, S | Finance-specific pricing and hedging. Link Calculus/Probability foundations; retain the course. |
| `fixed-income` · Fixed Income & Interest Rates | Financial applications | Calculus: [Derivatives](/calculus/#topic-derivatives) — canonical | N, R, L, S | Finance-specific instruments, yield and risk. Link derivatives; retain the course. |
| `market-making` · Market Making | Financial applications | Probability: [Conditional probability](/probability/?lesson=conditional) — canonical<br>Game Theory: Game Theory workspace (no route; empty) — canonical | C, N, R, L, S | Trading strategy and market-design application. Probability linked; Game Theory empty. |
| `execution-transaction-costs` · Execution & Transaction Costs | Financial applications | Calculus: [Partial derivatives](/calculus/#topic-partials) — context<br>Calculus: [Derivatives](/calculus/#topic-derivatives) — context | N, R, L, S | Execution application. Optimisation/Calculus links are prerequisites only. |
| `portfolio-optimization` · Portfolio Optimization | Financial applications | Linear Algebra: [Matrix algebra](/linear-algebra/?lesson=matrix-algebra) — canonical<br>Calculus: [Partial derivatives](/calculus/#topic-partials) — context<br>Statistics: Statistics · Mean module (no route; empty) — canonical | N, R, L, S | Portfolio application. Linear Algebra is a partial foundation; Statistics and Optimization are not yet ready. |
| `position-sizing-kelly` · Position Sizing & Kelly Criterion | Financial applications | Probability: [Expectation and variance](/probability/?lesson=expectation-variance) — canonical<br>Calculus: [Derivatives](/calculus/#topic-derivatives) — canonical | C, N, R, L, S | Finance application of expectation and optimisation; retain the complete course. |
| `backtesting` · Backtesting | Financial applications | Statistics: Statistics · Mean module (no route; empty) — canonical | N, R, L | Financial strategy evaluation; Statistics destination is empty. Retain. |
| `risk-management` · Risk Management | Financial applications | Probability: [Probability distributions](/probability/?lesson=distributions) — canonical<br>Statistics: Statistics · Mean module (no route; empty) — canonical | N, R, L, S | Financial risk application; Probability published and Statistics empty. |
| `quant-interview-prep` · Quant Interview Preparation | Career readiness | Probability: [Counting](/probability/?lesson=counting) — canonical<br>Logical Reasoning: [Logical Reasoning archive](/logical-reasoning/studies) — recommended | N, R, L | Interdisciplinary interview practice; Probability published and Logical Reasoning recommended. |
| `quant-careers-applications` · Quant Careers & Applications | Career readiness | — | N, R, L | Career application; no Mathematics transfer. |

## Reference implementation in this tranche

- Quant topic registrations now expose stable `ownerDisciplineId` + `canonicalContentId` references with a declared purpose (`canonical`, `contextual` or `recommended`), learner-facing label and usage note.
- The generated Studies catalogue has a topic-indexed reference projection for all 48 topics (71 references across 39 topics). The reference consumer resolves its route and readiness from existing registrations and the academic taxonomy.
- Probability and Linear Algebra lesson references carry query deep links. Calculus publishes its 13 actual lesson IDs from a single metadata list used by both the page and the shared registration.
- Statistics remains `empty`; Game Theory is `partial`: five authored topics across two stages with worked lessons and checkpoints. Statistics produces no route while empty; Game Theory links to its partial published curriculum.
- Existing Quant topic IDs, curricula, notes, resources, labs and solutions are retained. The Math panel now links to exact lessons where a destination is actually published and describes partial/empty states rather than presenting an empty shell as usable learning content.

## Outstanding migration work

1. Compare each of the seven complete Quant curriculum modules with the canonical Mathematics lesson set at lesson/subsection level. Split general theory from finance-specific examples; do not retire a Quant lesson until equivalent published academic content and direct routes have been verified.
2. Statistics requires substantive curriculum before Quant statistical theory can be retired. Game Theory remains empty pending source material/authoring direction.
3. Real Analysis, Number Theory, Optimization and Numerical Analysis are planned destinations; Stochastic Modelling/Stochastic Calculus do not yet have a complete standalone academic destination. Preserve Quant material.
4. Verify every deep link in the affected Mathematics and Quant user journeys after the feature build, then verify on the Cloudflare deployment.
5. Retain compatibility for every current Quant topic ID and preserve resource URLs, labels and usage notes. No user progress migration is included.

## Reuse decision

**Borrow** the existing shared Studies reference contract (`StudyContentReference`, `resolveStudyContentReference`), current discipline registrations, taxonomy-backed readiness index and generated catalogue. No parallel reference format, subject registry, progress store or new dependency was introduced. The Mathematics lesson inventories remain owned by their existing source projects.

## Validation plan

- Quant topic, resource, lab, solution, notes and curriculum contract tests.
- Shared Studies registration/reference resolution and taxonomy integrity.
- Generated catalogue freshness and cross-section curriculum-integrity report.
- Probability, Linear Algebra and Calculus builds/regressions.
- Direct link acceptance on desktop/mobile; light/dark UI review; production Cloudflare route verification.

**Current verification state:** code has been committed to the feature branch; CI and runtime link validation are pending. This document does not claim the issue is complete.
