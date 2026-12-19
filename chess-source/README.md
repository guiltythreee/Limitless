# Limitless Chess — controlled-board spike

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

The react-shahmat lock entry pins the exact registry tarball URL and version but currently has no SRI integrity value: the release repository lock describes the package as a workspace root and the registry metadata was not available from this execution environment. Transitive runtime packages and chess.js do have sha512 integrity hashes. The package tarball is not yet hash-verified; obtain the registry SRI value before production dependency approval.

## Delivered scope

- One actual mate-in-one puzzle with a controlled board, hint/solution reveal, legal-move feedback, reset and visible move history.
- Adapter tests for stale-move rejection, four promotions, both sides' castling, en passant, checkmate, stalemate, undo and FEN/PGN round-trip.
- Exact source build, type-check, Node tests and Chromium acceptance are executed by open-source-tooling.yml.
- No Stockfish/WASM, engine analysis, LLM coaching, learner event persistence, rating observations, Studies registration, taxonomy node, homepage entry or production publisher integration.
- The source workspace is excluded from Cloudflare static assets; /chess/ is not published or linked until separate exporter/publisher/deployment integration and exact-head validation.
