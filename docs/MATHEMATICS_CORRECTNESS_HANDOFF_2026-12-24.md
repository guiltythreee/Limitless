# Mathematics correctness handoff — 24 December 2026

## Current state

- Repository: `guiltythreee/Limitless`
- PR: [#1394 — Mathematics correctness first pass](https://github.com/guiltythreee/Limitless/pull/1394)
- Branch: `fix/maths-curriculum-correctness-mainline-20261224`
- Exact head: `c10a6e7580c205ecb8dd28296495d5122e2660fb`
- Base: `main` at `1f676aaacb134576dfdda14abdde6cc5293fc222`
- Comparison: 6 ahead, 0 behind.
- PR status: open, draft, unmerged.

## Scope and boundaries

This is the first correction batch for the Mathematics taxonomy. It covers confirmed source defects in Linear Algebra, Probability, Statistics, Game Theory and Guesstimation. Calculus's composition-limit correction is already in [PR #1180](https://github.com/guiltythreee/Limitless/pull/1180), so no duplicate Calculus changes are included.

Logical Reasoning and Combinatorics are not changed in this batch. Their audit findings concern assessment-position balance and transfer-practice coverage and require a separate review. Quant Trading remains separately classified and is outside this Mathematics correction. No compiler or CP development is included.

## Changes in PR #1394

1. **Linear Algebra**
   - State the full-column-rank requirement for the closed-form OLS coefficient formula.
   - Correct the sample covariance example to use three paired observations.
   - State `κ₂(XᵀX) = κ₂(X)²` for full-column-rank `X`.
   - Correct the singular-value/eigenvalue relationship for symmetric and, more generally, normal matrices.
   - Clarify that a zero leading principal minor does not establish positive semidefiniteness.
   - Qualify dominant-eigenvalue and matrix-power claims for initial components and Jordan blocks.
   - Add regression assertions to the existing curriculum validator.

2. **Probability**
   - Align four-decimal numeric tolerances in both the active supplemental bank and final bank with half a unit in the fourth decimal place.
   - Extend the curriculum validator to check both banks.
   - Extend the learning-player adapter test to verify the active supplemental question accepts a correctly rounded answer and rejects an answer outside the requested precision.
   - Add a `test:learning-player` package script and run it in the existing Probability workflow.

3. **Statistics**
   - Correct the interpretation of positive excess kurtosis.
   - Qualify MLE consistency/asymptotic-normality/efficiency statements by regularity conditions, including parameter-independent support.
   - Add assertions to the existing offline chapter-contract test.

4. **Game Theory**
   - State Jensen's weak inequality and the conditions needed for strict inequality.
   - Add a source regression test and run it in the existing offline acceptance workflow.

5. **Guesstimation**
   - Add an optional task-specific scoring target for the explicitly rounded estimate prompt and its variant.
   - Keep the exact anchor product available as explanatory context.
   - Add scoring regression tests and run them in the existing offline acceptance workflow.

## Exact-head validation

Passed on the recorded PR head:

- Build Probability [#51419854837](https://github.com/guiltythreee/Limitless/actions/runs/51419854837): Node 22/26, curriculum validation, active/final bank precision checks, learning-player regression, build and offline lesson audit.
- Build Linear Algebra [#51419855061](https://github.com/guiltythreee/Limitless/actions/runs/51419855061): curriculum validator, app tests, type/build checks.
- Build Statistics [#51419854999](https://github.com/guiltythreee/Limitless/actions/runs/51419854999): theory/offline chapter contract and build.
- Standalone Offline Export Acceptance [#51419855110](https://github.com/guiltythreee/Limitless/actions/runs/51419855110): Guesstimation and Game Theory source regressions plus offline browser acceptance.
- Content Processing Engine [#51419855089](https://github.com/guiltythreee/Limitless/actions/runs/51419855089).
- Shared Study Engine [#51419855136](https://github.com/guiltythreee/Limitless/actions/runs/51419855136).
- Site Navigation [#51419855169](https://github.com/guiltythreee/Limitless/actions/runs/51419855169).
- Site-wide Search [#51419855122](https://github.com/guiltythreee/Limitless/actions/runs/51419855122).
- P6 Learning Player Contract Types [#51419854848](https://github.com/guiltythreee/Limitless/actions/runs/51419854848).

Still pending at handoff time:

- Prototype static-export asset-tree assembly [#51419854947](https://github.com/guiltythreee/Limitless/actions/runs/51419854947); all five module export builds passed.
- Open-source tooling validation [#51419855794](https://github.com/guiltythreee/Limitless/actions/runs/51419855794): its browser-quality job failed on a Codeforces revisit-control visibility timeout in `tooling/web-quality/audit-codeforces-problem-status.mjs`; unrelated jobs were still pending. This is outside scope and must not be fixed in this task.

The Deploy workflow [#51419855181](https://github.com/guiltythreee/Limitless/actions/runs/51419855181) completed with its deploy job skipped. No production deployment or migration occurred. Generated static exports were not edited.

## Review gates and next action

- Independent subject-matter review is not yet assigned.
- Exact-head source corrections and course tests have passed, but that is not independent academic certification.
- Keep PR #1394 draft and unmerged.
- Next: complete pending non-production CI, obtain independent review/cold-solving of the exact diff, then separately address Logical Reasoning and Combinatorics coverage gaps and Guesstimation method-evidence gaps.

---

## Post-merge update — 24 December 2026

The remaining corrections described in this handoff have now been integrated:

- PR #1401 merged the overlapping Linear Algebra, Probability and Statistics corrections.
- PR #1436 merged the independent Guesstimation scoring and Game Theory Jensen-inequality corrections into main at `fa08104632351cd4e5f5529cb80a61d2a430c3d6`.
- PR #1436's exact-head validation passed: source-level Guesstimation and Game Theory regressions, standalone offline download/disconnected-use acceptance, Content Processing Engine, open-source tooling validation (including Codeforces, Clang/WASI, Pyodide/JSXGraph, Calculus and Lighthouse audits), and non-production static-export staging.
- The Guesstimation page retains its exact anchor products while grading against the rounded target explicitly requested by the prompt. The shared learner-experience stylesheet is included so the Browse lessons disclosure retains its styling and offline packaging.
- The original PR #1394 remains a Draft historical branch containing duplicated #1401 material. Its remaining unique corrections are now integrated by #1436; do not merge the stale branch. Close it once this handoff and tracker update are preserved on main.

**Review limitation:** passing source tests and browser acceptance do not constitute independent academic certification. An independent subject-matter review/cold-solving pass remains outstanding.

**Remaining Mathematics work:** separately address the Logical Reasoning and Combinatorics coverage gaps and the Guesstimation method-evidence gaps identified in the original handoff. These were not silently folded into the merged correction PRs.
