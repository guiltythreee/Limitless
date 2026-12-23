# Mathematics correctness remediation — 24 December 2026

**Repository:** `guiltythreee/Limitless`  
**Pull request:** [#1401 — Fix Mathematics curriculum correctness and numeric grading](https://github.com/guiltythreee/Limitless/pull/1401)  
**Branch:** `fix/mathematics-curriculum-correctness-20261224`  
**State:** Draft, unmerged. No production deployment.

## Scope

This pass repairs confirmed mathematical statements and assessment behaviour in the existing Mathematics course owners. It preserves existing lesson IDs, question IDs, routes and learner-progress formats. It does not claim that the full Mathematics curriculum has passed independent academic review.

## Corrections applied

| Owner | Correction |
|---|---|
| Linear Algebra — OLS | The inverse formula is now explicitly conditional on full column rank. Rank-deficient designs are described using rank-revealing QR/SVD or a minimum-norm pseudoinverse solution. The condition-number identity `κ₂(XᵀX) = κ₂(X)²` is stated for full-column-rank designs. |
| Linear Algebra — covariance | Replaced the impossible “two assets observed once” sample-covariance example with three paired observations and a worked denominator-`n−1` calculation. |
| Linear Algebra — SVD/PCA | Clarified the symmetric-matrix singular-value guarantee, added a rectangular rank-deficient SVD with its zero singular direction, and replaced the overclaim about PCA accuracy with the conditioning reason for using direct SVD. |
| Linear Algebra — Cholesky/QR | Added a singular covariance example with a zero Cholesky pivot and a dependent-column Gram–Schmidt breakdown example. |
| Linear Algebra — quadratic forms | Removed the false inference that a zero leading principal minor establishes semidefiniteness. Added `[[0,1],[1,0]]` as an indefinite counterexample with both quadratic-form and eigenvalue checks. |
| Linear Algebra — dynamics/Markov chains | Qualified dominant-eigenvalue behaviour, initial-vector dependence, Jordan-block effects, and the convergence guarantee for primitive finite-state chains. |
| Combinatorics — recurrences/generating functions | Qualified the repeated-root solution to exclude the degenerate zero-root case, which is handled directly; clarified that coefficient extraction uses formal power series and does not require analytic convergence. Independently recomputed representative Stars and Bars, inclusion–exclusion, derangement, line-region and dice-count examples. |
| Calculus — composition | Replaced a counterexample that accidentally satisfied the claimed equality with `g(x)=x`, `f(0)=0`, and `f(y)=1` for `y≠0`, for which the composition limit is 1 rather than 0. |
| Calculus — differentiation/ODEs | Stated the `x>0` domain for real logarithmic differentiation of `x^x`, made the `y≠0` restriction explicit for the implicit circle slope, and added a resonant initial-value problem with substitution checks. |
| Calculus — inverse functions | Stated the nonzero-derivative condition for the inverse-function rule, the open interval `−1<x<1` for the finite derivative of `arcsin`, and the domains of `arctan` and `ln`. |
| Calculus — multivariable/Taylor | Qualified the Hessian second-derivative test with twice-continuous differentiability near the critical point, and stated the continuity condition for the derivative used in the Lagrange Taylor remainder. |
| Probability — numeric grading | Numeric prompts that explicitly request a number of decimal places are graded against the rounded target and its precision interval, capped by the configured tolerance. Exact midpoint ties are rejected because the prompts do not specify a tie-breaking convention. Added boundary and midpoint-tie tests, legacy-tolerance checks, and a test over all assembled numeric questions with explicit precision. |
| Statistics — kurtosis | Replaced the overclaim that positive excess kurtosis guarantees both a sharper peak and heavier asymptotic tails. Added a bounded-support distribution with variance 1 and kurtosis 10 as a counterexample. Rewrote the associated MCQ so it tests the fourth-moment definition. |
| Statistics — MLE | Qualified consistency, asymptotic normality and efficiency as large-sample results requiring regularity conditions; added a Uniform(0, θ) boundary-MLE derivation showing its non-normal Exp(1) limiting law. |
| Combinatorics — recurrence/generating functions | Restricted the repeated-root closed form to non-zero roots and handled the zero-root recurrence directly; clarified formal power series versus numerical convergence. Added independent counting checks for stars and bars, onto assignments, derangements, line regions and dice sums. |

## Regression evidence

- `scripts/test-mathematics-corrections.mjs` independently recomputes the covariance, rectangular SVD reconstruction, singular Cholesky product, quadratic-form signs, bounded-distribution moments, resonant ODE residuals and representative Combinatorics counts. It also checks that all nine learner-visible Combinatorics topics have a lesson, at least three quiz items and a teaching figure. For Statistics Chapter 5, it verifies the full 54-item worked-solution ID inventory and independently recomputes representative MLE, information, censoring, and KL-divergence values; this is a targeted spot-check, not a cold solve of all 54 solutions.
- `Mathematics correctness regression` runs that focused check on relevant pull requests and mainline changes.
- `probability-source/app/lib/questions.test.mjs` checks correctly rounded answers, boundary rejection and legacy tolerance behaviour. It now independently recomputes all 34 precision-labelled numeric answer keys from their probability/counting models, and independently pins the exact answers for the other seven numeric items: all 41 assembled numeric items have an independent answer check.
- The Probability build workflow runs the numeric-grading regression on Node 22 and Node 26.
- The module build workflows also run their existing curriculum validation, type-check, production build and static-export checks.

CI status must be read from the exact current PR head. A queued or cancelled run is not a pass.


## Inventory correction discovered during this pass

The original 21 December audit count of four Combinatorics topics was stale relative to the source. This PR updates both the depth audit and re-audit to the current nine-topic inventory. The current `combinatorics/lessons.mjs`, `published-topics.mjs` and `figures.mjs` contain nine matching topics, including Stars and Bars. The regression imports the actual registries and checks that each topic has a lesson, quiz and figure. This pass did not add a duplicate Stars and Bars lesson.

## Remaining Mathematics work

1. Complete a full 16-parameter review of each published Mathematics course, not just the corrected examples. Statistics Chapter 5 now has an inventory-integrity check for all 54 worked solutions and independent numerical spot-checks, but the remaining solutions and all MCQs still need complete independent cold-solving.
2. Probability numeric-answer cold solve is now covered for all 41 numeric items (34 independently recomputed precision-labelled answers plus seven exact-answer checks). The remaining cold-solve work is the MCQ and worked-problem banks across Probability, Statistics, Calculus, Linear Algebra and Combinatorics; review assumptions, units and distractors.
3. The current Probability bank has 41 numeric items: 34 prompts explicitly request decimal places and seven do not. The regression checks rounded-target acceptance and out-of-interval rejection for all 34, and pins the independently recomputed exact answers for the remaining seven.
4. Complete a cold-solve review of all nine Combinatorics lessons and their problem families, including overlapping cases, repeated objects, adjacency restrictions, recurrence boundary cases, generating-function coefficients and transfer tasks; add depth only where independent assessment exposes a gap.
5. Continue the depth and illustration audit across Calculus and Linear Algebra; course presence and structural checks are not evidence of mastery. This pass has added explicit regularity/domain assumptions for inverse derivatives, the multivariable Hessian test and Taylor's Lagrange remainder, but the remaining lessons still need cold-solving.
6. Reconcile the Statistics route/readiness record with its separate chapter archive so that a chapter collection is not mistaken for a complete learner-facing course.

## Preservation and release boundary

- No course IDs, question IDs, routes or learner-progress stores were intentionally changed.
- No compiler or Competitive Programming development is included.
- No Bookkeys, cross-device sync or unrelated course work is included.
- No production migration, static-export publication or deployment is performed by this draft.
- Keep PR #1401 in draft until exact-head CI and independent academic review are complete.
