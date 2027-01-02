# Proposed Mathematics subject: Stochastic Processes and Stochastic Calculus

**Status:** Draft proposal only — not registered or published.  
**Taxonomy owner:** Mathematics → Probability and Stochastic Mathematics → Stochastic Processes (existing planned taxonomy node).  
**Current baseline:** Limitless main at ce590c1472c5295515717d8d9c1e2593bba42d70.  
**Purpose:** Define the missing rigorous continuous-time mathematical layer without duplicating Probability or moving finance-specific material out of Quant Trading.

## 1. Decision and scope

Create the future Stochastic Processes subject under the existing planned taxonomy node. Do not create a new Mathematics leaf or a parallel Probability pathway.

The subject should extend the current Probability foundations into continuous-time process theory and stochastic calculus. It should teach general mathematics: filtrations, predictable processes, stochastic integration, Itô's formula, SDEs, continuous-time martingales and measure changes. Quant Trading should continue to own the financial interpretation and instrument-specific use: option pricing, hedging, volatility surfaces, calibration, model risk and trading applications.

This is not a proposal to rewrite the existing six-lesson Quant Trading Stochastic Processes course. That course remains available as an applied route. The academic subject should own the general theory and link back to the existing Probability and Quant Trading materials.

## 2. Prerequisites and bridges

### Required existing Limitless material

**Probability**
- expectation and conditional expectation: expectation-variance, conditional-expectation;
- joint distributions and normal distributions: joint-distributions, multivariate-normal;
- limit and convergence tools: limit-theorems, limit-theorems-deep;
- measure foundations: measure-theoretic-foundations;
- discrete-time martingales and stopping: martingales;
- Brownian motion and geometric Brownian motion: brownian-motion;
- first change-of-measure examples: change-of-measure.

**Calculus**
- derivatives and Taylor expansions: derivatives, taylor;
- integration: integrals;
- partial derivatives: partials;
- ordinary differential equations: odes.

**Linear Algebra (recommended for multidimensional models)**
- covariance matrices and Cholesky: covariance-cholesky;
- spectral theorem and positive definiteness: spectral-theorem, quadratic-forms-definiteness.

These IDs should be linked as prerequisites or revision material, not copied into the new subject. The Probability coverage ledger marks several relevant areas expanded, but explicitly does not claim that the reference textbooks have been exhausted. The new subject must verify the learner's actual prerequisite knowledge rather than assume that a status label proves mastery.

## 3. Proposed learning outcomes

By the end of the core sequence, a learner should be able to:

1. Define a filtered probability space and distinguish adapted, predictable and progressively measurable processes.
2. Construct the Itô integral for elementary predictable processes and explain its extension in L².
3. Prove and apply the Itô isometry; identify when an Itô integral is a true square-integrable martingale versus only a local martingale.
4. Derive and apply one- and multidimensional Itô formulae, including quadratic covariation terms.
5. Formulate an SDE as an integral equation and state sufficient conditions for existence and pathwise uniqueness of strong solutions.
6. Solve standard linear examples such as GBM and OU, and analyse boundary/regularity conditions in examples such as CIR.
7. Use continuous-time martingale and stopping-time results without dropping their integrability or uniform-integrability hypotheses.
8. State Girsanov's theorem with its density process, admissible integrand class and a sufficient true-martingale condition such as Novikov's.
9. Explain the mathematical content of equivalent martingale measures, completeness and the Feynman–Kac connection without confusing a pricing measure with a forecast.
10. Interpret strong/weak numerical convergence and quantify discretisation and Monte Carlo error.

## 4. Proposed core sequence

| Unit | Proposed lesson | Main mathematical content | Acceptance evidence |
|---|---|---|---|
| 1 | Filtered spaces and continuous-time processes | Filtrations, adapted/predictable processes, Brownian motion, quadratic variation and covariation | Correctly classify processes; derive Brownian covariance and quadratic variation facts |
| 2 | Construction of the Itô integral | Elementary predictable processes, conditional-mean argument, Itô isometry, L² completion | Prove the isometry for simple processes; identify exact admissibility and integrability assumptions |
| 3 | Itô formula and stochastic calculus rules | Taylor-sum derivation, one-variable formula, product rule, multidimensional covariance terms | Derive ∫W dW and E[W⁴]; solve unfamiliar transformations with stated regularity |
| 4 | Stochastic differential equations | Integral formulation, strong/weak solutions, sufficient existence/uniqueness conditions, GBM and OU | Solve standard SDEs and explain why a theorem applies or does not apply |
| 5 | Nonlinear diffusions and boundary behaviour | CIR, positivity, Feller condition, stationary distributions and model limitations | Analyse parameter regimes and boundary cases; distinguish non-negativity from strict positivity |
| 6 | Continuous-time martingales and stopping | Local martingales, quadratic variation, optional sampling, uniform integrability and localization | Construct counterexamples to invalid optional-stopping arguments |
| 7 | Change of measure and Girsanov | Radon–Nikodym density process, stochastic exponential, Novikov condition, drift transformation | Derive the sign of the drift shift and verify the true-martingale condition in examples |
| 8 | Martingale pricing foundations | Equivalent martingale measures, finite-state no-arbitrage, completeness, semimartingale FTAP scope, and local- versus true-martingale pricing | State the finite-state criterion and continuous-time theorem hypotheses; distinguish existence, uniqueness and replication |
| 9 | Numerical SDE and PDE methods | Euler–Maruyama, Milstein, strong/weak order, Monte Carlo error, Feynman–Kac/backward Kolmogorov connection, finite differences and stability | Compare convergence numerically, derive the PDE link under stated regularity, and explain what experiments do not prove |

### Prerequisite flow between the nine drafts

The sequence is cumulative, but the lesson files must make their local entry requirements explicit rather than relying only on the subject-level prerequisite list:

| Lesson | Required immediately beforehand | Additional existing knowledge to link |
|---|---|---|
| 1 | None within this subject | Measure-theoretic probability, conditional expectation, Brownian motion, Taylor expansion and integration |
| 2 | Lesson 1 | Conditional expectation, discrete-time martingales, and convergence in (L²) |
| 3 | Lessons 1–2 | One- and multivariable Taylor calculus; conditional expectation and Itô-integral isometry |
| 4 | Lessons 1–3 | ODE integrating factors, conditional expectation, Itô formula and stochastic-integral admissibility |
| 5 | Lessons 1–4 | Generator and forward-equation bridge is introduced in Lesson 5; scale/speed boundary classification is derived there and cross-checked against a specialist diffusion reference |
| 6 | Lessons 1–3 (Lesson 4 is useful, not logically essential) | Discrete-time martingales, stopping times, conditional expectation and uniform integrability |
| 7 | Lessons 2–3 and 6 | Radon–Nikodym theorem, conditional-expectation density process, continuous local martingales and stochastic exponentials |
| 8 | Lessons 6–7 | Finite-dimensional linear algebra/separation; semimartingale and admissible-strategy vocabulary for the stated FTAP theorem |
| 9 | Lessons 2–4; Lesson 6 for martingale/PDE expectations | Numerical analysis, Taylor expansion, Gaussian increments, PDE derivatives and boundary/terminal conditions |

Lesson 8 no longer owns the Feynman–Kac/PDE teaching bridge: that material is assigned to Lesson 9, where it naturally connects diffusion expectations to backward equations and numerical PDE methods. Keep the two lessons linked, but do not teach the same derivation twice.

### Elective extensions after the core

- jump processes and Lévy models;
- stochastic volatility and correlated multi-factor diffusions;
- change of numeraire and forward measures;
- advanced PDE/transform methods and model calibration.

These are enrichment, not hidden prerequisites for completing the core sequence.

## 5. Explicit boundaries with existing courses

| Existing owner | Keep there | New subject should do |
|---|---|---|
| Probability | General random variables, distributions, conditional expectation, measure foundations, Brownian introduction, discrete martingales, first change-of-measure examples | Link to these; deepen continuous-time theory without duplicating introductory material |
| Quant Trading — Stochastic Processes | Applied process models, order-arrival and regime examples, financial interpretation and simulation project | Supply the general theory behind the models and link to the applied lessons |
| Quant Trading — Options & Derivatives | Payoffs, no-arbitrage instrument arguments, binomial replication, Black–Scholes use, Greeks, hedging and implied volatility | Teach general Itô/measure/PDE mathematics; do not replace the applied options course |
| Statistics | Sampling distributions, estimation, MLE and inference | No stochastic-calculus duplication |
| Linear Algebra | Matrix and covariance foundations | Link to multivariate covariance and factorisation prerequisites |

## 6. Problem-bank design

The core bank should follow the existing Limitless reasoning standard. Target cognitive-demand distribution:

- 10% conceptual understanding;
- 10% routine foundations;
- 25% multi-step reasoning;
- 25% unfamiliar applications;
- 15% proofs and counterexamples;
- 15% mixed advanced problems.

These are targets, not quotas. Do not retain a weak question to fill a category. Problems should include proof of the Itô isometry, counterexamples to over-broad martingale claims, SDE transformations, boundary-condition analysis, Girsanov density checks, and mixed stochastic-calculus applications. Financial contexts may be used as applications, but the mathematical question must be fully specified and independently solvable.

Each worked solution must state the filtration, measurability, integrability, regularity and boundary assumptions that are material to the result. Numerical simulations can check calculations and illustrate convergence; they cannot replace proofs.

## 7. Reference strategy

Use the seven-repository audit as a discovery map, not as a content-import plan.

**Primary external comparison**
- zcoderz: chapters 3–16 for foundations, stochastic integration, Itô formula, SDEs, Girsanov, pricing and Feynman–Kac; chapters 17–23 for numerical and advanced models.
- The Quant Prep: the nine-topic stochastic-calculus sequence, especially the Itô integral, SDE and Girsanov notes. Its verification guide distinguishes machine-checked “solid” notes from human-expert “canonical” notes.
- Patrick and Carlos-CaMa: numerical demonstrations only, with licence-aware handling.

**Independent mathematical references**
- Shreve, Stochastic Calculus for Finance II.
- Karatzas and Shreve, Brownian Motion and Stochastic Calculus.
- Øksendal, Stochastic Differential Equations.
- Protter, Stochastic Integration and Differential Equations.
- Glasserman, Monte Carlo Methods in Financial Engineering.
- A suitable measure-theoretic probability text for Radon–Nikodym, conditional expectation and convergence foundations.

Every theorem and problem must be independently derived. Do not copy external explanations, exercise statements, solution steps, notebook code or diagrams. Check the licences before any future code reuse; several audited repositories have no licence file or use AGPL.

## 8. Non-negotiable technical safeguards

- Do not state that adaptedness alone makes an arbitrary process Itô-integrable. Use the correct predictable/progressive process class.
- Distinguish expected square-integrability from pathwise finite energy.
- Distinguish true martingales from local martingales.
- State sufficient conditions for SDE existence/uniqueness and for stochastic exponentials to be true martingales.
- State regularity conditions for Itô's formula and convergence orders for numerical schemes.
- Include covariation terms in multidimensional formulae.
- Distinguish a risk-neutral pricing measure from a real-world probability forecast.
- Preserve existing IDs and registrations; do not create taxonomy or route changes as part of content drafting.

## 9. Definition of ready for learner-facing registration

Before any draft is converted into learner-facing lessons:

1. Confirm the planned Stochastic Processes taxonomy node is the approved academic owner.
2. Map every proposed lesson to current prerequisite IDs and verify there is no duplicated Probability content.
3. Approve the nine-lesson sequence and decide which numerical methods belong in the core versus elective layer.
4. Create a source-by-source theorem checklist with primary references and exact sections.
5. Define representative proof, counterexample, multi-step and unfamiliar-application problems for each lesson.
6. Independently verify every theorem statement, worked solution and numerical example.
7. Only then create learner-facing lessons and assessments in the existing course architecture.

**Whole-course review checkpoint (2026-12-26):** the nine drafts form a coherent dependency spine from filtered Brownian probability through integration, Itô calculus, SDEs, boundary behaviour, martingale theory, Girsanov, pricing foundations and numerical methods. The review found and corrected a scope inconsistency: the unit table had assigned Feynman–Kac to Lesson 8 even though the actual Lesson 8 draft had been narrowed to FTAP/EMM/completeness and Lesson 9 contains the PDE bridge. The unit table now assigns Feynman–Kac to Lesson 9. The review also makes explicit the missing prerequisite bridge for CIR boundary classification (scale/speed or equivalent Feller-boundary theory), and records lesson-by-lesson prerequisite dependencies. Remaining publication blockers are not checkpoint arithmetic: they are primary-source theorem verification, a fully explicit scale-and-speed boundary-classification justification for CIR (the current lesson derives the scale density but correctly warns that this alone is not the full test), and a final problem-bank cognitive-demand/duplication audit. Explicit local prerequisite sections have now been added to Lessons 3–6 and 9; Lessons 1–2 and 7–8 already state their prerequisite links. No learner-facing integration is implied.

**Current status (2026-12-26):** all nine internal lesson drafts now exist. Independent checkpoint-solution audits cover Lessons 1–9: Lessons 1, 2 and 5–7 are in `STOCHASTIC_PROCESSES_CHECKPOINT_SOLUTIONS_AUDIT_2026-12-26.md`; Lesson 3, Lesson 4, Lesson 8 and Lesson 9 have separate audit files. The Lesson 4 sublinear-diffusion checkpoint deliberately verifies only what the Yamada–Watanabe sufficient criterion proves; it does not claim that criterion settles the exact uniqueness question. The Lesson 8 audit states the continuous-time FTAP with its standard semimartingale qualifications but does not attempt a full proof of that theorem. Lesson 8 has been narrowed to general EMM/completeness/FTAP theory and its binomial replication example was removed to avoid duplicating the Quant Trading Options & Derivatives course; Lesson 9 owns the Feynman–Kac/PDE bridge and numerical methods. Full source-by-source expert theorem review and the original readiness gate remain outstanding. These drafts are not registered, routed, published or counted as learner-facing readiness. The planned taxonomy node remains unchanged, and no learner-facing course route, question-bank registration, progress record or production deployment has changed. Do not treat draft existence or checkpoint solutions as approval to register or publish.

## 10. Confirmed integration destination and repository contract

The destination has now been checked against the current-main taxonomy, Studies registration architecture, content-placement policy and existing Quant source.

### Canonical owner

- **Academic subject ID:** `stochastic-processes`.
- **Taxonomy location:** Mathematics → Probability and Stochastic Mathematics → Stochastic Processes. This is an existing planned subject node in `shared/studies/academic-taxonomy.json`; it is not a new Mathematics leaf.
- **Current state:** planned, with no route or registration ID and no discipline-owned lesson source.
- **Proposed source owner:** a new root-level `stochastic-processes/` subject project, following the existing small Mathematics subject pattern used by `combinatorics/` and `game-theory/`. The proposed learner route is `/stochastic-processes/`.
- **Not the destination:** `probability-source/` remains the owner of Probability and its existing discrete-time/process coverage; `quant-trading/` remains the owner of the applied Quant Trading course.

This distinction matters: the existing Quant Trading source `quant-trading/curriculum-stochastic-processes.mjs` already contains a six-lesson applied course (random walks/gambler's ruin, Markov chains, martingales/stopping, Poisson arrivals, Brownian/GBM, and stationarity). The nine new drafts are a separate general-theory course, not a replacement for that applied course.

### Source-project shape

When the academic content passes its review gates, implement it through the repository's existing discipline contracts rather than a new course engine:

| New owner file / integration point | Responsibility |
|---|---|
| `stochastic-processes/index.html` | Learner-facing subject page and lesson navigation, using the established Mathematics subject page conventions |
| `stochastic-processes/lessons.mjs` | Actual published lesson bodies and their supported teaching/practice structures; only reviewed lessons are exposed |
| `stochastic-processes/published-topics.mjs` | Explicit allow-list of topics whose lesson content exists and is approved for exposure |
| `stochastic-processes/curriculum-data.mjs` | Internal stage/topic outline only; never counted as published teaching |
| `stochastic-processes/registration.ts` | Discipline registration and stable course/topic/lesson references |
| `shared/studies/registrations.ts` | Import and aggregate the new registration, as it does for other root-level Mathematics owners |
| `shared/studies/academic-taxonomy.json` | Promote the existing planned node only when the route and registration are real; set its route/registration ID and readiness to the level actually delivered |
| Existing validation and navigation workflows | Add focused source/registration/boundary assertions and the new route to existing generated navigation/site-nav inputs where required; do not add a parallel workflow |

The proposed registration ID is `stochastic-processes`; the proposed course root ID is `stochastic-processes-course`. Lesson and topic IDs must be finalised from the published-topic ledger before registration, and then treated as stable. Do not create progress or question-bank records in this drafting phase.

### Nine-draft to subject map

The existing nine-unit order is retained. Each draft becomes one authored unit in the new owner, subject to the same publication gate:

| New subject unit | Draft source | Boundary |
|---|---|---|
| 1. Filtered spaces and continuous-time processes | `STOCHASTIC_PROCESSES_LESSON_01_DRAFT_2026-12-26.md` | General filtered-space, Brownian and quadratic-variation foundations |
| 2. Construction of the Itô integral | `STOCHASTIC_PROCESSES_LESSON_02_DRAFT_2026-12-26.md` | General construction and isometry |
| 3. Itô formula and stochastic calculus rules | `STOCHASTIC_PROCESSES_LESSON_03_DRAFT_2026-12-26.md` | General one-/multi-dimensional calculus |
| 4. Stochastic differential equations | `STOCHASTIC_PROCESSES_LESSON_04_DRAFT_2026-12-26.md` | General solution concepts and theorem hypotheses |
| 5. Nonlinear diffusions and boundary behaviour | `STOCHASTIC_PROCESSES_LESSON_05_DRAFT_2026-12-26.md` | General diffusion/generator/boundary theory |
| 6. Continuous-time martingales and stopping | `STOCHASTIC_PROCESSES_LESSON_06_DRAFT_2026-12-26.md` | General continuous-time martingale theory |
| 7. Change of measure and Girsanov | `STOCHASTIC_PROCESSES_LESSON_07_DRAFT_2026-12-26.md` | General measure-change theorem and admissibility |
| 8. Martingale pricing foundations | `STOCHASTIC_PROCESSES_LESSON_08_DRAFT_2026-12-26.md` | General EMM/completeness/FTAP mathematics; no duplicate options course |
| 9. Numerical SDE and PDE methods | `STOCHASTIC_PROCESSES_LESSON_09_DRAFT_2026-12-26.md` | General numerical SDE/PDE analysis and Feynman–Kac bridge |

The corresponding checkpoint audits and theorem/source crosswalk remain internal verification artefacts. They inform the authored lessons and tests; they are not learner-facing lesson modules.

### Cross-course link and retirement rule

- Link Probability prerequisites by their existing stable lesson IDs; do not copy or rename Probability lessons.
- Keep the existing Quant Trading six-lesson course, its project, labs, solutions, topic ID and progress contracts intact during this integration.
- Once the Mathematics subject has real published lessons, add/verify the academic reference from Quant Trading through the existing `quant-trading/math-links.mjs` and generated reference projection.
- Only after a lesson-by-lesson comparison proves equivalence may duplicated general teaching be retired from Quant Trading. Preserve market-arrival, regime, trading interpretation, calibration, pricing, hedging, project and implementation applications there.
- Do not expose the planned route as a replacement before it contains substantive lessons. A taxonomy label or registration shell is not evidence of readiness.

### Validation contract

The implementation PR must extend, not replace, the existing checks:

1. Source-level tests verify that every published topic has a real lesson and that internal outline topics are not accidentally exposed.
2. Registration tests verify one stable owner for each topic/lesson and correct parent links.
3. Learner-facing curriculum-boundary tests verify that draft/outline/checkpoint-audit files are not imported into the public page.
4. Shared Studies, route, site-navigation, search/content-engine and static-export checks cover the new subject.
5. Quant Trading regression tests verify that all existing topic IDs, six applied lessons, labs, solutions, resource entries and progress contracts remain intact.
6. Direct route/lesson entry and responsive/keyboard acceptance are recorded separately from structural CI.

No source owner, route, taxonomy status, registration, assessment bank, learner progress or production deployment is changed by this proposal update. The course remains planned and unpublished until the implementation and academic acceptance gates are met.

## 11. Verified overlap map: Probability and Quant Trading

This map was checked against the current Probability coverage ledger and the actual six-lesson Quant Trading source `quant-trading/curriculum-stochastic-processes.mjs`. It prevents the new subject from becoming a re-authored copy of material that already exists.

### Existing Probability coverage reused as prerequisites

| Existing Probability coverage | Stable lesson IDs | Treatment in the new subject |
|---|---|---|
| Markov chains and random walks | `markov`, `markov-chain-analysis`, `random-walks` | Prerequisite/revision links. Do not reteach discrete chains or gambler's ruin as core Stochastic Processes lessons. |
| Poisson processes and waiting times | `poisson-processes` | Prerequisite/revision link. The new core does not repeat elementary Poisson arrivals, thinning or superposition. |
| Martingales and stopping times | `martingales` | Prerequisite. New Lesson 6 develops the continuous-time/local-martingale, localization, UI and optional-sampling theory that is not supplied by the introductory discrete lesson. |
| Brownian motion and geometric Brownian motion | `brownian-motion` | Prerequisite/revision. New Lesson 1 supplies the rigorous filtered-space, measurability and quadratic-variation framework; Lessons 2–5 develop the Itô/SDE theory rather than repeating the Brownian introduction. |
| Advanced measure-theoretic probability | `measure-theoretic-foundations` | Required prerequisite link. Do not duplicate the general measure foundations. |
| Change of measure and importance sampling | `change-of-measure` | Prerequisite/bridge. New Lesson 7 treats the continuous-time density process and Girsanov theorem with its hypotheses; it must not repeat the one-period likelihood-ratio introduction. |
| Joint laws, covariance and conditional expectation; limit theorems | `joint-distributions`, `conditional-expectation`, `multivariate-normal`, `limit-theorems`, `limit-theorems-deep` | Prerequisites for Gaussian drivers, conditional arguments and convergence. Reuse the stable IDs. |

### Existing Quant Trading six-lesson course

| Existing Quant lesson | Existing canonical overlap | What stays in Quant Trading | New Mathematics contribution |
|---|---|---|---|
| 1. Random walks and gambler's ruin | Probability `random-walks`; Markov prerequisites | Trader-capital framing and the existing applied exercises/project | No duplicate core lesson; link to Probability |
| 2. Markov chains | Probability `markov`, `markov-chain-analysis` | Regime and credit-state examples, financial interpretation and project tasks | No duplicate discrete-chain course |
| 3. Martingales and stopping times | Probability `martingales` | Fair-game interpretation and applied hitting-time examples | Lesson 6 adds continuous-time martingale/local-martingale theory and rigorous stopping hypotheses |
| 4. Poisson processes and arrivals | Probability `poisson-processes` | Order-arrival, thinning, compound-size and market microstructure examples | No duplicate elementary Poisson course |
| 5. Brownian motion and diffusion | Probability `brownian-motion` | Volatility scaling, GBM interpretation and trading examples | Lessons 1–5 add the rigorous filtered-space, Itô-integral, Itô-formula, SDE and diffusion-boundary layers |
| 6. Stationarity, autocorrelation and ergodicity | No direct equivalent in the current Probability process lessons or this nine-unit sequence | AR(1), half-life, stationarity diagnostics and pairs-trading interpretation | Not transferred into this subject; retain in Quant pending a separate Statistics/time-series ownership review |

### New units with no equivalent full lesson in the six-unit Quant course

- Lesson 2 (Itô-integral construction and L² extension).
- Lesson 3 (Itô formula, covariation and multidimensional correction).
- Lesson 4 (SDE solution concepts and existence/uniqueness hypotheses).
- Lesson 5 (CIR generator, invariant law and full scale/speed boundary classification).
- Lesson 7 (continuous-time Girsanov density process and theorem conditions).
- Lesson 8 (general EMM/completeness/FTAP mathematics, with no duplication of the Options & Derivatives teaching sequence).
- Lesson 9 (general numerical SDE/PDE analysis, Feynman–Kac and stability/convergence).

These are additions to the canonical Mathematics pathway, not evidence that any existing Quant lesson should be deleted. Lesson 8 must remain carefully scoped: the Mathematics unit teaches the general theorem and assumptions; instrument pricing, hedging, Greeks, volatility surfaces and options-specific replication remain in Quant Trading. Lesson 9 teaches numerical analysis; financial pricing/risk simulations and trading-specific implementation remain in Quant Trading.

### Link updates after publication

The current `quant-trading/math-links.mjs` entry for `stochastic-processes` points to Probability's `markov` lesson and a placeholder `stochastic-modelling` owner. After the new subject has real registered lesson content, update this existing reference map so:
- discrete Markov/random-walk prerequisites still link to Probability;
- continuous-time theory links to the new Stochastic Processes subject and its published lesson IDs;
- Quant's own finance-specific lessons remain in the Quant curriculum and are not replaced by a generic link.

Do not change the current Quant reference map, taxonomy, or registration while the new Mathematics destination is still planned.

## 12. Non-destructive integration and merge-preservation protocol

This section is a mandatory procedure for any future integration of this proposal branch. It is not authorization to merge, rebase, publish, register the subject, or deploy anything. The procedure must be executed against the repository state that exists at integration time; historical base SHAs and earlier path-overlap reports are evidence only for the snapshots they describe.

### 12.1 Establish a fresh integration baseline

Before changing branch history or resolving conflicts:

1. Fetch the latest `main` and the exact current PR head. Record both commit SHAs, the PR base SHA, and the merge-base SHA. Record whether the PR head is still the one that was reviewed.
2. Compute ancestry in both directions and inspect the complete changed-path sets from the merge base to current `main` and from the merge base to the PR head. Do not rely on the PR's displayed ahead/behind counts or a previous zero-overlap report as a substitute.
3. Identify generated files, repository-wide configuration, workflows, canonical standards, and any files that have changed on `main` since the last review. Re-read the current Mathematics Content Standard, Question Authoring Standard, and relevant repository contribution/build instructions.
4. If the PR head or base changed during the review, restart the comparison against the new exact SHAs before proceeding.

### 12.2 Resolve overlap semantically, never by blanket replacement

For every path changed on both sides:

- Compare the merge-base version, current-`main` version, and PR version. Reconcile the meaning and intent of each change, not just the text.
- Preserve valid independent changes from both sides. In particular, manually combine any overlap in `docs/QUANT_AUTHORING_RULEBOOK.md`; neither branch's whole-file version is automatically authoritative.
- Do not use blanket `ours`/`theirs` conflict resolution, wholesale file copies, mass resets, force-pushes, or scripted replacement of current-`main` files.
- Treat generated academic exports and generated indexes as derived outputs: preserve the current canonical source and regenerate through the repository's established workflow where required. Do not resolve generated-file conflicts by copying stale output from this branch.
- For a path changed only on current `main`, retain the mainline change. For a path changed only on this branch, verify that its assumptions still hold against current architecture and standards before retaining it.
- Record each substantive conflict decision and the source version retained or combined. If a conflict cannot be reconciled confidently, stop and leave it unresolved rather than discarding either side.

A zero-overlap path comparison reduces direct file-collision risk; it does not prove semantic compatibility, correct ancestry, or safe integration.

### 12.3 Preserve existing curriculum and learner-data ownership

The integration must be additive and must not migrate, rename, delete, or silently replace existing owners or learner records.

- **Probability:** retain all existing lesson IDs, routes, registrations, question-bank entries, explanations, answer keys, prerequisites, and progress records. The new subject links to Probability foundations; it does not clone or take ownership of them.
- **Quant Trading — Stochastic Processes:** retain its six applied lessons, IDs, ordering, random-walk/gambler's-ruin, Markov-chain, martingale/stopping, Poisson-arrival, Brownian/GBM, stationarity, financial interpretation, and simulation ownership.
- **Quant Trading — Options & Derivatives:** retain instrument-specific payoffs, no-arbitrage arguments, binomial replication, Black–Scholes applications, Greeks, hedging, and implied-volatility content.
- **Shared learner state:** preserve all existing question IDs, assessment-bank records, attempts, scores, completion state, bookmarks, notes, and progress data. Do not run data migrations or rewrite identifiers as part of this documentation/course-source integration.
- **Taxonomy and routes:** use the planned `stochastic-processes` node only when the complete source, route, registration, and validation gates are satisfied. Until then, keep it planned and unpublished. Do not create placeholder learner routes or registrations merely to make the merge appear complete.
- **New ownership:** the general mathematical theory belongs under the proposed root-level `stochastic-processes/` subject. Existing Probability and Quant Trading owners remain intact. Update cross-course links only after the destination has real registered lesson content and published IDs.

Any proposed change that would alter an existing owner, stable ID, registration, learner record, or production route requires a separate explicit scope and migration review; it must not be smuggled into this merge.

### 12.4 Integrate canonical sources before derived outputs

1. Bring forward and reconcile canonical source documents and lesson sources first.
2. Use the repository's established generation commands to rebuild only the derived exports/indexes affected by those canonical changes.
3. Inspect generated diffs for unexpected deletions, reordered content, ID churn, stale output, or unrelated repository-wide changes.
4. Never hand-edit a generated export to conceal a source conflict. Fix its canonical source and regenerate it.
5. Keep the new subject's lessons as internal drafts until theorem/source verification, independent solution checks, cognitive-demand review, route/registration validation, and the required publication review are complete.

### 12.5 Required pre-merge validation

The exact PR head proposed for merge must pass all applicable checks on that head, not merely on an earlier commit:

- All required GitHub Actions checks are present and green; investigate missing, skipped, cancelled, or stale runs rather than describing them as passing.
- Repository build, type checks, lint, content/schema validation, and relevant unit/integration tests pass using the documented project commands.
- Route and registration checks prove that no existing route or registration was displaced and that no new learner-facing destination is exposed prematurely.
- Stable-ID and learner-state checks show no unexpected ID changes, missing records, resets, or reassignment of course ownership.
- Question-bank checks cover schema validity, answer/solution consistency, duplicates, and cross-course duplication against the existing Probability and Quant Trading banks.
- Generated outputs are reproducible from canonical sources and contain no unexplained changes.
- Review the complete final diff against the exact merge base, including every deletion and rename. Confirm that unrelated mainline changes, current standards, workflows, exports, and documentation are retained.
- Re-fetch the PR immediately before any merge decision and verify its head SHA, base SHA, changed files, review state, and check results have not changed.

A green build alone is insufficient: the semantic ownership, stable-ID, learner-state, and final-diff checks are independent gates.

### 12.6 Stop conditions and authorization

Stop integration without merging if any of the following applies: the baseline is stale; branch ancestry is unclear; a conflict would discard an independent change; generated output cannot be reproduced; an existing ID, route, registration, or learner record changes unexpectedly; required checks are missing or failing; or the final diff contains unexplained deletions or unrelated changes.

After validation, report the exact main, merge-base, and PR-head SHAs; all conflict decisions; preservation-check results; CI results; and remaining publication blockers. Keep the PR draft until the user explicitly authorizes a merge. This protocol itself grants no permission to merge, rebase, publish, register, migrate learner data, or deploy.

