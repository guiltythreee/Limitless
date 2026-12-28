# Probability full-curriculum coverage inventory — 27 December 2026

## Purpose and standard

This is a source-level inventory of the published Probability curriculum on the Chapter 2 review branch. It checks whether the canonical lesson catalogue, final assessment bank, and topic coverage ledger reconcile. It is **not** a subject-matter certification, a complete question cold-solve, or evidence that every lesson is already study-ready.

The content standard remains first-principles mathematical teaching: precise definitions, assumptions, derivations, proofs where appropriate, edge cases, meaningful worked examples, and assessments that require reasoning rather than formula recall. A coverage label or question count cannot establish those qualities by itself.

## Reconciliation result

The following checks were performed directly against the branch source files:

- The final assessment bank contains **63 lesson keys**.
- The coverage ledger contains **35 topic areas**.
- The union of the ledger's `lessonIds` contains **63 unique lesson IDs**.
- Every final-bank lesson key appears in exactly one coverage area; there are no duplicate coverage mappings, unmapped bank lessons, or coverage lesson IDs missing from the final bank.
- The final bank contains **666 historical entries**, of which **48 are archived** and **618 are active**.
- The active bank contains **587 multiple-choice** and **31 numeric-response** questions; the historical catalogue contains **625 multiple-choice** and **41 numeric-response** entries, as recorded in the canonical source header and README.
- The 11 archived Chapter 2 questions remain in the historical catalogue; they are not part of active practice.

This establishes structural reconciliation only. It does not establish that the 618 active questions are all pedagogically distinct, well-distracted, or appropriately demanding; answer-key verification is recorded separately.

## Scope inventory

| Coverage scope | Areas | Published lessons | Active questions |
|---|---:|---:|---:|
| Core | 10 | 32 | 353 |
| Elective | 17 | 24 | 220 |
| Enrichment | 7 | 7 | 45 |
| Planned | 1 | 0 | 0 |
| **Total** | **35** | **63** | **618** |

The ledger currently marks **34 areas expanded** and **one area planned**. “Expanded” is the repository's coverage status, not a guarantee of exhaustive textbook coverage or full pedagogical readiness.

## Topic areas represented

### Core

- Sample spaces, events, axioms and set algebra.
- Counting, permutations, combinations and inclusion–exclusion.
- Conditional probability, independence, total probability and Bayes.
- Discrete random variables and standard distributions.
- Continuous random variables and transformations.
- Joint laws, covariance and conditional expectation.
- Inequalities, laws of large numbers, central limit theorem and convergence.
- Negative-binomial waiting times.
- Normal, gamma, exponential and beta distributions.
- Bayesian updating and posterior prediction.

### Elective

- Occupancy, birthday/matching problems and coupon collection.
- Generating functions.
- Geometric probability.
- Borel–Cantelli lemmas and events infinitely often.
- Markov chains and random walks.
- Poisson processes and waiting times.
- Monte Carlo and MCMC.
- Random permutations, derangements and fixed points.
- Sums, convolution and order statistics.
- Joint transformations and Jacobians.
- Chernoff and Hoeffding inequalities.
- Gambler's ruin.
- Branching processes, renewal/queueing models and reliability.
- Bayesian computation and posterior diagnostics.
- Likelihood and statistical estimation.
- Confidence intervals and hypothesis testing.
- Multivariate normal distributions and Gaussian vectors.

### Enrichment

- Martingales and stopping times.
- Advanced measure-theoretic probability.
- Copulas and dependence beyond correlation.
- Heavy tails and extreme values.
- Brownian motion and geometric Brownian motion.
- Change of measure and importance sampling.
- Characteristic functions and a proof of the central limit theorem are also represented as an enrichment lesson in the source catalogue; the ledger scope totals above follow the actual 35-row coverage file.

### Planned

- Stochastic calculus and continuous-time pricing currently has no published lesson IDs or assessment IDs in the coverage ledger. The existing Brownian-motion and geometric-Brownian-motion material is classified separately as enrichment; it must not be mistaken for a complete stochastic-calculus treatment.

## What this audit does and does not certify

**Certified by this inventory**
- The published lesson and final-bank identifiers reconcile one-to-one with the coverage ledger.
- Every published lesson has a bank entry.
- Scope totals and active/archived counts reconcile with the current source.

**Not certified**
- A complete independent cold-solve of all 638 questions that were active before the redundancy retirement; all 618 currently active questions remain covered.
- Full verification of every numerical answer, proof, explanation, and distractor.
- A complete cognitive-demand classification of the active bank against the curriculum's target distribution.
- Whether every lesson's exposition is sufficiently self-contained for a learner encountering the material for the first time.
- Whether every stated coverage acceptance criterion is substantively met by the actual lesson text and examples.
- Mastery, accessibility, or learner outcomes.

The existing Chapter 2 cold-solve and guided-proof audits are narrower evidence and must not be generalized to the full bank. The curriculum depth-additions regression test now checks that the Chapter 2, Markov, Poisson-process, martingale, Bayesian-inference, and expectation/variance lesson additions survive lesson assembly with their key formulas and worked examples; it is not a mathematical proof-checker.

## Review disposition

The course is **structurally reconciled but not yet certified study-ready**. The next subject-matter review must inspect the actual lesson exposition and worked examples alongside the active question bank, verify solutions independently, classify cognitive demand, and retire or repair weak items without preserving them merely to maintain counts. Any future claim of readiness must identify the exact lesson and question scope reviewed and the evidence used.

No production export, learner-progress migration, merge, or deployment is authorized by this audit.
