# Shared learning experience adoption matrix

**Audit date:** 2026-12-17  
**Main baseline:** `3b0c33c03001fbb759c0878cc8f3d746cca109c1`  
**Issue:** [#418 — systematically adopt shared learning experience infrastructure](https://github.com/guiltythreee/Limitless/issues/418)

## Decision

**Reuse / Borrow.** Limitless already has a framework-neutral learning-player architecture and a discipline-owned adapter boundary. Extend those owners where a real question-answer or assessment workflow exists. Do not create another player, progress store, generic course schema, or renderer, and do not force specialist tools into a quiz interface.

The mainline architecture is:

- `shared/learning-player/contracts.ts`, `runtime.ts`, `state.ts`, and `keyboard.ts`: common question identity, answer, grading-result shape, session state, navigation and keyboard contracts.
- `shared/learning-player/PlayerShell.ts` and `player.css`: semantic header, question palette, content and footer regions.
- Each discipline's learning-player adapter: the owner of its question format, grading semantics, and persistence bridge.
- `shared/studies/registrations.ts`, `registry.ts`, navigation and utility components: shared catalogue discovery and common study navigation without taking ownership of course data.

## Adoption matrix

| Section / workflow | Existing learner task | Current shared adoption | Decision |
| --- | --- | --- | --- |
| Probability | Study authored lessons, practise individual questions, or assemble a mixed cumulative test across topics/pathways. | Both `app/components/Practice.tsx` and `Test.tsx` use the shared player runtime, keyboard helpers and `PlayerShell`; the probability adapter continues to own grading and attempt recording. The section also uses the shared study-utility navigation. | **Adopted** for practice and tests. Preserve Probability's partial-credit rule, question pool, pathway IDs and history. |
| Linear Algebra | Study lessons, practise questions and assemble mixed tests. | Both `Practice.tsx` and `Test.tsx` use the shared player runtime, keyboard helpers and `PlayerShell`; the algebra adapter owns grading and course state. | **Adopted** for practice and tests. Continue content development through its existing lesson registry. |
| Logical Reasoning | Study lessons, practise ranked/topic questions and take mixed tests. | Both `Practice.tsx` and `Test.tsx` use the shared player runtime, keyboard helpers and `PlayerShell`; the reasoning adapter owns grading and history. | **Adopted** for practice and tests. Keep rank-based syllabus and domain-specific feedback. |
| Metallurgy | Work through MT201/MT202/MT203 quizzes, exams and the MT203 player. | Six course-owned question-player entry points use `PlayerShell`, shared runtime contracts and Metallurgy adapters. Metallurgy retains its own content panels, revision, written-exam and course-progress systems. | **Adopted with deliberate domain ownership.** Do not flatten MT200/WO200 tooling or the course-specific practice and exam experiences. |
| Quant Trading | Follow the quantitative-trading roadmap, study topic notes, use career and research workflows, and apply canonical Mathematics foundations. | Uses the shared Studies registration and stable cross-discipline Mathematics references. Its learning flow is a pathway/career workspace, not a generic graded question player. | **Specialised pathway.** Keep the financial applications, career workflow, projects and labs in Quant Trading; do not duplicate Mathematics theory or force a quiz shell. |
| Game Theory | Read the theory curriculum organised by stages and topics. | Uses the shared Studies registration and academic taxonomy; its registration explicitly claims theory capability, not assessment or learner-progress capability. | **Not yet a player candidate.** Reassess when a real exercise/assessment workflow is authored. |
| Humanities | Explore concepts, starting points and reviewed knowledge-graph relationships. | Uses the shared Studies registration/taxonomy; the product task is graph exploration, not question answering. | **Specialised explorer.** Keep graph navigation and evidence review; a question player would not serve the current task. |
| Calculus | Read the published lesson sequence and topic material. | Uses the shared academic taxonomy and Studies registration. The current course is theory-first and does not expose the same graded question-player task. | **Theory-reader path.** Do not introduce question-player controls without a genuine assessment use case. |
| Combinatorics | Read the published material as it becomes available. | Uses academic taxonomy and a Studies registration; the registration does not declare assessment or progress capabilities. | **Not yet a player candidate.** Reassess after a complete published exercise/assessment flow exists. |
| Statistics | Intended statistical-methods workspace; the current source is still an empty/partial scaffold. | Registration and taxonomy only; it makes no claim to an existing question player or usable assessment path. | **Blocked by content readiness.** Do not show an empty player or claim adoption before a substantive learner task exists. |
| Computer Science | Browse curated academic entry points for CS topics and the separate Competitive Programming workspace. | Uses the academic taxonomy and Studies registration as a directory. The learning tasks are external resource study and existing CP practice. | **Directory, not a generic course player.** Keep the CP submission/problem-solving application separate. |

## Specialist workflows intentionally outside the question-player interface

| Workflow | Why it stays specialised |
| --- | --- |
| Competitive Programming / Codeforces | The learner task is choosing, submitting, testing and upsolving programming problems, with account/rating/history integrations. A lesson-reader or generic multiple-choice shell is not a substitute. |
| Regional Qualification / Competition | The workspace coordinates contests, team practice, daily plans, problem logs and progress. It retains its existing task and account contracts. |
| Bookkeys | A typing and reading tool with user-imported books, local drafts, reader settings and a dedicated typing engine. It reuses its own interaction model and protected IndexedDB library rather than a question player. |
| Lectern | A document-reading and annotation tool with user-owned files and reading state; no generic question-player fit is established. |
| Meta / Learning Pulse | Progress and account dashboards, not course assessment interfaces. |

These are justified exceptions based on the actual task, not exemptions from responsive design, accessibility or shared visual tokens where those shared systems fit.

## First-use and preservation acceptance

For an eligible question-player route, the learner opens the existing subject Practice or Test view, selects the course-owned question scope, answers through the subject's controls, receives the subject adapter's grade/feedback, and navigates through the shared question palette and keyboard contract.

The shared layer does not own question content, answer choices, scoring rules, attempt history, revision, achievements, or Supabase sync. No lesson/question/pathway IDs, routes, progress keys, account records, browser storage schemas or database rows are changed by this adoption audit.

## Verification record and remaining work

Source inspection on the stated main baseline confirms the adoption points listed above. Existing validations include:

- `shared/learning-player/player-shell.test.mjs`, `runtime.test.mjs`, state/keyboard and cross-discipline contract tests.
- `probability-source`, `linear-algebra-source`, and `logical-reasoning-source` module builds and type checks.
- Metallurgy's MT201/MT202/MT203 content, learning and regression workflows.
- Site-navigation, Studies registry and curriculum-integrity tests.

This matrix does **not** claim the outstanding visual acceptance has been completed. The following remain manual acceptance work: desktop and mobile real-flow review, short-viewport scrolling, light/dark theme consistency, keyboard-only operation, focus visibility and long-content/equation behaviour. A section is marked adopted above because its current source uses the shared runtime/shell, not because every visual acceptance item is certified.

The next migrations should be driven by an actual learner task and a demonstrated gap. In particular, do not migrate the specialist workflows above just to increase a framework-adoption count.
