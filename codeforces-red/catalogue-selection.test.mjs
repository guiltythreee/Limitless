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

// Exact-tag replacements can be drawn from catalogue slots already selected.
// A different-tag unsolved filler may occupy the displaced slot, but never the solved slot.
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


 
// Exact-tag replacements: different-tag alternatives must never be substituted.
{
  const rows = [], stats = [];
  for (let i = 0; i < 252; i += 1) {
    rows.push({contestId: 7000 + i, index: "A", name: "Exact " + i, rating: 800,
      tags: i < 250 ? ["math", "number theory"] : ["implementation"]});
    stats.push({solvedCount: i < 2 ? 20000 : i < 250 ? 10000 - i : 1});
  }
  const solved = new Set(rows.slice(0, 250).map(problem => problem.contestId + "-A"));
  const result = curateProblemset({problems: rows, problemStatistics: stats}, solved);
  assert.equal(result.length, 2, "entries without exact-tag alternatives are dropped safely");
  assert.equal(result.replacementCount, 0, "different-tag candidates are not used as replacements");
  assert.equal(result.droppedCount, 248, "all unreplaceable solved entries are reported");
  assert.ok(result.every(problem => !solved.has(problem.contestId + "-A")));
  assert.ok(result.every(problem => JSON.stringify(problem.tags.slice().sort()) === JSON.stringify(["implementation"])),
    "the only unexcluded problems have different tags and remain untouched, not replacements");
}

// Exact-tag alternatives already selected in the catalogue are moved into the solved
// slots, with unused same-rating fillers preserving count and uniqueness.
{
  const rows = [], stats = [];
  for (let i = 0; i < 252; i += 1) {
    rows.push({contestId: 9100 + i, index: "A", name: "Selected " + i, rating: 800,
      tags: i < 130 ? ["math", "number theory"] : ["math"]});
    stats.push({solvedCount: 20000 - i});
  }
  const solved = new Set(rows.slice(0, 2).map(problem => problem.contestId + "-A"));
  const result = curateProblemset({problems: rows, problemStatistics: stats}, solved);
  assert.equal(result.length, 250);
  assert.equal(result.replacementCount, 2);
  assert.equal(new Set(result.map(problem => problem.contestId + "-" + problem.index)).size, 250);
  assert.ok(result.every(problem => !solved.has(problem.contestId + "-A")));
  assert.ok(result.filter(problem => problem.tags.includes("number theory")).length >= 2,
    "selected exact-tag alternatives replace solved entries");
}

console.log("Codeforces handle-aware catalogue: all assertions passed.");


// Recency window: 800-1200 prefers newer contests (id >= 1900). A rating with fewer than 250 of them is
// topped up with the newest older problems, but never from before contest 1470 (about January 2021).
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
  for (let i = 0; i < 400; i += 1) add(1200, 1300 + i, 50000, i);  // older 1300-1699: only ids >= 1470 may top up
  for (let i = 0; i < 100; i += 1) add(900, 1900 + i, 100, i);     // sparse rating: 100 newer ...
  for (let i = 0; i < 400; i += 1) add(900, 1000 + i, 50000, i);   // ... and only ancient ones (1000-1399)
  for (let i = 0; i < 300; i += 1) add(1500, 1000 + i, 50000, i);  // outside the band: unchanged

  const shelf = curateProblemset({ problems: rows, problemStatistics: stats }, new Set());
  const at = rating => shelf.filter(p => p.rating === rating);

  assert.equal(at(800).length, 250);
  assert.ok(at(800).every(p => p.contestId >= 1900), "800 draws only from newer contests");

  assert.equal(at(1200).length, 250, "1200 keeps its full count");
  assert.equal(at(1200).filter(p => p.contestId >= 1900).length, 100, "all 100 newer problems are used");
  assert.ok(at(1200).every(p => p.contestId >= 1470), "the top-up never goes before contest 1470");
  assert.ok(at(1200).filter(p => p.contestId < 1900).every(p => p.contestId >= 1550),
    "the top-up uses the newest 150 older contests (ids 1550-1699)");

  assert.equal(at(900).length, 100, "a sparse rating shows only its newer problems when the older ones are too old");
  assert.ok(at(900).every(p => p.contestId >= 1900));

  assert.equal(at(1500).length, 250);
  assert.ok(at(1500).every(p => p.contestId < 1900), "ratings above 1200 are untouched");
  console.log("Recency window (800-1200): all assertions passed.");
}

// Swapping solved problems out must also stay recent: with no unsolved recent problem left, the
// solved entry is dropped instead of being replaced by an old popular classic.
{
  const rows = [], stats = [];
  const add = (rating, contestId, solved, n) => {
    rows.push({ contestId, index: "A" + n, name: "S" + rating + "-" + contestId + "-" + n, rating,
      tags: [["math"], ["greedy"], ["implementation"], ["dp"], ["graphs"]][n % 5] });
    stats.push({ solvedCount: solved });
  };
  for (let i = 0; i < 100; i += 1) add(900, 1900 + i, 100, i);     // only 100 recent
  for (let i = 0; i < 400; i += 1) add(900, 1000 + i, 50000, i);   // older and very popular
  for (let i = 0; i < 300; i += 1) add(1000, 1900 + i, 100, i);    // plenty of recent at 1000
  for (let i = 0; i < 300; i += 1) add(1000, 1000 + i, 50000, i);

  const solved = new Set();
  for (let i = 0; i < 20; i += 1) solved.add((1900 + i) + "-A" + i);       // 20 of the 900s
  for (let i = 0; i < 10; i += 1) solved.add((1900 + i) + "-A" + i);       // (same ids at 1000 reuse keys; fine)
  const shelf = curateProblemset({ problems: rows, problemStatistics: stats }, solved);
  const at900 = shelf.filter(p => p.rating === 900), at1000 = shelf.filter(p => p.rating === 1000);

  assert.ok(at900.every(p => p.contestId >= 1900), "900 never gets an old replacement");
  assert.ok(at900.every(p => !solved.has(p.contestId + "-" + p.index)), "solved 900s are removed");
  assert.equal(at900.length, 80, "no unsolved recent 900 left, so the 20 solved entries are dropped");
  assert.ok(at1000.every(p => p.contestId >= 1900), "1000 swaps in recent problems only");
  assert.equal(at1000.length, 250);
  console.log("Swaps stay recent: all assertions passed.");
}
