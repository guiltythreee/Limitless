# Chess Trainer — implementation handoff

**Updated:** 20 December 2026  
**Tracking issue:** [#858 — Adaptive Chess Trainer](https://github.com/guiltythreee/Limitless/issues/858)  
**Current draft implementation:** [PR #898](https://github.com/guiltythreee/Limitless/pull/898)  
**Integration branch:** `reconcile/chess-current-main-20261220`  
**Current integration head:** `8dc1b62d4f27a809936dd3ababefd8b3f7aaeaf1`  
**Integration base:** `72acdc20a9258e723b3daf77fbc59d5843fea208` (current `main` at the latest synchronization). The predecessor [PR #894](https://github.com/guiltythreee/Limitless/pull/894) is closed as superseded; its original branch is preserved at `backup/chess-before-mainline-doc-reconcile-20261220`.  
**Preserved checkpoints:** [backup/chess-pre-handoff-refresh-20261220](https://github.com/guiltythreee/Limitless/tree/backup/chess-pre-handoff-refresh-20261220) at `8dc1b62d4f27a809936dd3ababefd8b3f7aaeaf1` (exact current PR head before this documentation refresh); [backup/chess-games-strategy-taxonomy-ci-passed-20261219](https://github.com/guiltythreee/Limitless/tree/backup/chess-games-strategy-taxonomy-ci-passed-20261219) at `95ff74b697ebc135a8504fa393f0acbc5a205f90`; and [backup/chess-ci-passed-20261220](https://github.com/guiltythreee/Limitless/tree/backup/chess-ci-passed-20261220) at `e85e6ed76a87061f521871a9662ac9bd59d565d2`.

## Current verified checkpoint — 20 December 2026

**Current PR head:** `8dc1b62d4f27a809936dd3ababefd8b3f7aaeaf1`  
**Current `main`:** `72acdc20a9258e723b3daf77fbc59d5843fea208`  
**Comparison:** 19 commits ahead / 0 behind.  
**Exact-head CI:** 15 workflow runs returned — 13 successful, two Agent PR evidence runs skipped because the PR is draft. The dedicated Chess job in Open-source tooling validation passed.  
**Production:** no deployment. The Cloudflare PR static-asset validation passed; the production `deploy` job was skipped.  
**Publication:** `/chess/` remains unpublished. PR #898 remains draft.

### Exact-head evidence

- Chess controlled-board source/rules/Chromium job passed: locked dependency installation and upstream integrity check, adapter tests, TypeScript, static export, first-use output, Chromium acceptance, and axe audit across desktop/mobile and light/dark.
- All five existing module builds, Content Processing Engine, shared Study Engine, site navigation (including synthetic bidirectional asset-version-skew tests), site search, P6 contract types, dashboard contracts, and open-source tooling checks passed.
- The non-production five-module asset stage and Wrangler dry-run passed. This is not a sixth-module Chess publication test.
- Cloudflare workflow: PR-only asset-policy validation passed; production deploy job skipped.
- Agent PR evidence: skipped because the PR remains draft; this is not a pass.
- Manual NVDA/VoiceOver review is outstanding. Automated axe and Playwright coverage do not replace it.

### Current release blockers and next action

1. Keep PR #898 draft and `/chess/` unpublished until manual NVDA/VoiceOver acceptance is recorded for board instructions, keyboard navigation, live feedback, and hint/solution disclosure.
2. Keep the separate publisher and Workers.dev rollout gates from PR #889 / issue #890. Chess is not yet part of the five-module production publisher; PR #895's RSC guard currently recognises only those five module roots.
3. Do not merge or deploy this branch as part of routine CI continuation. Revalidate exact-head checks after any further changes.

## Product target and placement

The long-term learner target is FIDE classical 2100. Lichess 2200 is a separate platform-specific training proxy, not a rating conversion.

Chess is a first-class **Games & Strategy** learning domain. It is not an academic discipline and is not a generic trainer tool. The canonical source is `shared/studies/academic-taxonomy.json`:

- Game Theory is under Games & Strategy. Its existing `game-theory` route, `GAME_THEORY_STUDIES_REGISTRATION`, lesson IDs and partial readiness are retained.
- Chess reserves `chess/` as a planned route with partial internal source readiness. The source workspace is `chess-source/`.
- Chess has a planned `StudyLearningDomainRegistration` in the existing `STUDY_REGISTRATIONS` manifest. The registration provides read-only structural metadata for one course, one mate-in-one practice set and one pathway. It deliberately has no learner-progress adapter, mastery model, completion source or engine-analysis capability. The generated Tools catalogue shows it as `soon`; homepage and shared landing cards are non-interactive until the route is published.
- The homepage, generated academic navigation, search categories, generated study catalogue and Tools grouping consume the canonical taxonomy. The generated `shared/studies/academic-navigation.json` and `studies-catalog.js` are projections, not source registries.

## Rules and UI ownership

- `chess.js@1.4.0` owns legal rules, FEN/game state, move history, validation and game-end outcomes.
- `react-shahmat@2.1.0` is the controlled board presentation/input layer. It does not own chess rules, persistence or learner state.
- Limitless supplies the controlled FEN, legal destinations, side to move, last move, check/game-end display and custom piece renderer.
- Stockfish/UCI/WASM integration is intentionally out of scope for this board spike. Add it as an independent analysis-engine adapter only after the board/publication gates are met.

The first puzzle demonstrates legal-move validation, pointer/keyboard/touch input, feedback, hint and solution disclosures, reset and move history. It is a controlled first-use slice, not a complete adaptive chess curriculum.

## Accessibility and validation

Accessibility semantics added:
- Board instructions are programmatically associated with the board.
- Move feedback uses a polite, atomic live region.
- Hint and solution controls expose `aria-expanded` and `aria-controls`; their panels remain in the document and use the native `hidden` state.
- Browser coverage checks 64 uniquely named squares, keyboard operation, disclosure relationships and mobile touch operation.

Historical validation at predecessor PR head `e85e6ed76a87061f521871a9662ac9bd59d565d2` completed the following checks successfully. These results are not current-head evidence for PR #898:

- [Site Navigation contract #50525301206](https://github.com/guiltythreee/Limitless/actions/runs/50525301206): passed; canonical taxonomy/navigation projection and rendered directory contracts are current.
- [Content Processing Engine #50525301056](https://github.com/guiltythreee/Limitless/actions/runs/50525301056): passed; catalogue generation, parity and registration interoperability are current.
- [Site-wide Search Validation #50525301008](https://github.com/guiltythreee/Limitless/actions/runs/50525301008): passed.
- [Shared Study Engine #50525301007](https://github.com/guiltythreee/Limitless/actions/runs/50525301007): passed.
- [Build Probability #50525301038](https://github.com/guiltythreee/Limitless/actions/runs/50525301038), [Build Logical Reasoning #50525301047](https://github.com/guiltythreee/Limitless/actions/runs/50525301047), [Build Statistics #50525301211](https://github.com/guiltythreee/Limitless/actions/runs/50525301211), [Build Linear Algebra #50525300991](https://github.com/guiltythreee/Limitless/actions/runs/50525300991), and [Metallurgy Regression Tests #50525301176](https://github.com/guiltythreee/Limitless/actions/runs/50525301176): passed.
- [Bookkeys Regression Tests #50525301064](https://github.com/guiltythreee/Limitless/actions/runs/50525301064), [Bookkeys TypeScript Migration #50525301044](https://github.com/guiltythreee/Limitless/actions/runs/50525301044), [P6 Learning Player Contract Types #50525301053](https://github.com/guiltythreee/Limitless/actions/runs/50525301053), and [Development dashboard security/contract tests #50525301043](https://github.com/guiltythreee/Limitless/actions/runs/50525301043): passed.
- [Non-production five-module export staging #50525838545](https://github.com/guiltythreee/Limitless/actions/runs/50525838545): passed on the current PR head. This continues to validate the existing five publishers only; it does not publish Chess.
- [PR-only Cloudflare static-asset policy #50525838752](https://github.com/guiltythreee/Limitless/actions/runs/50525838752): validation passed and its production `deploy` job was skipped. No production deployment occurred.
- The [Open-source tooling validation #50525301401](https://github.com/guiltythreee/Limitless/actions/runs/50525301401) Chess job completed successfully: locked dependency install and registry SRI check, eight adapter regression groups, TypeScript, Next static export, four Chromium scenarios, and the axe-core accessibility audit. The audit ran at desktop/mobile × light/dark, recorded 34 passing rules in each configuration, zero violations in all four and two incomplete checks per run. Its workflow-level integration-health report was still processing at the time of this handoff update.
- The same Open-source tooling run's workflow-security, browser-quality, Python verifier, EPUB quality, OSV differential PR scan and Chess-specific jobs all completed successfully. The Agent PR evidence gate was skipped because PR #894 remains draft.

Three integration regressions found during exact-head CI were corrected before this checkpoint: HTML escaping in the canonical academic-directory renderer and generated homepage, exact class-token matching in the Chess landing test, and regeneration of the Studies feature-parity and academic-navigation projections after Chess registration. The current homepage renderer, parity matrix and navigation manifest now match their canonical sources.

The preserved predecessor code checkpoint at `e85e6ed76a87061f521871a9662ac9bd59d565d2` remains on [backup/chess-ci-passed-20261220](https://github.com/guiltythreee/Limitless/tree/backup/chess-ci-passed-20261220). The current integration branch additionally preserves the original pre-reconciliation branch at [backup/chess-before-mainline-doc-reconcile-20261220](https://github.com/guiltythreee/Limitless/tree/backup/chess-before-mainline-doc-reconcile-20261220).
The automated axe-core audit reported **zero violations** in the four desktop/mobile and light/dark configurations, with two incomplete checks in each run. Automated axe/ARIA/browser checks do **not** substitute for a manual NVDA or VoiceOver review. That review is outstanding.

## External dependencies and reuse

- `react-shahmat@2.1.0`, pinned to upstream commit `3d47c326db06d50c811037c319bd7ba433443ed4`, MIT.
- `chess.js@1.4.0`, pinned to upstream commit `d43e6683efeefbd07f8c53e8e7a47c62cf612439`, BSD-2-Clause.
- The exact npm registry SRI for `react-shahmat@2.1.0` is recorded in the lockfile and verified in CI:
  `sha512-pY0cZJHhDuigTMn+hidIvX8gVFFyB50B52L3I8AsWxRq0Nedb4Dewri0H5L0EomJjdce6CMl5PPYq7vaiJRxNw==`.
- Existing Playwright/Chromium CI is reused; no additional browser runner is introduced.

## Publication and release gates

**Do not publish or deploy `/chess/` yet.**

1. Complete manual NVDA/VoiceOver review and record the tested browser/assistive-technology combinations.
2. Reconcile with PR [#889 — static publisher/homepage safety](https://github.com/guiltythreee/Limitless/pull/889). That PR owns overlapping production publisher/deploy workflow code and is held for independent human review. Do not modify those shared publisher files from this Chess branch before that review is resolved.
3. Implement Chess as a sixth static-export module through build, non-production staging, publisher allowlist, exact build-marker/freshness, route-smoke, asset-closure and rollback tests. The current production publisher covers five exported modules; Chess source remains excluded.
   - **RSC deployment guard integration is also required.** The prototype guard in PR [#895](https://github.com/guiltythreee/Limitless/pull/895) currently recognises only the five existing module roots. Chess's production Next.js `basePath` is `/chess`, so its App Router payloads will not be protected by the current Worker matcher. Before publication, extend the canonical route matcher and `run_worker_first` pattern to `/chess/*.txt`, gate Chess's Next.js `deploymentId` behind the same opt-in guard flag, add `chess` to the asset-closure scanner's module roots, and test root plus nested `index.txt` and `__next.*.txt` payloads in the independent-Worker forward/rollback harness. Do this only after reconciling the overlapping publisher/stage workflows; no public Chess route is enabled by this handoff.
4. Resolve Workers.dev rollout/propagation constraints tracked by [#890](https://github.com/guiltythreee/Limitless/issues/890). PR [#893](https://github.com/guiltythreee/Limitless/pull/893) adds RSC resources to the asset-closure comparator and a synthetic two-phase compatibility-union bridge test; this is diagnostic coverage, not a production retention mechanism. PR [#895](https://github.com/guiltythreee/Limitless/pull/895) now passes both forward and rollback navigation tests using two independent local Workers, but the guard only protects requests that reach a version containing it. Neither PR proves global `workers.dev` propagation or an edge convergence barrier. Production rollout needs an enforced old+new asset bridge, a documented rollback target and an accepted strategy for locations still running a pre-guard Worker.
5. Only after the above, add the public `/chess/` route to homepage, navigation and search, and verify the exact deployed HTML/assets in browser.
6. Separately design durable learner sessions, puzzle attempts, skill estimates and rating observations. Preserve explicit distinction between FIDE and Lichess rating domains; do not treat a puzzle spike as a rating estimator.

## Historical PR #898 integration checkpoint — superseded by the verified checkpoint above

- PR #898 is a draft, based directly on `main` at `511b2de38de9942668635113467827548a00abb5`; its integration commit is `32d65f4927b351509a18a1c40a5bf2903719b0a7` (one commit ahead, zero behind at the last comparison).
- The mainline reconciliation preserves all 55 Chess implementation paths and retains the current-main `docs/PROJECT_TRACKER.md` and regenerated `docs/PARITY.md` semantics. No missing changed paths or merge conflicts were found.
- At predecessor integration head `32d65f4927b351509a18a1c40a5bf2903719b0a7`, the following checks had passed: Build Linear Algebra, Build Probability, Metallurgy Regression Tests, Shared Study Engine, Site Navigation Contract, browser-quality, workflow-security, OSV differential scan, Development Dashboard Security/Contract Tests and Bookkeys Regression Tests. These are historical for the current head. The handoff corrections and CI-scope changes advanced the branch to `30bf13d1c0da6ff8911e00c46b1b5b3efca18400`. Fresh exact-head workflows had not yet appeared at the last check; no pass is claimed for the current head. The Bookkeys migration workflow's path filter excludes the Chess-only Playwright spec and config. The separate Bookkeys Regression Tests workflow now excludes `shared/studies/**`, which is the only shared subtree changed by this Chess integration; actual Bookkeys source paths remain in scope.
- The current-head Cloudflare workflow completed with the production `deploy` job skipped. No production deployment occurred.
- The Agent PR evidence gate is skipped while PR #898 remains draft. The PR description now contains the required User outcome and experience, Product experience acceptance, Ecosystem and reuse review, Reuse Decision and Validation sections. This is not a substitute for the evidence gate running after the PR is marked ready for review.
- The Bookkeys TypeScript Migration workflow was incorrectly triggered by the Chess Playwright files because they lived under `tools/typing-next-source/**`, a Bookkeys trigger path. Its path filter now excludes exactly those two Chess-only files in both PR and mainline-push triggers. The Bookkeys Regression Tests workflow was also triggered by the broad `shared/**` path even though this PR changes only `shared/studies/**`; its path filter now excludes that independent Studies subtree. Both workflows retain their real Bookkeys source triggers. Their own workflow-file paths were removed from their trigger lists to avoid self-triggering on these narrow scope corrections.
- Current exact-head CI has not yet established a complete pass. Historical predecessor-head results above remain historical only.

PR #898 intentionally remains draft until exact-head CI is complete, the manual accessibility review is recorded, and the independent release gates are resolved. Do not merge or deploy from the board-only tests.
