# Limitless Chess — tactical training foundation

This is a domain-owned Next.js static-export workspace targeting /chess/. It is not a separate account or learner persistence system.

## Rules and rendering ownership

- chess.js 1.4.0 is the sole rules/state authority for legal move generation, promotions, castling, en passant, check, mate, stalemate, FEN/PGN and history.
- react-shahmat 2.1.0 is used only for board rendering and move input. Limitless supplies the FEN/legal destination map and revalidates every callback against the current chess.js instance.
- The board's built-in useChessGame/useChessRules/ChessRules APIs are not used.
- Piece glyphs are rendered by Limitless through renderPiece; the package's default image-set assets are not consumed.

## Reuse receipts

- chess.js 1.4.0, source commit d43e6683efeefbd07f8c53e8e7a47c62cf612439: TypeScript, Node >=20, BSD-2-Clause. Manifest, licence, rules source, FEN/PGN/history/promotion/castling/check/mate/stalemate tests and perft tests were inspected. Take as rules core.
- react-shahmat 2.1.0, source commit 3d47c326db06d50c811037c319bd7ba433443ed4: React peers >=18, Node >=18, MIT. Controlled props, callbacks, keyboard/promotion behaviour, runtime dependency closure and upstream tests were inspected. Take conditionally as rendering/input layer; the Limitless integration tests remain mandatory.
- Reuse React 19/Next 16 static-export conventions from existing workspaces and the current Playwright/Chromium installation from tools/typing-next-source. No new test-runner dependency is introduced.

See [the full Chess reuse audit](../docs/CHESS_REUSE_AUDIT_2026-12-23.md) for pinned upstream revisions, source/test inspection, alternative board and training candidates, data/API constraints and licence decisions. Current decision: take chess.js as the rules core; borrow react-shahmat only as the controlled board/input layer.

The react-shahmat package lock entry pins the exact registry tarball URL, version and registry-published SHA-512 SRI value: `sha512-pY0cZJHhDuigTMn+hidIvX8gVFFyB50B52L3I8AsWxRq0Nedb4Dewri0H5L0EomJjdce6CMl5PPYq7vaiJRxNw==`. The value was obtained independently with `npm view react-shahmat@2.1.0 dist.integrity` in GitHub Actions and committed to this lockfile. Transitive runtime packages and chess.js also have SHA-512 integrity hashes.

## Delivered scope

- A three-position mate-in-one session with a controlled board, hint/solution reveal, legal-move feedback, per-puzzle reset, next-puzzle progression and visible move history.
- A read-only PGN replay mode accepts pasted PGN or a local `.pgn`/`.txt` file, validates one standard-chess game, and navigates every half-move using the existing `chess.js` parser. Imported games remain in memory and are not added to the learner attempt ledger. Each keyed solution is validated as checkmate by chess.js.
- Adapter tests for stale-move rejection, four promotions, both sides' castling, en passant, checkmate, stalemate, undo and FEN/PGN round-trip.
- Exact source build, type-check, Node tests and Chromium acceptance are executed by open-source-tooling.yml.
- Chess-specific attempt events are stored in the versioned, device-local `limitless.chess.events.v1` record. Each legal move attempt records its FEN, UCI/SAN move, candidate legal moves, correctness, elapsed time, assistance snapshot, stable skill IDs, puzzle-set version and source. The store detects malformed/unknown versions, quota failures and stale-tab conflicts; pending records remain exportable.
- The event record is explicitly excluded from Supabase sync. It is not a second account/progress system and is not cross-device. Mastery remains withheld until at least five distinct puzzles have been observed; that threshold only permits assessment, not a mastery claim.
- No Stockfish/WASM, engine analysis, LLM coaching, rating observations, or production publisher integration.
- The source workspace is excluded from Cloudflare static assets; /chess/ is not published or linked until separate exporter/publisher/deployment integration and exact-head validation.


## Lichess puzzle corpus import

The importer uses the official [Lichess Open Database](https://database.lichess.org/#puzzles) puzzle export (CC0-1.0). It does not call the Lichess API during practice and adds no runtime dependency.

The source is a Zstandard-compressed CSV. Record the archive's published update date from the Lichess database page/HTTP metadata, then stream it through the importer:

```sh
zstd -dc lichess_db_puzzle.csv.zst | node scripts/import-lichess-puzzles.mjs \
  --snapshot 2026-12-01 \
  --output data/lichess/puzzles.sample.json \
  --limit-per-band 250 \
  --oversample 3
```

The verified archive used for the first sample was last modified on 1 December 2026. The importer scans the source once, selects a deterministic hash sample within five puzzle-rating bands, validates selected FENs and every UCI move with the existing `chess.js` authority, and writes a bounded JSON dataset plus a checksum/provenance manifest. The completed scan covered 6,217,718 rows and selected 1,250 validated puzzles (250 per rating band), with no rejected metadata rows or selected candidates. The sample has unique puzzle IDs and unique positions (first four FEN fields).

The source FEN is the position before the opponent's setup move. The importer applies the first UCI move and stores the resulting `positionFen`, `setupMove`, `solverColor`, and remaining solution line separately. This avoids showing the learner the wrong side to move. Source IDs, rating metadata, themes, opening tags, source game URL and dataset version are preserved.

Validation is deliberately scoped and reported: CSV shape and basic metadata are checked on every scanned row; chess.js FEN/move replay is checked for the selected candidate pool, not every record in the full source. Invalid selected candidates are quarantined in the manifest. The importer fails if a rating band cannot fill its requested quota, rather than silently producing a misleadingly balanced dataset.

The learner-facing Lichess mode now uses the multi-move controller and versioned theme-to-skill map. It loads the 1,250-puzzle JSON as a separate static asset on demand, rather than adding the corpus to the initial JavaScript bundle. Attempts are written through the existing Chess-owned, device-local event ledger with source, dataset/mapping version, FEN, UCI/SAN, legal candidates, correctness, elapsed time and assistance state. The verified corpus and provenance manifest are now committed under `public/data/lichess/`. The browser fetch path is therefore backed by the checked-in asset; exact-head runtime validation remains pending.

### Reproducible GitHub Actions import

The dedicated workflow `.github/workflows/chess-lichess-puzzle-import.yml` downloads the current official archive, verifies its Zstandard integrity, records the HTTP `Last-Modified`, ETag, compressed byte count and archive SHA-256, then runs the importer as a stream. It requires a complete scan and exactly 250 chess.js-validated puzzles in each of the five rating bands.

The workflow uploads `puzzles.sample.json` and `puzzles.sample.manifest.json` as a 30-day GitHub Actions artifact. A separate one-time publisher workflow verifies that immutable artifact's checksum, scan count, rating-band counts and CC0 declaration before placing it under `public/data/lichess/`. The learner fetches that file using the configured `/chess` base path. This does not publish the Chess route or enable production deployment. Future corpus refreshes must repeat the import, review and provenance verification rather than silently replacing the committed dataset.


## Multi-move runtime and theme mapping foundation

- `app/chess/lichess-puzzle-line.ts` validates an alternating solver/opponent UCI line with `chess.js`, checks solver colour and current line ply, compares learner moves, applies the recorded opponent response, and stops progression after an incorrect move. It does not assume every puzzle ends in checkmate; completion is determined by exhausting the validated line.
- `app/chess/skills.ts` owns stable Chess skill IDs and the versioned `lichess-theme-map-v1` mapping. It maps tactical and mating tags to stable skill IDs while keeping phase, length, outcome and provenance tags as context. Unknown tags are retained for review.
- The existing `controller.test.mjs` suite includes focused tests for alternating move lines, black-to-move positions, underpromotion and the full pinned theme vocabulary. The learner-facing `LichessPuzzleTraining.tsx` component now consumes the corpus, auto-plays opponent replies, exposes reset/hint/solution/progression controls and records attempts through the existing local event ledger. Exact-head validation remains pending.
- The mapping references Lichess's pinned theme definitions at `lichess-org/lila@d234f8e8cb8e7f8f5fe3da074eead9e01f793b82`, `translation/source/puzzleTheme.xml`.


## Learner session usability

- Difficulty filter: all ratings or one of five source rating bands. Changing the filter resets the active puzzle and session counters.
- Hints reveal the moving piece and its origin square, not the destination.
- Incorrect legal moves are retained in the attempt ledger and lock the current position; the learner can reset, inspect the solution or advance to the next puzzle instead of becoming stuck.
- Context-only source tags remain general practice and do not create fabricated skill evidence.
