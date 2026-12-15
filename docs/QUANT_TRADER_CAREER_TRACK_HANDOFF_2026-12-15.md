## Current implementation and release state

- **PR:** [#509](https://github.com/guiltythreee/Limitless/pull/509), open, not merged.
- **Validated source checkpoint:** `78e983ccc2dc1e240b23fb1d8bb487f2bf14a002`. This checkpoint includes the four native career courses, progressive disclosure inside stages and the cross-link to the Metallurgy Study Path. This handoff refresh is documentation-only.
- **Base:** current `main` `59d14e9636589b3607b3c12935b0f5f5f382b718`; comparison reports zero commits behind and GitHub reports the PR mergeable.
- **Exact-head checks:** all six passed on the source checkpoint: Agent PR evidence [#49504299478](https://github.com/guiltythreee/Limitless/actions/runs/49504299478), P6 Learning Player Contract Types [#49504299479](https://github.com/guiltythreee/Limitless/actions/runs/49504299479), Build Logical Reasoning [#49504299467](https://github.com/guiltythreee/Limitless/actions/runs/49504299467), Build Probability [#49504299480](https://github.com/guiltythreee/Limitless/actions/runs/49504299480), Content Processing Engine [#49504299517](https://github.com/guiltythreee/Limitless/actions/runs/49504299517), and backlog intake [#49504299487](https://github.com/guiltythreee/Limitless/actions/runs/49504299487).
- P6 validates the Quant Trading regression and the existing Supabase cloud-sync contract tests with the new career progress key. Content Processing Engine validates the academic taxonomy and route integration.
- **Visual acceptance:** not yet performed. The latest Cloudflare preview record is not for this source checkpoint; do not treat the earlier `682190d3` preview as current. A fresh preview and desktop/mobile, light/dark inspection are release blockers.
- **Production:** unchanged. Latest successful production deployment is Cloudflare [#49501424649](https://github.com/guiltythreee/Limitless/actions/runs/49501424649) on application commit `2d33a8892e3a4bec283786c5150b9b7fc822adea`. PR #509 is not deployed.
- **Next:** obtain a fresh Cloudflare preview for the latest source head, perform visual acceptance, then merge only after the current-head checks remain green.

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
