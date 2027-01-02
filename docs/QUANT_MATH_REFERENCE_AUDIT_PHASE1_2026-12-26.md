# External quant-finance mathematics references — Phase 1 verification

**Audit date:** 2026-12-26  
**Limitless baseline:** `ce590c1472c5295515717d8d9c1e2593bba42d70` (`main`)  
**Scope:** First-pass verification of the three priority repositories, selected source files, licence metadata, and the current Limitless mathematics/Quant Trading owners.  
**Status:** Evidence-backed repository audit; not a complete mathematical certification of any external repository or Limitless course.

## Executive result

The three repositories are not interchangeable:

| Repository | Verified role | Current source snapshot | Licence status | Audit disposition |
|---|---|---|---|---|
| [zcoderz/quant-finance-practice-and-theory](https://github.com/zcoderz/quant-finance-practice-and-theory) | Long-form mathematical finance text with a stochastic-calculus-to-pricing progression | `2e3d11fb055d67411d49db2c3a5eb2e355d4afdb` (2026-07-12) | MIT, declared in repository metadata and `LICENSE` | **Primary reference candidate**, subject to chapter-level correctness review |
| [FerCorcuera/mit-quant-finance](https://github.com/FerCorcuera/mit-quant-finance) | Personal course notes, assignments, Python/R notebooks and simulations | `78a9d3128464887e9a86b65e183e8a00e27a60fb` (2026-12-18) | No licence file found in the default-branch tree | **Computational supplement only**; do not reuse code or text absent permission |
| [muntazirabidi/quant-finance](https://github.com/muntazirabidi/quant-finance) | Cambridge Tripos-inspired notes, interview-preparation files and applied projects | `99934cc04b9b119ed547c4a2d3b605e13b341d45` (2025-04-09) | No licence file found in the default-branch tree | **Low-trust supplementary index**; one inspected Brownian-motion note contains major mathematical errors |

A repository's README, star count, exercise count or stated learning philosophy is not evidence that its mathematics is correct. Only inspected files are described below; no repository is certified wholesale.

## 1. zcoderz — deep mathematical-finance reference

**Snapshot:** `2e3d11fb055d67411d49db2c3a5eb2e355d4afdb`  
**Licence:** MIT.  
**Observed structure:** 172 tree entries, including 32 numbered textbook chapters, a separate interview track, 81 solution files, study guides, and scripts. The README reports 502 worked solutions; `solutions/README.md` separately estimates 2,500+ problems solved. These may count different things, but the metrics are not defined consistently enough to treat either as independently verified.

### Files sampled

- `chapters/ch03_measure_theory_probability_spaces.md`
- `chapters/ch04_random_variables_conditional_expectation.md`
- `chapters/ch06_martingales_fair_games.md`
- `chapters/ch08_stochastic_integration.md`
- `chapters/ch09_ito_lemma_applications.md`
- `chapters/ch14_change_of_measure_girsanov.md`
- `chapters/ch15_risk_neutral_pricing_fundamental_theorems.md`
- `solutions/README.md`

### Positive evidence

The sampled chapters follow a useful dependency chain: probability spaces and measurability → conditional expectation → filtrations/martingales → Brownian motion → stochastic integration → Itô's formula → change of measure and pricing theory. Chapter 8 explicitly builds the Itô integral from simple predictable processes and an (L^2) extension, and discusses the Itô isometry. Its detailed text also states the square-integrability condition and explains the predictable/progressively measurable integrand requirement. Chapter 9 includes a Taylor/quadratic-variation derivation of Itô's formula rather than presenting only a formula card.

This is a strong **topic-sequencing and depth reference** for future work on stochastic processes, stochastic calculus and derivative-pricing foundations.

### Cautions and review work

- The short Chapter 8 “Fast Path” compresses the martingale condition to “square-integrable integrand”; the detailed chapter supplies the measurability/predictability qualification. Limitless should preserve the full assumptions in any explanation or summary.
- Chapter-level claims, proofs, worked solutions and numerical examples have not all been independently checked. The presence of long proofs and many solution files is not a correctness guarantee.
- Reconcile the README's “502 worked solutions” with the solutions index's “2,500+ estimated problems solved” before using these counts in any comparison.
- The separate interview track should not determine Limitless's curriculum structure. Use it only as a possible source of problem-family coverage after mathematical verification.

**Disposition:** retain as the highest-priority external reference in this first sample. Use exact chapter paths as audit leads; independently derive all Limitless content. The MIT licence permits reuse subject to its terms, but no direct copying is proposed.

## 2. FerCorcuera — academic/computational notebook supplement

**Snapshot:** `78a9d3128464887e9a86b65e183e8a00e27a60fb`  
**Licence:** no `LICENSE` file appears in the inspected default-branch tree. The README describes a personal study repository using material from MIT OpenCourseWare, MITx and other texts; it is not an official MIT repository.

**Observed tree:** 42 entries, including probability/CLT, portfolio theory, optimisation, stochastic-process simulations, time-series models and a small number of Python/R/Notebook files.

### Files sampled

- `probability/Central_Limit_Theorem/Central_Limit_Theorem.ipynb`
- `optimization/critical_points.ipynb`
- `Portfolio Theory/optimal_risk_and_allocation_on_BSCUSDCP.ipynb`
- `Stochastic Processes/Monte Carlo Simulations/` (directory-level inventory)

### Findings

The CLT notebook is a useful illustration of how binomial distributions change as the number of trials increases and how standardisation changes the plotted distribution. However, the displayed “sample mean” is calculated as the exact sum of support values times their binomial PMF; it is an exact distributional expectation, not an empirical sample mean. The notebook is a visual example, not a proof or a broad verification of the Central Limit Theorem.

The sampled optimisation notebook contains plot labels that do not match the function actually computed in at least one cell. That is a small but concrete reason to validate notebook code, equations, axes and interpretations before using a figure or result.

**Disposition:** useful for ideas for simulations and computational demonstrations. Do not use it as a source of formal proofs or as a substitute for mathematical exposition. Because no licence was found, do not copy notebook code, text or figures without obtaining permission.

## 3. muntazirabidi — supplementary breadth map, with a correctness warning

**Snapshot:** `99934cc04b9b119ed547c4a2d3b605e13b341d45`  
**Last commit on the inspected default branch:** 2025-04-09.  
**Licence:** no `LICENSE` file appears in the inspected default-branch tree.  
**Observed tree:** 618 entries, including interview-preparation questions, Cambridge-oriented study notes, PDFs, notebooks and project material.

The README's Cambridge Mathematical Tripos framing and topic list are useful as a **coverage index**, not evidence of mathematical quality. A sampled probability question on the geometric distribution is essentially direct formula recall, which is not a model for Limitless's reasoning-led problem bank.

### Critical mathematical defect found

File: `learning_notes/financial_theory/BM_1d_2d.md`

The note claims that the expected number of zeros of standard one-dimensional Brownian motion on ([0,T]) is (2sqrt{T}/pi). This is false: Brownian motion started at zero has infinitely many zeros in every positive time interval, almost surely. Its zero set is not a finite point-count with the stated expectation.

The same note then treats the integral of a two-dimensional Brownian transition density at the origin as an expected count of exact path intersections. Occupation density is not a count of hitting times; the argument does not establish the claimed result. The note also gives a correlation adjustment without a valid derivation and its stated scaling conclusions are internally inconsistent.

These are not cosmetic presentation issues. They invalidate the note as a source for Brownian zero-count or path-intersection results. The correct response is to reject those claims, not to patch the constants or reuse the derivation.

**Disposition:** do not use this note or its formulas in Limitless. Keep the repository only as a source of possible topic leads, and independently verify any other item before considering it. No text, solutions, PDFs or notebook code should be imported absent a licence or permission.

## 4. Limitless baseline crosswalk

The audit was checked against the current `main` tree, not against unmerged curation branches.

### Canonical Probability owner

`probability-source/app/content/coverage.ts` is the authoritative coverage ledger. It already records expanded coverage for:

- inequalities, LLN, CLT and convergence — lesson IDs `limit-theorems`, `limit-theorems-deep`;
- Markov chains and random walks — `markov`, `markov-chain-analysis`;
- Poisson processes and waiting times — `poisson-processes`;
- martingales and stopping times — `martingales`;
- Monte Carlo and MCMC — `monte-carlo`, `mcmc`;
- advanced measure-theoretic probability — `measure-theoretic-foundations`;
- Brownian motion and geometric Brownian motion — `brownian-motion`;
- change of measure and importance sampling — `change-of-measure`.

The quant-finance pathway in `probability-source/app/content/pathways.ts` already links these probability foundations. Do not create a parallel Probability course or duplicate these lesson IDs.

### Quant Trading owner

`quant-trading/curriculum-stochastic-processes.mjs` contains six applied lessons: random walks and ruin, Markov chains, martingales/stopping times, Poisson arrivals, Brownian motion/diffusion, and stationarity/autocorrelation/ergodicity. This is a finance-facing course and should retain its financial modelling and trading interpretation.

The existing placement policy in `docs/CONTENT_PLACEMENT.md` remains the boundary: general mathematics belongs in its canonical academic discipline; instrument, market, execution and trading-specific assumptions/applications belong in Quant Trading. Split topics where both are needed.

### Statistics owner

`statistics-source/app/content/chapters.ts` currently registers five chapters: descriptive statistics/heavy tails; random variables and moments; sampling distributions/LLN/CLT; point estimation; and maximum likelihood estimation. This is newer evidence than older gap-audit snapshots that described Statistics as empty. Do not repeat that obsolete status.

## 5. Phase 1 conclusions and prioritized work

1. **Use zcoderz for the deep stochastic-finance topic crosswalk**, starting with conditional expectation, filtrations, martingales, Brownian motion, Itô integration, Itô's formula, Girsanov/change of measure, FTAP and Feynman–Kac. Audit assumptions and proofs before using any particular result.
2. **Use FerCorcuera only for computational inspiration**, with independent checks of formulas, code, axes and claims. No licence was found, so do not reuse its material.
3. **Downgrade muntazirabidi to a topic-discovery source**. The sampled Brownian note fails a basic mathematical correctness check; other files must be assessed individually.
4. **Do not add duplicate Probability or introductory stochastic-process lessons.** The current Probability ledger already owns substantial discrete and continuous probability foundations. The next gap question is whether Limitless needs a distinct, mathematically rigorous stochastic-calculus progression, and where its academic theory should live relative to Quant Trading's applied course.
5. **Do not inflate question counts.** A routine geometric-distribution plug-in is not a reason to add another question. Any future additions must meet the existing Limitless reasoning, proof, assumption and independent-verification standard.
6. Continue with the remaining candidates from the original shortlist only after verifying their default-branch trees, current commits, licences and representative source files. No external prose, exercises, solutions, code or diagrams have been copied.

## 6. Limits of this pass

This pass inspected three of the seven original candidates and sampled selected files rather than auditing every chapter/notebook. The Brownian-motion defect is a verified rejection of that specific note, not a claim that every file in its repository is wrong. Likewise, the positive zcoderz assessment is a reference-priority decision, not a certification of its entire textbook. No learner-facing content, course registry, question bank, lesson ID, route, progress record or production deployment was changed.
