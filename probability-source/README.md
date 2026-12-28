# Limitless Probability Archive

A Next.js learning app for probability. Its curriculum is a shared set of chapters that can be followed through overlapping pathways: foundations, statistics and data science, quantitative finance, stochastic processes, and computational probability.

## Run locally

- Node.js 20.9 or later
- npm

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Validate and build

```bash
npm run validate:curriculum
npm run test:curriculum-evidence
npm run test:rewards
npx tsc --noEmit
npm run build
```

## Curriculum architecture

- `app/content/types.ts`: shared lesson, example, formula, and quiz contracts.
- `app/content/index.ts`: canonical shared lesson catalogue and stable lesson IDs.
- `app/content/pathways.ts`: overlapping, ordered routes over the same lessons; the full archive remains available.
- `app/content/coverage.ts`: owning topic-by-topic coverage ledger. Each area records core/elective/enrichment/planned scope, chapter-level reference crosswalks, stable lesson IDs, prerequisite links and the lesson IDs that contain its assessments.
- `app/content/probability-depth-additions.ts`: additive deepening for conditional probability/independence/Bayes, conditional expectation, joint distributions and transformations, measure theory, Markov chains, martingales/optional stopping, LLN/CLT and its characteristic-function proof, order statistics, Poisson processes, Gaussian processes and Ornstein–Uhlenbeck mean reversion, continuous distributions, Monte Carlo and MCMC; integrated into the canonical lesson catalogue without changing stable IDs.
- `EXTERNAL_SOURCE_ATTRIBUTIONS.md`, `THIRD_PARTY_ZCODERZ_MIT_LICENSE.txt` and `THIRD_PARTY_THE_QUANT_PREP_MIT_LICENSE.txt`: pinned source revisions, reuse boundaries and complete MIT licence notices; AGPL/no-licence repositories are research-only.
- `scripts/curriculum-evidence.mjs`: deterministic checks that every published lesson maps to a declared outcome area and has source-backed teaching and assessment structures; validates reference editions, unresolved links and prerequisite cycles; Core scope also requires two worked examples with solution steps and an answer plus explanation for every assessment question.
- `scripts/test-curriculum-evidence.mjs`: regression tests for missing references, missing assessments, unresolved prerequisites and cyclic dependencies.
- `app/content/pathway-lessons.ts`: 30 original expanded lessons with 60 worked examples and 90 graded questions at easy, medium, and hard levels.
- Current assessment baseline: 63 published lesson IDs, all covered by the curated final bank of 617 active questions. The historical catalogue contains 665 entries, including 48 archived questions retained for historical attempt, draft, bookmark and test-history resolution. The active bank contains 586 multiple-choice and 31 numeric-response items; the historical catalogue contains 624 multiple-choice and 41 numeric-response items (the archive contains 38 multiple-choice and 10 numeric-response items). Chapter 2 currently contributes 68 active questions across Conditional Probability (21), Conditional Independence (25), Total Probability (10) and Bayes (12). The topic coverage ledger has 35 areas: 34 expanded and one planned future extension. Lesson-local quiz arrays remain fallback definitions, but every currently published lesson has a final-bank override.
- `app/components/TopicTree.tsx`: pathway selector and route-specific chapter navigation.
- `app/components/Test.tsx`: cumulative tests restricted to the selected route unless the full archive is active.
- `app/lib/store.ts`: browser-local progress, attempts, and an additive `rewardLedger` persisted with the same write as each rewarded action.
- `../shared/rewards.mjs`: canonical LSR-1 award policy, pure calculator, repeat cap, level curve, registry and global summary.
- `../meta/index.html` + `../meta/meta.js`: static global EXP/level dashboard. It counts registered LSR-1 ledgers only. Math Trainer and Bookkeys have separate new ledgers; their historical module-local XP remains deliberately excluded.

## LSR-1 reward pilot

The shared `LSR-1` policy standardizes activity classes, difficulty multipliers, a capped quality bonus, a one-time checkpoint pass bonus, duplicate-event protection, and a configurable daily repeat cap. Probability was the first registered pilot; Math Trainer and Bookkeys followed, and additive adapters now cover Metallurgy MT201–MT203. Probability practice/assessment awards remain in its existing `hc3-progress-v3` root with the related attempt/test record, and resetting ordinary Probability progress preserves its lifetime reward ledger. MT201–MT203 store new rewards in their existing course progress roots (`mm-mt201-v1`, `mm-mt202-v1`, and `mm-mt203-v1`) without importing legacy local XP. Math Trainer writes eligible completed-session and verified Trick Chamber awards to the separate `limitless-math-lsr1-v1` ledger; its existing `limitless.math.v1.*` records, including legacy rank XP, are not migrated or rewritten. Bookkeys records newly verified page, chapter, and required-section book completions in the separate `bookkeys-lsr1-v1` ledger through its same-origin shell bridge; historical `bookkeys:game` XP is not imported, and pre-existing pages or backup-imported progress without a fresh Bookkeys completion marker do not earn retroactive EXP.

The standard and starting values are provisional and require calibration from representative use. Global EXP is derived from saved LSR-1 award records rather than a separately incremented counter. The current integration registers the new MT201–MT203 reward ledgers; legacy Metallurgy XP remains separate and is deliberately excluded from global EXP. These integrations remain in an open draft PR and are not deployed until the dependency PRs are merged and the production build completes.

## Pathway design

A pathway is an ordered list of lesson IDs, not a duplicate course. Shared prerequisites appear in several routes but retain one lesson, question history, and completion identity. Changing pathways filters navigation and test setup; it does not reset progress. Sequence numbers group related topics, while each pathway can skip content irrelevant to its focus.

## Scope and quality standard

Blitzstein–Hwang and Sheldon Ross guide topic selection and sequencing; this repository contains original explanations and problems rather than copied textbook text or solutions. The coverage ledger distinguishes expanded areas from starter and planned work. This is a substantial curriculum expansion, not a claim that every chapter or exercise in either textbook has been exhaustively covered.

A lesson should not be treated as complete merely because it has a title or a large question count. Probability assessment now follows the Quant Authoring Rulebook's explicit reasoning-led mix: 10% conceptual understanding, 10% essential routine application, 25% multi-step reasoning, 25% unfamiliar transfer, 15% proofs/counterexamples and 15% mixed advanced reasoning. Definition-only recall, direct formula substitution, near-duplicates and repetitive arithmetic are removed rather than retained to pad counts. A question must require a meaningful modelling choice, inference, derivation, comparison, counterexample or synthesis; difficulty labels must reflect cognitive demand, not arithmetic length. The mix is a bank-wide target, and each topic's remaining gaps must be filled with distinct, teachable problems before it is called complete. The expected lesson standard also includes accurate definitions, stated assumptions, worked reasoning, and explanations of common misconceptions. The validator checks route references, lesson identity, authored lesson question counts, difficulty coverage, worked-example counts, MCQ answer indexes, and the coverage-evidence gate. The evidence gate is structural: it does not certify mathematical correctness, pedagogical fairness, mastery, accessibility, or independent subject review.

## Deployment

The GitHub Actions workflow builds a static export into `probability/` when changes reach `main`. Pull-request builds validate and build the app without modifying deployed files.

## Optional computational lab

- `computational-labs/poisson_process_lab.py`: standalone NumPy simulation for exponential inter-arrival times, Poisson counts, thinning, superposition and conditional arrival-time order statistics. It is an optional companion to the Poisson-process lessons and is not required by the web app build.
- Install its dependency from `computational-labs/requirements.txt` and run `python computational-labs/poisson_process_lab.py`.
