import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("./codeforces-problems.js", import.meta.url), "utf8");
const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
assert.ok(source.includes("const SHELF_HANDLES = ['lord_limitless'];"),
  "only lord_limitless removes problems from the shelf");
assert.ok(source.includes("loadProblemset(true); // every page load syncs fresh data"),
  "every page load fetches the live Codeforces problemset");
assert.ok(source.includes("loadProblemset(true);"),
  "the Sync button forces a fresh fetch of the linked handle");
assert.ok(source.includes("const snapshotSaved = persistReplacementSnapshot(fetched, handle);"),
  "the complete submission snapshot is saved with the linked handle");
assert.ok(source.includes("submittedKeys: [...submissionState.submitted]"),
  "the cached snapshot preserves every problem with a recorded submission");
assert.ok(source.includes("limitless:cloud-sync-hydrated") && source.includes("readSaved(); readMistakeTags(); readNotes();"),
  "saved notes, stars and tags are re-read after Supabase hydration");
assert.ok(source.includes("const NOTE_PREFIX = 'limitless.competition.codeforces-note.v1.';"),
  "notes remain owned by their per-problem localStorage records");
assert.match(source, /state\.problems = curateProblemset\(result, new Set\(\)\);/,
  "initial live catalogue rendering does not wait for account submission history");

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
].join("\n") + "\nreturn {curateProblemset, sortProblemRows, CORE_PROBLEM_KEYS, ratingBracketStart};";
const {curateProblemset, sortProblemRows, CORE_PROBLEM_KEYS, ratingBracketStart} = new Function(code)();
const coreSeed = source.match(/const CORE_PROBLEM_KEYS = new Set\(\[([\s\S]*?)\]\);/);
assert.ok(coreSeed, "the source has one explicit Core seed");
const coreSeedKeys = [...coreSeed[1].matchAll(/'(\d+-[A-Z]\d*)'/g)].map(match => match[1]);
assert.equal(coreSeedKeys.length, new Set(coreSeedKeys).size, "the source Core seed contains no duplicate keys");
assert.equal(coreSeedKeys.length, CORE_PROBLEM_KEYS.size, "every source Core key has one unique seed literal");
assert.equal(CORE_PROBLEM_KEYS.size, 189, "the bounded Core seed contains 189 unique stable problem keys");

function add(rows, stats, rating, contestId, index, solvedCount, tags = ["implementation"]) {
  rows.push({
    contestId, index, name: `R${rating}-${contestId}-${index}`, rating, tags: tags.slice()
  });
  stats.push({contestId, index, solvedCount});
}

// A representative live-feed fixture: a current contest ID establishes rolling freshness
// for every rating. Old but canonical staples are the deliberate exception.
{
  const rows = [], stats = [];
  const ratings = [
    800, 850, 900, 1000, 1100,
    1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900,
    2000, 2100, 2200, 2300, 2400, 2500, 2600, 2700, 2800, 2900,
    3000, 3100, 3200, 3300, 3400, 3500
  ];
  for (const rating of ratings) {
    for (let i = 0; i < 252; i += 1) {
      const tags = [["math", "number theory"], ["greedy"], ["implementation"], ["dp"], ["graphs", "dfs and similar"]][i % 5];
      const solved = i < 45 ? 100000 - i : i < 90 ? 50000 - i : 10000 - i;
      add(rows, stats, rating, 2800 + i, "A" + rating, solved, tags);
    }
  }
  add(rows, stats, 800, 4, "A", 999999, ["math", "number theory"]); // pinned classic, older than freshness floor
  const auditedCore = [
    // Existing pins plus newly added top-solved 800s from the live Codeforces rating/success lists.
    [71, "A", 800], [231, "A", 800], [282, "A", 800], [158, "A", 800], [50, "A", 800],
    [263, "A", 800], [112, "A", 800], [236, "A", 800], [339, "A", 800], [281, "A", 800],
    [791, "A", 800], [617, "A", 800], [266, "A", 800], [546, "A", 800], [977, "A", 800],
    [110, "A", 800], [734, "A", 800],
    [59, "A", 800], [41, "A", 800], [677, "A", 800], [271, "A", 800], [116, "A", 800],
    [1030, "A", 800], [266, "B", 800], [486, "A", 800], [467, "A", 800], [344, "A", 800],
    [200, "B", 800], [136, "A", 800], [228, "A", 800], [61, "A", 800], [705, "A", 800],
    [520, "A", 800], [469, "A", 800], [144, "A", 800], [996, "A", 800], [443, "A", 800],
    [148, "A", 800], [1328, "A", 800],
    // Canonical older staples across rating levels, verified against current Codeforces ratings.
    [160, "A", 900], [1850, "D", 900], [1883, "B", 900],
    [1, "A", 1000], [118, "A", 1000], [69, "A", 1000], [58, "A", 1000], [230, "A", 1000],
    [158, "B", 1100], [349, "A", 1100],
    [466, "A", 1200], [313, "B", 1100], [456, "A", 1100],
    [4, "C", 1300],
    [520, "B", 1400],
    [455, "A", 1500],
    [371, "C", 1600],
    [466, "C", 1700],
    [1056, "D", 1600],
    [13, "E", 2700],
    [20, "C", 1900],
    [61, "E", 1900],
    [380, "C", 2000], [2, "B", 2000], [432, "D", 2000], [1366, "D", 2000], [242, "E", 2000],
    [1187, "E", 2100], [474, "F", 2100], [543, "B", 2100], [546, "E", 2100], [525, "E", 2100],
    [86, "D", 2200], [52, "C", 2200], [617, "E", 2200], [165, "E", 2200], [570, "D", 2200],
    [600, "E", 2300], [438, "D", 2300], [786, "B", 2300], [1009, "F", 2300], [558, "E", 2300],
    [342, "E", 2400], [375, "D", 2400], [865, "D", 2400], [449, "D", 2400], [1083, "E", 2400],
    [868, "F", 2500], [55, "D", 2500], [508, "D", 2500], [1100, "F", 2500], [1305, "F", 2500],
    [321, "E", 2600], [622, "F", 2600], [896, "C", 2600], [662, "C", 2600], [1208, "F", 2600],
    [383, "E", 2700], [932, "F", 2700], [455, "D", 2700], [1270, "G", 2700], [906, "D", 2700],
    [10, "D", 2800], [613, "D", 2800], [19, "D", 2800], [555, "E", 2800], [1442, "D", 2800],
    [741, "D", 2900], [2152, "G", 2900], [2115, "D", 2900], [2152, "H1", 2900], [19, "E", 2900], [364, "D", 2900],
    [526, "F", 3000], [739, "E", 3000], [914, "F", 3000], [618, "F", 3000], [1446, "D2", 3000],
    [2101, "E", 3100], [2127, "H", 3100], [765, "F", 3100], [896, "E", 3100], [438, "E", 3100],
    [487, "E", 3200], [573, "E", 3200], [1017, "G", 3200], [1810, "G", 3200], [1037, "H", 3200],
    // Complete rating audit for every pinned Core key, including foundational classics.
    [4, "A", 800], [96, "A", 900], [318, "A", 900], [706, "B", 1100],
    [1352, "C", 1200], [279, "B", 1400],
    [580, "B", 1500], [545, "C", 1500], [103, "B", 1500],
    [1528, "A", 1600], [2005, "C", 1800], [448, "C", 1900], [1067, "C", 2600],
    // Official Codeforces problemset, sorted by solved count: 3300/3400/3500 staples.
    [2122, "G", 3300], [576, "E", 3300], [700, "E", 3300], [2135, "E1", 3300], [1063, "F", 3300],
    [1491, "H", 3400], [843, "D", 3400], [1827, "E", 3400], [1630, "F", 3400], [1119, "F", 3400],
    [2159, "E", 3500], [1305, "G", 3500], [1264, "F", 3500], [1707, "E", 3500], [2129, "F1", 3500],
    [492, "B", 1200], [514, "A", 1200], [1520, "D", 1200], [474, "B", 1200], [433, "B", 1200],
    [25, "A", 1300], [230, "B", 1300], [189, "A", 1300], [451, "B", 1300],
    [489, "C", 1400], [698, "A", 1400], [1201, "C", 1400],
    [580, "C", 1500], [550, "A", 1500], [276, "C", 1500],
    [1398, "C", 1600], [1526, "C2", 1600], [431, "C", 1600],
    [486, "C", 1700], [1406, "C", 1700], [1336, "B", 1700], [1093, "D", 1700],
    [478, "C", 1800], [161, "D", 1800], [448, "D", 1800], [1509, "C", 1800],
    [5, "C", 1900], [607, "B", 1900],
    // Existing high-rated pins are asserted with their current official ratings too.
    [484, "E", 2500], [840, "D", 2500], [911, "G", 2500], [580, "E", 2500],
    [755, "F", 2600], [3, "D", 2600]
  ];
  assert.equal(auditedCore.length, 189, "every pinned Core key has a deterministic rating fixture");
  assert.equal(new Set(auditedCore.map(([contestId, index]) => `${contestId}-${index}`)).size, 189,
    "the deterministic Core fixture has no duplicate problem identities");
  assert.deepEqual(new Set(auditedCore.map(([contestId, index]) => `${contestId}-${index}`)), CORE_PROBLEM_KEYS,
    "the deterministic fixture covers every pinned Core key exactly once");
  auditedCore.forEach(([contestId, index, rating], i) =>
    add(rows, stats, rating, contestId, index, 900000 - i, ["standard"]));
  add(rows, stats, 800, 2000, "Z", 2000000, ["implementation"]); // stale non-core, deliberately more popular
  add(rows, stats, 800, 1002000, "OLDGYM", 3000000, ["greedy"]); // stale Gym ID in a separate namespace
  add(rows, stats, 800, 1003050, "NEWGYM", 11000, ["greedy"]); // recent Gym practice problem
  add(rows, stats, 3500, 3100, "A", 20, ["math"]); // latest regular contest marker
  add(rows, stats, 3500, 1003100, "LATESTGYM", 1, ["math"]); // latest Gym contest marker

  const curated = curateProblemset({problems: rows, problemStatistics: stats}, new Set());
  assert.equal(curated.latestContestId, 3100);
  assert.equal(curated.latestGymContestId, 1003100);
  assert.equal(curated.recentFloor, 2880);
  assert.equal(curated.historyFloor, 2450);
  assert.equal(curated.gymRecentFloor, 1002880);
  assert.equal(curated.gymHistoryFloor, 1002450);
  assert.ok(curated.some(problem => problem.contestId === 4 && problem.index === "A"),
    "canonical staples survive outside the rolling history window");
  assert.ok(!curated.some(problem => problem.contestId === 2000 && problem.index === "Z"),
    "non-core problems outside the rolling history window are excluded even when very popular");
  assert.ok(!curated.some(problem => problem.contestId === 1002000 && problem.index === "OLDGYM"),
    "stale Gym problems are excluded using the Gym contest-ID namespace");
  const freshGym = curated.find(problem => problem.contestId === 1003050 && problem.index === "NEWGYM");
  assert.ok(freshGym,
    "recent Gym problems remain eligible under their separate rolling window");
  assert.equal(freshGym.catalogueTier, "niche",
    "standard contest problems keep priority over Gym problems when recent contest ties are ranked");
  assert.equal(new Set(curated.map(problem => problem.contestId + "-" + problem.index)).size, curated.length,
    "no problem identifier is duplicated");
  for (const [contestId, index, rating] of auditedCore) {
    const problem = curated.find(row => row.contestId === contestId && row.index === index);
    assert.ok(problem, `canonical ${contestId}-${index} survives outside the rolling history window`);
    assert.equal(problem.rating, rating, `canonical ${contestId}-${index} remains in its live rating band`);
    assert.equal(problem.catalogueTier, "core", `canonical ${contestId}-${index} is ranked in the Core tier`);
  }
  assert.equal(curated.filter(problem => problem.rating === 800 && problem.catalogueTier === "core").length, 40,
    "all 40 most-solved 800-rated classics are retained in Core");
  for (const start of [800, 900, 1000, 1100, 1200, 1400, 1600, 1800]) {
    const bracket = curated.filter(problem => ratingBracketStart(problem.rating) === start);
    assert.ok(bracket.some(problem => problem.catalogueTier === "core"),
      `rating bracket ${start}–${start + (start < 1200 ? 99 : 199)} begins with enduring Core standards`);
  }
  for (const rating of [900, 1000, 1100]) {
    const coreCount = curated.filter(problem => problem.rating === rating && problem.catalogueTier === "core").length;
    assert.ok(coreCount >= 5, `rating ${rating} has at least five enduring Core standards before Popular/Recent/Niche`);
  }
  for (let rating = 1200; rating <= 2800; rating += 100) {
    const coreCount = curated.filter(problem => problem.rating === rating && problem.catalogueTier === "core").length;
    assert.ok(coreCount >= 5, `rating ${rating} has at least five enduring Core standards before Popular/Recent/Niche`);
  }
  for (let rating = 2900; rating <= 3500; rating += 100) {
    const coreRows = curated.filter(problem => problem.rating === rating && problem.catalogueTier === "core");
    assert.ok(coreRows.length >= 5, `rating ${rating} has five top-solved Core standards before Popular/Recent/Niche`);
    for (let index = 1; index < coreRows.length; index++) {
      assert.ok(coreRows[index - 1].catalogueSolvedCount >= coreRows[index].catalogueSolvedCount,
        `rating ${rating} Core standards are ordered by live popularity before other tiers`);
    }
  }
  for (let start = 2000; start <= 3500; start += 100) {
    const bracket = curated.filter(problem => ratingBracketStart(problem.rating) === start);
    assert.ok(bracket.some(problem => problem.catalogueTier === "popular"),
      `rating bracket ${start}–${start + 99} contains a Popular tier`);
    assert.ok(bracket.some(problem => problem.catalogueTier === "recent"),
      `rating bracket ${start}–${start + 99} contains a Recent tier`);
  }

  for (const rating of ratings) {
    const band = curated.filter(problem => problem.rating === rating);
    assert.equal(band.length, 250, `rating ${rating} keeps the 250-problem cap`);
    assert.equal(band.filter(problem => problem.catalogueTier === "popular").length, 40,
      `rating ${rating} reserves a most-solved tier`);
    assert.equal(band.filter(problem => problem.catalogueTier === "recent").length, 30,
      `rating ${rating} reserves a recent-contest tier`);
    assert.equal(band[0].catalogueTier,
      band.some(problem => problem.catalogueTier === "core") ? "core" : "popular",
      `rating ${rating} starts with its pinned standards when present, otherwise its most-solved problems`);
    assert.ok(band.filter(problem => problem.catalogueTier !== "core")
      .every(problem => problem.contestId >= 2450),
      `rating ${rating} excludes non-core problems beyond the rolling history window`);
  }

  const middleBand = sortProblemRows(curated.filter(problem => problem.rating >= 1200 && problem.rating <= 1399), "rating-asc");
  const firstRecent = middleBand.findIndex(problem => problem.catalogueTier === "recent");
  const firstNiche = middleBand.findIndex(problem => problem.catalogueTier === "niche");
  const core1200 = middleBand.findIndex(problem => problem.rating === 1200 && problem.catalogueTier === "core");
  const core1300 = middleBand.findIndex(problem => problem.rating === 1300 && problem.catalogueTier === "core");
  const popular1200 = middleBand.findIndex(problem => problem.rating === 1200 && problem.catalogueTier === "popular");
  const popular1300 = middleBand.findIndex(problem => problem.rating === 1300 && problem.catalogueTier === "popular");
  const niche1200 = middleBand.findIndex(problem => problem.rating === 1200 && problem.catalogueTier === "niche");
  assert.ok(firstRecent > 0 && firstNiche > firstRecent,
    "within a 200-point bracket all Core and Popular problems are shown before Recent and Niche problems");
  assert.ok(core1200 >= 0 && core1300 >= 0 && core1200 < core1300,
    "the easier exact rating leads within the Core tier");
  assert.ok(popular1200 >= 0 && popular1300 >= 0 && popular1200 < popular1300,
    "the easier exact rating leads within the Popular tier");
  assert.ok(niche1200 >= 0 && popular1300 < niche1200,
    "the 1200–1399 bracket ranks both exact ratings' Popular problems before Niche problems");
  assert.equal(ratingBracketStart(800), 800);
  assert.equal(ratingBracketStart(899), 800);
  assert.equal(ratingBracketStart(900), 900);
  assert.equal(ratingBracketStart(1199), 1100);
  assert.equal(ratingBracketStart(1200), 1200);
  assert.equal(ratingBracketStart(1399), 1200);
  assert.equal(ratingBracketStart(1400), 1400);
  assert.equal(ratingBracketStart(1999), 1800);
  for (let rating = 1200; rating < 2000; rating += 200) {
    assert.equal(ratingBracketStart(rating), rating);
    assert.equal(ratingBracketStart(rating + 199), rating);
  }
  for (let rating = 2000; rating <= 3500; rating += 100) {
    assert.equal(ratingBracketStart(rating), rating);
    assert.equal(ratingBracketStart(rating + 99), rating);
  }

  const at800 = sortProblemRows(curated.filter(problem => problem.rating === 800), "rating-asc");
  assert.equal(at800[0].contestId, 4, "Core appears before popularity and recency");
  const popular = at800.filter(problem => problem.catalogueTier === "popular");
  assert.ok(popular[0].catalogueSolvedCount >= popular.at(-1).catalogueSolvedCount,
    "Popular is ordered by current Codeforces solve count");
  const recent = at800.filter(problem => problem.catalogueTier === "recent");
  assert.ok(recent[0].contestId > recent.at(-1).contestId,
    "Recent is ordered newest contest first");
  const niche = at800.filter(problem => problem.catalogueTier === "niche");
  assert.ok(niche[0].catalogueSolvedCount >= niche.at(-1).catalogueSolvedCount,
    "Niche progressively descends by popularity after topic balancing");
  assert.ok(sortProblemRows(at800, "name")[0].name <= sortProblemRows(at800, "name").at(-1).name,
    "explicit name sorting remains available");
  assert.equal(sortProblemRows(curated, "rating-desc")[0].rating, 3500,
    "rating-desc still orders rating brackets correctly");

}

// Problem statistics are a separate Codeforces API array. A shuffled response must
// still attach lifetime solve counts to the matching problem identity, not its index.
{
  const rows = [], stats = [];
  add(rows, stats, 900, 2900, "A", 100, ["implementation"]);
  add(rows, stats, 900, 2901, "B", 900, ["implementation"]);
  add(rows, stats, 3500, 3100, "LATEST", 1, ["implementation"]);
  const reorderedStats = [
    {contestId: 2901, index: "B", solvedCount: 900},
    {contestId: 2900, index: "A", solvedCount: 100},
    {contestId: 3100, index: "LATEST", solvedCount: 1}
  ];
  const curated = curateProblemset({problems: rows, problemStatistics: reorderedStats}, new Set());
  const band = curated.filter(problem => problem.rating === 900);
  assert.equal(band[0].contestId, 2901,
    "the most-solved problem stays first even when the statistics array is reordered");
  assert.equal(band[0].catalogueSolvedCount, 900,
    "the solve count is joined by contestId and index");
}

// When the API cannot provide a composite identity for a statistics row,
// the documented parallel-array fallback still preserves the solve count.
{
  const rows = [], stats = [];
  add(rows, stats, 900, 2900, "A", 100, ["implementation"]);
  add(rows, stats, 900, 2901, "B", 900, ["implementation"]);
  add(rows, stats, 3500, 3100, "LATEST", 1, ["implementation"]);
  const positionalStats = stats.map(({solvedCount}) => ({solvedCount}));
  const curated = curateProblemset({problems: rows, problemStatistics: positionalStats}, new Set());
  const band = curated.filter(problem => problem.rating === 900);
  assert.equal(band[0].contestId, 2901);
  assert.equal(band[0].catalogueSolvedCount, 900);
}

// An explicit, different identity at the same array position must not leak its popularity
// count into a problem whose keyed statistics row is missing.
{
  const rows = [], stats = [];
  add(rows, stats, 900, 2900, "A", 100, ["implementation"]);
  add(rows, stats, 900, 2901, "B", 900, ["implementation"]);
  add(rows, stats, 3500, 3100, "LATEST", 1, ["implementation"]);
  const incompleteStats = [
    {contestId: 2901, index: "B", solvedCount: 900},
    {contestId: 3100, index: "LATEST", solvedCount: 1}
  ];
  const curated = curateProblemset({problems: rows, problemStatistics: incompleteStats}, new Set());
  const problemA = curated.find(problem => problem.contestId === 2900);
  const problemB = curated.find(problem => problem.contestId === 2901);
  assert.equal(problemA.catalogueSolvedCount, 0,
    "a mismatched keyed row is not treated as the missing problem's positional statistic");
  assert.equal(problemB.catalogueSolvedCount, 900,
    "available keyed statistics still attach to the matching problem identity");
}

// contestId is optional in ProblemStatistics. Even without it, a contradictory index must
// prevent a positional row from lending another problem's solve count to this problem.
{
  const rows = [], stats = [];
  add(rows, stats, 900, 2900, "A", 100, ["implementation"]);
  add(rows, stats, 900, 2901, "B", 900, ["implementation"]);
  add(rows, stats, 3500, 3100, "LATEST", 1, ["implementation"]);
  const partialStats = [
    {index: "B", solvedCount: 900},
    {contestId: 2901, index: "B", solvedCount: 900},
    {contestId: 3100, index: "LATEST", solvedCount: 1}
  ];
  const curated = curateProblemset({problems: rows, problemStatistics: partialStats}, new Set());
  const problemA = curated.find(problem => problem.contestId === 2900);
  const problemB = curated.find(problem => problem.contestId === 2901);
  assert.equal(problemA.catalogueSolvedCount, 0,
    "a mismatched index is rejected even when the statistics record omits optional contestId");
  assert.equal(problemB.catalogueSolvedCount, 900,
    "the complete keyed identity still supplies the matching problem's solve count");
}

// Sparse rating: recent candidates are retained, historical fill is allowed only within the
// rolling history floor, and a highly solved ancient non-core candidate is not resurrected.
{
  const rows = [], stats = [];
  add(rows, stats, 1400, 2000, "OLD", 900000, ["math"]);
  for (let i = 0; i < 280; i += 1) {
    add(rows, stats, 1400, 2500 + i, "P" + i, 5000 - i,
      [["math"], ["greedy"], ["implementation"], ["dp"]][i % 4]);
  }
  for (let i = 0; i < 20; i += 1) add(rows, stats, 1400, 2880 + i, "N" + i, 100 + i, ["graphs"]);
  add(rows, stats, 3500, 3100, "LATEST", 1, ["implementation"]);
  const shelf = curateProblemset({problems: rows, problemStatistics: stats}, new Set());
  const band = shelf.filter(problem => problem.rating === 1400);
  assert.equal(band.length, 250);
  assert.equal(band.filter(problem => problem.catalogueTier === "recent").length, 20,
    "a sparse rating includes all recent problems instead of fabricating a full recent quota");
  assert.ok(band.every(problem => problem.contestId >= shelf.historyFloor),
    "historical fill never crosses the dynamic floor");
  assert.ok(!band.some(problem => problem.contestId === 2000),
    "a stale high-solve outlier cannot displace current practice material");
}

// Account-specific removals still use exact rating and the complete tag set, while pinned core
// problems are not removed by the fixed shelf handle.
{
  const rows = [], stats = [];
  for (let i = 0; i < 252; i += 1) {
    add(rows, stats, 900, 2800 + i, "P" + i, i < 2 ? 200000 - i : 10000 - i, ["math", "number theory"]);
  }
  add(rows, stats, 3500, 3100, "LATEST", 1, ["implementation"]);
  const solved = new Set(["2800-P0", "2801-P1"]);
  const curated = curateProblemset({problems: rows, problemStatistics: stats}, solved);
  assert.equal(curated.replacementCount, 2, "solved non-core entries are replaced when exact-tag alternatives exist");
  assert.ok(curated.every(problem => !solved.has(problem.contestId + "-" + problem.index)),
    "solved non-core shelf entries are removed");
  assert.ok(curated.every(problem => problem.rating === 900 || problem.rating === 3500),
    "replacement never changes the problem rating");

  const coreRows = [], coreStats = [];
  add(coreRows, coreStats, 800, 4, "A", 1000, ["math"]);
  add(coreRows, coreStats, 800, 3000, "LATEST", 1, ["implementation"]);
  const core = curateProblemset({problems: coreRows, problemStatistics: coreStats}, new Set(["4-A"]));
  assert.ok(core.some(problem => problem.contestId === 4 && problem.index === "A"),
    "the fixed shelf handle cannot remove a canonical core problem");
}

// No exact-tag replacement: the entry is dropped rather than silently changing topics.
{
  const rows = [], stats = [];
  for (let i = 0; i < 250; i += 1) add(rows, stats, 900, 2800 + i, "M" + i, 100000 - i, ["math"]);
  for (let i = 0; i < 2; i += 1) add(rows, stats, 900, 3050 + i, "I" + i, 1, ["implementation"]);
  add(rows, stats, 3500, 3100, "LATEST", 1, ["implementation"]);
  const solved = new Set(rows.filter(problem => problem.tags[0] === "math").map(problem => problem.contestId + "-" + problem.index));
  const curated = curateProblemset({problems: rows, problemStatistics: stats}, solved);
  assert.equal(curated.replacementCount, 0);
  assert.ok(curated.every(problem => !solved.has(problem.contestId + "-" + problem.index)));
  assert.ok(curated.every(problem => problem.tags[0] === "implementation"),
    "different-tag problems remain unchanged and are never used as replacements");
}

// Rating preset boundaries: 100 points to 1200, 200-point steps from 1200–2000,
// then 100-point steps above 2000.
{
  const match = html.match(/<select id="cf-rating-preset"[^>]*>([\s\S]*?)<\/select>/);
  assert.ok(match, "the Codeforces rating preset selector exists");
  const values = [...match[1].matchAll(/<option value="([^"]+)"/g)].map(item => item[1]);
  const expected = [
    "800-899", "900-999", "1000-1099", "1100-1199",
    "1200-1399", "1400-1599", "1600-1799", "1800-1999",
    "2000-2099", "2100-2199", "2200-2299", "2300-2399", "2400-2499",
    "2500-2599", "2600-2699", "2700-2799", "2800-2899", "2900-2999",
    "3000-3099", "3100-3199", "3200-3299", "3300-3399", "3400-3499",
    "3500-plus", "any", "custom"
  ];
  assert.deepEqual(values, expected, "preset ranges follow the requested 100/200/100 progression with no overlaps or gaps");
  assert.ok(!source.includes("RECENT_MIN_CONTEST_ID") && !source.includes("RECENT_FLOOR_CONTEST_ID"),
    "freshness is based on the latest API contest ID, not a frozen historical ID");
  assert.ok(source.includes("RECENT_CONTEST_WINDOW = 220") && source.includes("HISTORY_CONTEST_WINDOW = 650"),
    "both the recent-priority and maximum-history windows roll forward with the live feed");
}

const bulkToolbar = slice("  function updateBulkDownloadToolbar()", "  function render()");
assert.match(bulkToolbar, /const count = state\\.bulkSelected\\.size;/,
  "the bulk toolbar counts selections across all catalogue pages");
const bulkHandler = slice("    $('cf-offline-download-selected')?.addEventListener", "    bindFilters();");
assert.match(bulkHandler, /const selected = \\[\\.\\.\\.state\\.bulkSelected\\]/,
  "bulk download resolves selected problem identities from canonical state, not the current page DOM");
assert.match(bulkHandler, /state\\.bulkSelected\\.delete\\(problemKey\\(problem\\)\\)/,
  "successful downloads clear their selection while failures remain retryable");

console.log("PASS Codeforces catalogue curation, rolling freshness, rating bands and cross-page bulk selection contracts");
