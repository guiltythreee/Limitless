# Limitless visual development project

**Status:** foundation PR #1526, Statistics/Quant Trading adoption PR #1528, generated-export policy correction PR #1539, and all five generated academic exports (#1532–#1535 and #1537) are merged. The #1528 96-case browser audit and exact-head export/browser checks passed. Probability PR #1535 was approved and merged; Cloudflare deployment #2906 completed successfully and production route/browser/search checks passed.
**Base:** verified mainline `dca5f2dfc11fff0473f5be21cf7e45085b3484c5`.
**Merged follow-up:** PR #1528 / `feat/visual-adopt-statistics-quant-trading-20261225`; passing source backup: `backup/visual-adoption-clean-mainline-96case-passing-20261225`. Original source work remains preserved in the old #1505 branch; #1505 is closed as superseded.
**Scope:** site-wide visual quality in both light and dark themes. This is a developer project record, not learner-facing copy.

## Outcome

Every major Limitless surface should remain visually coherent and readable in either theme, at desktop and mobile widths, without losing its established identity, content, navigation, saved progress or functionality.

The project covers semantic colour roles, typography, reading measure, spacing, surfaces, borders, icons, focus and interaction states, responsive layouts, motion, background artwork and contrast. Dark and light are peer-supported themes; neither is a patch layer for the other.

## Existing guidance and recovered work

- `docs/STUDIES_VISUAL_SYSTEM.md` is the canonical Neon Nocturne guide for Studies & Disciplines. It protects the manually curated Metallurgy visual system and calls for incremental migration.
- `docs/LEARNER_EXPERIENCE_RULEBOOK.md` defines study reading ergonomics, navigation, reduced motion, focus and responsive checks.
- `docs/PRODUCT_EXPERIENCE_STANDARD.md` defines the overall user-outcome and accessibility acceptance gate.
- Draft PR [#1406](https://github.com/guiltythreee/Limitless/pull/1406) supplied the first shared site-wide foundation. Its stale branch was not merged; its inspected changes were recovered and reconciled into #1499, then consolidated into current [PR #1505](https://github.com/guiltythreee/Limitless/pull/1505).
- Draft PR [#1399](https://github.com/guiltythreee/Limitless/pull/1399) supplied the separate visual-policy gate and contributor guidance. Its unique docs, tests and workflow were selectively reused in #1505 rather than merging the old branch wholesale.
- Older Studies typography and Guided Studies work remains separate; retain compatible guidance without creating a second Studies component system.
- The existing Studies gallery at `studies-design-system/` and shared files `shared/studies/tokens.css`, `shared/studies/components.css` and `shared/studies/neon-cyberpunk.css` remain canonical. Do not create a second Studies component system.

## Audit — light theme

Findings below distinguish directly observed source conditions from rendered defects that still require browser verification.

| Priority | Finding | Source evidence | Root cause / consequence |
|---|---|---|---|
| High | Theme-specific colours are embedded in component CSS | `home-dashboard.css`, `competition/competition.css`, `competition/competition-dashboard.css`, `mathematics/mathematics.css` | Each new component needs bespoke light overrides; missed overrides retain dark foregrounds or backgrounds. |
| High | Home dashboard theme coverage was split across legacy light overrides and local component colours | `index.html`, `home-dashboard.css`, `shared/studies/neon-cyberpunk.css` | The root dashboard combined layered light overrides, translucent surfaces and independently styled cards/metadata. The shared adapter now maps the welcome banner, dashboard panels, search, controls, cards and copy to semantic roles; supporting text sizes have been increased. Rendered checks are being added to the existing browser acceptance workflow. |
| High | Studies legacy theme coverage is split | `shared/studies/tokens.css` has a light palette; `neon-cyberpunk.css` primarily scopes its compatibility styling to non-light mode | Token support and actual legacy component coverage are not the same thing; old markup can retain unadapted local colours. |
| High | Homepage has accumulated multiple light override layers | `home-dashboard.css` has an initial light block and a later high-contrast light block | Cascade order becomes the hidden source of truth; fixes can be duplicated or overridden. |
| Medium | Transparent panels and artwork are mixed | `theme.css`, `hub-theme.css`, homepage and feature-card styles | Text contrast changes with the image region behind it instead of being guaranteed by a stable surface. |
| Medium | Small metadata and placeholder text use many unrelated values | Home, Competition and Studies CSS | No shared role distinguishes readable secondary text from decorative/dim metadata. |

## Audit — dark theme

| Priority | Finding | Source evidence | Root cause / consequence |
|---|---|---|---|
| High | Text legibility partly depends on artwork overlays and shadows | `theme.css` background art, `body::after`, title/description shadows | Contrast varies by image and viewport; shadows can blur glyph edges and do not replace a stable reading surface. |
| High | Border contrast can fall below 3:1 on raised dark surfaces | The initial shared dark line `#536d86` measured 2.70:1 against `#172a40`; corrected to `#627c95` (3.35:1). The test now checks both base and raised surfaces. | Shared border role was chosen against the base panel only, not the full surface scale. |
| High | Legacy Studies has translucent borders and dim-text roles | `shared/studies/neon-cyberpunk.css`: `--study-neon-line`, `--study-neon-dim`; `shared/studies/tokens.css`: `--study-border` | Fine borders and secondary labels can disappear on dark glass panels, especially at small sizes. |
| High | Legacy Neon Nocturne dark rules keyed only off the global theme attribute | `shared/studies/neon-cyberpunk.css` used `html:not([data-theme="light"])` across its dark component rules while Studies also supports explicit `data-study-theme` overrides | A page-level explicit light/dark selection could disagree with hard-coded legacy styling. Dark selectors now respect explicit `data-study-theme="dark"` and suppress dark rules for explicit light surfaces. |
| Medium | Dark colours are hard-coded independently in feature CSS | `home-dashboard.css`, `competition/competition.css`, `mathematics/mathematics.css` | Components drift in surface, muted-text and accent contrast; local fixes do not propagate. |
| Medium | Some controls declare their own colour scheme and styling | Competition inputs and component-local form rules | Theme changes can leave native controls, placeholders, focus and field backgrounds inconsistent. |
| Medium | Glow and blur are applied broadly in legacy Studies | `shared/studies/neon-cyberpunk.css` | Decorative effects can compete with reading text and increase rendering cost; active/focus glow loses semantic meaning. |
| Medium | Compact labels and status text are frequently 8–11px | Home, Competition and legacy Studies styles | Even when the colour ratio is acceptable, the small size and letter spacing reduce practical readability. Initial Home, Mathematics and Competition metadata sizing has been increased; the remaining long-tail labels still need route-level review. |
| High | Competition dashboard stylesheet loads after the first Competition stylesheet and overrides its local palette | `competition/index.html` loads `competition.css` before `competition-dashboard.css`; the latter resets `--comp-panel`, `--comp-border`, `--comp-muted` and page overlay | Adapting only `competition.css` did not reach the final computed styles. The later stylesheet now maps its own final cascade to shared roles, and its offline cache version is incremented. |

**Verification boundary:** these are code-level risks and traced causes. No claim is made that every listed component currently fails WCAG; rendered sampling and contrast measurement are required before assigning pass/fail to individual screens.

## Visual standard

1. Use semantic roles (page, surface, raised surface, primary ink, muted ink, subtle ink, border, accent, accent foreground, focus, status) instead of local theme-specific hex values.
2. Treat light and dark as first-class palettes. A component must not rely on an opposite-theme colour surviving by accident.
3. WCAG 2.2 AA baseline: normal text contrast at least 4.5:1; large text at least 3:1; meaningful control boundaries, states and graphical cues at least 3:1 against adjacent colours. Do not round a failing ratio upward.
4. Do not use transparency over arbitrary artwork as the only contrast mechanism for meaningful text. Keep artwork decorative and put reading content on a sufficiently stable surface.
5. Keep body/reading text at least 16 CSS px, with line-height around 1.6–1.8 and a comfortable measure near 60–72 characters. Small uppercase metadata is supplementary, never the only way to understand state.
6. Preserve distinctive visual identities: Neon Nocturne remains the Studies dark identity; Metallurgy stays protected; Competition and Mathematics retain subject accents while using shared semantic roles.
7. Focus must be visible for keyboard users; states must not rely on colour alone. Respect reduced motion and forced-colour settings.
8. Responsive checks include narrow mobile, 200% zoom, long titles, wide equations/tables and no page-level horizontal overflow.
9. Preserve routes, copy, content, IDs, progress, local storage, offline manifests and all functional interactions. Visual changes must not rewrite learner data.
10. Prefer a small shared foundation and incremental adapters over a blanket reskin or another parallel design system.

## Initial implementation

- Add `shared/visual/foundation.css` as the site-wide semantic role source, with explicit dark and light palette values and system font stacks.
- Import it from the global theme stylesheet and shared Studies tokens so the same roles are available to existing page families.
- Apply the shared semantic roles to Home, Mathematics, Competition and Studies reading/components while retaining their existing identity and layouts. The root Home dashboard now consumes shared semantic surfaces and readable text roles in both themes; Competition’s later-loaded dashboard stylesheet now consumes the shared palette as the final cascade.
- Add the imported stylesheet to Lectern and Competition offline asset manifests, update their cache versions, and extend offline-shell tests so the new CSS dependency is available after an offline launch.
- Add a deterministic contrast test for the foundation palette. This validates token pairs only; it does not replace rendered-page review.
- Extend this document and the existing product/Studies guidance with the visual acceptance rules.


## Ongoing compliance guard

A dedicated pull-request workflow, `.github/workflows/visual-guidelines.yml`, now runs when CSS/SCSS or the visual standard changes. The existing `.github/workflows/test-content-engine.yml` also runs the same policy tests and diff check for this PR, so the gate is exercised before the dedicated workflow is merged into `main`. It tests and inspects only newly added style declarations, avoiding a forced cleanup of unrelated legacy CSS. The analyzer rejects literal component colours unless a nearby `/* visual-exception: reason */` documents the exception, text below 12 CSS px, removed focus outlines and broad `transition: all`. It accepts shared global and subject-specific semantic custom properties. The policy tests live in `scripts/test-visual-guidelines.mjs`.

The standard is also referenced from `AGENTS.md`, so future contributors and agents are directed to it before UI work. This gives the project both a contributor rule and an automated PR check. The workflow is a CI check; repository branch protection must mark it as required to make it a hard merge blocker. It does not replace rendered browser review in both themes.

## Work sequence

1. **Foundation and standards:** semantic roles, measurable palette tests, repository guidance and a durable audit. Implemented in #1505; exact-head CI and strict rendered audit pending.
2. **Shared components:** Studies primitives and shared controls consume semantic roles; initial token and reading-role integration is implemented. Remaining controls and legacy markup need rendered review.
3. **Core surfaces:** shared-role adapters are added to Home, Mathematics, Competition and Studies. Strict browser acceptance must verify both themes and expose any remaining contrast or layout defects.
4. **Representative discipline pages:** Probability, Linear Algebra, Game Theory and core shared surfaces are covered by the foundation; Statistics and Quant Trading are the current adoption pass. Metallurgy receives a separate protected side-by-side review.
5. **Interactive tools and reading:** forms, tables, code/editor surfaces, charts, reader and long-form text.
6. **Acceptance:** browser checks for both themes, desktop/mobile, keyboard, 200% zoom, reduced motion, forced colours and exact routes; contrast measurements on representative real surfaces.

## Completion evidence

For each surface record: route, theme, viewport, component states, measured foreground/background pairs, keyboard/focus result, responsive result, functional regression result and screenshots or trace where available. Automated token tests are necessary but insufficient. Do not call a theme complete based on a build or CSS grep alone.


## Visual policy regression fix — 24 December 2026

- Reuse decision: **Borrow** the existing changed-line CSS policy and its existing Node assertion file; no new runner, dependency or parallel policy was introduced.
- Root cause: the colour-token rule skipped an entire CSS value whenever it contained any `var(--…)` reference. A declaration could therefore combine a semantic token with a hard-coded colour (including a gradient stop) and evade the policy.
- Corrected the check to remove plain semantic-token references before scanning the remaining value for literal colours. Literal fallback values inside `var(--token, fallback)` remain visible to the rule and are flagged.
- Added regression cases for mixed token/gradient values and token fallbacks in `scripts/test-visual-guidelines.mjs`.
- Commits: `476f4de16032b3857d808b356d9fe8d66a1d2ddf` (policy), `a8837114f519a9ecaf1f3616901d0d80cf1a7f43` (regressions).
- Verification: the Visual Guidelines Gate passed on the reconciled #1499 head; the combined #1505 head reruns the same tests and changed-line policy. The test is not treated as complete until that exact-head run passes.
- The earlier foundation branches are superseded. The active integration branch is based on current `main` at `99e656cc`; the old branches remain preserved as history and were not merged wholesale.


## Policy scope and audit interpretation

The changed-line CSS policy is a regression guard, not a complete visual-quality test. It checks changed declarations for newly introduced hard-coded colors, undersized text, removed focus indicators and broad transitions. It does not prove WCAG conformance, theme parity, responsive layout correctness or route usability; those require the separate rendered browser audit and manual review.

The separate 12-route audit tracked by #1404 reported 43 failed cases out of 72. That aggregate is not 43 independent visual defects: the failures included shared runtime exceptions, theme-contract assumptions, a static Lectern asset 404, and genuine Codeforces/Studies accessibility issues. The route-level triage and remediation remain in #1450; do not treat a green CSS-policy gate as proof that the browser audit is clean.

## Current reconciliation checkpoint — 25 December 2026

- [PR #1501](https://github.com/guiltythreee/Limitless/pull/1501) is merged at main commit `99e656cc27457984cf12f9c8b3235d5b91367b88`. It moves the shared Supabase auth script to Next.js `afterInteractive` in all four Next.js study layouts, renders Metallurgy's default theme attribute in server markup, and corrects study-page accessible names and heading hierarchy.
- The hydration root cause was DOM mutation by `supabase/auth.js` inside React-owned header/body nodes before hydration. The script now runs after hydration; the shared account runtime remains the owner of account UI and persistence.
- The shared visual foundation from [PR #1499](https://github.com/guiltythreee/Limitless/pull/1499) and the strict browser acceptance work from [PR #1495](https://github.com/guiltythreee/Limitless/pull/1495) are consolidated in [PR #1505](https://github.com/guiltythreee/Limitless/pull/1505). The candidate is based on current main and contains the strict 72-case route/theme/viewport workflow.
- The Lectern app shell now includes `shared/visual/foundation.css` in its offline manifest and worker routing; the UI and worker share cache `v5`. The existing offline-shell regression test checks the manifest and both worker routes.
- No production deployment has been performed. Source changes invalidate affected static exports; the freshness-gated release must remain skipped until all five exports are regenerated from the same source SHA.

## Historical browser baseline — PR #1495, 24 December 2026

The 72-case browser audit artifact from run `51648641626` was generated before the #1501 hydration fix and before the visual foundation was integrated. It recorded 24 failed route/theme/viewport cases, 57 serious-impact axe nodes and zero critical nodes. Functional failures included React hydration errors across Probability, Linear Algebra, Logical Reasoning and Metallurgy, plus saved-theme and accessible-name/heading issues. The shared auth script's pre-hydration DOM mutation was the common hydration root cause; #1501 now addresses it.

The remaining serious contrast findings were concentrated in Home, Mathematics, Competition, Game Theory, Codeforces and the Studies design-system gallery. The semantic palette and route-level contrast corrections are included in #1505. This historical report is not evidence that the corrected source is clean: the strict audit in #1505 must rerun all 72 cases against its exact source commit and fail on serious as well as critical findings.

## Current remediation integration — 25 December 2026

The following independent functional fixes are merged into main and form part of the current baseline:
- #1478: shared account/auth UI waits for `document.body` before mounting; this protects legacy static pages as well as deferred source layouts.
- #1479: Codeforces header and nested problem grids no longer force page-wide overflow at mobile and 200%-reflow widths.
- #1480: Lectern restores the shared saved theme, loads the shared theme runtime, and includes it in the versioned offline cache.

The visual integration candidate #1505 includes the light-theme contrast fixes, Competition status/next-session contrast, shared Studies accent correction, and strict audit workflow. It builds all five academic exports from one exact source SHA before running the 72-case browser matrix. The old root-export audits are historical only; no production deployment has been made. Owner visual review remains required before merge or release.


The current visual candidate also extracts the safe, independent pieces of the closed, unmerged #1450: light-theme accent corrections for the three Probability-family landing pages; Mathematics/legacy Studies reading-scale rules; global saved-theme and keyboard-accessibility behavior for the Studies Design System; Codeforces action/list semantics; and Competition status contrast. The proposed Home primary-action replacement and Learning Pulse relocation from #1450 were intentionally excluded to preserve the established “Continue learning” primary action and existing Learning Pulse placement.

## Exact-source audit findings — 25 December 2026

- First run: 12 routes × 2 themes × 3 viewports = 72 cases; 0 functional/layout failures; 0 critical findings; 21 serious axe findings.
- Competition: the `#next-session` START HERE label inherited a light-blue color on a light surface. Added a scoped light-theme semantic accent.
- Game Theory: the dark header used the light-theme ink token, while the breadcrumb, overview kicker and intro used low-contrast legacy colors on the light content surface. Added explicit per-surface light-theme roles while retaining the dark navigation and gold subject accent.
- Lectern: the persistent-storage warning used a pale red on the light page. Added a theme-aware semantic warning token and applied it to the message.
- Added contrast/selector regression assertions. A separate Lectern corpus test had applied synthetic `chapter-one.xhtml`/`chapter-two.xhtml` NCX expectations to the real Gutenberg EPUB; the hard-coded pruning check is now restricted to the synthetic EPUB2 fixture, while Gutenberg still validates NCX manifest/spine structure.
- The exact-head rerun passed with zero serious/critical findings. The 12-route baseline is the foundation baseline; dependent PR #1528 adds Quant Trading and extends coverage to 13 routes / 78 cases.
## Statistics and Quant Trading adoption — 25 December 2026

- Statistics landing reuses the shared Studies hero, section heading, chip, primary button and responsive card primitives. The first chapter is a clear entry action; all chapters remain available as cards. Existing chapter names, IDs, URLs and content are preserved.
- Quant Trading keeps its gold/blue identity while mapping page, surface, text, border and shadow roles to shared semantic tokens. Added contrast-checked light/dark gold roles and a 16 px / 1.7 line-height reading baseline.
- Browser QA covers Quant Trading plus answered-question, retry and attempt-history states in Probability, Linear Algebra and Logical Reasoning: 16 routes × 2 themes × 3 viewports = 96 cases. Exact-head run [#51808916416](https://github.com/guiltythreee/Limitless/actions/runs/51808916416) passed with zero failed cases, serious findings or critical findings.
- No new dependency, hosted service, datastore or parallel design system. No change to practice grading, timers, persistence, learner data, course content or Metallurgy's manually curated design.

- The first 96-case run exposed two real issues: Statistics chapter links used an aria-label that omitted the visible ordinal, and Quant Trading's global navigation overflowed at the 683 px reflow width. Removed the redundant aria-label and added a two-row tablet header. The final exact-head rerun passed all 96 cases.
- Importing the shared Studies component layer exposed an orphaned duplicate declaration in `shared/studies/tokens.css`; removed the invalid fragment. Statistics' primary action also needed an explicit button-text override because the legacy generic link selector applied an underline and low-contrast colour; fixed and regression-tested.

## Cross-section light-theme and background remediation — 26 December 2026

- Active implementation: [PR #1591](https://github.com/guiltythreee/Limitless/pull/1591), based directly on latest main `7a1920d9fbaeb110b0ff241bbbfe12a398228c15`. The 19-file change set was reconciled with the latest Codeforces explorer visibility rule; the branch is one commit ahead and zero behind main.
- Root causes: page-specific body backgrounds and pseudo-element veils obscured existing artwork; Humanities, Downloads, Lectern and Game Theory lacked the shared artwork layer; Downloads lacked the global theme bootstrap/toggle; several local light-theme adapters retained dark-only text/surface roles.
- Scope: shared background visibility, Home, Humanities, Downloads, Lectern, Competition, Codeforces home/workspace and Game Theory. Dark gradients and protected Metallurgy design remain intact. Lectern's existing offline manifest is reused; the app-shell cache is bumped to v6 without changing learner documents or storage.
- Exact-head rendered audit coverage: 23 routes × 2 themes × 3 viewport classes = 138 cases. The first rendered head reported 21 failures: 18 were false positives because the audit expected obsolete `limitless-light-*` / `limitless-dark-*` asset names rather than the actual `themes/light/{landscape,portrait}.webp` and `themes/dark/portrait.webp` assets. The remaining three represented two unique defects: Competition dark artwork was effectively hidden by a 0.1 opacity and heavy veil; Codeforces workspace had horizontal page overflow at mobile width in both themes.
- Corrected the asset contract to accept the existing theme-specific paths, increased Competition dark artwork visibility while preserving semantic foreground panels, and added overflow-contributor diagnostics to the audit output. The latest exact-head run passed 136/138 cases with zero serious or critical accessibility findings; both remaining failures isolated to the Codeforces workspace offline-status paragraph, whose long unbroken service-worker/storage error text expanded its parent to 496 px. Added a workspace-scoped wrapping rule (`overflow-wrap:anywhere`, bounded width and `min-width:0`) to keep these status messages within the mobile viewport. A fresh exact-head rerun is required to confirm the fix. The Competition dark overlay exception is documented inline for the visual-guidelines gate.
- Validation evidence so far: Codeforces Practice Browser Acceptance, Central Downloads manager browser contract, Lectern Tests, Competition Offline App Acceptance, and the Visual Guidelines Gate passed on the latest rebased head. The exact-head rendered audit and open-source browser-quality run remain pending; do not merge until the rendered audit passes and its screenshots are reviewed.
- No production deployment is requested or performed.
