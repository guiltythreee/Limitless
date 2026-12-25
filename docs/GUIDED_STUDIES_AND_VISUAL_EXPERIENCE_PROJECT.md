# Guided Studies and Visual Experience

## Project status

Proposed project. Owner direction is to make Limitless a place where learners arrive and study. Limitless handles the planning, sequencing and routine decisions. This document is the continuing project record. Implementation has not started under this project.

## Product goal

A learner selects coursework or a pathway and arrives at a clear, achievable next session. Limitless chooses the order, prepares the relevant material, tracks progress from real activity and adjusts when circumstances change. The learner can start, pause, resume, skip with context, or change preferences without managing a schedule.

Design for limited attention, variable energy, interruptions and forgetting. Prefer one meaningful task at a time. Avoid requiring learners to plan each day, estimate every task, compare many options or manage several active tasks simultaneously. Make the plan available for inspection and correction.

## Experience

- First visit: select an existing course or pathway, choose a comfortable time budget if desired, and start the suggested first lesson. Offer a usable default and defer optional preferences.
- Returning visit: show Continue or Start today with the current lesson, approximate time and a short reason. Resume unfinished work before proposing another task.
- During study: show one lesson or practice activity, contextual help, previous and next controls and a clear stopping point. Save existing progress through its owner. Never mark a visit as mastery.
- At a stopping point: offer finish for today or continue. Summarize completed work and prepare the next session without forcing a decision.
- If the learner misses days: resume from the last useful point. Spread work across future sessions rather than presenting a backlog or penalising missed days.
- When courses compete: recommend one task and retain a compact, optional view of the other courses. Respect explicit priorities and deadlines when supplied. Explain a recommendation briefly and allow an override.
- When content is unavailable: retain upcoming mathematics topics in discovery and clearly label them. Schedule only real published activities. Show an available prerequisite or another selected course if a planned topic has no material.

## Visual direction

Use the existing Neon Nocturne Studies system as the starting point. Dark surfaces use midnight navy, cyan active states and restrained violet or magenta accents. Use luminous edges and subtle geometry for identity, with steady, quiet reading surfaces. Light mode uses pale surfaces, deep ink and darker accents with the same hierarchy. Neither theme should depend on glow to communicate state.

- Extend shared tokens for text roles, surface levels, focus, spacing, motion and semantic states. Keep subject accents as small overrides.
- Reuse shared Studies components and the learning player. Build a small shared set of session, continuation and optional plan views only where existing components cannot serve them.
- Use readable system font stacks first. Reading text should be at least 1rem with roughly 1.75 line spacing and a measure near 72 characters. Give formulas, code and diagrams suitable typography and local scrolling.
- Support keyboard navigation, visible focus, reduced motion, forced colours, zoom, mobile layouts and clear selected and disabled states. Avoid animated backgrounds behind text.
- Keep assets local and runtime independent of external websites. If fonts or icons are bundled, record their licences and retain fallbacks. External references may inform design without becoming runtime services.
- Preserve protected discipline designs, especially Metallurgy, until a side by side review demonstrates improvement and the owner approves the redesign.

## Existing owners and reuse

The initial decision is Borrow. Extend the existing architecture with a small coordination layer.

| Existing source | Planned use |
| --- | --- |
| shared/studies/contracts.ts | Read discipline discovery, stable content IDs, readiness and references. |
| shared/studies/registrations.ts and registry.ts | Resolve selected courses and their available content through existing registrations. |
| Discipline pathway files such as probability-source/app/content/pathways.ts | Reuse ordered lesson IDs and outcomes. Preserve shared lessons across paths. |
| shared/learning-player | Reuse activity execution and feedback through discipline adapters. |
| Discipline progress and storage owners | Read established progress projections and use existing write APIs. |
| metallurgy-source/app/study-path | Review the existing guided sequence for reusable patterns and domain specific boundaries. |
| shared/studies/tokens.css and components.css | Extend theme and typography roles and reusable controls. |
| studies-design-system | Review component examples in both themes before migrating screens. |

Inspect current main, open work and source contracts before each implementation. The shared layer should coordinate existing owners. Do not create a second course catalogue, question engine or mastery store. Record evidence for any missing capability before building it.

## Study planning model

### Inputs

Use selected course and pathway IDs, existing completion and assessment evidence, known prerequisites, published activities and optional learner preferences. Preferences may include available time, priority, preferred days, deadlines and a desire to focus on one subject. Use conservative defaults when information is absent. Let the learner change or clear preferences.

### Recommendation process

1. Resolve selected paths against current canonical registrations. Exclude unavailable activities from the executable queue while retaining them in the catalogue.
2. Find unfinished work and prerequisite gaps using existing evidence. Treat missing evidence as unknown. Offer a short optional diagnostic or begin at the foundation when needed.
3. Generate eligible activities from the selected paths. Deduplicate shared lessons by canonical identity and retain links to all relevant goals.
4. Prioritise a resumable session, necessary prerequisites, explicit deadlines and due review. Use stable tie breaking and explain why the next task was chosen.
5. Fit one main activity into the available time. Add a short review only when it fits comfortably. Use estimated durations with uncertainty and offer a natural stopping point for longer material.
6. Limit switching between subjects. Prefer blocks of related work and avoid filling every free minute. Leave room for rest and unexpected interruptions.
7. Recompute after meaningful completion, changed availability, a skipped task or changed course selection. Do not reshuffle on every visit. Retain completed work and show a brief explanation of material changes.
8. Expose an optional weekly view and simple controls for more time, less time, pause, skip and change focus. A recommendation remains editable.

### Progress and recovery

Use completion, attempts and mastery according to each discipline's own contracts. Keep these distinct. A missed session creates no penalty. If a prerequisite is weak, suggest targeted practice with a reason and allow the learner to continue where safe. If a deadline cannot be met within the chosen budget, explain the tradeoff and offer a smaller scope or a revised date.

Store only necessary preferences and session references. Review existing storage and sync contracts before adding fields. Preserve local records, imported books, annotations and account state. Handle missing content, stale IDs and offline use without erasing progress. Do not send study data to external planning services.

### Example journeys

- Probability and Linear Algebra share a foundation. Recommend the shared lesson once, then continue the relevant probability practice. Mark only the actual activity completed.
- A learner has 25 minutes and unfinished calculus work. Resume a manageable portion and offer a stopping point. Leave a lengthy optional test for later.
- A learner returns after a week away. Resume the last lesson, optionally offer brief retrieval practice and rebuild upcoming suggestions without a backlog.
- A planned mathematics topic has no published lessons. Keep its name in the topic list with an upcoming label. Suggest an available next activity without implying the empty topic is complete.

## Delivery milestones

### 1. Baseline and design

Inventory current pathways, progress contracts, existing planners and production surfaces. Map overlap with active PRs. Compare dark and light examples in the gallery and representative study pages. Record reusable components, scope and gaps. Define first use and returning use acceptance scenarios.

### 2. Shared visual foundation

Extend tokens and typography incrementally. Build or adapt shared controls for the current task, secondary options, session progress and empty states. Review desktop and mobile in both themes, including long formulas and titles. Keep protected surfaces intact.

### 3. Single pathway session

Deliver a working continue and start session flow for one representative discipline using its existing lessons and progress. Provide clear stopping and resume behavior. Verify the actual lesson and practice journey before expanding scope.

### 4. Multiple course planning

Add a deterministic planner over existing pathway registrations. Support deduplication, prerequisite ordering, time budgets, limited switching and optional priorities. Handle empty topics, interrupted sessions and unavailable content. Add learner overrides and clear explanations.

### 5. Review and adaptation

Add modest review suggestions using existing evidence and discipline specific policies. Evaluate recall and workload before adopting any spaced review intervals. Make adjustments understandable and preserve learner choices.

### 6. Incremental rollout

Expand to additional disciplines after representative journeys work. Compare each migrated surface in both themes and check data preservation. Track adoption, completion, overrides and user reported overload with privacy conscious measurement. Keep rollback available for each surface.

## Acceptance and evidence

- A first time learner can choose coursework and begin a relevant lesson without planning a schedule.
- A returning learner can resume in one action. The suggested task is available and its reason is understandable.
- Multiple selected courses produce an achievable sequence without duplicate work or excessive switching.
- Missed days, changed time budgets and unavailable content do not discard progress or create an overwhelming backlog.
- Upcoming mathematics topics remain discoverable and are never presented as completed lessons.
- Both themes support readable text, clear focus, mobile layouts, zoom and reduced motion.
- Verify relevant source contracts, actual rendered journeys and existing progress preservation. Record exact checks and any unverified surfaces.

## Project maintenance

Keep this plan linked from AGENTS.md and the product standard. Each implementation PR should record the milestone, source owners, acceptance evidence, known gaps and next action in the project tracker and a focused handoff. Recheck current main and related work before continuing. Update this record as decisions change. Do not treat a documented milestone as shipped.
