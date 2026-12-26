# External quant-finance mathematics references — Phase 2 verification

**Audit date:** 2026-12-26  
**Limitless baseline:** ce590c1472c5295515717d8d9c1e2593bba42d70 (main)  
**Scope:** Default-branch metadata/tree verification and selected-file inspection of the four remaining repositories from the original seven-repository shortlist.  
**Status:** Selected-file audit; not a complete correctness certification.

## Executive result

| Repository | Snapshot | Licence | Verified role | Disposition |
|---|---|---|---|---|
| [shreejitverma/The-Quant-Prep](https://github.com/shreejitverma/The-Quant-Prep) | 2df12ba64e4a280e75793216a9dc883a783a9355 (2026-12-23) | MIT | Broad quant-role syllabus with notes, code, cards and a self-tracking platform | **Primary breadth and syllabus cross-check** |
| [patrick-t98/quantitative-finance-notebooks](https://github.com/patrick-t98/quantitative-finance-notebooks) | e8c3388e7faa9bd067dbe861dd5354de878869b0 (2026-02-06) | AGPL-3.0 | Educational notebooks from probability and inference through time series and stochastic finance | **Computational supplement** |
| [cwzx/mqf](https://github.com/cwzx/mqf) | 25de0f3df1cc2edadb2bac87cfd7ed4238646b4d (2015-07-21) | No licence file found | Older C++ quantitative-finance library | **Historical implementation lead only** |
| [Carlos-CaMa/Quant_Finance_Notebooks](https://github.com/Carlos-CaMa/Quant_Finance_Notebooks) | 585ed19462665bd822c88b5b6e34fca8ad441370 (2024-10-22) | AGPL-3.0 | Applied pricing, SDE, PDE, Lévy, calibration and portfolio notebooks | **Advanced numerical-methods supplement** |

## 1. The Quant Prep — strongest breadth cross-check

**Default branch:** main  
**Snapshot:** 2df12ba64e4a280e75793216a9dc883a783a9355  
**Licence:** MIT.  
**Observed tree:** 10,432 entries. The README describes a self-tracking preparation system spanning quant trader, researcher, developer and risk roles. Its generated syllabus catalogue reports coverage across probability, statistics/econometrics, linear algebra/optimization, stochastic calculus, derivatives, market microstructure, market making and portfolio construction.

### Files sampled

- 00-Start-Here/How-Notes-Are-Verified.md
- 01-Probability/06-Inequalities-and-Limit-Theorems.md
- 04-Stochastic-Calculus/README.md

### Positive evidence

The sampled probability note is more than a formula sheet. It states assumptions, derives Markov and Chebyshev bounds, gives a Cauchy-distribution counterexample to naive LLN intuition, distinguishes weak and strong laws, includes the CLT and Berry–Esseen context, and connects the delta method to a multivariate application. The stochastic-calculus index explicitly sequences Brownian motion, the Itô integral/lemma, SDEs, FTAP, Girsanov, Feynman–Kac/PDEs, Black–Scholes and jump/Lévy models.

The verification guide describes computed-and-asserted examples, source requirements, independent re-derivation and CI. Crucially, it says **solid is not canonical**: the latter requires human-expert review. This distinction should be preserved when interpreting the repository's status labels.

### Cautions

- The verification guide's process description is a repository policy claim; this audit did not replay every script or verify every note.
- Only the sampled probability note and stochastic-calculus index were inspected. The nine stochastic-calculus topic files and their question cards still need targeted mathematical review before any specific theorem or problem is treated as verified.
- The repository's large question-card count is not a target for Limitless. Select problem families for mathematical reasoning and independent solvability, not card-volume imitation.

**Disposition:** use The Quant Prep as the strongest breadth and syllabus cross-check, especially for statistics/econometrics, stochastic calculus and role-specific coverage. Do not treat it as a substitute for primary mathematical references or a complete expert-certified textbook.

## 2. Patrick's notebooks — probability, inference and stochastic-finance demonstrations

**Default branch:** main  
**Snapshot:** e8c3388e7faa9bd067dbe861dd5354de878869b0  
**Licence:** AGPL-3.0.  
**Observed tree:** 59 entries, including 20 topic notebooks and figures. The README frames the material as mathematical concepts combined with Python examples and lists textbooks including Baxter–Rennie, Shreve and Wasserman.

### Files sampled

- notebooks/1.4 Expectation and Convergence.ipynb
- notebooks/4.3 Itô-Doeblin Formula.ipynb

### Findings

The expectation notebook defines expectation and variance, computes sample summaries from simulated normal data, and introduces convergence of random variables. The Itô notebook works through Brownian quadratic variation and the Itô–Doeblin formula using explanatory prose and notebook calculations. These are useful examples of connecting a mathematical idea to an executable demonstration.

The notebooks are not a substitute for a complete proof-led course: a notebook cell can illustrate a formula or numerical approximation without establishing a theorem's general assumptions. The AGPL-3.0 licence also means any code reuse would need a deliberate licence review and compliance; no code reuse is proposed.

**Disposition:** retain for computational-example discovery and cross-checking. Independently derive the theory and independently validate numerical output.

## 3. cwzx/mqf — older C++ implementation library

**Default branch:** master  
**Snapshot:** 25de0f3df1cc2edadb2bac87cfd7ed4238646b4d  
**Licence:** no licence file found in the inspected tree.  
**Last commit:** 2015-07-21.  
**Observed tree:** 548 entries, with vendored Eigen headers and a C++ include/mqf implementation tree.

The lowercase readme.md describes the project as educational, work in progress and approximately 7,200 lines of code. It lists probability distributions and copulas, Brownian/GBM/OU/CIR processes, Euler–Maruyama and Milstein methods, descriptive statistics, MLE, regression, optimisation, time series, portfolios, option/bond pricing and PDE utilities.

The sampled examples/ex1/main.cpp shows how library components are assembled into a data/return-analysis and backtesting example. That is implementation evidence, not a mathematical explanation or proof. The age of the last commit, work-in-progress status and absence of a licence make it unsuitable as a trusted or reusable curriculum source without much more review.

**Disposition:** do not prioritize for Limitless curriculum design. At most, retain as a historical C++ implementation lead if a later task specifically needs a numerical implementation comparison. Do not copy its code absent an explicit licence or permission.

## 4. Carlos-CaMa — advanced numerical finance notebooks

**Default branch:** master  
**Snapshot:** 585ed19462665bd822c88b5b6e34fca8ad441370  
**Licence:** AGPL-3.0.  
**Observed tree:** 74 entries, including independent notebooks, Python/C source, a package, data and a supplementary PDF.

The README explicitly says this is a collection of mostly independent notebooks rather than a complete book or beginner tutorial. It expects prior knowledge of stochastic calculus, financial mathematics, statistics and Python.

### Files sampled

- 1.1 Black-Scholes numerical methods.ipynb
- 2.1 Black-Scholes PDE and sparse matrices.ipynb

### Coverage signal

The repository contains notebooks on Black–Scholes numerical methods, SDE simulation, Fourier inversion, Heston and Lévy models, Black–Scholes PDEs, exotic/American options, jump-diffusion PIDEs, transaction costs, volatility-smile calibration, Kalman filtering, Ornstein–Uhlenbeck processes and mean-variance optimisation.

The sampled Black–Scholes notebook compares the closed formula with numerical integration, change-of-measure calculations and Monte Carlo. The PDE notebook demonstrates finite-difference discretisation and sparse linear algebra. This is a useful advanced computational reference, but the README itself warns that the notebook series is incomplete and not intended to teach foundational concepts from scratch.

**Disposition:** retain as a high-value numerical-finance supplement, especially for finite-difference/PDE, Fourier, Lévy and calibration gap analysis. The AGPL-3.0 licence must be considered before any code adaptation; no code or notebook content is copied.

## 5. Updated classification of all seven candidates

| Role | Candidate | What it is good for | What it is not |
|---|---|---|---|
| Deep theory | zcoderz | Stochastic-calculus and derivative-pricing sequence; extensive worked-solution structure | Not yet fully correctness-certified |
| Breadth/syllabus | The Quant Prep | Broad quant-role topic map; selected notes with explicit assumptions and verification policy | Not a substitute for primary texts; solid is not human-expert canonical |
| Academic/computational course notes | FerCorcuera | MIT OCW/MITx-inspired notebooks and simulations | Not official MIT courseware; no licence file found |
| Supplementary topic map | muntazirabidi | Potential topic discovery | Sampled Brownian note has major mathematical errors; no licence file found |
| Computational notebooks | Patrick | Probability, inference, time-series and Itô demonstrations | Not a formal proof curriculum |
| Numerical finance | Carlos-CaMa | Pricing, SDE/PDE, Fourier, Lévy, calibration and portfolio notebooks | Not a beginner sequence or complete textbook |
| Historical C++ implementation | cwzx/mqf | Broad C++ library implementation ideas | Old, work in progress, no licence file found; not a teaching source |

## 6. Consequences for Limitless

The Phase 1 crosswalk remains valid:

- Probability already owns the general foundations and several stochastic topics through stable lesson IDs in probability-source/app/content/coverage.ts.
- Quant Trading already owns applied stochastic-process lessons and finance-specific applications.
- Statistics has five current chapter groups in statistics-source/app/content/chapters.ts; older claims that the subject is empty are stale.
- General theory and finance-specific application must remain split according to docs/CONTENT_PLACEMENT.md.

The most important possible gap is **a rigorous stochastic-calculus progression** that is not merely an applied six-lesson stochastic-processes overview: construction and conditions for the Itô integral, Itô's formula, SDE solution concepts, change of measure, FTAP assumptions, Feynman–Kac and numerical convergence/error. Before authoring it, map the exact existing Probability lesson IDs and intended academic owner; do not add a duplicate Probability pathway or move financial pricing applications out of Quant Trading.

A second audit target is mathematical statistics depth: likelihood, estimator properties, Fisher information, asymptotics, dependence-aware inference, time series and tail modelling. Compare the current five Statistics chapters and Quant Trading statistics module against these topic families before deciding what belongs in the canonical academic course.

## 7. Overall audit status and next actions

**All seven repositories in the original shortlist now have repository-level identity/default-branch/licence screening.** Selected-file inspection has been completed for all seven, but only selected files were sampled. This is not a complete correctness audit.

Next actions, in order:

1. Build an exact topic crosswalk from The Quant Prep and zcoderz to Limitless's existing Probability, Statistics, Linear Algebra, Calculus and Quant Trading lesson IDs.
2. Deep-audit only the highest-value candidate stochastic-calculus chapters/notes, checking theorem assumptions, derivations, boundary cases and representative solutions independently.
3. Audit numerical-methods candidates (Patrick and Carlos) against the current Quant Options/Derivatives and stochastic-processes modules; focus on convergence, stability, variance reduction, Greeks estimation and calibration diagnostics.
4. Produce a prioritized gap register with already strong / present but shallow / absent / finance-specific / not applicable labels and evidence paths.
5. Only then propose original Limitless lessons or problems. Apply the established reasoning-first standard; delete weak candidates rather than padding topic counts.

No external prose, exercises, solutions, code or diagrams have been copied. No learner-facing curriculum, lesson IDs, question banks, routes, progress records or production deployment has been changed.
