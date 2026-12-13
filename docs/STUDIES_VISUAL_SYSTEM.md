# Studies visual system: Neon Nocturne

All Limitless **Studies & Disciplines** should share one visual language: a futuristic, neon-lit cyberpunk research interface. The subject may have its own accent variation, but the interaction patterns, contrast and layout grammar should remain recognisably part of the same system. Existing manually curated designs are protected: never apply a blanket reskin unless the result is demonstrably better and has been checked against the current production design.

## Canonical implementation

- Shared stylesheet: `shared/studies/neon-cyberpunk.css`.
- Import it after each app's base/global styles, or link it after `theme.css` on a plain HTML discipline page.
- Add `study-neon` to the discipline page's body class. The home dashboard uses `study-neon-hub`.
- **Protected exception — Metallurgy:** its manually curated blue engineering visual system is intentionally left untouched. Do not import this stylesheet into `metallurgy-source/app/layout.tsx` or add `study-neon` there unless a side-by-side visual review demonstrates a clear improvement and regression checks pass. Its existing `globals.css` is the source of truth.
- The global theme preference remains authoritative. Neon Nocturne is the dark-mode signature; existing light mode remains available and must remain readable.
- Do not duplicate the shared tokens or paste one-off copies of these rules into discipline stylesheets.

## Visual direction

- **Environment:** near-black midnight/navy surfaces with restrained cyan illumination, magenta/violet secondary light, subtle grid or orbital geometry, and layered translucent panels.
- **Hierarchy:** clear hero identity, compact uppercase technical labels, strong section headings, readable body copy, and predictable navigation.
- **Panels:** dark glass surfaces, thin neon edge lines, soft depth, restrained glow. Glow communicates focus or hierarchy; it must not obscure text.
- **Interactive states:** visible hover, active, selected, disabled and keyboard-focus states. Use cyan as the primary interaction signal and magenta/violet as secondary accents.
- **Typography:** modern sans-serif for interface and body copy; display type may vary by discipline, but formulas and long-form content must prioritise legibility.
- **Subject identity:** use icons, diagrams, data visualisations and accent details that fit the discipline. Do not make every section look like a reskin of the same subject.
- **Responsive layout:** design mobile-first; preserve navigation, topic search, tables, equations and controls without horizontal page overflow.
- **Motion:** short, purposeful transitions only. Respect `prefers-reduced-motion`; never use flashing, strobing or high-frequency effects.

## Non-negotiable quality rules

1. Keep body text and important controls high contrast. Neon is an accent, not the main text colour.
2. Do not sacrifice content density, study ergonomics, accessibility, printability or performance for decoration.
3. Avoid constant animation, heavy blur on large regions, excessive shadows, illegible thin fonts, and decorative elements behind equations.
4. Preserve all existing study functionality, progress data, routing, search, keyboard controls and theme toggles during visual work.
5. Reuse semantic shared components and tokens. Add a new shared token or component rather than introducing another isolated design system.
6. New disciplines must import the shared stylesheet and add `study-neon`; add their route to the integration check if they are standalone pages.

## Progress access pattern

Keep landing pages focused on the subject and the next learning action. Do not place a full-width progress dashboard directly beneath the hero by default. Expose it through a compact, keyboard-accessible **Study progress** disclosure near the hero; the summary stays collapsed until requested. Preserve the discipline's existing read-only progress calculations and storage ownership inside the disclosure. Apply this pattern to every Studies landing page, including future disciplines. Metallurgy's manually curated visual system remains protected; this interaction change does not justify importing the shared neon stylesheet or changing its course UI.

## Subject accent guidance

Use the common cyan base, then choose one restrained secondary accent per discipline: violet for mathematical abstraction, magenta for strategic interaction, electric blue for engineering/data, or green for systems and markets. Keep the shared midnight surfaces and interaction states consistent. Never hard-code a unique palette that breaks the family resemblance.

## Adding a new discipline

1. Build the content and navigation structure using the existing Studies patterns.
2. Import/link `shared/studies/neon-cyberpunk.css` after the page's base styles.
3. Add `study-neon` to the body class.
4. Use the existing shared variables and components; add subject-specific accents only as small overrides.
5. Check dark and light modes, keyboard focus, mobile layout, reduced motion, equations/tables and long titles.
6. Compare against the existing production UI at desktop and mobile sizes. If the new treatment is not clearly better, preserve the existing design rather than forcing consistency.
7. Run the relevant build and regression checks before merging.

