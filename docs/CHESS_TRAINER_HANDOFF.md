# Chess trainer handoff — 23 December 2026

## Current integration checkpoint

- Current base: `main` at `26e6fabe485d585606d055b0a0b8ac6041ae6d01`.
- Working branch: `feat/chess-training-foundation-20261223`.
- Source baseline recovered from draft PR #898 without carrying its 375-commit divergence or stale generated exports.
- Known-good imported source snapshot: `backup/chess-current-main-source-import-20261223` at `0caf1c381ec91589013262fb144cc7e886bfc8e1`.
- Current feature commit before this handoff update: `0554c0a1c966cc00004906499ad328be5213ae24`; exact-head CI has not yet run.
- PR #898 remains a historical draft and must not be merged from its stale head. Keep it open until this replacement is validated, then close it as superseded with an explicit link.

## Delivered user experience in this branch

The Chess source workspace now contains a three-position mate-in-one session:
- Three original FEN positions with one keyed solution each.
- A controlled board; legal destinations and move validation remain derived from `chess.js`.
- Per-puzzle attempt count, hint and solution disclosure, move history, reset, next-puzzle progression and session restart.
- The session count advances only when the keyed solution is a real checkmate.
- The controller suite validates all three starting positions and solution SAN/checkmate state using `chess.js`.
- Chromium acceptance covers pointer, keyboard, mobile touch, the full three-puzzle sequence and reset.

This is a bounded tactical-practice foundation, not an adaptive trainer. Attempts are in-memory only and disappear on reload. No player model, mastery estimate, spaced repetition, game import, PGN review, Stockfish analysis or rating estimator is implemented.

## Ownership and reuse

- `chess.js@1.4.0` remains the sole rules/state authority for legal moves, FEN, PGN, promotion, castling, en passant, check, mate, stalemate and history.
- `react-shahmat@2.1.0` remains a controlled board renderer/input adapter only; it does not own rules or learner state.
- Existing Playwright/Chromium, axe-core, Next.js static-export and Studies contracts are reused. No new dependency or persistence store is introduced.
- The original dependency source commits and licences are recorded in `chess-source/README.md` and `third-party-licenses/CHESS-LIBRARIES.txt`.
- The Studies registration adapter exists in `chess-source/registration.ts`, but this branch has not yet wired it into the current-main canonical `shared/studies/registrations.ts` or taxonomy. Do not claim Chess is discoverable on main.
- The public `/chess/` route remains unpublished. Do not change the Cloudflare publisher or production deployment path from this branch.

## Mandatory remaining gates

1. Run exact-head Chess adapter, TypeScript, static export, Chromium and axe checks; fix failures before adding further scope.
2. Integrate the Chess registration and Games & Strategy taxonomy into the current-main Studies generator and regenerate only through the existing scripts. Game Theory must move out of Mathematics into Games & Strategy; do not create a second registry.
3. Complete the required reuse audit in issue #858 for chess-coach, Lila, MyChessCoach, Woodpecker, python-chess, Stockfish, Lichess datasets/APIs, Chess.com Published Data API and current board/training candidates. Earlier selection of chess.js/react-shahmat covers the rules and board only, not the full trainer stack. Record immutable revisions, tests, licence/runtime fit and Take/Borrow/Build/Reject decisions before selecting additional dependencies.
4. Keep FIDE classical 2100 as the primary long-term target and Lichess 2200 as a separate proxy; never convert one rating into the other.
5. Manual NVDA/VoiceOver review remains required. Automated axe and browser tests are not a substitute.
6. Chess is a sixth static-export module. Before publication, reconcile publisher/asset-closure/RSC version-skew work and verify Chess through non-production staging, rollback and exact deployed-route smoke. No production deployment is authorised by this handoff.
7. Only after those gates, wire the public route into homepage/navigation/search and establish privacy-safe durable puzzle/game event contracts through existing Limitless identity/session and approved learner systems.

## Reuse decision

**Borrow.** Recover the previously validated controlled-board/rules implementation, then extend its puzzle controller and tests. Keep `chess.js` authoritative and `react-shahmat` presentation-only. Do not copy the stale branch's generated exports or publisher changes. Do not introduce a new account, progress database, engine or job system.
