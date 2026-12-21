# Learner experience handoff

Base main commit: ace4741ce9ccc04d63059f5fce180740140f5478.

## Delivered in this change

- Added the learner experience rulebook and linked it from AGENTS.md.
- Added shared reading, navigation, focus, light-mode and neon styling. Applied it to the hub, Calculus, Statistics, Linear Algebra, Probability Humanities, and the Mathematics and Computer Science directories. The Mathematics directory now shows available courses while retaining future subjects in the internal taxonomy. Shared Studies surfaces using the common components also receive the scoped styles.
- Simplified Calculus lesson browsing and previous/next navigation. Only published lessons are shown.
- Simplified Statistics chapter navigation and removed registry language from its learner pages.
- Updated Linear Algebra and Probability to start with the first unfinished lesson after saved progress loads, while retaining direct links and route selection. Grouped lesson navigation and optional progress, route and course-structure controls.
- Reduced Humanities browsing clutter and moved internal design-system links out of the hub.

## Validation

The focused learner-flow tests pass with node --test shared/studies/learner-flow.test.mjs. Full application builds, visual review and deployment require the PR checks and a review of the rendered screens. No user data or generated exports were edited.

## Next action

Review the PR's exact-head checks and inspect desktop, mobile, dark and light views. Check the first visit, a saved-progress visit, direct lesson links, chapter navigation and keyboard focus. Extend the same review to remaining discipline-specific interfaces. Metallurgy's protected visual design remains unchanged.
