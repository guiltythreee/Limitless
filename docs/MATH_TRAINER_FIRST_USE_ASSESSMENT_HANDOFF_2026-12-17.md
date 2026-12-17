# Maths Trainer first-use assessment — handoff

**Date:** 2026-12-17 (IST)  
**Issue:** [#572 — Build evidence-based adaptive training for Maths Trainer](https://github.com/guiltythreee/Limitless/issues/572)  
**Repository:** `guiltythreee/Limitless`  
**Rebased onto current main:** `baaa239d581236cf61ea979649c7cd6022bd6e1d`  
**Branch:** `feat/math-trainer-first-use-assessment-mainline-20261217` (rebased from a staging ref)

## User outcome

A learner can start an untimed baseline check-in from the Math Trainer menu, answer or skip screening questions, pause and resume, review observations, and explicitly complete targeted confirmation for possible gaps. This is separate from scored runs and rewards.

## Reuse decision

**Borrow and extend.** The existing `tools/math/engine.js` generator and `skill-taxonomy.js` taxonomy remain the owners of question generation and skill identity. The existing `storage.js` adapter remains the sole persistence owner; the assessment uses two additive keys. The existing `game.js` screen/navigation and `index.html` entry point own the interaction. No second generator, learner model, or storage abstraction is introduced. External candidates were not needed because the local architecture already supplies the required generator, taxonomy, and persistence boundaries.

## Diagnostic safeguards

- Screening covers 18 taxonomy skills. A single wrong response is only an observation and creates a confirmation candidate; it is never a weakness diagnosis.
- Confirmation requires three independent responses to three distinct prompt fingerprints.
- A provisional concern requires at least two incorrect responses across at least two distinct question families.
- Two or more correct responses with no more than one miss produce “no concern observed”, not a mastery claim.
- Same-family-only, repeated-prompt, assisted, mixed, or incomplete evidence remains inconclusive.
- Skips are recorded as unmeasured, not wrong. Unparseable input is not recorded.
- Inconclusive skills remain eligible for a later explicit confirmation.

## Data and compatibility

- Adds `limitless.math.v1.assessments` and `limitless.math.v1.assessmentDraft`; existing keys and records are retained.
- Assessment attempts are not written into ordinary run attempts, coach statistics, XP, rank, streaks, or rewards.
- Progress export/import includes completed assessment history and the unfinished draft additively; importing a draft preserves a newer local draft.
- No account, Supabase, or server-side schema is changed.

## Validation

The existing Maths Trainer workflow discovers `tools/math/tests/test-*.cjs` automatically. On rebased code head `bf9b0f458f8beb37935a90d29fb81337276e9c33`, all 21 Maths Trainer regression files passed, including the new diagnostic and UI contract tests. Agent PR evidence, Site navigation contract, backlog registration and Content Processing Engine also passed. Subsequent commits contain documentation-only changes; no application code changed after the passing code-head regression run. All required PR workflows passed on the latest verified head. Browser interaction and responsive/accessibility checks have not been directly exercised and remain required before merge.

## Reconciliation

The original assessment branch and the pre-rebase clean branch are preserved as recovery sources. The active feature branch is rebased onto current main and carries only the Phase 2 assessment layer. Phase 1 remains owned by the merged mainline implementation. The three intervening main commits are included in the new base, not duplicated in the PR diff.
