import { Chess } from "chess.js";

export const MAX_PGN_CHARACTERS = 1_000_000;
export const MAX_PGN_PLIES = 2_000;

export type PgnImportErrorCode =
  | "empty"
  | "too-large"
  | "multiple-games"
  | "unsupported-variant"
  | "invalid-pgn"
  | "too-many-plies";

export class PgnImportError extends Error {
  readonly code: PgnImportErrorCode;

  constructor(code: PgnImportErrorCode, message: string) {
    super(message);
    this.name = "PgnImportError";
    this.code = code;
  }
}

export interface ChessPgnMove {
  ply: number;
  color: "w" | "b";
  from: string;
  to: string;
  uci: string;
  san: string;
  piece: string;
  captured?: string;
  promotion?: string;
  flags: string;
}

export interface ChessPgnPosition {
  ply: number;
  fen: string;
  lastMove?: ChessPgnMove;
}

export interface ChessPgnGame {
  headers: Readonly<Record<string, string | null>>;
  result: string;
  initialFen: string;
  finalFen: string;
  moveCount: number;
  plyCount: number;
  finalStatus: "checkmate" | "stalemate" | "draw" | "unfinished";
  moves: readonly ChessPgnMove[];
  positions: readonly ChessPgnPosition[];
}

/**
 * Parse one standard-chess PGN entirely in memory.
 *
 * This validates and replays with chess.js; it does not upload, persist,
 * evaluate, annotate or diagnose the imported game. Engine analysis remains a
 * separate UCI-backed service and is intentionally not inferred here.
 */
export function parsePgnGame(source: string): ChessPgnGame {
  if (typeof source !== "string" || !source.trim()) {
    throw new PgnImportError("empty", "Choose a PGN file containing one game.");
  }
  if (source.length > MAX_PGN_CHARACTERS) {
    throw new PgnImportError("too-large", "This PGN is too large to import (maximum 1 MB of text).");
  }

  const eventHeaders = [...source.matchAll(/^\s*\[Event\s+"/gm)];
  if (eventHeaders.length > 1) {
    throw new PgnImportError("multiple-games", "Import one game per file. Split this PGN into individual games first.");
  }

  const game = new Chess();
  try {
    game.loadPgn(source, { strict: true });
  } catch {
    throw new PgnImportError("invalid-pgn", "The PGN could not be replayed as a legal standard-chess game.");
  }

  const headers = game.header();
  const variant = headers.Variant?.trim().toLowerCase();
  if (variant && variant !== "standard" && variant !== "chess") {
    throw new PgnImportError("unsupported-variant", "Only standard chess PGNs are supported.");
  }

  const rawMoves = game.history({ verbose: true });
  if (rawMoves.length > MAX_PGN_PLIES) {
    throw new PgnImportError("too-many-plies", "This game exceeds the 2,000-ply replay limit.");
  }

  const initialFen = headers.FEN || new Chess().fen();
  let replay: Chess;
  try {
    replay = new Chess(initialFen);
  } catch {
    throw new PgnImportError("invalid-pgn", "The PGN contains an invalid starting FEN.");
  }

  const moves: ChessPgnMove[] = [];
  const positions: ChessPgnPosition[] = [{ ply: 0, fen: initialFen }];

  for (let index = 0; index < rawMoves.length; index += 1) {
    const raw = rawMoves[index];
    const played = replay.move({
      from: raw.from,
      to: raw.to,
      ...(raw.promotion ? { promotion: raw.promotion } : {}),
    });
    if (!played) {
      throw new PgnImportError("invalid-pgn", "A move in this PGN could not be replayed from its recorded position.");
    }

    const move: ChessPgnMove = {
      ply: index + 1,
      color: played.color,
      from: played.from,
      to: played.to,
      uci: played.from + played.to + (played.promotion || ""),
      san: played.san,
      piece: played.piece,
      ...(played.captured ? { captured: played.captured } : {}),
      ...(played.promotion ? { promotion: played.promotion } : {}),
      flags: played.flags,
    };
    moves.push(move);
    positions.push({ ply: index + 1, fen: replay.fen(), lastMove: move });
  }

  if (replay.fen() !== game.fen()) {
    throw new PgnImportError("invalid-pgn", "The replayed final position does not match the PGN result.");
  }

  const finalStatus = replay.isCheckmate()
    ? "checkmate"
    : replay.isStalemate()
      ? "stalemate"
      : replay.isDraw()
        ? "draw"
        : "unfinished";

  return {
    headers: { ...headers },
    result: headers.Result || "*",
    initialFen,
    finalFen: replay.fen(),
    moveCount: Math.ceil(moves.length / 2),
    plyCount: moves.length,
    finalStatus,
    moves,
    positions,
  };
}

/** Read-only lookup; callers cannot mutate the replay cursor or chess state. */
export function positionAtPly(game: ChessPgnGame, ply: number): ChessPgnPosition {
  if (!Number.isInteger(ply) || ply < 0 || ply >= game.positions.length) {
    throw new RangeError("Requested ply is outside this game's replay.");
  }
  const position = game.positions[ply];
  return {
    ply: position.ply,
    fen: position.fen,
    ...(position.lastMove ? { lastMove: { ...position.lastMove } } : {}),
  };
}
