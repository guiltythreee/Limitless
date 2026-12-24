# Logical Reasoning option-position balance handoff — 24 December 2026

## Current state

- PR: [#1398 — balance learner-visible answer positions](https://github.com/guiltythreee/Limitless/pull/1398)
- Branch: `fix/logical-reasoning-option-balance-20261224`
- Code/test head: `87f0749ceeb02c68703d2efbb86835f2e00e7515`
- Base: `main` at `1f676aaacb134576dfdda14abdde6cc5293fc222`
- PR state: open, draft, unmerged.

## Finding and correction

The existing 180-question source bank has correct-answer indexes distributed **29 / 102 / 45 / 4** across A/B/C/D. The change does not rewrite question text, distractors, correct answers, explanations or IDs.

A deterministic per-question display mapping now gives the current bank exactly **45 / 45 / 45 / 45** learner-visible correct positions. It is applied consistently to:
- Practice sessions.
- Test sessions.
- Downloaded offline practice sets.

The mapping is stable across reloads. Saved attempts and drafts remain stored in canonical source-order indexes: the store maps learner-visible picks to source indexes before persistence, and Practice maps persisted picks back to the displayed order when resuming or reviewing. No progress migration is required.

The curriculum validator also rejects explanations that refer to option letters, since such references would become invalid when options are reordered.

## Reused architecture

- Existing `allQuestions` and `questionByKey` source data.
- A separate `displayQuestionByKey` mapping with stable `displayToSource` metadata.
- Existing Practice and Test session flows.
- Existing progress store and offline export function.
- Existing learning-player adapter and reward-store test scripts.

No new dependency, storage system, grading engine, route or generated export is introduced.

## Exact-head validation

**Build Logical Reasoning** [#51423861479](https://github.com/guiltythreee/Limitless/actions/runs/51423861479) passed all steps:
- Reward-store integration tests.
- Learning adapter, intelligence and landing-page tests.
- Curriculum route/question-quality validator.
- Type-check.
- Static website build and export verification.
- Standalone offline browser acceptance.

The **Prototype build-and-stage static exports** workflow [#51423861540](https://github.com/guiltythreee/Limitless/actions/runs/51423861540) passed all five module export builds, including Logical Reasoning. Its isolated Cloudflare asset-tree assembly was still queued at handoff time.

The Logical Reasoning publisher job was skipped for this PR. No production deployment occurred. The Agent PR evidence gate was skipped because the PR remains draft.

## Review gates and next action

- Independent subject-matter review is not yet assigned.
- Keep PR #1398 draft and unmerged.
- Complete the non-production asset-tree assembly and review its result.
- Obtain an independent review of the exact source/test diff.
- Continue with the remaining Combinatorics transfer-practice gap as a separate, source-aligned correction.
