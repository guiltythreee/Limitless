# Learner experience rulebook

## Purpose

A learner opens a study section to read, practise and continue. Keep the course design, coverage evidence, authoring status and implementation details in developer tools and documentation. A short learner-facing description of the route is useful. A registry or roadmap is not a lesson.

This rulebook applies to every study surface, including STEM, humanities and future philosophy courses. Preserve each discipline's distinctive examples, notation and methods.

## One action at a time

- Show the current lesson and its purpose first. Offer one clear next action, with previous and next navigation where the course has a sequence.
- Show a short route summary and current position when useful. Keep the full chapter list in a labelled, keyboard-accessible disclosure or a compact sidebar. Group topics by meaningful stages and expand the current group.
- Default to the next appropriate lesson using existing progress. Respect direct links, chosen pathways and manual selection. Never silently mark work complete.
- Offer optional paths, filters, detailed progress, settings and topic indexes on demand. Keep them discoverable. Do not remove access to existing content or saved work to simplify the first view.
- Avoid presenting multiple new lessons, full problem banks, analytics and planning dashboards simultaneously. Start with one lesson or question, then reveal the next step. Allow deliberate browsing and review.
- Use familiar labels such as Learn, Examples, Practice, Test and Progress. Prefer a small set of primary modes. Place less-used tools in a clearly named secondary area. Do not use counts or status badges unless they help the learner decide.

## Plan pacing

- Give each session one main learning objective and one current lesson. Present its prerequisites just in time.
- Group closely related lessons into short stages, often three to six lessons. Adjust the size to the difficulty and dependencies. A difficult proof or source analysis may fill a session on its own.
- Show the current stage and the immediate next step. Keep the full plan available on request. Offer a small preview of upcoming lessons only when it helps the learner choose.
- Sequence practice after the explanation it depends on. Revisit earlier ideas deliberately, with a short reason when the connection is not obvious.
- Use existing progress to suggest a next step. Let learners browse, revisit and change routes without losing their record.

## Readable study text

- Use a comfortable reading measure around 60–72 characters, a body size of at least 16 CSS pixels and generous line spacing around 1.6–1.8. Allow zoom and user text settings.
- Use descriptive headings, short paragraphs and meaningful examples. Break up long derivations into connected steps with explanations of why each step follows. Define notation and unfamiliar terms on first use.
- Keep diagrams and equations near the passage they explain. Allow wide mathematics and tables to scroll within their own region. Preserve accessible descriptions and mathematical semantics.
- Keep the substance and reasoning intact. Avoid hiding essential explanations behind optional disclosures. Put hints, solutions, enrichment and further reading behind clear controls when appropriate.
- Avoid dense uppercase labels, decorative badges and nested panels in reading areas. Use whitespace and headings for hierarchy.

## Keep development work in the background

- Never show internal coverage ledgers, draft names, registry connection messages, acceptance criteria, publication pipelines or implementation status as learner copy.
- Translate useful course structure into learning goals, plain-language stages and next steps. Display only published material and do not promise unavailable lessons.
- Keep author-facing metadata in source files, review documents and developer tools. A learner-facing topic map should help select a lesson and link to real content.
- Explain empty states in terms of available learner actions. Report technical faults clearly when they prevent an action, with a useful recovery option.

## Visual system

- Reuse the shared Studies tokens and components. In dark mode, use midnight surfaces, cyan for active controls and restrained violet or magenta accents. Reserve glow for focus and active navigation.
- Keep text and formulas high contrast. Never place animated patterns behind text. Preserve light mode, visible focus, reduced motion and forced-colour usability.
- Arrange navigation by scope. Global destinations belong in the header, course modes beside the course title and lesson actions near the lesson. Avoid repeating the same navigation in multiple panels.
- On narrow screens, stack controls, use a disclosure for the topic list and keep touch targets comfortably sized. Do not cause page-wide horizontal scrolling.
- Preserve working links, progress, local storage and theme preferences. Protected discipline designs require a side-by-side review before a full redesign.

## Author and review checklist

1. Identify the learner's current task, the primary action and the minimum context needed.
2. Inspect the first view with no saved progress and with existing progress. Follow a direct lesson link and move forward and back.
3. Check the longest title, a long derivation, a wide table, keyboard navigation, 200% zoom, mobile width, light and dark modes.
4. Verify optional content remains reachable, current position is clear and saved progress is unchanged.
5. Read actual rendered copy for internal planning language. Check that examples and practice support the lesson.
6. Record the surfaces tested and any exceptions. Automated markup checks support review and cannot establish readability by themselves.

Reference points include the [W3C visual presentation guidance](https://www.w3.org/WAI/WCAG20/Understanding/visual-presentation.html) and [the Studies visual system](STUDIES_VISUAL_SYSTEM.md). The measures above are project defaults and should accommodate individual reading needs.
