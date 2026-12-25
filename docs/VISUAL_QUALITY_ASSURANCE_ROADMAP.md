# Limitless visual quality assurance roadmap

**Status:** foundation PR #1526, progressive-disclosure PR #1527 and compiler-asset PR #1530 are merged. PR #1527 passed its 96-case site audit; PR #1530 passed the combined route/theme/responsive/axe audit. Follow-up PR #1528 passed exact-head 96-case acceptance on the foundation base with zero functional/layout failures, zero serious findings and zero critical findings. Theme persistence passed; Statistics, Quant Trading and Practice screenshots were reviewed in both themes at desktop, 683 px reflow and mobile widths. PR #1528 is being integrated with current main for final exact-head rerun.
**Related foundation:** [PR #1499 — Shared visual foundation](https://github.com/guiltythreee/Limitless/pull/1499); [PR #1501 — Post-hydration account script](https://github.com/guiltythreee/Limitless/pull/1501).  
**Merged foundation:** `integration/visual-foundation-mainline-945097-20261225` / PR #1526. **Follow-up:** `feat/visual-adopt-statistics-quant-trading-20261225` / PR #1528, based on current main `d692415926dc31a5c0165522e0073ff2e5c313e5`.
**Purpose:** make visual quality a continuously verified property of the product, not a one-time redesign or a reviewer memory test.

This is an internal engineering plan. It does not introduce a learner-facing dashboard, a second design system, or a blanket reskin.

## 1. Desired outcome

Every important Limitless route remains usable, readable and coherent as features are added. The quality system must verify the rendered experience in both themes, across representative screen sizes and interaction states, while preserving each subject's identity and existing functionality.

The canonical visual foundation and component systems remain the owners of visual design. This project adds independent verification and feedback around them; it must not create parallel theme tokens or component registries.

## 2. Non-negotiable principles

1. **Use the canonical design system.** New UI reuses semantic theme roles, typography, spacing and existing components. Add a shared primitive only when a demonstrated reusable gap exists.
2. **Test the rendered result.** CSS lint and token checks are necessary but cannot establish contrast, layout, hierarchy or readability.
3. **Light and dark are peer modes.** Every applicable route and component must work in both; saved preference must override the operating-system preference and persist through navigation/reload.
4. **Readability outranks decoration.** Normal text contrast meets WCAG 2.2 AA (4.5:1); large text and meaningful non-text controls meet applicable 3:1 criteria. Reading copy targets at least 16 CSS px, line-height 1.6–1.8 and a comfortable reading measure. Supplementary metadata is not a substitute for essential instructions.
5. **Responsive means usable, not merely fitting.** No page-wide horizontal overflow; controls remain operable at mobile widths and 200% zoom. Wide tables, code and equations may scroll inside labelled containers.
6. **Protect subject identity.** Chess boards, code editors, mathematical workspaces, reading interfaces and manually curated discipline designs have different interaction needs. Share accessibility and theme foundations, not forced layouts. Metallurgy remains protected from blanket reskinning.
7. **Do not regress functionality or data.** Visual changes must preserve routes, keyboard behaviour, content, learner progress, local files, annotations, storage contracts and offline support.
8. **No new hosted service or paid dependency.** Prefer existing repository tooling and locally run open-source checks. Any paid/hosted dependency requires owner approval.

## 3. Quality assurance layers

### A. Design foundations and static policy — existing foundation work

- Semantic colour roles for page, surface, raised surface, primary/secondary/subtle text, borders, accents, focus and status.
- Shared typography, spacing, radii and elevation scales.
- Component colour literals are prohibited outside the canonical palette or reviewed exceptions.
- Preserve visible keyboard focus, forced-colour support and reduced motion.
- Check changed CSS declarations in CI without forcing unrelated legacy cleanup.

**Owner:** Visual Development Standard and shared visual foundation.  
**Acceptance:** policy tests pass; rendered acceptance remains a separate gate.

### B. Browser-based route and theme acceptance — first implementation in this branch

Use the already-installed Playwright and axe-core dependencies in tooling/web-quality/package.json; do not add another browser runner or accessibility engine.

Current representative routes:
- Home (/)
- Mathematics (/mathematics/)
- Probability (/probability/)
- Statistics (/statistics/)
- Linear Algebra (/linear-algebra/)
- Logical Reasoning (/logical-reasoning/)
- Probability answered-question review (/probability/?mode=practice&lesson=sample-space)
- Linear Algebra answered-question review (/linear-algebra/?mode=practice&lesson=vectors-linear-combinations)
- Logical Reasoning answered-question review (/logical-reasoning/?mode=practice&lesson=statements-connectives)
- Competition (/competition/)
- Studies design-system gallery (/studies-design-system/)
- Game Theory (/game-theory/)
- Quant Trading (/quant-trading/)
- Codeforces practice (/codeforces-red/)
- Metallurgy (/metallurgy/)
- Lectern (/tools/lectern/)

For each route, exercise saved light/dark preference at desktop (1365 px), a 683 px desktop reflow viewport (a practical proxy for 200% zoom at a 1365 px desktop width), and mobile (390 px). This produces 96 route/theme/viewport cases. The 683 px viewport is explicitly a reflow proxy, not an actual browser zoom operation. Capture screenshots as CI artifacts for human review; these are evidence, not yet an automatically approved screenshot baseline.

Checks:
- Route responds successfully and the page reaches a stable loaded state.
- No uncaught page errors.
- The saved theme is applied and remains the authoritative theme.
- No page-wide horizontal overflow.
- Run axe against WCAG A/AA, WCAG 2.1/2.2 AA and best-practice rules.
- Record all findings across every route even when one case fails; always write the JSON report and capture screenshots where a page rendered. Route, browser, asset, overflow, audit errors and critical violations fail CI. This branch sets `VISUAL_QUALITY_STRICT=1`: serious violations also fail. Do not merge the gate until the combined source passes with zero serious findings; do not lower thresholds to obtain a pass.
- Save desktop/mobile screenshots for both themes to a CI artifact.

**Important:** axe does not prove every visual requirement. Canvas, image-backed text, dynamic states and subject-specific interactions need explicit tests and human review.

### C. Visual regression testing — next phase

- Introduce approved screenshots only after route/theme baselines have been reviewed by a human.
- Compare stable page regions at fixed browser, font and viewport settings.
- Mask timestamps, randomised charts, user data and other intentionally variable regions.
- Require review for meaningful screenshot changes; do not blindly update snapshots to make CI green.
- Keep snapshots scoped by route, theme and viewport. Avoid generating huge or noisy baselines.
- Use component-level screenshots for reusable primitives and page-level screenshots for representative journeys.

**Gate:** baseline changes require explicit reviewer approval and a short explanation of the intended visual change.

### D. Readability, contrast and content ergonomics

- Measure actual rendered foreground/background contrast, including text over images and translucent surfaces.
- Check headings, body copy, labels, placeholders, helper text, disabled states and error/success messages.
- Verify text remains understandable at 200% zoom and with increased text size where supported.
- Check line length, paragraph spacing, heading hierarchy and dense uppercase microcopy.
- Include real educational content: long explanations, mathematical notation, equations, code, tables and worked examples.
- Verify empty, loading, error, saved-progress and returning-user states.
- Do not automatically rewrite user-facing content to satisfy simplistic text heuristics.

### E. Responsive and interaction acceptance

- Cover narrow mobile, standard mobile, tablet portrait/landscape and desktop.
- Test keyboard-only navigation, visible focus, logical focus order, Escape behaviour and accessible names.
- Test touch target usability and avoid hover-only interactions.
- Check dialogs, menus, tabs, forms, tables, editors and navigation at responsive breakpoints.
- Test reduced motion and forced-colour mode.
- Preserve component-specific interactions: chess move input, code editor controls, mathematical interactions and reader controls need domain-owned acceptance tests.

### F. Shared component governance

- Inventory existing buttons, fields, cards, dialogs, navigation, tabs, tables, notices and state patterns before adding components.
- Select one canonical implementation per reusable pattern; adapt existing components rather than creating duplicates.
- Document token usage, states, keyboard behaviour and examples in the existing component gallery/docs.
- Require new shared primitives to have at least one real consumer and tests for default, focus, disabled and error/selected states where applicable.
- Avoid migrating all old pages in one sweep; migrate only when a real feature touches the surface or a high-impact defect is found.

### G. Performance and production monitoring

- Reuse existing Lighthouse CI configuration and web-quality scripts.
- Monitor layout shift, rendering cost, large assets, font loading and CSS/JS growth.
- Avoid heavy blur, permanent animation and oversized decorative artwork behind reading content.
- Run a small production smoke sample after approved deployments: theme persistence, key route loads, missing styles/assets, JS errors and mobile overflow.
- Keep production monitoring read-only. It must not mutate learner data or automatically deploy fixes.

### H. Developer quality dashboard — later, only if evidence justifies it

A private developer-facing view may summarise route/theme coverage, unresolved accessibility findings, visual-regression review, responsive coverage and performance trends. It must link to reproducible evidence and failing routes, not produce an unexplained vanity score. Do not build a dashboard before the checks and evidence model are stable.

## 4. Adoption and enforcement

| Stage | Scope | Merge behaviour |
|---|---|---|
| 0 — Foundation | Shared tokens and changed-line CSS policy | Existing checks; visual foundation PR must be reconciled and validated |
| 1 — Browser baseline | Representative routes, themes, viewports, axe and screenshots | Exact-source 96-case report and screenshots are produced; critical accessibility, JS errors, route failures and page overflow fail |
| 2 — Baseline cleanup | Triage serious violations and known route-specific exceptions | Strict mode is enabled in this branch; merge is blocked until serious findings are zero or individually justified by a documented, reviewed exception |
| 3 — Visual regression | Human-approved screenshot baselines | Unexpected diffs require review; intentional changes require approved baseline update |
| 4 — Full acceptance | More routes, content states, zoom, keyboard and domain-specific interactions | Required checks for all affected routes/components |
| 5 — Production feedback | Post-deploy smoke and quality trend | Detect and report regressions; no automatic production mutation |

The required check names must be added to main branch protection/rulesets by an authorized repository administrator. A workflow existing in a PR does not make it a hard merge blocker. Verify branch protection after the workflow is merged; do not claim enforcement until the exact check is required.

## 5. Exceptions and baseline management

- Every exception names the route/component, exact rule, reason, owner/reviewer and revisit condition.
- Subject identity is not a blanket exemption from contrast, focus, readability or keyboard access.
- Do not mask large parts of a page in screenshot tests.
- Do not lower thresholds globally to silence existing defects.
- Existing legacy findings are recorded and prioritised; new changes must not worsen them.
- A baseline update is evidence of an approved change, not a substitute for reviewing it.

## 6. First implementation delivered by this branch

- [x] Draft this roadmap and acceptance policy.
- [x] Reuse the existing tooling/web-quality Playwright + axe-core installation.
- [x] Add a representative route/theme/viewport browser audit.
- [x] Add a pull-request workflow using the existing static test server.
- [x] Upload screenshots and machine-readable audit results for review.
- [ ] Validate exact-head CI and tune only evidenced failures.
- [ ] After PRs #1499 and #1501 are merged and this strict audit is green, link the canonical visual standard and request the exact browser-quality check be made required in repository branch protection. This last administrative action is not claimed complete until verified.

## 7. Explicitly out of scope for the first pass

- Blanket reskin or migration of every route.
- Replacing the existing Studies design system or any subject-specific UI.
- Automatically changing screenshots or CSS to make tests pass.
- Building a learner-facing visual score or a premature developer dashboard.
- Adding paid visual-testing services, hosted font services or a new dependency stack.
- Claiming WCAG compliance from axe alone.
- Production deployment from this PR.

## 8. Reuse decision

**Decision: Borrow.** The repository already pins Playwright and axe-core in tooling/web-quality/package.json, has browser audits in tooling/web-quality/audit-calculus.mjs and audit-labs.mjs, and has a whole-repository static server at tools/math/tests/serve-math-static.mjs. Extend these existing tools rather than introducing another runner, accessibility library or server. The existing Lighthouse configuration remains the performance audit owner. No external candidate or new dependency is needed for this first browser baseline.

## 9. Validation record

Exact-head fresh-export evidence:
- Local syntax/test results: not run locally; exact-head GitHub Actions is the source of truth.
- Workflow run: [#51648641626](https://github.com/guiltythreee/Limitless/actions/runs/51648641626); all five academic exports staged and the 72-case browser matrix executed.
- Functional results: 24 failing cases, all tied to the shared pre-hydration account-script mutation on Probability, Linear Algebra, Logical Reasoning and Metallurgy.
- Accessibility results: 57 serious findings and zero critical findings; route groups and remediation owners are recorded in the 25 December baseline section above.
- Screenshot/report artifact: [#17793393542](https://github.com/guiltythreee/Limitless/actions/runs/51648641626/artifacts/17793393542).
- Unverified states and follow-up: rerun the full 72-case matrix after PR #1501 and PR #1499 are validated; full interaction coverage, actual 200% browser zoom (683 px remains a reflow proxy), and approved screenshot baselines remain later phases.


## Run scheduling correction — 24 December 2026

The first observed browser job (`51435559048`) ended as `cancelled`. The workflow used `cancel-in-progress: true`, which allows a newer commit's run in the same concurrency group to terminate an active 48-case audit. The workflow now uses `cancel-in-progress: false`: an active exact-head run is allowed to finish, while GitHub retains only the newest pending run for the group. This removes avoidable cancellation without introducing another runner or service. The previous workflow is preserved at `backup/site-visual-quality-before-concurrency-fix-20261224`. The new workflow commit is `f79f82cc20b82217a062d3dbafbd348d997ce65b`; browser validation is still pending.


## Current checkpoint — 24 December 2026

- The earlier report from run [#51451675475](https://github.com/guiltythreee/Limitless/actions/runs/51451675475) was generated on superseded head `15544ff07e66ec23c9d1a28481d89c422fd575f5`; it is historical evidence, not a current-main baseline.
- This clean branch retains the updated profile-menu Appearance keyboard/persistence interaction test, page-error stack capture, and the pinned Lectern PDF vendor build required by the static audit server.
- Several earlier findings have since been fixed or isolated in current work: Supabase script timing (#1469), Codeforces action/mobile behaviour (#1467), and shared theme/readability work (#1468). Re-run the full 72-case matrix after those changes land, then triage only findings reproduced on the new exact head.
- The Bookkeys blocked-open connection fix and the Math static-server root-path correction from the old branch are already present on current `main`; they are not duplicated here.
- Do not lower axe thresholds or enable strict serious-violation failure until the fresh report has been reviewed and the baseline is genuinely remediated. No production deployment is part of this PR.

## Fresh-export baseline — 25 December 2026

The first complete fresh-export matrix ran as [workflow run #51648641626](https://github.com/guiltythreee/Limitless/actions/runs/51648641626) on the audit branch. All five academic exports staged successfully and all **72 cases** executed (12 routes × 2 themes × 3 viewports).

- **24 functional failures**, all on Probability, Linear Algebra, Logical Reasoning and Metallurgy across their theme/viewport combinations.
- **57 serious accessibility findings**.
- **0 critical accessibility findings**.
- The run uploaded screenshots and a machine-readable report: [artifact #17793393542](https://github.com/guiltythreee/Limitless/actions/runs/51648641626/artifacts/17793393542).

**Functional root cause:** the shared `supabase/auth.js` runtime creates and appends an account host into React-owned navigation and an auth backdrop into the body. The four Next.js layouts loaded it as a raw deferred head script, allowing it to mutate the DOM before hydration. React then reported hydration error `#418`; hydration recovery reset the saved theme (and Metallurgy's theme attribute). The fix is tracked in [PR #1501](https://github.com/guiltythreee/Limitless/pull/1501), which loads the existing runtime through Next.js `Script` with `afterInteractive` and corrects accessible names on the affected controls.

**Contrast baseline:** serious findings were concentrated in Home search/learning-pulse metadata, Competition section/card labels, Codeforces connected-account status, Game Theory footer metadata, Mathematics title metadata, Studies gallery kicker/code samples, and the offline-download/Home controls. The semantic-token and shared-foundation remediation is tracked in [PR #1499](https://github.com/guiltythreee/Limitless/pull/1499). These fixes are not considered verified until the same 72-case matrix is rerun on a branch containing both changes.

The audit script now retains axe node HTML, failure summaries and check data (including contrast values) so the next report is actionable. Do not enable strict serious-finding failure or reduce thresholds before reviewing that exact-head report. No deployment occurred.

## Fresh-export audit provenance — 24 December 2026

The initial 72-case run used the checked-in root exports without rebuilding all five academic modules. That run exposed real production-output issues, but it did not validate the current source commit: the Probability, Linear Algebra and Logical Reasoning root exports still contained pre-#1469 auth script tags, and the Lectern shell had not yet received its shared theme wiring. The audit workflow now calls the existing reusable five-module build-and-stage pipeline and runs against its isolated staged root tree. The new exact-head report is authoritative; the earlier 34 functional failures are historical diagnostics, not the acceptance baseline.

The visual audit never invokes the Cloudflare deployment action. It builds all five module exports from one exact source SHA, assembles a temporary root tree, and serves that tree locally for the 72 browser cases. The normal production freshness gate remains unchanged and must still pass separately before any release.

## Latest exact-head acceptance — 25 December 2026

- Workflow: [Site Visual Quality Acceptance #51806718851](https://github.com/guiltythreee/Limitless/actions/runs/51806718851).
- Result: 16 routes × 2 themes × 3 viewports = 96 cases; 0 failed cases, 0 serious findings, 0 critical findings. Saved-theme persistence passed after reload.
- Covered the three answered-question Practice states, including selecting an answer, checking it and capturing retry/attempt history; added Quant Trading and Statistics landing coverage.
- First-run defects were fixed rather than waived: Statistics visible-link naming and Quant Trading 683 px header overflow. The final exact-head rerun passed.
- Five academic exports were built and staged deterministically; the Wrangler bundle was dry-run only. No production deployment occurred.
