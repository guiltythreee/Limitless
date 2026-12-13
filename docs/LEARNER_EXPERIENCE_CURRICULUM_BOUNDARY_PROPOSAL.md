# Learner-facing curriculum boundary — implementation proposal

## Governing rule

Curriculum architecture, teaching sequence, coverage accounting, resource-gap analysis, editorial status, and future-content plans are internal authoring tools. Learners should encounter useful explanations, examples, practice, connections, and contextual guidance—not a disclosure of how Limitless plans to construct the curriculum.

This is not a rule to hide useful learning navigation. Preserve topic discovery, prerequisites when they genuinely help, progress, mastery feedback, direct learning resources, and official syllabus information.

## Implementation status

Implemented on the PR branch for Probability, Logical Reasoning, Quant Trading, Game Theory and the Metallurgy landing page. Added a regression test at `scripts/test-learner-facing-curriculum-boundary.mjs` and wired it into the Content Processing Engine workflow. Humanities remains separately handled by PR #331; this branch intentionally does not edit Humanities files. Automated validation is pending; this PR must not merge until the relevant builds and regression checks pass.

## Scope: the six agreed findings

### 1. Probability
**Files:** `probability-source/app/components/Coverage.tsx`, `probability-source/app/content/coverage.ts`, and the Coverage-tab entry point.

- **Implemented:** replaced the public ledger with a learner-facing topic discovery view; removed editorial statuses, counts, acceptance criteria and internal textbook mapping.
- Remove Expanded / Starter / Planned labels and counts, acceptance criteria, remaining-work statements, and internal mapping to Blitzstein–Hwang / Sheldon Ross.
- Preserve useful topic names and route navigation; do not imply that a topic is fully covered merely because it appears in the catalogue.
- Keep the coverage registry available to authors and tests; do not delete or rewrite its internal data.

### 2. Logical Reasoning
**Files:** `logical-reasoning-source/app/components/Coverage.tsx`, `logical-reasoning-source/app/content/coverage.ts`, and the Coverage-tab entry point.

- **Implemented:** applied the same learner-facing treatment as Probability while retaining topic descriptions and pathway filtering.
- Remove editorial coverage status, acceptance criteria, textbook scope mapping, and development-ledger language.
- Preserve topic discovery and any existing lesson/progress links.
- Keep authoring metadata intact internally.

### 3. Quant Trading
**Files:** `quant-trading/index.html`, `quant-trading/quant-trading.js`, and only the associated presentation/tests needed.

- **Implemented:** removed the stage/topic inventory and sequence framing from the landing and topic navigation; retained subject grouping, actual learning material and resources.
- Replace stage numbering and “learning sequence” framing with topic/subject navigation.
- Do not expose resource gaps, missing-material notices, authoring estimates, or “anything still missing” language to learners.
- Keep the actual topics, lessons, worked examples, exercises, labs, direct resource links, and useful prerequisites.
- Keep the stage/group taxonomy as internal navigation data; do not delete it or flatten the content.

### 4. Game Theory
**Files:** `game-theory/index.html`, `game-theory/curriculum-data.mjs`, and related tests.

- **Implemented:** removed the five-stage / 25-topic claims and framework-readiness copy. The empty state now reports only that no lessons are available; canonical arrays remain empty.
- Remove “learning framework is ready”, “page structure is in place”, and statements about material being added from supplied curriculum.
- Until actual material is published, show a concise neutral learner-facing empty state without explaining the internal production process.
- Keep the canonical data schema and future authoring instructions in source comments/docs, not in the public page.
- Do not fabricate topics or populate empty arrays.

### 5. Metallurgy programme landing
**File:** `metallurgy-source/app/page.tsx` plus tests if needed.

- **Implemented:** replaced production-backlog language with a neutral availability message and preserved the semester navigation, current course list and progress records.
- Keep currently available courses and semester navigation that corresponds to real, published course material.
- Retain official programme/semester information only where it is sourced and useful to students; do not erase real academic structure or course data.
- Preserve course progress, filters, course selection, and all existing course content.
- Empty states should explain only what the learner can do now, not our content-authoring backlog.

### 6. Humanities
**Files:** `humanities/index.html`, `humanities/humanities.js`, graph/search adapters and tests.

- This is already addressed by the separate open PR [#331](https://github.com/guiltythreee/Limitless/pull/331), “Keep Humanities curriculum design internal”.
- Keep its intended behavior: only published nodes/relationships can be exposed; no draft graph records, prototype labels, engineering status, or planned-lessons messaging.
- The implementation in this proposal must not duplicate or conflict with PR #331. Reconcile the two branches before merging if this proposal is later expanded to include Humanities code.

## Explicit non-goals

- Do not remove meaningful lesson/topic navigation or useful recommendations.
- Do not hide a learner-requested study planner's functional schedule/checklists merely because it is structured.
- Do not remove official syllabus requirements, assessment weights, or source references that students need.
- Do not promote draft content to published status.
- Do not alter the shared Neon Nocturne visual system, manually tuned Metallurgy visuals, Bookkeys, Probability content, or unrelated modules.
- Do not change hosting/deployment configuration.

## Acceptance criteria

1. No learner-facing page in the six agreed findings exposes internal coverage status, authoring backlog, content-production roadmap, or implementation-readiness messaging.
2. Learners can still find and study material that is actually published.
3. Empty states are neutral and do not invent content or promise delivery dates.
4. All existing progress, navigation, resource, and assessment behavior remains intact.
5. Official course information remains available where appropriate and grounded.
6. Automated tests cover the changed copy/visibility contracts, and the full relevant builds pass.
7. Humanities behavior is verified through PR #331 and is not accidentally regressed by the broader change.

## Suggested review order

Probability and Logical Reasoning first; then Quant Trading and Game Theory; then Metallurgy. Validate Humanities through PR #331. This keeps the most explicit editorial ledgers separate from legitimate course-planner and official-syllabus features.
