# Maths Trainer adaptive learning — handoff

**Date:** 2026-12-17 (IST)  
**Issue:** [#572 — Build evidence-based adaptive training for Maths Trainer](https://github.com/guiltythreee/Limitless/issues/572)  
**GitHub Project:** #1, Limitless Engineering Backlog  
**Repository:** `guiltythreee/Limitless`  
**Current main:** `6fee5b572d492a3ff1836b52866f171c3b227e3a`  
**Deployed application commit:** `08956d5ca579dd1673d47603a63ffe73e78662a1`  
**Status:** Phases 1–4 are merged and deployed. Phase 4 merged through [PR #648](https://github.com/guiltythreee/Limitless/pull/648); Cloudflare run [#50085639695](https://github.com/guiltythreee/Limitless/actions/runs/50085639695) passed. Phase 5 is being implemented on branch `feat/math-trainer-phase5-longitudinal-retention-mainline-20261217`; exact-head CI is pending.
**Implementation head validated:** `8d854337a9d0c1844bd28959cdae6da725f791af` on branch `feat/math-trainer-phase4-consolidated-20261217` (the subsequent commit updates this handoff and project tracker only).  
**Recovery branches:** `backup/math-trainer-phase4-pre-review-20261217` (pre-consolidation Phase 4 branch), `backup/math-trainer-phase4-planner-pre-integration-20261217` (earlier planner draft).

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

## Phase 4 — adaptive exercise planner (PR #648, merged)

**User outcome:** The Maths Trainer menu now offers an actual adaptive practice session. The learner reviews a 12-question plan grouped by skill and tier, sees strategy counts and the rationale for each selected strategy, then starts an untimed session. Each question displays why it was selected and what evidence would change the decision. Results report how many planned questions produced targeted skill evidence; the next menu visit recalculates the plan from newly saved attempts.

### Strategy policy

- **Remediation:** target only a calibrated provisional concern; one isolated miss or sparse evidence cannot create a remediation slot.
- **Transfer:** test generalisation with a mapped family not present in recent independent scored evidence. The generator must avoid known family and prompt identities. If it cannot, the slot is downgraded to evidence gathering.
- **Maintenance:** briefly sample demonstrated skill/tier evidence so competence is not forgotten.
- **Progression:** sample the adjacent tier after demonstrated performance; source evidence tier and target question tier remain separate. A higher-tier concern blocks further progression without erasing lower-tier competence.
- **Evidence building:** sample skills with insufficient or mixed evidence without assigning a weakness label.
- Session selection is balanced across strategies and skills; no skill can occupy more than three slots in one session.

### Reuse and integration

- `tools/math/exercise-planner.js` is pure and deterministic; it consumes the existing learner model and attempt history without persistence.
- `math-coach.js` combines scored training attempts with real screening and completed confirmation response rows. Legacy confirmation summaries without response-level data are not reverse-engineered into synthetic attempts.
- `engine.js` uses the existing question recipes and taxonomy mappings to generate exact supported skill/subskill questions. Assessment-only near-100 variants reuse the existing multiplication generator at every tier and do not alter normal tier recipes, the 80-question deck or legacy weak-spot drill distribution. Broad first-use multiplication screening excludes those advanced near-100 variants so the baseline screen is not biased toward that subskill. The coach expands broad screening domains into generator-addressable taxonomy leaves; only an exact leaf-skill match is attributed as targeted evidence, so no parent/sibling inference occurs.
- `run-state.js` executes temporary plan slots; `game.js` owns the menu, question rationale, scoring and results.
- `storage.js` remains the only persistence owner. Optional adaptive strategy/target/source-tier metadata is appended to existing attempt and run records. No new storage key, database, service or cloud store.
- Existing normal modes, weak-spot drills, XP, rewards, import/export and legacy attempts remain in place.

### Tests added

- `test-math-exercise-planner.cjs`: strategy balance, sparse evidence, transfer family coverage, maintenance, progression, mixed-tier separation, fairness and explanation contracts.
- `test-math-exercise-planner-integration.cjs`: training + screening + completed confirmation evidence through MathCoach; old summary counts without response rows are excluded.
- `test-math-adaptive-run-state.cjs`: planned slot execution, unseen-family enforcement, repeated prompt fingerprints and safe fallback attribution.
- `test-math-adaptive-planner-ui.cjs`: script load order, plan UI, event wiring, evidence metadata and no competing persistence key.
- `test-math-assessment.cjs`: exact taxonomy-subskill generator coverage.
- Planner recent-family coverage accepts only independent correct/incorrect responses, ignores hints/assisted/skip/timeout rows and deduplicates displayed prompts.

### Validation and release state

- PR: [#648](https://github.com/guiltythreee/Limitless/pull/648), merged as `08956d5ca579dd1673d47603a63ffe73e78662a1`.
- Validated implementation head: `8d854337a9d0c1844bd28959cdae6da725f791af`. Exact-head Maths Trainer regression [#50078013172](https://github.com/guiltythreee/Limitless/actions/runs/50078013172) passed all 27 test files; Content Engine [#50078013065](https://github.com/guiltythreee/Limitless/actions/runs/50078013065), Site Navigation [#50078013047](https://github.com/guiltythreee/Limitless/actions/runs/50078013047), Agent evidence [#50078015287](https://github.com/guiltythreee/Limitless/actions/runs/50078015287) and Project status sync [#50078013174](https://github.com/guiltythreee/Limitless/actions/runs/50078013174) all passed. External Vercel/Cloudflare preview suites were queued at merge time. No post-merge production deployment is claimed yet.
- The owner explicitly waived direct browser/mobile/keyboard/screen-reader review for this release. Those checks were not performed and are not represented as completed.
- Cloudflare production deployment and route verification remain pending after merge; preserve the static-export freshness gate.

## Phase 5 — longitudinal progression and delayed retention (implementation in progress)

**User outcome:** The learner's profile should show that evidence comes from distinct practice sessions, not just a lifetime question count. Once a skill/tier is demonstrated through actual practice, the trainer schedules a delayed retrieval check using two previously encountered question families. The learner then receives an updated next-review interval based on the completed check, without treating one answer as mastery or weakness.

### Implementation on the Phase 5 branch

- `tools/math/learner-model.js` adds per-skill/tier `sessionCount`, `firstSeenAt` and `lastSeenAt`, derived only from actual session IDs and timestamps present in evidence. Legacy rows without session IDs do not receive invented session identities.
- `tools/math/math-coach.js` maps first-use screening and confirmation responses to their existing assessment ID as an explicit `assessment:<id>` session. This makes session counts interpretable while ensuring baseline assessment-only evidence does not trigger training retention schedules.
- `tools/math/exercise-planner.js` derives retention due dates from existing attempt/run history. Initial spacing is one day; two successful, independent, distinct prompts across two distinct known families advance the next interval through 3, 7, 14 and 30 days. A mixed/failed completed check resets the interval to one day. An incomplete or same-family-only check cannot advance it.
- `tools/math/engine.js` supports an explicit family allowlist for targeted generation. `tools/math/run-state.js` enforces that each retention question comes from its selected previously encountered family and downgrades a generator mismatch to neutral evidence gathering.
- Retention questions exclude every previously displayed prompt for the skill/tier, not merely the most recent sample. Question family and difficulty boundaries remain exact.
- No new persistence key, database, cloud store or scheduler state is introduced. Existing attempts and runs remain the source of truth; current import/export formats remain unchanged.

### Phase 5 validation added

The Maths Trainer Regression Tests passed on implementation head `94320e9758f547f2c2f339298b5aeeb612ee2e5d` in [run #50089102688](https://github.com/guiltythreee/Limitless/actions/runs/50089102688). The PR evidence body now uses the required outcome, reuse and validation headings, with an explicit reuse decision; the final evidence-gate run is pending after normalizing its architecture-reuse label.

- Learner-model tests cover distinct session counts and first/last timestamps.
- Planner tests cover first due date, assessment-only exclusion, two-family/two-prompt completion, interval advancement after successful retrieval, reset after a mixed check, and same-family/repeated-prompt safeguards.
- Generator tests verify that a requested previously seen family is generated exactly and unknown families fail closed.
- Run-state tests verify family allowlisting and neutral fallback attribution.

## Remaining phases

1. **Phase 5 — longitudinal progression:** update evidence across sessions and add delayed retention/reassessment checks.
2. **Phase 6 — product acceptance:** direct browser/mobile/keyboard/accessibility review, import/export compatibility, learner-data preservation and Cloudflare production acceptance for the integrated adaptive experience.

## Validation status

- **PR #640 exact head:** `7efbca84c5d3b35242b990858b36474908ebb526`; Maths Trainer Regression Tests [#50071090610](https://github.com/guiltythreee/Limitless/actions/runs/50071090610), Content Processing Engine [#50071090476](https://github.com/guiltythreee/Limitless/actions/runs/50071090476), Site Navigation [#50071090678](https://github.com/guiltythreee/Limitless/actions/runs/50071090678), Agent PR evidence [#50071090731](https://github.com/guiltythreee/Limitless/actions/runs/50071090731) and backlog sync [#50071090782](https://github.com/guiltythreee/Limitless/actions/runs/50071090782) all passed.
- **PR #622 exact head:** `00e96ecbdf158f6799f7626cead83d4b64c7c825`; all seven associated PR workflow runs passed, including Maths Trainer Regression Tests, Site Navigation, Content Processing Engine, Agent PR evidence and backlog sync.
- **Current main:** Maths Trainer Regression Tests and Site Navigation passed on `526ba3fb79c8f69759672c58f9ef13f189d52915`.
- **Production:** Cloudflare deployment [#50071865448](https://github.com/guiltythreee/Limitless/actions/runs/50071865448) succeeded; all export freshness, build, registry/route, navigation/search, Worker, static-asset, Bookkeys iframe and production search checks passed.
- Manual browser/mobile/accessibility review was explicitly waived by the owner for this release and was not performed.

## Preservation boundaries

Do not delete or rewrite localStorage/IndexedDB data, existing attempt history, progress keys, import/export formats, uploaded analysis files, XP/rewards, account data, Supabase records, route IDs or generated exports. Keep all changes additive and backwards-compatible. Work on feature branches, retain old branches as recovery points, and never push directly to `main`.
