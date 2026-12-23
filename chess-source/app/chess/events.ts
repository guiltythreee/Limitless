/**
 * Chess-owned, in-memory training events.
 *
 * These events preserve chess-specific evidence (legal move attempts and
 * assistance) without forcing it into the discipline-neutral Studies Activity
 * contract. This module does not persist events or infer skill/mastery.
 */
export type ChessTrainingEvent =
  | { type: "session-started"; occurredAt: number; elapsedMs: 0 }
  | { type: "puzzle-started"; puzzleId: string; occurredAt: number; elapsedMs: number }
  | { type: "move-attempted"; puzzleId: string; from: string; to: string; san: string; correct: boolean; occurredAt: number; elapsedMs: number }
  | { type: "move-rejected"; puzzleId: string; from: string; to: string; occurredAt: number; elapsedMs: number }
  | { type: "hint-revealed"; puzzleId: string; occurredAt: number; elapsedMs: number }
  | { type: "solution-revealed"; puzzleId: string; occurredAt: number; elapsedMs: number }
  | { type: "puzzle-reset"; puzzleId: string; occurredAt: number; elapsedMs: number }
  | { type: "session-completed"; occurredAt: number; elapsedMs: number };

export interface ChessPuzzleSessionSummary {
  puzzleId: string;
  attempts: number;
  rejectedMoveInputs: number;
  solved: boolean;
  firstAttemptSolved: boolean;
  hintsRevealed: number;
  solutionsRevealed: number;
  resets: number;
  lastAttemptElapsedMs: number;
}

export interface ChessSessionSummary {
  completed: boolean;
  puzzleCount: number;
  solvedCount: number;
  legalMoveAttempts: number;
  rejectedMoveInputs: number;
  hintsRevealed: number;
  solutionsRevealed: number;
  elapsedMs: number;
  puzzles: ChessPuzzleSessionSummary[];
}

/**
 * Project an in-memory event stream into a transparent session recap.
 * A reset clears the current solved state, but never erases attempt evidence.
 */
export function summariseChessSession(
  events: readonly ChessTrainingEvent[],
): ChessSessionSummary {
  const puzzles = new Map<string, ChessPuzzleSessionSummary>();
  let legalMoveAttempts = 0;
  let rejectedMoveInputs = 0;
  let hintsRevealed = 0;
  let solutionsRevealed = 0;
  let completedAt = -1;
  let lastResetAt = -1;
  let elapsedMs = 0;

  const getPuzzle = (puzzleId: string) => {
    let summary = puzzles.get(puzzleId);
    if (!summary) {
      summary = {
        puzzleId,
        attempts: 0,
        rejectedMoveInputs: 0,
        solved: false,
        firstAttemptSolved: false,
        hintsRevealed: 0,
        solutionsRevealed: 0,
        resets: 0,
        lastAttemptElapsedMs: 0,
      };
      puzzles.set(puzzleId, summary);
    }
    return summary;
  };

  for (let index = 0; index < events.length; index += 1) {
    const event = events[index];
    if (event.type === "session-completed") {
      completedAt = index;
      elapsedMs = Math.max(0, Math.round(event.elapsedMs));
      continue;
    }
    if (event.type === "session-started") continue;
    const puzzle = getPuzzle(event.puzzleId);
    if (event.type === "puzzle-started") continue;
    if (event.type === "move-attempted") {
      legalMoveAttempts += 1;
      puzzle.attempts += 1;
      puzzle.lastAttemptElapsedMs = Math.max(0, Math.round(event.elapsedMs));
      if (event.correct) {
        puzzle.solved = true;
        if (puzzle.attempts === 1) puzzle.firstAttemptSolved = true;
      }
    } else if (event.type === "move-rejected") {
      rejectedMoveInputs += 1;
      puzzle.rejectedMoveInputs += 1;
    } else if (event.type === "hint-revealed") {
      hintsRevealed += 1;
      puzzle.hintsRevealed += 1;
    } else if (event.type === "solution-revealed") {
      solutionsRevealed += 1;
      puzzle.solutionsRevealed += 1;
    } else if (event.type === "puzzle-reset") {
      puzzle.resets += 1;
      puzzle.solved = false;
      lastResetAt = index;
    }
  }

  const puzzleSummaries = [...puzzles.values()];
  const solvedCount = puzzleSummaries.filter((puzzle) => puzzle.solved).length;
  return {
    completed: completedAt > lastResetAt && completedAt >= 0,
    puzzleCount: puzzleSummaries.length,
    solvedCount,
    legalMoveAttempts,
    rejectedMoveInputs,
    hintsRevealed,
    solutionsRevealed,
    elapsedMs,
    puzzles: puzzleSummaries,
  };
}
