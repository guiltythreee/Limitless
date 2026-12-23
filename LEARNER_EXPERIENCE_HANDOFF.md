# Learner experience handoff

Current integration base: d866f5533b836698db2d60510d779cc4367af814.

## Delivered in this change

- Added the learner experience rulebook and linked it from AGENTS.md.
- Added shared reading, navigation, focus, light-mode and neon styling. Applied it to the hub, Calculus, Statistics, Linear Algebra, Probability, Logical Reasoning and Humanities, and the Mathematics and Computer Science directories. The Mathematics directory now shows available courses while retaining future subjects in the internal taxonomy. Shared Studies surfaces using the common components also receive the scoped styles.
- Simplified Calculus lesson browsing and previous/next navigation. Only published lessons are shown.
- Simplified Statistics chapter navigation and removed registry language from its learner pages.
- Updated Linear Algebra and Probability to start with the first unfinished lesson after saved progress loads, while retaining direct links and route selection. Grouped lesson navigation and optional progress, route and course-structure controls.
- Replaced unlinked course-structure cards with an outline of actual published lessons in Probability, Linear Algebra and Logical Reasoning. Added browser checks that select a lesson from another stage. Empty stages are omitted.
- Collapsed lesson browsing in Guesstimation, Combinatorics and Game Theory, preserving access and updating offline browser checks.
- Reduced Humanities browsing clutter and moved internal design-system links out of the hub.

## Validation

The focused learner-flow tests pass with node --test shared/studies/learner-flow.test.mjs. Full application builds, visual review and deployment require the PR checks and a review of the rendered screens. No user data or generated exports were edited.

## Next action

Review the PR's exact-head checks and inspect desktop, mobile, dark and light views. Check the first visit, a saved-progress visit, direct lesson links, chapter navigation and keyboard focus. Extend the same review to remaining discipline-specific interfaces. Metallurgy's protected visual design remains unchanged.
