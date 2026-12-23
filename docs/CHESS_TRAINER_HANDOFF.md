# Chess trainer handoff — 23 December 2026

## Current checkpoint

- Repository: `guiltythreee/Limitless`.
- Current `main` base: `26e6fabe485d585606d055b0a0b8ac6041ae6d01`.
- Active replacement branch: `feat/chess-training-foundation-20261223`.
- Active draft PR: [#1370 — verified three-puzzle training session](https://github.com/guiltythreee/Limitless/pull/1370).
- Pre-audit checkpoint preserved at [`backup/chess-pre-reuse-audit-20261223`](https://github.com/guiltythreee/Limitless/tree/backup/chess-pre-reuse-audit-20261223), commit `551251511e69ebb5a3a739e81f5a966f845909cc`.
- The source was recovered from stale PR #898 without transplanting its 375-commit divergence or generated exports. Do not merge #898 wholesale.
- [Reuse audit](CHESS_REUSE_AUDIT_2026-12-23.md) records the mandatory candidate decisions, pinned upstream revisions, inspected code/tests, runtime fit and licence constraints.

## Delivered experience in PR #1370

A learner can complete a three-position mate-in-one session:
- Three original FEN positions with explicit keyed solutions and concise explanations.
- Controlled board; legal destinations are projected from `chess.js`, and every move intent is revalidated against the current rules state.
- Attempts, hint/solution disclosure, move history, reset, next-puzzle progression and session restart.
- Progression occurs only after the keyed move matches and `chess.js` confirms checkmate.
- Adapter tests cover legal destinations, stale-move rejection, all four promotions, both sides' castling, en passant, checkmate, stalemate, undo and FEN/PGN round-trip.
- Chromium acceptance covers pointer, keyboard, mobile touch, the full three-puzzle sequence and reset.

This is a bounded tactical-practice foundation, not an adaptive trainer. Attempts are in-memory and disappear on reload. No player model, mastery estimate, spaced repetition, game import, PGN review, Stockfish analysis or rating estimator is implemented.

## Reuse and ownership decisions

- **Take:** `chess.js@1.4.0` is the sole rules/state authority.
- **Borrow:** `react-shahmat@2.1.0` is only a controlled board renderer/input adapter. Its optional rules hook is not used.
- **Borrow by reference only:** chess-coach motif/drill patterns, Lila platform/engine boundaries, MyChessCoach architecture ideas and Woodpecker repeated-round training UX. No code from these apps is transplanted.
- **Reject for current runtime/licensing:** python-chess as a duplicate GPL Python rules dependency; GPL Chessground and wrappers; react-chessboard as an unnecessary replacement.
- **Needs explicit architecture/licence decision:** Stockfish binary/WASM distribution. Stockfish remains the intended engine; do not write a chess engine.
- **Take as data:** Lichess puzzle/evaluation datasets are CC0. Imports must be versioned and provenance-preserving.
- Public Lichess/Chess.com imports remain read-only, consented and rate-limited. No private-game or write/play access is assumed.
- Full evidence and source receipts: [`docs/CHESS_REUSE_AUDIT_2026-12-23.md`](CHESS_REUSE_AUDIT_2026-12-23.md).

## Canonical Limitless integration decision

Follow the owner-approved taxonomy checkpoint recorded on issue #858 on 19 December 2026:
- Extend the **existing** canonical taxonomy with a non-academic **Games & Strategy** directory.
- Chess is a sibling `learning-domain` node there, not an academic discipline, learning tool or child of Game Theory.
- Move Game Theory from Mathematics → Applied Mathematics into Games & Strategy, preserving its `game-theory` ID, route, registration, content IDs and readiness.
- Keep Quantitative Finance & Trading under Interdisciplinary Paths.
- Keep `shared/studies/registrations.ts` as the one registration aggregation. Do not create another registry.
- Update taxonomy flattening, navigation/search/readiness, generated Studies catalogue, homepage directory renderer, root catalogue consumer and tests together. Regenerate derived outputs only with their owning scripts.
- Do not add a placeholder Chess card or publish `/chess/` before the usable training workflow and integration checks are complete.

Current `main` does not yet contain that taxonomy integration: `shared/studies/academic-taxonomy.json` still has only Studies & Disciplines and Interdisciplinary Paths, and Game Theory remains under Mathematics → Applied Mathematics. The branch has `chess-source/registration.ts`, but it is not yet imported into `shared/studies/registrations.ts`. The prior PR #898 contains historical implementation evidence worth selectively recovering; inspect its exact diff against current `main` and port only the required source changes. Never transplant generated exports or deployment workflow code wholesale.

## Exact-head validation and release state

- The first open-source tooling run for the initial PR #1370 head `551251511e69ebb5a3a739e81f5a966f845909cc` was cancelled before dependency installation. The Chess job's checkout step was cancelled; adapter tests, type-check, Next static export, Chromium and axe did not run in that attempt.
- A job-only retry was also cancelled during checkout when the branch advanced for the reuse-audit documentation. A cancelled job is **not** a pass. Wait for and verify a fresh run on the final PR head before making a merge decision.
- The Agent PR evidence check is skipped while the PR is draft; that is not a pass.
- Manual NVDA/VoiceOver review remains outstanding. Automated axe and keyboard browser checks do not replace it.
- No public `/chess/` route, static publisher integration, Cloudflare configuration or production deployment has been changed by this branch.
- Before publication, integrate Chess as the sixth static-export module and extend the existing build-ID, source-workspace exclusion, asset-closure, RSC deployment-ID guard, route-first Worker patterns, freshness/staging and rollback checks. Existing five-module green tests do not prove Chess coverage.
- Do not modify overlapping publisher/Worker release infrastructure until the current owners and latest mainline PRs are rechecked. Production deployment remains a separate validated gate.

## Remaining work — ordered

1. Obtain fresh exact-head PR #1370 checks: locked dependency install/SRI, adapter suite, TypeScript, static export, route/asset checks, Chromium pointer/keyboard/touch/full-session/reset and axe desktop/mobile × light/dark. Fix any actual failure and rerun on the new exact head.
2. Selectively recover the previously validated Games & Strategy taxonomy/Studies catalogue implementation from PR #898 onto current `main`. Keep the approved placement above; add regression tests proving existing academic/interdisciplinary placements and IDs remain stable.
3. Wire the Chess registration through the one canonical registration list and generated Studies/catalogue/search/homepage projections. Do not hand-edit generated files or claim generic progress/mastery capabilities that do not exist.
4. Reconcile sixth-module static-export publishing and RSC asset-closure/version-skew protections with the current deployment owners. Stage and test forward/rollback paths before publication.
5. Complete manual NVDA/VoiceOver review of board instructions, square names, keyboard movement, feedback announcements and hint/solution disclosure.
6. Only after these gates, enable the public route and verify production routes/assets on the exact deployed Worker. No production deployment is authorised by this handoff.
7. Later phases: consented PGN/public game import, Stockfish UCI analysis, chess-owned versioned learner events, evidence-linked diagnostics, targeted practice, spaced repetition and retention/transfer measurement. These remain separate work, not implied by the three-puzzle MVP.

## Rating target

- Primary long-term outcome: **FIDE classical 2100**.
- Separate training-platform proxy: **Lichess 2200**.
- Record provider, pool, time control, date, sample size and source for every rating observation. Never convert one rating into the other or mix rapid/blitz/classical pools.

## Historical branches and PRs

- PR #898 is a stale draft with 375-commit divergence; preserve it for selective salvage only and close it as superseded after the replacement is validated.
- The earlier PR #894 and its successful historical code-head tests are not current-head evidence. Preserve their passing checkpoints; do not treat historical green runs as proof for PR #1370.
