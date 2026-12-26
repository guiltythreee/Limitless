# GitHub repository audit: quantitative-finance mathematics

**Audit date:** 2026-12-25  
**Limitless baseline:** `77469295e1d80aca46e554ce22c71f64aba86ca0` (`main`)  
**Purpose:** Identify high-value external mathematical references, compare their documented scope with Limitless, and recommend concrete reuse without duplicating curricula or importing unverified material.

## Executive summary

The strongest external references serve different purposes:

1. **[zcoderz/quant-finance-practice-and-theory](https://github.com/zcoderz/quant-finance-practice-and-theory)** is the strongest deep mathematical-finance reference in this sample: a bottom-up progression through probability spaces, conditional expectation, filtrations, martingales, Brownian motion, stochastic integration, SDEs, pricing theory, numerical methods, calibration and model validation. Its README reports 32 textbook chapters, a separate interview track and 502 worked solutions. Treat those as repository-maintainer claims, not independently audited counts.
2. **[shreejitverma/The-Quant-Prep](https://github.com/shreejitverma/The-Quant-Prep)** is the strongest breadth and quant-trader curriculum reference: probability, statistics/econometrics, linear algebra/optimization, stochastic calculus, derivatives, microstructure, market making, alpha research, risk and quant development. Its README describes a self-tracking platform, question cards and CI-backed code examples. It is a broad preparation system, not a replacement for a rigorous mathematics textbook.
3. **[FerCorcuera/mit-quant-finance](https://github.com/FerCorcuera/mit-quant-finance)** is useful as an academic-course and computational-notebook reference. Its README describes notes, assignments, Python/R implementations and simulations based partly on MIT OpenCourseWare and MITx course material. It is an individual's study repository, not an official MIT publication.
4. **[muntazirabidi/quant-finance](https://github.com/muntazirabidi/quant-finance)** is a useful Cambridge Tripos-inspired topic map with applied-probability, stochastic-calculus, time-series, Bayesian and project references. The README is a coverage signal; individual lesson quality and completeness still require inspection.
5. **[patrick-t98/quantitative-finance-notebooks](https://github.com/patrick-t98/quantitative-finance-notebooks)** is a targeted computational companion for probability, inference, time series, stochastic processes and derivatives. Use it for implementation and experiment ideas, not as the primary source of formal proofs.
6. **[cwzx/mqf](https://github.com/cwzx/mqf)** and **[Carlos-CaMa/Quant_Finance_Notebooks](https://github.com/Carlos-CaMa/Quant_Finance_Notebooks)** are additional notebook-oriented leads. Their repository identities were found, but this pass did not establish enough accessible README/content evidence to make lesson-level quality claims. Keep them in the follow-up inspection queue rather than ranking them above inspected sources.

**Recommendation:** use The Quant Prep as the breadth checklist, zcoderz as the deep stochastic-finance reference, MIT Quant Finance and Patrick's notebooks as computational/academic cross-checks, and the Cambridge-inspired repository as a supplementary coverage map. Do not copy course prose, questions, solutions, code or diagrams. Re-derive Limitless material from primary mathematics and cite sources appropriately.

## 1. What Limitless already has

The current repository has more quantitative-mathematics material than a simple directory scan suggests.

### Existing owners and content

- **Probability:** `probability-source/app/content/` contains a canonical content index, pathways, a topic coverage ledger, worked examples, problem banks, advanced pathway lessons and a quant pathway. The coverage ledger explicitly records topic scope, stable lesson IDs, prerequisites and assessment lesson IDs. Its documented core includes sample spaces, counting, conditioning, random variables, joint laws, expectation, generating functions, inequalities, LLN/CLT and convergence; the ledger continues into stochastic and computational topics.
- **Calculus:** `calculus/` owns a standalone curriculum and published lessons/extensions. Quant Trading also retains a full calculus course in `quant-trading/curriculum.mjs`; this is an acknowledged duplicate candidate, not a reason to remove either version before a lesson-level transfer review.
- **Linear algebra:** `linear-algebra-source/app/content/` has an owning content index, coverage ledger, pathways and rank files. The previous mathematics gap audit found six published lessons across ranks 08 and 09, with other ranks not yet published at that baseline. The full quant curriculum also contains a linear-algebra course record in `quant-trading/topics.mjs`; preserve it until the academic route has equivalent usable content.
- **Statistics:** `statistics-source/content/chapters/` now contains five chapter groups with theory, problem and solution files (the first four also have easy and medium/hard MCQ files). This is newer evidence than the 2026-12-14 gap audit, which described the registered Mean module as empty. Do not continue repeating the old “empty Statistics” status without checking current app registration, chapter routing, and the learner-facing build.
- **Quant Trading:** `quant-trading/curriculum.mjs` composes dedicated modules for position sizing/Kelly, stochastic processes, options/derivatives, market making, Python, market microstructure, applied statistics and interview preparation. It also retains topic, resource, lab, note and solution registries. The Quant curriculum itself says general mathematical foundations remain in their canonical disciplines.

### Important architecture rule

The existing `docs/CONTENT_PLACEMENT.md` rule is correct and should govern all follow-up work:

- If a learner who never trades still needs the concept, teach it in its canonical academic discipline.
- If the concept depends on financial instruments, market conventions, execution, trading decisions or financial applications, keep that material in Quant Trading.
- Where both apply, split the boundary: academic theory in Mathematics; financial assumptions, interpretation, application and implementation in Quant Trading.

The external repositories should inform coverage and quality review, not create parallel Limitless subjects, registries, progress systems or duplicate lessons.

## 2. Repository-by-repository findings

### A. zcoderz/quant-finance-practice-and-theory

**Best use:** deep mathematical-finance reference, especially stochastic calculus and derivative pricing.

The public README and chapter outline describe a sequence that includes:

- calculus and statistical foundations;
- measure-theoretic probability spaces and conditional expectation;
- filtrations and martingales;
- Brownian motion, stochastic integration, Itô's lemma and SDEs;
- replication, Black–Scholes, Greeks and American exercise;
- Girsanov, risk-neutral pricing, FTAP and Feynman–Kac;
- jump processes, stochastic volatility, volatility-surface engineering and calibration;
- numerical pricing, hedging backtests, model validation and portfolio risk;
- a separate subject-indexed interview track.

The repository's stated pedagogy—fast path, deep dive, worked exercises and full solutions—is worth examining. The chapter outline is especially useful for checking prerequisite order and for identifying topics that a shallow stochastic-processes course can omit.

**Limitless action:** build a topic-level crosswalk from the zcoderz outline to the existing Probability and Quant Trading stochastic-processes/options modules. Prioritise conditional expectation, filtrations, martingales, Brownian construction/properties, stochastic integration, Itô derivation and assumptions, change of measure, completeness/incompleteness, PDE links, and numerical convergence/error analysis. Mark each topic as already strong, present but shallow, absent, or finance-specific. Do not assume every advanced derivatives topic belongs in the core quant-trader path.

### B. shreejitverma/The-Quant-Prep

**Best use:** breadth audit for quant-trader/researcher/developer readiness.

The inspected syllabus indexes show:

- Probability: counting, Bayes, distributions, expectation, joint laws, inequalities/limit theorems, generating functions, order statistics, geometric probability, Markov chains, random walks, martingales, Poisson processes and problem sets.
- Statistics/econometrics: MLE/method of moments, confidence intervals, tests/multiple comparisons, OLS, robust diagnostics, regularisation, Bayesian inference, ARMA, GARCH, cointegration/VAR, Kalman filters, bootstrap and EVT.
- Linear algebra/optimization: vector spaces, spectral theorem, SVD, PSD covariance, PCA, numerical linear algebra, Taylor expansions, convex optimization/KKT, quadratic programming and numerical optimization.
- Stochastic calculus: Brownian motion, Itô integral/lemma, SDEs, FTAP, Girsanov, Feynman–Kac/PDEs, Black–Scholes and jump/Lévy models.
- Derivatives and volatility: carry, parity, trees, Black–Scholes, Greeks, hedging, implied volatility, surfaces, Heston/SABR, Monte Carlo, finite differences, exotics and volatility products.
- Market microstructure: order books, exchange mechanics, spread models, Kyle/adverse selection, market impact, execution, routing and order-book imbalance.

A sampled probability note demonstrates more than formula summaries: it states assumptions, gives counterexamples for pairwise versus mutual independence, links concepts across topics and explains sequential Bayesian updating. The inequalities/limit-theorems note includes proof sketches and conditions, including a Cauchy-distribution counterexample to naive LLN intuition. A sampled FTAP note distinguishes discrete and continuous-time theorem conditions and explains replication, state prices and equivalent martingale measures.

**Limitless action:** use this repository as a checklist, not a target number of topics or flashcards. Compare the actual Limitless lesson depth and assessment reasoning against selected strong notes. The Quant Prep's large card bank is not a reason to inflate Limitless question counts; apply the existing reasoning-first authoring standard.

### C. FerCorcuera/mit-quant-finance

**Best use:** academic-course structure and computational companion.

The README describes personal notes, assignments and implementations based on MIT OpenCourseWare's “Topics in Mathematics with Applications in Finance,” MITx material and other textbooks. Its topic map includes probability, statistics, linear algebra, calculus, stochastic processes, quantitative finance and machine learning. It describes a theory → implementation → simulation → finance-application workflow.

**Limitless action:** inspect individual notebooks only when a particular topic needs a computational demonstration or a second derivation. Verify every formula and implementation independently. Do not label this repository as official MIT courseware or assume its notes reproduce the full course.

### D. muntazirabidi/quant-finance

**Best use:** supplementary mathematical breadth and applied-project map.

Its README describes a Cambridge Mathematical Tripos-inspired structure, including statistics, probability, applied probability, stochastic calculus, financial theory, Bayesian inference, Markov chains, Monte Carlo, time-series and machine-learning applications, plus projects such as pair trading and volatility clustering.

**Limitless action:** use it to spot possible omissions in the statistics/probability-to-finance bridge. Inspect actual source files before borrowing an exercise pattern or making any quality judgment. The README alone does not establish derivation depth, correctness or assessment quality.

### E. patrick-t98/quantitative-finance-notebooks

**Best use:** computational illustrations and numerical experiments.

Its README lists set theory/probability, random variables, expectation/convergence, inference, Bayesian methods, regression, ARMA/SARIMA/GARCH, log returns, GBM, Itô–Doeblin, Black–Scholes, Greeks, SDEs, jump processes and exotic/American options. It also points to textbooks and related repositories.

**Limitless action:** use as a notebook cross-check for simulations, plots and numerical examples. A simulation can reveal intuition or catch a numerical implementation error; it cannot replace a proof or establish a general theorem.

### F. cwzx/mqf and Carlos-CaMa/Quant_Finance_Notebooks

**Best use:** follow-up notebook/resource inspection.

Both repository identities are discoverable on GitHub. The present pass did not establish sufficient README and individual-file evidence to assess their teaching quality or exact coverage. Do not rely on the earlier shortlist's topic descriptions as verified until the actual default-branch files are inspected.

## 3. Crosswalk: external coverage versus Limitless priorities

| Area | External signal | Current Limitless position | Recommended action |
|---|---|---|---|
| Probability foundations | The Quant Prep and zcoderz cover conditioning, joint laws, convergence and advanced probability | Probability has a mature canonical source and explicit coverage ledger | Audit lesson depth and proofs; add only genuinely missing core concepts |
| Combinatorics | The Quant Prep has counting, occupancy and geometric probability | Probability already owns substantial counting; separate Combinatorics is planned | Do not duplicate. Extend canonical probability coverage or wait for the proper subject owner |
| Mathematical statistics | The Quant Prep offers MLE, sufficiency-adjacent theory, testing and asymptotics | Statistics chapter sources are present; learner-facing registration/readiness needs fresh verification | Reconcile chapter files with registered routes and verify estimation/inference depth |
| Linear algebra | The Quant Prep has spectral methods, SVD, PSD, PCA and optimization | Academic source exists but is partial at the prior inspected baseline | Continue the canonical course; prioritize vector spaces, projections/least squares, eigen/SVD, PSD/covariance and numerical stability |
| Optimization | The Quant Prep covers convexity, KKT and portfolio solvers | General Optimization is planned; Quant has finance-specific optimization links | Keep general theory in Mathematics when the canonical destination is ready; retain portfolio objectives and constraints in Quant |
| Stochastic processes | zcoderz and The Quant Prep give a much deeper process-theory progression | Probability has Markov/random walk/martingale/Poisson coverage; Quant has a six-lesson stochastic-processes course | Perform the detailed overlap split; add filtration, stopping-time and continuous-time depth where genuinely absent |
| Stochastic calculus | zcoderz is the strongest deep reference; The Quant Prep gives an interview-ready structured track | Quant options and stochastic-processes modules provide some applied foundations; a canonical Mathematics stochastic-processes destination is planned | Develop only after prerequisites and ownership are mapped; focus on rigorous Itô integral/lemma, SDE solution concepts, measure change and pricing assumptions |
| Statistical research | The Quant Prep covers time series, bootstrap, robust inference, EVT and Kalman models | Quant statistics course includes returns, sampling uncertainty, testing, multiple testing, regression and validation | Compare lesson-by-lesson; prioritize dependence-aware inference, time series, EVT and state-space gaps |
| Derivatives/numerics | zcoderz and The Quant Prep cover pricing, surfaces, calibration, Monte Carlo and PDE methods | Quant options/derivatives exists; exact advanced numerical depth not established in this pass | Inspect before adding. Likely high-value extensions: variance reduction, convergence/error analysis, Greeks estimation, PDE stability and calibration diagnostics |
| Microstructure/market making | The Quant Prep provides broad models; Limitless already has dedicated applied modules | Quant owns both market-microstructure and market-making courses | Compare advanced model coverage (Kyle, Roll, queueing, impact, execution) rather than adding another introductory course |
| Quant interview reasoning | The Quant Prep and zcoderz maintain separate interview tracks | Limitless has a quant interview-prep course and a rigorous probability bank | Improve unfamiliar, multi-step reasoning and explanation; avoid growing formula-recall cards |

## 4. Highest-value gaps to investigate next

These are **audit targets**, not yet claims that a topic is absent:

1. **Linear algebra depth:** inner-product spaces, projections, least squares, spectral theorem, SVD, PSD covariance, numerical conditioning and matrix perturbation.
2. **Mathematical statistics:** likelihood, sufficiency, Fisher information, estimator bias/consistency/efficiency, asymptotic normality, likelihood-ratio tests and dependence-aware inference.
3. **Stochastic-process foundations:** filtrations, adaptedness, stopping times, optional stopping hypotheses, martingale convergence, quadratic variation and Brownian path properties.
4. **Stochastic calculus:** construction/interpretation of the Itô integral, Itô formula from quadratic variation, SDE existence/uniqueness at an appropriate level, Girsanov assumptions and risk-neutral measure interpretation.
5. **Numerical finance:** Monte Carlo variance reduction, discretization bias, convergence diagnostics, finite-difference stability/consistency, Fourier methods and calibration identifiability.
6. **Empirical finance:** serial dependence, volatility clustering, heavy tails, multiple testing, data snooping, regime shifts, transaction-cost-aware validation and realistic execution assumptions.

Before authoring any of these, inspect the owning Limitless lesson IDs and coverage ledgers. If the material exists but is shallow, improve that lesson. If it belongs to a partial or planned subject, follow the existing placement/readiness policy and keep the current Quant material usable.

## 5. Adoption and licensing rules

- Treat external repositories as research leads and comparison material, not as curriculum to ingest wholesale.
- Do not copy long passages, problem statements, worked solutions, diagrams or notebook code without checking the repository license and complying with its terms.
- Prefer primary textbooks, papers, lecture notes and official market/exchange documentation for source-backed derivations and market conventions.
- Write original explanations and original problem variants. Cite the mathematical source and state assumptions.
- Re-derive every mathematical claim. Check calculations computationally where useful, but do not treat numerical checks as proof.
- Record the exact repository path, commit SHA and file reviewed when a specific external idea materially informs a future change. Recheck upstream before adopting because public repositories change.

## 6. Scope and limitations of this audit

This is a **repository-level and selected-file audit**, not a complete correctness audit of every external chapter or every Limitless lesson. The external comparisons rely on public repository metadata, README files, chapter indexes and a small sample of actual notes. The Limitless comparison uses the current main tree, its existing placement policy, the Probability coverage ledger, Quant Trading curriculum sources and the available Mathematics gap-audit snapshot. The older 2026-12-14 gap audit is not treated as current evidence where later source files exist.

No external content has been copied into learner-facing lessons. No course IDs, question IDs, routes, registrations, progress records or learner data have been changed.

## 7. Sources inspected

- Limitless `docs/CONTENT_PLACEMENT.md`, `probability-source/app/content/coverage.ts`, `quant-trading/curriculum.mjs`, `quant-trading/math-links.mjs`, `quant-trading/topics.mjs`, `linear-algebra-source/app/content/` and `statistics-source/content/chapters/`.
- [zcoderz README](https://github.com/zcoderz/quant-finance-practice-and-theory) and [chapter outline](https://github.com/zcoderz/quant-finance-practice-and-theory/blob/main/chapters/CHAPTER_OUTLINE.md).
- [The Quant Prep README](https://github.com/shreejitverma/The-Quant-Prep), [Probability index](https://github.com/shreejitverma/The-Quant-Prep/blob/main/01-Probability/README.md), [Statistics index](https://github.com/shreejitverma/The-Quant-Prep/blob/main/02-Statistics-and-Econometrics/README.md), [Linear Algebra index](https://github.com/shreejitverma/The-Quant-Prep/blob/main/03-Linear-Algebra-and-Optimization/README.md), [Stochastic Calculus index](https://github.com/shreejitverma/The-Quant-Prep/blob/main/04-Stochastic-Calculus/README.md), and selected notes from those sections.
- [MIT Quant Finance](https://github.com/FerCorcuera/mit-quant-finance).
- [muntazirabidi/quant-finance](https://github.com/muntazirabidi/quant-finance).
- [patrick-t98/quantitative-finance-notebooks](https://github.com/patrick-t98/quantitative-finance-notebooks).
- [cwzx/mqf](https://github.com/cwzx/mqf).
- [Carlos-CaMa/Quant_Finance_Notebooks](https://github.com/Carlos-CaMa/Quant_Finance_Notebooks).


## 8. Verified Phase 1 follow-up (2026-12-26)

The first three priority repositories have now had their default-branch commit, tree, licence status and selected source files inspected. The detailed evidence, exact commit SHAs, sampled file paths, Limitless crosswalk, and the Brownian-motion correctness rejection are recorded in [Phase 1 verification](QUANT_MATH_REFERENCE_AUDIT_PHASE1_2026-12-26.md).

Key corrections to the earlier repository-level assessment:

- `zcoderz/quant-finance-practice-and-theory` is the primary deep-reference candidate, but remains subject to chapter-level proof and solution review; its MIT licence is declared.
- `FerCorcuera/mit-quant-finance` is a computational supplement, not official MIT courseware; no licence file was found, and sampled notebooks require checking their claims against the actual code.
- `muntazirabidi/quant-finance` is downgraded to a topic-discovery source after a sampled Brownian-motion note failed a basic correctness check; no licence file was found.
- Current Probability and Statistics source owners were rechecked on `main`; older gap-audit snapshots must not be repeated as current readiness claims.

This follow-up does not copy external material or alter learner-facing curriculum content.


## 9. Remaining shortlist repositories verified (2026-12-26)

The remaining four candidates have now had their default branches, commit snapshots, licence metadata and selected files inspected. The evidence and updated seven-repository classification are recorded in [Phase 2 verification](QUANT_MATH_REFERENCE_AUDIT_PHASE2_2026-12-26.md).

The Quant Prep is the strongest breadth cross-check; Patrick's and Carlos-CaMa's repositories are computational supplements with AGPL-3.0 licences; cwzx/mqf is a much older C++ implementation project with no licence file found. The selected-file scope remains limited and does not certify any repository in full.


## 10. Limitless gap register (2026-12-26)

The source comparison has been mapped to current-main lesson owners and stable IDs in [the quant-mathematics gap register](QUANT_MATH_REFERENCE_GAP_REGISTER_2026-12-26.md). The highest-priority missing layer is a rigorous continuous-time stochastic-calculus progression: Itô integration/formula, SDE solution concepts, and theorem-level Girsanov/FTAP/Feynman–Kac assumptions. Existing Brownian motion, martingale, change-of-measure, Statistics and Linear Algebra material is explicitly classified so that future work does not duplicate owners or rely on stale “empty course” claims.

This is a prioritized audit register, not an instruction to add all advanced topics immediately. Any additions must preserve current course ownership and pass the established mathematical quality standard.


## 11. Stochastic-calculus deep audit (2026-12-26)

Representative Itô-integral, Itô-formula, SDE and Girsanov statements have now been independently checked. The findings are in [the stochastic-calculus deep audit](QUANT_MATH_STOCHASTIC_CALCULUS_DEEP_AUDIT_2026-12-26.md).

Important authoring correction: “adapted” alone is not a sufficient general measurability condition for an Itô integrand. State predictable/progressively measurable admissibility, distinguish expected square-integrability from pathwise finite energy, and distinguish a positive local martingale from a true martingale when defining a changed measure. The deep audit records the derivations and representative checks.


## 12. Stochastic Processes subject proposal (2026-12-26)

A draft course proposal now uses the existing planned Mathematics → Probability and Stochastic Mathematics → Stochastic Processes taxonomy node. It defines prerequisites, a nine-unit sequence, outcomes, the boundary with Probability and Quant Trading, problem-bank standards, reference strategy and technical safeguards. See [Stochastic Processes course proposal](STOCHASTIC_PROCESSES_COURSE_PROPOSAL_2026-12-26.md).

This is a proposal only: no taxonomy node, registration, learner-facing lesson, question bank or pathway has been changed.
