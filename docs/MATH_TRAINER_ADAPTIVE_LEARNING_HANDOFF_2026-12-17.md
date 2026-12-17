# Maths Trainer adaptive learning — handoff

**Date:** 2026-12-17 (IST)  
**Issue:** [#572 — Build evidence-based adaptive training for Maths Trainer](https://github.com/guiltythreee/Limitless/issues/572)  
**GitHub Project:** #1, Limitless Engineering Backlog  
**Repository:** `guiltythreee/Limitless`  
**Current main base:** `main` at the Statistics-export merge checkpoint `500f1bc07e518959aae878ec69fb521522184260`  
**Working branch:** `feat/math-trainer-phase2-mainline-20261217`  
**Status:** Phase 1 and Phase 3 screening are merged. Phase 2 calibrated learner evidence is being transplanted onto the post-Phase-3 mainline with a compatibility correction to preserve the assessment script. No Phase 2 merge or deployment is claimed.

## Intended learner outcome

The learner should get a reliable indication of demonstrated strengths, provisional concerns and areas with insufficient evidence. One unusual, unfamiliar or difficult question must never be treated as proof of a broad weakness. Training should eventually adapt through targeted confirmation, varied practice and delayed retention checks.

## Architecture and reuse

**Borrow and extend existing owners.**
- `tools/math/engine.js` owns deterministic question generation.
- `tools/math/skill-taxonomy.js` owns stable skill and question-family identity.
- `tools/math/game.js` owns the current game and assessment interaction.
- `tools/math/storage.js` remains the sole persistence owner.
- `tools/math/math-coach.js` exposes coaching and the additive learner-model API.
- Shared Studies intelligence remains the owner of shared mastery/revision projections.

No competing generator, learner registry, storage layer, course registry or cloud persistence is introduced.

## Phase 1 — question taxonomy and evidence foundation (merged)

- [PR #600](https://github.com/guiltythreee/Limitless/pull/600) merged as `2aed6de8d67586279b9429e1fe5ec77fcfd4f26d`.
- Versioned taxonomy maps active tier recipes and all eight mental-maths trick generators to stable skill/subskill and question-family identifiers.
- Generated questions and attempts carry normalized displayed-prompt identity, family, skill, taxonomy version and available question features.
- Repeated copies of one displayed prompt do not create independent evidence.
- Timeouts, skips, assisted answers and invalid/incomplete input remain distinct from independent conceptual errors.
- Legacy attempts remain readable; missing subskill metadata is never fabricated.

## Phase 2 — calibrated learner evidence model (current branch)

The pure, deterministic and storage-agnostic module `tools/math/learner-model.js` consumes Phase-1 attempt metadata and returns evidence summaries. It does not persist data, generate questions, change automatic drill prescriptions or replace shared Studies mastery.

- Beta-binomial posterior with symmetric Beta(2,2) prior and 90% credible intervals.
- Evidence is grouped by exact skill and difficulty band; no sibling/parent propagation.
- Distinct displayed-prompt identity determines breadth. Repeated attempts on the same prompt count once; the first independent observation is retained.
- Only independent correct/incorrect answers contribute. Assisted/hinted responses, skips, timeouts, unknown outcomes and rows without taxonomy identity are excluded.
- A provisional concern requires at least five distinct prompts, two independent failures, two known families and posterior probability of accuracy below 0.65 of at least 0.90.
- Demonstrated competence requires at least five distinct prompts, two known families, posterior probability below 0.65 of at most 0.10 and observed accuracy of at least 0.80.
- Other cases remain uncertain or insufficient. Pace is reported separately; slow accurate work is not conceptual weakness.

### Simulation evidence

The seeded regression suite simulates 1,000 learners per cohort with 12 varied prompts and two families:
- True accuracy 0.90: false provisional-concern rate 0.000.
- True accuracy 0.45: provisional-concern detection rate 0.527.

These are synthetic-policy checks, not real-cohort validation. Revisit thresholds only after reviewed pilot data is available.

### Integration compatibility requirement

PR #622 introduced the first-use assessment and its `assessment.js` entry point. The earlier Phase 2 branch was based on the pre-screening mainline and its `index.html` omitted that script. The current transplant adds `learner-model.js` before `math-coach.js` while retaining `assessment.js` and the merged assessment UI. This is a required regression guard.

## Phase 3 — first-use screening and confirmation (merged)

- [PR #622](https://github.com/guiltythreee/Limitless/pull/622) merged on 2026-12-17.
- Adds an untimed screen across 18 skills, pause/resume, skip handling, a transparent results view and explicit three-question confirmation for possible gaps.
- Screening records remain separate from scored attempts and XP/rewards.
- Direct browser interaction, responsive layout, keyboard and screen-reader acceptance still need review before final product acceptance.

## Remaining phases

1. **Phase 4 — adaptive planner:** balance remediation, maintenance, transfer/generalisation and progressive difficulty; explain why each skill is selected and what evidence would change the plan.
2. **Phase 5 — longitudinal progression:** update evidence across sessions and add delayed retention/reassessment checks.
3. **Phase 6 — product acceptance:** test the complete first-use-to-training journey, desktop/mobile, keyboard/accessibility, import/export compatibility, existing learner-data preservation and Cloudflare production routes.

## Validation status

- The Phase 2 branch's Maths Trainer Regression Tests, Content Processing Engine and Site Navigation checks passed on its previous exact code head. Those results are historical and must be rerun on this post-Phase-3 branch.
- The previous Agent PR evidence gate failed because the PR body did not include an explicit validation-evidence label; correct the evidence text and rerun.
- No direct browser review is claimed for Phase 3 screening.
- No Phase 2 merge or Cloudflare deployment is claimed.

## Preservation boundaries

Do not delete or rewrite localStorage/IndexedDB data, existing attempt history, progress keys, import/export formats, uploaded analysis files, XP/rewards, account data, Supabase records, route IDs or generated exports. Keep all changes additive and backwards-compatible. Work on feature branches, retain old branches as recovery points, and never push directly to `main`.
