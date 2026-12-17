# Maths Trainer adaptive learning — handoff

**Date:** 2026-12-17 (IST)  
**Issue:** [#572 — Build evidence-based adaptive training for Maths Trainer](https://github.com/guiltythreee/Limitless/issues/572)  
**GitHub Project:** #1, Limitless Engineering Backlog  
**Repository:** `guiltythreee/Limitless`  
**Current main base:** `baaa239d581236cf61ea979649c7cd6022bd6e1d`  
**Phase 2 branch:** `feat/math-trainer-calibrated-learner-model-20261217`  
**Phase 2 PR:** [#634 — Maths Trainer Phase 2: calibrated learner evidence model](https://github.com/guiltythreee/Limitless/pull/634)  
**Latest application/test code head:** `8870c72a2881958e6153df22d5429cd278d34be1`  
**Status:** Phase 1 merged. Phase 2 implementation is in ready-for-review PR #634. Maths Trainer regression, Site navigation, Project status sync, Content Processing Engine and Agent PR evidence passed. No merge or deployment.

## Intended learner outcome

A learner should receive a reliable estimate of what they can currently do, what may be difficult, and what remains unknown. One unusual or unfamiliar failed question must not create a broad weakness label. The model must be able to preserve uncertainty and request more evidence.

## Architecture and reuse

**Borrow and extend existing owners.** Phase 1 supplies stable skill IDs, question-family IDs, displayed-prompt fingerprints, difficulty/tier metadata and additive attempt fields. The existing engine still owns question generation; `MathCoach` owns the existing coaching interface; `learning-intelligence.mjs` and shared Studies intelligence retain their existing mastery/revision/mistake projections. `storage.js` remains the sole persistence owner.

The Phase 2 module `tools/math/learner-model.js` is a pure, deterministic, storage-agnostic evidence-calibration layer. It does not generate questions, persist a second learner profile, replace shared Studies mastery, or change automatic drill prescription. The existing coach exposes it additively through `MathCoach.learnerModel()`.

## Phase 1 — evidence foundation (merged)

- [PR #600](https://github.com/guiltythreee/Limitless/pull/600) merged to `main` as `2aed6de8d67586279b9429e1fe5ec77fcfd4f26d`.
- Versioned taxonomy maps active tier recipes and all eight mental-maths trick generators to stable skill/subskill and question-family IDs.
- Generated questions and saved attempts carry normalized displayed-prompt identity, family, skill, taxonomy version and available question features.
- Timeouts, skips, assisted answers and invalid/incomplete input remain separate from independent conceptual errors.
- Repeated copies of one displayed prompt do not create independent breadth.
- Legacy attempts remain usable as broad historical evidence; no missing subskill metadata is fabricated.
- No localStorage/IndexedDB keys, historical attempts, export/import contracts, XP/rewards, account state or Supabase records were migrated or deleted.

## Phase 2 — calibrated evidence model (PR #634)

- Beta-binomial posterior with a symmetric Beta(2,2) prior.
- Evidence is grouped by exact taxonomy skill and difficulty band. Child/subskill results are not propagated to siblings or parents.
- Distinct prompt fingerprints determine breadth; repeated attempts on the same displayed prompt count once, with the first independent observation retained.
- Only independent correct/incorrect responses contribute. Assisted/hinted responses, skips, timeouts, unknown outcomes and rows without taxonomy identity are excluded.
- A provisional concern requires at least 5 distinct prompts, 2 distinct independent failures, 2 known question families and posterior probability of accuracy below 0.65 of at least 0.90.
- Demonstrated competence requires at least 5 distinct prompts, 2 known families, posterior probability below 0.65 of at most 0.10 and observed accuracy of at least 0.80. It does not require the learner to have failed first.
- Other evidence remains uncertain or insufficient. Accuracy and pace are separated; slow accurate answers do not become conceptual weakness.
- Difficulty/tier evidence is kept separate, so higher-tier failures do not erase demonstrated lower-tier competence.
- No automatic drill prescription or learner-facing diagnosis UI is changed in this phase; the calibrated result is exposed to the existing coach for later assessment/planner integration.

### Simulation evidence

The deterministic regression suite simulates 1,000 learners per cohort with 12 varied prompts and two question families:
- True accuracy 0.90: observed false provisional-concern rate **0.000**.
- True accuracy 0.45: observed provisional-concern detection rate **0.527**.

These are synthetic-policy checks, not real-cohort validation or a claim of universal calibration. Revisit prior and thresholds when reviewed pilot data is available.

### Exact-head validation

On application/test code head `8870c72a2881958e6153df22d5429cd278d34be1`:
- Maths Trainer Regression Tests — [run #50070021976](https://github.com/guiltythreee/Limitless/actions/runs/50070021976), passed on latest PR head `a72cc44aaa057fec60b0c6142b5b21ab01457f0c`, including learner-model unit, coach-integration, Beta CDF/quantile numerical checks and seeded calibration simulation tests.
- Site navigation — [run #50070021869](https://github.com/guiltythreee/Limitless/actions/runs/50070021869), passed on latest PR head.
- Content Processing Engine — [run #50070021928](https://github.com/guiltythreee/Limitless/actions/runs/50070021928), passed on latest PR head.
- Agent PR evidence — [run #50070026998](https://github.com/guiltythreee/Limitless/actions/runs/50070026998), passed on latest PR head after the evidence headings were corrected.
- Direct browser/mobile accessibility review has not been performed. The Phase 2 change adds no learner-facing screen; it adds a script and pure API only.
- Cloudflare deployment has not been attempted for this unmerged branch.

## Separate first-use screening work

PR [#622](https://github.com/guiltythreee/Limitless/pull/622) contains first-use screening/confirmation UI work. That is a separate scope from the calibrated learner evidence model and must be reviewed against Phase 3 acceptance criteria after Phase 2 is settled. Do not merge or label it as the Phase 2 learner model.

## Remaining phases

1. Phase 2: complete exact-head checks and review/merge PR #634.
2. Phase 3: first-use screening and targeted confirmation, reusing the calibrated model; audit PR #622 before deciding whether to retain, retitle, rebase or split it.
3. Phase 4: adaptive planner balancing remediation, maintenance, transfer and progression.
4. Phase 5: longitudinal updates and delayed retention checks.
5. Phase 6: complete user-journey, responsive/accessibility, data-preservation and Cloudflare production acceptance.

## Preservation boundaries

Do not delete or rewrite localStorage/IndexedDB data, existing attempt history, progress keys, import/export formats, uploaded analysis files, XP/rewards, account data, Supabase records, route IDs or generated exports. Work from current `main` on feature branches; never push directly to `main`. Revalidate current main, PRs and workflow heads before resuming.
