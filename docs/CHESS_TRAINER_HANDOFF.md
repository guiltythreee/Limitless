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
- The active replacement branch now adds a separate **Games & Strategy** learning directory to the existing canonical taxonomy.
- Chess is a sibling `learning-domain` node there, not an academic discipline, tool, or child of Game Theory.
- Game Theory is moved from Mathematics → Applied Mathematics into Games & Strategy. Its stable `game-theory` ID, route, registration, content IDs and readiness are preserved.
- Quantitative Finance & Trading remains under Interdisciplinary Paths.
- `shared/studies/registrations.ts` remains the one registration aggregation; Chess is now imported there.
- The branch updates taxonomy flattening consumers, generated navigation/search, Studies catalogue, homepage directory renderer, Tools grouping and regression tests. Generated projections are produced only by their owning scripts.
- A non-clickable Coming Soon Chess card is now permitted because the three-puzzle practice workflow and Chess-specific browser/accessibility checks exist. It has no `href`; the public `/chess/` route remains planned.
- `chess-source/app` remains in the pending-app allowlist and is excluded from `.assetsignore` and static-export staging. The source workspace is not published.
- Current `main` remains unchanged until PR #1370 merges. No production route or deployment is enabled.

## Exact-head validation and release state

- Successful Chess-specific validation checkpoint: commit `74aa2557b833bc2cd95a69b32a8b279a1f93c96c`. The adapter suite, TypeScript check, Next static export, five Chromium acceptance tests (pointer, keyboard, mobile touch, full three-puzzle progression and reset) and axe audit passed; axe reported zero violations.
- The successful checkpoint is preserved at `backup/chess-three-puzzle-session-20261223`.
- That green result predates the subsequent Games & Strategy taxonomy/catalogue integration. The latest PR head must pass a fresh exact-head run; do not treat the earlier green checkpoint as proof for later commits.
- The broad Open-source tooling workflow also runs unrelated Codeforces/offline-compiler checks. Leave the offline compiler work unchanged; any failure there is separate from Chess validation.
- The Agent PR evidence check is skipped while the PR is draft; that is not a pass.
- Manual NVDA/VoiceOver review remains outstanding. Automated axe and keyboard browser checks do not replace it.
- No public `/chess/` route, Cloudflare configuration or production deployment has been enabled.
- Before publication, integrate Chess as the sixth static-export module and extend the existing build-ID, source-workspace exclusion, asset-closure, RSC deployment-ID guard, route-first Worker patterns, freshness/staging and rollback checks. Existing five-module green tests do not prove Chess coverage.
- Production deployment remains a separate validated gate.

## Rating target

- Primary long-term outcome: **FIDE classical 2100**.
- Separate training-platform proxy: **Lichess 2200**.
- Record provider, pool, time control, date, sample size and source for every rating observation. Never convert one rating into the other or mix rapid/blitz/classical pools.

## Historical branches and PRs

- PR #898 is a stale draft with 375-commit divergence; preserve it for selective salvage only and close it as superseded after the replacement is validated.
- The earlier PR #894 and its successful historical code-head tests are not current-head evidence. Preserve their passing checkpoints; do not treat historical green runs as proof for PR #1370.

## Latest continuation — 23 December 2026, 12:57 UTC

- Canonical taxonomy/registration integration is now included in PR #1370: Games & Strategy owns Game Theory and Chess; Game Theory's stable ID/route/content remain intact; Chess is registered as a planned learning domain; navigation, search, Studies catalogue and homepage are generated from the canonical taxonomy.
- PR description was corrected to reflect that integration and the actual validation boundary.
- A gameplay defect was fixed: after an incorrect legal move, the mate-in-one position now locks until the learner resets it. The prior UI instructed the learner to reset but still accepted more moves, allowing the original one-move exercise to become unsolvable without a reset.
- Added a Chromium regression covering incorrect move → locked position → reset → original position restored.
- Pre-fix integration checkpoint preserved at branch `backup/chess-taxonomy-integration-20261223`, commit `46854c50148ced1cd095fc84cac6e940f36af802`.
- Current PR head after the fix and regression: `fddb50a92009eaf2a33e28c2bb5c4824cfbf61e3`. The current-head Chess-specific and shared checks must complete against this exact SHA; earlier queued/cancelled runs are not evidence for it.
- The PR remains draft. Agent PR evidence is skipped while draft. No merge or deployment is authorized by these changes.
- Scope exclusion: no compiler or Competitive Programming section files/workflows were intentionally changed as part of this continuation.
