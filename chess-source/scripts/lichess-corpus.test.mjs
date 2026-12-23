import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { Chess } from "chess.js";
import { prepareLichessPuzzle } from "../app/chess/lichess-puzzle-line.ts";
import { mapLichessThemes, CHESS_SKILL_IDS } from "../app/chess/skills.ts";

const datasetBytes = await readFile(new URL("../public/data/lichess/puzzles.sample.json", import.meta.url));
const manifest = JSON.parse(await readFile(new URL("../public/data/lichess/puzzles.sample.manifest.json", import.meta.url), "utf8"));
const dataset = JSON.parse(datasetBytes.toString("utf8"));

function uciMove(uci) {
  const promotion = uci[4];
  return {
    from: uci.slice(0, 2),
    to: uci.slice(2, 4),
    ...(promotion ? { promotion } : {}),
  };
}

test("published Lichess sample has complete, verifiable CC0 provenance", () => {
  assert.equal(dataset.schemaVersion, 1);
  assert.equal(dataset.licence, "CC0-1.0");
  assert.equal(dataset.source, "https://database.lichess.org/lichess_db_puzzle.csv.zst");
  assert.equal(dataset.snapshotDate, "2026-12-01");
  assert.equal(dataset.puzzles.length, 1250);
  assert.equal(manifest.completeScan, true);
  assert.equal(manifest.rowsScanned, 6217718);
  assert.equal(manifest.selectedCount, 1250);
  assert.equal(manifest.outputSha256, createHash("sha256").update(datasetBytes).digest("hex"));
  assert.match(manifest.archive.sha256, /^[a-f0-9]{64}$/);
  assert.ok(manifest.archive.bytes > 0);
  assert.equal(new Set(dataset.puzzles.map((puzzle) => puzzle.id)).size, 1250);
  assert.deepEqual(Object.values(manifest.selectedByRatingBand), [250, 250, 250, 250, 250]);
});

test("every selected puzzle has a valid setup move, solver turn and complete chess.js solution line", () => {
  const ids = new Set();
  const positions = new Set();
  const bands = new Map();

  for (const puzzle of dataset.puzzles) {
    assert.equal(puzzle.source, "lichess");
    assert.match(puzzle.gameUrl, /^https:\/\/lichess\.org\//);
    assert.equal(puzzle.solutionMoves.length, puzzle.solutionSan.length);
    assert.ok(puzzle.solutionMoves.length > 0);
    assert.ok(!ids.has(puzzle.id), "puzzle IDs must be unique");
    ids.add(puzzle.id);

    const positionKey = puzzle.positionFen.split(" ").slice(0, 4).join(" ");
    assert.ok(!positions.has(positionKey), "duplicate positions must not inflate the corpus");
    positions.add(positionKey);

    const source = new Chess(puzzle.sourceFen);
    const setup = source.move(uciMove(puzzle.setupMove));
    assert.equal(setup.san, puzzle.setupSan);
    assert.equal(source.fen(), puzzle.positionFen);
    assert.equal(source.turn(), puzzle.solverColor);

    const prepared = prepareLichessPuzzle({
      id: puzzle.id,
      positionFen: puzzle.positionFen,
      solverColor: puzzle.solverColor,
      solutionMoves: puzzle.solutionMoves,
    });
    assert.equal(prepared.game.fen(), puzzle.positionFen);

    const replay = new Chess(puzzle.positionFen);
    puzzle.solutionMoves.forEach((token, index) => {
      const move = replay.move(uciMove(token));
      assert.equal(move.san, puzzle.solutionSan[index], puzzle.id + " SAN mismatch at ply " + index);
    });

    const mapping = mapLichessThemes(puzzle.themes);
    assert.deepEqual(mapping.unmappedThemes, [], puzzle.id + " has unmapped themes");
    assert.ok(mapping.skillIds.length > 0 || mapping.contextTags.length > 0,
      puzzle.id + " must provide either skill evidence or explicit context tags");
    if (mapping.skillIds.length === 0) assert.ok(mapping.contextTags.length > 0);
    for (const skillId of mapping.skillIds) assert.ok(CHESS_SKILL_IDS.includes(skillId), skillId);
    bands.set(puzzle.ratingBand, (bands.get(puzzle.ratingBand) ?? 0) + 1);
  }

  assert.deepEqual([...bands.entries()].sort(), [
    ["1200-1599", 250],
    ["1600-1999", 250],
    ["2000-2399", 250],
    ["2400-plus", 250],
    ["under-1200", 250],
  ]);
});
