# Chess Trainer — implementation handoff

**Updated:** 19 December 2026  
**Tracking issue:** [#858 — Adaptive Chess Trainer](https://github.com/guiltythreee/Limitless/issues/858)  
**Draft implementation:** [PR #894](https://github.com/guiltythreee/Limitless/pull/894)  
**Branch:** `feat/chess-controlled-puzzle-spike`  
**Current branch head when this handoff was written:** `a8c56127f161a7b7921a9e198bead0c4140a48e0`  
**Preserved tested checkpoint:** [backup/chess-games-strategy-taxonomy-ci-passed-20261219](https://github.com/guiltythreee/Limitless/tree/backup/chess-games-strategy-taxonomy-ci-passed-20261219) at `95ff74b697ebc135a8504fa393f0acbc5a205f90`.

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

At code head `95ff74b697ebc135a8504fa393f0acbc5a205f90`, GitHub Actions reported:
- Site Navigation contract [#50520973616](https://github.com/guiltythreee/Limitless/actions/runs/50520973616): passed, including canonical taxonomy validation and generated-directory checks.
- Site-wide Search Validation [#50520973720](https://github.com/guiltythreee/Limitless/actions/runs/50520973720): passed.
- Content Processing Engine [#50520973593](https://github.com/guiltythreee/Limitless/actions/runs/50520973593): passed, including catalogue generation/parity and registry/navigation interoperability.
- Shared Study Engine [#50520973770](https://github.com/guiltythreee/Limitless/actions/runs/50520973770): passed.
- Open-source tooling validation [#50520974097](https://github.com/guiltythreee/Limitless/actions/runs/50520974097): passed; its Chess job completed adapter tests, TypeScript check, Next static export and **four Chromium scenarios** (pointer solve, keyboard solve, mobile touch solve and reset).
- Non-production five-module static-export stage [#50520973699](https://github.com/guiltythreee/Limitless/actions/runs/50520973699): all five exporters and isolated Cloudflare asset-tree assembly passed.
- PR-only Cloudflare static-asset policy [#50520973625](https://github.com/guiltythreee/Limitless/actions/runs/50520973625): passed; production deployment job skipped.

Documentation-only tracker and historical placement updates followed that validated code checkpoint. Re-run affected workflows on the latest PR head before changing readiness or merging.

Automated ARIA/browser tests do **not** substitute for a manual NVDA or VoiceOver review. That review is outstanding.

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
4. Resolve Workers.dev version-affinity and two-phase rollout constraints tracked by [#890](https://github.com/guiltythreee/Limitless/issues/890). Synthetic asset-tree tests and a single-location probe do not establish global Cloudflare convergence.
5. Only after the above, add the public `/chess/` route to homepage, navigation and search, and verify the exact deployed HTML/assets in browser.
6. Separately design durable learner sessions, puzzle attempts, skill estimates and rating observations. Preserve explicit distinction between FIDE and Lichess rating domains; do not treat a puzzle spike as a rating estimator.

PR #894 intentionally remains draft until the manual accessibility review and independent release gates are complete. Do not merge or deploy from the board-only tests.
