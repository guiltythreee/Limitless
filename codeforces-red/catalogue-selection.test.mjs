import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("./codeforces-problems.js", import.meta.url), "utf8");
assert.ok(source.includes("const SHELF_HANDLES = ['lord_limitless'];"),
  "only lord_limitless removes problems from the shelf");
assert.ok(source.includes("loadProblemset(true); // every page load syncs fresh data"),
  "every page load must fetch fresh data, not only the Sync button");
assert.ok(source.includes("loadProblemset(true);"),
  "the Sync button must force a fresh fetch of the linked handle");
assert.ok(source.includes("persistReplacementSnapshot(fetched.solved, fetched.wrong, handle);"),
  "badge data is saved together with the handle it belongs to");

assert.ok(source.includes("limitless:cloud-sync-hydrated") && source.includes("readSaved(); readMistakeTags(); readNotes();"),
  "in-memory notes, stars and tags must be re-read when Supabase hydrates localStorage");
assert.ok(source.includes("const NOTE_PREFIX = 'limitless.competition.codeforces-note.v1.';"),
  "each note is its own localStorage record so the cloud adapter backs it up as its own row");
assert.match(source, /state\.problems = curateProblemset\(result, new Set\(\)\);/,
  "initial catalogue rendering must not depend on the timing of the account submission request");
function slice(from, to) {
  const start = source.indexOf(from);
  const end = source.indexOf(to, start);
  assert.ok(start >= 0 && end > start, "selector source must contain " + from);
  return source.slice(start, end);
}
const code = [
  slice("  const MAX_PER_RATING", "  const $ = id"),
  slice("  const CATEGORIES", "  function readSaved"),
  slice("  function categoriesFor", "  function esc("),
  slice("  function curateProblemset", "  async function loadProblemset")
].join("\n") + "\nreturn curateProblemset;";
const curateProblemset = new Function(code)();

const rows = [];
const stats = [];
const ratings = [
  [800, ["math", "number theory"]],
  [850, ["greedy"]],
  [900, ["dp", "math"]],
  [950, ["graphs", "dfs and similar"]],
  [1000, ["binary search"]],
  [1100, ["implementation"]],
  [1200, ["data structures"]]
];
for (const [rating, tags] of ratings) {
  for (let index = 0; index < 252; index += 1) {
    rows.push({
      contestId: rating * 10 + index,
      index: "A",
      name: "Rating " + rating + " problem " + index,
      rating,
      tags: tags.slice()
    });
    // Keep the first 250 in the curated set; the last two are available replacements.
    stats.push({solvedCount: index < 2 ? 20000 : index < 250 ? 10000 - index : 0});
  }
}
const lowBandSolved = rows
  .filter(problem => problem.rating === 900)
  .slice(0, 2);
const solvedKeys = new Set(lowBandSolved.map(problem => problem.contestId + "-" + problem.index));
const curated = curateProblemset({problems: rows, problemStatistics: stats}, solvedKeys);

assert.equal(curated.replacementCount, 2, "only the two solved 900-rated entries are replaced");
assert.equal(curated.length, ratings.length * 250, "total catalogue size is unchanged");
assert.equal(new Set(curated.map(problem => problem.contestId + "-" + problem.index)).size, curated.length,
  "the catalogue has no duplicate problem IDs");
assert.ok(curated.every(problem => !solvedKeys.has(problem.contestId + "-" + problem.index)),
  "solved low-band entries are absent after replacement");

for (const [rating] of ratings) {
  assert.equal(curated.filter(problem => problem.rating === rating).length, 250,
    "the number of problems at rating " + rating + " is unchanged");
}
for (const problem of lowBandSolved) {
  const replacement = curated.find(candidate =>
    candidate.rating === problem.rating &&
    JSON.stringify(candidate.tags.slice().sort()) === JSON.stringify(problem.tags.slice().sort()));
  assert.ok(replacement, "a replacement exists with the exact original rating and complete tag set");
  assert.notEqual(replacement.contestId + "-" + replacement.index,
    problem.contestId + "-" + problem.index, "replacement is a different problem");
}
assert.ok(curated.some(problem => problem.rating === 800), "unsolved 800-rated problems remain");
assert.ok(curated.some(problem => problem.rating === 850), "unsolved 850-rated problems remain");
assert.ok(curated.some(problem => problem.rating === 950), "unsolved 950-rated problems remain");
assert.ok(curated.some(problem => problem.rating === 1000), "unsolved 1000-rated problems remain");
assert.equal(curated.filter(problem => problem.rating === 1100).length, 250,
  "other ratings are not used as replacement pools");

// Tag mix: solved problems carry tags A; the only unsolved ones carry tags B.
// Exact-tag matching is impossible, but the swap must still happen without throwing.
const mixRows = [], mixStats = [];
for (let i = 0; i < 252; i += 1) {
  mixRows.push({contestId: 7000 + i, index: "A", name: "Mix " + i, rating: 800,
    tags: i < 250 ? ["math"] : ["implementation"]});
  mixStats.push({solvedCount: i < 250 ? 10000 - i : 5});
}
const mixSolved = new Set(mixRows.slice(0, 2).map(p => p.contestId + "-A"));
const mixed = curateProblemset({problems: mixRows, problemStatistics: mixStats}, mixSolved);
assert.equal(mixed.length, 250, "swaps keep the rating count when alternatives exist");
assert.equal(mixed.replacementCount, 2, "both solved entries are swapped despite different tags");
assert.ok(mixed.every(p => !mixSolved.has(p.contestId + "-A")), "no excluded problem remains");

// Not enough alternatives: never throw, drop what cannot be replaced and report it.
const shortRows = [], shortStats = [];
for (let index = 0; index < 252; index += 1) {
  shortRows.push({contestId: 8000 + index, index: "A", name: "Short " + index, rating: 800, tags: ["math"]});
  shortStats.push({solvedCount: index < 250 ? 10000 - index : 0});
}
const allSolved = new Set(shortRows.map(p => p.contestId + "-A"));
const shortCurated = curateProblemset({problems: shortRows, problemStatistics: shortStats}, allSolved);
assert.equal(shortCurated.length, 0, "with no unsolved problems left nothing is shown, and nothing throws");
assert.equal(shortCurated.droppedCount, 250, "dropped entries are reported");

console.log("Codeforces handle-aware catalogue: all assertions passed.");

// Recency window: 800-1200 only draws from newer contests, topped up with the newest older ones.
{
  const rows = [], stats = [];
  const add = (rating, contestId, solved, n) => {
    rows.push({ contestId, index: "A" + n, name: "R" + rating + "-" + contestId + "-" + n, rating,
      tags: [["math"], ["greedy"], ["implementation"], ["dp"], ["graphs"]][n % 5] });
    stats.push({ solvedCount: solved });
  };
  for (let i = 0; i < 300; i += 1) add(800, 1000 + i, 50000, i);   // old, very popular
  for (let i = 0; i < 300; i += 1) add(800, 1900 + i, 100, i);     // newer, less popular
  for (let i = 0; i < 100; i += 1) add(1200, 1900 + i, 100, i);    // only 100 newer
  for (let i = 0; i < 400; i += 1) add(1200, 1000 + i, 50000, i);  // older, to top up from
  for (let i = 0; i < 300; i += 1) add(1500, 1000 + i, 50000, i);  // outside the band: unchanged

  const shelf = curateProblemset({ problems: rows, problemStatistics: stats }, new Set());
  const at = rating => shelf.filter(p => p.rating === rating);

  assert.equal(at(800).length, 250);
  assert.ok(at(800).every(p => p.contestId >= 1900), "800 draws only from newer contests");

  assert.equal(at(1200).length, 250, "1200 keeps its full count");
  assert.equal(at(1200).filter(p => p.contestId >= 1900).length, 100, "all 100 newer problems are used");
  assert.ok(at(1200).filter(p => p.contestId < 1900).every(p => p.contestId >= 1250),
    "the top-up uses the newest 150 older contests (ids 1250-1399)");

  assert.equal(at(1500).length, 250);
  assert.ok(at(1500).every(p => p.contestId < 1900), "ratings above 1200 are untouched");
  console.log("Recency window (800-1200): all assertions passed.");
}

// Swap fallback: when no recent problem is left to swap in, the replacement must still be one of the
// newest older problems, never an ancient popular classic.
{
  const rows = [], stats = [];
  const add = (rating, contestId, solved, n) => {
    rows.push({ contestId, index: "A" + n, name: "S" + rating + "-" + contestId + "-" + n, rating,
      tags: [["math"], ["greedy"], ["implementation"], ["dp"], ["graphs"]][n % 5] });
    stats.push({ solvedCount: solved });
  };
  for (let i = 0; i < 100; i += 1) add(900, 1900 + i, 100, i);     // only 100 recent, all end up on the shelf
  for (let i = 0; i < 400; i += 1) add(900, 1000 + i, 50000, i);   // older and very popular (1000-1399)

  const plain = curateProblemset({ problems: rows, problemStatistics: stats }, new Set());
  const onShelf = plain.filter(p => p.rating === 900 && p.contestId < 1900);
  // Mark 20 of the shelf's older problems as solved so they have to be swapped out.
  const solved = new Set(onShelf.slice(0, 20).map(p => p.contestId + "-" + p.index));
  const swapped = curateProblemset({ problems: rows, problemStatistics: stats }, solved);
  const at900 = swapped.filter(p => p.rating === 900);

  assert.equal(at900.length, 250, "900 keeps its full count after swapping");
  assert.ok(at900.every(p => !solved.has(p.contestId + "-" + p.index)), "solved problems are swapped out");
  assert.ok(at900.filter(p => p.contestId < 1900).every(p => p.contestId >= 1200),
    "swapped-in older problems come from the newest older contests, not ancient ones");
  console.log("Swap fallback stays recent: all assertions passed.");
}
