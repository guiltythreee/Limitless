# Maths Trainer adaptive learning — handoff

**Date:** 2026-12-17 (IST)  
**Issue:** [#572 — Build evidence-based adaptive training for Maths Trainer](https://github.com/guiltythreee/Limitless/issues/572)  
**GitHub Project:** #1, Limitless Engineering Backlog  
**Repository:** `guiltythreee/Limitless`  
**Current main:** `282a25c481496880832830f906c8a78c847cc2dd` (documentation-only reconciliation after the deployed application commit below)  
**Deployed application commit:** `526ba3fb79c8f69759672c58f9ef13f189d52915`  
**Status:** Phases 1–3 are merged and deployed. Phase 4 adaptive practice is under implementation in [PR #647](https://github.com/guiltythreee/Limitless/pull/647); exact-head CI is pending verification. The existing deployed application remains commit `526ba3fb79c8f69759672c58f9ef13f189d52915`.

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

## Phase 2 — calibrated learner evidence model (merged via PR #640)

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

PR #622 introduced the first-use assessment and its `assessment.js` entry point. PR #640 was based on the post-Phase-3 mainline and preserves the assessment script and UI. `learner-model.js` loads before `math-coach.js`; the existing assessment entry point remains intact. Regression coverage includes MathCoach integration and preservation of the first-use assessment entry point.

## Phase 3 — first-use screening and confirmation (merged)

- [PR #622](https://github.com/guiltythreee/Limitless/pull/622) merged on 2026-12-17.
- Adds an untimed screen across 18 skills, pause/resume, skip handling, a transparent results view and explicit three-question confirmation for possible gaps.
- Screening records remain separate from scored attempts and XP/rewards.
- The owner explicitly waived manual browser interaction, responsive-layout, keyboard and screen-reader review for this release. Those checks were not performed; the automated production smoke suite does not claim to replace them.

## Phase 4 — evidence-led adaptive practice (PR #647 open)

The implementation composes the existing calibrated learner model, assessment history, taxonomy, question generator and run-state. It does not replace the legacy drill prescription or introduce another learner/persistence model.

- A pure tools/math/exercise-planner.js module creates a balanced 12-question plan with remediation, transfer, maintenance, adjacent-tier progression and evidence-building.
- The planner consumes normal independent attempts, screening observations and response-level rows from newly completed confirmation summaries. Old imported confirmation summaries without response-level outcomes remain readable and are not reverse-engineered into synthetic evidence.
- A single screening miss or sparse history creates evidence-building, never remediation. Remediation is reserved for the calibrated model's provisional-concern status after at least five distinct prompts, two families, two independent misses and the posterior threshold.
- Planning uses generator-addressable taxonomy leaves and exact difficulty bands. Parent and sibling evidence is not inferred. Transfer requires an unused recent family; question generation excludes recent family/prompt identities.
- A repeated prompt, wrong-skill mapping or general generator fallback is not attributed as new targeted evidence. The UI labels these cases as evidence-only rather than claiming transfer/remediation.
- Every selected skill/strategy displays its rationale and the additional evidence that could change the decision. Sessions are untimed; the existing attempt/run stores receive additive metadata, with no new storage keys.
- The plan is recomputed from saved evidence after each completed session. It does not yet schedule delayed retention or spaced reassessment.

**Tests added:** pure planner policy, coach/assessment evidence integration, run-state slot execution/fallbacks, UI/storage contracts and subskill generation. These are auto-discovered by the existing Maths Trainer regression workflow.

**Owner waiver:** manual browser interaction, responsive-layout and accessibility checks remain waived for this release and are not claimed as completed.

## Remaining phases

1. **Phase 4 — adaptive planner:** implemented in PR #647; exact-head CI and review are pending before merge/deployment.
2. **Phase 5 — longitudinal progression:** update evidence across sessions and add delayed retention/reassessment checks.
3. **Release verification:** Cloudflare production routes, static assets, Bookkeys iframe and search-index checks passed in run #50071865448. Manual browser/mobile/accessibility review was waived by the owner; import/export compatibility and learner-data preservation remain regression boundaries for subsequent planner work.

## Validation status

- **PR #640 exact head:** `7efbca84c5d3b35242b990858b36474908ebb526`; Maths Trainer Regression Tests [#50071090610](https://github.com/guiltythreee/Limitless/actions/runs/50071090610), Content Processing Engine [#50071090476](https://github.com/guiltythreee/Limitless/actions/runs/50071090476), Site Navigation [#50071090678](https://github.com/guiltythreee/Limitless/actions/runs/50071090678), Agent PR evidence [#50071090731](https://github.com/guiltythreee/Limitless/actions/runs/50071090731) and backlog sync [#50071090782](https://github.com/guiltythreee/Limitless/actions/runs/50071090782) all passed.
- **PR #622 exact head:** `00e96ecbdf158f6799f7626cead83d4b64c7c825`; all seven associated PR workflow runs passed, including Maths Trainer Regression Tests, Site Navigation, Content Processing Engine, Agent PR evidence and backlog sync.
- **Current main:** Maths Trainer Regression Tests and Site Navigation passed on `526ba3fb79c8f69759672c58f9ef13f189d52915`.
- **Production:** Cloudflare deployment [#50071865448](https://github.com/guiltythreee/Limitless/actions/runs/50071865448) succeeded; all export freshness, build, registry/route, navigation/search, Worker, static-asset, Bookkeys iframe and production search checks passed.
- Manual browser/mobile/accessibility review was explicitly waived by the owner for this release and was not performed. This waiver also applies to PR #647.

## Preservation boundaries

Do not delete or rewrite localStorage/IndexedDB data, existing attempt history, progress keys, import/export formats, uploaded analysis files, XP/rewards, account data, Supabase records, route IDs or generated exports. Keep all changes additive and backwards-compatible. Work on feature branches, retain old branches as recovery points, and never push directly to `main`.
