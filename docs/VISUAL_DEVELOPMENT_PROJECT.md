# Limitless visual development project

**Status:** shared visual foundation, contrast/heading corrections and offline theme support prepared in a current-main integration PR; fresh-export route acceptance and owner visual review remain open.  
**Base:** `main` at `c59332641278160bce7564348df640ee8966fab2`.  
**Current integration:** [PR #1475](https://github.com/guiltythreee/Limitless/pull/1475), branch `integration/visual-foundation-current-main-v2-20261224`; supersedes stale-base PR #1468.
**Scope:** site-wide visual quality in both light and dark themes. This is a developer project record, not learner-facing copy.

## Outcome

Every major Limitless surface should remain visually coherent and readable in either theme, at desktop and mobile widths, without losing its established identity, content, navigation, saved progress or functionality.

The project covers semantic colour roles, typography, reading measure, spacing, surfaces, borders, icons, focus and interaction states, responsive layouts, motion, background artwork and contrast. Dark and light are peer-supported themes; neither is a patch layer for the other.

## Existing guidance and recovered work

- `docs/STUDIES_VISUAL_SYSTEM.md` is the canonical Neon Nocturne guide for Studies & Disciplines. It protects the manually curated Metallurgy visual system and calls for incremental migration.
- `docs/LEARNER_EXPERIENCE_RULEBOOK.md` defines study reading ergonomics, navigation, reduced motion, focus and responsive checks.
- `docs/PRODUCT_EXPERIENCE_STANDARD.md` defines the overall user-outcome and accessibility acceptance gate.
- Draft PR [#1406](https://github.com/guiltythreee/Limitless/pull/1406) supplied the first shared site-wide foundation. Its stale branch was not merged; its inspected changes were reapplied over current `main` in [PR #1475](https://github.com/guiltythreee/Limitless/pull/1475).
- Draft PR [#1399](https://github.com/guiltythreee/Limitless/pull/1399) contains the separate visual-policy gate and contributor guidance. Those unique docs, tests and workflow were selectively reconciled into #1475 rather than merging the old branch wholesale.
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

1. **Foundation and standards:** semantic roles, measurable palette tests, repository guidance and a durable audit. Implemented; exact-head CI pending.
2. **Shared components:** map Studies primitives and shared controls to semantic roles; initial token and reading-role integration implemented. Remaining controls and legacy markup need rendered review.
3. **Core surfaces:** initial shared-role adapters added to Home, Mathematics, Competition and Studies. Validate both themes in the browser, then correct any remaining hard-coded or contrast-deficient states.
4. **Representative discipline pages:** inspect Probability, Statistics, Linear Algebra, Game Theory and Quant Trading. Metallurgy receives a separate protected side-by-side review.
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
- Verification: source and test changes were fetched back from GitHub and checked for the intended changes. The GitHub Actions run lookup returned no runs for the exact test commit; the regression test has **not** been executed in this environment. Do not treat this change as validated until the existing Visual Guidelines Gate runs on the PR head.
- Integration remains pending: the foundation branch is 14 commits behind current `main`; preserve its backup branch and reconcile by changed-file ownership rather than merging it wholesale.


## Policy scope and audit interpretation

The changed-line CSS policy is a regression guard, not a complete visual-quality test. It checks changed declarations for newly introduced hard-coded colors, undersized text, removed focus indicators and broad transitions. It does not prove WCAG conformance, theme parity, responsive layout correctness or route usability; those require the separate rendered browser audit and manual review.

The separate 12-route audit tracked by #1404 reported 43 failed cases out of 72. That aggregate is not 43 independent visual defects: the failures included shared runtime exceptions, theme-contract assumptions, a static Lectern asset 404, and genuine Codeforces/Studies accessibility issues. The route-level triage and remediation remain in #1450; do not treat a green CSS-policy gate as proof that the browser audit is clean.

## Current reconciliation checkpoint — 24 December 2026

- The active implementation is PR #1468, based on the latest `main` checkpoint above. It contains the recovered shared foundation and offline-manifest/cache integration.
- The unique contributor policy from #1399 is being integrated into the same branch: the visual guidelines standard is linked from `AGENTS.md`, product experience guidance and the Studies visual system; deterministic changed-line policy tests and CI enforcement are included.
- The old #1406 and #1399 branches remain unmerged. Their tracker edits were deliberately excluded because they contain stale base SHAs and outdated project status.
- CI is the validation gate for this reconciled branch. No production deployment has been performed or requested.


## Current-main browser baseline — 24 December 2026

The 72-case browser audit in PR #1471 was generated against pre-integration main `0f8cd58f5b28c578a1cbd02be602c6360c343cb6`, not this refreshed foundation. It recorded 41 functional/layout failures, 72 serious axe nodes and zero critical nodes. Repeated root causes included early Supabase auth execution on four study routes; Codeforces horizontal overflow at mobile/200% reflow; saved-theme bootstrap not applied on Studies design-system and Lectern; and residual contrast/name/heading findings across Home, Competition, Game Theory, Linear Algebra, Logical Reasoning, Probability and Mathematics. This is a historical baseline only. The auth script fix is isolated in PR #1472; the remaining findings must be rerun against the refreshed exact head and remediated without suppressing axe findings or weakening thresholds.


## Current remediation integration — 24 December 2026

The following independent functional fixes are now merged into main and included in this integration branch:
- #1478: shared account/auth UI waits for `document.body` before mounting; this protects legacy static pages as well as deferred source layouts.
- #1479: Codeforces header and nested problem grids no longer force page-wide overflow at mobile and 200%-reflow widths.
- #1480: Lectern restores the shared saved theme, loads the shared theme runtime, and includes it in the versioned offline cache.

The visual integration branch also includes the corresponding light-theme contrast fixes, correct study-page heading hierarchy and accessible names, Competition status/next-session contrast, and the shared Studies accent correction. The visual audit pipeline is being upgraded in #1484 to build all five academic exports from one exact source SHA before running the 72-case browser matrix. The old root-export audit is historical only; no production deployment has been made. Owner visual review remains required before merge or release.


The current integration also extracts the safe, independent pieces of #1450: light-theme accent corrections for the three Probability-family landing pages; Mathematics/legacy Studies reading-scale rules; global saved-theme and keyboard-accessibility behavior for the Studies Design System; Codeforces action/list semantics; and Competition status contrast. The proposed Home primary-action replacement and Learning Pulse relocation from #1450 were intentionally excluded to preserve the established “Continue learning” primary action and existing Learning Pulse placement.
