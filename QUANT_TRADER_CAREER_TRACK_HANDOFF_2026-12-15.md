## Current implementation and release state

- **Successor PR:** [#516 — integrate HFT career track with canonical Mathematics references](https://github.com/guiltythreee/Limitless/pull/516), open, Draft, not merged.
- **Source branch/head:** `integration/quant-career-and-math-current-main-20261215` at `e4d030ce979c378138bdef59a34784537e834196`.
- **Base:** current main `4556736383817d8738e14c28aab7c5eeb81dde54`; one commit ahead, zero behind, 39 intended paths.
- **Superseded PRs:** #509 and #422 are closed unmerged because their separate Quant workspace edits overlapped. Their original branches are preserved. Their implementation is included in #516; the shared Quant renderer, CSS and regression test were merged deliberately, and #512's latest cloud-sync account-transition/tombstone tests were preserved.
- **Exact-head validation:** all applicable integration checks passed on `e4d030c`: Content Processing Engine/academic taxonomy [#49535033066](https://github.com/guiltythreee/Limitless/actions/runs/49535033066), P6/learning-player and cloud-sync [#49535033294](https://github.com/guiltythreee/Limitless/actions/runs/49535033294), Probability [#49535033074](https://github.com/guiltythreee/Limitless/actions/runs/49535033074), Logical Reasoning [#49535033186](https://github.com/guiltythreee/Limitless/actions/runs/49535033186), Statistics [#49535033042](https://github.com/guiltythreee/Limitless/actions/runs/49535033042), Linear Algebra [#49535033124](https://github.com/guiltythreee/Limitless/actions/runs/49535033124), Metallurgy regression [#49535033171](https://github.com/guiltythreee/Limitless/actions/runs/49535033171), shared study engine [#49535033160](https://github.com/guiltythreee/Limitless/actions/runs/49535033160), Bookkeys regression [#49535033123](https://github.com/guiltythreee/Limitless/actions/runs/49535033123), site navigation [#49535033101](https://github.com/guiltythreee/Limitless/actions/runs/49535033101), site search [#49535033069](https://github.com/guiltythreee/Limitless/actions/runs/49535033069), and backlog intake [#49535033135](https://github.com/guiltythreee/Limitless/actions/runs/49535033135).
- Content Processing Engine runs the Quant Trading regression with the stable-reference registration tests and curriculum-integrity checks. P6 validates the career readiness progress key alongside the latest mainline cloud-sync regression matrix.
- **Preview:** Cloudflare reports the exact head deployed at `https://2636c42a-limitless.beyondthelimits.workers.dev/quant-trading/`. The preview exists, but the connected page reader cannot retrieve it; direct desktop/mobile and light/dark review is still outstanding.
- **Production:** current production is Cloudflare [#49533383211](https://github.com/guiltythreee/Limitless/actions/runs/49533383211) on main `4556736383817d8738e14c28aab7c5eeb81dde54`. The combined career/reference work is not merged or deployed.
- **Next:** complete owner visual acceptance on the preview; then merge #516 only if the appearance, first-use route, disclosure and stable lesson links are accepted.

## Decision and user outcome

The Quant Trading workspace is being changed from a broad 48-topic explorer into a focused career-execution entry point.

**Primary target:** entry-level HFT Quantitative Trader / systematic market-making trader.

This target is the first route because official student hiring material from IMC India explicitly accepts engineering and other STEM undergraduates for trading internships, says prior finance experience is not required, and describes training in market making, volatility, game theory, options, Python/Pandas and a strategy-improvement project:
- https://www.imc.com/in/careers/students-graduates
- https://www.imc.com/in/careers/students-graduates/internships/trading-internship

Optiver likewise presents trading, research and technology as distinct student pathways; trading centres on decisions under uncertainty, risk and pricing. This supports keeping Quant Research and Quant Developer as later, optional branches rather than parallel default curricula:
- https://www.optiver.com/join-us/students/
- https://www.optiver.com/join-us/students/internships/

This is a high-selectivity target, not a promise of placement. The learner must verify batch, degree, campus and academic eligibility separately for every role; no universal CGPA cutoff is asserted here.

## Career boundaries

- **Primary:** Quantitative Trader / market-making trader.
- **Later specialisation:** Quantitative Research, only after strong statistical inference, time-series analysis, empirical research and reproducible project evidence.
- **Separate alternative:** Quant Developer / low-latency engineering, requiring a different C++ and systems curriculum (operating systems, memory, concurrency, networking, profiling). It is not a requirement for the trader track.
- Keep the Metallurgy degree and its academic performance as a fallback. Do not make GATE MT, DAE/DRDO/PSU preparation, or computational materials science the foundation of the HFT curriculum.
- Competitive Programming is a practice mechanism for reasoning and implementation, not a claim that Codeforces Red or ICPC qualification is a hiring prerequisite.

## Ordered curriculum

1. **Probability and quantitative reasoning:** counting, conditional probability, Bayes, random variables, common distributions, expectation, variance, covariance, expected value, order statistics, mental arithmetic and interview-style problems. Reuse the published canonical Probability course; do not clone probability theory into Quant Trading.
2. **Python, data analysis and algorithms:** Python, NumPy/Pandas, data handling, testing, complexity, core data structures and algorithmic problem solving. Reuse the existing Competitive Programming / Road to Red workspace for its own problem progression and persistence.
3. **Market microstructure and market making:** order types, order-book matching, bid/ask, spread, liquidity, queue position, fills, inventory, adverse selection, volatility and execution. Then options payoffs, Greeks and hedging. Reuse the existing Market Making and Options / Derivatives courses.
4. **Statistics and research discipline:** estimation, sampling uncertainty, hypothesis testing, multiple testing, regression diagnostics, time series, transaction costs, backtest leakage, walk-forward testing and uncertainty reporting.
5. **Research project:** event-driven limit-order-book / market-making simulator with explicit fill assumptions, quote skew, inventory limits, spread capture, fees, adverse-selection markouts, drawdown, walk-forward evaluation and stress tests. Do not claim live profitability from a simulator.
6. **Interview and application readiness:** timed probability, expected value, mental math, coding, market-making scenarios and a reproducible project walkthrough; verify role-specific eligibility before applying.

Study-time allocation follows the existing plan: during the holiday block, about 5–6 hours/day total split into roughly 3–3.5 hours for degree work and 2–2.5 hours for Quant; during the semester, about 3–4 hours/day total split into roughly 2–2.5 hours for degree work and 1–1.5 hours for Quant. The routine's short daily blocks fit the semester budget. Project sessions replace routine blocks rather than adding hours. Rebalance toward degree deadlines and exams.

## Current source ownership and reuse

- `quant-trading/career-track.mjs`: one HFT trader route, ordered phases, weekly plan, diagnostic questions and curriculum gap inventory. It projects over existing topic IDs; it is not a second topic registry.
- `quant-trading/topics.mjs`, `curriculum.mjs`, `resources.mjs`, `labs.mjs`, `notes.mjs`: existing Quant topic ownership and material.
- `probability-source/`: canonical Probability teaching and progress. The career path links to it rather than copying lessons.
- `codeforces-red/` and `competition/`: existing programming practice, Codeforces and Regional Qualification systems. Do not create a new CP tracker.
- `shared/studies/academic-taxonomy.json`, `shared/studies/registrations.ts`, `studies-catalog.js`: canonical Studies catalogue and Mathematics links.
- `docs/CONTENT_PLACEMENT.md`: general mathematical theory remains in Mathematics; Quant Trading owns trading-specific interpretation and application.

## Current native course coverage

The four previously identified career-track gaps now have substantive native courses in the existing Quant Trading curriculum registry:

- `quant-trading/curriculum-python.mjs`: Python, NumPy, Pandas, time-indexed market data, data integrity, reproducible research and a market-data pipeline project.
- `quant-trading/curriculum-market-microstructure.mjs`: limit-order books, matching priority, order flow, queue position, adverse selection, inventory and execution costs; project: deterministic order-book and quote simulator.
- `quant-trading/curriculum-statistics.mjs`: returns, sampling uncertainty, hypothesis tests, multiple testing, regression/time-series diagnostics and leakage-safe validation; project: evaluate a trading hypothesis without leakage.
- `quant-trading/curriculum-quant-interview-prep.mjs`: quantitative problem-solving, probability, expected value, market-making games, coding rounds and research walkthroughs; project: recorded mock trading interview.

Each course has six lessons with teaching text, worked examples and exercises, plus a project and checkpoint. The existing curriculum regression enforces these structural requirements. Probability theory remains owned by the canonical Probability course; algorithmic practice remains in Competitive Programming/Road to Red.

The new Statistics course is applied to strategy research while the canonical Statistics destination remains incomplete. Keep the placement boundary explicit: foundational statistics should move to its academic owner when that destination is substantive, while Quant retains market-specific examples, backtest validation and trading applications. The advanced mathematics extension mentions multivariable calculus, but the native calculus course is currently single-variable; do not present multivariable calculus as a completed native course.

## First-use experience in this change

- One recommended target and one primary next action are visible: begin the canonical Probability course. The 12-question baseline check is optional and its answer review explains each choice.
- The diagnostic covers probability, coding, statistics and market mechanics. It recommends a study focus; it is not an aptitude score, mastery claim or hiring prediction.
- The six career stages follow prerequisites. Only the first stage is expanded by default; tasks, readiness gate and related subjects are behind a second disclosure. The full 48-topic library remains available as a secondary reference.
- Opening a topic from the career path progressively discloses supplementary notes, labs and external resources. The normal topic-library experience remains unchanged.
- The Study-time split and weekly routine are behind disclosures. The page links to the Metallurgy Study Path for the degree curriculum and the Degree Planner for registered courses and CGPA scenarios. Quant work is explicitly constrained to the existing holiday (5–6 total h/day) and semester (3–4 total h/day) budgets; project sessions replace routine blocks.
- Stage readiness is self-declared. Quiz answers/results are session-only. The single progress key is `limitless.quant.career-track.v1`; it is registered in the cloud-sync allowlist, awaits sync hydration before edits, and preserves malformed/future-version records rather than overwriting them.

## Validation and release

- Exact-head Agent PR evidence, P6 Learning Player Contract Types, Build Probability, Build Logical Reasoning, Content Processing Engine and backlog intake all passed on source checkpoint `78e983c`.
- The P6 job confirms both the Quant Trading regression and Supabase cloud-sync contract tests passed with the new career key.
- The Content Processing Engine initially failed on a malformed `#statistics` supporting link. The link was removed because the stage already has a native Statistics course action; the current exact-head Content Processing Engine check passed.
- The career regression validates all 48 existing topic IDs/resources, the four new native courses, stage order and actions, diagnostic structure, disclosure behaviour, and the self-declared progress adapter. The full library's existing IDs and topic registration remain intact.
- No Probability, Codeforces, CP/ICPC, Metallurgy or Degree Planner learner data, existing progress keys, Supabase rows or database migrations were changed.
- Direct desktop/mobile and light/dark visual inspection remains pending. A green CI run is not visual approval. No production deployment has been requested.

## Current review checkpoint — 15 December 2026

- Current implementation head: `df0fd7260220d7ef4ede1143d2d644767c9e420c`. The latest main is `2bf77b7e120eda2b93f3c8816896ddf6ce7c59d2`; its only changed path is `docs/PROJECT_TRACKER.md`. The Quant branch is one documentation commit behind main; its application code has no intervening mainline source change. The branch is deliberately not force-updated. Known-good heads are retained at `backup/pr-516-before-main-advance-20261215` and the earlier integration backup.
- Exact-head checks on `df0fd726` passed: Content Processing Engine #49545847075, P6/cloud-sync #49545847241, shared Studies #49545847177, Metallurgy regression #49545847248, Probability #49545847231, Logical Reasoning #49545847168, Statistics #49545847154, Linear Algebra #49545847214, Bookkeys #49545847323, navigation #49545847199, search #49545847225 and backlog #49545847204 / #49546485084. Agent PR evidence is skipped while the PR is Draft.
- Reviewed all 12 diagnostic answer indices and worked explanations. The conditional die sample space, expected-profit arithmetic, conditional probability, asymptotic complexity, hash-set lookup, mean, p-value interpretation, multiple-testing warning, chronological validation split, mid-price/spread, adverse selection and inventory-skew answers are internally consistent.
- Reviewed the dedicated progress adapter. It records only a learner-declared readiness flag per stage under `limitless.quant.career-track.v1`; the diagnostic answers/results are not persisted. Unknown versions, malformed stage IDs and storage failures are not overwritten. The storage registry and cloud-sync regression tests cover the new key.
- The topic registry remains intact (48 topic IDs); the generated cross-discipline projection carries 83 references across 39 topics. The lesson-level migration matrix continues to prohibit retiring Quant material where academic destinations are partial or empty. No course content or existing learner-progress IDs are migrated.
- Direct UI acceptance is still outstanding: first-use probability path, all four native courses and the diagnostic on desktop/mobile in light/dark, keyboard/screen-reader review, and authenticated cloud-sync/account-transition behaviour. This is intentional: green code checks do not substitute for human first-use and accessibility acceptance.
- Production remains Cloudflare run #49537557032 on application commit `1ff644c483bd86325b69056b01a65549e404d407`. This PR is not deployed; no Supabase rows, learner records, existing progress keys or Bookkeys data were changed.

## Current-main reconciliation and exact-head validation — 16 December 2026

- Reconciled this feature branch onto current `main` `672651d432343b3cb4d468446cdcb728c54b4b35` using a two-parent integration commit with current main as the first parent and the preserved pre-reconcile feature head `99cc2d29593dc66935e3981c998775fccdd45c7b` as the second parent. The integrated feature tree contains exactly the 39 intended PR paths and is zero commits behind main.
- Original pre-reconcile branch is preserved at `backup/pr-516-pre-reconcile-main-672651d-20261216`. The integration checkpoint is `cc567aeb4066d06dba45188024f7188ba5ece5c0`; the exact current branch head `8d483cfd4d007f15f2058b296540677b1fde8555` also corrects a stale assertion in this PR's reference-registration test to reflect the canonical three-stage, seven-topic Game Theory curriculum already present on main. No curriculum content was deleted or reduced.
- The generated Studies catalogue was reconciled rather than copied wholesale: current main's catalogue and progress trackers are retained, including the current 63-lesson Probability total; the Quant content-reference projection for all 48 Quant topics is added from the feature branch's validated generator output.
- Exact-head validation on `8d483cfd` passed: Content Processing Engine run [#49835018464](https://github.com/guiltythreee/Limitless/actions/runs/49835018464); P6 contracts, type-checks, builds and generated catalogue [#49835018471](https://github.com/guiltythreee/Limitless/actions/runs/49835018471); Open-source tooling validation [#49835018619](https://github.com/guiltythreee/Limitless/actions/runs/49835018619); Probability [#49835018545](https://github.com/guiltythreee/Limitless/actions/runs/49835018545), Statistics [#49835018440](https://github.com/guiltythreee/Limitless/actions/runs/49835018440), Linear Algebra [#49835018426](https://github.com/guiltythreee/Limitless/actions/runs/49835018426), Logical Reasoning [#49835018485](https://github.com/guiltythreee/Limitless/actions/runs/49835018485), Metallurgy [#49835018407](https://github.com/guiltythreee/Limitless/actions/runs/49835018407), shared Studies engine [#49835018515](https://github.com/guiltythreee/Limitless/actions/runs/49835018515), Bookkeys [#49835018424](https://github.com/guiltythreee/Limitless/actions/runs/49835018424), navigation [#49835018473](https://github.com/guiltythreee/Limitless/actions/runs/49835018473), search [#49835018432](https://github.com/guiltythreee/Limitless/actions/runs/49835018432) and backlog [#49835018462](https://github.com/guiltythreee/Limitless/actions/runs/49835018462).
- The Agent PR evidence gate and owner-opt-in OpenHands/manual-heavy-tools jobs were skipped because this PR remains Draft or because the heavy-tool opt-in was not requested; these are not counted as passes.
- Prior owner visual sign-off applies to preview commit `99cc2d2`, not automatically to the newly reconciled head. Outstanding manual acceptance remains: keyboard-only navigation, 200% zoom, contrast, screen-reader operation, first-use path review on the integrated preview, and authenticated guest/account transition plus sync behaviour. Keep this PR Draft; no merge or production deployment is authorized by this handoff.
- No production deployment, Supabase row, learner progress record, Bookkeys IndexedDB content, account state or database migration was changed.
