/**
 * Chess-owned event and attempt-history contracts.
 *
 * The in-memory session stream supports immediate feedback; the versioned
 * local attempt store preserves move evidence without forcing chess semantics
 * into the discipline-neutral Studies Activity contract. History remains
 * local-only and analytics never claims mastery from insufficient evidence.
 */
import { reportStorageFailure, reportStorageRecovered } from "../../../shared/storage/health.ts";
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


export const CHESS_EVENT_STORAGE_KEY = "limitless.chess.events.v1";
export const CHESS_EVENT_SCHEMA_VERSION = 1;
export const MAX_CHESS_EVENTS = 5_000;
const REVISION_DELAY_MS = 48 * 60 * 60 * 1000;

export interface ChessAttemptEvent {
  schemaVersion: 1;
  id: string;
  sessionId: string;
  puzzleId: string;
  puzzleSetVersion: string;
  source: "curated" | "lichess" | "imported-game";
  fen: string;
  skillIds: string[];
  attemptNumber: number;
  moveUci: string;
  san: string;
  candidateMoves: string[];
  correct: boolean;
  startedAt: number;
  occurredAt: number;
  elapsedMs: number;
  hintsUsed: number;
  solutionShown: boolean;
  mode: "practice" | "review" | "assessment";
}

export interface ChessEventStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem?(key: string): void;
}

export type ChessEventStoreStatus =
  | "unloaded"
  | "available"
  | "invalid"
  | "unsupported"
  | "read-failed"
  | "write-failed"
  | "conflict"
  | "limit-reached";

export interface ChessEventStoreSnapshot {
  status: ChessEventStoreStatus;
  events: ChessAttemptEvent[];
  pending: boolean;
}

export interface ChessEventStore {
  load(): ChessEventStoreSnapshot;
  append(event: ChessAttemptEvent): ChessEventStoreSnapshot;
  snapshot(): ChessEventStoreSnapshot;
  retry(): boolean;
  export(): string;
  clear(): ChessEventStoreSnapshot;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const finiteNonNegative = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value) && value >= 0;
const nonEmptyString = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;
const isUci = (value: unknown): value is string =>
  typeof value === "string" && /^[a-h][1-8][a-h][1-8][qrbn]?$/.test(value);

export function isChessAttemptEvent(value: unknown): value is ChessAttemptEvent {
  if (!isRecord(value)) return false;
  return value.schemaVersion === CHESS_EVENT_SCHEMA_VERSION
    && nonEmptyString(value.id)
    && nonEmptyString(value.sessionId)
    && nonEmptyString(value.puzzleId)
    && nonEmptyString(value.puzzleSetVersion)
    && ["curated", "lichess", "imported-game"].includes(String(value.source))
    && nonEmptyString(value.fen)
    && Array.isArray(value.skillIds)
    && value.skillIds.every(nonEmptyString)
    // Context-only Lichess puzzles are valid practice, but provide no skill evidence.
    && (value.source === "lichess" || value.skillIds.length > 0)
    && Number.isInteger(value.attemptNumber)
    && Number(value.attemptNumber) > 0
    && isUci(value.moveUci)
    && nonEmptyString(value.san)
    && Array.isArray(value.candidateMoves)
    && value.candidateMoves.every(isUci)
    && typeof value.correct === "boolean"
    && finiteNonNegative(value.startedAt)
    && finiteNonNegative(value.occurredAt)
    && Number(value.occurredAt) >= Number(value.startedAt)
    && finiteNonNegative(value.elapsedMs)
    && Number.isInteger(value.hintsUsed)
    && Number(value.hintsUsed) >= 0
    && typeof value.solutionShown === "boolean"
    && ["practice", "review", "assessment"].includes(String(value.mode));
}

function encodeChessEvents(events: readonly ChessAttemptEvent[]): string {
  return JSON.stringify({ schemaVersion: CHESS_EVENT_SCHEMA_VERSION, events });
}

function parseChessEvents(raw: string | null):
  | { status: "available" | "limit-reached"; events: ChessAttemptEvent[] }
  | { status: "invalid" | "unsupported"; events: ChessAttemptEvent[] } {
  if (raw === null) return { status: "available", events: [] };
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { status: "invalid", events: [] };
  }
  if (!isRecord(parsed) || !Number.isInteger(parsed.schemaVersion)) {
    return { status: "invalid", events: [] };
  }
  if (parsed.schemaVersion !== CHESS_EVENT_SCHEMA_VERSION) {
    return { status: "unsupported", events: [] };
  }
  if (!Array.isArray(parsed.events) || !parsed.events.every(isChessAttemptEvent)) {
    return { status: "invalid", events: [] };
  }
  return {
    status: parsed.events.length >= MAX_CHESS_EVENTS ? "limit-reached" : "available",
    events: parsed.events as ChessAttemptEvent[],
  };
}

/**
 * Versioned local event store with read-before-write conflict detection.
 * Corrupt/unknown payloads are never overwritten; failed writes stay exportable.
 * It is deliberately local-only until an explicit cross-device sync contract
 * and privacy/retention review are approved.
 */
export function createChessEventStore(storage: ChessEventStorage): ChessEventStore {
  let status: ChessEventStoreStatus = "unloaded";
  let events: ChessAttemptEvent[] = [];
  let lastRaw: string | null = null;
  let pending = false;
  let loaded = false;

  const snapshot = (): ChessEventStoreSnapshot => ({
    status,
    events: events.map((event) => ({ ...event, skillIds: [...event.skillIds], candidateMoves: [...event.candidateMoves] })),
    pending,
  });

  const load = (): ChessEventStoreSnapshot => {
    let raw: string | null;
    try {
      raw = storage.getItem(CHESS_EVENT_STORAGE_KEY);
    } catch {
      status = "read-failed";
      pending = false;
      loaded = true;
      reportStorageFailure({ owner: "Chess", key: CHESS_EVENT_STORAGE_KEY, operation: "read" });
      return snapshot();
    }
    lastRaw = raw;
    const parsed = parseChessEvents(raw);
    status = parsed.status;
    events = parsed.events;
    pending = false;
    loaded = true;
    if (status === "invalid" || status === "unsupported") {
      reportStorageFailure({ owner: "Chess", key: CHESS_EVENT_STORAGE_KEY, operation: "read" });
    } else {
      reportStorageRecovered("Chess", CHESS_EVENT_STORAGE_KEY, "read");
    }
    return snapshot();
  };

  const persist = (): boolean => {
    if (!loaded || status === "invalid" || status === "unsupported" || status === "read-failed" || status === "conflict" || status === "limit-reached") {
      return false;
    }
    let currentRaw: string | null;
    try {
      currentRaw = storage.getItem(CHESS_EVENT_STORAGE_KEY);
    } catch {
      status = "read-failed";
      pending = true;
      reportStorageFailure({ owner: "Chess", key: CHESS_EVENT_STORAGE_KEY, operation: "read" });
      return false;
    }
    if (currentRaw !== lastRaw) {
      status = "conflict";
      pending = true;
      reportStorageFailure({ owner: "Chess", key: CHESS_EVENT_STORAGE_KEY, operation: "conflict" });
      return false;
    }
    const nextRaw = encodeChessEvents(events);
    try {
      storage.setItem(CHESS_EVENT_STORAGE_KEY, nextRaw);
      lastRaw = nextRaw;
      status = events.length >= MAX_CHESS_EVENTS ? "limit-reached" : "available";
      pending = false;
      reportStorageRecovered("Chess", CHESS_EVENT_STORAGE_KEY, "write");
      return true;
    } catch {
      status = "write-failed";
      pending = true;
      reportStorageFailure({ owner: "Chess", key: CHESS_EVENT_STORAGE_KEY, operation: "write" });
      return false;
    }
  };

  return {
    load,
    append(event) {
      if (!loaded) load();
      if (!isChessAttemptEvent(event) || status === "invalid" || status === "unsupported" || status === "read-failed" || status === "conflict" || status === "limit-reached") {
        return snapshot();
      }
      if (events.some((existing) => existing.id === event.id)) return snapshot();
      if (events.length >= MAX_CHESS_EVENTS) {
        status = "limit-reached";
        return snapshot();
      }
      events = [...events, {
        ...event,
        skillIds: [...event.skillIds],
        candidateMoves: [...event.candidateMoves],
      }];
      pending = true;
      persist();
      return snapshot();
    },
    snapshot,
    retry() {
      if (!pending || status === "conflict" || status === "invalid" || status === "unsupported" || status === "read-failed" || status === "limit-reached") return false;
      return persist();
    },
    export() {
      if (status === "invalid" || status === "unsupported") {
        try {
          return storage.getItem(CHESS_EVENT_STORAGE_KEY) ?? "";
        } catch {
          return "";
        }
      }
      if (status === "conflict") {
        let conflictingRecord: string | null = null;
        try {
          conflictingRecord = storage.getItem(CHESS_EVENT_STORAGE_KEY);
        } catch {
          // The local pending event list remains exportable even if the
          // concurrently-written record cannot be read at export time.
        }
        return JSON.stringify({
          schemaVersion: CHESS_EVENT_SCHEMA_VERSION,
          events,
          conflictingRecord,
        });
      }
      return encodeChessEvents(events);
    },
    clear() {
      if (!loaded) load();
      if (status !== "available" && status !== "limit-reached") return snapshot();
      events = [];
      status = "available";
      pending = true;
      persist();
      return snapshot();
    },
  };
}

export interface ChessSkillEvidence {
  skillId: string;
  status: "insufficient-data" | "assessment-needed";
  distinctQuestions: number;
  attempts: number;
  accuracyPercent: number;
}

export interface ChessRevisionItem {
  puzzleId: string;
  puzzleSetVersion: string;
  source: ChessAttemptEvent["source"];
  skillIds: string[];
  incorrectAttempts: number;
  dueAt: number;
  reason: "previous-attempt-incorrect";
}

export interface ChessAnalytics {
  totalAttempts: number;
  correctAttempts: number;
  accuracyPercent: number;
  assistedAttempts: number;
  mastery: ChessSkillEvidence[];
  revisionQueue: ChessRevisionItem[];
}

/**
 * Conservative analytics: fewer than five distinct puzzles is insufficient
 * evidence; five or more requests an assessment rather than claiming mastery.
 * Incorrect latest attempts enter a 48-hour review queue.
 */
export function buildChessAnalytics(
  events: readonly ChessAttemptEvent[],
  now = Date.now(),
): ChessAnalytics {
  const skillEvidence = new Map<string, { puzzles: Set<string>; attempts: number; correct: number }>();
  const latestByPuzzle = new Map<string, ChessAttemptEvent>();
  const incorrectByPuzzle = new Map<string, number>();
  let correctAttempts = 0;
  let assistedAttempts = 0;

  for (const event of events) {
    if (!isChessAttemptEvent(event)) continue;
    if (event.correct) correctAttempts += 1;
    if (event.hintsUsed > 0 || event.solutionShown) assistedAttempts += 1;
    for (const skillId of event.skillIds) {
      let evidence = skillEvidence.get(skillId);
      if (!evidence) {
        evidence = { puzzles: new Set<string>(), attempts: 0, correct: 0 };
        skillEvidence.set(skillId, evidence);
      }
      evidence.puzzles.add(event.puzzleId);
      evidence.attempts += 1;
      if (event.correct) evidence.correct += 1;
    }
    const puzzleKey = [event.source, event.puzzleSetVersion, event.puzzleId].join(":");
    if (!event.correct) {
      incorrectByPuzzle.set(puzzleKey, (incorrectByPuzzle.get(puzzleKey) ?? 0) + 1);
    }
    const previous = latestByPuzzle.get(puzzleKey);
    if (!previous || event.occurredAt >= previous.occurredAt) latestByPuzzle.set(puzzleKey, event);
  }

  const totalAttempts = events.filter(isChessAttemptEvent).length;
  const mastery = [...skillEvidence.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([skillId, evidence]) => ({
    skillId,
    status: evidence.puzzles.size < 5 ? "insufficient-data" as const : "assessment-needed" as const,
    distinctQuestions: evidence.puzzles.size,
    attempts: evidence.attempts,
    accuracyPercent: evidence.attempts ? Math.round(evidence.correct / evidence.attempts * 100) : 0,
  }));
  const revisionQueue = [...latestByPuzzle.entries()]
    .filter(([, event]) => !event.correct && now >= event.occurredAt + REVISION_DELAY_MS)
    .map(([puzzleKey, event]) => ({
      puzzleId: event.puzzleId,
      puzzleSetVersion: event.puzzleSetVersion,
      source: event.source,
      skillIds: [...event.skillIds],
      incorrectAttempts: incorrectByPuzzle.get(puzzleKey) ?? 1,
      dueAt: event.occurredAt + REVISION_DELAY_MS,
      reason: "previous-attempt-incorrect" as const,
    }))
    // Repeated misses are the strongest available review signal; due time
    // breaks ties. This remains move-level evidence, not puzzle-solving rate.
    .sort((a, b) => b.incorrectAttempts - a.incorrectAttempts || a.dueAt - b.dueAt);

  return {
    totalAttempts,
    correctAttempts,
    accuracyPercent: totalAttempts ? Math.round(correctAttempts / totalAttempts * 100) : 0,
    assistedAttempts,
    mastery,
    revisionQueue,
  };
}
