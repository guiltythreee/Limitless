# Quant Trading coverage inventory — 2026-12-27

**Scope:** internal catalogue inventory of the Quant Trading programme at the current PR #1621 branch head. This records what files and authored module structures exist; it is not a subject-matter certification, a learner-facing roadmap, or a claim that every listed topic is complete.

**Branch:** `quant/options-volatility-surface-20261227`  
**PR:** [#1621](https://github.com/guiltythreee/Limitless/pull/1621)  
**Inventory basis:** `quant-trading/curriculum.mjs`, the eight imported curriculum modules, `topics.mjs`, and the corresponding lab/solution registry.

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

1. **Fixed income and interest-rate products:** bond pricing, yield-curve construction, duration/convexity, curve risk and rate derivatives. The topic outline exists; a full authored course is not in the current module imports.
2. **Numerical computational finance:** Monte Carlo methods, variance reduction, finite-difference methods, trees beyond the current introductory binomial treatment, convergence/error analysis and numerical stability. Topic outlines exist; no dedicated imported course module is present.
3. **Portfolio optimisation and comprehensive risk:** covariance estimation in portfolio context, constraints, robust optimisation, factor exposures, stress/tail risk, drawdown and model risk. Position-sizing material is present but is not a substitute.
4. **Econometrics and financial time-series modelling:** deeper dependence-aware inference, volatility dynamics, regime changes, model diagnostics and forecast evaluation. Some foundations are present across Statistics and Stochastic Processes, but there is no dedicated imported course module.
5. **Factor models and systematic research:** factor construction, identification, estimation uncertainty, stability, attribution and careful out-of-sample evaluation. The topic outline exists; a full authored course module is not present.
6. **Execution algorithms:** scheduling and benchmark concepts such as VWAP/TWAP/participation, implementation-shortfall measurement and venue/market-impact modelling. Microstructure covers execution foundations and costs, but not a full dedicated course in execution algorithms.
7. **Research methodology:** a complete treatment of data provenance, hypothesis registration, selection effects, reproducibility, model comparison and independent replication beyond the existing applied Statistics/Python lessons.

## 5. PR #1621 implementation status

PR #1621 currently carries the volatility-surface and options market-making additions, including the supplemental options-fill/skew lab. At the inventory check, the PR is open, draft and unmerged. The latest recorded exact-head CI set for `a654a093b2c4b23dcdecd9292c669192c9c0d19b` completed successfully for Content Processing Engine, P6 Learning Player Contract Types, Guideline checks and Site navigation. No merge or deployment is recorded here.

## 6. Audit limitations and next audit standard

This inventory checked module/file presence and lesson titles, not every derivation, numerical answer, exercise, hint, project implementation or checkpoint. Therefore “substantially covered” means a meaningful authored course structure exists, not that the course is certified complete or independently reviewed.

The next quality pass should sample and then audit lesson bodies against `docs/QUANT_AUTHORING_RULEBOOK.md`: first-principles definitions, assumptions, derivations, failure cases, three distinct worked-example levels, meaningful problems, independent numerical verification and honest review status. Preserve stable IDs and progress contracts. Do not duplicate canonical Mathematics foundations, and do not add material merely to make the catalogue look larger.


## 7. Follow-up audit: existing notes, labs and solutions

A second pass over `notes.mjs`, `labs.mjs`, `solutions.mjs` and `resources.mjs` narrows the two computational/fixed-income gaps. The absence of an imported six-lesson module must not be confused with absence of all authored learning material.

- **Fixed income is more than an outline.** The existing `fixed-income` study note has seven sections: discounted cash-flow pricing, duration/convexity, discount factors and zero curves, bootstrapping, forwards/swaps, short-rate models, and an India G-sec conventions warning. A three-hour lab prices a coupon bond, computes duration/convexity and bootstraps a two-year curve. The resource registry also links a free 24-lecture NYU debt-instruments course and duration/convexity/forward-rate notes. However, there is no imported, sequential fixed-income course module with lesson-level teaching, three worked-example tiers, the required 12-problem banks, and an integrated project/checkpoint. Current RBI/CCIL conventions are explicitly not certified by the static note.
- **Numerical methods has a meaningful authored lab.** The existing four-experiment lab covers catastrophic cancellation in variance, conditioning of a Hilbert system, normal equations versus QR, and the Monte Carlo RMSE convergence rate. Its Python solution is deterministic and reports independently checkable output. The resource registry points to Fundamentals of Numerical Computation, SciPy and MIT 18.335J. There is still no dedicated, sequential finance-computation course connecting approximation error to pricing and simulation workflows.
- **Monte Carlo has a stronger partial implementation than the initial gap wording suggested.** Its lab compares plain Monte Carlo, antithetic variates, a control variate and importance sampling; a seeded Python solution records estimates and standard errors. Resources include Edinburgh and CMU notes plus MCMC diagnostics. The registry's stated remaining gap is a broader workbook covering stratification, quasi-Monte Carlo and a more complete comparison/diagnostics treatment. This should be an extension of existing material, not a fresh introduction.
- **Existing numerical-calculus project overlap.** The general Calculus project already compares finite-difference errors, Newton iteration, trapezoidal/Simpson integration and Monte Carlo integration. A Quant computational-finance module should teach financial application, model-discretisation choices, convergence/stability and pricing-specific error controls—not repeat generic numerical analysis.
- **Placement remains unchanged.** Fixed-income pricing and market conventions remain in Quant Trading. General numerical analysis and general Monte Carlo theory belong to their canonical Mathematics owners when those destinations are genuinely available; Quant Trading retains financial pricing/simulation applications. Do not create a duplicate general numerical-analysis course inside Quant Trading.

The next content audit should therefore inspect the seven-section fixed-income note and its lab for mathematical correctness and missing assumptions before expanding it into a full course; separately, it should extend the existing numerical/Monte Carlo assets rather than copy their content into a parallel module. This follow-up is a structural/content-surface audit, not a certification of every existing derivation or numerical result.


- **Fixed-income note audit performed in this tranche.** The note now states the annual-compounding/annual-period assumptions behind its simple bond-price and duration formulas; distinguishes annual-effective from continuous discounting; includes accrual fractions in the general par-swap formula; gives the correct elapsed-time exponent for a forward period of arbitrary length; states the CIR square-root diffusion and its positivity condition; and distinguishes coupon-bearing dated securities from discount Treasury bills. These edits clarify mathematical scope; they do not certify live Indian market conventions or replace a full course review.


- **Fixed Income now has a full authored course module.** Added `quant-trading/curriculum-fixed-income.mjs` and registered it through `curriculum.mjs`. The six lessons cover cash-flow pricing/conventions; discount factors, zero curves and bootstrapping; forward rates and par swaps; duration and convexity; key-rate/curve risk and cash-flow matching; and Vasicek/CIR model assumptions and limitations. It includes worked examples, five exercises per lesson, a reproducible curve-construction project and a ten-question checkpoint. The existing study note and lab remain available and are not discarded. This is a foundations course; it does not claim comprehensive coverage of every rate derivative, credit product or live market convention.


## 8. Numerical computational finance courses added

The branch now contains two original six-lesson learner-facing courses in `quant-trading/curriculum-computational-finance.mjs`, registered in the Quant Trading curriculum and Studies lesson catalogue:

- **Numerical Methods for Financial Computation:** root finding and calibration; quadrature for valuation integrals; binomial-tree discretisation; finite-difference pricing equations; numerical sensitivities, conditioning and error budgets; independent validation and a computational audit project.
- **Monte Carlo Methods for Financial Models:** expectation estimators; standard errors and convergence; antithetic variables, control variates and conditioning; importance sampling and stratification; quasi-Monte Carlo; Markov-chain simulation and diagnostics.

Each course has six lessons, worked examples, six exercises per lesson, an integrated project and a ten-question checkpoint. These are finance-specific applications. General numerical analysis, probability and statistical inference remain owned by their canonical Mathematics sections and are linked rather than duplicated. The courses use synthetic examples and do not provide live market data or trading recommendations. The existing numerical-methods and Monte Carlo labs/solutions remain in place as supplementary practical material.
