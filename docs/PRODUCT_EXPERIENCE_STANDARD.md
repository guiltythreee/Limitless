# Limitless Product Experience Standard

**Status: mandatory product acceptance standard for every section, feature, tool, and AI-agent implementation.**

## Core principle

**The user should experience the intended outcome, not read an explanation of the plan for that outcome.**

Architecture, curriculum maps, design rationale, feature matrices, internal taxonomies, implementation plans, and roadmaps exist to guide development. They are not default user-facing content. Do not move them into the product as a substitute for the real feature.

A section is not complete merely because it has a landing page, polished cards, descriptive headings, an introductory essay, a list of promised capabilities, or external resource links. It must contain the substance that makes its purpose useful.

## 1. Define the user outcome

Before implementation, state internally:
- What is the user trying to do, learn, decide, create, practise, or understand?
- What can the user actually do inside this product?
- What substantive material or capability enables that action?
- What useful result, feedback, progress signal, or artifact does the user receive?

Use this to design the user journey. Do not publish internal design notes as user-facing copy.

## 2. Build the actual experience

Choose the implementation that fits the purpose. It may be:
- A working tool, editor, viewer, calculator, or dashboard with meaningful functionality.
- An exercise, problem set, interactive example, simulation, or experiment.
- A guided workflow with useful decisions, feedback, and a completed result.
- A genuinely substantive lesson, reference, worked example, or curated reading experience.
- A combination of these.

Do not add interaction for its own sake. A well-written, well-structured lesson is valid when the intended activity is learning through reading. A decorative button, empty chart, disabled control, or superficial quiz is not a substitute for meaningful functionality.

For curriculum and assessment work, the [Curriculum Design Standard](CURRICULUM_DESIGN_STANDARD.md) is also mandatory. It defines canonical subject coverage, the required theory/illustration/example/practice package, and the independent core problem path. A learner must be able to acquire the intended skill from the curriculum itself; optional insight-heavy challenges must not be used as hidden progression gates. A curriculum PR must show framework-to-content decisions, outcome-to-teaching-and-assessment traceability, independent Core-problem solvability review and the relevant automated checks. Referencing a framework without demonstrating its application is insufficient.

## 3. Keep explanations subordinate to use

- Put the next useful action or substantive content ahead of lengthy explanations of what the section is.
- Explain concepts where they are needed, with examples and progressive disclosure.
- Remove implementation language, internal planning language, and generic descriptions of intended capabilities from learner-facing pages.
- Do not force users to read a section's architecture, curriculum taxonomy, or design philosophy before they can use it.
- Keep onboarding short and actionable. Give the user a way to begin immediately.
- Provide optional deeper explanations when they materially improve understanding.

### Cognitive load and progressive disclosure

For a task with a natural sequence, the default view should make the current focus and next useful action obvious before presenting the full system around it.

- Prefer one dominant next action. Keep alternatives, parallel pathways and secondary links visually subordinate.
- Do not show the entire curriculum, every resource, all settings, status panels and project ideas on the first screen when the user only needs the next step.
- Reveal deeper explanations, worked examples, references, advanced controls and alternate routes when requested or when they become relevant.
- Avoid repeating the same navigation or explanation in the header, sidebar, body and footer. Keep one canonical place for each choice.
- Group options by the user's immediate task, not by internal architecture or the team's content inventory.
- Show progress only when it measures a real user action. Never imply lesson completion or mastery from mere visits or practice attempts.
- Use a cold-start check: can a first-time user answer "What should I do now?" and begin without scanning multiple cards, lists or menus?

The objective is not to remove useful depth. It is to keep depth available without forcing every learner to process it at once.

## 4. Acceptance checklist

A substantive user-facing change is ready only when the applicable checks pass:

1. **Outcome is concrete:** a user can tell what useful task or learning goal is supported.
2. **The experience exists:** the actual content, tool, exercise, simulation, workflow, or artifact is present and usable.
3. **Entry is obvious:** a first-time user can begin without reading a lengthy description of the feature.
4. **The core path works:** the user can complete a meaningful task rather than merely browse a feature summary.
5. **Feedback is useful:** results, progress, validation, or next steps appear when the task calls for them.
6. **Content is substantive:** no placeholder prose, empty states presented as completion, or resource-link-only shells.
7. **Interface supports use:** responsive layout, accessibility, keyboard use, readable density, and error/empty states are handled as relevant.
8. **Evidence exists:** automated tests and direct interaction checks cover the intended user journey. State anything that could not be verified.
9. **Cognitive load is managed:** the initial view exposes the current task and one primary next action; secondary detail and alternatives are available progressively rather than presented all at once.

For a documentation-only or backend-only change, explicitly state which user capability it enables and why direct UI checks do not apply to that PR.

## 5. Review the page from the user's perspective

When reviewing a section, ignore its architecture document and ask:
- Can I begin the actual task immediately?
- Am I doing the thing this section promises, or just reading about the thing?
- Does the interface provide the real material and tools required?
- Does each explanation help me act, or is it merely describing the development team's intentions?
- What useful outcome do I leave with?

If the page mainly explains what it intends to teach or provide, it is a specification disguised as a product. Rework it.

## 6. Examples of the distinction

| Intended purpose | Description instead of experience | Experience that fulfils the purpose |
| --- | --- | --- |
| Game Theory | A page listing Nash equilibrium, extensive-form games, and mechanism design as topics | Actual strategic games, payoff matrices, decision changes, outcome comparisons, worked examples, and exercises |
| Quant Trading | A roadmap listing probability, stochastic processes, and backtesting | Usable datasets or simulations, strategy construction, backtests, risk analysis, and interpretable results |
| Competitive Programming | Advice about problem-solving and a list of features | Problems to solve, working submissions or solution workflows, useful mistake classification, revision, and progress feedback |
| Bookkeys / Lectern | An explanation of how reading and chapter splitting should work | Working import, chapter navigation, reader, annotations, study flow, and revision capabilities |

These examples are illustrative, not a requirement to turn every section into a simulator.

## 7. How this interacts with engineering plans

Keep architecture and implementation planning in internal documents, issues, PR descriptions, and agent context. Translate each plan into user outcomes, interaction flows, real content, and testable acceptance criteria before implementation. Do not simply paste plan text into the interface.

A requested planning deliverable is legitimate in its own right; it must simply remain clearly distinguished from a shipped product experience.

## Intuitive use and developer information

Every feature must be understandable from the interface itself. Give controls familiar labels, show the current state and the next useful action, and provide feedback and recovery when an action fails. Check first use and returning use without requiring a developer explanation. Keep essential instructions close to the action.

Keep developer plans, implementation details, registries, internal status, architecture, acceptance criteria and coverage evidence in developer materials. Do not render them as learner content. User-facing explanations should help people complete their task.

## Preserve upcoming mathematics topics

Keep upcoming mathematics topics in the course catalogue and topic navigation even when their lessons are empty. Clearly label them as upcoming and offer a useful way back to available lessons. Do not claim they are complete or make unavailable lessons appear ready to start. Preserve topic identifiers, links and saved progress. Simplifying the interface must not remove the planned topic structure.

## Visual quality in both themes

Every feature should use the shared visual system where applicable. Provide readable text, clear hierarchy, visible focus and distinguishable controls in both light and dark themes. Use consistent typography for navigation, headings, reading text and mathematical notation. Check narrow screens, zoom and long content. Extend shared tokens and components when a recurring need appears. Keep assets and styles available locally so the product works without external font services, scripts or style sheets.
