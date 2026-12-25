# External Quantitative-Finance Mathematics Reference Audit

**Status:** Draft proposal  
**Owner:** Limitless Mathematics  
**Date opened:** 2026-12-25  
**Decision sought:** Approve a source-led audit and gap-analysis process. This document does not propose importing external content.

## 1. Purpose

Evaluate a small set of external quantitative-finance and mathematical-finance repositories as research references for improving Limitless. The audit will answer four questions:

1. What mathematical topics, prerequisites, and applications does each source actually cover?
2. Where is Limitless already stronger, weaker, or materially different?
3. Which external explanations, derivations, worked examples, computational demonstrations, or exercise designs are worth learning from?
4. Which gaps should Limitless develop independently, and in what order?

The goal is not to maximize topic counts or reproduce another curriculum. Limitless should retain its own architecture, lesson identities, pedagogy, and rigorous content standard.

## 2. Candidate sources

The following are **candidate references supplied for investigation**, not yet validated endorsements. Repository contents, maintenance state, licenses, and the claims below must be checked directly before scoring.

| Candidate | Initial research hypothesis | Audit emphasis |
|---|---|---|
| [zcoderz/quant-finance-practice-and-theory](https://github.com/zcoderz/quant-finance-practice-and-theory) | Broad, theory-oriented mathematical-finance reference | Measure/probability foundations, martingales, Brownian motion, Itô calculus, SDEs, pricing, worked solutions |
| [FerCorcuera/mit-quant-finance](https://github.com/FerCorcuera/mit-quant-finance) | Academic course material and computational accompaniment | Prerequisite structure, probability, linear algebra, optimization, time series, portfolio theory, code/notebooks |
| [muntazirabidi/quant-finance](https://github.com/muntazirabidi/quant-finance) | Tripos-inspired mathematical preparation | Probability, statistics, applied probability, Bayesian methods, Markov chains, stochastic calculus |
| [shreejitverma/The-Quant-Prep](https://github.com/shreejitverma/The-Quant-Prep) | Broad quant-role preparation map | Topic breadth, exercise quality, market microstructure, research/development/trading distinctions |
| [patrick-t98/quantitative-finance-notebooks](https://github.com/patrick-t98/quantitative-finance-notebooks) | Notebook-based demonstrations | Statistical inference, regression, time series, Bayesian methods, stochastic processes, derivatives |
| [cwzx/mqf](https://github.com/cwzx/mqf) | Mathematical and numerical implementation reference | Distributions, copulas, stochastic processes, numerical SDEs, portfolio theory, PDE methods |
| [Carlos-CaMa/Quant_Finance_Notebooks](https://github.com/Carlos-CaMa/Quant_Finance_Notebooks) | Advanced computational finance examples | Fourier methods, option pricing, Lévy processes, Kalman filters, SDE simulation |

### Adjacent references (not part of the initial repository score)

- [MIT OpenCourseWare — Stochastic Processes II](https://ocw.mit.edu/) may be used as an academic cross-check for relevant stochastic-process topics. The exact lecture and course mapping must be verified.
- [SciML DifferentialEquations.jl](https://github.com/SciML/DifferentialEquations.jl) is a numerical-software/tooling reference, not a substitute for a mathematical curriculum. Consider it only when assessing computational experiments and solver demonstrations.
- Quant Finance Institute material linked through LinkedIn is a discovery lead only; identify the original source, author, and license before relying on it.

## 3. Audit principles

1. **Verify before evaluating.** Inspect the actual repository tree, README, source files, notebooks, exercise sets, solutions, commit history, license, and build/run requirements. Do not treat search snippets or repository descriptions as proof.
2. **Separate coverage from quality.** A topic being present does not mean it is taught well.
3. **Compare like with like.** Distinguish textbooks, lecture notes, interview roadmaps, exercise banks, and computational notebooks.
4. **Trace prerequisites.** Record whether a source develops the mathematics it uses or assumes it.
5. **Verify mathematical claims independently.** Re-derive important results, check assumptions and edge cases, and execute computational examples only where execution is meaningful.
6. **Do not copy.** External material is for research and comparison. Any new Limitless explanations and exercises must be independently authored. Check licenses before considering any reuse, and do not reproduce copyrighted passages or problem sets.
7. **Preserve Limitless architecture.** Keep existing lesson IDs and curriculum organization unless a separately justified architecture change is approved.
8. **Prefer depth over padding.** A missing topic is a legitimate finding; do not fill it with shallow recall questions.

## 4. Coverage map

Each topic will be mapped against the current Limitless curriculum and each candidate source. Use these statuses:

- **Strong:** coherent instruction, sound derivations, explicit assumptions, and meaningful practice or applications.
- **Partial:** present but shallow, fragmented, dependent on unexplained prerequisites, or weakly exercised.
- **Absent:** no meaningful coverage found.
- **Unverified:** source material or claims have not yet been inspected.
- **Not applicable:** outside the source's intended scope.

Initial topic groups:

### A. Probability and combinatorics
- Probability spaces and events
- Conditional probability, Bayes' rule, independence
- Counting, combinatorial identities, recurrence and asymptotic reasoning
- Random variables, expectation, variance, covariance
- Conditional expectation and its structural properties

### B. Distributions and limit theory
- Discrete and continuous distributions
- Joint distributions, transformations, order statistics
- Modes of convergence
- Laws of large numbers and central limit theorems
- Concentration bounds and tail behaviour

### C. Statistics and inference
- Sampling distributions and standard errors
- Estimation, likelihood, Bayesian inference
- Confidence intervals and hypothesis testing
- Regression, regularization, diagnostics
- Multiple testing, selection bias, dependence, non-stationarity
- Time-series methods and forecast evaluation

### D. Linear algebra and optimization
- Vector spaces, linear maps, rank, eigenstructure
- Positive-definite matrices and quadratic forms
- Least squares, projections, matrix decompositions
- Convexity, constrained optimization, Lagrange multipliers
- Portfolio optimization and covariance estimation

### E. Stochastic processes and stochastic calculus
- Markov chains and continuous-time Markov processes
- Poisson processes and counting processes
- Martingales, filtrations, stopping times
- Brownian motion and quadratic variation
- Itô integral, Itô's lemma, SDEs
- Change of measure and risk-neutral valuation, where covered

### F. Numerical methods and Monte Carlo
- Random-number generation and simulation validation
- Monte Carlo estimation, variance reduction, convergence/error analysis
- Numerical integration and optimization
- Numerical SDE methods
- PDE and Fourier methods for pricing
- Calibration, sensitivity, stability, and computational cost

### G. Quantitative applications
- Derivatives and no-arbitrage pricing
- Portfolio construction, risk, and position sizing
- Market microstructure, order books, execution, and adverse selection
- Time-series and statistical research design
- Model risk, transaction costs, and realistic assumptions

### H. Mathematical reasoning and pedagogy
- Definitions and prerequisite sequencing
- Derivation and proof quality
- Assumptions, domains, boundary cases, and counterexamples
- Worked-example completeness
- Exercise cognitive demand and novelty
- Answer-key correctness and explanation quality
- Progression from foundations to unfamiliar applications

## 5. Evaluation rubric

Score each dimension from 0 to 4, with evidence and a short rationale. A score without an inspected artifact is not permitted.

| Dimension | 0 | 2 | 4 |
|---|---|---|---|
| Mathematical correctness | Material errors | Mostly sound; gaps or caveats | Independently checked, precise, assumptions explicit |
| Foundational depth | Formula/definition listing | Some derivations; uneven prerequisites | Builds concepts from first principles |
| Proof and reasoning | No meaningful reasoning | Selected proofs or multi-step reasoning | Consistent rigorous reasoning and counterexamples |
| Exercise quality | Recall/repetition | Mixed demand and uneven solutions | Multi-step, unfamiliar, proof-led work with verified solutions |
| Application quality | Unsupported finance labels | Some relevant applications | Correctly modelled applications with limitations and assumptions |
| Computational value | Non-reproducible or decorative code | Useful examples with gaps | Reproducible experiments that illuminate theory |
| Structure and progression | Disorganized | Usable but uneven | Clear prerequisites and coherent progression |
| Maintainability and provenance | Unclear source/license/state | Some metadata or maintenance | Clear license, provenance, dependencies, and maintainability |

**Scoring guidance:** 0 = absent or unusable; 1 = weak; 2 = mixed; 3 = strong; 4 = exceptional. The rubric is diagnostic, not a leaderboard. Report category-level evidence and confidence; do not collapse all dimensions into a single ranking that hides important differences.

## 6. Comparison record

Create one record per candidate with:

- Repository URL, owner, default branch, latest inspected commit and inspection date
- License and any reuse constraints
- Repository type and intended audience
- Relevant paths/files/notebooks, with section or line references
- Topics covered and prerequisite assumptions
- Representative derivations and their independent verification notes
- Representative exercises, solution quality, and cognitive-demand classification
- Computational examples, reproducibility, dependencies, and execution notes
- Strengths, weaknesses, and confidence in each finding
- Limitless lesson IDs that overlap
- Gaps and improvement opportunities
- Recommendation: learn from, cross-check, monitor, or exclude (with reasons)

For Limitless, cite exact lesson IDs and files. A topic-level comparison without traceable lesson references is not a completed audit.

## 7. Work plan and deliverables

### Phase 0 — Baseline and source verification
- Capture the current Limitless Mathematics lesson/topic inventory and stable lesson IDs.
- Inspect each candidate repository's current tree, README, license, and recent activity.
- Verify the claims in the candidate descriptions; correct or remove inaccurate claims.
- Classify each source by type so comparisons remain fair.

**Deliverable:** source register and Limitless baseline map.

### Phase 1 — Focused deep audit
Prioritize in this order:
1. Probability, conditional expectation, distributions, and limit theory.
2. Statistics, estimation, inference, and time series.
3. Linear algebra and optimization.
4. Stochastic processes and stochastic calculus.
5. Numerical methods and Monte Carlo.
6. Derivatives, portfolio/risk, and market microstructure.
7. Proof quality and exercise design across all relevant sources.

For each topic, inspect representative teaching material and exercises rather than relying on repository-level descriptions. Expand to full source coverage when a representative sample reveals a high-value or high-risk issue.

**Deliverable:** evidence-backed comparison matrix with confidence levels.

### Phase 2 — Gap and quality analysis
- Identify Limitless topics that are absent, shallow, incorrectly scoped, or missing prerequisite development.
- Identify where Limitless is already stronger and should not be rewritten.
- Record mathematical corrections separately from pedagogical improvements.
- Rank gaps by foundational importance, quant relevance, and downstream dependency.
- Distinguish a genuine curriculum gap from a source that simply has a different audience.

**Deliverable:** prioritized gap register and proposed lesson-level work items.

### Phase 3 — Independent development proposals
For approved gaps:
- Write original explanations and derivations under the Limitless content standard.
- Create original multi-step and unfamiliar-application exercises.
- Include proofs/counterexamples where mathematically appropriate.
- Verify every answer independently and state assumptions.
- Add computational demonstrations only when they clarify or test the mathematics.
- Preserve lesson IDs and architecture; document any justified additions.

**Deliverable:** independently authored lesson/exercise proposals, each linked to an audit finding.

### Phase 4 — Review and acceptance
- Review source evidence and mathematical verification notes.
- Check that recommendations are actionable and do not duplicate existing strengths.
- Run focused content checks for files changed by implementation work.
- Keep unverified claims and incomplete audits explicitly marked.
- Do not merge the audit proposal or implementation work merely because the comparison document is complete.

**Deliverable:** reviewed audit report and separately scoped implementation PRs.

## 8. Prioritization model

Rank proposed work using these qualitative factors:

1. **Foundational leverage:** how many later topics depend on the concept?
2. **Mathematical severity:** does the gap create incorrect reasoning or unsupported claims?
3. **Quant relevance:** how directly does it support research, trading, pricing, risk, or execution?
4. **Current Limitless weakness:** is the material absent, shallow, or already strong?
5. **Learning value:** will the work improve reasoning rather than merely add facts or question count?
6. **Implementation cost:** can the improvement be made coherently without destabilizing the curriculum?

A serious correctness issue or missing prerequisite takes priority over cosmetic coverage. Do not use popularity, repository size, or raw question count as quality proxies.

## 9. Non-goals

- Importing another repository's textbook, notes, notebooks, or problem bank wholesale.
- Treating interview-preparation breadth as a substitute for mathematical foundations.
- Rewriting Limitless topics solely to match an external source's organization.
- Adding questions to satisfy arbitrary per-lesson quotas.
- Claiming that a repository is mathematically correct based only on stars, popularity, descriptions, or successful notebook execution.
- Claiming full curriculum certification from a representative sample.

## 10. Definition of done

The audit is complete only when:

- Every candidate is inspected directly and its current identity, contents, license, and status are recorded.
- Every requested topic has an explicit coverage status for Limitless and each relevant candidate.
- Material strengths and gaps are backed by exact source paths and Limitless lesson IDs.
- Important mathematical claims and representative solutions have independent verification notes.
- Exercise quality is evaluated for reasoning demand and solution correctness, not just quantity.
- Recommendations are prioritized and each proposed change is traceable to evidence.
- Unverified areas and sampling limitations are disclosed.
- No external material has been copied into Limitless without an explicit, compatible licensing decision.

## 11. Initial execution queue

1. Establish the Limitless baseline from the current mainline and the active Mathematics curation work; do not assume an in-progress branch is already merged.
2. Inspect zcoderz, FerCorcuera, and muntazirabidi first, as the initial high-priority candidates.
3. Build the probability/statistics/stochastic-processes comparison before expanding to computational and interview-roadmap sources.
4. Inspect The Quant Prep, patrick-t98, cwzx/mqf, and Carlos-CaMa for the areas where their formats are most informative.
5. Publish the evidence-backed gap register before proposing curriculum edits.

---

**Current state:** proposal only. No candidate repository has yet been certified, no external content has been adopted, and no claim is made that the audit has been completed.
