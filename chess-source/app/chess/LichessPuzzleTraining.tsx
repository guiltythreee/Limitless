"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Chess, type Square } from "chess.js";
import {
  ChessBoard,
  Color,
  PieceType,
  type BoardMove,
  type ChessBoardStyle,
  type Piece,
} from "react-shahmat";
import { projectBoard } from "./adapter";
import {
  prepareLichessPuzzle,
  playLichessPuzzleMove,
  type LichessPuzzleLine,
} from "./lichess-puzzle-line";
import { mapLichessThemes, LICHESS_THEME_MAP_VERSION } from "./skills";
import type { ChessAttemptEvent, ChessEventStoreStatus } from "./events";

interface CorpusPuzzle {
  id: string;
  positionFen: string;
  solverColor: "w" | "b";
  solutionMoves: string[];
  solutionSan: string[];
  rating: number;
  ratingBand: string;
  themes: string[];
}
interface LichessPuzzleDataset {
  datasetVersion: string;
  licence: string;
  puzzles: CorpusPuzzle[];
}
export interface LichessAttemptPayload {
  puzzleId: string;
  puzzleSetVersion: string;
  fen: string;
  skillIds: string[];
  moveUci: string;
  san: string;
  candidateMoves: string[];
  correct: boolean;
  startedAt: number;
  occurredAt: number;
  elapsedMs: number;
  hintsUsed: number;
  solutionShown: boolean;
  from: string;
  to: string;
}
interface LichessPuzzleTrainingProps {
  onAttempt: (attempt: LichessAttemptPayload) => void;
  savedAttempts: readonly ChessAttemptEvent[];
  storageStatus: ChessEventStoreStatus;
  storagePending: boolean;
}

const WHITE_PIECES: Record<PieceType, string> = {
  [PieceType.Pawn]: "♙",
  [PieceType.Rook]: "♖",
  [PieceType.Knight]: "♘",
  [PieceType.Bishop]: "♗",
  [PieceType.Queen]: "♕",
  [PieceType.King]: "♔",
};
const BLACK_PIECES: Record<PieceType, string> = {
  [PieceType.Pawn]: "♟",
  [PieceType.Rook]: "♜",
  [PieceType.Knight]: "♞",
  [PieceType.Bishop]: "♝",
  [PieceType.Queen]: "♛",
  [PieceType.King]: "♚",
};

function renderLichessPiece(piece: Piece, size: number) {
  const white = piece.color === Color.White;
  return (
    <span
      aria-hidden="true"
      className={white ? "chess-piece chess-piece--white" : "chess-piece chess-piece--black"}
      style={{ fontSize: size * 0.84 }}
    >
      {(white ? WHITE_PIECES : BLACK_PIECES)[piece.type]}
    </span>
  );
}

const BOARD_STYLE: ChessBoardStyle = {
  "--light-square": "#e8dcc1",
  "--dark-square": "#718096",
  "--selected-light": "#f0d87a",
  "--selected-dark": "#b2c56d",
  "--highlight-light": "#c4d9a8",
  "--highlight-dark": "#8ca86d",
  "--check-light": "#e9a0a0",
  "--check-dark": "#c56b76",
  "--coord-light-text": "#526174",
  "--coord-dark-text": "#f7f1e3",
  "--focus-cursor": "#f8dd87",
};

function asPuzzleLine(puzzle: CorpusPuzzle): LichessPuzzleLine {
  return {
    id: puzzle.id,
    positionFen: puzzle.positionFen,
    solverColor: puzzle.solverColor as "w" | "b",
    solutionMoves: puzzle.solutionMoves,
  };
}

function newGame(puzzle: CorpusPuzzle) {
  return prepareLichessPuzzle(asPuzzleLine(puzzle)).game;
}

export default function LichessPuzzleTraining(props: LichessPuzzleTrainingProps) {
  const [corpus, setCorpus] = useState<LichessPuzzleDataset | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
    fetch(`${basePath}/data/lichess/puzzles.sample.json`, { cache: "force-cache" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not load the Lichess puzzle corpus.");
        const dataset = await response.json() as LichessPuzzleDataset;
        if (dataset.licence !== "CC0-1.0" || !Array.isArray(dataset.puzzles) || dataset.puzzles.length === 0) {
          throw new Error("The Lichess puzzle corpus has an unsupported format.");
        }
        if (active) setCorpus(dataset);
      })
      .catch(() => {
        if (active) setLoadError(true);
      });
    return () => { active = false; };
  }, [retry]);

  if (loadError) {
    return (
      <section className="side-card" role="alert">
        <h2>Lichess puzzles unavailable</h2>
        <p>The offline puzzle asset could not be loaded. Check the connection or retry.</p>
        <button className="primary-action" type="button" onClick={() => {
          setLoadError(false);
          setRetry((value) => value + 1);
        }}>Retry loading</button>
      </section>
    );
  }
  if (!corpus) {
    return <section className="side-card" role="status">Loading the local Lichess puzzle pack…</section>;
  }
  return <LichessPuzzleSession corpus={corpus} {...props} />;
}

function LichessPuzzleSession({
  corpus,
  onAttempt,
  savedAttempts,
  storageStatus,
  storagePending,
}: LichessPuzzleTrainingProps & { corpus: LichessPuzzleDataset }) {
  const [selectedBand, setSelectedBand] = useState("all");
  const PUZZLES: readonly CorpusPuzzle[] = useMemo(
    () => selectedBand === "all"
      ? corpus.puzzles
      : corpus.puzzles.filter((item) => item.ratingBand === selectedBand),
    [corpus.puzzles, selectedBand],
  );
  const [puzzleIndex, setPuzzleIndex] = useState(0);
  const puzzle = PUZZLES[puzzleIndex];
  const line = useMemo(() => asPuzzleLine(puzzle), [puzzle]);
  const mapping = useMemo(() => mapLichessThemes(puzzle.themes), [puzzle]);
  const puzzleHistory = useMemo(
    () => savedAttempts.filter((attempt) => attempt.puzzleId === puzzle.id),
    [savedAttempts, puzzle.id],
  );
  const historicalMoveAccuracy = puzzleHistory.length
    ? Math.round(puzzleHistory.filter((attempt) => attempt.correct).length / puzzleHistory.length * 100)
    : null;
  const [game, setGame] = useState<Chess>(() => newGame(PUZZLES[0]));
  const [ply, setPly] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [solved, setSolved] = useState(false);
  const [failed, setFailed] = useState(false);
  const [hintVisible, setHintVisible] = useState(false);
  const [solutionVisible, setSolutionVisible] = useState(false);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [solutionShown, setSolutionShown] = useState(false);
  const [feedback, setFeedback] = useState("Find the best continuation. The opponent's setup move has already been played.");
  const [solvedCount, setSolvedCount] = useState(0);
  const solvedIdsRef = useRef(new Set<string>());
  const puzzleStartedAtEpochRef = useRef(Date.now());

  const projection = projectBoard(game);
  const moveHistory = game.history();
  const totalPuzzles = PUZZLES.length;
  const orientation = puzzle.solverColor === "w" ? "white" : "black";
  const firstMoveFrom = puzzle.solutionMoves[0]?.slice(0, 2) ?? null;
  const firstMovePiece = firstMoveFrom
    ? new Chess(puzzle.positionFen).get(firstMoveFrom as Square)
    : null;
  const firstMovePieceName = firstMovePiece
    ? ({ p: "pawn", r: "rook", n: "knight", b: "bishop", q: "queen", k: "king" } as const)[firstMovePiece.type]
    : null;

  function persistAttempt(
    moveUci: string,
    san: string,
    candidateMoves: string[],
    correct: boolean,
    from: string,
    to: string,
  ) {
    const occurredAt = Date.now();
    onAttempt({
      puzzleId: puzzle.id,
      puzzleSetVersion: corpus.datasetVersion + ":" + LICHESS_THEME_MAP_VERSION,
      fen: puzzle.positionFen,
      skillIds: [...mapping.skillIds],
      moveUci,
      san,
      candidateMoves,
      correct,
      startedAt: puzzleStartedAtEpochRef.current,
      occurredAt,
      elapsedMs: Math.max(0, occurredAt - puzzleStartedAtEpochRef.current),
      hintsUsed,
      solutionShown,
      from,
      to,
    });
  }

  function handleMove(intent: BoardMove) {
    if (solved || failed) return;
    const candidateMoves = game.moves({ verbose: true })
      .map((candidate) => candidate.from + candidate.to + (candidate.promotion ?? ""))
      .sort();
    try {
      const result = playLichessPuzzleMove(game, line, ply, intent);
      setAttempts((value) => value + 1);
      persistAttempt(
        result.userMoveUci,
        result.userMoveSan,
        candidateMoves,
        result.status === "correct",
        intent.from,
        intent.to,
      );
      setGame(result.game);
      setPly(result.nextPly);
      if (result.status === "incorrect") {
        setFailed(true);
        setFeedback("Not the keyed continuation. The position is locked. Review the line or move on to the next puzzle.");
      } else if (result.solved) {
        setSolved(true);
        if (!solvedIdsRef.current.has(puzzle.id)) {
          solvedIdsRef.current.add(puzzle.id);
          setSolvedCount(solvedIdsRef.current.size);
        }
        setFeedback("Solved. The full recorded continuation is complete.");
      } else {
        setFeedback(
          "Correct: " + result.userMoveSan
          + (result.opponentMoveSan ? " · Opponent: " + result.opponentMoveSan : "")
          + " · Find the next move.",
        );
      }
    } catch {
      setFeedback("Move rejected. The recorded position or continuation could not be applied.");
    }
  }

  function resetPuzzle() {
    setGame(newGame(puzzle));
    setPly(0);
    setAttempts(0);
    setSolved(false);
    setFailed(false);
    setHintVisible(false);
    setSolutionVisible(false);
    setHintsUsed(0);
    setSolutionShown(false);
    solvedIdsRef.current.delete(puzzle.id);
    setSolvedCount(solvedIdsRef.current.size);
    puzzleStartedAtEpochRef.current = Date.now();
    setFeedback("Puzzle reset. Find the best continuation.");
  }

  function nextPuzzle() {
    if (!solved && !failed) return;
    const nextIndex = (puzzleIndex + 1) % totalPuzzles;
    const next = PUZZLES[nextIndex];
    setPuzzleIndex(nextIndex);
    setGame(newGame(next));
    setPly(0);
    setAttempts(0);
    setSolved(false);
    setFailed(false);
    setHintVisible(false);
    setSolutionVisible(false);
    setHintsUsed(0);
    setSolutionShown(false);
    puzzleStartedAtEpochRef.current = Date.now();
    setFeedback("Find the best continuation. The opponent's setup move has already been played.");
  }

  function restartSession() {
    solvedIdsRef.current.clear();
    setSolvedCount(0);
    setPuzzleIndex(0);
    setGame(newGame(PUZZLES[0]));
    setPly(0);
    setAttempts(0);
    setSolved(false);
    setFailed(false);
    setHintVisible(false);
    setSolutionVisible(false);
    setHintsUsed(0);
    setSolutionShown(false);
    puzzleStartedAtEpochRef.current = Date.now();
    setFeedback("New session. Find the best continuation.");
  }

  return (
    <>
      <section className="puzzle-heading" aria-labelledby="lichess-puzzle-title">
        <div className="puzzle-eyebrow">
          LICHESS CORPUS <span>·</span> {puzzleIndex + 1} / {totalPuzzles}
        </div>
        <h1 id="lichess-puzzle-title">Tactical training</h1>
        <p>
          Puzzle rating {puzzle.rating} · {puzzle.ratingBand} ·
          {" "}{puzzle.solverColor === "w" ? "White" : "Black"} to move
        </p>
        <label className="puzzle-difficulty-control">
          Difficulty
          <select
            value={selectedBand}
            onChange={(event) => {
              const nextBand = event.target.value;
              const nextPuzzles = nextBand === "all"
                ? corpus.puzzles
                : corpus.puzzles.filter((item) => item.ratingBand === nextBand);
              if (nextPuzzles.length === 0) return;
              setSelectedBand(nextBand);
              setPuzzleIndex(0);
              setGame(newGame(nextPuzzles[0]));
              setPly(0);
              setAttempts(0);
              setSolved(false);
              setFailed(false);
              setHintVisible(false);
              setSolutionVisible(false);
              setHintsUsed(0);
              setSolutionShown(false);
              solvedIdsRef.current.clear();
              setSolvedCount(0);
              puzzleStartedAtEpochRef.current = Date.now();
              setFeedback("Difficulty changed. Find the best continuation.");
            }}
          >
            <option value="all">All ratings</option>
            <option value="under-1200">Under 1200</option>
            <option value="1200-1599">1200–1599</option>
            <option value="1600-1999">1600–1999</option>
            <option value="2000-2399">2000–2399</option>
            <option value="2400-plus">2400+</option>
          </select>
        </label>
      </section>

      <div className="chess-workspace">
        <section className="board-card" aria-label="Lichess tactical puzzle board">
          <div className="board-topline">
            <span>LICHESS PUZZLE {puzzle.id}</span>
            <span className="board-turn">
              {solved ? "SOLVED" : failed ? "RESET TO RETRY" : "YOUR MOVE · " + orientation.toUpperCase()}
            </span>
          </div>
          <div className="board-frame">
            <div className="board-rank-labels" aria-hidden="true">
              {(orientation === "white" ? [8,7,6,5,4,3,2,1] : [1,2,3,4,5,6,7,8])
                .map((rank) => <span key={rank}>{rank}</span>)}
            </div>
            <div className="board-surface">
              <ChessBoard
                key={puzzle.id}
                position={projection.position}
                validMoves={projection.validMoves}
                turnColor={projection.turnColor}
                lastMove={projection.lastMove}
                check={projection.check}
                gameEndOverlay={projection.gameEndOverlay}
                onMove={handleMove}
                orientation={orientation}
                whiteMovable={projection.turnColor === "white" && puzzle.solverColor === "w" && !solved && !failed}
                blackMovable={projection.turnColor === "black" && puzzle.solverColor === "b" && !solved && !failed}
                enablePremoves={false}
                enableAnimations
                showCoordinates={false}
                renderPiece={renderLichessPiece}
                style={BOARD_STYLE}
                className="limitless-chess-board"
              />
            </div>
            <div className="board-file-labels" aria-hidden="true">
              {(orientation === "white" ? ["a","b","c","d","e","f","g","h"] : ["h","g","f","e","d","c","b","a"])
                .map((file) => <span key={file}>{file}</span>)}
            </div>
          </div>
          <p className="board-instruction">
            Solve the full continuation. The opponent's recorded replies are played automatically.
          </p>
        </section>

        <aside className="puzzle-sidebar" aria-label="Lichess puzzle controls and feedback">
          <section className="side-card puzzle-action-card">
            <div className="side-card-eyebrow">PUZZLE DETAILS</div>
            <h2>{puzzle.themes.slice(0, 3).join(" · ")}</h2>
            <p>Source rating is the puzzle's Lichess difficulty, not an estimate of your playing rating. Official Lichess puzzle data · CC0-1.0.</p>
            <div className="attempt-row"><span>Attempts</span><strong>{attempts}</strong></div>
            <div className="attempt-row"><span>Session solved</span><strong>{solvedCount}</strong></div>
            <div className="attempt-row"><span>Skill evidence</span><strong>{mapping.skillIds.length || "General"}</strong></div>
            <div className="puzzle-feedback" role="status" aria-live="polite" aria-atomic="true">{feedback}</div>
            <button className="primary-action" type="button" onClick={resetPuzzle}>Reset puzzle</button>
            {(solved || failed) && (
              <button className="primary-action next-puzzle-action" type="button" onClick={nextPuzzle}>
                {puzzleIndex === totalPuzzles - 1 ? "Continue from first puzzle" : "Next puzzle"}
              </button>
            )}
            <div className="secondary-actions">
              <button type="button" onClick={() => {
                if (!hintVisible) setHintsUsed((value) => value + 1);
                setHintVisible((value) => !value);
              }} aria-expanded={hintVisible} aria-controls="lichess-hint-panel">
                {hintVisible ? "Hide hint" : "Hint"}
              </button>
              <button type="button" onClick={() => {
                if (!solutionVisible) setSolutionShown(true);
                setSolutionVisible((value) => !value);
              }} aria-expanded={solutionVisible} aria-controls="lichess-solution-panel">
                {solutionVisible ? "Hide solution" : "Show solution"}
              </button>
            </div>
            <p id="lichess-hint-panel" className="hint-panel" hidden={!hintVisible}>
              {firstMoveFrom && firstMovePieceName ? "Move the " + firstMovePieceName + " from " + firstMoveFrom + "." : "Review the forcing moves around the opposing king."}
            </p>
            <p id="lichess-solution-panel" className="solution-panel" hidden={!solutionVisible}>
              {puzzle.solutionSan.join(" ")}
            </p>
          </section>

          <section className="side-card history-card">
            <div className="side-card-eyebrow">MOVE HISTORY</div>
            {moveHistory.length === 0 ? (
              <p className="empty-history">The recorded continuation will appear here.</p>
            ) : (
              <ol className="move-history">
                {moveHistory.map((san, index) => (
                  <li key={index + "-" + san}>
                    <span>{Math.floor(index / 2) + 1}{index % 2 === 0 ? "." : "..."}</span>
                    <strong>{san}</strong>
                  </li>
                ))}
              </ol>
            )}
          </section>

          <section className="side-card local-history-card" aria-labelledby="lichess-history-title">
            <div className="side-card-eyebrow">LOCAL HISTORY</div>
            <h2 id="lichess-history-title">Practice record</h2>
            <div className="attempt-row"><span>Saved Lichess moves</span><strong>{savedAttempts.length}</strong></div>
            <div className="attempt-row"><span>Previous moves on this puzzle</span><strong>{puzzleHistory.length}</strong></div>
            <div className="attempt-row"><span>Previous move accuracy</span><strong>{historicalMoveAccuracy === null ? "—" : historicalMoveAccuracy + "%"}</strong></div>
            <p className="rules-note">Historical accuracy is calculated per attempted move on this puzzle; it is not a puzzle-solving rating.</p>
            <p className="rules-note">
              {storageStatus === "available" && !storagePending
                ? "Saved in this browser only. Nothing is uploaded or synced."
                : storagePending || storageStatus === "write-failed" || storageStatus === "conflict"
                  ? "Some attempts are pending or conflicted. Export from the main Attempt history panel before closing."
                  : storageStatus === "read-failed"
                    ? "Browser storage could not be read. This session remains playable."
                    : "Loading local attempt history."}
            </p>
            {mapping.skillIds.length === 0 && mapping.contextTags.length > 0 && (
              <p className="rules-note">
                General practice: {mapping.contextTags.join(", ")} describe context rather than a specific skill.
                These attempts are saved but excluded from skill-specific progress.
              </p>
            )}
            {mapping.unmappedThemes.length > 0 && (
              <p className="rules-note">Tags awaiting skill review: {mapping.unmappedThemes.join(", ")}</p>
            )}
            <p className="rules-note">
              Skill evidence uses mapping {LICHESS_THEME_MAP_VERSION}; puzzle rating is not your Elo.
            </p>
          </section>
        </aside>
      </div>
    </>
  );
}
