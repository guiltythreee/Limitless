# Probability cognitive-demand and redundancy audit — 27 December 2026

**Scope:** First-pass quality audit after completion of the active-bank answer-key cold-solve. This document records evidence-backed retirements and establishes the classification standard for the remaining item-by-item review.

## Current bank status

- Historical catalogue: **649 questions** across 63 published lessons.
- Current active bank: **634 questions** — 595 multiple-choice and 39 numeric-response.
- Archived for historical resolution: **15 questions** — 13 multiple-choice and 2 numeric-response.
- All 638 questions that were active immediately before this quality pass were independently cold-solved. The three newly retired questions were included in that verification; all remaining 635 active questions therefore have independently checked answer keys.
- Correct answer keys are necessary but not sufficient for study readiness. This audit does not yet certify every explanation, distractor, lesson exposition, accessibility path, or cognitive-demand classification.

## Redundancy decisions

Three multiple-choice questions were retired without replacement. Their original array positions and stable keys remain in the historical catalogue so old attempts, bookmarks, drafts, and test records continue to resolve.

| Stable key | Decision | Reason |
|---|---|---|
| `gamma-beta-distributions:1` (`new-V11`) | Retired | It asks for the variance of Beta(3,3) by direct substitution into the same Beta variance formula already exercised by `gamma-beta-distributions:2` (`new-R13`, Beta(2,8)). The skewed Beta(2,8) example is retained; a second parameter-only substitution does not add a distinct reasoning demand. |
| `negative-binomial:3` (`new-V09`) | Retired | It is a second-success-on-a-fixed-trial point-mass calculation, differing from `negative-binomial:5` only in numerical parameters. |
| `negative-binomial:5` (`legacy-395`) | Retired | It is the same second-success-on-a-fixed-trial point-mass template as `negative-binomial:3`. The bank retains `negative-binomial:0` (`new-G13`) as a representative fixed-trial negative-binomial probability with a nontrivial third-success condition, alongside distinct expectation, variance, CDF, sequential-stage, and waiting-time questions. |
| `random-variables:3` (`new-N37`) | Retired | It is a second direct finite-support expectation plug-in. The bank retains `random-variables:0` (`new-R39`), which requires a weighted expectation over five support points; the repeated three-point substitution adds no new method. |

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

Probability is **answer-key verified across the full current active bank**, but it is not yet certified study-ready. The four documented redundant formula drills have been retired. A full cognitive-demand, distractor, solution, exposition, and accessibility review is still required before calling the curriculum complete.
