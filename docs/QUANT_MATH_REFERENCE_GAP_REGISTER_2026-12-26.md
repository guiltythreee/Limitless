# Limitless quant-mathematics gap register

**Audit date:** 2026-12-26  
**Limitless baseline:** ce590c1472c5295515717d8d9c1e2593bba42d70 (main)  
**Inputs:** current Limitless source files plus the selected external references in Phase 1 and Phase 2.  
**Purpose:** convert repository comparisons into actionable, evidence-backed curriculum priorities without duplicating existing course owners.

## Executive result

Limitless already has substantial probability and statistics foundations, an applied stochastic-processes course, and an applied options course. The most important gap is not another introductory probability or trading-interview question bank. It is the missing bridge from Brownian motion and change-of-measure summaries to a rigorous, continuous-time stochastic-calculus sequence.

A second priority is the depth and completeness of canonical Linear Algebra and mathematical Statistics. Both have real source content, so older descriptions of them as empty or nonexistent should not be repeated. Their current quality/readiness must be judged from their actual lesson and assessment evidence.

## 1. Evidence and status definitions

Use these labels:

- **Already strong:** a canonical owner and meaningful lesson sequence exist for the declared scope. This does not mean every textbook topic has been exhausted.
- **Present but shallow:** the concept is introduced or used, but important assumptions, derivations, edge cases or problem depth are not yet established.
- **Starter / needs depth audit:** source modules and lesson IDs exist, but the coverage ledger explicitly labels them starter or evidence of full readiness is not yet established.
- **Absent as a dedicated course:** no current canonical lesson sequence for that topic was found in the inspected main tree.
- **Finance-specific:** keep market conventions, instrument pricing, trading interpretation and implementation in Quant Trading, even when they rely on general mathematical theory.

The Probability coverage ledger itself says “expanded” means substantial authored lessons exist, not that the reference textbooks have been exhausted. Do not turn a coverage status into a stronger claim than the source makes.

## 2. Current Limitless ownership

### Probability

Owner: probability-source/app/content/

The current coverage ledger and pathway files include stable IDs for:

- conditioning, independence, Bayes and total probability;
- random variables, distributions, expectation, joint distributions and conditional expectation;
- generating functions, limit theorems and concentration inequalities;
- Markov chains, random walks, Poisson processes and waiting times;
- Monte Carlo and MCMC;
- measure-theoretic foundations, martingales/stopping times, Brownian motion and change of measure.

Relevant IDs include: conditional, conditional-independence, total-probability, bayes, random-variables, distributions, expectation-variance, joint-distributions, conditional-expectation, limit-theorems, limit-theorems-deep, concentration-inequalities, chernoff-hoeffding, markov, markov-chain-analysis, random-walks, poisson-processes, monte-carlo, mcmc, martingales, measure-theoretic-foundations, brownian-motion and change-of-measure.

The quant-finance pathway already links Brownian motion and change of measure. Do not create duplicate lessons for these foundations.

### Quant Trading

Current owners include:

- quant-trading/curriculum-stochastic-processes.mjs — six applied lessons on random walks, Markov chains, martingales/stopping times, Poisson arrivals, Brownian motion/diffusion, and stationarity/autocorrelation/ergodicity.
- quant-trading/curriculum-options-derivatives.mjs — six applied lessons on payoffs, no-arbitrage, binomial replication, Black–Scholes, Greeks/hedging and volatility.
- quant-trading/curriculum-statistics.mjs — six applied lessons on returns, estimation, tests, multiple testing, regression/time-series diagnostics and backtest integrity.

These courses should retain their finance-facing interpretation and applications.

### Statistics

Owner: statistics-source/content/chapters/ and statistics-source/app/content/

The current five theory chapters cover:

1. descriptive statistics, robust summaries and heavy tails;
2. random variables, moments, covariance, conditional expectation and MGFs;
3. sampling distributions, LLN/CLT and chi-square/t/F distributions;
4. estimator bias, variance, MSE, consistency, efficiency and related topics;
5. maximum likelihood, Fisher information, asymptotic properties, numerical MLE and misspecification.

Quant Trading adds applied hypothesis testing, multiple-testing/selection-bias control, regression diagnostics, dependence-aware inference and chronological backtest validation. Statistics is not empty; the remaining question is depth against a complete mathematical-statistics reference baseline.

### Linear Algebra

Owner: linear-algebra-source/app/content/

The current coverage ledger has 14 areas and 30 stable lesson IDs across foundations and computation pathways. These cover vectors/span, systems, row reduction/rank, matrix algebra, inverses/LU, vector spaces, four fundamental subspaces, projections/least squares, determinants/QR, eigenvalues/diagonalisation, spectral theorem/positive definiteness, SVD/low-rank/PCA, and quant-finance applications.

All 14 coverage areas are currently marked **starter**. This is a concrete readiness signal: the course has broad architecture and IDs, but the ledger does not claim expanded coverage. The Quant Prep is a useful cross-check for spectral methods, PSD covariance, PCA, numerical linear algebra and optimization; it is not a reason to create duplicate topic owners.

## 3. Prioritized gap register

| Priority | Topic | Current Limitless evidence | External evidence | Status / action |
|---|---|---|---|---|
| P0 | Itô integral construction and isometry | Brownian lesson introduces quadratic variation and says it causes the Itô correction; no dedicated Itô-integral lesson found in the inspected Probability or Quant Trading sequence | zcoderz Ch. 8; The Quant Prep 04-Stochastic-Calculus/02-Ito-Integral-and-Ito-Lemma.md | **Absent as a dedicated course.** Highest-priority theory gap. Teach simple predictable integrands, L² extension, Itô isometry, martingale conditions and local-martingale caveats. |
| P0 | Itô's formula and stochastic product/chain rules | Current Brownian material alludes to the correction term; Options course uses Black–Scholes formula and Greeks but does not derive them through Itô calculus | zcoderz Ch. 9; The Quant Prep Itô note | **Present only as an allusion.** Derive the formula with precise C¹,² and process assumptions; include multidimensional covariation and counterexamples to ordinary chain-rule use. |
| P0 | SDE solution concepts and numerical schemes | GBM appears as a model in Probability and Quant Trading; no standalone SDE lesson or existence/uniqueness sequence found | The Quant Prep 03-Stochastic-Differential-Equations.md; Carlos-CaMa SDE/Heston notebooks | **Absent as a dedicated course.** Teach integral formulation, strong/weak solution meaning, standard GBM/OU examples, CIR conditions, Euler–Maruyama/Milstein and convergence. |
| P0 | Girsanov and continuous-time change of measure | Probability change-of-measure lesson gives likelihood-ratio basics and a short Girsanov drift-shift statement, but not the density-process construction or theorem conditions | zcoderz Ch. 14; The Quant Prep 05-Change-of-Measure-and-Girsanov.md | **Present but shallow.** Add exponential density, Novikov-type sufficient condition, equivalence/absolute-continuity assumptions, numeraire changes and a proof sketch. |
| P1 | Continuous-time martingales and stopping | Probability martingales lesson states integrability, adaptedness and conditional-mean equality; its optional-stopping discussion is discrete-time. Brownian lesson identifies W and W²−t as martingales | zcoderz Ch. 5–6; The Quant Prep stochastic-calculus sequence | **Foundations strong; continuous-time depth partial.** Add local martingales, quadratic variation, stopping conditions and uniform-integrability distinctions in the stochastic-calculus course. |
| P1 | FTAP, completeness and Feynman–Kac/PDE link | Quant Options covers no-arbitrage, binomial replication and Black–Scholes formula; no dedicated theorem-level FTAP or Feynman–Kac/PDE derivation found in the inspected course | zcoderz Ch. 15–16; The Quant Prep 04-Stochastic-Calculus/04 and /06 | **Finance applications present; theorem-level bridge absent.** Keep pricing applications in Quant Trading; teach general theorem prerequisites and PDE links in the canonical mathematical owner. |
| P1 | Linear Algebra depth | 14 areas and 30 IDs exist, but all coverage areas are marked starter | The Quant Prep 03-Linear-Algebra-and-Optimization | **Starter / needs depth audit.** Audit proofs, problem depth and numerical stability for projections, spectral theorem, PSD matrices, SVD, PCA and conditioning. |
| P1 | Mathematical Statistics breadth | Five theory chapters and six applied Quant Statistics lessons exist; current theory covers MLE/Fisher information and estimator properties | The Quant Prep 02-Statistics-and-Econometrics | **Substantial foundation; targeted gap audit.** Check sufficiency, likelihood-ratio/Wald/score tests, asymptotic theory, bootstrap, dependence, EVT and state-space methods. |
| P2 | Jump processes, Lévy models and stochastic volatility | No dedicated lesson sequence found in current Probability or Quant Trading course files inspected | zcoderz Ch. 19–23; The Quant Prep 08-Jump-Processes-and-Levy-Models; Carlos-CaMa notebooks | **Absent as a dedicated course.** Advanced enrichment, not a prerequisite for the first stochastic-calculus sequence. |
| P2 | Numerical pricing and calibration | Quant Options has binomial convergence, implied volatility and a hedging simulation; Probability has Monte Carlo foundations | zcoderz Ch. 17–18; Patrick and Carlos-CaMa notebooks | **Partial.** Audit variance reduction, Greeks estimation, PDE stability, calibration diagnostics and error/convergence reporting before adding material. |
| P2 | General optimization | Quant Trading has finance-specific portfolio/strategy optimization; no complete canonical Mathematics Optimization course was found in the inspected owners | The Quant Prep covers convex optimization, KKT and quadratic programming | **Dedicated academic owner not yet established.** Keep portfolio objectives and trading constraints in Quant Trading; plan general convex analysis/KKT in the Mathematics Optimization owner. |

## 4. Recommended curriculum architecture

Do not create a new parallel Probability course. Use the existing Probability lessons as prerequisites and create the next mathematical layer in the planned Stochastic Processes / Stochastic Calculus academic owner.

Recommended dependency order:

1. Brownian motion and continuous-time filtration (link to existing Probability IDs).
2. Stochastic integration: predictable/simple processes, Itô isometry and L² extension.
3. Itô's formula, product rule, quadratic variation and multidimensional covariation.
4. SDEs: integral formulation, existence/uniqueness conditions, GBM and OU; then CIR as an advanced example.
5. Continuous-time martingales, local martingales and stopping conditions.
6. Change of measure and Girsanov with explicit density and integrability conditions.
7. FTAP, completeness/incompleteness and Feynman–Kac as bridges to financial pricing.
8. Numerical SDE/PDE methods and convergence/error analysis as a computational extension.

Quant Trading should then link to this theory and teach the financial boundary: risk-neutral valuation, instrument conventions, hedging, volatility surfaces, model limitations, calibration and trading interpretation.

## 5. Acceptance requirements for any future content

- State all assumptions, filtration/measurability and integrability conditions where they matter.
- Derive results rather than presenting formula cards.
- Include examples where a theorem's assumptions fail and explain the consequence.
- Use proof-led, multi-step and unfamiliar-application problems; do not pad with routine recall.
- Independently verify each solution and numerical value; a simulation is a check, not a proof.
- Preserve current lesson IDs and source ownership. Do not remove a Quant Trading application merely because a future academic course covers its mathematical prerequisites.
- Keep advanced jump/stochastic-volatility topics as optional enrichment until the core continuous-time sequence is solid.

## 6. Limits of this register

This is a source-backed priority register based on the inspected current-main files and selected external references. “Absent” means no dedicated sequence was found in those inspected owners; it is not a claim that no isolated mention exists anywhere in the repository. No lesson content, IDs, questions, pathways, learner progress or production deployment was changed in this audit.
