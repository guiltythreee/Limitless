# Studies visual system: Neon Nocturne

All Limitless **Studies & Disciplines** should share one visual language: a futuristic, neon-lit cyberpunk research interface. The subject may have its own accent variation, but the interaction patterns, contrast and layout grammar should remain recognisably part of the same system. Existing manually curated designs are protected: never apply a blanket reskin unless the result is demonstrably better and has been checked against the current production design.

## Canonical implementation

- **Live reference and component gallery:** `studies-design-system/` (open `/studies-design-system/` on the deployed site).
- **Design tokens:** `shared/studies/tokens.css`.
- **Reusable structural components:** `shared/studies/components.css` (imports the token file).
- **Existing Neon Nocturne compatibility layer:** `shared/studies/neon-cyberpunk.css`. This currently styles legacy discipline markup and should not be treated as a substitute for reusable components.
- New interfaces should import `shared/studies/components.css` after base styles, use the `study-ui` scope and build with the documented `study-*` classes.
- Existing disciplines should be migrated incrementally, one surface at a time. Do not replace their page structure or local styles wholesale. The legacy `study-neon` opt-in remains supported during migration.
- The home dashboard uses `study-neon-hub`; it is not a discipline template.
- **Protected exception — Metallurgy:** its manually curated blue engineering visual system is intentionally left untouched. Do not import this stylesheet into `metallurgy-source/app/layout.tsx` or add `study-neon` there unless a side-by-side visual review demonstrates a clear improvement and regression checks pass. Its existing `globals.css` is the source of truth.
- The global theme preference remains authoritative. Neon Nocturne is the dark-mode signature; existing light mode remains available and must remain readable.
- Do not duplicate the shared tokens or paste one-off copies of these rules into discipline stylesheets.

## Visual direction

- **Environment:** near-black midnight/navy surfaces with restrained cyan illumination, magenta/violet secondary light, subtle grid or orbital geometry, and layered translucent panels.
- **Hierarchy:** clear hero identity, compact uppercase technical labels, strong section headings, readable body copy, and predictable navigation.
- **Panels:** dark glass surfaces, thin neon edge lines, soft depth, restrained glow. Glow communicates focus or hierarchy; it must not obscure text.
- **Interactive states:** visible hover, active, selected, disabled and keyboard-focus states. Use cyan as the primary interaction signal and magenta/violet as secondary accents.
- **Typography:** modern sans-serif for interface chrome, navigation, controls and metadata. Long-form theory, explanations, worked examples and solutions use the system serif reading stack defined in `docs/ACADEMIC_CONTENT_TYPOGRAPHY_STANDARD.md`; formulas continue through the existing mathematical renderer. Display type may vary by discipline, but all reading content must prioritise legibility.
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

1. Start with the live gallery at `studies-design-system/` and select the closest page pattern.
2. Import `shared/studies/components.css` after the discipline's base styles. It imports the canonical tokens.
3. Use `study-ui` on the application root and the shared structural classes: `study-topbar`, `study-layout`, `study-sidebar`, `study-main`, `study-hero`, `study-section`, `study-grid`, `study-card`, `study-button`, `study-tabs`, `study-field`, `study-table`, `study-callout` and `study-progress`.
4. Use the CSS variables in `tokens.css`; do not copy colour, spacing, radius or shadow values into a new local design system.
5. Add a restrained subject accent by overriding only `--study-accent`, `--study-accent-secondary` and, where necessary, `--study-accent-tertiary` on the discipline root.
6. Check dark and light modes, keyboard focus, mobile layout, reduced motion, equations/tables and long titles.
7. Compare against the live gallery and the existing production UI at desktop and mobile sizes. If the new treatment is not clearly better, preserve the existing design rather than forcing consistency.
8. Run `node scripts/test-studies-visual-system.mjs` and `node scripts/test-studies-design-system.mjs`, plus the discipline's own build and regression checks before merging.

## Migration policy

The gallery is the design reference; the shared token and component files are the implementation contract. Existing pages are not automatically converted merely by importing the stylesheet. Migrate page structure deliberately, verify all routes and interactions, and preserve local functionality. Metallurgy is excluded until the owner explicitly approves a side-by-side redesign.



## Site-wide visual quality and theme parity

The site-wide [Visual Development Standard](VISUAL_DEVELOPMENT_STANDARD.md) applies to Studies alongside this Neon Nocturne guide. The current [Visual Development Project](VISUAL_DEVELOPMENT_PROJECT.md) records the shared light/dark audit and staged work. Neon Nocturne remains the dark-mode signature; the light palette is a first-class alternative, not a reduced-contrast translation. Both modes must meet the documented text and non-text contrast thresholds. Prefer shared semantic roles and the existing Studies tokens/components over new local palettes. Keep the manually curated Metallurgy design protected and require side-by-side evidence before changing it.
