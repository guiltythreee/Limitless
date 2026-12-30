# Limitless visual development standard

This standard applies to site-wide UI, shared components, standalone workspaces and Studies & Disciplines. It complements `docs/STUDIES_VISUAL_SYSTEM.md`, which remains authoritative for the Neon Nocturne identity and Studies-specific component architecture.

## Design foundations

- Define semantic roles before choosing component colours: page background, surface, raised surface, primary text, secondary text, subtle text, border, accent, accent foreground, focus, success, warning and danger.
- Store palette values centrally. Components consume roles; they do not decide theme colours independently.
- Keep theme selection authoritative and consistent. Support the global `data-theme` preference and the explicit Studies theme where it is already used.
- Use system font stacks by default. Do not add a hosted font dependency for visual polish.
- Keep a consistent spacing/radius scale and responsive content widths. Prefer existing tokens over arbitrary values.
- Use elevation, blur, gradients and glow sparingly. They must not weaken contrast, obscure content or create unnecessary rendering work.

## Colour and readability

- WCAG 2.2 AA: text contrast >= 4.5:1 for normal text and >= 3:1 for large text.
- Meaningful UI component boundaries, states and graphical objects: >= 3:1 against adjacent colours.
- Do not use colour alone to convey status; pair it with text, shape, iconography or another cue.
- Text over artwork requires a stable overlay or surface whose contrast is verified at the actual rendered location. Text shadows are not a substitute.
- Disabled controls may be exempt from some WCAG contrast requirements, but must remain distinguishable and understandable; do not use opacity as a blanket solution for secondary information.
- Body and reading copy should be at least 16 CSS px with line-height 1.6–1.8. Keep line length around 60–72 characters. Metadata may be smaller only when supplementary.

## Academic reading typography

Long-form learner-facing content follows [the Academic Content Typography Standard](ACADEMIC_CONTENT_TYPOGRAPHY_STANDARD.md): use a readable system serif stack for theory, explanations, worked examples and solutions; retain sans-serif typography for interface chrome, navigation, controls and metadata; use the existing mathematical renderer for equations; and preserve clear hierarchy and generous vertical rhythm. This is a content-layer typography rule, not permission for a blanket visual reskin. Subject palettes, layouts, theme tokens and protected visual identities remain intact.

## Components and interaction

- Define default, hover, active, selected, disabled, error, success and focus states where applicable.
- Keyboard focus must be clearly visible and must not be clipped. Support forced-colour mode.
- Inputs need readable value text, placeholder, labels, borders, selection and validation states in both themes.
- Use consistent button hierarchy and contrast between button surface and label.
- Icons and status indicators need sufficient contrast and must not be the sole source of meaning.
- Preserve semantic HTML, accessible names, keyboard operation and touch target usability.

## Layout, content and motion

- Preserve the task-first hierarchy and progressive disclosure required by the Product Experience Standard.
- Maintain comfortable reading measure and vertical rhythm; do not use dense uppercase microcopy for essential instructions.
- Mobile layouts must avoid page-wide horizontal scrolling. Wide tables and equations may scroll within their own labelled region.
- Test long titles, dense content, empty/error states, saved-progress states and 200% zoom.
- Respect `prefers-reduced-motion`; never use flashing or continuous decorative motion behind reading content.
- Maintain subject identity. Do not apply a blanket reskin to protected or manually curated designs without side-by-side review.

## Theme acceptance

A component is not theme-complete until it has been checked in both themes. Review actual rendered foreground/background pairs, not only CSS declarations. Record viewport, state and route. Automated palette tests are a guardrail, not a substitute for browser inspection.

## References

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) — normative accessibility criteria.
- [W3C contrast minimum](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum) — text contrast rationale and thresholds.
- [W3C non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast) — component and graphical contrast.
- [Norton Design System foundations](https://wwnorton.github.io/design-system/docs/foundations/) — tokens, colour, typography and accessibility as shared foundations.
- [USWDS spacing guidance](https://design.cms.gov/foundation/spacing/) — consistent spacing tokens.

## Continuous enforcement

The visual standard is checked on every pull request that changes CSS/SCSS:

- New component colours must use an existing semantic CSS custom property (for example `var(--ll-ink)`, `var(--ll-surface)`, or an approved subject token such as `var(--study-neon-cyan)`). Palette literals belong in the shared foundation, not individual components.
- New text declarations must not fall below 12 CSS px. Reading copy should follow the 16px standard above; smaller text is reserved for genuinely supplementary metadata.
- Do not remove focus outlines with `outline: none` / `outline: 0`.
- Avoid broad `transition: all`; specify the properties that actually change.
- A deliberate brand/subject exception must have a nearby CSS comment in the form `/* visual-exception: reason */`. Exceptions are visible in review and should be rare.
- The gate analyses added authored CSS/SCSS lines in the pull-request diff, so it does not force an unrelated cleanup of legacy styles. Generated deployment output under `probability/`, `logical-reasoning/`, `statistics/`, `linear-algebra/` and `metallurgy/` is excluded because compiled/minified CSS is not the authored source of styling; source styles remain checked.
- The executable policy lives in `scripts/check-visual-guidelines.mjs`, its rule tests in `scripts/test-visual-guidelines.mjs`, and the pull-request workflow in `.github/workflows/visual-guidelines.yml`.

This is an automated baseline, not a claim that visual quality can be reduced to static lint. Reviewers must still check both themes, responsive states, focus, actual rendered contrast and subject identity. The check must be made a required status check in repository branch protection if merges are to be technically blocked when it fails.

