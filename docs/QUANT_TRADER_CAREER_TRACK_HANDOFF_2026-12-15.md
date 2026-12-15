## Current implementation and release state

- **PR:** [#509](https://github.com/guiltythreee/Limitless/pull/509), open, not merged.
- **Base:** `main` at `8a5319364af24116bf0c340446c8f2e894b03841`.
- **Current PR head:** `7ee9faa7e630e64b444424e3658cffb8791422bd` (`7ee9faa`).
- **Exact-head checks:** all six checks passed on this head: Agent PR evidence [#49497205487](https://github.com/guiltythreee/Limitless/actions/runs/49497205487), P6 Learning Player Contract Types [#49497205506](https://github.com/guiltythreee/Limitless/actions/runs/49497205506), Build Logical Reasoning [#49497205469](https://github.com/guiltythreee/Limitless/actions/runs/49497205469), Build Probability [#49497205478](https://github.com/guiltythreee/Limitless/actions/runs/49497205478), Content Processing Engine [#49497205452](https://github.com/guiltythreee/Limitless/actions/runs/49497205452), and backlog intake [#49497205464](https://github.com/guiltythreee/Limitless/actions/runs/49497205464).
- The P6 job log for the exact head explicitly reports the Quant Trading regression (`48 topics, five stages, registration and complete resource coverage passed`) and the Supabase cloud-sync contract tests as passed.
- **Exact-head backup:** `backup/quant-trader-career-track-final-20261215` points to `7ee9faa7e630e64b444424e3658cffb8791422bd`. Earlier validated checkpoints remain preserved: `backup/quant-trader-career-track-validated-20261215` (`47800b2`) and `backup/quant-trader-career-track-green-20261215` (`e9f0a90`).
- **Visual acceptance:** not yet performed. The Cloudflare PR preview is deployed at [`https://682190d3-limitless.beyondthelimits.workers.dev/quant-trading/`](https://682190d3-limitless.beyondthelimits.workers.dev/quant-trading/); desktop/mobile and light/dark review of the first-use flow and 48-topic library remains a release blocker.
- **Production:** unchanged. Latest verified production deployment remains Cloudflare [#49489613400](https://github.com/guiltythreee/Limitless/actions/runs/49489613400) on `3fc9efc`. PR #509 is a preview only, not production.
- **Next action:** inspect the preview at desktop and mobile widths in both themes, including the diagnostic, answer review, stage actions, return navigation and library. Merge only after that review, then verify the deployed Cloudflare route.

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

## Content gaps to author before claiming the curriculum is complete

- `statistics-source/`: full Statistics lessons and practice for estimation, inference, multiple testing and regression/time-series foundations. The canonical Statistics route is currently an empty scaffold.
- `quant-trading/`: a substantive Python/Pandas course for market data and reproducible research.
- `quant-trading/`: a Market Microstructure course covering order books, queue position, order flow, fill models, adverse selection and transaction costs.
- `quant-trading/`: a structured interview practice bank for probability, expected value, mental arithmetic and market-making decisions.

Existing topic pages that only have curated links/labs must not be represented as complete native courses. Current substantive course coverage includes the canonical Probability route, partial Calculus and Linear Algebra coverage, and Quant-specific material for Stochastic Processes, Options and Derivatives, Market Making, and Position Sizing / Kelly.

## First-use experience in this change

- The first screen has one recommended target and one next action: a 12-question baseline diagnostic.
- Diagnostic domains: probability, coding, statistics and market mechanics. Results recommend one study focus; they are explicitly not an aptitude score, mastery claim or hiring prediction.
- The six curriculum stages are collapsed by default and expose explicit readiness gates when opened.
- Weekly allocation, role alternatives and content gaps are behind separate disclosures.
- The 48-topic explorer remains available as a reference library but is not the default first-use page.
- Quiz answers and diagnostic results are session-only and are not saved. Separately, the learner may mark a stage ready after meeting its stated gate; this is explicitly self-declared readiness, not automatic mastery or verified completion. That one record is owned by `quant-trading/career-progress.mjs` under `limitless.quant.career-track.v1`, listed in `docs/CLOUD_SYNC_STORAGE_REGISTRY.md`, and included in the existing `supabase/cloud-sync.js` allowlist. The Quant route loads the same Supabase client/cloud-sync/auth scripts as the other account-enabled modules. Malformed/future-version progress is left untouched and its controls are locked.

## Validation and release

- The existing `quant-trading/quant-trading.test.mjs` is extended to validate route IDs, sequencing, stage gates, diagnostic structure, content-gap honesty and focus-first DOM hooks.
- `.github/workflows/test-p6-learning-player-contracts.yml` already runs the Quant Trading test and syntax checks for changes under `quant-trading/**`.
- UI/visual files require manual desktop/mobile and light/dark review. A green CI run is not visual approval.
- Cloudflare is the production target. Do not claim this is live until the source is merged, the existing static-route deployment completes, and the production route is verified.
