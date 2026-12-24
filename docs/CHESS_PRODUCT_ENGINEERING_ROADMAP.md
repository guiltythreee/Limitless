# Chess Product & Engineering Roadmap

**Status:** canonical internal product and engineering plan  
**Owner outcome:** FIDE classical 2100; Lichess 2200 is a separate training-platform proxy  
**Authority:** [Issue #858](https://github.com/guiltythreee/Limitless/issues/858)  
**Implementation:** [Chess PR #1370](https://github.com/guiltythreee/Limitless/pull/1370)  
**Related evidence:** [Reuse audit](CHESS_REUSE_AUDIT_2026-12-23.md) · [Chess handoff](CHESS_TRAINER_HANDOFF.md)

This document consolidates product scope, architecture boundaries, reuse decisions, data strategy, learning model, curriculum, delivery phases and release gates. It is an internal engineering artifact, not learner-facing product copy. Issue #858 remains the requirements and acceptance authority.

## 1. Product outcome

Build a personalised chess-learning system that helps a learner improve through deliberate practice, analysis of their own games, diagnosis of recurring weaknesses, targeted training, retention and transfer to real games.

The system must close this loop:

1. **Observe:** collect puzzle attempts and learner-authorised game evidence.
2. **Analyse:** validate positions and moves; use Stockfish for engine evaluation and candidate variations.
3. **Diagnose:** identify recurring skill-level errors with evidence and calibrated confidence.
4. **Prescribe:** select the next useful lesson, exercise, review or game-analysis task.
5. **Train:** practise the specific skill with concise feedback.
6. **Retain:** schedule retrieval and spaced review.
7. **Verify transfer:** check whether the skill appears in later games, not just whether a puzzle was solved.
8. **Recalibrate:** update the learner model only when sufficient new evidence exists.

A correct answer, completed lesson, engine score or platform rating alone is not proof of durable chess skill.

### Rating and measurement contract

- Primary long-term outcome: **FIDE classical 2100**.
- Secondary training-platform benchmark: **Lichess 2200**.
- These are separate rating pools, not a conversion pair or equivalence.
- Store every rating observation with provider, pool, time control, rating type, date, sample size and source.
- Keep Lichess rapid, blitz and classical observations separate. Track FIDE classical only from verified, learner-authorised evidence.
- Measure skill acquisition, delayed retention and transfer alongside rating history and game outcomes.
- Do not promise that the product will cause a 2100 rating. Calibrate with real learners and report uncertainty.

## 2. Product surfaces and learner journeys

Expose a small number of coherent activities rather than a dashboard of disconnected feature cards.

### A. Practice now

The primary entry point selects one useful activity from current evidence: a targeted puzzle/calculation set, a review item due, a diagnosed weakness, or a short curriculum exercise when personal evidence is insufficient. Show one primary next action; reveal the reason and alternatives progressively.

### B. Puzzles and calculation

- Large, curated Lichess-derived puzzle pool with stable IDs, source/version metadata, rating and rating deviation, popularity/plays and tactical themes.
- Filter and recommend by theme, estimated difficulty, learner skill evidence and review state.
- Record first attempt separately from retries; capture time, candidate moves where available, hints, solution disclosure and legal failed attempts.
- Validate every move with chess.js. Accept a solution only when the authoritative rules state and stored solution agree.
- Support tactical motifs, defensive moves, calculation depth and eventually multi-line candidate selection.
- Never treat puzzle rating as a direct estimate of learner Elo.

### C. Game import and review

- Import PGN pasted or selected locally; optionally fetch public games from Lichess or Chess.com after explicit learner action and consent.
- Keep imported games local by default. Do not infer permission to access private games or submit/play moves.
- Validate PGN, headers, FEN and every ply with chess.js; reject unsupported variants explicitly.
- Analyse critical positions with Stockfish: blunders, mistakes, inaccuracies, missed wins/defences, tactical opportunities, candidate moves, principal variations and evaluation swing.
- Include time usage when source PGN contains clock annotations.
- Link every engine claim to the exact game, ply, FEN, engine version and analysis settings.

### D. Player Insights

Show recurring patterns supported by evidence, not generic personality labels:

- Skill/pattern name and concise explanation.
- Supporting game positions and puzzle attempts.
- Independent observation count and observation window.
- Severity, confidence and trend, with uncertainty visible.
- Counter-evidence and cases where the learner handled the pattern correctly.
- The next targeted activity, with a direct route into practice.

Do not display a diagnosis when evidence is insufficient. Do not infer a recurring weakness from one game or one puzzle.

### E. Curriculum and guided study

Provide coherent progression across rules and board vision, tactical patterns, calculation, defensive awareness, positional evaluation, openings, middlegame structures, endgames, conversion/defence, time management and tournament preparation.

The learner should not have to browse the entire curriculum to begin. Curriculum placement and mastery reuse the existing Limitless study taxonomy and progress contracts.

## 3. Architecture and ownership

Chess is a first-class learning domain inside Limitless, not a separate application.

### Platform integration

Reuse the host platform for identity/authentication/session, canonical Studies taxonomy and registration, navigation/catalogue/search/homepage directory, shared progress/analytics/storage-health contracts where semantics fit, and existing build/test/offline/static-export/deployment/rollback infrastructure.

The single registration aggregation remains shared/studies/registrations.ts. Chess belongs in the canonical **Games & Strategy** directory as a sibling learning domain to Game Theory, not under Mathematics or as a child of Game Theory. Preserve Game Theory's stable ID, route, registration and content IDs.

### Chess-owned domain services

Keep chess semantics behind independently testable modules:

- Rules/state adapter; PGN and FEN import/export.
- Puzzle catalogue and selection.
- UCI engine provider and analysis records.
- Game-analysis pipeline.
- Skill taxonomy and evidence ledger.
- Player model and diagnosis.
- Curriculum and recommendation policy.
- Spaced-repetition scheduler.
- Chess-specific event and progress adapter.

Do not create a second account system, parallel study registry, competing generic progress database or independent analytics platform.

### Authority boundaries

| Concern | Authority |
|---|---|
| Legal moves, board state, FEN, SAN, PGN replay | chess.js |
| Board rendering and input | react-shahmat controlled adapter |
| Engine evaluation and principal variations | Stockfish through UCI |
| Puzzle source data | Versioned Lichess CC0 dataset import |
| Learner identity/session | Limitless |
| Canonical study placement/registration | Shared Limitless taxonomy and registrations |
| Chess-specific evidence | Versioned Chess domain events |
| Mastery and recommendations | Deterministic, testable Chess learner-model services |
| Explanatory coaching | Optional LLM grounded in verified evidence; never a rules/evaluation authority |

### Current storage boundary

The existing limitless.chess.events.v1 ledger is device-local and explicitly excluded from Supabase sync. Preserve this boundary. Do not enable cross-device sync or add the key to Supabase SYNC_KEYS without a separate privacy, retention, export/deletion and sync-contract decision. Do not upload imported games or puzzle histories to a new external datastore.

Before expanding persistence, define data minimisation, consent, retention, export, deletion, backup/restore, multi-tab conflict handling and failure recovery.

## 4. Open-source and dependency decisions

The evidence-backed decisions are recorded in CHESS_REUSE_AUDIT_2026-12-23.md. Preserve these boundaries:

| Candidate | Decision | Intended use / restriction |
|---|---|---|
| chess.js 1.4.0 | **Take** | Sole rules/state authority; BSD-2-Clause. |
| react-shahmat 2.1.0 | **Borrow** | Controlled board/input adapter only; MIT. |
| chess-coach | **Borrow by reference** | Motif detectors, import flow and drill-queue patterns; do not transplant its Python/python-chess backend. |
| Lichess Lila | **Borrow by reference** | Product, puzzle and engine architecture; no AGPL code copying absent an explicit licence decision. |
| MyChessCoach | **Reject code adoption** | Conflicting MIT/UNLICENSED signals, immature history and UCI/test weaknesses documented in audit. |
| Woodpecker Chess | **Borrow by reference** | Repetition and retention UX only; no GPL code or bundled database. |
| python-chess | **Reject for current browser runtime** | Duplicates chess.js and introduces a GPL Python runtime; reconsider only for an approved separate service. |
| Lichess Open Database | **Take as data** | CC0 puzzle/game/evaluation datasets; preserve source and import provenance. |
| Lichess API | **Borrow** | Documented public endpoints only; descriptive User-Agent, serial requests and rate-limit compliance. |
| Chess.com PubAPI | **Borrow** | Public archive import only, consented and read-only; respect caching and branding terms. |
| Stockfish | **Needs human approval for distribution** | Intended authoritative engine behind UCI; do not build an engine. |
| nmrugg/stockfish.js 19.0.2 lite-single | **Conditional technical candidate** | Approximately 1.7 MB WASM candidate; GPL-3.0. No package/binary adoption until corresponding-source, notices, build inputs, publication and rollback policy are approved. |

No paid or hosted service is required by this roadmap. Do not introduce one without explicit owner approval.

## 5. Lichess data strategy

Lichess should supply a substantial, versioned practice corpus; it should not become a runtime dependency for every puzzle attempt.

### Dataset ingestion

1. Use the official Lichess Open Database and its published CC0 terms, not scraped pages.
2. Begin with a small representative import slice to validate the pipeline and learner experience before processing the full corpus.
3. Record source URL, dataset snapshot/date, import timestamp, schema version, transformation revision and source puzzle ID.
4. Preserve the fields needed for training: puzzle ID, starting FEN, solution move sequence, puzzle rating, rating deviation, popularity, play count and theme tags. Retain additional fields only when their purpose is documented.
5. Validate FEN, legal move sequence, terminal state and solution replay with chess.js. Quarantine invalid records with a reason; never silently repair source positions.
6. Deduplicate by stable source ID and content fingerprint. Keep import deterministic and idempotent.
7. Store source corpus outside learner-facing bundles. Generate bounded, versioned training indexes/packages using existing content/build conventions.
8. Include a dataset manifest, counts, checksums, provenance and licence notice. Keep imports reproducible.
9. Build filters/indexes for themes, rating bands and popularity without treating source puzzle rating as learner rating.
10. Update datasets through an explicit reviewable import process. Do not make a live API call on every puzzle selection.

### Importer implementation checkpoint (24 December 2026)

- `chess-source/scripts/import-lichess-puzzles.mjs` reads the official compressed CSV after streaming decompression, checks CSV/metadata across scanned rows, deterministically samples five rating bands, and validates selected FEN/UCI lines with the existing `chess.js` authority.
- The source FEN is before the opponent's setup move; the importer applies that first move and stores the post-setup FEN and solver side separately from the remaining solution line.
- The output is a bounded JSON sample plus a manifest containing snapshot date, normalized input hash, output checksum, scan counts, band coverage and rejected-candidate reasons. The default maximum is 1,250 puzzles.
- The current importer tests are included in the existing Chess adapter test command. Exact-head CI must pass before the first real archive import.
- This is ingestion tooling, not yet a shipped puzzle catalogue: no archive has been imported, no dataset is committed/bundled, and runtime selection/skill mapping remain outstanding.

### Learner experience

- Start with a manageable mixed diagnostic set, then progressively personalise.
- Balance theme coverage, difficulty, novelty, repetition and learner preference.
- Avoid overfitting to popular motifs or only mate-in-one puzzles.
- Record puzzle-set and dataset versions in every event so historical results remain interpretable.
- Schedule missed puzzles for later retrieval; do not repeat them immediately until the answer is memorised.
- Use Lichess puzzle themes as source labels, then map them to stable Limitless Chess skill IDs. Keep the mapping versioned and many-to-many where appropriate.

### Public game imports

- Lichess: use documented export endpoints and API guidance; retrieve only games the learner explicitly requests and is authorised to access.
- Chess.com: use the published public archive API only; do not claim private-game access.
- Cache public responses with validators where supported, apply serial/rate-limited access, and record provider/source metadata.
- Local PGN import remains the universal fallback and must work without an account connection.

## 6. Stockfish and game-analysis architecture

Stockfish is the analysis authority; chess.js remains the rules authority.

### UCI provider contract

Implement a provider-independent interface that can start/stop an engine worker; perform UCI/readiness handshakes; set options and positions using FEN; request bounded analysis by depth, nodes or time; stream and parse complete info lines; return best move, score, score perspective, principal variation, depth, nodes, elapsed time and engine identity; support cancellation, timeout, worker termination and restart; and handle malformed output, crashes, unavailable assets and offline state.

The engine must never mutate authoritative chess.js game state. Validate returned moves against chess.js before applying them.

### Analysis records

Every saved analysis includes game/import identity and source; ply, FEN and side to move; engine name/version/build and network/NNUE identity where applicable; search settings; score type and perspective (centipawn or mate); best move and principal variation; timestamp and provider status.

Do not compare scores from different engine versions/settings as if identical. Avoid unbounded analysis jobs or blocking the UI thread.

### Distribution gate

Before adding Stockfish WASM/package, resolve GPL-3.0 distribution obligations: exact corresponding source, build workflow and inputs, notices, modifications, asset hosting, static-export inclusion/exclusion, versioning and rollback. The lite-single candidate is a technical fit, not an approved dependency. No engine binary is currently part of the product.

## 7. Player model and adaptive training

Use deterministic, explainable services. Represent evidence and uncertainty, not a single opaque Elo-like number.

### Skill taxonomy

Initial stable skill families:

- Board vision and tactical pattern recognition.
- Calculation depth and line accuracy.
- Candidate-move generation.
- Forcing-move identification.
- Defensive awareness and opponent-threat detection.
- Evaluation and positional judgement.
- Strategic planning and pawn-structure understanding.
- Opening knowledge and repertoire recall.
- Endgame technique and theoretical knowledge.
- Time management and decision quality under pressure.

Map puzzle themes, game-analysis tags and curriculum objectives to one or more stable skill IDs. Version mappings and retain historical event meaning.

### Evidence model

For each skill, maintain positive and negative observations; source type (puzzle, lesson assessment, game position or delayed review); first-attempt correctness and retries; time and assistance where meaningful; difficulty and classification confidence; recency and independent sample count; delayed retention result; real-game transfer observations; and counter-evidence.

Use conservative Bayesian or equivalent calibrated estimates with explicit priors and uncertainty intervals. Do not present numeric mastery until sample and calibration gates are met. Five distinct puzzles may trigger an initial assessment request, as the existing foundation does, but are not enough to claim mastery.

### Diagnosis rules

- A single blunder is an observation, not a recurring weakness.
- A recurring diagnosis requires independent evidence across multiple positions and preferably both puzzles and games.
- Weight engine-backed game evidence by analysis confidence and position relevance.
- Separate knowledge gaps from time-pressure errors, interface mistakes and one-off oversights.
- Track false-positive diagnoses and successful counterexamples.
- Show evidence and confidence; suppress weak claims.

### Recommendation policy

Select the next exercise using skill uncertainty and evidence strength; severity and recency of recurring errors; review due date and forgetting risk; exercise difficulty and prerequisites; novelty and theme coverage; and learner time budget/session context.

Keep the next action simple. Do not expose the entire scoring algorithm or curriculum graph. Every recommendation must link observed evidence to a concrete activity.

### Spaced repetition

- Queue missed/low-confidence items for delayed review.
- Adapt retrieval interval to correctness, response time and assistance.
- Separate immediate retries from delayed retention tests.
- Avoid claiming mastery from repeated exposure to a memorised position.
- Track retention at multiple delays and use fresh transfer positions to test generalisation.

## 8. Curriculum and progression

Curriculum development must follow Limitless's Curriculum Design Standard and Product Experience Standard. This roadmap defines intended scope; it does not claim lessons or assessments already exist.

| Strand | Core scope |
|---|---|
| Foundations | Rules, notation, legal move patterns, check, mate, draws, board vision and basic calculation. |
| Tactical vision | Forks, pins, skewers, discovered attacks, double attacks, deflection, decoy, interference, clearance, mating patterns and defensive resources. |
| Calculation | Candidate moves, forcing-move search, variation trees, evaluation at end of line, blunder-checking and opponent responses. |
| Strategy | Piece activity, king safety, pawn structure, weak squares, open files, good/bad pieces, plans and prophylaxis. |
| Openings | Principles, development, centre, king safety, repertoire structure, typical plans and model games; avoid rote memorisation as the sole objective. |
| Middlegames | Typical structures, plans, tactical/strategic transitions, attack and defence, exchanges and practical decisions. |
| Endgames | King-and-pawn, opposition, basic rook endings, minor-piece endings, conversion, defence and selected theoretical positions. |
| Practical play | Time management, tournament habits, decision quality, conversion under pressure and post-game analysis. |

### Progression model

- Use prerequisite-aware pathways, not a single linear Elo ladder.
- Establish a baseline with varied positions and, when available, representative learner games.
- Keep core instruction and solvable core practice available before optional advanced challenges.
- Require evidence of acquisition, delayed retention and transfer before advancing mastery state.
- Offer enrichment without making it a hidden gate.
- Calibrate difficulty from learner outcomes; do not equate puzzle rating, course level and FIDE/Lichess rating.

### Required curriculum evidence

For each strand, create a coverage ledger mapping canonical outcomes to actual lessons, diagrams/illustrations, worked examples, core exercises and mastery checks. Review recognised chess syllabus references, established textbooks and practical training sources; record core, recommended, enrichment and excluded scope. Conduct independent cold-solvability review of core problems. A list of topics or puzzle volume is not curriculum completion.

## 9. Delivery phases and current status

Statuses describe the implementation evidence recorded in the current Chess handoff and PR #1370; revalidate exact branch/PR heads before changing implementation status.

| Phase | Deliverable | Current state |
|---|---|---|
| 0. Product definition | Rating contract, journeys, privacy and success metrics | **Partially defined.** Rating targets explicit; privacy, journeys and calibration plan remain. |
| 1. Reuse audit | Mandatory Take/Borrow/Reject review and pinned evidence | **Substantially complete.** Audit exists; Stockfish distribution remains a human-approval gate. |
| 2. Limitless integration | Canonical taxonomy, registration, navigation, catalogue and shared contracts | **Implemented on Chess PR branch; not yet established as merged mainline functionality.** |
| 3. Rules and replay | Legal state, puzzle validation, FEN/PGN import/replay and tests | **Partially implemented.** chess.js adapter and local PGN replay exist on development line; revalidate exact-head checks. Stockfish analysis is absent. |
| 4. Training MVP | Lichess ingestion, themed training, game review and targeted practice | **Partially implemented.** The official archive has been fully scanned; a 1,250-puzzle CC0 sample (250 per rating band) has been validated and its provenance reviewed. The multi-move line controller, versioned theme mapping and learner-facing Lichess practice mode are implemented; the corpus is being published as a separately fetched static asset and exact-head validation is pending. Stockfish-backed review, adaptive selection and a calibrated player model remain absent. |
| 5. Player Insights | Evidence-linked weakness diagnosis, confidence, trends and next action | **Not implemented.** Existing conservative attempt analytics are not a full player model. |
| 6. Retention and transfer | Spaced review, delayed tests and game-based validation | **Not implemented.** A limited 48-hour incorrect-puzzle review queue exists; no calibrated retention/transfer model. |
| 7. Reliability and privacy | Export/delete, provenance, recovery, performance and security | **Partially implemented.** Local attempt export/clear and storage protections exist; imported-game lifecycle and full privacy/recovery remain. |
| 8. Pilot and calibration | Real-learner evaluation and rating/skill calibration | **Not started.** No 2100 progression claim is permitted. |

### Recommended implementation sequence

1. Finish and reconcile the existing Chess foundation; do not restart or wholesale merge stale PR #898.
2. Close remaining PGN/rules/accessibility exact-head issues. Keep manual NVDA/VoiceOver and physical-device checks explicit.
3. Complete publication of the reviewed 1,250-puzzle sample as a separately fetched static asset; keep the multi-million-row source archive out of the learner bundle.
4. Complete exact-head tests and browser acceptance for multi-move themed practice, automatic opponent replies, reset/progression, theme mapping and the existing local event ledger.
5. Obtain the explicit Stockfish GPL distribution decision; only then add the lite-single worker behind a provider-independent UCI interface.
6. Add local PGN game analysis and evidence-linked critical-position review.
7. Build stable skill mapping, evidence model and conservative recurring-weakness detectors.
8. Add targeted recommendations and spaced repetition.
9. Build curriculum strands and coverage ledgers, then connect them to observed weaknesses.
10. Pilot with real games and learners; calibrate diagnoses, retention, transfer and rating measurements before publishing outcome claims.

## 10. Privacy, security and operations

- Local PGN import is the default. External profile linking/game retrieval requires explicit learner action.
- Public API use must be documented, rate-limited and revocable. Never scrape private pages or infer credentials.
- Keep puzzle source data separate from learner-specific events.
- Provide export/deletion for imported games, analysis records and learner events before introducing durable cross-device storage.
- Never send private games or learner history to an LLM/external service without explicit consent and an approved data boundary.
- Treat PGN headers/comments as untrusted input; enforce file-size, game-count, ply-count and parser limits.
- Bound engine CPU, memory, wall time, worker count and analysis queue length. Cancel work when a learner leaves a position.
- Attach engine, dataset and skill-map versions to derived results.
- Preserve offline behaviour for available puzzle packages; do not imply network-dependent imports work offline.
- Do not add a paid or hosted dependency without owner approval.

## 11. Verification and release gates

### Domain correctness

- chess.js legal move, FEN, SAN, PGN, castling, promotion, en-passant, check/mate/stalemate and history restoration.
- Puzzle source validation, deterministic import, deduplication and exact solution replay.
- UCI handshake, streamed output parsing, score perspective, PV legality, timeout, cancellation, worker crash and restart.
- Engine output reproducibility metadata and version compatibility.
- Player-model tests for insufficient evidence, counter-evidence, false positives, recency and delayed retention.
- Recommendation tests proving evidence/prerequisites lead to the selected exercise.

### User experience and accessibility

- First-use practice path, puzzle solving, assistance, recap and returning-learner recommendations.
- PGN text/file import, replay, invalid-file handling and game review.
- Responsive desktop/mobile and light/dark coverage.
- Keyboard-only operation, visible focus, board square naming, live announcements, focus exit and current-move semantics.
- Manual NVDA and VoiceOver review; automated axe is not a substitute.
- Physical Android/iOS acceptance before claiming native-device readiness.

### Platform and release

- Canonical registration, navigation, catalogue, search and homepage directory checks.
- Shared progress/storage contract and explicit Supabase sync exclusion.
- Offline package integrity, quota, update and removal behaviour where applicable.
- Static-export source exclusion, asset closure, build/version guards, freshness and rollback checks before publication.
- Exact-head CI evidence; historical green runs do not validate newer commits.
- Public route and production deployment are separate approvals after required gates. Do not publish the current source workspace or claim production readiness prematurely.

## 12. Definition of done for a mature Chess system

1. Learners can practise a substantial, versioned and validated Lichess-derived puzzle corpus.
2. Learners can import and review their games with reliable Stockfish analysis.
3. Recurring weakness claims link to actual games, positions and attempts, expose confidence and include counter-evidence.
4. Recommendations produce relevant targeted practice and spaced review.
5. Curriculum spans foundations, tactics, calculation, strategy, openings, middlegames, endgames and practical play.
6. Acquisition, delayed retention and transfer to real games are measured separately.
7. Ratings are recorded by provider/time control; FIDE classical and Lichess measures are never conflated.
8. Privacy, provenance, export/deletion, licensing, accessibility, mobile and operational gates are satisfied.
9. The experience remains integrated into Limitless's canonical learning and progress architecture.

**A mature implementation is not a promise of FIDE 2100.** It means the product has a complete, evidence-based training loop and can measure progress honestly toward that target.
