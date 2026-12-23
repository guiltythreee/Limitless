#!/usr/bin/env node
/**
 * Deterministic, bounded importer for the official Lichess puzzle CSV.
 *
 * Input may be an uncompressed CSV file or stdin (for example, zstd -dc ... | node ...).
 * The full source is scanned to build a deterministic rating-stratified candidate pool;
 * only the bounded sample is replay-validated with chess.js and written to JSON.
 */
import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { mkdir, rename, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createInterface } from "node:readline";
import { Chess } from "chess.js";

export const IMPORTER_VERSION = "1.0.0";
export const SOURCE_URL = "https://database.lichess.org/lichess_db_puzzle.csv.zst";
export const REQUIRED_COLUMNS = [
  "PuzzleId", "FEN", "Moves", "Rating", "RatingDeviation",
  "Popularity", "NbPlays", "Themes", "GameUrl",
];
export const RATING_BANDS = [
  { id: "under-1200", min: 0, max: 1199 },
  { id: "1200-1599", min: 1200, max: 1599 },
  { id: "1600-1999", min: 1600, max: 1999 },
  { id: "2000-2399", min: 2000, max: 2399 },
  { id: "2400-plus", min: 2400, max: Number.POSITIVE_INFINITY },
];

export function parseCsvLine(line) {
  const fields = [];
  let field = "";
  let quoted = false;
  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    if (quoted) {
      if (char === '"' && line[index + 1] === '"') {
        field += '"';
        index += 1;
      } else if (char === '"') {
        quoted = false;
      } else {
        field += char;
      }
    } else if (char === "," ) {
      fields.push(field);
      field = "";
    } else if (char === '"' && field.length === 0) {
      quoted = true;
    } else {
      field += char;
    }
  }
  if (quoted) throw new Error("CSV row contains an unterminated quoted field.");
  fields.push(field);
  return fields;
}

export function ratingBand(rating) {
  const band = RATING_BANDS.find((item) => rating >= item.min && rating <= item.max);
  if (!band) throw new Error(`Puzzle rating is outside supported bands: ${rating}`);
  return band.id;
}

function parseInteger(value, label, { min = 0, max = Number.MAX_SAFE_INTEGER } = {}) {
  if (!/^-?\d+$/.test(String(value ?? ""))) throw new Error(`Invalid ${label}.`);
  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed < min || parsed > max) {
    throw new Error(`Invalid ${label}.`);
  }
  return parsed;
}

function parseUci(move) {
  const match = /^([a-h][1-8])([a-h][1-8])([qrbn])?$/.exec(move);
  if (!match) throw new Error(`Invalid UCI move: ${move}`);
  return { from: match[1], to: match[2], ...(match[3] ? { promotion: match[3] } : {}) };
}

function normaliseGameUrl(value) {
  if (!value) return null;
  const url = new URL(value);
  if (url.protocol !== "https:" || !["lichess.org", "www.lichess.org"].includes(url.hostname)) {
    throw new Error("GameUrl must be an HTTPS Lichess URL.");
  }
  return url.toString();
}

/** Validate the complete source line using the same chess.js rules authority as the app. */
export function validatePuzzleRecord(row) {
  const puzzleId = String(row.PuzzleId ?? "").trim();
  if (!/^[A-Za-z0-9_-]{3,32}$/.test(puzzleId)) throw new Error("Invalid PuzzleId.");
  const sourceFen = String(row.FEN ?? "").trim();
  const tokens = String(row.Moves ?? "").trim().split(/\s+/).filter(Boolean);
  if (tokens.length < 2) throw new Error("Puzzle must contain a setup move and at least one solution move.");

  const rating = parseInteger(row.Rating, "Rating", { min: 0, max: 4000 });
  const ratingDeviation = parseInteger(row.RatingDeviation, "RatingDeviation", { min: 0, max: 1000 });
  const popularity = parseInteger(row.Popularity, "Popularity", { min: -100, max: 100 });
  const nbPlays = parseInteger(row.NbPlays, "NbPlays");
  const themes = String(row.Themes ?? "").trim().split(/\s+/).filter(Boolean);
  if (themes.length === 0 || themes.some((theme) => !/^[A-Za-z][A-Za-z0-9_-]*$/.test(theme))) {
    throw new Error("Invalid or empty Themes field.");
  }

  const game = new Chess(sourceFen);
  const setupMove = parseUci(tokens[0]);
  const setupResult = game.move(setupMove);
  const positionFen = game.fen().split(" ").slice(0, 6).join(" ");
  const solverColor = game.turn();
  const solutionMoves = [];
  const solutionSan = [];
  for (const token of tokens.slice(1)) {
    const move = parseUci(token);
    const applied = game.move(move);
    solutionMoves.push(token);
    solutionSan.push(applied.san);
  }

  const openingTags = String(row.OpeningTags ?? "").trim().split(/\s+/).filter(Boolean);
  const gameUrl = normaliseGameUrl(String(row.GameUrl ?? "").trim());
  const dailyDate = String(row.DailyDate ?? "").trim() || null;

  return {
    id: puzzleId,
    source: "lichess",
    sourceFen,
    positionFen,
    setupMove: tokens[0],
    setupSan: setupResult.san,
    solverColor,
    solutionMoves,
    solutionSan,
    rating,
    ratingDeviation,
    popularity,
    nbPlays,
    ratingBand: ratingBand(rating),
    themes,
    openingTags,
    gameUrl,
    dailyDate,
  };
}

function stablePriority(seed, id) {
  let hash = 0x811c9dc5;
  for (const char of `${seed}:${id}`) {
    hash ^= char.codePointAt(0);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash >>> 0;
}

function isWorse(left, right) {
  return left.priority > right.priority ||
    (left.priority === right.priority && left.row.PuzzleId > right.row.PuzzleId);
}

function heapPush(heap, candidate, limit) {
  if (heap.length < limit) {
    heap.push(candidate);
    let index = heap.length - 1;
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);
      if (!isWorse(heap[index], heap[parent])) break;
      [heap[index], heap[parent]] = [heap[parent], heap[index]];
      index = parent;
    }
    return;
  }
  if (!isWorse(heap[0], candidate)) return;
  heap[0] = candidate;
  let index = 0;
  while (true) {
    const left = index * 2 + 1;
    const right = left + 1;
    let worst = index;
    if (left < heap.length && isWorse(heap[left], heap[worst])) worst = left;
    if (right < heap.length && isWorse(heap[right], heap[worst])) worst = right;
    if (worst === index) break;
    [heap[index], heap[worst]] = [heap[worst], heap[index]];
    index = worst;
  }
}

function rowToObject(headers, fields) {
  if (fields.length !== headers.length) throw new Error("CSV column count does not match the header.");
  return Object.fromEntries(headers.map((header, index) => [header, fields[index]]));
}

function validateMetadata(row) {
  const id = String(row.PuzzleId ?? "").trim();
  if (!/^[A-Za-z0-9_-]{3,32}$/.test(id)) throw new Error("Invalid PuzzleId.");
  const rating = parseInteger(row.Rating, "Rating", { min: 0, max: 4000 });
  parseInteger(row.RatingDeviation, "RatingDeviation", { min: 0, max: 1000 });
  parseInteger(row.Popularity, "Popularity", { min: -100, max: 100 });
  parseInteger(row.NbPlays, "NbPlays");
  if (!String(row.FEN ?? "").trim() || !String(row.Moves ?? "").trim()) {
    throw new Error("FEN and Moves are required.");
  }
  return ratingBand(rating);
}

function parseArgs(argv) {
  const args = { input: "-", output: null, manifest: null, snapshot: null, limitPerBand: 250, oversample: 3, seed: "limitless-chess-v1", maxRows: null };
  for (let index = 0; index < argv.length; index += 1) {
    const flag = argv[index];
    if (flag === "--help") args.help = true;
    else {
      const value = argv[index + 1];
      if (!value || value.startsWith("--")) throw new Error(`Missing value for ${flag}.`);
      index += 1;
      if (flag === "--input") args.input = value;
      else if (flag === "--output") args.output = value;
      else if (flag === "--manifest") args.manifest = value;
      else if (flag === "--snapshot") args.snapshot = value;
      else if (flag === "--limit-per-band") args.limitPerBand = parseInteger(value, "limit-per-band", { min: 1, max: 10000 });
      else if (flag === "--oversample") args.oversample = parseInteger(value, "oversample", { min: 1, max: 20 });
      else if (flag === "--seed") args.seed = value;
      else if (flag === "--max-rows") args.maxRows = parseInteger(value, "max-rows", { min: 1 });
      else throw new Error(`Unknown argument: ${flag}`);
    }
  }
  if (!args.help && (!args.output || !args.snapshot)) {
    throw new Error("--output and --snapshot are required.");
  }
  if (args.snapshot && !/^\d{4}-\d{2}-\d{2}$/.test(args.snapshot)) {
    throw new Error("--snapshot must be YYYY-MM-DD (use the source archive's published update date).");
  }
  return args;
}

export async function importPuzzleCsv({ input, output, manifest, snapshot, limitPerBand = 250, oversample = 3, seed = "limitless-chess-v1", maxRows = null }) {
  const stream = input === "-" ? process.stdin : createReadStream(input);
  const reader = createInterface({ input: stream, crlfDelay: Infinity });
  const inputHash = createHash("sha256");
  const heaps = new Map(RATING_BANDS.map((band) => [band.id, []]));
  const poolLimit = limitPerBand * oversample;
  const rejectedMetadata = new Map();
  let headers = null;
  let rowsScanned = 0;
  let eligibleRows = 0;

  for await (const line of reader) {
    if (!line.trim()) continue;
    inputHash.update(line);
    inputHash.update("\n");
    if (!headers) {
      headers = parseCsvLine(line).map((value, index) => index === 0 ? value.replace(/^\\uFEFF/, "").trim() : value.trim());
      const missing = REQUIRED_COLUMNS.filter((column) => !headers.includes(column));
      if (missing.length) throw new Error(`CSV is missing required columns: ${missing.join(", ")}`);
      continue;
    }
    rowsScanned += 1;
    let row;
    try {
      row = rowToObject(headers, parseCsvLine(line));
      const band = validateMetadata(row);
      eligibleRows += 1;
      heapPush(heaps.get(band), { row, priority: stablePriority(seed, row.PuzzleId) }, poolLimit);
    } catch (error) {
      const reason = error instanceof Error ? error.message : String(error);
      rejectedMetadata.set(reason, (rejectedMetadata.get(reason) ?? 0) + 1);
    }
    if (maxRows !== null && rowsScanned >= maxRows) break;
  }
  if (!headers) throw new Error("CSV input is empty.");
  if (eligibleRows === 0) throw new Error("No structurally valid puzzle rows were found.");

  const selected = [];
  const rejectedValidation = new Map();
  const selectedIds = new Set();
  const selectedByRatingBand = {};
  let validatedCandidates = 0;
  for (const band of RATING_BANDS) {
    const candidates = [...heaps.get(band.id)].sort((a, b) =>
      a.priority - b.priority || a.row.PuzzleId.localeCompare(b.row.PuzzleId)
    );
    let bandSelected = 0;
    for (const candidate of candidates) {
      if (bandSelected >= limitPerBand) break;
      if (selectedIds.has(candidate.row.PuzzleId)) continue;
      validatedCandidates += 1;
      try {
        const puzzle = validatePuzzleRecord(candidate.row);
        selectedIds.add(puzzle.id);
        selected.push({ ...puzzle, selectionPriority: candidate.priority });
        bandSelected += 1;
      } catch (error) {
        const reason = error instanceof Error ? error.message : String(error);
        rejectedValidation.set(reason, (rejectedValidation.get(reason) ?? 0) + 1);
      }
    }
    selectedByRatingBand[band.id] = bandSelected;
    if (bandSelected < limitPerBand && maxRows === null) {
      throw new Error(`Rating band ${band.id} produced ${bandSelected}/${limitPerBand} valid puzzles. Increase --oversample or inspect the source snapshot.`);
    }
  }

  selected.sort((a, b) => a.rating - b.rating || a.id.localeCompare(b.id));
  const dataset = {
    schemaVersion: 1,
    datasetVersion: `lichess-puzzles-${snapshot}-sample-v1`,
    source: SOURCE_URL,
    licence: "CC0-1.0",
    snapshotDate: snapshot,
    selection: { method: "deterministic-rating-stratified-hash", seed, limitPerRatingBand: limitPerBand, oversample },
    puzzles: selected.map(({ selectionPriority, ...puzzle }) => puzzle),
  };
  const json = `${JSON.stringify(dataset, null, 2)}\n`;
  const outputSha256 = createHash("sha256").update(json).digest("hex");
  const report = {
    schemaVersion: 1,
    importerVersion: IMPORTER_VERSION,
    source: SOURCE_URL,
    licence: "CC0-1.0",
    snapshotDate: snapshot,
    normalizedInputSha256: inputHash.digest("hex"),
    outputSha256,
    completeScan: maxRows === null,
    validationScope: "CSV and metadata checked for every scanned row; chess.js FEN/UCI replay checked only for selected candidate records",
    maxRows,
    rowsScanned,
    eligibleRows,
    candidatePoolByRatingBand: Object.fromEntries(RATING_BANDS.map((band) => [band.id, heaps.get(band.id).length])),
    validatedCandidates,
    selectedCount: selected.length,
    selectedByRatingBand,
    rejectedMetadata: Object.fromEntries(rejectedMetadata),
    rejectedSelectedCandidates: Object.fromEntries(rejectedValidation),
  };

  const outputPath = resolve(output);
  const manifestPath = resolve(manifest ?? `${output}.manifest.json`);
  await mkdir(dirname(outputPath), { recursive: true });
  await mkdir(dirname(manifestPath), { recursive: true });
  const outputTemp = `${outputPath}.tmp`;
  const manifestTemp = `${manifestPath}.tmp`;
  await writeFile(outputTemp, json, "utf8");
  await writeFile(manifestTemp, `${JSON.stringify(report, null, 2)}\n`, "utf8");
  await rename(outputTemp, outputPath);
  await rename(manifestTemp, manifestPath);
  return { dataset, report, outputPath, manifestPath };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    process.stdout.write("Usage: zstd -dc lichess_db_puzzle.csv.zst | node scripts/import-lichess-puzzles.mjs --snapshot YYYY-MM-DD --output data/lichess/puzzles.json [--limit-per-band 250] [--oversample 3]\n");
    return;
  }
  const result = await importPuzzleCsv(args);
  process.stdout.write(`Imported ${result.report.selectedCount} validated puzzles from ${result.report.rowsScanned} rows.\n`);
  process.stdout.write(`Dataset: ${result.outputPath}\nManifest: ${result.manifestPath}\n`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch((error) => {
    process.stderr.write(`Lichess puzzle import failed: ${error instanceof Error ? error.message : String(error)}\n`);
    process.exitCode = 1;
  });
}
