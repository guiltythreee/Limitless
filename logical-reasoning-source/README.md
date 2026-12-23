# Logical Reasoning — Limitless

A Next.js learning application for formal logic, deductive reasoning, structured puzzles, mathematical reasoning and estimation. One canonical lesson catalogue is exposed through three overlapping learning pathways.

## Local development

Requires Node.js 22 and npm.

```bash
npm ci
npm run dev
```

Open the local address printed by Next.js.

## Validate and build

```bash
npm run validate:curriculum
npm run test:app
npm run test:rewards
npx tsc --noEmit
npm run build
```

The repository workflow `.github/workflows/build-logical-reasoning.yml` runs these module checks, builds the static app and verifies the exported home and studies routes. Publication is handled by the protected-main export workflow; do not edit the generated `logical-reasoning/` directory by hand.

## Curriculum architecture

- `app/content/index.ts`: canonical lesson catalogue and stable lesson IDs, ordered across ten sequences from 09 down to 00.
- `app/content/rank09.ts` through `rank00.ts`: the authored lesson modules. The sequence covers propositional statements and equivalence; conditionals and arguments; quantifiers and syllogisms; truth-teller puzzles and proof by cases; ordering and matching; patterns and modular reasoning; induction and invariants; games and strategy; Fermi estimation; and mixed interview-style problems.
- `app/content/pathways.ts`: three intersecting routes over that single catalogue:
  - **Formal Logic Foundations** — statements, connectives, equivalence, conditionals, arguments, quantifiers and syllogisms.
  - **Puzzle Solving & Case Analysis** — deduction, constraints, truth-teller puzzles, arithmetic patterns and mixed puzzle practice.
  - **Quant Interview Reasoning** — precise statements, proof techniques, games, estimation and transfer problems.
- `app/content/coverage.ts`: a 14-area topic ledger with scope notes, suggested references, pathway tags and an explicit `starter` / `planned` status. A starter entry records introductory authored material; it does not claim exhaustive coverage.
- `app/content/types.ts`: lesson, worked-example, formula and quiz data contracts, plus the ten sequence labels.

A lesson contains an observable objective, explanatory body, formulas or rules, worked examples with solution steps and graded questions. The discipline-owned validator checks lesson identity and ordering, pathway reachability, required teaching/example/question structure, answer indexes and coverage tags. Its exact assertions—not a generic question-count claim—are the source of truth for the current validation threshold.

## Learning and assessment ownership

The Practice and Test views use the shared learning-player runtime and keyboard/shell contracts through the Logical Reasoning adapter. The adapter and course remain responsible for Logical Reasoning question formats, grading (including partial credit where authored), attempt history and course-specific progress. Shared infrastructure does not replace the course's content or grading semantics.

The pathways are filters over stable lesson IDs, not duplicated copies of lessons. Switching a pathway changes the visible route and test scope; it does not create a new lesson identity or reset saved work.

## Scope references

The coverage ledger cites works such as Rosen, Velleman, Epp, Copi, Smullyan, Zeitz, Engel, Winkler, and Weinstein and Adam to guide topic selection and sequencing. They are scope references; the application contains original Limitless explanations and problems rather than reproduced textbook prose or exercises. The current `starter` ledger status is not a claim that every listed subject area is complete.

