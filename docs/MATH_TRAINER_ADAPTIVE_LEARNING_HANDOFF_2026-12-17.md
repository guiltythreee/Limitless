# Maths Trainer adaptive learning — handoff

**Date:** 2026-12-17 (IST)  
**Issue:** [#572 — Build evidence-based adaptive training for Maths Trainer](https://github.com/guiltythreee/Limitless/issues/572)  
**GitHub Project:** #1, Limitless Engineering Backlog  
**Repository:** `guiltythreee/Limitless`  
**Current main:** `282a25c481496880832830f906c8a78c847cc2dd`  
**Status:** Phases 1, 2 and 3 are merged. The calibrated learner model and first-use assessment are deployed to the Cloudflare Worker. Manual browser/accessibility review was waived by the owner for this release.

## Intended learner outcome

The learner should get a reliable indication of demonstrated strengths, provisional concerns and areas with insufficient evidence. One unusual, unfamiliar or difficult question must never be treated as proof of a broad weakness. Training should adapt through targeted confirmation, varied practice and delayed retention checks.

## Architecture and reuse

**Borrow and extend existing owners.**
- `tools/math/engine.js` owns deterministic question generation.
- `tools/math/skill-taxonomy.js` owns stable skill and question-family identity.
- `tools/math/game.js` owns the current game and assessment interaction.
- `tools/math/storage.js` remains the sole persistence owner.
- `tools/math/math-coach.js` exposes coaching and the additive learner-model API.
- Shared Studies intelligence remains the owner of shared mastery/revision projections.

No competing generator, learner registry, storage layer, course registry or cloud persistence is introduced.

**Documentation ownership:** `docs/PROJECT_TRACKER.md` remains the canonical cross-project register and owns current state, dependencies, deployment status, PR links and next actions. This handoff remains the implementation-specific record and owns the Maths Trainer architecture boundaries, phase sequencing, evidence policy, validation results, preservation constraints and outstanding product acceptance. The tracker links here for detail rather than duplicating the full technical record. This closeout changes only the Maths Trainer status and its handoff; it preserves the tracker's other project records, the existing first-use handoff and deployment history. Future maintainers should use the tracker as the entry point and this handoff for implementation context. No parallel status registry, new tool or runtime dependency is added.

## Phase 1 — question taxonomy and evidence foundation (merged)

- [PR #600](https://github.com/guiltythreee/Limitless/pull/600) merged as `2aed6de8d67586279b9429e1fe5ec77fcfd4f26d`.
- Versioned taxonomy maps active tier recipes and all eight mental-maths trick generators to stable skill/subskill and question-family identifiers.
- Generated questions and attempts carry normalized displayed-prompt identity, family, skill, taxonomy version and available question features.
- Repeated copies of one displayed prompt do not create independent evidence.
- Timeouts, skips, assisted answers and invalid/incomplete input remain distinct from independent conceptual errors.
- Legacy attempts remain readable; missing subskill metadata is never fabricated.

## Phase 2 — calibrated learner evidence model (merged and deployed)

- [PR #640](https://github.com/guiltythreee/Limitless/pull/640) merged as `526ba3fb79c8f69759672c58f9ef13f189d52915`.
- Pure, deterministic and storage-agnostic module `tools/math/learner-model.js` consumes Phase-1 attempt metadata and returns evidence summaries. It does not persist data, generate questions, change automatic drill prescriptions or replace shared Studies mastery.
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

### Exact-head validation

All checks passed on Phase 2 PR head `7efbca84c5d3b35242b990858b36474908ebb526`: Maths Trainer Regression Tests [#50071090610](https://github.com/guiltythreee/Limitless/actions/runs/50071090610), Content Processing Engine [#50071090476](https://github.com/guiltythreee/Limitless/actions/runs/50071090476), Site Navigation [#50071090678](https://github.com/guiltythreee/Limitless/actions/runs/50071090678), Agent PR evidence [#50071090731](https://github.com/guiltythreee/Limitless/actions/runs/50071090731), and Project status sync [#50071090782](https://github.com/guiltythreee/Limitless/actions/runs/50071090782).

## Phase 3 — first-use screening and confirmation (merged)

- [PR #622](https://github.com/guiltythreee/Limitless/pull/622) merged on 2026-12-17.
- Adds an untimed screen across 18 skills, pause/resume, skip handling, a transparent results view and explicit three-question confirmation for possible gaps.
- Screening records remain separate from scored attempts and XP/rewards.
- Phase 2 preserves the Phase 3 `assessment.js` entry point; the prior Phase 2 branch was not merged because it would have removed that script.
- The owner explicitly waived manual browser interaction, responsive-layout, keyboard and screen-reader review for this release. Those checks were not performed and are not represented as passed.

## Production deployment

Cloudflare deployment [#50071865448](https://github.com/guiltythreee/Limitless/actions/runs/50071865448) succeeded on the Phase 2 merge commit. All five static-export freshness checks passed; the Worker/static assets deployed; Bookkeys iframe and production search-index verification passed.

## Remaining phases

1. **Phase 4 — adaptive planner:** balance remediation, maintenance, transfer/generalisation and progressive difficulty; explain why each skill is selected and what evidence would change the plan.
2. **Phase 5 — longitudinal progression:** update evidence across sessions and add delayed retention/reassessment checks.
3. **Phase 6 — remaining data/flow acceptance:** preserve import/export compatibility and learner records while integrating the adaptive planner. Manual browser, responsive and accessibility review is waived for this release at the owner's direction.

## Preservation boundaries

Do not delete or rewrite localStorage/IndexedDB data, existing attempt history, progress keys, import/export formats, uploaded analysis files, XP/rewards, account data, Supabase records, route IDs or generated exports. Keep all changes additive and backwards-compatible. Work on feature branches, retain old branches as recovery points, and never push directly to `main`.
