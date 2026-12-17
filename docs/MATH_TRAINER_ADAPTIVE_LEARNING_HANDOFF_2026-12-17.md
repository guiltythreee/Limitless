# Maths Trainer adaptive learning — handoff

**Date:** 2026-12-17 (IST)  
**Issue:** [#572 — Build evidence-based adaptive training for Maths Trainer](https://github.com/guiltythreee/Limitless/issues/572)  
**GitHub Project:** #1, Limitless Engineering Backlog  
**Repository:** `guiltythreee/Limitless`  
**Base main:** `4b37f15ba6ed80b5e5107040f455a3180a647f23`  
**Branch:** `feat/math-trainer-adaptive-learning-phase1-clean-20261217`  
**Status:** Phase 1 foundation is in PR #583. Assisted-attempt and carry-through-zero safeguards are included; exact-head Maths Trainer, Content Engine, navigation and Agent evidence checks must pass before merge.

## User outcome

A first-time learner completes a low-pressure screening and targeted confirmation. Math Trainer uses varied evidence to identify likely skill gaps, generates targeted exercises, and updates the plan as the learner improves. A lone failed or unusual question must never be treated as proof of a weakness.

## Reuse decision

**Borrow and extend existing owners; do not replace them.**

Inspected `tools/math/engine.js`, `math-coach.js`, `learning-intelligence.mjs`, `game.js`, `storage.js`, existing Math Trainer tests, and `shared/studies/intelligence.mjs`. The existing engine owns deterministic generation; shared Studies intelligence owns pure mastery/revision/mistake projections; Math Trainer's adapter owns mapping from attempts to shared contracts. No second generator, mastery engine, course registry or data store is introduced.

## Phase 1 implementation

1. Versioned taxonomy maps every active tier recipe and all eight mental-maths trick generators to stable question families and canonical skills/subskills.
2. Generated questions carry a stable prompt fingerprint and taxonomy metadata without changing legacy generator IDs.
3. Initial question features record operand sizes and carry/borrow through-zero structure; carry-through-zero requires the carry to exit the zero column. Trick questions use explicit family mappings while contributing to the same canonical skill evidence.
4. Attempt records add question-instance, family, skill, taxonomy and feature metadata while retaining every existing key.
5. Timeout is kept as a separate response type and excluded from conceptual-error/mastery evidence.
6. Legacy rows use only their recorded broad skill label and actual prompt identity; a generator recipe alone is not a distinct question identity. If the prompt is missing, all such legacy rows share one unknown identity; no subskill is retroactively invented.
7. The existing coach requires at least five distinct independent prompts and two distinct independent failed prompts before an accuracy-based weakness label or prescription. Explicitly hinted/assisted attempts are excluded; legacy rows without assistance flags retain their previous broad semantics. High accuracy with slow pace remains a speed category, not a conceptual weakness. Shared mastery requires five distinct prompts for Mathematics.

## Limits

Taxonomy classification is not itself a diagnosis. One failed prompt cannot create an accuracy-based weakness label or automatic drill; the transitional coach requires two distinct failed prompts among at least five distinct prompts. This is a conservative interim guardrail, not the calibrated statistical learner model planned for a later phase. Carry/borrow metadata is recorded but not statistically calibrated. Difficulty/tier remains separate from skill. Repeated copies of one prompt count once. Historical rows remain broad legacy evidence. No first-use assessment or adaptive planner is activated in this phase.

## Verification

On the pre-reconciliation head `675cba3e68e8526070d4cfa86939d168de491584`, Maths Trainer Regression Tests [#50051406592](https://github.com/guiltythreee/Limitless/actions/runs/50051406592), Content Engine [#50051406392](https://github.com/guiltythreee/Limitless/actions/runs/50051406392), Site navigation [#50051406558](https://github.com/guiltythreee/Limitless/actions/runs/50051406558), Agent PR evidence [#50051406419](https://github.com/guiltythreee/Limitless/actions/runs/50051406419) and Project status sync [#50051406450](https://github.com/guiltythreee/Limitless/actions/runs/50051406450) passed. Exact-head workflows will rerun after latest-main reconciliation. Changes remain unmerged and not deployed.

## Preservation

Only additive metadata and conservative evidence gates change. No localStorage key, historical attempt, import/export format, progress record, account state, XP/reward record, Supabase row, route or generated export is deleted or rewritten.


## Branch reconciliation

The first draft branch was automatically updated with unrelated curriculum/export changes, making PR #574's 77-file diff unsuitable for review. The old branch is preserved for recovery. This clean branch contains only Maths Trainer implementation, tests, handoff and an additive project-tracker update; it is reconciled with current main. The coaching safeguard is retained: at least five distinct questions and at least two distinct failed prompts before accuracy-based weakness/drill.


## Latest-main reconciliation — 2026-12-17

The clean implementation branch has been reconciled onto the latest main. The final PR diff intentionally excludes the stale `docs/PROJECT_TRACKER.md` snapshot from the original branch; the canonical tracker is being updated separately against current GitHub state so this implementation cannot overwrite newer deployment, export or auto-merge records. Only this handoff and the 11 Maths Trainer source/test files are carried forward in PR #583. Exact-head Maths Trainer Regression Tests and Agent PR evidence must pass again after this reconciliation. The earlier run results are historical for the previous head.


## Mainline update after curriculum-quality merge — 2026-12-17

Main has advanced to `f196daf07f5b73028de0eb6e86f885eca18cd75a`, including the topic/visual/question evidence validator PR #582. This Maths Trainer phase remains separate and uses the original local attempt records and shared Studies intelligence adapter; it does not edit the new topic-evidence contract. All newer mainline tracker/deployment/export records are preserved. The Math Trainer status is appended from current main rather than restoring an older tracker snapshot. Re-run exact-head Maths Trainer Regression Tests, Agent PR evidence, Content Engine and navigation before merge.


## Evidence-safety refinement

- Hinted trick-practice responses are marked assisted by the current game lifecycle and are excluded from the coach's independent accuracy, question-breadth and distinct-failure samples. Existing rows without assistance metadata remain readable.
- Malformed/parser-incomplete answers return `incomplete`; game input handling records only explicit wrong/correct outcomes.
- Carry-through-zero is counted only if the carry enters and exits the zero column. Regression fixtures distinguish `109 + 1` from `109 + 91`.
- High accuracy with slow pace remains the existing `Accurate but slow` / speed-practice pathway.
