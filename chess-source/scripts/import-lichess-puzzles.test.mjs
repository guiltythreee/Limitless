import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { parseCsvLine, ratingBand, validatePuzzleRecord } from "./import-lichess-puzzles.mjs";

const header = "PuzzleId,FEN,Moves,Rating,RatingDeviation,Popularity,NbPlays,Themes,GameUrl,OpeningTags,DailyDate";
const sampleFen = "q3k1nr/1pp1nQpp/3p4/1P2p3/4P3/B1PP1b2/B5PP/5K2 b k - 0 17";
const sampleMoves = "e8d7 a2e6 d7d8 f7f8";
const gameUrl = "https://lichess.org/yyznGmXs/black#34";

function csvRow(id, rating, moves = sampleMoves) {
  return [id, sampleFen, moves, String(rating), "80", "83", "72", "mate mateIn2 middlegame short", gameUrl, "Italian_Game Italian_Game_Classical_Variation", ""]
    .map((field) => /[",\n]/.test(field) ? `"${field.replaceAll('"', '""')}"` : field)
    .join(",");
}

test("CSV parser preserves commas and escaped quotes inside quoted fields", () => {
  assert.deepEqual(parseCsvLine('a,"two, fields","a ""quoted"" value",z'), [
    "a", "two, fields", 'a "quoted" value', "z",
  ]);
});

test("rating bands cover the full intended range without gaps", () => {
  assert.equal(ratingBand(1199), "under-1200");
  assert.equal(ratingBand(1200), "1200-1599");
  assert.equal(ratingBand(1599), "1200-1599");
  assert.equal(ratingBand(1600), "1600-1999");
  assert.equal(ratingBand(2000), "2000-2399");
  assert.equal(ratingBand(2400), "2400-plus");
});

test("chess.js replays the opponent setup move and every solution move", () => {
  const row = Object.fromEntries(header.split(",").map((name, index) => [
    name,
    csvRow("sample01", 1760).split(",")[index],
  ]));
  // Use the exact official sample record; CSV parsing is covered independently above.
  const fields = parseCsvLine(csvRow("sample01", 1760));
  const parsed = Object.fromEntries(header.split(",").map((name, index) => [name, fields[index]]));
  const puzzle = validatePuzzleRecord(parsed);
  assert.equal(puzzle.id, "sample01");
  assert.equal(puzzle.setupMove, "e8d7");
  assert.equal(puzzle.solverColor, "w");
  assert.equal(puzzle.solutionMoves.length, 3);
  assert.equal(puzzle.solutionSan.length, 3);
  assert.notEqual(puzzle.positionFen, puzzle.sourceFen);
  assert.equal(puzzle.ratingBand, "1600-1999");
  void row;
});

test("illegal UCI moves are rejected instead of silently repaired", () => {
  const fields = parseCsvLine(csvRow("badmove", 1760, "e8e9 a2e6"));
  const row = Object.fromEntries(header.split(",").map((name, index) => [name, fields[index]]));
  assert.throws(() => validatePuzzleRecord(row), /Invalid UCI move/);
});

test("CLI creates a deterministic, rating-stratified dataset and manifest", async () => {
  const directory = await mkdtemp(join(tmpdir(), "limitless-lichess-import-"));
  try {
    const input = [
      header,
      csvRow("puz001", 900),
      csvRow("puz002", 1300),
      csvRow("puz003", 1800),
      csvRow("puz004", 2200),
      csvRow("puz005", 2600),
    ].join("\n") + "\n";
    const output = join(directory, "puzzles.json");
    const manifest = join(directory, "puzzles.manifest.json");
    const args = [
      "scripts/import-lichess-puzzles.mjs",
      "--input", "-",
      "--output", output,
      "--manifest", manifest,
      "--snapshot", "2026-12-02",
      "--limit-per-band", "1",
      "--oversample", "2",
    ];
    const first = spawnSync(process.execPath, args, { cwd: process.cwd(), input, encoding: "utf8" });
    assert.equal(first.status, 0, first.stderr || first.stdout);
    const firstDataset = JSON.parse(await readFile(output, "utf8"));
    const firstManifest = JSON.parse(await readFile(manifest, "utf8"));
    assert.equal(firstDataset.puzzles.length, 5);
    assert.equal(firstManifest.rowsScanned, 5);
    assert.equal(firstManifest.completeScan, true);
    assert.deepEqual(Object.values(firstManifest.selectedByRatingBand), [1, 1, 1, 1, 1]);

    const second = spawnSync(process.execPath, args, { cwd: process.cwd(), input, encoding: "utf8" });
    assert.equal(second.status, 0, second.stderr || second.stdout);
    const secondDataset = JSON.parse(await readFile(output, "utf8"));
    const secondManifest = JSON.parse(await readFile(manifest, "utf8"));
    assert.deepEqual(secondDataset.puzzles.map((puzzle) => puzzle.id), firstDataset.puzzles.map((puzzle) => puzzle.id));
    assert.equal(secondManifest.outputSha256, firstManifest.outputSha256);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
