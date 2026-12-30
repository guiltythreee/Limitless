# Academic content typography standard

**Status:** Mandatory for all new and revised learner-facing long-form content across Limitless.

## Purpose

Make Limitless theory, explanations, worked examples and solutions read like carefully typeset academic textbooks while preserving each subject's established visual identity. Typography should improve comprehension and mathematical legibility, not decorate or fragment the page.

## Type system

- **Reading prose:** use a readable system serif stack: `"Iowan Old Style", "Palatino Linotype", "Book Antiqua", Georgia, "Times New Roman", serif`. Do not require a hosted font or network request.
- **Mathematics:** use the subject's existing KaTeX/MathJax or other canonical mathematical renderer. Prefer STIX Two Math when it is already available; retain robust math-font fallbacks. Do not replace mathematical typesetting with ordinary text glyphs or screenshots.
- **Interface chrome:** keep navigation, buttons, inputs, tabs, metadata, status labels and compact technical controls in the existing sans-serif UI stack.
- **Code and literal technical syntax:** use the existing monospace stack.
- **Headings:** use a refined serif hierarchy for lesson/section/subsection titles. Small caps or uppercase may be used sparingly for short section labels, never for paragraphs or essential instructions.

## Reading rhythm and hierarchy

- Keep body text at least 16 CSS px; target 16–18 px where the layout allows.
- Use line-height 1.6–1.8 and a comfortable measure of approximately 60–72 characters.
- Give paragraphs, lists, headings and displayed equations deliberate, consistent vertical spacing. Avoid cramped blocks and excessively wide lines.
- Distinguish the problem statement, assumptions, derivation, intermediate reasoning, final result and verification through semantic structure and typography—not arbitrary decoration.
- Use restrained subject accents for important quantities, variable definitions and key results. Maintain readable contrast in both themes.
- Use proper subscripts, superscripts, symbols, units, signs and spacing through the mathematical renderer.

## Equations and callouts

- Let routine equations sit naturally within the explanation or on a clean display line.
- Do **not** put every equation, line of algebra or sentence into a separate card or highlighted box.
- Reserve callouts for semantically important material: definitions, theorems, assumptions, warnings, key results or a genuinely useful worked-example boundary.
- Keep multi-line derivations aligned and readable; allow horizontal scrolling inside the equation region on narrow screens rather than causing page-wide overflow.
- Never rely on colour alone to identify a final answer or important condition.

## Worked examples and solutions

Use a predictable sequence where appropriate:
1. State the problem and all relevant givens.
2. Identify assumptions and the governing principle.
3. Show the derivation in logically ordered steps.
4. Explain why each transformation or equation follows.
5. State the result with units and appropriate precision.
6. Include a concise dimensional, limiting-case or consistency check when it adds value.

Do not force every example into a rigid numbered template when the mathematics calls for a proof, derivation, comparison or conceptual explanation. Keep the reasoning complete and the prose precise.

## Subject identity and accessibility

- This is a reading-layer typography standard, **not** a blanket reskin. Preserve each subject's palette, background, components, navigation, interaction patterns and protected visual identity.
- Use semantic theme tokens for colour; do not introduce local hard-coded palette values.
- Verify normal text contrast, keyboard focus, responsive wrapping, equations, tables and 200% zoom in both light and dark themes.
- Do not use decorative rules, glow, gradients or boxed treatments behind dense mathematical content.
- Prefer system fonts and existing renderers; do not add a font dependency solely for appearance.

## Application

Apply this standard to every new or substantially revised learner-facing theory passage, worked example, solution, formula explanation, course note and linked explanation rendered within Limitless. When editing existing content, improve typography and structure without silently changing the mathematical meaning, assumptions, terminology or answer. Subject-matter correctness remains governed by the relevant curriculum and authoring standards.
