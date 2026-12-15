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
