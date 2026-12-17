# Maths Trainer adaptive learning — handoff

**Date:** 2026-12-17 (IST)  
**Issue:** [#572 — Build evidence-based adaptive training for Maths Trainer](https://github.com/guiltythreee/Limitless/issues/572)  
**GitHub Project:** #1, Limitless Engineering Backlog  
**Repository:** `guiltythreee/Limitless`  
**Base main:** `544a6501504628e605885c248df5b0a1dfbc38e9`  
**Branch:** `feat/math-trainer-adaptive-learning-phase1-clean-20261217`  
**Status:** Phase 1 is in PR #583. Recipe/trick coverage and tracker reconciliation are being validated against current main; PR remains unmerged.

## User outcome

A first-time learner completes a low-pressure screening and targeted confirmation. Math Trainer uses varied evidence to identify likely skill gaps, generates targeted exercises, and updates the plan as the learner improves. A lone failed or unusual question must never be treated as proof of a weakness.

## Reuse decision

**Borrow and extend existing owners; do not replace them.**

Inspected `tools/math/engine.js`, `math-coach.js`, `learning-intelligence.mjs`, `game.js`, `storage.js`, existing Math Trainer tests, and `shared/studies/intelligence.mjs`. The existing engine owns deterministic generation; shared Studies intelligence owns pure mastery/revision/mistake projections; Math Trainer's adapter owns mapping from attempts to shared contracts. No second generator, mastery engine, course registry or data store is introduced.

## Phase 1 implementation

1. Versioned taxonomy maps every active tier recipe and all eight mental-maths trick generators to stable question families and canonical skills/subskills.
2. Generated questions carry a stable prompt fingerprint and taxonomy metadata without changing legacy generator IDs.
3. Initial question features record operand sizes and carry/borrow through-zero structure. Trick questions use explicit family mappings while contributing to the same canonical skill evidence.
4. Attempt records add question-instance, family, skill, taxonomy and feature metadata while retaining every existing key.
5. Timeout is kept as a separate response type and excluded from conceptual-error/mastery evidence.
6. Legacy rows use only their recorded broad skill label and actual prompt identity; no subskill is retroactively invented.
7. The existing coach requires at least five distinct prompts and two distinct failed prompts before an accuracy-based weakness label or prescription; shared mastery requires five distinct prompts for Mathematics.

## Limits

Taxonomy classification is not itself a diagnosis. One failed prompt cannot create an accuracy-based weakness label or automatic drill; the transitional coach requires two distinct failed prompts among at least five distinct prompts. This is a conservative interim guardrail, not the calibrated statistical learner model planned for a later phase. Carry/borrow metadata is recorded but not statistically calibrated. Difficulty/tier remains separate from skill. Repeated copies of one prompt count once. Historical rows remain broad legacy evidence. No first-use assessment or adaptive planner is activated in this phase.

## Verification

Exact-head Maths Trainer Regression Tests and Agent PR evidence remain required. Changes are unmerged and not deployed.

## Preservation

Only additive metadata and conservative evidence gates change. No localStorage key, historical attempt, import/export format, progress record, account state, XP/reward record, Supabase row, route or generated export is deleted or rewritten.


## Branch reconciliation

The first draft branch was automatically updated with unrelated curriculum/export changes, making PR #574's 77-file diff unsuitable for review. The old branch is preserved for recovery. This clean branch contains only Maths Trainer implementation, tests, handoff, and the project tracker; it is based directly on current main `f3ecc484a260b915ae580deba3c8766a168b6d2c`. The coaching safeguard is retained: at least five distinct questions and at least two distinct failed prompts before accuracy-based weakness/drill.


## Latest-main reconciliation — 2026-12-17

The clean implementation branch is being fast-forward reconciled onto main `f3ecc484a260b915ae580deba3c8766a168b6d2c`. The final PR diff intentionally excludes the stale `docs/PROJECT_TRACKER.md` snapshot from the original branch; the canonical tracker is being updated separately against current GitHub state so this implementation cannot overwrite newer deployment, export or auto-merge records. Only this handoff and the 10 Maths Trainer source/test files are carried forward in PR #583. Exact-head Maths Trainer Regression Tests and Agent PR evidence must pass again after this reconciliation. The earlier run results are historical for the previous head.


## Mainline update after curriculum-quality merge — 2026-12-17

Main has advanced to `f196daf07f5b73028de0eb6e86f885eca18cd75a`, including the topic/visual/question evidence validator PR #582. This Maths Trainer phase remains separate and uses the original local attempt records and shared Studies intelligence adapter; it does not edit the new topic-evidence contract. The branch is reconciled as a descendant of this current main. The old `docs/PROJECT_TRACKER.md` snapshot remains intentionally excluded; shared project status is maintained separately. Re-run exact-head Maths Trainer Regression Tests, Agent PR evidence, Content Engine and navigation before merge.
