# Maths Trainer adaptive learning — handoff

**Date:** 2026-12-17 (IST)  
**Issue:** [#572 — Build evidence-based adaptive training for Maths Trainer](https://github.com/guiltythreee/Limitless/issues/572)  
**GitHub Project:** #1, Limitless Engineering Backlog  
**Repository:** `guiltythreee/Limitless`  
**Current main:** `1b9981849ea91b94620ddea85bc1d048ab300339`  
**Latest deployed application commit:** `1b9981849ea91b94620ddea85bc1d048ab300339`  
**Status:** Phases 1–5 are merged. Phase 5 merged through [PR #652](https://github.com/guiltythreee/Limitless/pull/652) as `0c36a15a1dab60ab53b6761babd6429eb216c392`. The assessment/retention correctness follow-up [PR #659](https://github.com/guiltythreee/Limitless/pull/659) merged as `5ac89f7c17378a36e866b3d6dadc8661aca30c94`; it separates baseline assessment sessions from longitudinal practice evidence without removing assessment data from initial adaptive diagnosis. Phase 6 retention metadata export/import contract coverage merged through [PR #658](https://github.com/guiltythreee/Limitless/pull/658) as `55967e214616bfb184fd4a989e32c912c78e6f1e`. All five generated static exports were refreshed through PRs #662–#666, and Cloudflare deployment [#50093685852](https://github.com/guiltythreee/Limitless/actions/runs/50093685852) succeeded on current main; all 20 deployment steps and the export freshness gate passed. Direct browser/mobile/accessibility, actual browser download/upload and a dedicated HTTP GET check for the Maths Trainer route remain outstanding.
**Phase 5 implementation head validated:** `9a544b3cf21f0d07083499f74473016b7dff891f` on branch `feat/math-trainer-longitudinal-retention-mainline-20261217`; merged by PR #652. The previous Phase 4 implementation head remains recorded below.  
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

## Phase 5 — longitudinal progression and delayed retention (merged)

- [PR #652](https://github.com/guiltythreee/Limitless/pull/652) merged as `0c36a15a1dab60ab53b6761babd6429eb216c392`.
- Added pure `tools/math/retention-review.js`, exposed through `MathCoach.buildRetentionPlan()`; it owns scheduling only, not persistence or question generation.
- The learner-facing Maths Trainer menu now shows a Spaced retention check panel and starts a three-question session for one exact demonstrated skill/difficulty band.
- Eligibility requires the calibrated learner model to report demonstrated competence, at least five distinct independent scored prompts, and at least two available taxonomy-mapped question families.
- Initial spacing defaults are 1 day, 7 days and 30 days. These are v1 policy defaults, not empirically calibrated population parameters.
- Each review uses three fresh prompt identities; the middle slot requests an unseen family within the session. A completed review requires three distinct independent scored responses across at least two families. Assisted/hinted, skipped, timed-out, repeated-prompt, unsupported-fallback and incomplete responses do not advance the schedule.
- New independent practice after a completed review restarts spacing from the latest evidence. Retention responses feed the existing exact-skill/difficulty learner model; no parent/sibling inference is introduced.
- Completion is recorded additively on existing run and attempt records. A compact attempt marker preserves spacing after the bounded run-summary history rolls over and remains within the existing progress export/import contract. No new storage key, database, cloud store, dependency or migration was added.
- Exact-head CI on `9a544b3cf21f0d07083499f74473016b7dff891f`: Maths Trainer Regression Tests [#50089444525](https://github.com/guiltythreee/Limitless/actions/runs/50089444525) passed all 28 test files; Content Processing Engine [#50089444443](https://github.com/guiltythreee/Limitless/actions/runs/50089444443), Site Navigation [#50089444554](https://github.com/guiltythreee/Limitless/actions/runs/50089444554), Agent evidence [#50089444420](https://github.com/guiltythreee/Limitless/actions/runs/50089444420) and Project status sync [#50089444502](https://github.com/guiltythreee/Limitless/actions/runs/50089444502) all passed.
- Direct desktop/mobile/keyboard/screen-reader review was not performed. It remains an explicit Phase 6 acceptance gate, not a CI claim.
- **Assessment/retention evidence correction:** [PR #659](https://github.com/guiltythreee/Limitless/pull/659) merged as `5ac89f7c17378a36e866b3d6dadc8661aca30c94`. Screening and confirmation responses carry `assessment:<session-id>` identity; the learner model reports practice-session counts and timestamps from ordinary practice runs only. `MathCoach.buildRetentionPlan()` evaluates a practice-only evidence projection, and `MathRetentionReview` also excludes assessment-tagged rows defensively. First-use assessment evidence continues to inform initial diagnosis and adaptive planning. Exact-head Maths Trainer Regression Tests [#50092674418](https://github.com/guiltythreee/Limitless/actions/runs/50092674418) passed all 28 test files; Agent evidence [#50092674438](https://github.com/guiltythreee/Limitless/actions/runs/50092674438) and backlog sync [#50092674437](https://github.com/guiltythreee/Limitless/actions/runs/50092674437) passed.

## Remaining phases

- **Manual accessibility acceptance remains outstanding:** screen-reader and full manual accessibility review has not been completed. Automated keyboard/mobile coverage is not a substitute.

## Validation status

- **PR #658 — retention export/import contract:** head `d7de50bbd8ff0f28d7ebb3531e28239d6b3d3bc4`; Maths Trainer Regression Tests [#50091388256](https://github.com/guiltythreee/Limitless/actions/runs/50091388256), Agent evidence [#50091388156](https://github.com/guiltythreee/Limitless/actions/runs/50091388156) and project-status sync [#50091388007](https://github.com/guiltythreee/Limitless/actions/runs/50091388007) all passed. Merged as `55967e214616bfb184fd4a989e32c912c78e6f1e`. The test covers MathStorage persistence, JSON serialization/deserialization, legacy file validation, raw-record import retention, and unchanged history bounds.

- **PR #640 exact head:** `7efbca84c5d3b35242b990858b36474908ebb526`; Maths Trainer Regression Tests [#50071090610](https://github.com/guiltythreee/Limitless/actions/runs/50071090610), Content Processing Engine [#50071090476](https://github.com/guiltythreee/Limitless/actions/runs/50071090476), Site Navigation [#50071090678](https://github.com/guiltythreee/Limitless/actions/runs/50071090678), Agent PR evidence [#50071090731](https://github.com/guiltythreee/Limitless/actions/runs/50071090731) and backlog sync [#50071090782](https://github.com/guiltythreee/Limitless/actions/runs/50071090782) all passed.
- **PR #622 exact head:** `00e96ecbdf158f6799f7626cead83d4b64c7c825`; all seven associated PR workflow runs passed, including Maths Trainer Regression Tests, Site Navigation, Content Processing Engine, Agent PR evidence and backlog sync.
- **Current main:** Maths Trainer Regression Tests and Site Navigation passed on `526ba3fb79c8f69759672c58f9ef13f189d52915`.
- **Production before Phase 5:** Cloudflare deployment [#50087092848](https://github.com/guiltythreee/Limitless/actions/runs/50087092848) succeeded on main `6fee5b572d492a3ff1836b52866f171c3b227e3a`.
- **Post-Phase-5 production:** Cloudflare deployment [#50089949073](https://github.com/guiltythreee/Limitless/actions/runs/50089949073) succeeded on merge commit `0c36a15a1dab60ab53b6761babd6429eb216c392`. After the dependency/toolchain refresh, the deployment freshness gate correctly blocked publication until all five generated exports were regenerated. PRs #662–#666 refreshed the five module exports from source commit `300c0ccd1db2dc98dbbb499603aa6c3838ddb684`; all five source markers now match. Cloudflare deployment [#50093685852](https://github.com/guiltythreee/Limitless/actions/runs/50093685852) then succeeded on main `1b9981849ea91b94620ddea85bc1d048ab300339`; all 20 steps passed, including export freshness, registry/routes, Worker/static assets, Bookkeys iframe and production search-index verification. The dedicated HTTP GET/learner browser check for the Maths Trainer route remains Phase 6 work.
- Manual browser/mobile/accessibility review was not performed and remains an explicit Phase 6 acceptance item; it is not marked complete.

## Preservation boundaries

Do not delete or rewrite localStorage/IndexedDB data, existing attempt history, progress keys, import/export formats, uploaded analysis files, XP/rewards, account data, Supabase records, route IDs or generated exports. Keep all changes additive and backwards-compatible. Work on feature branches, retain old branches as recovery points, and never push directly to `main`.


## Phase 6 closeout — 17 December 2026

- **Browser acceptance:** PR [#696](https://github.com/guiltythreee/Limitless/pull/696) merged as `cb61f80087729b4fe6ea01598baeace78fb3dc1b`. It adds a real Playwright download/upload/re-import/reload round-trip, verifies retention metadata and existing destination progress, checks idempotent re-import, and exercises the first-use assessment at a mobile viewport with keyboard activation.
- **Root cause and correction:** the initial signed-out Supabase auth callback was incorrectly treated like an explicit account sign-out. It snapshotted then cleared unowned local-first progress, making records disappear after reload. The initial signed-out path now leaves unowned local records active and sets the sync state to signed-out. Explicit account sign-out still isolates account-owned records; a later sign-in snapshots guest data and asks before importing it. A cloud-sync regression test covers initial signed-out hydration while existing sign-out/account-isolation tests remain in place.
- **Exact-head CI:** Maths Trainer Regression Tests passed on merged head in [run #50104306999](https://github.com/guiltythreee/Limitless/actions/runs/50104306999), including the Playwright browser round-trip and mobile keyboard test. Bookkeys TypeScript Migration [#50104306867](https://github.com/guiltythreee/Limitless/actions/runs/50104306867) and Open-source tooling validation [#50104307494](https://github.com/guiltythreee/Limitless/actions/runs/50104307494) also passed.
- **Deployment recovery:** initial Cloudflare deployment [#50104306989](https://github.com/guiltythreee/Limitless/actions/runs/50104306989) correctly failed closed because the Probability static export was stale; no deployment steps ran. After the normal export refreshes, Cloudflare deployment [#50106649629](https://github.com/guiltythreee/Limitless/actions/runs/50106649629) succeeded on current main and all 20 deployment steps passed.
- **Production acceptance:** the successful Cloudflare deployment ran the production Maths Trainer browser suite against `https://limitless.beyondthelimits.workers.dev`; both tests passed: real export/import/re-import/reload persistence and mobile keyboard assessment entry. The same deployment verified Bookkeys production iframe behavior and production search.
- **Follow-up diagnostics:** PR [#714](https://github.com/guiltythreee/Limitless/pull/714) adds bounded diagnostics to the same browser test without weakening the persistence assertion. Exact-head Maths Trainer Regression Tests passed in [#50105998683](https://github.com/guiltythreee/Limitless/actions/runs/50105998683). Its Agent PR evidence gate initially failed on incomplete PR-description evidence; the description has since been corrected and the gate rerun is pending. PR #714 is not merged and is not required for the Phase 6 runtime fix.
- **Outstanding human check:** manual screen-reader and full accessibility review remains open. Do not represent automated keyboard/mobile tests as completing that review.
