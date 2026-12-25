# Content placement policy: Mathematics and Quant Trading

**Updated:** 2026-12-14  
**Main baseline inspected:** `fe7599c72fc4aa90be543c2013544e8254e9e7c1`  
**Audience:** Limitless contributors and coding agents. This is an internal placement rule, not learner-facing copy.

This document adapts the uploaded content-placement proposal to the current Limitless taxonomy and code. It does not move or author course content by itself.

## 1. The rule

Ask:

> Would a learner who never trades still need to understand this concept?

- **Yes:** the general theory belongs in its canonical academic discipline.
- **No:** the material belongs in Quant Trading.
- **Both:** split the teaching boundary. The academic discipline teaches the reusable theory; Quant Trading teaches the financial interpretation, market-specific assumptions, application, implementation and trading exercises.

Quant Trading may contain a concise bridge to a general topic. A bridge explains why the topic matters in quantitative finance, identifies the relevant concepts, and links to the canonical Limitless section. It must not reproduce the general course.

Do not move an entire topic automatically when only part of it is general. For example, general optimisation theory belongs in Mathematics; portfolio construction and trading constraints remain in Quant Trading.

Placement answers where material belongs, not whether it is sufficiently taught. Once the owner is established, apply the [Curriculum Design Standard](CURRICULUM_DESIGN_STANDARD.md) to verify canonical coverage, theory, illustrations, worked examples, practice and the learner's independent core problem path.

## 2. Existing architecture and ownership

Use the architecture already in the repository:

- `shared/studies/academic-taxonomy.json` is the canonical placement and curriculum-readiness map. Mathematics is one academic discipline with **nine branches**. Quant Trading is registered separately under **Interdisciplinary Paths**; it is not a Mathematics branch.
- The taxonomy describes placement and readiness. It does not contain lesson content and must not become a second curriculum registry.
- `shared/studies/registrations.ts` aggregates the discipline registrations. Each subject's existing source project or module registry remains the owner of its content.
- Quant Trading's topic and learning material are owned by `quant-trading/topics.mjs`, `resources.mjs`, `labs.mjs`, `solutions.mjs`, `notes.mjs`, `curriculum.mjs` and their existing tests.
- The current Quant Trading resource registry already links to the Limitless Probability and Game Theory sections. Those links were integrated in PR [#412](https://github.com/guiltythreee/Limitless/pull/412). Extend this pattern through the existing resource/content-discovery architecture; do not create a parallel navigation, registration, progress or cross-link system.

Relevant current Mathematics owners include:

| Subject | Existing owner | Readiness observed |
|---|---|---|
| Probability | `probability-source/` | Published |
| Logical Reasoning | `logical-reasoning-source/` | Published |
| Calculus | `calculus/` | Partial; 13 lessons are published |
| Linear Algebra | `linear-algebra-source/` | Partial; six lessons are published |
| Statistics | `statistics-source/` | Partial; the route has existing content, while the registered Mean module remains empty |
| Game Theory | `game-theory/` | Games & Strategy learning domain; partial, with two stages and five authored topics with lessons/checkpoints |

The Mathematics taxonomy also contains planned subjects, including Real Analysis, Number Theory, Stochastic Processes, Combinatorics, Optimization and Numerical Analysis. A planned taxonomy entry is not a usable course or route. Do not point learners to an empty or planned destination as a replacement for substantive Quant material.

See `docs/ACADEMIC_TAXONOMY_HANDOFF.md` and `docs/MATHEMATICS_CURRICULUM_GAP_AUDIT_2026-12-14.md` for the current taxonomy and readiness evidence. Revalidate those snapshots before changing content.

## 3. Placement map for the current Quant Trading topics

The **Home** column identifies the intended canonical owner. Where that destination is planned or empty, keep the existing Quant material available until the destination contains equivalent, reviewed learning content. The **Keep in Quant Trading** column identifies the finance-specific boundary.

### Mathematical and statistical foundations

| Quant topic ID | Canonical home | Keep in Quant Trading |
|---|---|---|
| `calculus` | Mathematics → Analysis → Calculus (existing, partial) | Financial sensitivity, derivatives as risk measures, pricing applications and trading examples. The current Quant curriculum is a duplicate candidate; compare lesson-by-lesson before retiring it. |
| `linear-algebra` | Mathematics → Algebra → Linear Algebra (existing, partial) | Covariance, factor and portfolio applications. The Quant full course is a duplicate candidate; preserve it until the Mathematics course covers the same material. |
| `real-analysis` | Mathematics → Analysis → Real Analysis (planned) | Finance-specific uses of convergence and approximation. Keep the existing Quant course until a real Mathematics destination is published. |
| `probability` | Mathematics → Probability and Stochastic Mathematics → Probability (published) | Trading-style probability problems, interview practice and market applications. Reuse the existing local-section link in `resources.mjs`. |
| `combinatorics` | Mathematics → Discrete Mathematics → Combinatorics (planned) | Trading/interview puzzles and finance-specific counting applications. Probability already teaches substantial combinatorial probability; link to that coverage rather than duplicating it. |
| `game-theory` | Games & Strategy → Game Theory (partial route with five authored topics) | General strategic-game foundations link to the published Game Theory course. Quant retains auctions, market-specific adverse selection, quoting against informed traders and trading-game applications; do not imply the partial course covers all market-design material. |
| `statistics` | Mathematics → Statistics → Statistics (partial route; Mean module remains empty) | Financial data examples and trading-specific diagnostics. Keep existing Quant material until Statistics has substantive lessons. |
| `mathematical-statistics` | Mathematics → Statistics → Mathematical Statistics (planned) | Finance-specific estimation examples. Check for overlap with the existing Probability course before transferring anything. |
| `statistical-inference` | Mathematics → Statistics → Statistical Inference (planned), with existing Probability coverage reused | Financial validation and decision examples. Probability already covers likelihood/estimation, confidence intervals and hypothesis testing; do not teach those foundations twice. |
| `multivariate-statistics` | Mathematics → Statistics (no separate taxonomy leaf yet) | Financial covariance, factor and portfolio applications. Wait for the Statistics owner to provide substantive coverage. |
| `multivariable-calculus` | Mathematics → Analysis → Calculus | Financial optimisation and model-specific derivations. Use the existing Calculus source and published lessons as the destination. |
| `differential-equations` | Mathematics → Analysis → Calculus | Finance-specific differential-equation models, including the Black–Scholes PDE, remain in the relevant Quant application course. Differential equations are already represented in the published Calculus curriculum. |
| `number-theory` | Mathematics → Number Theory (planned; elementary and analytic subjects are listed in the taxonomy) | Any genuinely trading-specific application. Do not create a second Number Theory curriculum inside Quant Trading. |
| `optimization` | Mathematics → Applied Mathematics → Optimization (planned) | Portfolio and strategy optimisation, market constraints, objectives and finance-specific solvers. |
| `mathematical-modelling` | Mathematics → Applied Mathematics → Mathematical Modelling (planned) | Financial model formulation, calibration and market assumptions. |
| `regression` | Mathematics → Statistics | Financial factor regressions, diagnostics and market-data pitfalls. |
| `hypothesis-testing` | Mathematics → Statistics, while reusing the existing Probability inference coverage | Multiple testing, p-hacking and backtest-selection problems remain in Backtesting. |
| `time-series` | Mathematics → Statistics | Financial volatility, cointegration and trading applications remain in the relevant Quant research courses. |
| `bayesian-statistics` | Mathematics → Probability for existing Bayesian updating/posterior coverage; Statistics for genuine gaps | Bayesian strategy and financial-model applications. The Probability coverage ledger already includes Bayesian updating and computation. |
| `statistical-learning` | Mathematics → Statistics for general statistical-learning theory; revisit if a separate Machine Learning discipline is introduced | Financial Machine Learning and its market-specific applications remain in Quant Trading. |
| `stochastic-processes` | Mathematics → Probability and Stochastic Mathematics → Stochastic Processes (planned) | Finance-specific process models and trading interpretation. A complete six-lesson Quant course already exists; compare against Probability's published coverage before splitting it. |
| `stochastic-modelling` | Mathematics → Probability and Stochastic Mathematics → Stochastic Processes (planned) | Financial stochastic models, calibration and use in pricing/risk. |
| `monte-carlo-methods` | Mathematics → Probability for general Monte Carlo/MCMC theory | Pricing, risk and portfolio simulation applications remain in Quant Trading. |
| `stochastic-calculus` | Mathematics → Probability and Stochastic Mathematics, under a properly scoped Stochastic Processes subject when available | Risk-neutral pricing, financial derivations and Black–Scholes applications remain in Quant Trading. Do not create a new Mathematics leaf without updating the canonical taxonomy. |

**Overlap warning:** Probability already has expanded coverage in counting, distributions, estimation, confidence intervals, hypothesis testing, Bayesian updating, random walks, Markov chains, Poisson processes, martingales, Monte Carlo/MCMC and related areas. Read `probability-source/app/content/coverage.ts` and inspect the actual lessons before moving or rewriting any of those topics.

### Computational foundations

These topics are not Mathematics subjects merely because Quant Trading uses them.

| Quant topic ID | Placement | Boundary |
|---|---|---|
| `python` | Computing ownership is not yet decided | Keep quant-oriented Python instruction in Quant Trading for now; do not move it into Mathematics. |
| `scientific-python` | Computing ownership is not yet decided | Keep quant-specific NumPy/Pandas/SciPy workflows here until a canonical Computing destination is established. |
| `cpp` | Computing ownership is not yet decided | Quant-specific performance, latency, memory layout and implementation remain here. |
| `data-structures-algorithms` | Computing ownership is not yet decided | Retain quant/interview-focused material here; generic computer-science foundations need a separate placement decision. |
| `competitive-programming` | Link to the existing Competitive Programming tools in `competition/` and `codeforces-red/` | Do not create another problem tracker or CP course inside Quant Trading. |
| `trading-systems-engineering` | Quant Trading | Trading-specific systems, execution pipelines and operational engineering. |
| `numerical-methods` | Mathematics → Applied Mathematics → Numerical Analysis (planned) | Keep finance-specific pricing and simulation applications in Quant Trading. |

### Quantitative research and financial applications

| Quant topic ID | Placement | Boundary |
|---|---|---|
| `econometrics` | Quant Trading when the course is financial econometrics | General statistical foundations belong to Statistics; financial-market models and interpretation stay here. |
| `volatility-modelling` | Quant Trading | Financial volatility models and calibration. |
| `factor-models-alpha` | Quant Trading | Alpha research, factor construction and finance-specific validation. |
| `financial-machine-learning` | Quant Trading | Financial labels, leakage, purging, portfolio use and market-specific model validation. |
| `financial-markets` | Quant Trading | Market structure and instruments. |
| `indian-markets-regulation` | Quant Trading | Current Indian market rules and regulations; verify against current official sources when content is written or reviewed. |
| `market-microstructure` | Quant Trading | Order books, liquidity and price formation. |
| `options-derivatives` | Quant Trading | Derivative contracts, valuation and financial applications. |
| `fixed-income` | Quant Trading | Bonds, yields, duration and interest-rate products. |
| `market-making` | Quant Trading | Quoting, inventory and adverse-selection applications. |
| `execution-transaction-costs` | Quant Trading | Execution, market impact and transaction costs. |
| `portfolio-optimization` | Quant Trading | Financial portfolio objectives and constraints; the general optimization theory is linked from Mathematics. |
| `position-sizing-kelly` | Quant Trading | Kelly sizing and risk allocation as trading decisions; link to general probability/optimization prerequisites. |
| `backtesting` | Quant Trading | Backtest design, leakage, survivorship, costs and out-of-sample financial validation. |
| `risk-management` | Quant Trading | Portfolio, market, liquidity, operational and model risk. |
| `quant-interview-prep` | Quant Trading | Keep the quant interview pathway; link generic logic, puzzles and Fermi estimation to Logical Reasoning. |
| `quant-careers-applications` | Quant Trading | Quant career paths, applications and preparation. |

## 4. Migration rules

1. **Map before moving.** For each proposed move, map every existing lesson, example, exercise, solution and resource to its intended destination. Mark it as duplicate, reusable, finance-specific or genuinely missing.
2. **Use the real destination owner.** Add content only through the subject's existing source project and registry. For a planned subject, establish its route and registration through the canonical Studies architecture before treating it as a destination. Do not create a parallel folder, registry or course engine.
3. **Respect readiness when linking.** Statistics has a partial route-backed curriculum; distinguish published lessons from the still-empty Mean module. Game Theory is a partial Games & Strategy learning domain: link its published strategic-game foundations, but keep all market-specific examples and Quant material until coverage is verified.
4. **Preserve the learning experience.** The Mathematics destination must contain the actual theory, worked examples and practice being moved. A title, outline, resource list or bridge note is not an equivalent replacement.
5. **Keep the application in Quant Trading.** After the academic course is usable, replace only the duplicated general teaching with a contextual bridge and retain the finance-specific examples, derivations, projects and exercises.
6. **Keep stable identity.** Do not casually delete Quant topic IDs, registration IDs, routes, resource IDs, lesson IDs or course keys. Audit navigation, content discovery, tests and any progress/storage consumers before changing them. Preserve learner progress and all existing user data.
7. **Update the existing tests.** `quant-trading/quant-trading.test.mjs` currently enforces 48 stable topics, resource entries for every topic, lab coverage for resource gaps, and at least six lessons for each full curriculum module. It also validates the existing notes structure. A short bridge is not a valid six-lesson course and must not be disguised as one; use the existing resource/link surface or change its contract and tests deliberately before implementing a new bridge shape.
8. **Retire only after verification.** Remove duplicated Quant teaching only after the Mathematics destination is published, its learner path works, the links work from Quant Trading, and the owning regression tests pass.

## 5. Required transfer record

Before moving or retiring any substantial Quant lesson, add a topic-level transfer record to the implementation PR. It must identify:

- the current Quant source files, topic ID, lesson IDs, worked examples, exercises, solutions, labs, notes and resource links being considered;
- the destination discipline, canonical subject/registration owner, route, readiness state and destination lesson IDs;
- a lesson-by-lesson mapping showing what already exists at the destination, what is genuinely new, what is a duplicate, and what must remain as a finance-specific application;
- how learners reach the destination from both Mathematics and Quant Trading, including working links and usable fallbacks;
- the exact tests/build/export checks for both owning systems, including checks for preserved topic IDs, progress keys and stored learner data.

A transfer PR should include a compact record like this for each moved topic:

| Topic ID | Quant source lesson(s) | Mathematics destination lesson(s) | Reuse/duplicate/application decision | Destination readiness | Validation |
|---|---|---|---|---|---|
| `<topic-id>` | `<file + stable lesson IDs>` | `<owner + route + lesson IDs>` | `<map each unit>` | `<published / partial / empty / planned>` | `<exact tests and user-path checks>` |

Do not remove or hide the Quant version until the destination's mapped lessons are published, the reverse and forward entry paths work, the required checks pass, and any migration of identifiers or progress has an explicit compatibility plan. When the target destination is empty or planned, record the transfer as blocked and leave the existing Quant learning material available.

## 6. Recommended migration order

1. **Reuse the existing links first.** Probability and Game Theory already point to their Limitless sections after PR #412. Preserve and verify these links.
2. **Audit the three general full-course duplicates.** Compare Quant's existing Calculus, Linear Algebra and Real Analysis course records against the actual Mathematics lessons. Calculus and Linear Algebra already have partial published destinations; Real Analysis is planned. Do not delete a Quant course until its equivalent Mathematics coverage is real.
3. **Split Stochastic Processes carefully.** The existing Quant course mixes general process theory with financial interpretation. Probability already teaches several of the same areas. Map the six lessons against the Probability coverage ledger, then decide which general gaps belong in the planned Mathematics Stochastic Processes subject and which applications remain in Quant Trading.
4. **Treat Statistics as a partial destination, not an empty route.** Its Mean module has an empty lesson array, but the Statistics route has other existing content. Keep existing useful Quant statistics material until Statistics has a substantive, reviewed curriculum.
5. **Defer planned Mathematics subjects.** Real Analysis, Number Theory, Combinatorics, Optimization, Stochastic Processes and Numerical Analysis already have planned positions in the taxonomy, but their learner-facing destinations are not yet ready. Do not build competing Quant courses or point users at empty shells as a shortcut.
6. **Keep computational ownership open.** Python, scientific Python, C++ and general algorithms are not Mathematics. Decide whether they need a future Computing discipline separately; keep the Quant-specific learning path usable in the meantime.

## 7. Scope and completion criteria

This policy does not itself transfer or author lessons. A migration is complete only when:

- the general material has one canonical academic home;
- Quant Trading links to that home and teaches only the financial context/application;
- no learner is sent from usable content to an empty or planned destination;
- stable IDs, progress, resources and existing course behavior are preserved;
- the relevant subject and Quant Trading tests pass; and
- the resulting user journey is checked from both entry points.

Update the placement table whenever a topic's owner or readiness changes. Keep this document internal; do not surface the policy or migration matrix as learner-facing content.

## Implementation progress — 2026-12-15

Draft [PR #422](https://github.com/guiltythreee/Limitless/pull/422) introduces stable content references from Quant Trading to existing academic owners. The 48-topic source inventory and current asset counts are recorded in [the Quant–Mathematics migration matrix](QUANT_MATHEMATICS_MIGRATION_MATRIX_2026-12-15.md).

The current tranche does not retire or delete Quant teaching. It preserves seven Quant curriculum modules, 9 notes, 48 resource entries, 29 labs and 13 solutions. Published academic lessons may be linked directly; partial destinations expose only real published lessons; empty/planned destinations have no learner-facing route. Full content transfer remains blocked on substantive destination coverage and lesson-by-lesson equivalence review.

This policy remains internal architecture guidance. Do not surface the migration matrix as learner-facing curriculum.


## Games & Strategy placement — 23 December 2026

| Learning domain | Canonical placement | Readiness boundary |
|---|---|---|
| Game Theory | Games & Strategy → `game-theory/` | Partial; existing five authored topics and stable progress identity are preserved. |
| Chess | Games & Strategy → planned `chess/` | Three verified mate-in-one exercises exist in `chess-source/app`; adaptive curriculum, saved progress, game import and engine analysis are not yet available. No public route is published. |

The directory is separate from the Mathematics discipline and from the Interdisciplinary Paths directory. General probability, statistics, linear algebra, calculus and numerical methods remain canonical Mathematics content; Quant Trading continues to consume those foundations without owning them.
