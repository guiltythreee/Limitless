# Maths Trainer adaptive learning — handoff

**Date:** 2026-12-17 (IST)  
**Issue:** [#572 — Build evidence-based adaptive training for Maths Trainer](https://github.com/guiltythreee/Limitless/issues/572)  
**GitHub Project:** #1, Limitless Engineering Backlog  
**Repository:** `guiltythreee/Limitless`  
**Base main:** `5bffb9ed07d22f859aea284ed0de98b91169c60b`  
**Branch:** `feat/math-trainer-adaptive-learning-phase1-20261217`  
**Status:** Phase 1 implementation staged for exact-head validation; no PR or deployment yet.

## User outcome

A first-time learner completes a low-pressure screening and targeted confirmation. Math Trainer uses varied evidence to identify likely skill gaps, generates targeted exercises, and updates the plan as the learner improves. A lone failed or unusual question must never be treated as proof of a weakness.

## Reuse decision

**Borrow and extend existing owners; do not replace them.**

Inspected `tools/math/engine.js`, `math-coach.js`, `learning-intelligence.mjs`, `game.js`, `storage.js`, existing Math Trainer tests, and `shared/studies/intelligence.mjs`. The existing engine owns deterministic generation; shared Studies intelligence owns pure mastery/revision/mistake projections; Math Trainer's adapter owns mapping from attempts to shared contracts. No second generator, mastery engine, course registry or data store is introduced.

## Phase 1 implementation

1. Versioned taxonomy maps every active generator recipe to a stable family and skill/subskill.
2. Generated questions carry a stable prompt fingerprint and taxonomy metadata without changing legacy generator IDs.
3. Initial question features record operand sizes and carry/borrow through-zero structure.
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
