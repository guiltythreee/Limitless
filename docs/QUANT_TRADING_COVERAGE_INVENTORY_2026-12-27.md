# Quant Trading coverage inventory — 2026-12-27

**Scope:** internal catalogue inventory of the Quant Trading programme at the current PR #1621 branch head. This records what files and authored module structures exist; it is not a subject-matter certification, a learner-facing roadmap, or a claim that every listed topic is complete.

**Branch:** `quant/options-volatility-surface-20261227`  
**PR:** [#1621](https://github.com/guiltythreee/Limitless/pull/1621)  
**Inventory basis:** `quant-trading/curriculum.mjs`, the fifteen imported curriculum modules, `topics.mjs`, and the corresponding lab/solution registry.

## 1. Authored course modules already present

These are more than catalogue labels: each module contains a sequence of lessons and a project/checkpoint section. Presence does not imply that every lesson has passed an independent subject-matter audit.

| Module | Authored lesson coverage | Existing practical/assessment structure | Inventory judgement |
|---|---|---|---|
| Statistics for quantitative strategy research | 6 lessons: returns and samples; estimation and sampling uncertainty; tests and effect sizes; multiple testing and selection bias; regression/time-series diagnostics; chronological validation and backtest integrity | Research project and checkpoint | Substantially covered as an applied statistics course |
| Market microstructure and execution | 6 lessons: limit order book; matching and priority; order-flow imbalance; queue position/fills/adverse selection; inventory and quote skew; execution costs | Deterministic order-book/quote simulator project and checkpoint | Substantially covered; do not label the entire area “not yet developed” |
| Options and derivatives | 7 lessons: forwards/options payoffs; no-arbitrage/parity; binomial replication; Black–Scholes; Greeks/hedging; implied/realised volatility and hedge P&L; volatility surfaces/calibration/static-arbitrage controls | Pricing/hedging toolkit project and checkpoint | Substantially covered in the current course |
| Stochastic processes | 6 lessons: random walks; Markov chains; martingales/stopping times; Poisson arrivals; Brownian motion/diffusion; stationarity/autocorrelation/ergodicity | Process simulation project and checkpoint | Substantially covered at introductory/applied course level |
| Position sizing and Kelly | 6 lessons: discrete Kelly; Kelly for returns; fractional Kelly/estimation error; volatility targeting/risk budgets; performance measurement; capital allocation | Position-sizing laboratory and checkpoint | Substantially covered, but not a complete portfolio/risk curriculum |
| Market making | 7 lessons: quotes/spread; fair value; adverse selection; order flow; inventory/reservation price; spread/performance; options market making | Market-maker simulation project and checkpoint; supplemental labs | Substantially covered, with the options lesson recently added |
| Python for quantitative research | 6 lessons: Python research tools; NumPy; Pandas/time-indexed data; data integrity/leakage; tests/reproducibility; event-driven experiments | Reproducible data-pipeline project and checkpoint | Substantially covered as a programming/research-tools course |
| Quantitative interview preparation | 6 lessons: problem-solving method; counting/conditional probability; expected value/risk; market-making games; coding rounds; research walkthroughs | Mock-interview project and checkpoint | Substantially covered as interview preparation |
| Fixed income | 6 lessons: cash-flow conventions; discount curves/bootstrapping; forwards/swaps; duration/convexity; key-rate risk; Vasicek/CIR limits | 30 exercises, curve-construction project and checkpoint; original note/lab retained | Authored foundations course; not comprehensive coverage of all rate/credit products or live conventions |
| Numerical methods for financial computation | 6 lessons: calibration roots; valuation quadrature; tree convergence; finite-difference PDEs; sensitivities/error budgets; validation | Worked examples, 36 exercises, numerical valuation audit project and checkpoint; original numerical lab retained | Authored finance-specific numerical course; general numerical analysis remains in Mathematics |
| Monte Carlo methods for financial models | 6 lessons: estimators; uncertainty/convergence; variance reduction; importance sampling/stratification; quasi-Monte Carlo; MCMC diagnostics | Worked examples, 36 exercises, estimator-comparison project and checkpoint; original variance-reduction lab retained | Authored finance-specific simulation course; general probability/statistics remain in Mathematics |
| Portfolio optimisation and portfolio risk | 6 lessons: portfolio covariance; mean–variance constraints; covariance estimation/shrinkage; robust allocation/turnover; VaR/ES/drawdown; factor attribution/stress testing | 18 worked examples, 36 tagged exercises with hints and misconception feedback, estimation-and-risk audit project and checkpoint; existing portfolio lab/notes retained | Authored finance-specific course; general optimisation, statistics and linear algebra remain in Mathematics |
| Econometrics for financial research | 6 lessons: regression specification; HAC inference; unit roots/cointegration; ARCH/GARCH; panel/factor regressions; IV, event studies and forecast evaluation | 18 worked examples, 36 tagged exercises with hints and misconception feedback, synthetic econometrics audit project and checkpoint; existing spurious-regression/cointegration lab retained | Authored finance-specific econometrics course; general statistics and stochastic-process foundations remain in Mathematics/Quant foundations |
| Factor Models and Systematic Research | 6 lessons: factor identification and risk premia; point-in-time signal construction; IC/sorts/decay; factor regressions and Fama–MacBeth; neutralisation/multiple testing; reproducible validation | 18 worked examples, 48 tagged exercises with progressive hints and misconception feedback, synthetic factor-research audit project and checkpoint | Authored systematic-research course; deeper verified datasets and specialised factor families remain enrichment areas |\n| Execution algorithms and transaction-cost analysis | 6 lessons: implementation shortfall and benchmarks; spread/temporary/permanent impact; TWAP/VWAP/participation schedules; Almgren–Chriss risk-cost optimisation; child-order fill uncertainty and markout; TCA and chronological validation | 18 worked examples, 36 tagged exercises with progressive hints and misconception feedback, synthetic execution/TCA audit project and checkpoint; existing impact-and-schedule lab retained | Authored execution course; venue-specific empirical calibration and independently verified datasets remain enrichment gaps |

## 2. Important corrections to the earlier gap list

The earlier status summary understated existing coverage. These subjects are **not wholly missing**:

- **Market microstructure:** already has a six-lesson course covering books, matching, priority, partial fills, imbalance, queue position, adverse selection, inventory and execution costs.
- **Fill behaviour and adverse selection:** already appear in the microstructure and market-making lessons. The new options-fill lab adds a distinct options-specific synthetic example; it is not the first treatment of fills.
- **Statistical inference:** the applied Statistics module already covers estimation, uncertainty, confidence intervals, hypothesis tests, effect sizes, multiple testing and selection bias.
- **Time series:** the Statistics module covers regression/time-series diagnostics and chronological validation; Stochastic Processes covers stationarity, autocorrelation and ergodicity.
- **Backtest integrity:** covered in the Statistics course as leakage-safe chronological validation and in Python as data-integrity practice. This should not be mistaken for a complete empirical-research or strategy-evaluation course.
- **Risk and portfolio topics:** Kelly, fractional Kelly, estimation error, volatility targeting, risk budgeting, performance measurement and capital allocation are already present. Broader portfolio optimisation and comprehensive portfolio risk still need a dedicated audit.
- **Options volatility:** the seven-lesson Options and Derivatives course already covers implied/realised volatility, volatility surfaces, calibration and static-arbitrage controls. PR #1621 adds and extends content rather than introducing the entire subject from zero.

## 3. Topic outlines versus authored courses

`topics.mjs` contains a much wider catalogue than the imported authored modules. A topic appearing in that index is an outline/registry entry; it must not be reported as a complete Limitless course unless there is a corresponding authored module with teaching, worked examples, exercises and a project/checkpoint.

The registry includes, among others:

- **Quantitative/statistical outlines:** regression, hypothesis testing, time series, econometrics, Monte Carlo methods, Bayesian statistics, statistical learning, factor models/alpha, financial machine learning.
- **Computational outlines:** scientific Python, C++, data structures and algorithms, trading-systems engineering, numerical methods.
- **Finance outlines:** financial markets, fixed income, volatility modelling, portfolio optimisation, execution transaction costs, backtesting and risk management.
- **General mathematical foundations:** calculus, linear algebra, real analysis, probability, combinatorics, statistics, mathematical statistics, statistical inference, multivariate statistics, optimisation and stochastic calculus.

The general mathematical foundations are not a mandate to duplicate the canonical Mathematics curriculum. Quant Trading should teach the finance-specific application and link to the canonical mathematical subject where appropriate.

## 4. Areas that need a dedicated course-level audit or fuller authored treatment

These are gaps in the **current authored-module inventory**, not assertions that no related paragraph or topic outline exists anywhere:

1. **Advanced fixed income and interest-rate products:** a six-lesson foundations course now covers bond cash flows, curve construction, forwards/swaps, duration/convexity, key-rate risk and short-rate models. Broader rate derivatives, credit products, conventions and market-specific details still need separate audit; no static course should imply live convention certification.
2. **Further numerical computational finance depth:** the new six-lesson numerical course covers root solving, quadrature, tree convergence, finite-difference PDEs, conditioning and error budgets; the six-lesson Monte Carlo course covers variance reduction, importance sampling, stratification, quasi-Monte Carlo and MCMC diagnostics. Remaining work is independent lesson-level verification and deeper specialised methods, not a missing course.
3. **Portfolio optimisation and comprehensive risk:** a six-lesson portfolio course now covers covariance estimation/shrinkage, constraints, robust allocation, factor-risk decomposition, VaR/ES, drawdown and stress scenarios. Deeper risk parity, Black–Litterman, liquidity risk and governance remain for further audit. Position-sizing material remains separate.
4. **Econometrics and financial time-series modelling:** deeper dependence-aware inference, volatility dynamics, regime changes, model diagnostics and forecast evaluation. The existing Statistics course, Stochastic Processes course and cointegration lab provide foundations, but a six-lesson Financial Econometrics course now covers regression specification, HAC inference, unit roots/cointegration, GARCH, panel/factor regressions and identification/forecast evaluation. Additional structural econometrics and richer verified datasets remain follow-up work.
5. **Factor models and systematic research:** a six-lesson authored course now covers factor identification, point-in-time signal construction, IC/sorts/decay, factor regressions and Fama–MacBeth, neutralisation, multiple testing and reproducible chronological validation. Further work is independent lesson-level verification, richer verified datasets, specialist factor families and deeper empirical stability analysis.
6. **Execution algorithms:** the new six-lesson authored course now covers implementation shortfall, impact models, TWAP/VWAP/participation schedules, Almgren–Chriss risk-cost trade-offs, child-order fill uncertainty and TCA validation. Remaining work is independent lesson-level review, venue-specific empirical examples and verified datasets—not a missing course.
7. **Research methodology:** a complete treatment of data provenance, hypothesis registration, selection effects, reproducibility, model comparison and independent replication beyond the existing applied Statistics/Python lessons.

## 5. PR #1621 implementation status

PR #1621 now carries the volatility-surface and options market-making additions, the Fixed Income foundations course, Numerical Methods for Financial Computation, Monte Carlo Methods for Financial Models and Portfolio Optimisation and Portfolio Risk. The PR remains open, draft and unmerged. Each new head requires its own exact-head CI and lesson-level review. No merge or production deployment is authorised or recorded.

## 6. Audit limitations and next audit standard

This inventory checked module/file presence and lesson titles, not every derivation, numerical answer, exercise, hint, project implementation or checkpoint. Therefore “substantially covered” means a meaningful authored course structure exists, not that the course is certified complete or independently reviewed.

The next quality pass should sample and then audit lesson bodies against `docs/QUANT_AUTHORING_RULEBOOK.md`: first-principles definitions, assumptions, derivations, failure cases, three distinct worked-example levels, meaningful problems, independent numerical verification and honest review status. Preserve stable IDs and progress contracts. Do not duplicate canonical Mathematics foundations, and do not add material merely to make the catalogue look larger.


## 7. Follow-up audit: existing notes, labs and solutions

The audit distinguishes existing practical assets from the newer full authored courses. The labs and notes remain useful supplementary material and were not replaced.

- **Fixed income:** the seven-section study note and bond/curve lab remain. The note states its compounding/payment assumptions, general forward-period exponents and swap accrual fractions, the CIR square-root diffusion and positivity condition, and the distinction between coupon-bearing dated securities and discount Treasury bills. A full six-lesson foundations course is now registered. It does not certify current RBI/CCIL conventions or cover every rate and credit product.
- **Numerical methods:** the existing four-experiment lab remains: catastrophic cancellation in variance, Hilbert-system conditioning, normal equations versus QR, and Monte Carlo RMSE convergence. The new six-lesson finance course applies numerical methods to calibration roots, valuation integrals, trees, finite-difference PDEs, sensitivities and error budgets. The existing general Calculus project still owns generic finite-difference, Newton, trapezoidal/Simpson and Monte Carlo integration exercises.
- **Monte Carlo:** the existing variance-reduction lab remains and now explicitly specifies the likelihood ratio for its shifted-normal importance-sampling example. Its worked solution compares plain, antithetic and control-variate estimators, and includes a seeded deep-out-of-the-money importance-sampling comparison against a Black–Scholes reference. The new six-lesson course extends the topic to estimator uncertainty, stratification, quasi-Monte Carlo and MCMC diagnostics.
- **Placement remains unchanged:** general numerical analysis, probability and statistical inference belong in their canonical Mathematics sections. Quant Trading owns financial valuation/simulation applications, model-specific discretisation, computational diagnostics and finance-facing examples. Do not duplicate general foundations.

This remains a structural and authored-content inventory, not independent certification of every derivation, answer, code path or assessment item. The new courses require exact-head CI and a separate subject-matter audit before publication.

## 8. Numerical computational finance courses added

The branch now contains two original six-lesson learner-facing courses in `quant-trading/curriculum-computational-finance.mjs`, registered in the Quant Trading curriculum and Studies lesson catalogue:

- **Numerical Methods for Financial Computation:** root finding and calibration; quadrature for valuation integrals; binomial-tree discretisation; finite-difference pricing equations; numerical sensitivities, conditioning and error budgets; independent validation and a computational audit project.
- **Monte Carlo Methods for Financial Models:** expectation estimators; standard errors and convergence; antithetic variables, control variates and conditioning; importance sampling and stratification; quasi-Monte Carlo; Markov-chain simulation and diagnostics.

Each course has six lessons, worked examples, six exercises per lesson, an integrated project and a ten-question checkpoint. These are finance-specific applications. General numerical analysis, probability and statistical inference remain owned by their canonical Mathematics sections and are linked rather than duplicated. The courses use synthetic examples and do not provide live market data or trading recommendations. The existing numerical-methods and Monte Carlo labs/solutions remain in place as supplementary practical material.


## 9. Portfolio optimisation and risk course added

The branch now includes `quant-trading/curriculum-portfolio-risk.mjs`, registered under the existing `portfolio-optimization` topic ID. The six lessons teach portfolio return/covariance identities; mean–variance objectives and feasible sets; covariance estimation, rank and shrinkage; robust allocation and turnover penalties; VaR/expected shortfall/drawdown and their assumptions; and factor risk attribution and stress testing. The course has 18 worked examples, 36 tagged exercises with three progressive hints and misconception feedback, an integrated synthetic-data project and a checkpoint. The existing portfolio estimation/shrinkage lab and notes are retained as supplementary practice.

General optimisation, matrix theory, probability and statistical inference remain owned by Mathematics; this course teaches the finance-specific portfolio application. Risk parity and fuller Black–Litterman derivations, liquidity risk and governance remain follow-up areas. This is not a certification of every lesson or of any real-world allocation method.


## 10. Financial econometrics course added

The branch now includes `quant-trading/curriculum-econometrics.mjs`, registered under the existing `econometrics` topic. Six lessons cover financial regression specification and identification; heteroskedasticity, serial dependence and HAC inference; unit roots, spurious regression, cointegration and error correction; ARCH/GARCH conditional volatility; panel/factor regressions and clustered uncertainty; and IV, event studies, difference-in-differences and chronological forecast evaluation. The course has 18 worked examples, 36 tagged exercises with progressive hints and misconception feedback, a synthetic-data research audit project and checkpoint. The pre-existing spurious-regression/cointegration lab and external resources are retained. General statistical inference and stochastic-process theory are not duplicated.

The course explicitly distinguishes statistical association, prediction and causal identification; it does not claim that a fitted model is a validated signal. It uses synthetic examples and makes no live-market or trading recommendations.


## 11. Dated work record — 2026-12-27

This section is the running record for PR #1621. New curriculum edits should append a dated entry that identifies the exact module/lesson, files, commit, verification performed, and remaining review. A green CI run is not an academic-readiness certification.

### 2026-12-27 — Options lesson exercise revisions

- **Options & Derivatives, Lesson 7 — “Volatility surfaces, calibration and static-arbitrage controls”**
  - File: `quant-trading/curriculum-options-derivatives.mjs`
  - Commit: `8a63bf321d0daa41e0235c9e78d71e2719805f4a`
  - Revised seven targeted exercises: calendar consistency using forward log-moneyness and total variance; nonuniform-strike butterfly convexity; vega-normalised quote uncertainty and inverse-variance weights; smile-aware effective delta; the Durrleman density condition; and Dupire local-volatility sensitivity. Existing exercise IDs/count and 3/6/3 difficulty distribution were preserved.
  - Arithmetic was independently recalculated. This records exercise revisions only, not a full theory or worked-example audit of the lesson.

### 2026-12-27 — Options market-making exercise revisions

- **Market Making, Lesson 7 — “Options market making: volatility quotes, Greeks and inventory”**
  - File: `quant-trading/curriculum-market-making.mjs`
  - Commit: `41376d4817ac007d897530e14ed056415b6dc4c2`
  - Revised two targeted exercises: portfolio delta aggregation with option contract multipliers, and gamma-driven hedge rebalancing with separate gamma P&L. Existing exercise IDs/count and 3/6/3 difficulty distribution were preserved.
  - Numerical results were independently recalculated. This records exercise revisions only, not a full theory or worked-example audit of the lesson.

### Exact-head verification snapshot before this record-only update

- Commit checked: `41376d4817ac007d897530e14ed056415b6dc4c2`.
- Passed: shared study engine, guideline checks, development-dashboard security/contracts, Bookkeys regression tests, Linear Algebra/Logical Reasoning/Probability/Metallurgy/Statistics builds or regression checks, site search, content processing, P6 learning-player contract types, backlog integration, and site navigation.
- Still running at the time checked: Open-source tooling validation (browser-quality job) and Site Visual Quality Acceptance (route/theme/responsive/accessibility baseline).
- No failures were reported in that snapshot. Because this inventory update creates a new commit, the new exact head must receive fresh CI; the above results do not certify the updated head.

### Scope and publication boundary

- PR #1621 is broader than the two exercise revisions above: its current inventory describes 15 authored course modules and 74 lessons across Quant Trading, along with registry, Studies catalogue, lab/solution, test and documentation changes.
- The two Options Lesson 7 exercise revisions must not be represented as completion or academic approval of all 15 courses.
- The Factor Models module is a separate Quant Trading module; it is not the target of the Options volatility-surface review. Keep future work assigned to its actual curriculum section and do not mix it into Options or the canonical Mathematics workflow.
- PR #1621 remains draft and unmerged in this record. No production deployment is recorded. Before merging the entire PR, review its full cross-module scope, obtain a clean exact-head CI result, and complete the appropriate content/contract checks. Continue to preserve canonical Mathematics ownership of general mathematical foundations.


## 12. Dated follow-up audit — 2026-12-27

### Options volatility-surface theory deepening

- Re-audited the actual Lesson 7 body and independently recalculated its total-variance, raw-SVI, calendar, nonuniform-strike convexity, quote-weighting, effective-delta, Durrleman-factor and Dupire sensitivity exercises. The checked numerical answers were consistent.
- Identified a substantive teaching gap: calibration, parameter identifiability and interpolation/extrapolation were named in the lesson and project but were not developed to the same standard as the static-arbitrage material.
- Expanded `quant-trading/curriculum-options-derivatives.mjs` with an explicit weighted calibration objective, bid–ask dead-zone and robust-loss alternatives, consistent price/volatility residual units, raw-SVI weak-identification risks, multi-start/sensitivity diagnostics, separation of fit and arbitrage penalties, maturity interpolation in total variance at fixed forward log-moneyness, arbitrage-aware strike interpolation, and controlled wing/maturity extrapolation.
- Added regression assertions in `quant-trading/quant-trading.test.mjs` requiring explicit calibration-objective, identifiability, monotone-maturity interpolation and Lee-bound extrapolation coverage.
- These are theory-depth corrections to Options Lesson 7, not a claim that the full Options course or all Quant Trading modules have been certified.

### Cross-module and renderer spot checks

- Inspected the PR's changed-file inventory, Studies registration, Quant Trading curriculum aggregation, learner-facing lesson renderer, lab-solution mapping and relevant regression assertions.
- Confirmed the renderer exposes progressive hints, misconception feedback, opening problems, desk workflows, failure cases and explicit solution keys for additional labs; the registration derives lesson nodes from the authored curriculum modules.
- Spot-checked the Factor Models module and its tests as a separate course. Its six lessons, 49 exercises, stable exercise IDs, progressive hints, project and checkpoint are guarded by explicit structural tests. This spot check is not a full subject-matter audit of that course.
- The PR-wide review remains incomplete; the changed scope spans 20 files and 4,085 additions, so the two Options edits cannot be used as evidence that all 15 modules are academically ready.

### Exact-head CI snapshot before the latest content/test commits

- On exact head `4f8da792edbe3812d341e2102613dfc483d33c44`, 14 workflow runs had succeeded, one was intentionally skipped, and two workflows were still in progress; no failures were reported.
- In Open-source tooling validation, the browser-quality, workflow-security, Python-verifier and other completed jobs passed; the EPUB quality job was still auditing real-world fixtures.
- In Site Visual Quality Acceptance, all five exact-source module exports and the isolated asset-staging/registry checks passed; the final route/theme/responsive/accessibility baseline was still running.
- The Options theory update and its new regression assertions created later commits. The snapshot above does not certify those commits. The repository inventory update itself also creates a new head and requires a fresh exact-head CI run.
- PR #1621 remains draft, open and unmerged. No production export or deployment has been performed.


## 13. Options assessment alignment — 2026-12-27

- The follow-up audit found that the Options course checkpoint still contained only the pre-surface questions. The new Lesson 7 was taught and practised but not explicitly assessed in the closing checkpoint.
- Extended the Options checkpoint from 10 to 12 questions, adjusted its time/pass threshold, and added questions requiring a Durrleman-factor calculation and a fixed-forward-moneyness calendar/total-variance interpolation assessment.
- Added regression checks that the checkpoint retains 12 questions and includes both butterfly-density and total-variance assessment.
- This preserves the existing lesson and exercise IDs; checkpoint questions are appended rather than replacing earlier course coverage.
- The new checkpoint and test commits require exact-head CI. No merge or deployment has been performed.
