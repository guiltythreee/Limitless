# Probability cognitive-demand and redundancy audit — 27 December 2026

**Scope:** First-pass quality audit after completion of the active-bank answer-key cold-solve. This document records evidence-backed retirements and establishes the classification standard for the remaining item-by-item review.

## Current bank status

- Historical catalogue: **666 questions** across 63 published lessons.
- Current active bank: **615 questions** — 584 multiple-choice and 31 numeric-response.
- Archived for historical resolution: **51 questions** — 41 multiple-choice and 10 numeric-response.
- An earlier 638-question active baseline was independently cold-solved before the first targeted retirement passes. Later additions have separate, scoped verification records: all 9 martingale questions, all 12 generating-functions questions, and the two latest equally-likely additions have been independently re-derived and regression-checked. This is not a claim that every current question, explanation, distractor, or learning flow has received a fresh end-to-end audit.
- Correct answer keys are necessary but not sufficient for study readiness. This audit does not yet certify every explanation, distractor, lesson exposition, accessibility path, or cognitive-demand classification.

## Redundancy decisions

Twenty-two repetitive questions (three initial formula drills, one finite-support expectation, three base-rate posterior variants, four occupancy/coupon-collector repetitions, one factory-source posterior, one symmetric gambler's-ruin variant, and nine foundational probability repetitions) were retired without replacement. Their original array positions and stable keys remain in the historical catalogue so old attempts, bookmarks, drafts, and test records continue to resolve.

| Stable key | Decision | Reason |
|---|---|---|
| `gamma-beta-distributions:1` (`new-V11`) | Retired | It asks for the variance of Beta(3,3) by direct substitution into the same Beta variance formula already exercised by `gamma-beta-distributions:2` (`new-R13`, Beta(2,8)). The skewed Beta(2,8) example is retained; a second parameter-only substitution does not add a distinct reasoning demand. |
| `negative-binomial:3` (`new-V09`) | Retired | It is a second-success-on-a-fixed-trial point-mass calculation, differing from `negative-binomial:5` only in numerical parameters. |
| `negative-binomial:5` (`legacy-395`) | Retired | It is the same second-success-on-a-fixed-trial point-mass template as `negative-binomial:3`. The bank retains `negative-binomial:0` (`new-G13`) as a representative fixed-trial negative-binomial probability with a nontrivial third-success condition, alongside distinct expectation, variance, CDF, sequential-stage, and waiting-time questions. |
| `random-variables:3` (`new-N37`) | Retired | It is a second direct finite-support expectation plug-in. The bank retains `random-variables:0` (`new-R39`), which requires a weighted expectation over five support points; the repeated three-point substitution adds no new method. |
| `simpson-prosecutor:1` (`new-V04`) | Retired | A 100-candidate forensic-test posterior is another direct base-rate calculation. The larger-database DNA case (`new-SP1`) remains as the representative rare-event application. |
| `simpson-prosecutor:12` (`simpson-prosecutor-b05`) | Retired | A one-guilty-in-100,000 false-positive calculation repeats the same prior-times-likelihood-ratio calculation without a new inference structure. |
| `simpson-prosecutor:14` (`simpson-prosecutor-b07`) | Retired | A one-guilty-in-one-million false-positive calculation is a parameter-only variant of the same base-rate template; the retained DNA example already teaches the required reasoning. |
| `occupancy-coupon:1` (`occupancy-b05`) | Retired | A four-person birthday-collision calculation is a small-parameter substitution of the same birthday formula used by the retained 23-person canonical example. |
| `occupancy-coupon:11` (`occupancy-b07`) | Retired | The five-balls/three-bins no-empty-bin event duplicates the exact counting question in `advanced-counting:4`; the counting foundation is retained. |
| `occupancy-coupon:14` (`coupon-collector-b07`) | Retired | It repeats the coupon-collector (P(T>n)) inclusion–exclusion template with three types; the four-type version at `occupancy-coupon:15` is retained. |
| `occupancy-coupon:3` (`coupon-collector-b04`) | Retired | The expected number of draws to collect five coupon types is another direct (nH_n) substitution; the canonical six-face die coupon-collector example and the non-uniform/partial-state variants remain. |
| `bayes:2` (`bayes-foundations-q1`) | Retired | A third-machine defect posterior duplicates the source-attribution calculation already retained in the two-supplier Conditional Probability example and the three-supplier Total Probability example. |
| `gamblers-ruin:1` (`gamblers-ruin-b05`) | Retired | It is a symmetric two-state hitting-probability plug-in using the same first-step system as the retained asymmetric example at `gamblers-ruin:5); the asymmetric case is more informative. |
| `events-operations:6` (`priority-event-01`) | Retired | A direct symmetric-difference substitution repeats the exactly-one calculation retained in `properties:1`, which requires first recovering the intersection from the union. |
| `events-operations:7` (`priority-event-02`) | Retired | A direct three-event probability inclusion–exclusion substitution repeats the same seven-term operation as the retained count-based application at `events-operations:4` (`new-R11`). The count-based version supplies a concrete multi-set context and more diagnostic overlap-error distractors; retaining both would add no distinct method. |
| `probability-counting:5` (`new-F32`) | Retired | It is a second two-dice stopping race where the game ends on either of two totals; the retained 7-versus-11 race covers the same first-hit ratio. |
| `de-morgan:11` (`priority-demorgan-05`) | Retired | Counting integers divisible by neither 2 nor 3 repeats the same divisibility-complement calculation already represented by `de-morgan:1`. |
| `de-morgan:4` (`new-W16`) | Retired | Three identical component reliabilities give a direct complement product; the retained heterogeneous sensor example uses the same rule with distinct probabilities. |
| `probability-counting:0` (`E40`) | Retired | A four-roll at-least-one-six substitution is subsumed by the retained threshold and comparison questions using the same complement method. |
| `exhaustive-partitions:5` (`priority-part-01`) | Retired | A direct three-group weighted-average substitution repeats the retained total-probability example with different parameters. |
| `axioms:8` (`priority-axioms-01`) | Retired | It repeats the Fréchet lower-bound consistency check already exercised by `axioms:7`, with only different probabilities. |
| `axioms:11` (`priority-axioms-04`) | Retired | It repeats the distinction between nonempty null events and impossible events already tested by `axioms:2`. |
| `random-permutations:7` (`random-permutations-b09`) | Retired | It repeats the fixed-point count ({n\choose k}D_{n-k}) already tested by `random-permutations:1`, with different n and k. |

No replacement questions were added to preserve a quota. The target distribution is a quality guide, not a reason to keep or create weak items.

## Cognitive-demand classification standard

Each active item is to be classified by the reasoning actually required, not by its difficulty label, wording length, or numerical complexity.

| Category | Evidence required |
|---|---|
| Conceptual understanding | Interprets a definition, theorem, implication, model assumption, or structural distinction; a correct response depends on understanding rather than recalling a label. |
| Routine foundations | Executes a standard, appropriately foundational calculation or theorem in a familiar form. Keep only where it supports later reasoning and is not a redundant parameter substitution. |
| Multi-step reasoning | Requires a coherent chain of at least two nontrivial steps, such as conditioning then normalising, decomposing a variance, or solving a recurrence. |
| Unfamiliar applications | Requires selecting or adapting a probability model for a context not reducible to a rehearsed template. |
| Proofs and counterexamples | Establishes an identity or implication, identifies necessary assumptions, or constructs a counterexample to a false claim. |
| Mixed advanced problems | Integrates multiple substantial ideas or handles interacting assumptions, dependence, limits, or edge cases. |

Target proportions for the core bank remain 10% conceptual, 10% routine foundations, 25% multi-step reasoning, 25% unfamiliar applications, 15% proofs/counterexamples, and 15% mixed advanced. These are targets, not quotas. A question that does not meet the standard should be removed even if its category is under target.

## Similarity triage: what does and does not count as redundancy

A lexical similarity scan was used only to generate review candidates. It is not an automatic duplicate detector.

Examples that share vocabulary or a distribution but test distinct mathematics and should not be retired solely on similarity:

- Continuity questions about an increasing tail event and a shrinking interval test different limiting arguments.
- Normal-distribution questions about a sixth moment, a positive-part expectation, a truncated conditional mean, and an exponential moment ask for different functionals.
- Occupancy questions about a fixed bin being empty, all bins being occupied, and exactly one bin being empty are distinct events.
- Joint-normal quadrant probabilities and radial chi-square probabilities use the same underlying variables but different geometric/statistical structures.
- Pattern waiting times, pattern-race probabilities, and expected return times are not interchangeable merely because they use Markov-chain states.

Potentially repetitive items require mathematical comparison of the solution path and learning outcome, not just matching keywords or surface form.

## Quality checks still required

1. Classify every active question using the six-category rubric and record the reasoning evidence.
2. Audit each distractor for a plausible misconception, a distinct error path, and a clear explanation; remove arbitrary or obviously impossible distractors.
3. Inspect all worked solutions for derivation quality, assumptions, edge cases, notation consistency, and whether a learner can reproduce the reasoning.
4. Review lesson exposition against the complete mathematical scope of each published lesson, including definitions, derivations, proofs, caveats, and connections between concepts.
5. Continue duplicate detection across lesson boundaries while preserving genuinely distinct applications of the same theorem.
6. Review first-use clarity, notation, accessibility, and whether problem wording supplies all assumptions needed for the keyed result.

## Readiness statement

Probability has substantial answer-key verification from the independently cold-solved pre-retirement bank and later scoped checks for additions, but the current 615-question bank has not received a fresh end-to-end cold-solve as a whole. It is not certified study-ready: a complete current-head review of cognitive demand, distractors, solutions, exposition, and accessibility is still required.


## First-pass bank classifications

These classifications are limited to two banks that received explicit redundancy review. They are not a proxy for the full-bank distribution.

### Simpson's paradox and evidential reasoning — 14 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 5 | Interpret Simpson reversal, likelihood ratios, subgroup weights, and probabilistic fallacies. |
| Routine foundations | 2 | Weighted-mean calculation and prior-odds update with a supplied likelihood ratio. |
| Multi-step reasoning | 1 | False-discovery posterior from true- and false-flag counts. |
| Unfamiliar applications | 5 | Kidney-stone outcomes, admissions standardisation, forensic base rates, and batting averages. |
| Proofs/counterexamples | 0 | No standalone proof or counterexample task in this bank. |
| Mixed advanced | 1 | Two conditionally independent positive tests and posterior-odds updating. |

The kidney-stone and batting examples are not duplicates: each has different subgroup weights and observed rates. The three retired false-positive calculations were parameter-only repetitions of the same Bayes update; the retained database example, likelihood-ratio interpretation, and false-discovery task cover distinct learning outcomes.

### Occupancy and coupon collection — 15 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 2 | Birthday-problem and coupon-collector statement checks. |
| Routine foundations | 5 | Birthday collision probability, empty-bin probability, a coupon-collector tail bound, expected six-face collection time, and an exact small coupon-collector tail. |
| Multi-step reasoning | 5 | Partial collection expectation, expected matching pairs, expected empty bins, all-categories occupancy, and exactly-one-empty-bin counting. |
| Unfamiliar applications | 1 | Expected room size at the first birthday collision. |
| Proofs/counterexamples | 0 | No standalone proof or counterexample task in this bank. |
| Mixed advanced | 2 | Matching across two shuffled decks and non-uniform coupon collection. |

The fixed-bin-empty, no-empty-bin, and exactly-one-empty-bin events are distinct. The no-empty-bin probability was retired only because the same five-balls/three-bins event already appears as an exact counting problem in Advanced Counting. The two-deck matching and non-uniform coupon tasks are retained because they require materially different reasoning from the standard (nH_n) expectation.


### Gamma/Beta distributions — 8 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 0 | No standalone conceptual item in this bank. |
| Routine foundations | 2 | Gamma variance and one retained Beta variance calculation. |
| Multi-step reasoning | 4 | Exponential maximum via the minimum identity, uniform median variance via order statistics, and Gamma tails via Poisson counts. |
| Unfamiliar applications | 1 | Beta tail probability using the Beta–Binomial connection. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 1 | Ratio of independent Gamma variables, the induced Beta law, and a tail probability. |

The retired Beta(3,3) variance item was a parameter-only repeat of the retained Beta(2,8) variance formula. The remaining Beta–Binomial and Gamma-ratio questions are kept because they test distributional connections, not merely the same variance formula.

### Negative-binomial distributions — 10 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 2 | Interpret a sum of independent geometric waiting times and translate (T_4\le8) into a binomial-tail event. |
| Routine foundations | 4 | One fixed-trial third-success probability, expected failures, a geometric-sum probability, and a negative-binomial variance. |
| Multi-step reasoning | 4 | Waiting-time variance for repeated die successes, a cumulative success probability, sequential stages with different success rates, and conditional expected waiting after an initial run of failures. |
| Unfamiliar applications | 0 | No distinct unfamiliar application in this bank. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 0 | No item combines multiple advanced frameworks. |

The two retired second-success point-mass questions were parameter-only variants. The remaining fixed-trial example uses a third success and is retained as the representative point-mass calculation; the other questions test different moments, CDFs, waiting-time decompositions, and interpretations.


## Chapter 2 first-pass distractor review — 67 active items

The active questions in Conditional Probability, Conditional Independence, Total Probability, and Bayes were reviewed together rather than as isolated lesson banks.

### Distractor patterns that are doing useful work

- **Reverse conditional / base-rate errors:** confusing (P(E\mid H)) with (P(H\mid E)), using sensitivity as a posterior, or leaving the prior unchanged.
- **Missing normalisation:** selecting a joint probability where a conditional probability is requested, without dividing by the conditioning event.
- **Wrong conditioning event:** replacing “at least one” with “the first one”, or confusing “exactly one” with “at least one”.
- **Protocol dependence:** treating an informed host's forced reveal as equivalent to an uninformed host's random reveal.
- **Conditional versus marginal independence:** multiplying marginal likelihoods when signals are dependent under one hypothesis, or assuming conditional independence survives mixing over a latent state.
- **Pairwise versus mutual independence:** using pairwise factorisation as though it established the full joint product rule.
- **Partition errors:** averaging conditional probabilities equally instead of weighting by the partition probabilities, or omitting a branch.

These distractors generally correspond to identifiable reasoning errors rather than arbitrary numerical alternatives. The conditional-probability and Bayes banks contain several short standard posterior calculations; the retained examples are useful foundations, but their total volume must be assessed against the whole-bank routine-question target.

### Correction found while reviewing the audit record

The source-indexed cold-solve ledger initially recorded the posterior for `bayes-foundations-b04` as 0.4082. Recalculation gives

[
P(D\mid +)=\frac{0.02}{0.02+0.98(0.05)}
=\frac{0.02}{0.069}\approx0.2899.
]

The question's numeric key and worked explanation already contained the correct value (0.289855); the error was in the audit note, not in the active question. The ledger has been corrected.

### Boundary

This is a focused first-pass review of Chapter 2's active distractors and answer explanations. It does not certify distractor quality across the remaining 549 active questions, nor does it complete the global cognitive-demand classification or lesson-exposition review.


### Advanced counting and inclusion–exclusion — 9 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 0 | No standalone conceptual item. |
| Routine foundations | 3 | Two divisibility-union calculations and one stars-and-bars allocation. |
| Multi-step reasoning | 4 | Birthday collision complement, bin occupancy, coprime counting, and multiset ordering. |
| Unfamiliar applications | 1 | Three overlapping database fields and the count of records with none. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 1 | Ten die rolls with all six faces present, using inclusion–exclusion or Stirling numbers. |

The no-empty-bin counting item is retained as the exact combinatorial foundation; its duplicate probability-only version was retired from Occupancy. The two divisibility examples have the same method but different complement/union objectives, so they are not automatically classified as duplicates.

### Finite-chain absorption and gambler's ruin — 7 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 5 | First-step harmonic equation, boundary conditions, transient matrix equation, Markov-property justification, and closed-class condition for almost-sure absorption. |
| Routine foundations | 0 | No direct formula-recall item remains. |
| Multi-step reasoning | 2 | Asymmetric two-state hitting probability and expected time to absorption. |
| Unfamiliar applications | 0 | No distinct unfamiliar context. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 0 | No item integrates a second advanced framework. |

The symmetric two-state hitting-probability substitution was retired; the asymmetric system remains as the numerical application. The expected-absorption-time problem is retained because it solves a different Poisson equation and targets a different quantity.


### Normal distributions — 9 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 0 | No standalone conceptual item. |
| Routine foundations | 4 | Normal percentile, chi-square variance, positive-part expectation, and the normal MGF. |
| Multi-step reasoning | 4 | Difference of independent normals, expected maximum, truncated normal mean, and a Gaussian angular-sector probability. |
| Unfamiliar applications | 1 | Lognormal call-option payoff as a truncated exponential moment. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 0 | No item combines multiple advanced frameworks. |

The positive-part expectation and conditional tail mean are not duplicates: one is an unconditional payoff expectation, the other is a conditional mean beyond a threshold. The lognormal call payoff is distinct from the normal positive-part question because the transformation changes the distribution and payoff.

### Monte Carlo and variance reduction — 9 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 1 | Antithetic pairing can make the estimator deterministic when the paired terms sum to a constant. |
| Routine foundations | 3 | Bernoulli standard error, Monte Carlo integral standard error, and a probability-estimate confidence half-width. |
| Multi-step reasoning | 3 | Rare-event relative error, sample-size calculation for a target relative error, and optimal control-variate coefficient. |
| Unfamiliar applications | 1 | Geometric hit-or-miss estimation of (pi). |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 1 | Importance sampling with a shifted-normal proposal and likelihood-ratio weight. |

The bank moves beyond simple standard-error substitution into rare-event precision, proposal weighting, and variance reduction. The antithetic example is a useful limiting case, not a generic claim that antithetic variates always produce zero variance.


### Random variables and expectation — 8 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 0 | No standalone conceptual item. |
| Routine foundations | 3 | Weighted finite-support expectation, expected portfolio defaults by indicator linearity, and variance of a finite-support variable. |
| Multi-step reasoning | 4 | Capped geometric payoff, expected matching pairs, expected record count, and a threshold-hitting recurrence for a running die sum. |
| Unfamiliar applications | 0 | No distinct unfamiliar context. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 1 | Three-stage optimal stopping with backward induction. |

The retired three-point expectation was a second direct finite-support substitution; the retained five-point weighted expectation adds a non-uniform weighting calculation.

### Distributions — 12 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 2 | Exact hypergeometric versus binomial modelling, and what two moments do not determine. |
| Routine foundations | 3 | Binomial tail, Poisson approximation, and geometric tail probability. |
| Multi-step reasoning | 6 | Conditional geometric memorylessness, hypergeometric variance, Poisson mixture, equality of geometric variables, minimum of geometric variables, and mixture variance. |
| Unfamiliar applications | 0 | No separate unfamiliar application. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 1 | Predictive probability under a persistent latent event regime. |

The unconditional geometric tail and conditional memorylessness application are related but serve different purposes: the latter explicitly conditions on a past failure history. The Poisson-mixture variance question tests the between-regime variance term, not merely a Poisson parameter substitution.

### Discrete distributions and stochastic order — 9 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 2 | First-order stochastic dominance and uniform-residue invariance under modular addition. |
| Routine foundations | 3 | Many-to-one transformation probability, discrete hazard calculation, and a discrete VaR quantile. |
| Multi-step reasoning | 4 | Binomial symmetry for strict majority, record-count distribution in a permutation, exactly two distinct die faces, and a comparison of unequal coin counts. |
| Unfamiliar applications | 0 | No separate unfamiliar application. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 0 | No item integrates multiple advanced frameworks. |


### Probability axioms and countable additivity — 11 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 5 | Detecting an impossible assignment from monotonicity; checking a finite probability distribution; distinguishing null from empty events; applying the Fréchet consistency bounds; and enforcing the probability range on a union. |
| Routine foundations | 2 | Summing the even support of a geometric law and applying countable additivity to a specified disjoint geometric sequence. |
| Multi-step reasoning | 2 | Deriving the parity of a geometric waiting time and the first-head winning probability in an alternating game. |
| Unfamiliar applications | 0 | No separate unfamiliar-context item. |
| Proofs/counterexamples | 2 | Countable additivity rules out assigning zero to every singleton of a countably infinite sample space while assigning probability one to the whole space; a second proof derives continuity from below by disjointifying an increasing sequence. |
| Mixed advanced | 0 | No item integrates a second advanced framework. |

Two repetitions were retired:

- `axioms:8` (`priority-axioms-01`) repeated the Fréchet lower-bound impossibility calculation already tested by `axioms:7` (`new-Z03`), changing only the marginal values and answer choices.
- `axioms:11` (`priority-axioms-04`) repeated the nonempty probability-zero event distinction already established more strongly by `axioms:2` (`E27`), which explicitly uses an infinite null set.

The geometric-series questions are retained: the die waiting-time parity, alternating first-head game, and even-valued discrete distribution arise from different probability models, although each uses a convergent geometric series. The countable-additivity contradiction is also distinct from merely summing a supplied disjoint sequence.

### Event operations and indicator identities — 11 active items (reconciled)

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 3 | Set inclusion and intersection; mutual exclusivity versus independence; interpretation of a sum of two indicators. |
| Routine foundations | 5 | Two-set inclusion–exclusion in a population count, set difference under inclusion, three-set population count, symmetric-difference probability, and three-event probability union. |
| Multi-step reasoning | 3 | Conditional probability of exactly one event given their union; covariance of event indicators reconstructed from the union probability; union bound under unspecified dependence. |
| Unfamiliar applications | 0 | The population-count examples are standard applications of inclusion–exclusion rather than genuinely unfamiliar model construction. |
| Proofs/counterexamples | 1 | Explains why the set-difference identity under A⊆B needs no independence assumption. |
| Mixed advanced | 0 | No item integrates multiple advanced frameworks. |

The two three-event inclusion–exclusion items are retained because one is a finite population-count interpretation and the other is an abstract probability calculation. The set-difference calculation and the “independence is not required” item are also complementary: one executes the identity, while the other tests its assumptions. The bank's union-bound question explicitly withholds dependence information, preventing an unjustified independent-failure product.

### Random permutations and cycle structure — 13 active items (reconciled)

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 1 | Probability that two specified labels lie in the same cycle, derived from the random length and membership of the cycle containing one label. |
| Routine foundations | 4 | A derangement recurrence value, an exact fixed-point count, the complement of a derangement event, and counting one specified cycle type. |
| Multi-step reasoning | 5 | Inclusion–exclusion for two specified fixed points; expected swaps by indicator linearity; variance of the total fixed-point count including pairwise covariance; expected cycle count via cycle minima; and a card-adjacency bijection. |
| Unfamiliar applications | 2 | The airplane-seat displacement process and the finite secretary-selection rule. |
| Proofs/counterexamples | 1 | The derangement recurrence/alternating-sum identity and its limiting ratio are checked together; the factorial approximation is not mistaken for an exact integer formula. |
| Mixed advanced | 1 | The 100-prisoner cycle-following strategy combines permutation cycle structure with a global success event. |

The numeric item `random-permutations:7` (`random-permutations-b09`) was retired because it repeats the same ({n\choose k}D_{n-k}) fixed-point count already exercised by `random-permutations:1` (`random-permutations-b05`), changing only (n) and (k). The retained five-object probability example still tests choosing the fixed positions and deranging the remainder. The cycle-type, expected-swap, fixed-point variance, expected-cycle, adjacency, secretary, and prisoner questions have distinct solution structures and are not removed merely for sharing the permutation setting.

### Current counts after this audit extension

- Historical catalogue: **650 questions**.
- Archived: **34 questions** (24 multiple-choice, 10 numeric-response).
- Active: **616 questions** (585 multiple-choice, 31 numeric-response).
- The 638 questions active before the first redundancy passes were independently cold-solved, including the 22 subsequently retired items. Later additions and retirements have separate scoped verification records; this historical cold-solve should not be read as a fresh independent solve of all 615 questions at the current head.
- These three banks add item-level cognitive-demand evidence, but the global 63-lesson classification and full lesson-exposition review remain incomplete.


### Limit theorems and normal approximation — 9 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 1 | The standard-Cauchy counterexample distinguishes finite-variance CLT and finite-mean LLN assumptions from distributions for which neither applies. |
| Routine foundations | 6 | Chebyshev sample-size guarantee; CLT interval for an IID sample mean; CLT tail for an IID sum; Bernoulli sample-proportion interval; Poisson normal approximation with continuity correction; and binomial normal approximation with continuity correction. |
| Multi-step reasoning | 2 | Standardising a large sum of Uniform variables and translating its threshold; standardising a die sample mean with the correct standard error. |
| Unfamiliar applications | 0 | The contexts vary, but the solution pattern is standard normalisation rather than unfamiliar model construction. |
| Proofs/counterexamples | 0 | The Cauchy item is a conceptual theorem-boundary counterexample, not a proof exercise. |
| Mixed advanced | 0 | No item combines multiple advanced frameworks. |

The bank has a high routine-calculation share. The Cauchy question contributes an important theorem-boundary distinction, while the discrete continuity-correction problems and continuous-parent CLT problems test different modelling details. However, the several one-step z-standardisation questions should not be treated as advanced merely because their numbers and distributions differ. A later bank-wide balance review should consider whether every such drill earns its place.

### Concentration inequalities — 8 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 1 | The union-bound question explicitly withholds dependence information and asks for a guarantee valid under arbitrary dependence. |
| Routine foundations | 3 | Direct Chebyshev bound, Markov bound, and a Hoeffding substitution with a supplied range. |
| Multi-step reasoning | 3 | Deriving a binomial Chebyshev tail from its mean and variance; inverting Chebyshev to solve for sample size; and applying Chebyshev to a sample mean using variance scaling. |
| Unfamiliar applications | 0 | All settings are standard inequality applications. |
| Proofs/counterexamples | 0 | No standalone proof or counterexample exercise. |
| Mixed advanced | 1 | Cantelli's one-sided bound is shown to be sharp by constructing a nonnegative two-point distribution attaining equality under the stated moments. |

The forward and inverse sample-mean Chebyshev tasks are complementary rather than exact duplicates: one evaluates a bound at a supplied sample size, while the other solves for the sample size required by a target guarantee. The Cantelli sharpness construction is the bank's strongest item because it demonstrates that the bound cannot be improved using only the given first two moments.

### Chernoff, Hoeffding, and moment-generating bounds — 8 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 1 | The binomial exponential-moment question distinguishes (E[2^X]) from (2^{E[X]}) and uses independence to factor the expectation. |
| Routine foundations | 2 | Direct two-sided Hoeffding substitution and a one-sided Hoeffding tail for a binomial count. |
| Multi-step reasoning | 3 | Inverting Hoeffding to find the minimum sample size; optimising the exponential Markov bound for a Poisson tail; and optimising the MGF bound for a Gaussian tail. |
| Unfamiliar applications | 0 | The questions use standard distributional models and Chernoff templates. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 2 | Multiplicative Chernoff for a sum of independent Bernoulli variables and the relative-entropy Chernoff bound for a binomial tail. |

The two upper-tail Chernoff forms are retained because they expose different parameterisations and levels of information: the multiplicative form uses the mean and relative deviation, while the KL form uses the exact Bernoulli rate function. The Poisson and Gaussian MGF optimisations are also distinct calculations. This bank is more structurally varied than the basic concentration bank, although its items still rely heavily on recognising a named inequality and substituting the correct parameters.



## Lesson-exposition improvements in this pass

Three foundational lessons received additional mathematical depth in `probability-depth-additions.ts`:

- **Axioms:** formal probability-space triple ((\Omega,\mathcal F,P)); σ-algebra role; countable additivity; derivations of Fréchet bounds; continuity from below/above; and the distinction between countable unions of null events and uncountable unions. Added worked examples for a countable null set and continuity of probability.
- **Event operations:** pointwise indicator identities; symmetric difference; three-event inclusion–exclusion; union bound without independence; and the almost-sure distinction between (P(A\triangle B)=0) and literal set equality. Added worked covariance and dependent-component union-bound examples.
- **Random permutations:** pairwise dependence of fixed-point indicators; derivation of (\operatorname{Var}(X)=1); factorial moments and the Poisson(1) limit; expected cycle count; expected 2-cycles; and the cycle criterion for the 100-prisoner strategy. Added derivations for fixed-point variance and expected cycle count.

The existing Limit Theorems depth addition already distinguishes WLLN, SLLN, and CLT assumptions and modes of convergence. This pass also deepened:

- **Concentration inequalities:** pointwise derivations of Markov and Chebyshev; Cantelli's sharp one-sided bound; Hoeffding for independent non-identically distributed bounded variables; and theorem-selection assumptions.
- **Chernoff/Hoeffding:** MGF finiteness, independence factorisation, optimization conditions, lower-tail sign, one-sided versus two-sided factors, and the binomial relative-entropy form. Added Poisson and Gaussian MGF optimisations.

Regression tests now assert that the new body paragraphs, formula entries, and worked examples survive final lesson assembly and retain the stated assumptions. This is a targeted exposition improvement, not a full review of all 63 lessons.


### Joint transformations and Jacobians — 9 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 1 | Recovering the inverse map for the sum-ratio transformation and identifying which variable is the ratio numerator. |
| Routine foundations | 3 | Exponential variable transform via the CDF; Jacobian-adjusted density at a point; and multiplying by a supplied inverse-Jacobian magnitude. |
| Multi-step reasoning | 5 | Uniform ratio geometry; exponential ratio probability; Gaussian radial probability; Rayleigh expected radius; and product-of-uniforms probability by integration. |
| Unfamiliar applications | 0 | The examples use standard transformations and geometries. |
| Proofs/counterexamples | 0 | No standalone proof or counterexample item. |
| Mixed advanced | 0 | No item combines several separate advanced frameworks. |

The bank includes both one-to-one Jacobian calculations and nontrivial ratio/product/radial events. The new lesson-depth addition explicitly fills a mathematical gap in the original lesson: many-to-one transformations must sum over inverse branches, and the transformed support must be the image of the original support. The squared-uniform example is a regression-guarded worked derivation of that point.

### Sums of random variables and convolution — 8 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 0 | No standalone conceptual-only item. |
| Routine foundations | 4 | Three-dice sum counting, triangular convolution density at a point, independent normal-sum tail, and the Gamma(2) density from two exponential variables. |
| Multi-step reasoning | 3 | Three-uniform simplex volume; conditional Poisson splitting given the sum; and the Erlang/Poisson-process tail identity. |
| Unfamiliar applications | 0 | The contexts are standard applications of the sum law. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 1 | The expected number of Uniform(0,1) increments required to cross one combines simplex volumes, a tail-sum expectation identity, and an infinite series. |

The new exposition makes the independence condition explicit, gives the dependent-sum CDF using the joint density, and adds MGF/characteristic-function alternatives with their existence conditions. The perfectly dependent Bernoulli example demonstrates why marginal laws alone do not determine a sum distribution. The difference-of-uniforms example checks the reflected-density argument and its support.



### Event operations — 11 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 3 | Subset/event-difference identities, the conditions for a set-difference formula, and interpretation of indicator sums. |
| Routine foundations | 3 | Two-event inclusion–exclusion, a nested-event difference, and a mutually exclusive union complement. |
| Multi-step reasoning | 5 | Conditional exactly-one probability, three-set inclusion–exclusion, a covariance-of-indicators calculation, and a dependence-robust union bound. |
| Unfamiliar applications | 0 | No distinct unfamiliar application. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 0 | No mixed advanced item. |

The retired symmetric-difference substitution was a direct formula application. The retained exactly-one question requires first recovering the intersection from the union probability.

### Probability counting and games — 10 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 0 | No standalone conceptual item. |
| Routine foundations | 2 | Three-die birthday collision and a finite-population parity selection. |
| Multi-step reasoning | 5 | Fair-game stopping, threshold number of die rolls, no-consecutive-heads counting, a two-dice stopping race, and a conditional coin-sequence probability. |
| Unfamiliar applications | 1 | Comparing one-die and two-dice repeated-roll games. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 2 | Non-transitive dice and the asymptotic coprimality probability. |

The retired four-roll at-least-one-six item was a one-step complement substitution; the retained threshold and cross-game comparison require additional reasoning.

### De Morgan and complements — 10 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 1 | Identifying the event corresponding to a device working. |
| Routine foundations | 5 | Two-event complements, divisibility complements, independent “not both”, a die complement, and the independent at-least-one identity. |
| Multi-step reasoning | 4 | Conditional divisibility, 2-of-3 system reliability, heterogeneous sensor reliability, and the complement of exactly-one occurrence. |
| Unfamiliar applications | 0 | No distinct unfamiliar application. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 0 | No mixed advanced item. |

The retained sensor question uses different failure probabilities; the retired identical-component example added only a parameter substitution.

### Exhaustive partitions — 11 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 5 | Recognising a partition, identifying missing exhaustiveness, diagnosing invalid unweighted averaging, and event partitions induced by a random variable. |
| Routine foundations | 3 | Recovering a missing partition probability and two direct total-probability calculations. |
| Multi-step reasoning | 3 | Mixture urn probability, posterior line attribution, and late-delivery source inference. |
| Unfamiliar applications | 0 | No separate unfamiliar application. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 0 | No mixed advanced item. |

The retired three-group weighted average duplicated a retained total-probability calculation without adding a new conditioning or inference step.

### Probability axioms — 11 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 5 | Impossible assignments, probability-zero events, valid distributions, Fréchet consistency, and union-probability constraints. |
| Routine foundations | 2 | A geometric-series probability and a geometric distribution's even-value probability. |
| Multi-step reasoning | 2 | Alternating first-head game and a countable geometric sum. |
| Unfamiliar applications | 0 | No distinct unfamiliar application. |
| Proofs/counterexamples | 2 | Countable additivity rules out assigning zero to every singleton of a countable sample space with total mass one; a new proof task derives continuity from below by disjointifying an increasing sequence. |
| Mixed advanced | 0 | No mixed advanced item. |

Two retired items repeated the same Fréchet lower-bound check and the same nonempty-null-event distinction with altered wording or values. The new proof task is keyed as `axioms:12` / `new-AXIOMS-CONTINUITY-PROOF-01`; it asks learners to construct disjoint increments and pass from finite partial sums to the countable union. The proof is independently represented in the regression suite.

### Random permutations and cycle structure — 13 active items (reconciled)

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 2 | Derangement identities and the probability that two specified labels share a cycle. |
| Routine foundations | 4 | A derangement count, a fixed-point point mass, expected swaps, and expected cycle count. |
| Multi-step reasoning | 5 | Inclusion–exclusion for two fixed points, at-least-one fixed point, a specified cycle type, fixed-point variance, and a card-order symmetry argument. |
| Unfamiliar applications | 0 | No separate unfamiliar application. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 3 | The airplane-seat process, a secretary-selection rule, and the cycle strategy for the 100-prisoners problem. |

The retired exactly-three-fixed-points question used the same ({n\choose k}D_{n-k}) template as the retained exactly-two-fixed-points problem, changing only the parameters.


### Sample spaces and outcome models — 9 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 4 | Unordered outcomes are not automatically equiprobable, countable sample spaces include the no-success outcome, and a coarse sample space may not determine the event being asked about. |
| Routine foundations | 5 | Ordered dice outcomes, binomial coin counts, matching dice, at-least-one-child events, and replacement draws. |
| Multi-step reasoning | 0 | No multi-step item in this bank. |
| Unfamiliar applications | 0 | No distinct unfamiliar application. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 0 | No mixed advanced item. |

The unordered ({HH},{HT},{TT}) representation is intentionally retained because it teaches that sample-space atoms need not have equal probabilities.

### Set theory and sigma-algebras — 12 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 5 | Intersection of sigma-algebras, testing closure, countable subsets of the line, closure axioms, and uncountable unions of singleton sets. |
| Routine foundations | 3 | Finite sigma-algebra recognition, subset counting, and partitioning a finite set into two unordered nonempty groups. |
| Multi-step reasoning | 4 | Disjointification, the sigma-algebra generated by overlapping sets, the sigma-algebra generated by a finite partition, and the events generated by a threshold observation. |
| Unfamiliar applications | 0 | No distinct unfamiliar application. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 0 | No mixed advanced item. |

The generated-sigma-algebra questions are distinct: one starts from overlapping sets and requires finding the atoms; the other starts from an explicit partition and counts all unions of atoms.

### Mutually exclusive events — 12 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 5 | Disjointness versus independence, pairwise versus triple intersections, implications of union equality, and partial disjointness among three events. |
| Routine foundations | 6 | Two- and three-event complements, a conditional probability under disjointness, recovering an intersection, a finite-set union, and a no-defect complement. |
| Multi-step reasoning | 1 | Conditioning on the union of two disjoint events. |
| Unfamiliar applications | 0 | No distinct unfamiliar application. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 0 | No mixed advanced item. |

The bank deliberately separates disjointness from independence and pairwise disjointness from an empty triple intersection.

### General probability properties and bounds — 12 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 3 | Equality in the union bound, impossible union values, and universal event inequalities. |
| Routine foundations | 4 | Union bound, Fréchet intersection bound, four-event intersection lower bound, and a triple-intersection lower bound. |
| Multi-step reasoning | 5 | Exactly-one probability, three-event inclusion–exclusion, Bonferroni lower bound, and sharp symmetric-difference range. |
| Unfamiliar applications | 0 | No distinct unfamiliar application. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 0 | No mixed advanced item. |

The exact symmetric-difference substitution was retired from Event Operations; this bank's retained version first infers the intersection from the union and therefore requires an additional step.

### Equally likely outcomes — revised 13 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 1 | Why dice sums are not equiprobable despite the uniform ordered-pair sample space. |
| Routine foundations | 5 | Coin-count, minimum-of-two-dice event, ordered-dice comparison, divisibility, and disjoint sum events. |
| Multi-step reasoning | 5 | Three-dice sum/max/root events, a conditional absolute-difference event, and a sum-versus-product comparison. |
| Unfamiliar applications | 1 | A five-card hand with simultaneous heart-count and ace-count constraints; requires a disjoint case split around the ace of hearts. |
| Proofs/counterexamples | 1 | Characterisation of when a function of a finite uniform sample space is itself uniform: all nonempty fibres must have equal cardinality. |
| Mixed advanced | 0 | No distinct mixed-advanced item yet. |

Two routine questions were archived without replacement: the two-person birthday match is a small-parameter instance of the canonical birthday-collision problem retained in Occupancy and Coupon Collecting; the two-dice prime-sum question repeats the sum-frequency enumeration used by other retained dice-sum items. The minimum-of-two-dice product event, ordered comparison, inclusion–exclusion divisibility event and disjoint-sum event remain because they exercise distinct elementary event/counting structures. The other dice questions were not retired merely for sharing the same sample space.

The two additions are mathematically substantive rather than cosmetic. The finite-fibre theorem makes precise when equiprobability survives aggregation, while the card-hand application partitions a constrained sample by whether the ace of hearts is selected. The latter was independently counted as 210,420 favourable hands out of 2,598,960, giving 501/6,188.

### Continuity of probability — revised 8 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 2 | Uniform-distribution statements and identifying claims not justified by continuity from above/below alone. |
| Routine foundations | 4 | Increasing-event limit, decreasing-event limit, an expanding uniform interval, and a shrinking uniform interval. |
| Multi-step reasoning | 1 | Probability of no head in an infinite sequence, obtained as a limit of finite no-head events. |
| Unfamiliar applications | 0 | No distinct unfamiliar application yet. |
| Proofs/counterexamples | 1 | A decreasing sequence of infinite-Lebesgue-measure sets with empty intersection shows why finite measure of the first set is required for continuity from above. |
| Mixed advanced | 0 | No distinct mixed-advanced item. |

The two uniform-interval limits are retained because one approaches the whole support while the other shrinks to a null set; they illustrate opposite continuity behaviours. The new counterexample makes the finite-first-measure assumption explicit: on ℝ, Bₙ=[n,∞) decreases to ∅ while λ(Bₙ)=∞ for every n. This does not contradict continuity of probability, where P(B₁)≤1 makes the hypothesis automatic.

### Counting principles and arrangements — 13 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 0 | No standalone conceptual-only item. |
| Routine foundations | 6 | Ordered strings, no-repetition PINs, linear adjacency probability at a small n, relative-order symmetry, and circular adjacency. |
| Multi-step reasoning | 5 | Derangements, circular non-adjacency, parity-constrained codes, committee inclusion, and conditional repeated-letter arrangements. |
| Unfamiliar applications | 1 | TRADER arrangements combine repeated-letter multiplicity, a non-adjacency complement, and a precedence symmetry. |
| Proofs/counterexamples | 1 | General theorem: two specified objects are adjacent with probability 2/n in a uniformly random linear permutation, proved by a block bijection. |
| Mixed advanced | 0 | No separate mixed-advanced item. |

The former new-C02 five-person block-counting question was retired because it repeated the lesson's worked example with only renamed people. Its stable historical key remains resolvable. The general adjacency theorem is retained as a proof task because it asks for the count for arbitrary n and distinguishes linear from circular arrangements.

The TRADER application was independently checked: 360 visible strings in total; 120 with A/E adjacent; 240 with A/E non-adjacent; exactly half of those have T before D, giving 120. The R multiplicity is divided out in both the unrestricted and block counts, and swapping T and D is a fixed-point-free bijection on the non-adjacent subset.

### Combinations and sampling without replacement — 9 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 0 | No standalone conceptual-only item. |
| Routine foundations | 1 | One-red/one-blue urn selection, retained as the basic hypergeometric example. |
| Multi-step reasoning | 6 | Exact-ace and exact-heart hands, distinct ranks, lottery matches, and ordered dice inequalities. |
| Unfamiliar applications | 1 | Finite-population sample with overlapping risk flags, requiring inclusion–exclusion over dependent hit events. |
| Proofs/counterexamples | 1 | Derivation of negative covariance of distinct inclusion indicators in a uniform fixed-size sample. |
| Mixed advanced | 0 | No separate mixed-advanced item. |

Retired combinations:0 (same-suit two-card draw) as a context/parameter variant of the retained two-category urn draw, and combinations:2 (restricted committee) because the same pair-exclusion structure is already worked in the lesson and repeated in Counting Principles. Both historical keys remain resolvable.

The added proof establishes Cov(Iᵢ,Iⱼ)=−p(1−p)/(N−1) by conditioning on inclusion of one object; it also supports the finite-population correction in Var(X)=m p(1−p)(N−m)/(N−1). The added application was independently checked: C(30,6)=593,775, favourable samples=436,779, and probability=6933/9425≈0.7355968. The overlap of the two flags is explicitly accounted for.

### Multinomial coefficients and category counts — 7 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 0 | No standalone conceptual item. |
| Routine foundations | 3 | Labelled team allocation and repeated-letter string counts. |
| Multi-step reasoning | 4 | Conditional first-letter probability, all-faces occupancy, covariance of category counts, and a three-category multinomial probability. |
| Unfamiliar applications | 0 | No separate unfamiliar application. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 0 | No mixed advanced item. |

The covariance item is especially valuable: it checks the negative dependence between category counts under a fixed number of multinomial trials rather than only asking for a coefficient.


### Conditional probability — 21 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 2 | Conditional-probability identities and the exchangeability insight in a reinforced two-colour urn. |
| Routine foundations | 7 | Standard informed-host Monty Hall, basic urn conditioning, three-child conditioning, weighted mixture, coin-box inference, card conditioning, and a two-supplier posterior. |
| Multi-step reasoning | 7 | Uninformed-host protocols, dice conditioning, random-child selection, multi-stage coin/die experiments, latent-coin mixtures, a weather Markov step, and the chain rule. |
| Unfamiliar applications | 1 | Six-door uninformed-host protocol. |
| Proofs/counterexamples | 1 | Deriving countable additivity of the conditional probability measure. |
| Mixed advanced | 3 | The prisoners' protocol, the Tuesday-boy information model, and the craps stopping game. |

### Conditional independence — 25 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 4 | Neither conditional implication, conditioning on exactly one head, independence closure identities, and the distinction between pairwise and mutual independence. |
| Routine foundations | 6 | Exactly-one Bernoulli count, fixed-coin conditional probability, posterior updates for one or a few tosses, and a simple spam posterior. |
| Multi-step reasoning | 10 | Mixture likelihoods, sequential test conditioning, system reliability, dice parity, diagnostic evidence, alarm conditioning, search failure, latent-state covariance, and related conditional updates. |
| Unfamiliar applications | 0 | No separate unfamiliar application. |
| Proofs/counterexamples | 3 | Pairwise-but-not-mutual independence, collider-induced dependence, and the covariance identity under conditional independence across strata. |
| Mixed advanced | 2 | A binary Markov-chain conditional/marginal comparison and an XOR confounding construction. |

The central distinction is not simply “independent or dependent”: the stronger items require tracking which sigma-field or latent state is conditioned on and which dependence remains after marginalisation.

### Total probability — 10 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 1 | Why a partition is essential for posterior probabilities to normalise. |
| Routine foundations | 4 | Supplier defect mixture, a bus-wait mixture, a mixed die expectation, and symmetry of the second card. |
| Multi-step reasoning | 3 | Posterior supplier attribution, posterior die identification, and continuous latent-parameter conditioning. |
| Unfamiliar applications | 0 | No separate unfamiliar application. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 2 | Persistent latent-mode system failures and Poisson regime inference. |

The retained latent-mode examples explicitly distinguish conditional independence within a regime from marginal dependence after mixing.

### Bayes' theorem and posterior inference — 11 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 0 | The current bank has no standalone conceptual-only item. |
| Routine foundations | 4 | Double-headed coin, diagnostic test, two-event Bayes update, and spam filtering. |
| Multi-step reasoning | 4 | Rare-coin evidence, witness reliability, a sequence under an unknown coin type, and two independent witness reports. |
| Unfamiliar applications | 1 | Taxi-colour witness evidence. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 2 | Dependent joint-signal likelihoods and Beta–Bernoulli posterior prediction. |

The Bayes bank still contains several routine one-step updates. They provide a small foundation set; the stronger assessment items must carry most of the reasoning demand, and the global distribution audit remains open.


### Expectation and variance applications — 11 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 0 | No standalone conceptual item. |
| Routine foundations | 2 | Absolute difference of two dice and a covariance-to-sum-variance calculation. |
| Multi-step reasoning | 8 | Descents in a random permutation, runs, distinct faces, first-ace position, sum until first six, local maxima, red cards before the first black, and expected cost of von Neumann debiasing. |
| Unfamiliar applications | 0 | No separate unfamiliar application. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 1 | One-reroll optimal stopping by comparing the continuation value with the current payoff. |

Most items use indicator variables, exchangeability, or a stopping-time decomposition; the common use of linearity does not make their underlying structures identical.

### Conditional expectation and random sums — 12 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 1 | The two-envelope conditional-expectation calculation and why conditioning on observed information matters. |
| Routine foundations | 4 | Random-sum mean, conditional minimum/maximum calculation, zero-truncated Poisson mean, and a basic total-variance decomposition. |
| Multi-step reasoning | 6 | Conditional order-statistic expectation, mixture variance, a uniform conditional-density integral, compound-Poisson variance, random-sum total variance, and parity-conditioned geometric waiting time. |
| Unfamiliar applications | 0 | No separate unfamiliar application. |
| Proofs/counterexamples | 1 | The (L^2)-projection/orthogonality identity for conditional expectation. |
| Mixed advanced | 0 | No mixed advanced item. |

The random-sum mean and variance problems are retained together because they require different conditioning identities; the variance problem cannot be obtained by simply multiplying the mean by a count.

### Joint distributions — 9 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 1 | Zero covariance does not imply independence, demonstrated by an explicit discrete counterexample. |
| Routine foundations | 2 | Covariance of a linear combination and a conditional discrete probability. |
| Multi-step reasoning | 5 | Marginalisation of a joint density, covariance on triangular and simplex supports, order-statistic correlation, and a bivariate-normal quadrant conditional probability. |
| Unfamiliar applications | 1 | Equality probability for independent Poisson variables, requiring a controlled infinite sum/Bessel-function representation. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item beyond the dependence counterexample. |
| Mixed advanced | 0 | No mixed advanced item. |

The positive- and negative-covariance continuous examples use different support geometries; they are not parameter-only variants.


### Negative-binomial and geometric waiting times — 10 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 1 | Interpreting the sum of independent geometric waiting times as a negative-binomial count. |
| Routine foundations | 6 | Third success at a specified trial, expected/variance number of failures, a die's third six, and a finite-horizon success probability. |
| Multi-step reasoning | 3 | Convolution of independent geometric variables, sequential stages with different success rates, and conditional remaining waiting time. |
| Unfamiliar applications | 0 | No separate unfamiliar application. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 0 | No mixed advanced item. |

Two parameter-only negative-binomial PMF examples were already retired. The active bank still has a relatively high routine share; the conditional waiting-time and convolution questions are its stronger reasoning items.

### Generating functions and characteristic functions — revised active bank

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 5 | General parity extraction, independence behind PGF products, characteristic-function existence and products, and Lévy continuity. |
| Routine foundations | 3 | One MGF moment-derivative example, one PGF coefficient-recovery example, and the explicit Poisson-thinning identity. |
| Multi-step reasoning | 1 | A geometric random count with Bernoulli marks, requiring PGF composition, coefficient extraction and a mean check. |
| Unfamiliar applications | 1 | A compound-Poisson batch-arrival model requiring mean, variance and zero-total probability. |
| Proofs/counterexamples | 1 | Two couplings with identical Bernoulli marginals but different sum laws. |
| Mixed advanced | 1 | A Poisson characteristic-function derivation of the normal limit, followed by Lévy's theorem. |

Seven repetitive items were retired without replacements: a second Poisson MGF variance derivative, a geometric coefficient plug-in duplicating coefficient recovery, a finite-support PGF mean derivative, Poisson superposition duplicating the generic independent-product rule, a one-line MGF scaling substitution, a second Poisson-thinning application, and a numerical parity substitution duplicating the general parity identity. Their historical positions and stable keys remain resolvable.

The four additions test distinct reasoning demands: compound-Poisson moments use Var(S)=λE[Y²], not λVar(Y); random-sum PGF composition requires the IID-mark and independence structure; the dependence counterexample shows why marginal transforms do not identify a sum law; and the Poisson CLT item links a second-order characteristic-function expansion to distributional convergence.

This is a targeted bank improvement, not a claim that the 12-item bank alone meets the global target distribution or that the full Probability curriculum is study-ready.

### Limit theorems and normal approximation — 9 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 1 | The standard Cauchy average as a counterexample to ordinary finite-variance concentration. |
| Routine foundations | 4 | Chebyshev sample-size guarantee, IID sample-mean CLT, IID sum CLT, and continuity-corrected binomial normal approximation. |
| Multi-step reasoning | 4 | Proportion concentration, Poisson continuity correction, die sample-mean approximation, and a uniform-sum approximation. |
| Unfamiliar applications | 0 | No separate unfamiliar application. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item beyond the heavy-tail counterexample. |
| Mixed advanced | 0 | No mixed advanced item. |

The two CLT prompts now explicitly state IID assumptions. The Cauchy item is retained because it tests a failure mode rather than another Gaussian approximation.

### Deeper limit theorems and asymptotic methods — 10 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 3 | Convergence in distribution versus probability, convergence in probability versus almost sure convergence, and failure of expectation convergence. |
| Routine foundations | 1 | CLT approximation for an exponential sum. |
| Multi-step reasoning | 4 | Studentisation with Slutsky, continuous mapping, delta method, and asymptotic sample-median variance. |
| Unfamiliar applications | 0 | No separate unfamiliar application. |
| Proofs/counterexamples | 1 | Characteristic-function derivation of the classical CLT. |
| Mixed advanced | 1 | Strong-law derivation of the geometric-mean limit. |

The rare-event and convergence counterexamples are retained because they distinguish modes of convergence that are often incorrectly conflated.

### Chernoff and Hoeffding bounds — 8 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 1 | Recognising the Chernoff optimisation as minimising an exponential moment bound. |
| Routine foundations | 4 | Hoeffding substitution, minimum sample size, Gaussian Chernoff value, and a binomial exponential moment. |
| Multi-step reasoning | 3 | Optimising a Poisson Chernoff bound, multiplicative Chernoff evaluation, and relative-entropy comparison. |
| Unfamiliar applications | 0 | No separate unfamiliar application. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 0 | No mixed advanced item. |

### Concentration inequalities — 8 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 1 | Dependence-robust union bound with no independence assumption. |
| Routine foundations | 4 | Markov, Chebyshev, and Hoeffding substitutions. |
| Multi-step reasoning | 2 | Sample-size guarantee for the sample mean and a sample-mean Chebyshev calculation. |
| Unfamiliar applications | 0 | No separate unfamiliar application. |
| Proofs/counterexamples | 1 | Sharpness of Cantelli's inequality via an extremal two-point distribution. |
| Mixed advanced | 0 | No mixed advanced item. |


### Continuous random variables and transformations — 9 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 0 | No standalone conceptual item. |
| Routine foundations | 6 | Density expectation, normal sixth moment, exponential memorylessness, exponential median, density normalisation/tail, and variance from a density. |
| Multi-step reasoning | 3 | Density transformation under (Y=X^2), comparison of independent exponential variables, and a logarithmic expectation integral. |
| Unfamiliar applications | 0 | No separate unfamiliar application. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 0 | No mixed advanced item. |

The transformed-density item must use the inverse map and Jacobian; it is not just substitution into the original density.

### Gamma and Beta distributions — 8 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 0 | No standalone conceptual item. |
| Routine foundations | 2 | Gamma and Beta variance formula applications. |
| Multi-step reasoning | 5 | Maximum of independent exponentials, uniform order-statistic median variance, Gamma-sum tail, Gamma arrival-time CDF, and a Beta tail integral. |
| Unfamiliar applications | 1 | Gamma–Gamma ratio and its Beta distribution, connecting independent Gamma variables to a new distribution. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 0 | No mixed advanced item. |

The Gamma-sum, arrival-time, and Gamma-ratio questions test different structural identities; they are not merely parameter changes.

### Bayesian inference and conjugate updating — 9 active items

| Demand category | Count | Evidence/examples |
|---|---:|---|
| Conceptual understanding | 1 | Why integrating over posterior uncertainty increases predictive variance relative to plugging in the posterior mean. |
| Routine foundations | 4 | Beta posterior predictive mean, Beta posterior mean, uniform-prior posterior mean after failures, and normal posterior variance. |
| Multi-step reasoning | 4 | Repeated diagnostic evidence, multi-trial Beta–Binomial prediction, normal posterior mean, and Gamma–Poisson updating. |
| Unfamiliar applications | 0 | No separate unfamiliar application. |
| Proofs/counterexamples | 0 | No standalone proof/counterexample item. |
| Mixed advanced | 0 | No mixed advanced item. |

The Beta–Binomial predictive-variance item is conceptually important: it prevents learners from replacing a random parameter by its posterior mean before integrating the predictive distribution.


## Aggregate Core-bank demand profile

The 32 Core lesson banks contain **350 active questions**. Assigning each question one dominant demand category gives the following provisional profile:

| Demand category | Current count | Current share | Target share |
|---|---:|---:|---:|
| Conceptual understanding | 55 | 15.7% | 10% |
| Routine foundations | 123 | 35.1% | 10% |
| Multi-step reasoning | 138 | 39.4% | 25% |
| Unfamiliar applications | 12 | 3.4% | 25% |
| Proofs and counterexamples | 6 | 1.7% | 15% |
| Mixed advanced problems | 16 | 4.6% | 15% |
| **Total** | **350** | **100%** | **100%** |

This profile is a diagnostic, not a quota. The largest gap is not a lack of multi-step arithmetic; it is the shortage of genuinely unfamiliar transfer problems, proof/counterexample tasks, and problems combining several probability frameworks. The routine share is also substantially above the target. Some applied items may warrant reclassification after a second independent review, but reclassification must be based on the actual reasoning required, not on the story context.

A question should not be retained merely to preserve a percentage or bank size. Foundational routine questions remain only where they establish a distinct prerequisite or theorem-use skill; parameter-only repetitions should be removed. The current 350-question Core bank is therefore **not yet at the requested cognitive-demand standard**, even though its answer keys have been independently checked.


## Advanced stochastic-process banks — independent cold-solve extension

**Scope:** all 36 active questions in the Markov, Markov-chain analysis, Poisson-process, and martingale banks. Every prompt was solved independently from its stated model before comparing the result with the keyed option and explanation. No answer-key mismatch was found in this batch.

### Markov chains — 9 active questions

| Key | Independent result | Main reasoning |
|---|---|---|
| `markov:0` | Expected return time (6/5=1.2) | Solve stationary balance, then apply the finite irreducible-chain return-time identity; direct first-step check agrees. |
| `markov:1` | (pi_2=1/2) | Balance flows between adjacent states and normalise. |
| `markov:2` | (P(X_2=1mid X_0=1)=0.67) | Sum the two two-step paths returning to state 1. |
| `markov:3` | Return probability (1/2) | Enumerate the two length-two return paths on the four-cycle. |
| `markov:4` | Expected absorption time (4) | Solve the gambler's-ruin first-step recurrence (E_i=1+(E_{i-1}+E_{i+1})/2), with zero boundary values. |
| `markov:5` | (P(2	o1)=0.2) | Apply detailed balance for the stated reversible chain. |
| `markov:6` | Centre stationary mass (1/2) | Use degree-proportional stationary mass for simple random walk on an undirected graph. |
| `markov:7` | Expected absorption time (4) | Solve the two coupled first-step equations for transient states 1 and 2. |
| `markov:8` | Expected return time (4) | Obtain (pi_0=1/4), then use the return-time identity; direct recurrence agrees. |

### Markov-chain analysis — 11 active questions

| Key | Independent result | Main reasoning |
|---|---|---|
| `markov-chain-analysis:0` | ((0.6,0.4)) | Solve the two-state stationary balance equation and normalisation. |
| `markov-chain-analysis:1` | Long-run rainy fraction (0.4) | Solve the two-state stationary flow equation. |
| `markov-chain-analysis:2` | (E[T(HH)]=6, E[T(HT)]=4) | Solve pattern-state first-step equations; the suffix after a failed toss differs. |
| `markov-chain-analysis:3` | (E[T(HHH)]=14) | Solve the three run-length state equations. |
| `markov-chain-analysis:4` | HHH, expected wait (14) | Compare self-overlap structure; HTH and THT have mean 10, HHT mean 8. |
| `markov-chain-analysis:5` | Expected rolls (7) | One initial roll followed by a geometric((1/6)) number of additional rolls. |
| `markov-chain-analysis:6` | Expected hitting time (16) | Solve the symmetric random-walk Dirichlet problem on the cycle with the target absorbing. |
| `markov-chain-analysis:7` | Hit probability (11/16) | Use the recurrence (p_n=(p_{n-1}+p_{n-2})/2), (p_0=1,p_{-1}=0). |
| `markov-chain-analysis:8` | Expected return time (4) | The graph has degree sum 12 and starting-vertex degree 3, so stationary mass is (1/4). |
| `markov-chain-analysis:9` | (P(HHT	ext{ first})=2/3) | Solve the pattern-race state equations for suffixes H and HT. |
| `markov-chain-analysis:10` | (P(THH	ext{ first})=7/8) | HHH wins only when the first three tosses are HHH; otherwise THH wins before a later HHH. |

### Poisson processes — 8 active questions

| Key | Independent result | Main reasoning |
|---|---|---|
| `poisson-processes:0` | (e^{-1}approx0.368) | The 15-minute count has Poisson mean 1. |
| `poisson-processes:1` | (e^{-2}(1-e^{-3})approx0.129) | Independent zero-count and positive-count events. |
| `poisson-processes:2` | (2/3) | Conditional on one arrival in a three-hour interval, its time is uniform. |
| `poisson-processes:3` | (1-5e^{-2}approx0.323) | Complement of the Poisson(2) probabilities for 0, 1, or 2 arrivals. |
| `poisson-processes:4` | Combined rate (4) per minute | Independent thinning changes rate 2 to 1; superposition adds rate 3. |
| `poisson-processes:5` | (5/16) | Conditional on five arrivals, the first-half count is Binomial(5, 1/2). |
| `poisson-processes:6` | ((2/5)^3=8/125) | Independent process labels in the merged stream have probabilities proportional to rates. |
| `poisson-processes:7` | Expected containing gap (1) hour | The age and residual life at a stationary observation time are independent exponential variables, each with mean (1/2). |

### Martingales — 9 active questions

| Key | Independent result | Main reasoning |
|---|---|---|
| `martingales:0` | (E[M_{n+1}midmathcal F_n]=M_n) | Apply the tower property to the nested sigma-algebras. |
| `martingales:1` | Upper-barrier probability (1/3) | Stop the fair walk at (-2) or (4); boundedness permits optional stopping for the stopped walk. |
| `martingales:2` | Optional-stopping hypotheses fail | The walk hits (+1) almost surely, but the hitting time is unbounded with infinite expectation. |
| `martingales:3` | Expected exit time (15) | Apply optional stopping to (S_n^2-n); terminal squared position has expectation 15. |
| `martingales:4` | Expected hitting time (25) | The increment drift is (0.2); Wald's identity gives (5/0.2=25), with finite expected hitting time. |
| `martingales:5` | Expected red fraction (1/3) | The red proportion in the Pólya urn is a martingale. |
| `martingales:6` | Upper-barrier probability (8/15) | Stop the bounded exponential martingale ((1/2)^{S_n}) at (-1) or (3). |
| `martingales:7` | Expected wait for HTHT (20) | The pattern has self-overlap lengths 2 and 4, giving (2^2+2^4). |

### First-pass demand classification for this extension

| Bank | Conceptual | Routine | Multi-step | Unfamiliar | Proof/counterexample | Mixed advanced |
|---|---:|---:|---:|---:|---:|---:|
| Markov chains (9) | 0 | 4 | 4 | 1 | 0 | 0 |
| Markov-chain analysis (11) | 0 | 3 | 5 | 0 | 0 | 3 |
| Poisson processes (8) | 0 | 2 | 5 | 1 | 0 | 0 |
| Martingales (9) | 2 | 0 | 5 | 0 | 1 | 1 |
| **Total (37)** | **2** | **9** | **19** | **2** | **1** | **4** |

The classification is provisional and records the dominant reasoning demand, not the mathematical topic. In particular, the Markov-pattern race and martingale stopping questions combine several state/filtration arguments and are not treated as routine substitutions.

**Teaching-quality observations:**
- The two Markov banks have some overlap in stationary distributions and return-time identities, but their current examples differ in transition structure (two-state, three-state, reversible, absorbing, cycle and graph walks). No item was retired solely because it shares a theorem.
- The Markov-chain-analysis bank has a coherent cluster of pattern-waiting and pattern-race problems. These test distinct quantities—expected first-occurrence time versus which pattern wins—and should not be merged.
- The Poisson bank has a good progression from counts to conditional arrival locations, thinning/superposition, merged-stream labels and inspection-time bias. The inspection-gap problem is its strongest transfer item.
- The martingale bank covers conditional-expectation martingales, optional-stopping failure, bounded stopping, quadratic and exponential martingales, Wald's identity, a Pólya urn, and now a standalone counterexample showing that constant unconditional expectations do not imply the martingale property. The lesson exposition must still carry the theorem hypotheses and proof logic rather than expecting the bank alone to teach them.
- All 36 answer keys matched the independent derivations. This verifies keyed answers, not every distractor's diagnostic quality or the sufficiency of the associated lesson exposition.


### Distractor-quality correction in the stochastic-process extension

The first distractor pass found one non-diagnostic rationale in `markov:4`: option C was described merely as “a guess with no calculation behind it.” It has been replaced with the actual misconception it is intended to diagnose—adding the two symmetric conditional expected durations instead of averaging over the first-step alternatives. The keyed answer and options are unchanged.


### Markov lesson gap closed: mean return time

The Markov-chain cold-solve exposed a teaching gap: three active questions used (E_i[T_i^+]=1/\pi_i), but the assembled Markov lesson did not state or derive that return-time identity. Added its finite-irreducible-chain assumptions, clarified that periodicity does not invalidate the expected-return formula, distinguished a positive return time from a hit from another starting state, and added a stationary-mass worked example with a first-step verification. A regression test now protects the body, formula and example.


### Bayesian inference review and replacement

The ten-item Bayesian inference bank was independently cold-solved. All ten original answer keys were correct. One routine Beta posterior-mean plug-in (`bayesian-inference:1`) repeated the same update pattern as the retained zero-success boundary case at `:2`; it was archived. A Gamma-Poisson posterior-predictive variance problem was added at `:9`, requiring conjugate updating, future exposure scaling, and total-variance decomposition. The replacement is classified as multi-step reasoning; the retired item was routine. The Core profile therefore changes from 55 conceptual / 124 routine / 137 multi-step / 12 unfamiliar / 6 proof-counterexample / 16 mixed-advanced to **55 / 123 / 138 / 12 / 6 / 16**, still totaling 350. This is a targeted improvement, not a claim that the overall demand profile now meets its targets.


### Expectation and variance lesson depth correction

The previously cold-solved 11-question expectation/variance bank was paired with a lesson exposition that stated linearity and the two-variable variance identity but did not develop covariance geometry. The lesson now derives positive semidefiniteness of covariance matrices from (a^T\Sigma a=\operatorname{Var}(a^TX)\ge0), states the covariance Cauchy–Schwarz bound and its equality condition, gives the variance of a linear form, and derives the variance of a sum of event indicators from pairwise overlaps. Two worked examples calculate a quadratic form and exhibit dependent-but-uncorrelated variables. A lesson-assembly regression test protects these additions. This closes an exposition gap; it does not change the question-bank demand classification.

### Generating-functions lesson depth correction — 27 December

The first-pass classification identifies the 15-question Generating Functions and Characteristic Functions bank as unusually routine-heavy (10 routine, 5 conceptual, and no multi-step, unfamiliar-application, proof/counterexample, or mixed-advanced items). The lesson previously gave most of its additional exposition to characteristic functions and the CLT, leaving the PGF/MGF side comparatively procedural.

The lesson now adds:

- PGF coefficient recovery and the distinction between ordinary and factorial moments, including the left-limit/finite-moment condition at s=1.
- The domain condition for an MGF, the role of a neighbourhood of zero in moment recovery and uniqueness, and the distinction from the always-existing characteristic function.
- The independence hypothesis behind transform products, with an explicit warning that marginal transforms do not determine a dependent sum.
- Random-sum PGF composition for IID nonnegative integer-valued marks independent of the count.
- The separate substitution rule for independent thinning, including the Poisson special case.
- A worked compound-Poisson batch-size example: PGF exp(2(s−1)+1.2(s²−1)), mean 4.4, and variance 6.8. The variance uses E[Y²], not Var(Y) alone.

A lesson-assembly regression test now checks the support and moment caveats, random-sum/thinning identities, formula entries, and worked-example results. This improves the theory and application bridge but does not change the 15-question bank's demand classification; a separate assessment redesign is still required.

### Audit reconciliation note

The canonical source at the generating-functions checkpoint contained **650 historical questions**, **616 active questions**, and **34 archived questions** (609 historical MCQs plus 41 numeric-response items; 585 active MCQs plus 31 active numeric-response items). The retired-key set and questions.test.mjs both assert 34 archived keys. Earlier 649/33 figures in this audit were stale and have been corrected. The full cognitive-demand ledger still needs a reconciliation pass where repeated bank headings contain competing first-pass classifications; those snapshots must not be silently combined or treated as a single validated classification.


## Classification reconciliation — exact active-bank snapshot

The repeated bank headings above were written at different stages of the audit. Their tables are historical snapshots, not independent samples and must not be added together. The canonical source and `retiredQuestionKeys` were rechecked at the current branch head. The following table is the authoritative reconciliation for the three banks whose earlier snapshots disagreed or used pre-retirement totals. It classifies only currently active items; retired items remain in the historical catalogue but are excluded from these counts.

| Bank | Active items | Conceptual | Routine | Multi-step | Unfamiliar | Proof/counterexample | Mixed advanced |
|---|---:|---:|---:|---:|---:|---:|---:|
| Event operations | 11 | 2 | 3 | 5 | 0 | 1 | 0 |
| Probability axioms | 11 | 5 | 2 | 2 | 0 | 2 | 0 |
| Random permutations | 13 | 0 | 4 | 4 | 3 | 1 | 1 |

**Classification basis and exclusions**

- **Event operations:** the subset relation and indicator-sum interpretation are conceptual; the two-set population count, nested-event difference, and mutually-exclusive complement are routine; conditional exactly-one, three-event inclusion–exclusion, indicator covariance, and the dependence-robust union bound require multiple steps; the item rejecting an unnecessary independence assumption is classified as a proof/assumption check. The direct symmetric-difference substitution at `events-operations:6` is archived and excluded.
- **Probability axioms:** the impossible-assignment, finite-distribution, null-event, Fréchet-consistency and union-range checks are conceptual; summing the even support of a geometric law and a specified disjoint geometric sequence are routine; the geometric waiting-time parity and alternating first-head game are multi-step; the countable-additivity contradiction and continuity-from-below derivation are proof tasks. The two archived repetitions at `axioms:8` and `axioms:11` are excluded.
- **Random permutations:** four retained items are routine recurrence/counting or point-probability calculations; four require inclusion–exclusion, indicator/covariance reasoning, or cycle-expectation derivations; the airplane-seat, adjacent-ace bijection, and finite secretary-rule problems are unfamiliar applications; the derangement identities item checks exact identities against a limiting statement; the 100-prisoner strategy is mixed advanced. The fixed-point-count parameter repeat at `random-permutations:7` is archived and excluded. The retained fixed-point variance item is counted as multi-step, not routine.

These classifications are still first-pass dominant-demand judgements and remain open to independent review. This reconciliation resolves the arithmetic and snapshot conflicts; it does not certify the entire 63-lesson bank or imply study readiness.


### Martingale assessment extension — conditional expectation counterexample

The martingale bank now has **9 active questions**. Added `martingales:8` (`new-MART-09`), a finite two-step counterexample to the false converse that constant unconditional expectations imply the martingale property. With ε equally likely to be −1 or +1, ℱ₀ trivial, ℱ₁=ℱ₂=σ(ε), and (M₀,M₁,M₂)=(0,ε,0), every Mₙ is integrable and adapted and E[Mₙ]=0, but E[M₂|ℱ₁]=0≠M₁ almost surely. This is classified as a proof/counterexample task; it is not a parameter variation of the optional-stopping questions. A regression test checks the counterexample, key, explanation and grading. The stochastic-process extension now covers 37 active items, with first-pass demand counts 2 conceptual, 9 routine, 19 multi-step, 2 unfamiliar, 1 proof/counterexample, and 4 mixed advanced.

### Current catalogue after martingale assessment addition

The canonical bank now contains **651 historical questions**, **617 active questions** (586 MCQ and 31 numeric-response), and **34 archived questions** (24 MCQ and 10 numeric-response). The new item is an MCQ and does not alter the numeric-response count or the 350-question Core demand profile; the stochastic-process extension is outside that Core aggregate.


### Martingale lesson exposition pass — optional sampling and uniform integrability

The `martingales` lesson has been expanded beyond the assessment-bank counterexample. The exposition now:

- Defines a stopping time relative to a filtration and explains why `{τ>n}∈Fₙ` is the measurability step that makes the bounded-stopping decomposition work.
- States bounded optional sampling conditionally for `S≤T≤N`, including the stopped σ-algebra `F_S), rather than presenting only the unconditional expectation identity.
- Gives a precise sufficient unbounded-stopping route: `τ<∞` almost surely and the stopped sequence `{M_{τ∧n}}` uniformly integrable. It explains bounded truncations, almost-sure convergence, the UI-to-`L¹` step, and passage of expectations.
- Separates a deterministic integrable dominating bound from the more general UI condition, and warns that optional-stopping criteria with different hypotheses are not interchangeable.
- Explicitly distinguishes the necessary equality of unconditional means from the defining conditional-mean identity, and works through the finite counterexample already added to the assessment.

A lesson-assembly regression test now checks the stopping-time definition, conditional optional-sampling statement, UI criterion and its convergence argument, formula entries, and worked counterexample. This is a substantive exposition improvement; it does not by itself certify every optional-stopping problem in the bank or the entire martingale chapter.


### Martingale bank extension — predictable trading P&L application

Added `martingales:9` / `new-MART-10`, an unfamiliar two-period trading-P&L application. The desk chooses its second-period position from the first-period innovation, so the position is predictable; the next innovation is specified only through its conditional first and second moments. The learner must establish zero expected P&L, show that the cross term vanishes conditionally, and calculate total variance without assuming independence.

For ξ₁ equally likely to be −1 or +1, (q_1=2), (q_2=3) after ξ₁=+1 and (q_2=1) after ξ₁=−1, with (E[ξ_2\mid\mathcal F_1]=0) and (E[ξ_2^2\mid\mathcal F_1]=4):
- (E[Π]=0), since both positions are predictable relative to the corresponding zero-mean innovations.
- The first-period variance is (4E[ξ_1^2]=4).
- The cross term has expectation zero by conditioning on ℱ₁.
- The second-period variance contribution is (4E[q_2^2]=4(9/2+1/2)=20).
- Thus (Var(Π)=24), without requiring independence between the innovations.

The martingale bank now has **10 active questions**, provisionally classified as 2 conceptual, 0 routine, 5 multi-step, 1 unfamiliar application, 1 proof/counterexample, and 1 mixed advanced. The stochastic-process extension now has **38 active questions** with first-pass counts 2 conceptual, 9 routine, 19 multi-step, 3 unfamiliar applications, 1 proof/counterexample, and 4 mixed advanced. The full catalogue now contains **652 historical questions**, **618 active** (587 MCQ, 31 numeric-response), and **34 archived** (24 MCQ, 10 numeric-response). A regression test checks the new key, conditional-moment derivation and variance calculation; exact-head CI remains pending.


### Generating-functions assessment revision — 27 December
- The 15-item bank was re-audited against its expanded PGF/MGF/characteristic-function exposition. Seven repetitive routine items were archived without replacements; all remain in the historical catalogue under their original stable keys.
- Added four distinct tasks: compound-Poisson batch-arrival moments/probability, a geometric random-sum PGF composition, a coupling counterexample showing marginals do not determine a sum law, and a characteristic-function proof of the Poisson-to-normal limit.
- Independently checked the new results: compound-Poisson mean 3, variance 5 and zero-total probability e⁻²; random-sum PGF 3/(4−s), mean 1/3 and P(S=2)=3/64; coupling sums supported on {0,2} versus constant 1; and the Poisson characteristic-function exponent converges to −t²/2.
- Revised active-bank demand profile (12 items): 5 conceptual, 3 routine, 1 multi-step, 1 unfamiliar application, 1 proof/counterexample, 1 mixed advanced.
- Catalogue after this revision: **656 historical**, **615 active** (584 MCQ, 31 numeric-response), **41 archived** (31 MCQ, 10 numeric-response). The seven new archives are generating-functions:2,3,4,5,6,7,11; new items occupy stable keys generating-functions:15–18.
- Added regression checks for stable-key archival, source IDs, independent arithmetic, random-sum coefficients, and the limit-theorem conclusion. These checks are committed but are not claimed as passing until exact-head CI completes.


### Core-bank demand reconciliation after generating-functions, equally-likely and continuity revisions — 27 December
The Generating Functions, Equally Likely Outcomes and Continuity of Probability lessons are part of the Core bank. The generating-functions pass retired seven and added four; the equally-likely pass retired two and added two; the continuity pass added one theorem-edge-case counterexample. The Core total is now **348**.

| Demand category | Previous Core count | Generating-functions delta | Equally-likely delta | Continuity delta | Current Core count |
|---|---:|---:|---:|---:|---:|
| Conceptual understanding | 55 | 0 | 0 | 0 | 55 |
| Routine foundations | 123 | −7 | −2 | 0 | 114 |
| Multi-step reasoning | 138 | +1 | 0 | 0 | 139 |
| Unfamiliar applications | 12 | +1 | +1 | 0 | 14 |
| Proofs/counterexamples | 6 | +1 | +1 | +1 | 9 |
| Mixed advanced | 16 | +1 | 0 | 0 | 17 |
| **Total** | **350** | **−3** | **0** | **+1** | **348** |

Current proportions are approximately **15.8% conceptual, 32.8% routine, 39.9% multi-step, 4.0% unfamiliar, 2.6% proof/counterexample, and 4.9% mixed advanced**. The global bank remains far from its requested unfamiliar-application, proof/counterexample and mixed-advanced targets, and still overweights routine foundations. The classification remains a first-pass dominant-demand audit, not a readiness certification.


### Equally-likely outcomes revision — 27 December
- Re-audited the 13 active items. Archived two repetitive routine drills: equally-likely:1 (two-person birthday match, duplicated by the canonical birthday-collision treatment in Occupancy and Coupon Collecting) and equally-likely:9 (another two-dice sum-frequency enumeration).
- Added equally-likely:13 (new-EL-PROOF-01), asking for the necessary-and-sufficient equal-fibre condition under which a function of a finite uniform sample space remains uniform.
- Added equally-likely:14 (new-EL-APPLICATION-01), a five-card hand problem with simultaneous exact-heart and exact-ace constraints. A disjoint split on whether the ace of hearts is present gives 210,420 favourable hands out of 2,598,960, hence 501/6,188.
- Revised 13-item bank classification: 1 conceptual, 5 routine, 5 multi-step, 1 unfamiliar application, 1 proof/counterexample, 0 mixed advanced.
- The Core total remains 347. Updated Core profile: 55 conceptual, 114 routine, 139 multi-step, 14 unfamiliar, 8 proof/counterexample, 17 mixed advanced.
- Catalogue after this pass: **658 historical**, **615 active** (584 MCQ, 31 numeric-response), **43 archived** (33 MCQ, 10 numeric-response).
- Regression coverage now checks the equal-fibre criterion, card-hand case split and exact combinatorial counts, and archival resolution of both retired keys. Exact-head CI remains the validation gate.

### Continuity-of-probability edge-case addition — 27 December
- Added a fifth theory paragraph to the Continuity of Probability lesson explaining why the finite-first-measure hypothesis for continuity from above is essential on general measure spaces. The example Bₙ=[n,∞) under Lebesgue measure decreases to the empty set while every λ(Bₙ)=∞.
- Added continuity:7 (new-CONTINUITY-COUNTEREXAMPLE-01), a proof/counterexample assessment requiring the learner to identify the failed hypothesis rather than incorrectly apply continuity from above.
- The continuity bank now has 8 active questions: 2 conceptual, 4 routine, 1 multi-step, and 1 proof/counterexample.
- The Core bank now has **348** questions: 55 conceptual, 114 routine, 139 multi-step, 14 unfamiliar applications, 9 proofs/counterexamples, and 17 mixed advanced.
- Catalogue after this addition: **659 historical**, **616 active** (585 MCQ, 31 numeric-response), **43 archived** (33 MCQ, 10 numeric-response).
- Added a regression check for the new source ID, answer key, stated finite-measure hypothesis and stable key. Exact-head CI remains the validation gate.


### Counting and arrangement lesson redesign — 28 December
- Retired counting:2 / new-C02 without replacement: its five-person adjacent-pair block count was already presented in the lesson's worked example, so it added no new reasoning demand. Historical key resolution is preserved.
- Expanded the lesson theory with the block-count derivation for linear and circular adjacency and the equal-fibre correction required when identical objects are labelled temporarily.
- Added new-COUNT-PROOF-01, proving the general linear adjacency probability 2/n by counting 2(n−1)! favourable permutations among n! total permutations.
- Added new-COUNT-APP-01, a repeated-letter arrangement problem combining multiplicity correction, an adjacency complement and a precedence symmetry. Independent count: 120.
- Counting/arrangements bank: 13 active — 6 routine, 5 multi-step, 1 unfamiliar application, 1 proof/counterexample.
- Catalogue now reconciles to **661 historical**, **617 active** (586 MCQ, 31 numeric), and **44 archived** (34 MCQ, 10 numeric).
- Core bank now has **349** questions: 55 conceptual, 114 routine, 138 multi-step, 15 unfamiliar applications, 10 proofs/counterexamples and 17 mixed advanced (15.8%, 32.7%, 39.5%, 4.3%, 2.9%, 4.9%). This remains far from the target distribution; this local section improvement is not a readiness certification.
- PR #1589 remains draft and unmerged. No rebase, merge, deployment, migration or production publication was initiated.


### Finite-population sampling and combinations audit — 28 December
- Retired two repetitive items: same-suit two-card probability (combinations:0) and restricted committee counting (combinations:2). Their stable historical keys still resolve.
- Expanded theory with the hypergeometric law, its support, mean, indicator-covariance derivation, and finite-population variance correction.
- Added new-CB-PROOF-01, deriving negative covariance between two distinct inclusion indicators in a fixed-size uniform sample.
- Added new-CB-APP-01, an overlapping-risk-flag sample requiring inclusion–exclusion; independently verified probability 6933/9425.
- Section remains at 9 active questions: 1 routine, 6 multi-step, 1 unfamiliar application, 1 proof/counterexample.
- Catalogue now has 663 historical, 617 active (586 MCQ, 31 numeric), and 46 archived (36 MCQ, 10 numeric).
- Core bank remains 349 questions: 55 conceptual, 113 routine, 137 multi-step, 16 unfamiliar applications, 11 proofs/counterexamples, and 17 mixed advanced (15.8%, 32.4%, 39.3%, 4.6%, 3.2%, 4.9%). This remains far from the target distribution and is not a readiness certification.
- PR #1589 remains draft and unmerged; no rebase, merge, production publish, migration, or deployment was initiated.


### Exact-head verification snapshot — 28 December
- Latest PR head after the theory/formula and regression-test refinements: 3ad0d323b89eef79ebefc067342360c433ff89a8.
- Build Probability is in progress. The remaining substantive pull-request checks are queued or pending; the evidence gate is skipped. No exact-head CI pass is claimed.
- Branch comparison: 456 commits ahead and 55 behind main (diverged). The PR remains draft and unmerged; no rebase, merge, deployment, migration, or production publication was initiated.



### Multinomial coefficients and category counts redesign — 28 December
- Re-audited the seven active items. Retired `multinomials:1` / `new-U03`, a second direct repeated-letter coefficient calculation that added no distinct reasoning beyond the retained four-category MISSISSIPPI arrangement. Its historical key remains resolvable.
- Expanded the lesson from repeated-item counting to the full multinomial law for IID categorical trials:
  - derived the joint count PMF from equal-probability sequences and the multinomial coefficient;
  - derived the means and variances of category counts;
  - proved the negative covariance `Cov(N_a,N_b)=-n p_a p_b` for distinct categories;
  - derived the conditional binomial split after conditioning on the combined count of two categories.
- Added `new-MULT-PROOF-01`: derive the general covariance identity using same-trial indicator products and independence across trials.
- Added `new-MULT-APP-01`: an execution-fill application conditioning on the total number of filled orders; the maker/taker split is Binomial(5, 0.4), giving 0.2304 for three maker and two taker fills.
- The section now has **8 active questions**: 2 routine foundations, 4 multi-step reasoning, 1 unfamiliar application, and 1 proof/counterexample. No mixed-advanced item was added merely to fill a category.
- Catalogue reconciles to **665 historical**, **618 active** (587 MCQ, 31 numeric-response), and **47 archived** (37 MCQ, 10 numeric-response). Core bank: **350** questions; provisional profile 55 conceptual, 112 routine, 137 multi-step, 17 unfamiliar, 12 proof/counterexample, 17 mixed advanced. This remains below the requested distribution targets, especially unfamiliar applications, proofs and mixed advanced; no readiness certification is implied.
- Regression coverage now checks the two new source keys, answer indices, archive resolution, covariance arithmetic, conditional-binomial arithmetic, and assembled lesson theory/formulas.
- The malformed combinations test block found by the prior exact-head CI run has been repaired. Exact-head validation after these changes is still required; no CI pass is claimed until the new head completes.
- PR remains draft, open and unmerged. No rebase, merge, production publish, migration or deployment was initiated.


### Exact-head validation snapshot after multinomial revision — 28 December
- Exact PR head: `bdd5e2364ba9d16b75ef1e0eb6b50aaab99ba7b7`.
- Eleven pull-request workflow runs have been created: Build Probability, shared-study-engine, open-source tooling, navigation, P6, content processing, guideline, dashboard security, visual acceptance and backlog workflows are pending or queued; the evidence gate is skipped. No exact-head success or failure has completed yet.
- The push-triggered navigation contract workflow is queued.
- Branch comparison: **474 commits ahead / 204 behind `main`** (diverged). GitHub currently reports mergeability inconsistently across refreshes; the divergence is unresolved. Do not merge or rebase as part of this content pass.
- PR remains draft, open and unmerged. No production publish, migration or deployment has been initiated.


### Axioms of probability — continuity proof addition (28 December)

- The existing lesson exposition already states the probability-space definition, countable additivity, Fréchet bounds, continuity from below/above, and the countable-versus-uncountable null-union distinction. No further theory duplication was added in this pass.
- Added `axioms:12` / `new-AXIOMS-CONTINUITY-PROOF-01`: select the valid proof that an increasing event sequence satisfies `P(A_n) → P(⋃ₙ Aₙ)`. The solution defines disjoint increments `D₁ = A₁` and `Dₙ = Aₙ \\ Aₙ₋₁`, applies countable additivity to their union, and identifies `P(Aₙ)` with the finite partial sums.
- The Axioms bank now has 11 active items: 5 conceptual, 2 routine, 2 multi-step, 0 unfamiliar applications, 2 proofs/counterexamples, and 0 mixed advanced. No item was added merely to satisfy a quota.
- Catalogue after the addition: **664 historical**, **617 active** (586 MCQ, 31 numeric-response), **47 archived** (37 MCQ, 10 numeric-response).



### Exact-head regression and generated-catalogue reconciliation — 28 December
- The first exact-head run after the multinomial redesign exposed stale bank-count assertions: the assembled catalogue has **663 historical questions**, **616 active** (585 MCQ, 31 numeric-response), and **47 archived** (37 MCQ, 10 numeric-response). The source bank and active/archived key set are the count authorities; older 665/618/47 and 586/587-MCQ snapshots were stale.
- Updated the regression assertions to those assembled counts, corrected the archived combinations key to its actual source ID, and retained the Chapter 2 archive breakdown (11 archived: 9 MCQ and 2 numeric-response).
- Regenerated the Studies catalogue's changed multinomial lesson description so its committed output matches the registration source.
- The previous exact-head run also passed shared study-engine tests, site navigation, open-source tooling, visual acceptance, and guideline checks. It failed Build Probability on the stale count assertions and failed catalogue-consuming workflows because the generated Studies catalogue was stale. These results are historical for that prior SHA; the new exact-head run must verify the corrections.
- PR #1589 remains draft and unmerged. No production export, publish, migration, or deployment was initiated.


### Exact-head status after the Axioms proof addition — 28 December
- Latest PR head: `a2f814718cf072506e7d9c4ca2ceff716153b764`.
- No pull-request workflow runs have appeared for this exact head at the latest poll. The new assessment item, catalogue totals, and regression assertions are therefore committed but not yet CI-validated on this head.
- Current source-derived catalogue: **664 historical**, **617 active** (586 MCQ, 31 numeric-response), **47 archived** (37 MCQ, 10 numeric-response).
- Branch comparison: **482 commits ahead / 229 behind `main`** (diverged). PR #1589 remains draft, open and unmerged. No rebase, merge, production publishing, migration, or deployment was initiated.


### Sample spaces and events audit — 28 December

- Re-examined the nine active Sample Spaces & Events questions and the lesson's examples. The bank covered basic outcome counting and coarse-space limitations, but the exposition did not state the general criterion for whether an event can be recovered from an observation.
- Expanded the lesson to distinguish the underlying outcome from a coarser recorded value. An event is determined by an observation map exactly when it is a union of complete fibres; added the finite parity example and made explicit the general measurable-event distinction in a probability space \((\Omega,\mathcal F,P)\).
- Retired `sample-space:3` / `new-S02`, a one-step same-number dice count that duplicated the elementary ordered-dice enumeration already represented by the retained sum-7 item. Its original key remains in the historical catalogue.
- Added `new-SAMPLESPACE-OBSERVATION-01`, a multi-step observation-model application using a total-fill dashboard, where the event of at least two fills is recoverable and its probability is derived as 7/24, and `new-SAMPLESPACE-FIBRE-PROOF-01`, proving the necessary-and-sufficient complete-fibre criterion.
- The active section now has **10 questions** after one retirement and two additions: the section now contains a distinct observation-modelling application and a proof-level criterion rather than another elementary dice count. The new proof and application are not a claim that the entire section or Probability curriculum is study-ready.
- Catalogue after the additions/retirement: **666 historical**, **617 active** (586 MCQ, 31 numeric-response), and **49 archived** (39 MCQ, 10 numeric-response). This is the source-derived count after the Event Operations redundancy retirement; exact-head CI is required before treating the regression changes as validated.

## Event Operations targeted review — 28 December 2026

The active bank was reviewed item by item after comparing its two three-event inclusion–exclusion questions. The formula-only probability substitution at `events-operations:7` (`priority-event-02`) is now archived; the count-based application at `events-operations:4` (`new-R11`) remains the canonical three-set calculation. The archived array position and stable key are preserved for historical attempts.

The ten active items have this first-pass cognitive-demand classification:

| Demand category | Count | Active keys and reasoning evidence |
|---|---:|---|
| Conceptual understanding | 4 | `events-operations:0` (subset/intersection relation); `:5` (mutual exclusivity versus independence); `:8` (why set-difference additivity needs no independence); `:10` (indicator sum as a count). |
| Routine foundations | 2 | `:1` (two-set inclusion–exclusion in a finite population); `:3` (probability of a set difference under containment). |
| Multi-step reasoning | 3 | `:2` (recover intersection, derive exactly-one probability, then condition); `:4` (three-set inclusion–exclusion with pairwise and triple overlap); `:9` (recover the intersection and derive covariance of indicators). |
| Unfamiliar applications | 1 | `:11` (apply the union bound to potentially dependent component failures and distinguish a guaranteed bound from an independence formula). |
| Proofs and counterexamples | 0 | No standalone proof or counterexample item in this bank. The lesson's finite inclusion–exclusion derivation is exposition, not an assessed proof question. |
| Mixed advanced | 0 | No item integrates multiple advanced topics at the level required by this category. |

The answer keys were independently recomputed: the two-set counts give 10 students taking neither; the conditional exactly-one probability is (5/6); the contained set difference is (0.2); the three-set union count is 87; the mutually exclusive complement is (0.1); the indicator covariance is (-0.02); and the union bound is (0.4). The remaining conceptual items were checked against their event identities and indicator definitions. Each retained distractor corresponds to a recognizable error (double-counting, omitting the triple-overlap correction, confusing conditional with unconditional probability, imposing independence without evidence, or confusing an indicator with its expectation).

This is a scoped review of the ten active Event Operations questions, not a full-bank cognitive-demand certification. The bank's profile is weighted toward conceptual and multi-step reasoning, but it contains no assessed proof or mixed-advanced item; no replacement was added merely to satisfy a target percentage.


## Event Operations follow-up — duplicate subset-difference calculation

A further comparison found that `events-operations:3` (`new-E03`) and `events-operations:8` (`priority-event-03`) used the **same containment assumption and identical numerical data**: A ⊆ B, P(A)=0.3 and P(B)=0.5, with P(B\\A)=0.2 as the result. The earlier item asked only for the numerical substitution. The later item asks the learner to reject the false claim that independence is required and justify the result by the disjoint decomposition B=A ⊔ (B\\A). The later item therefore tests the underlying additivity argument and a specific misconception, so it is retained; the formula-only calculation at `:3` is archived.

The original array position and key `events-operations:3` remain in the historical catalogue. The active assessment now has **9 items**:

| Demand category | Count | Active keys and reasoning evidence |
|---|---:|---|
| Conceptual understanding | 4 | `:0` (subset/intersection relation); `:5` (mutual exclusivity versus independence); `:8` (why set-difference additivity needs no independence); `:10` (indicator sum as a count). |
| Routine foundations | 1 | `:1` (two-set inclusion–exclusion in a finite population). |
| Multi-step reasoning | 3 | `:2` (recover intersection, derive exactly-one probability, then condition); `:4` (three-set inclusion–exclusion); `:9` (recover intersection and derive indicator covariance). |
| Unfamiliar applications | 1 | `:11` (dependence-robust union bound for component failures). |
| Proofs and counterexamples | 0 | No standalone assessed proof or counterexample. |
| Mixed advanced | 0 | No mixed-advanced item. |

No replacement was added: this was a genuine duplicate, and the reduced bank is preferable to preserving a redundant routine question. The lesson's exposition and worked union-bound application remain separate from the assessment classification. The updated source-derived catalogue is **666 historical entries, 615 active (584 MCQ, 31 numeric-response), and 51 archived (41 MCQ, 10 numeric-response)**. Exact-head CI remains the validation gate.

The lesson exposition was also strengthened without adding another quiz item: it now derives the union bound from the pointwise inequality `1_(⋃Aᵢ) ≤ Σ1_(Aᵢ)` and taking expectations. It states the finite-family equality criterion precisely: equality holds iff every pairwise intersection is null (equivalently, at most one event occurs almost surely), which is weaker than literal set-theoretic disjointness. The adjacent quant-lens wording now says that the union bound *underlies* the Bonferroni correction, rather than equating the bound with the correction. Regression assertions cover the derivation, equality condition and terminology.


## Set Theory measurability correction — 28 December 2026

A foundational exposition defect was found in the σ-algebra discussion: the previous text claimed that every subset of a finite or countable sample space is automatically an event. This confuses the cardinality of Ω with the choice of event space F. A σ-algebra can be proper even on a countable Ω; for example, the trivial σ-algebra {∅, Ω} on ℕ contains no singleton. The corrected lesson now states the exact sufficient condition: if Ω is countable and every singleton belongs to F, closure under countable unions gives F = 2^Ω. It distinguishes this common discrete-model choice from a consequence of countability.

The same correction removes the repeated claim that measurability is automatic for countable Ω, clarifies the Borel σ-algebra and its relation to the Lebesgue completion, and makes the working rule explicit: events are members of F. A regression test checks the countability qualification, singleton criterion, Borel construction and working rule. This is an exposition/assumption correction, not a new assessment item. Exact-head CI remains the validation gate.


## Set Theory assessment retirement — 28 December 2026

The Set Theory bank's item `set-theory:9` (`priority-set-05`) asked learners to identify the defining closure conditions of a σ-algebra almost verbatim. This was definition recall rather than an application, proof or diagnostic use of the axioms. The bank already retains concrete tests of closure and counterexample diagnosis (`:2`, `:6`), intersection of σ-algebras (`:1`), disjointification (`:3`), and generated σ-algebras from observed atoms (`:5`, `:8`, `:10`). The recall-only item is archived without replacement; its original key and array position remain available for historical resolution.

This is a scoped item-quality decision, not a claim that the Set Theory bank is complete or meets the target cognitive-demand distribution. The source-derived catalogue is now **666 historical entries, 615 active (584 MCQ, 31 numeric-response), and 51 archived (41 MCQ, 10 numeric-response)**. A regression test checks the retirement and preserved source key. Exact-head CI remains the validation gate.
