# Quant Trading ↔ Mathematics migration matrix

**Status:** stable-reference tranche integrated with HFT trader career pathway in combined successor PR #516; visual acceptance pending, 2026-12-15  
**Taxonomy update (2026-12-19):** Game Theory is classified in the separate Games & Strategy learning-domain directory. Its route, registration, content and learner IDs are preserved; Mathematics no longer lists it as one of its nine-branch subjects. The cross-references below remain valid because they point to the existing Game Theory learning domain.
**Integration base:** `main` at `4556736383817d8738e14c28aab7c5eeb81dde54`  
**Integration branch:** `integration/quant-career-and-math-current-main-20261215`  
**Scope:** original issue [#422](https://github.com/guiltythreee/Limitless/issues/422), delivered with HFT career-track successor [PR #516](https://github.com/guiltythreee/Limitless/pull/516)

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
| `calculus` · Single-variable Calculus | Mathematical foundations | Calculus: [Limits](/calculus/#topic-limits), [Continuity](/calculus/#topic-continuity), [Derivatives](/calculus/#topic-derivatives), [Applications](/calculus/#topic-applications), [Taylor series](/calculus/#topic-taylor), [Integrals](/calculus/#topic-integrals), [Improper integrals](/calculus/#topic-int-apps), [Sequences](/calculus/#topic-sequences) — canonical | C, R | Eight exact lesson links cover the general-calculus overlap. Quant retains financial sensitivities, pricing and Gaussian-integral applications pending the future content split. |
| `linear-algebra` · Linear Algebra | Mathematical foundations | Linear Algebra: [Vectors](/linear-algebra/?lesson=vectors-linear-combinations), [Linear systems](/linear-algebra/?lesson=linear-systems), [Row reduction](/linear-algebra/?lesson=row-reduction-solution-sets), [Matrix algebra](/linear-algebra/?lesson=matrix-algebra), [Inverses](/linear-algebra/?lesson=inverses), [LU factorisation](/linear-algebra/?lesson=lu-elementary) — canonical | C, R | All six published lesson IDs are linked directly. Orthogonal projections, eigenstructure, positive-definite covariance and SVD/PCA remain Quant-side coverage gaps. |
| `real-analysis` · Real Analysis | Mathematical foundations | Calculus: [Functions and limits](/calculus/#topic-limits) — context | C, R, L | Mathematics → Real Analysis (planned). Calculus limits are a prerequisite link, not a substitute; keep Quant module. |
| `probability` · Probability | Mathematical foundations | Probability: [Conditional probability](/probability/?lesson=conditional) — canonical | R | Mathematics → Probability (published); existing deep links reused. |
| `combinatorics` · Combinatorics | Mathematical foundations | Probability: [Counting](/probability/?lesson=counting) — canonical | R | Mathematics → Probability (published Counting lesson). |
| `game-theory` · Game Theory & Decision-Making | Strategic games and decision-making | Game Theory: [Game Theory workspace](/game-theory/) — canonical | R, L | Games & Strategy → Game Theory (partial; five topics across two stages with lessons and checkpoints). Mathematical probability and optimisation foundations remain in Mathematics. |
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
| `market-microstructure` · Market Microstructure | Financial applications | Game Theory: [Game Theory workspace](/game-theory/) — canonical<br>Probability: [Conditional probability](/probability/?lesson=conditional) — canonical | R, L, S | Finance application; Probability and Game Theory foundations are linked; adverse-selection models remain Quant. |
| `options-derivatives` · Options & Derivatives | Financial applications | Calculus: [Derivatives](/calculus/#topic-derivatives) — canonical<br>Probability: [Expectation and variance](/probability/?lesson=expectation-variance) — canonical<br>Probability: [Markov chains](/probability/?lesson=markov) — context | C, R, L, S | Finance-specific pricing and hedging. Link Calculus/Probability foundations; retain the course. |
| `fixed-income` · Fixed Income & Interest Rates | Financial applications | Calculus: [Derivatives](/calculus/#topic-derivatives) — canonical | N, R, L, S | Finance-specific instruments, yield and risk. Link derivatives; retain the course. |
| `market-making` · Market Making | Financial applications | Probability: [Conditional probability](/probability/?lesson=conditional) — canonical<br>Game Theory: [Game Theory workspace](/game-theory/) — canonical (partial) | C, N, R, L, S | Trading strategy and market-design application. Probability and Game Theory foundations are linked; market-making models remain Quant. |
| `execution-transaction-costs` · Execution & Transaction Costs | Financial applications | Calculus: [Partial derivatives](/calculus/#topic-partials) — context<br>Calculus: [Derivatives](/calculus/#topic-derivatives) — context | N, R, L, S | Execution application. Optimisation/Calculus links are prerequisites only. |
| `portfolio-optimization` · Portfolio Optimization | Financial applications | Linear Algebra: [Matrix algebra](/linear-algebra/?lesson=matrix-algebra) — canonical<br>Calculus: [Partial derivatives](/calculus/#topic-partials) — context<br>Statistics: Statistics · Mean module (no route; empty) — canonical | N, R, L, S | Portfolio application. Linear Algebra is a partial foundation; Statistics and Optimization are not yet ready. |
| `position-sizing-kelly` · Position Sizing & Kelly Criterion | Financial applications | Probability: [Expectation and variance](/probability/?lesson=expectation-variance) — canonical<br>Calculus: [Derivatives](/calculus/#topic-derivatives) — canonical | C, N, R, L, S | Finance application of expectation and optimisation; retain the complete course. |
| `backtesting` · Backtesting | Financial applications | Statistics: Statistics · Mean module (no route; empty) — canonical | N, R, L | Financial strategy evaluation; Statistics destination is empty. Retain. |
| `risk-management` · Risk Management | Financial applications | Probability: [Probability distributions](/probability/?lesson=distributions) — canonical<br>Statistics: Statistics · Mean module (no route; empty) — canonical | N, R, L, S | Financial risk application; Probability published and Statistics empty. |
| `quant-interview-prep` · Quant Interview Preparation | Career readiness | Probability: [Counting](/probability/?lesson=counting) — canonical<br>Logical Reasoning: [Logical Reasoning archive](/logical-reasoning/studies) — recommended | N, R, L | Interdisciplinary interview practice; Probability published and Logical Reasoning recommended. |
| `quant-careers-applications` · Quant Careers & Applications | Career readiness | — | N, R, L | Career application; no Mathematics transfer. |

## Reference implementation in this tranche

- Quant topic registrations now expose stable `ownerDisciplineId` + `canonicalContentId` references with a declared purpose (`canonical`, `contextual` or `recommended`), learner-facing label and usage note.
- The generated Studies catalogue has a topic-indexed reference projection for all 48 topics (83 references across 39 topics). The reference consumer resolves its route and readiness from existing registrations and the academic taxonomy.
- Probability and Linear Algebra lesson references carry query deep links. Calculus publishes its 13 actual lesson IDs from a single metadata list used by both the page and the shared registration.
- Statistics remains `empty`; Game Theory is `partial`: five authored topics across two stages with worked lessons and checkpoints. Statistics produces no route while empty; Game Theory links to its partial published curriculum.
- Existing Quant topic IDs, curricula, notes, resources, labs and solutions are retained. The Math panel now links to exact lessons where a destination is actually published and describes partial/empty states rather than presenting an empty shell as usable learning content.

## Outstanding migration work

1. Compare each of the seven complete Quant curriculum modules with the canonical Mathematics lesson set at lesson/subsection level. Split general theory from finance-specific examples; do not retire a Quant lesson until equivalent published academic content and direct routes have been verified.
2. Statistics requires substantive curriculum before Quant statistical theory can be retired. Game Theory has five authored topics; retain partial readiness and expand only after coverage review.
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

**Current verification state (2026-12-15):** exact PR code head `f8ba9e8656dea567d2d8933bd0aeb8e33db435fe` passed all relevant GitHub Actions checks: the 48-topic Quant contract and grouped canonical-reference tests; shared Studies/reference tests; taxonomy/generated-directory and learner-facing curriculum boundary checks; generated catalogue freshness; content registry/routes and Studies/navigation interoperability; Probability and Linear Algebra builds; and affected shared, Bookkeys and Metallurgy regressions. The cross-section curriculum-integrity audit is **advisories** with **0 errors, 35 warnings and 0 exact duplicate candidates**. It checked 140 unique resource URLs: 146 resource link instances were reachable, 22 were blocked/unconfirmed and none were classified unreachable. The RBI market-risk guidance link remains unchanged: its automated probe returned HTTP 418, now treated as inconclusive/blocked rather than a dead resource; the official RBI page remains discoverable. Cloudflare preview for the product UI snapshot is `https://d3fa94d4-limitless.beyondthelimits.workers.dev`. Direct desktop/mobile, light/dark and link-interaction acceptance remains unverified because the preview could not be opened through the available browser context; production verification remains post-merge. This is a verified first tranche, not completion of issue #422.

## Lesson-level audit of the seven full Quant curricula

This is a source-title comparison, not permission to delete or hide the Quant lessons. The course files were read at source and compared to the actual registered academic lesson IDs, not merely taxonomy labels. The assessment distinguishes **equivalent general teaching**, **partial prerequisite overlap**, and **no published destination**.

### 1. Single-variable Calculus — seven lessons

| Quant source lesson | Existing Calculus destination | Assessment and action |
|---|---|---|
| Functions, limits and continuity | `limits`, `continuity` | General foundations have matching published lessons. Quant examples about compounding and financial rates are context. Candidate for a future contextual bridge after route acceptance. |
| The derivative: definition and rules | `derivatives` | General derivative definitions/rules have a published owner. Sensitivity and pricing examples remain Quant. |
| Using derivatives: optimisation, linearisation and convexity | `applications` | General optimisation/linearisation overlap is published. Strategy and pricing objectives remain Quant. |
| Taylor series and approximation | `taylor` | General series/approximation foundations are published. Financial return approximations remain Quant. |
| Integration: accumulation and the fundamental theorem | `integrals` | General integration foundations are published. Density expectations and pricing applications remain Quant. |
| Improper integrals and the Gaussian integral | `int-apps` (with `integrals` as prerequisite) | Published improper-integral coverage is the closest owner. Verify the exact Gaussian-integral derivation before retiring that part; do not infer equivalence from the title alone. |
| Sequences, series and convergence | `sequences` | General sequence/series foundations are published. Finance-specific perpetuity examples remain Quant. |

**Disposition:** the strongest transfer candidate. The Mathematics reader publishes all 13 declared lessons and now exposes stable lesson links. The Quant project (numerical calculus toolkit), finance examples and checkpoint remain in place. No Quant lesson is removed in this tranche.

### 2. Linear Algebra — eight lessons

| Quant source lesson | Existing Linear Algebra destination | Assessment and action |
|---|---|---|
| Vectors, dot products and geometry | `vectors-linear-combinations` | Published coverage includes vectors, span, dot product, length and perpendicularity. General foundation overlaps; retain quantitative examples in Quant. |
| Matrices and linear maps | `matrix-algebra` | Published matrix multiplication, transpose and composition; inspect the linear-map explanation before treating the whole lesson as equivalent. |
| Linear systems, elimination, determinants and inverses | `linear-systems`, `row-reduction-solution-sets`, `inverses` | Published coverage matches systems, row reduction and invertibility. Determinants are not evidenced by these six registered lessons; keep that portion in Quant until the owner covers it. |
| Vector spaces: independence, basis, rank and null space | `vectors-linear-combinations` (span only) | Partial overlap only. Independence, basis, rank and null-space coverage is not complete in the currently published six lessons. |
| Orthogonality, projection and least squares | None | Not yet a published Linear Algebra lesson. Keep the complete Quant lesson. |
| Eigenvalues and eigenvectors | None | Not yet a published Linear Algebra lesson. Keep the complete Quant lesson. |
| Symmetric matrices, positive definiteness and covariance | None | Not yet a published Linear Algebra lesson. Keep the complete Quant lesson. |
| Singular values and principal component analysis | None | Not yet a published Linear Algebra lesson. Keep the complete Quant lesson. |

**Disposition:** three lessons have substantial published overlap, but the remaining five are partial/uncovered. The Mathematics source currently publishes six lessons (sequences 09 and 08); do not retire the eight-lesson Quant course. Its Python/NumPy project and checkpoint remain Quant.

### 3. Real Analysis — seven lessons

| Quant source lesson | Existing Mathematics destination | Assessment and action |
|---|---|---|
| The real numbers and how to prove things | None | Real Analysis is planned; no published rigorous foundations course exists. |
| Sequences and limits | Calculus `limits` | Introductory overlap only; not equivalent to a rigorous real-analysis treatment of convergence. |
| Series and convergence tests | Calculus `sequences` | Introductory overlap only; no published rigorous proof-based Real Analysis course. |
| Continuity | Calculus `continuity` | General continuity concepts overlap; epsilon-delta and rigorous theorem treatment are not established as equivalent. |
| Differentiation, the mean value theorem and Taylor's theorem | Calculus `derivatives`, `taylor` | The computational/foundational layer exists; rigorous proof depth and theorem development are not demonstrated as equivalent. |
| The Riemann integral and why we need more | Calculus `integrals` | Introductory integral overlap; no published measure/integration foundation equivalent to Real Analysis. |
| Sequences of functions, uniform convergence and swapping limits | None | No published equivalent. |

**Disposition:** no lesson-level transfer is approved. Calculus links are prerequisites, not replacements for Real Analysis. Keep the full Quant course, project and checkpoint until a substantive Real Analysis owner is published and reviewed.

### 4. Stochastic Processes — six lessons

| Quant source lesson | Existing Probability destination | Assessment and action |
|---|---|---|
| Random walks and gambler's ruin | `random-walks` | Probability already publishes general random-walk and gambler's-ruin theory. Quant's capital-survival framing and simulations remain applications. |
| Markov chains | `markov-chain-analysis` (and foundational `markov`) | General chains, stationary behaviour and hitting/absorption are published. Quant regime examples remain. |
| Martingales and stopping times | `martingales` | General martingale/stopping-time foundations are published. Trading optional-stopping interpretation remains Quant. |
| Poisson processes and arrivals | `poisson-processes` | General counting/arrival-process foundations are published. Order-flow and trade-arrival applications remain Quant. |
| Brownian motion and diffusion | No exact published Probability lesson | Brownian motion/diffusion is used in Quant material, but a matching canonical Mathematics course lesson is not in the current registered Probability lesson set. Keep it. |
| Stationarity, autocorrelation and ergodicity | No exact published Probability/Statistics lesson | Probability has Markov and limit-theorem foundations; Statistics is empty. These do not substitute for a dedicated time-series/stationarity lesson. Keep it. |

**Disposition:** four of six lessons have a substantive Probability owner or strong exact coverage. Brownian motion/diffusion and time-series stationarity remain gaps. Quant's full stochastic module and simulation project stay available; map/transfer only after checking every proof, worked example and exercise.

### 5. Market Making — six lessons

| Quant source lesson | Academic foundation, if any | Assessment and action |
|---|---|---|
| Quotes, spread and edge | None | Trading venue, quote and spread mechanics are domain-specific. Keep in Quant. |
| Fair value of random payoffs | Probability `expectation-variance`, `conditional-expectation` | General expectation/conditioning is published; fair-value interpretation and quoting remain Quant. |
| Adverse selection: a trade is information | Probability `conditional-independence`, `total-probability` | Bayes/conditioning foundations are published; Glosten–Milgrom and adverse-selection models remain Quant. Game Theory has a partial published route and covers strategic-game foundations; market-making-specific adverse-selection models remain Quant. |
| Learning from the order flow | Probability `martingales`, `conditional-expectation` | General martingale and conditional-expectation foundations are available; trade-by-trade order-flow updates remain Quant. |
| Inventory risk and the reservation price | None | Inventory control and reservation-price models are market-making applications. Keep in Quant. |
| Choosing the spread and measuring performance | None | Fill intensity, markouts, queue position and P&L attribution are trading-specific. Keep in Quant. |

**Disposition:** retain the entire course and its market-maker simulation project. The academic references support prerequisites only; no Market Making lesson is a candidate for wholesale transfer.

### 6. Options & Derivatives — six lessons

| Quant source lesson | Academic foundation, if any | Assessment and action |
|---|---|---|
| Forwards, options and payoffs | None | Contract mechanics and payoff structures are finance-specific. Keep in Quant. |
| No-arbitrage and put–call parity | None | No general academic option-pricing destination is currently published. Keep in Quant. |
| Binomial trees and replication | Probability `discrete-distributions` (prerequisite only) | Discrete probability is a foundation, not an equivalent lesson on replication or risk-neutral pricing. Keep in Quant. |
| The Black–Scholes formula | Calculus `derivatives`/`taylor`; Probability continuous-distribution foundations | These are mathematical prerequisites, not Black–Scholes/PDE/Brownian coverage. No equivalent published destination. |
| The Greeks and hedging | Calculus `derivatives`, `applications` | General differentiation is published; Greeks, hedging and risk attribution remain Quant. |
| Volatility: implied, realised and the P&L of hedging | Probability `continuous-rv`/`discrete-distributions` (prerequisites); Statistics empty | No complete Statistics/volatility curriculum is published. Keep the lesson and its hedging applications in Quant. |

**Disposition:** the six lessons, options pricing/hedging project and checkpoint remain Quant. Do not treat links to Calculus or Probability as a transfer of finance-specific pricing theory.

### 7. Position Sizing & Kelly Criterion — six lessons

| Quant source lesson | Academic foundation, if any | Assessment and action |
|---|---|---|
| The Kelly criterion for a discrete bet | Probability `discrete-distributions`, `expectation-variance` | Distribution and expectation foundations are published; the growth-optimal staking rule and trading context remain Quant. |
| Kelly for returns and trading assets | Probability `expectation-variance`; Calculus `derivatives` | General expectation/variance and differentiation support the derivation; portfolio leverage and asset applications remain Quant. |
| Fractional Kelly and estimation error | Probability `likelihood-estimation`, `confidence-hypothesis-tests`; Statistics empty | Inference foundations exist in Probability, but estimation-risk policy/fractional-Kelly application remains Quant. |
| Volatility targeting and risk budgeting | Probability `expectation-variance`, `continuous-rv` | General moments/distribution foundations are published; volatility targeting and portfolio risk budgets remain Quant. |
| Measuring performance: Sharpe, drawdown and their errors | Probability `limit-theorems-deep`, `confidence-hypothesis-tests`; Statistics empty | Sampling uncertainty foundations exist; no complete canonical Statistics course is published. Keep the performance-measurement lesson in Quant. |
| Allocating capital across strategies | Probability `joint-distributions`; Linear Algebra `matrix-algebra` (foundation only) | Covariance/matrix foundations are available; multi-strategy capital allocation remains Quant. |

**Disposition:** retain all six lessons, the position-sizing laboratory and checkpoint. Academic references are prerequisites only; do not delete course content while Statistics and higher Linear Algebra coverage remain incomplete.

## Lesson-level audit conclusion

- Calculus is the only full Quant course with a clear published Mathematics counterpart for nearly every lesson; a future split can move only the general teaching and must retain quantitative finance examples, the numerical project and relevant practice.
- Linear Algebra has three substantial matches and five lessons with partial or no published coverage; retain the full Quant course.
- Real Analysis has no equivalent published Mathematics course; Calculus links are prerequisites only.
- Stochastic Processes has four strong Probability matches, but Brownian motion/diffusion and stationarity/autocorrelation remain uncovered; retain the module until a detailed split is reviewed.
- Market Making, Options & Derivatives, and Position Sizing & Kelly are finance/application curricula. Their general Probability/Calculus links are supporting foundations, not equivalent replacements.
- No full Quant module, lesson, project, checkpoint, lab, solution, resource, note, or progress key is retired by this audit. The migration PR may change that only with a separately reviewed transfer record and verified learner routes.


## Combined current-main integration checkpoint — 15 December 2026

The stable Mathematics references and HFT career pathway now coexist in [PR #516](https://github.com/guiltythreee/Limitless/pull/516). The current Quant Trading renderer consumes the same generated `LIMITLESS_STUDY_CONTENT_REFERENCES.quantTrading` projection and renders grouped owner/lesson links with role badges and usage notes. This was combined with the HFT career route without replacing the 48-topic library or the discipline-owned course modules.

The exact integration commit `e4d030ce979c378138bdef59a34784537e834196` passed Content Processing Engine, P6/cloud-sync, Probability, Logical Reasoning, Statistics, Linear Algebra, Metallurgy, shared study engine, Bookkeys, site navigation and search checks. See the successor PR for exact run links. No learner content/progress was deleted or migrated. Direct preview visual/link acceptance is still required; production remains on main `4556736383817d8738e14c28aab7c5eeb81dde54`.
