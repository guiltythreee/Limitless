# Current continuation checkpoint — 24 December 2026

- Successor branch `integrate/chess-trainer-current-main-20261224` is reconciled onto current main `4aa6bd162bb79d8551ddec4e92ef0979e5feb716` by merge commit `3354dc4d89b8d1a874782b7e82629335891881d1`. Stale tracker edits and the already-merged Bookkeys database fix were deliberately excluded; current-main Guesstimation/Game Theory corrections are preserved. Pre-rebase and pre-fix states are preserved at `backup/pr-1448-before-current-main-rebase-20261224` and `backup/pr-1448-before-ci-fixes-20261224`.
- The chess foundation remains private/unpublished: the homepage card is non-interactive “Coming Soon”, `chess-source/` remains excluded from deployed assets, and no public `/chess/` route or production deployment is claimed.
- The local-first scope includes the controlled `react-shahmat` board, authoritative `chess.js` rules, three original mate-in-one positions, 1,250 CC0 Lichess puzzles across five Lichess rating bands, local PGN replay and a local-only attempt ledger. Lichess ratings are not converted to FIDE ratings.
- The earlier exact-head Chess acceptance run had one test-only strict-mode failure: the saved-move count selector matched all three metrics in the history card. The assertion now scopes to the row labelled “Saved Lichess moves” and reads only that row's count. Exact-head CI is pending.
- Manual keyboard/screen-reader and mobile board review is still required before the PR can leave Draft. Stockfish/engine analysis, adaptive training and cross-device sync remain separate decisions; no GPL engine binary or hosted execution service is introduced here.

---

# Chess trainer handoff — 23 December 2026

## Current checkpoint

- Repository: `guiltythreee/Limitless`.
- Current `main` and PR base: `2a69070947d93694a63156b98d3fc746961654c3` (includes the merged Chess roadmap PR #1400). Reconciled into the Chess branch by merge commit `3006cabdcfc04d455a5c261b3b15c1f237298cda`; this checkpoint's code head is zero commits behind main. A documentation-only checkpoint follows that code head.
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
- Chess-owned versioned attempt events are stored under `limitless.chess.events.v1` in browser localStorage. Each legal move attempt records the FEN, selected UCI/SAN move, all legal candidate moves from that position, correctness, elapsed time, stable skill IDs, puzzle-set version/source, attempt number and whether hints/solution were used.
- The store is read-before-write and protects malformed/unknown-version records, quota failures and stale-tab conflicts. Pending attempts remain exportable; the learner can export or clear local history. The key is explicitly excluded from Supabase cloud sync.
- Session recap reports attempts, first-try results, assistance and elapsed time. Cross-session analytics reports accuracy and a 48-hour revision queue for latest incorrect attempts. Skill evidence remains `insufficient-data` until five distinct puzzles; crossing that threshold requests assessment and does not claim mastery.
- Adapter and event-store tests cover legal destinations, stale-move rejection, all four promotions, both sides' castling, en passant, checkmate, stalemate, undo/FEN/PGN, non-mutating reads, persistence/reload, malformed/unsupported records, failed-write retry, stale-tab conflict, export, clear and conservative analytics.
- Chromium acceptance covers pointer, keyboard, mobile touch, the full three-puzzle sequence, assistance tracking, recap, reset and session restart.

This remains a bounded three-puzzle tactical-practice foundation plus deterministic local PGN replay, not an adaptive trainer. Attempt history is device-local and does not sync across devices. No Stockfish analysis, calibrated player model, rating estimator or validated 2100 progression system is implemented.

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
- The current event store is a chess-domain-owned local event ledger, not a replacement for the shared Studies progress contract or a second account system. Cross-device sync is intentionally not enabled; do not add the key to Supabase `SYNC_KEYS` without an explicit privacy/retention and sync-contract review.

## Exact-head validation and release state

- Exact-head Chess validation passed on source commit `4a7981c75edbb6fb564c73e44de4f2138d5aac3f` in [Open-source tooling run #51345865492](https://github.com/guiltythreee/Limitless/actions/runs/51345865492), job [#158628616968](https://github.com/guiltythreee/Limitless/actions/runs/51345865492/job/158628616968).
- The job passed all 20 adapter/event-store tests, TypeScript type-check, Next static export and first-use output checks; Chromium acceptance for pointer, keyboard, mobile touch, full three-puzzle session, assistance, reset, local history persistence/reload, export and clear; axe reported zero violations in desktop/mobile × light/dark. Each axe context reported 34 passes and 2 incomplete checks. Physical Android/iOS testing and native OS file-picker acceptance are still outstanding.
- The green source checkpoint is preserved at `backup/chess-attempt-ledger-build-green-20261223` and `backup/chess-attempt-ledger-e2e-green-20261223`.
- Shared integration passed on the same source head: P6 contract and cloud-sync regression [#51345865073](https://github.com/guiltythreee/Limitless/actions/runs/51345865073), shared study engine [#51345865148](https://github.com/guiltythreee/Limitless/actions/runs/51345865148), content engine [#51345864988](https://github.com/guiltythreee/Limitless/actions/runs/51345864988), and site navigation [#51345864926](https://github.com/guiltythreee/Limitless/actions/runs/51345864926).
- The broad Open-source tooling workflow also runs unrelated Codeforces/offline-compiler checks. Do not change compiler or Competitive Programming work; any failure there is separate from Chess validation.
- The Agent PR evidence check is skipped while the PR is draft; that is not a pass. The PR remains draft pending the next Chess curriculum phase and manual accessibility/device validation.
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


## Latest continuation — 23 December 2026, 18:40 IST

- Preserved the last green pre-event checkpoint at `backup/chess-three-puzzle-green-20261223` (commit `fc2acfa34afb1ff2fb6e48b2cd3e919004dd7947`).
- Added chess-specific attempt event schema, local event store, conservative analytics and revision queue. This is deliberately separate from the generic Studies Activity schema because chess attempts include FEN, UCI/SAN moves and candidate-move sets.
- The event store uses `limitless.chess.events.v1`, schema version 1, and a 5,000-event safety cap. It uses localStorage read-before-write checks, stale-tab conflict protection, pending-write retry, preserved malformed/unsupported payloads, JSON export (including the conflicting record) and explicit clear. Storage failures are surfaced through the shared storage-health contract. The key is excluded from Supabase sync.
- Starter puzzles now carry stable skill IDs and the set version `starter-v1`. Each legal move attempt snapshots FEN, legal candidates, selected move, elapsed time, correctness and assistance state.
- The learner-facing session recap now includes first-attempt outcomes and cross-session local attempt accuracy, recent attempts, review-due count and skill-evidence status. Local history can be exported or cleared from the workspace. It explicitly states that local history is not synced and that the small sample does not estimate rating/mastery. Attempt numbering is scoped to each session.
- Added store/analytics contract tests and expanded browser acceptance for hint/solution evidence, recap, reset and restart.
- Validated Chess source commit: `4a7981c75edbb6fb564c73e44de4f2138d5aac3f`; the exact-head Chess job and shared integration checks passed. The subsequent handoff/tracker edit is documentation-only. The branch remains a draft; no production publishing or route exposure is enabled.


## Validation follow-up — 23 December 2026, 18:45 IST

- The first full event-ledger build exposed a Turbopack workspace-root issue: Next could type-check the shared storage-health import but could not bundle a file outside `chess-source`.
- Reused the exact monorepo pattern already used by Metallurgy, Probability and Logical Reasoning: `turbopack.root = path.resolve(process.cwd(), "..")`. The shared storage-health contract remains the single source; no duplicate implementation was introduced.
- Source commit `4a7981c75edbb6fb564c73e44de4f2138d5aac3f` passed the full Chess validation job: 20/20 adapter/event-store tests, type-check, static export, Chromium acceptance and axe desktop/mobile × light/dark with zero violations.
- The Supabase allowlist regression, Studies engine, content-registration integrity, generated catalogue and site navigation checks also passed. Chess attempt history remains local-only and excluded from cloud sync.
- No compiler or Competitive Programming source/section files were changed. The PR remains draft; no merge, public route exposure or production deployment occurred.


## Latest continuation — 23 December 2026, exact-head validation and review

- PR #1370 head remains `78e8f84cff7fc1f00214b033f79f485fb54cbe26`; the PR remains open and draft.
- Current `main` is `60149039cfb0d26d60f8df1886419341ef903c71`. It is one commit ahead of the PR base due to an unrelated Math-Verify change (`fix(math-verification): fail closed on ambiguous answer pairs`). GitHub reports the PR mergeable, but the feature branch has not been updated with that commit. No broad merge or unrelated math changes were introduced into Chess.
- Exact-head workflow run [#51349570865](https://github.com/guiltythreee/Limitless/actions/runs/51349570865) completed: Chess controlled-board source/rules/Chromium acceptance passed, integration-health report passed, OSV differential PR scan passed, and the full check-run collection reported 40 successful, 15 skipped, zero failed and zero pending. The 15 skipped jobs include the Agent PR evidence gate (draft-only condition), deployment and unrelated conditional/scheduled/manual jobs; skipped is not a pass.
- Chess validation job [#158641520043](https://github.com/guiltythreee/Limitless/actions/runs/51349570865/job/158641520043) passed the adapter tests, TypeScript type-check, static export, first-use export checks, Chromium acceptance and axe desktop/mobile × light/dark audit.
- Inspected the learner-facing component and automated accessibility contracts: the board exposes 64 uniquely named squares, a labelled board group, keyboard navigation, polite atomic move feedback, and hint/solution disclosure relationships. These are code/automation findings, not a manual screen-reader result.
- PR description now contains the required user-outcome, product-acceptance, ecosystem/reuse, reuse-decision and validation evidence sections. The Agent PR evidence workflow intentionally skips drafts and must be rerun after a future ready-for-review transition.
- Manual NVDA and VoiceOver acceptance remains outstanding. The actual board interaction, focus order, square/piece announcements, move feedback, hint/solution disclosure and reset/next-puzzle controls must be exercised with real screen readers. Do not substitute axe or keyboard automation for this review.
- No merge, public `/chess/` route, Cloudflare publication or production deployment occurred. No compiler or Competitive Programming development files were changed.
- Next authorized step: complete manual NVDA/VoiceOver review, then reconcile the one-commit mainline delta, rerun exact-head validation, and only then consider ready-for-review status.


## Mainline reconciliation — 23 December 2026

- The previous Chess head `1f992a2d90ba4e64441a4836d3fb1e5d7666715e` is preserved at `backup/chess-pr1370-before-main-reconcile-20261223`.
- Current `main` commit `60149039cfb0d26d60f8df1886419341ef903c71` has been merged into the Chess feature branch by merge commit `9d831c52822ee9733aed49ab8658569887a6fb5f`. Its parents are the prior Chess head and current main. The four mainline Math-Verify changes did not overlap Chess files.
- The candidate now has zero commits behind current main. A new exact-head workflow set is queued; earlier green evidence for `1f992a2d...` does not validate the merge commit. Confirm Chess acceptance, shared integrations, and full required checks on `9d831c...` before changing PR state.
- PR #1370 remains draft. Manual NVDA and VoiceOver testing remains a hard acceptance gate. No public route, production deployment, or merge is authorized by this reconciliation.
- No compiler or Competitive Programming source development was performed; the mainline Math-Verify commit was integrated solely to bring the candidate up to date with main.


## Latest continuation — 23 December 2026, post-reconciliation exact-head validation

- Current PR #1370 head: `cde156707dc6e81cb31cfab729342ffb37a8c2df`; base `main` at `60149039cfb0d26d60f8df1886419341ef903c71`. GitHub reports open, draft, mergeable and unmerged.
- The exact-head workflow set has completed. The Chess controlled-board job passed all 7 Chromium acceptance tests, TypeScript, adapter/dependency checks, static export and first-use verification. Axe reported zero violations in desktop/mobile × light/dark, with two incomplete checks in each configuration.
- Open-source tooling validation run [#51359101091](https://github.com/guiltythreee/Limitless/actions/runs/51359101091) completed successfully. Lighthouse CI ran both configured lab routes, passed its assertions and uploaded [artifact #17673278041](https://github.com/guiltythreee/Limitless/actions/runs/51359101091/artifacts/17673278041). Python verifiers, workflow security, OSV differential scan, EPUB quality, JupyterLite build, upstream drift report and Chess acceptance also passed.
- Exact-head shared checks passed for navigation, downloads, search, Bookkeys, study engine, content processing, Mathematics modules, offline export, dashboard, homepage, P6, Metallurgy and static-export staging. Deployment workflow passed validation but skipped deployment; no production deployment occurred.
- Agent PR evidence remains skipped because the PR is draft. This is not a pass. Do not mark ready merely to trigger the gate while human accessibility acceptance is incomplete.
- Manual NVDA and VoiceOver acceptance remains a hard blocker. The human tester must exercise board entry and exit, initial focus, all 64 square names, piece/square announcements, keyboard navigation and move selection, polite move-result announcements, illegal/stale move handling, hint and solution disclosure, move history, reset, next puzzle, restart, and local attempt-history controls. Record screen reader, OS/browser versions, pass/fail per item, and any reproduction steps. Test both keyboard-only and screen-reader navigation. Do not infer success from axe or Playwright.
- Physical Android/iOS acceptance is also not claimed. This can remain a separate release acceptance item; it must not be represented as passed.
- Release boundary unchanged: PR remains draft/unmerged; public `/chess/` route remains unpublished; no production deployment; no cloud sync for Chess attempt history. No compiler or Competitive Programming source development was performed in this continuation.
- Next step after a real human NVDA/VoiceOver result: record the evidence, address any findings, rerun exact-head checks after code changes, then decide whether to mark ready and run Agent PR evidence. Production publishing remains a separate gate.


## Chess PR #1370 — screen-reader automation hardening — 24 December 2026

- Preserved the pre-change PR head `58baccd2f4501f60a2968fcc5cef1ee1da90f2bd` at `backup/chess-pr1370-before-sr-contract-20261224`.
- Extended the existing Playwright Chess acceptance suite (no new runner or dependency): keyboard navigation now asserts that `aria-activedescendant` resolves to an actual labelled square button inside the board; pointer and keyboard moves assert that the board's polite live region announces the move; keyboard acceptance also checks that Tab exits the board to the next control.
- Source/test commit: `80f07a18af1c2403e106604a6172b161248dfcc2`.
- Exact-head workflow [#51412241661](https://github.com/guiltythreee/Limitless/actions/runs/51412241661) was queued at this checkpoint. No pass is claimed until its Chess job and required shared checks complete.
- Closed stale predecessor PR [#898](https://github.com/guiltythreee/Limitless/pull/898) as superseded by #1370. Its branch and historical work remain preserved; it was not merged.
- PR #1370 remains draft and unmerged. Manual NVDA and VoiceOver acceptance remains a hard gate; no public Chess route or production deployment is authorized. Physical Android/iOS acceptance is still unclaimed.
- No compiler or Competitive Programming files/workflows were changed.


## Mainline and accessibility follow-up — 24 December 2026

- Current `main` is `3623ab090db78baa21886c26107b4b594dd71a46`. Probability #1369, Statistics #1367 and Logical Reasoning #1366 static exports were merged after their exact-head source-freshness, isolated asset-tree and Agent evidence checks passed. Docling/OCR and EPUB fixture follow-up #1379 is also merged.
- Freshness-gated release run [#51413246661](https://github.com/guiltythreee/Limitless/actions/runs/51413246661) completed, but actual Cloudflare Worker/static-asset deployment steps were skipped. The release gate found Linear Algebra and Metallurgy exports stale; no production deployment is claimed.
- Old export PRs #1365 and #1368 must not be merged: their `.source-commit` values refer to the older `26e6fabe...` checkpoint and the mainline freshness gate rejected them. Source-workspace documentation PR #1384 is open and runs both module builds on its exact head; after merge, the main-branch publishers should generate fresh export PRs. Those export PRs must pass freshness checks before deployment.
- Tooling PR #1376 is now dirty because merged PR #1379 changed overlapping OCR/EPUB files. It remains open and must be reconciled/reviewed before any merge.
- Chess branch pre-reconciliation head `a188528d2d2e6ffaee38acac2e02434fc95c1f0d` is preserved at `backup/chess-pr1370-before-mainline-reconcile-20261224`.
- Reconciled `.github/workflows/open-source-tooling.yml` by retaining current-main Docling/Tesseract and pinned EPUB fixture validation while restoring Chess source path filters, the Chess controlled-board validation job and its integration-health dependency. The project tracker is reconciled against current main without discarding the mainline Docling follow-up.
- The added Playwright assertions are in source/test commit `80f07a18af1c2403e106604a6172b161248dfcc2`: active-descendant ownership/label, polite board live-region announcements after pointer and keyboard moves, and Tab exit from the board. Earlier exact-head runs were cancelled while concurrent branch/workflow updates were being made. No pass is claimed for this new coverage until the reconciled-head workflow completes.
- PR #1370 remains draft and unmerged. Manual NVDA and VoiceOver acceptance remains a hard gate; automated axe and Chromium tests do not replace it. No public `/chess/` route or production deployment is authorized.
- Stale predecessor PR #898 is closed as superseded; its branch and historical work remain preserved.
- The browser engine audit now conditionally selects `nmrugg/stockfish.js@19.0.2` lite-single as the leading technical candidate. It is GPL-3.0; explicit owner approval of distribution/source/notice/asset policy is required before adding any package or binary. No engine package or WASM asset has been added.
- No compiler or Competitive Programming files/workflows were changed.

## PGN replay implementation — 24 December 2026

- Preserved the prior tested checkpoint at `backup/chess-pr1370-before-current-main-reconcile-20261224`, head `79895d1bc43623ecdd8282c1f18c387d17d2d2f2`.
- Reconciled the Chess branch with current main `1f676aaacb134576dfdda14abdde6cc5293fc222` using a two-parent merge commit `2931a500ed8493c3393a5adef41801251b42dbdc`; no paths overlapped the 14 intervening mainline changes. The mainline CP files were not touched.
- Added `PgnReplay.tsx`: local text/file import, one-game standard-chess validation through the existing `pgn.ts`, board reconstruction for each ply, move-list navigation, previous/next/start/end controls and a move slider. It is read-only and does not persist imported PGNs or add them to the attempt ledger.
- Added responsive replay styling and two Chromium acceptance cases for text import, file import, invalid input, board rendering and move navigation. Existing PGN parser tests remain the parser-level contract.
- Latest source head: `d6d62cdfcfe13f511cf3cf340fbf431f2cb2d6ed`. Exact-head CI has been queued; no pass is claimed yet. Check Chess source validation and integration-health results before further changes.
- Manual NVDA/VoiceOver acceptance remains outstanding. The new replay controls also need screen-reader review: import error, move navigation announcements, slider value, move-list current-state announcement and keyboard exit.
- No public route, production publication, engine binary, Stockfish/WASM, cross-device sync, compiler or CP work was added.
- Next: fix exact-head CI findings; then harden PGN import edge cases and accessibility based on actual evidence. Keep PR #1370 draft until manual screen-reader acceptance is recorded.


## PGN replay accessibility refinement — 24 December 2026

- Added `aria-current="step"` to the active replay ply (including the initial position) so assistive technology can identify the selected move in the SAN list.
- Extended the existing Chromium acceptance case to assert the current move's accessible state.
- Latest source/test commit at this point: `642402d1eb83cb9bd72113fade7ec56fe07f1586`. Re-run the exact-head Chess job and inspect its output; this is a new assertion and must not inherit a prior pass.


- Follow-up accessibility refinement: the PGN file input is keyboard-focusable with a visible focus outline on its associated label; no custom upload service or remote file handling is involved. Source commits: `7efdd5e6f5d17344eb98c4141149d84766cc9b6b` and `5c959659cd4f8ea0e031f375b78be6366b266031`.


- Extended the same Chromium replay acceptance to verify the file input receives keyboard focus with a visible label outline, and that the live region announces the selected SAN move during navigation. Test commit: `8ec610cf6cf04c9d5749ebad216c452af974ae78`.


## PGN terminal-state coverage — 24 December 2026

- Added parser regression cases for a checkmate-ending PGN and a zero-ply insufficient-material draw. These verify that replay metadata is derived from the final `chess.js` rules state, not inferred only from the PGN result tag.
- Test commit: `273dec12af430d78fa9963549b4a72b5eea91c9f`. Exact-head CI is required before treating the new cases as passed.


- Acceptance-fixture review caught and corrected an escaped-newline defect in the local PGN file fixture: the test now supplies real PGN line breaks rather than literal backslash-n characters. This was a test-fixture correction, not a product parser change. Commit: `913e205a02edda74293500b8554999834826367f`.


## Lichess puzzle import pipeline — 24 December 2026

- Added `chess-source/scripts/import-lichess-puzzles.mjs` and focused Node tests in `scripts/import-lichess-puzzles.test.mjs`; the existing `test:adapter` command now runs them. No dependency or lockfile change.
- Source: official Lichess Open Database puzzle CSV (CC0-1.0), schema fields `PuzzleId,FEN,Moves,Rating,RatingDeviation,Popularity,NbPlays,Themes,GameUrl,OpeningTags,DailyDate`. The importer accepts decompressed CSV from stdin or a local CSV file; `zstd -dc` remains an external acquisition/decompression step.
- The import scans rows, checks required CSV shape and metadata, uses a deterministic hash-based candidate pool stratified across five rating bands, then replays selected candidate FEN/UCI lines through the existing `chess.js` authority. It stores the opponent setup move separately from the learner solution and captures the actual post-setup puzzle FEN and solver side.
- Writes a bounded JSON sample and a manifest with snapshot date, normalized input hash, output checksum, scan/selection counts, rating-band coverage and rejected-candidate reasons. Default output cap is 250 puzzles per band (1,250 total); no full database is committed or sent to the browser.
- Validation scope is explicit: metadata/CSV checks run for all scanned rows; chess.js FEN and move replay run for the bounded candidate pool, not every source row. The importer fails closed if it cannot fill a requested band.
- No actual corpus archive has yet been imported; no learner-facing puzzle selection, Lichess rating interpretation or skill mapping is wired in yet. Next: exact-head importer tests, inspect results, then run the importer against a dated official archive and review the generated sample before integrating it into practice.


## Roadmap consolidation — 24 December 2026

- The canonical internal product/engineering roadmap is now merged into main via [PR #1400](https://github.com/guiltythreee/Limitless/pull/1400), merge commit `2a69070947d93694a63156b98d3fc746961654c3`.
- The roadmap now records the Lichess importer as implemented tooling, while actual archive import, dataset review, runtime integration, skill mapping and adaptive recommendations remain incomplete.
- Active implementation remains PR #1370. The importer changes are on its reconciled branch; exact-head CI must be read from the latest PR head after this documentation checkpoint.

## Lichess archive execution workflow — 24 December 2026

- Official source verified at [Lichess Open Database](https://database.lichess.org/#puzzles): 6,217,718 rated/tagged puzzles, CSV schema matching the importer, CC0 database terms, archive snapshot displayed as 2026-12-02. This is source evidence, not an imported corpus.
- Added `.github/workflows/chess-lichess-puzzle-import.yml`. It downloads the official Zstandard archive, checks archive integrity, captures HTTP Last-Modified/ETag/byte count/archive SHA-256, streams the full CSV through the existing deterministic importer, and uploads the 1,250-puzzle sample plus provenance manifest as a 30-day artifact. It does not commit generated data, modify learner runtime, or publish Chess.
- Added the workflow procedure and artifact boundary to `chess-source/README.md`.
- Existing Chess source validation was independently inspected on commit `9f61d4290349d716b05f663d79185b774253d070`: [Open-source tooling run #51426638613](https://github.com/guiltythreee/Limitless/actions/runs/51426638613), job `Chess controlled-board source, rules and Chromium acceptance`, passed. Its `npm run test:adapter` executed 32 tests, including the importer tests (32 passed, 0 failed); typecheck, static build, Chromium acceptance and desktop/mobile × light/dark axe audit also passed. This is the last completed exact code-validation head before the import workflow was added.
- Import workflow run [#51429369586](https://github.com/guiltythreee/Limitless/actions/runs/51429369586) was created by workflow commit `c5ba705464f883fa6486610e82fa5c78281b0b84`; status at this handoff update: queued. No artifact or successful full-archive scan is claimed yet.
- The repository default branch advanced to `9683196f189ef3d7939584fe85a805b3b364acef` with an unrelated Bookkeys source-backup format fix. Its two changed Bookkeys files were copied onto this Chess branch without overwriting Chess work; the PR still needs a final merge-base reconciliation and exact-head validation before ready/merge.
- The import workflow deliberately produces a review artifact rather than silently committing or bundling a dataset. After the archive scan succeeds, inspect the manifest and sample quality, then implement the local runtime catalogue/selection adapter and map Lichess themes to stable Chess skill IDs. Do not wire a dataset until the artifact is reviewed.
- Stockfish remains outside this milestone and still requires the documented GPL distribution/source approval. No compiler or Competitive Programming files were changed.


## Multi-move Lichess line controller foundation — 24 December 2026

- Current `main` is `9683196f189ef3d7939584fe85a805b3b364acef`; PR #1370 is open/draft and GitHub reports the branch at `fa59c6844b0f25df4b277a39117dd898b2bf18a9`, 169 commits ahead and zero behind. The PR base SHA matches current main.
- Preserved the pre-controller state at `backup/chess-pre-multimove-runtime-20261224` before changing the implementation.
- Added `chess-source/app/chess/lichess-puzzle-line.ts`, a typed multi-move line controller that validates the complete alternating UCI line through the existing `chess.js` rules authority, checks the solver colour, compares the learner's move with the expected line, automatically applies the opponent response, and reports whether the line is complete. Incorrect legal moves return a failed position without mutating the prior authoritative game.
- Extended the existing `controller.test.mjs` suite with tests for two learner moves plus automatic opponent responses, incorrect legal moves and progression lock, wrong solver colour, illegal recorded replies, and a mating opponent response. The existing `test:adapter` script already includes this test file; no second runner or dependency was added.
- **Verification pending:** the current PR head is `fa59c6844b0f25df4b277a39117dd898b2bf18a9`; no exact-head CI result has been returned for the new controller tests yet. Do not mark this helper tested or the learner experience integrated.
- The helper is not yet connected to `ChessPuzzle.tsx`; the three original mate-in-one puzzles remain the only learner-facing training set. The Lichess archive workflow [#51429369586](https://github.com/guiltythreee/Limitless/actions/runs/51429369586) is still running at the archive-download step; no artifact has been produced or reviewed.
- Next: finish the archive download/import, inspect the actual sample and manifest, then integrate the reviewed dataset into the existing trainer using this multi-move controller and versioned theme-to-skill mapping. Preserve the local-only attempt ledger and do not bundle the full source corpus.
- Manual NVDA/VoiceOver review, Stockfish GPL distribution approval, public route, and production deployment remain separate gates. No compiler or Competitive Programming files were changed.


## Versioned Lichess theme mapping — 24 December 2026

- Inspected the upstream Lichess theme definitions at immutable `lichess-org/lila` revision `d234f8e8cb8e7f8f5fe3da074eead9e01f793b82`, file `translation/source/puzzleTheme.xml` (blob `c88e66c582bac29d00cc6cc3262a1dfc328ea385`). This is a taxonomy reference only; no upstream implementation code was copied.
- Added `chess-source/app/chess/skills.ts` as the canonical stable Chess skill-ID list and versioned mapping (`lichess-theme-map-v1`). Existing `mate-in-one`, `king-safety` and `queen-coordination` IDs are preserved.
- Tactical/mating themes map to one or more stable skill IDs. Phase, puzzle-length, evaluation-outcome and game-provenance tags are retained separately as context, not treated as demonstrated skills. Unrecognized tags are returned for review rather than dropped. Prototype-like unknown keys are guarded with own-property lookup.
- `puzzle.ts` now imports/re-exports the central `ChessSkillId` type. The existing controller test suite includes mapping, deduplication, context-tag, unknown-tag and canonical-ID checks.
- Exact-head CI is still pending; the mapping has not yet been validated by the repository runner or applied to an imported dataset. No learner-facing puzzle catalogue is wired yet.


## Mainline follow-up and exact current branch state — 24 December 2026

- `main` advanced from `9683196f189ef3d7939584fe85a805b3b364acef` to `d4bb7eb8fd5d6ef557ec3448e88ffdcd4f404ff7` via PR #1396, an unrelated Bookkeys late-IndexedDB-open fix.
- Preserved the prior Chess state at `backup/chess-pre-mainline-merge-20261224` before reconciling those paths. The mainline delta changed only `tools/typing-next-source/src/domain/persistence/bookkeys-v1-database.ts` and its test; both files were copied verbatim from current main onto the Chess branch. No Chess or CP files overlapped.
- Current branch head: `e1d5babb5174ba79ffff76e2639f017aea2f753b`. It is 187 commits ahead and one commit behind current main by ancestry; the one behind commit is the unrelated Bookkeys fix whose two changed file contents are now present on the branch. GitHub currently reports the PR mergeable. Do not describe the branch as zero commits behind until ancestry is reconciled.
- The exact-head workflow/status lookup currently returns no checks for this head. The new multi-move controller and theme mapping therefore remain unvalidated by CI.
- Lichess archive workflow [#51429369586](https://github.com/guiltythreee/Limitless/actions/runs/51429369586) remains in progress at archive download; no artifact is available yet.


## Multi-move and theme-map test expansion — 24 December 2026

- Added black-to-move and underpromotion cases to the multi-move line tests. The tests now cover automatic replies, multi-turn continuation, legal-but-wrong move lock, invalid solver colour, invalid recorded reply, mating response, Black as solver, and explicit underpromotion.
- Expanded the versioned theme map with a full-vocabulary regression against the pinned Lichess `puzzleTheme.xml` keys. The mapping now classifies all theme keys from that source as either skill mappings or context-only tags; unknown tags remain reviewable. Skill mappings were tightened to avoid equating opening-phase labels with opening knowledge or attack labels with general strategic planning.
- Current PR #1370 code head: `700bef55bf01ee7f8c7ff953c84adb21b57d50a0`; the latest documentation/tracker commits follow it. The PR remains mergeable and draft. Main is `d4bb7eb8fd5d6ef557ec3448e88ffdcd4f404ff7`; branch ancestry remains one commit behind (the unrelated Bookkeys change whose two files were copied verbatim), so do not claim zero-behind.
- No exact-head Actions checks are visible for this code head; all new controller and mapping tests remain unvalidated until the repository runner executes them.

- Preserved this current implementation checkpoint at `backup/chess-lichess-multimove-skill-foundation-20261224` (head `615acfd2f33f5aa38d11eb74bea369498d6f74f5`) before the next integration stage.


## Lichess corpus review and learner runtime integration — 24 December 2026

- Preserved the pre-runtime integration checkpoint at `backup/chess-pre-lichess-runtime-validation-20261224` (created from the branch before the corpus UI integration).
- Official import workflow [#51429369586](https://github.com/guiltythreee/Limitless/actions/runs/51429369586) completed successfully. It downloaded and integrity-checked the 311,006,374-byte archive, scanned 6,217,718 rows, and selected 1,250 chess.js-validated puzzles (250 in each rating band). No metadata rows or selected candidates were rejected.
- Artifact `17705105808` was downloaded and inspected. Dataset SHA-256: `66a36b2df5d5a0ed05ab13a918275791acf9db1265b282e64f73141760f03b41`; archive SHA-256: `5ca83388981ff2f480ebc2e18f532bef820ec89312ec0583cd5c19a9d52ef12a`. The sample has unique puzzle IDs and unique positions (first four FEN fields). The source snapshot is 2026-12-01; the manifest's HTTP header values are trimmed before publication.
- Corpus inspection found one theme missing from the skill map: `enPassant`. Added its tactical-pattern/candidate-move mapping and included it in the regression vocabulary. All 66 distinct tags present in the sample now map to stable skill IDs or explicit context categories; no sample tag remains unmapped. A further quality pass found 262 puzzles with context-only tags and no defensible skill label. They remain usable general practice: the ledger accepts empty skill IDs only for Lichess records, and these attempts count toward overall practice/revision but not skill mastery. The UI explains this distinction.
- Added `LichessPuzzleTraining.tsx` and connected it to the existing Chess activity switch. It lazily fetches the bounded JSON from `/chess/data/lichess/puzzles.sample.json`, avoiding a 1.1 MB addition to the initial JavaScript bundle. The UI uses the multi-move controller, automatically plays opponent replies, supports Black-to-move orientation, reset, hint/solution disclosure and progression.
- Lichess attempts are routed through the existing parent-owned `limitless.chess.events.v1` local ledger. No second event store was introduced; events retain dataset and skill-map versions and remain excluded from Supabase sync.
- Added `scripts/lichess-corpus.test.mjs` to verify archive/output checksums, complete scan/provenance, rating-band balance, setup moves, every UCI/SAN continuation, unique positions and complete theme mapping. It is now included in `test:adapter`; it will execute once the publisher commits the required public static asset.
- Static-asset publication workflow [#51436768887](https://github.com/guiltythreee/Limitless/actions/runs/51436768887) is queued to download the already-reviewed immutable artifact, verify it, and commit it under `chess-source/public/data/lichess/`. The imported artifact was independently downloaded and its checksum, 1,250 records, rating-band balance and unique IDs/positions were rechecked locally. Until the publisher commits it, the lazy runtime fetch cannot be considered end-to-end complete.
- Dedicated Chess validation workflow [#51434299726](https://github.com/guiltythreee/Limitless/actions/runs/51434299726) is queued; prior runs were cancelled by newer branch commits. **No exact-head pass is claimed for the new runtime, corpus test or enPassant mapping.**
- Current main is `d4bb7eb8fd5d6ef557ec3448e88ffdcd4f404ff7`. PR #1370 remains draft and mergeable; the branch is one commit behind by ancestry, with the Bookkeys source/test changes copied verbatim. The latest PR head before this handoff update is `3d2784e92807932966fa04750c9388f9a075092b`.
- Stockfish distribution/licensing, manual NVDA/VoiceOver review, physical Android/iOS acceptance, public `/chess/` route and production deployment remain separate gates. No Compiler or Competitive Programming work was changed.

## Training usability continuation — 24 December 2026

- Added a learner-facing difficulty filter for the five balanced Lichess rating bands (under 1200, 1200–1599, 1600–1999, 2000–2399, 2400+), plus an all-ratings view. Changing bands resets the active puzzle and session counters so attempts from different selections are not mixed.
- Kept the default corpus order unchanged; the pinned first-puzzle browser fixture remains stable.
- Improved the first hint to identify the piece and source square without revealing the destination.
- These are runtime/UI changes only. The static corpus publisher and exact-head validation are still queued; no green status is claimed for these latest commits. No public route, Stockfish integration or production deployment.


## Published corpus and missed-puzzle progression — 24 December 2026

- Publisher workflow [#51436768887](https://github.com/guiltythreee/Limitless/actions/runs/51436768887) completed successfully. It verified the immutable import artifact and committed the corpus plus manifest under `chess-source/public/data/lichess/`. The 1,250-puzzle asset is now present at the exact URL used by the learner component; checksum: `66a36b2df5d5a0ed05ab13a918275791acf9db1265b282e64f73141760f03b41`.
- Added rating-band selection, an origin-square/piece hint, and a recovery path after an incorrect move. A failed attempt remains recorded; the learner may reset, reveal the line or advance.
- Validation run [#51438183678](https://github.com/guiltythreee/Limitless/actions/runs/51438183678) was cancelled and did not validate the latest runtime. The dedicated workflow currently covers adapter/event/PGN/importer/corpus tests, typecheck and static build; the separate Playwright Lichess acceptance exists but is not yet wired into that workflow. No green exact-head claim.
- Current branch is two commits behind `main` by ancestry, with GitHub reporting it mergeable. Reconcile current main before declaring the PR ready; do not treat mergeability as proof of zero-behind ancestry.
- No production deployment, public route exposure or Stockfish integration.


## Puzzle-specific historical feedback — 24 December 2026

- The Lichess trainer now receives only Lichess-origin records from the existing local attempt ledger and displays the saved Lichess move count, previous moves attempted on the current puzzle, and historical move accuracy for that puzzle.
- The metric is explicitly labelled as per-move accuracy, not puzzle-solving accuracy or player rating. It does not promote a small sample into a mastery claim.


## Revision queue refinement — 24 December 2026

- Preserved the immediately preceding branch head at `backup/chess-before-revision-queue-refinement-20261224` before changing the analytics contract.
- Revision identity now includes source, puzzle-set version and puzzle ID. Identically named puzzles from different datasets or origins no longer collapse into one review item.
- The 48-hour queue now ranks repeated incorrect attempts ahead of single misses, then orders ties by due time. Each item exposes its incorrect-attempt count and provenance.
- This is deliberately still move-attempt evidence: the ledger does not yet record a separate explicit whole-puzzle outcome, so the queue does not claim a puzzle-solving failure rate or mastery.
- Added a focused regression test for repeated-miss ordering and source/version isolation in the existing `events.test.mjs` suite. No new dependency, storage key, schema version or test runner.
- Commits: analytics `a40eac4b20654efa1014c421e58ea6128dd56a85`; regression `48f6a88f6f97227b0d58d7893d17045bbc2790f9`. Exact-head workflow checks have not yet appeared; no test pass is claimed.
