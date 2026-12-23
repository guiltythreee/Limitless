import fs from "node:fs";
import path from "node:path";
import { parseCoverageLedger, validateCoverageLedger } from "./curriculum-evidence.mjs";

const root = process.cwd();
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");
const requiredFiles = [
  "app/content/rank09.ts",
  "app/content/rank09-extra.ts",
  "app/content/legacy.ts",
  "app/content/chapter1-theory.ts",
  "app/content/pathway-lessons.ts",
  "app/content/pathway-lessons-advanced.ts",
  "app/content/pathway-lessons-quant.ts",
  "app/content/probability-pack.ts",
  "app/content/probability-pack-bank.ts",
  "app/content/probability-pack-bank-seq08-a.ts",
  "app/content/probability-pack-bank-seq08-b.ts",
  "app/content/probability-pack-bank-seq07-a.ts",
  "app/content/probability-pack-bank-seq07-b.ts",
  "app/content/probability-pack-bank-seq07-c.ts",
  "app/content/probability-chapters-01-05-additions.ts",
  "app/content/pathways.ts",
  "app/content/coverage.ts",
];
for (const file of requiredFiles) {
  if (!fs.existsSync(path.join(root, file))) throw new Error("Required curriculum file missing: " + file);
}

const sourcePaths = ["app/content/rank09.ts", "app/content/rank09-extra.ts", "app/content/legacy.ts", "app/content/chapter1-theory.ts", "app/content/pathway-lessons.ts", "app/content/pathway-lessons-advanced.ts", "app/content/pathway-lessons-quant.ts", "app/content/probability-pack.ts"];
const lessonSources = sourcePaths.map(read);
const lessonIds = new Set();
const idLocations = new Map();

for (let i = 0; i < lessonSources.length; i++) {
  const file = sourcePaths[i];
  const text = lessonSources[i];
  const ids = [
    ...[...text.matchAll(/\bid:\s*"([^"]+)"\s*,\s*rank:\s*\d+/g)].map((m) => m[1]),
    ...[...text.matchAll(/\bid:\s*"([^"]+)"\s*,\s*unit:/g)].map((m) => m[1]),
  ];
  for (const id of ids) {
    if (idLocations.has(id)) throw new Error("Duplicate lesson ID " + id + " in " + file + " and " + idLocations.get(id));
    lessonIds.add(id);
    idLocations.set(id, file);
  }
}

// Guard the ten original sequence placements: ranks are part of the curriculum design.
const rankChecks = [
  ["app/content/chapter1-theory.ts", "geometric-probability", 9],
  ["app/content/chapter1-theory.ts", "borel-cantelli", 2],
  ["app/content/pathway-lessons.ts", "discrete-distributions", 5],
  ["app/content/pathway-lessons-advanced.ts", "negative-binomial", 5],
  ["app/content/pathway-lessons-advanced.ts", "bayesian-inference", 6],
  ["app/content/pathway-lessons-advanced.ts", "likelihood-estimation", 2],
  ["app/content/pathway-lessons-advanced.ts", "confidence-hypothesis-tests", 2],
  ["app/content/pathway-lessons.ts", "joint-distributions", 3],
  ["app/content/pathway-lessons.ts", "conditional-expectation", 3],
  ["app/content/pathway-lessons.ts", "markov-chain-analysis", 1],
  ["app/content/pathway-lessons.ts", "poisson-processes", 1],
  ["app/content/pathway-lessons.ts", "martingales", 0],
  ["app/content/pathway-lessons-quant.ts", "multivariate-normal", 3],
  ["app/content/pathway-lessons-quant.ts", "copulas-dependence", 3],
  ["app/content/pathway-lessons-quant.ts", "heavy-tails-extremes", 2],
  ["app/content/pathway-lessons-quant.ts", "brownian-motion", 1],
  ["app/content/pathway-lessons-quant.ts", "change-of-measure", 0],
  ["app/content/pathway-lessons-quant.ts", "measure-theoretic-foundations", 0],
  ["app/content/pathway-lessons-advanced.ts", "bayesian-computation", 0],
  ["app/content/pathway-lessons.ts", "monte-carlo", 0],
];
for (const [file, id, rank] of rankChecks) {
  const source = read(file);
  const pattern = new RegExp('id\\s*:\\s*"' + id + '"\\s*,\\s*rank\\s*:\\s*' + rank + '\\b');
  if (!pattern.test(source)) throw new Error("Lesson " + id + " must remain in Sequence " + String(rank).padStart(2, "0") + ".");
}
const indexSource = read("app/content/index.ts");
for (const [name, expected] of Object.entries({
  rank09Order: ["sample-space", "events-operations", "set-theory", "mutually-exclusive", "exhaustive-partitions", "counting", "combinations", "multinomials", "axioms", "properties", "equally-likely", "probability-counting", "geometric-probability", "de-morgan", "continuity"],
  rank08Order: ["advanced-counting", "occupancy-coupon", "random-permutations"],
  rank07Order: ["conditional", "conditional-independence", "total-probability"],
  rank06Order: ["bayes", "bayesian-inference"],
  rank05Order: ["random-variables", "distributions", "discrete-distributions", "negative-binomial"],
  rank04Order: ["expectation-variance", "continuous-rv", "normal-distribution", "gamma-beta-distributions"],
  rank03Order: ["joint-distributions", "conditional-expectation", "joint-transformations", "multivariate-normal", "sums-convolution", "generating-functions", "order-statistics", "copulas-dependence"],
  rank01Order: ["markov", "markov-chain-analysis", "random-walks", "brownian-motion", "branching-processes", "poisson-processes", "reliability-hazards"],
  rank02Order: ["limit-theorems", "limit-theorems-deep", "concentration-inequalities", "chernoff-hoeffding", "heavy-tails-extremes", "borel-cantelli", "likelihood-estimation", "confidence-hypothesis-tests"],
  rank00Order: ["measure-theoretic-foundations", "martingales", "change-of-measure", "renewal-queueing", "monte-carlo", "mcmc", "bayesian-computation"],
})) {
  const match = indexSource.match(new RegExp("const " + name + " = \\[([\\s\\S]*?)\\]"));
  const actual = match ? [...match[1].matchAll(/"([^"]+)"/g)].map((item) => item[1]) : [];
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(name + " no longer matches the intended sequence teaching order.");
  }
}

const legacySource = read("app/content/legacy.ts");
const legacyRankBlock = legacySource.slice(legacySource.indexOf("const legacyRank"));
const representedRanks = new Set();
for (const source of lessonSources) {
  for (const match of source.matchAll(/\brank:\s*(\d+)/g)) representedRanks.add(Number(match[1]));
}
for (const match of legacyRankBlock.matchAll(/:\s*(\d+)/g)) representedRanks.add(Number(match[1]));
for (let rank = 0; rank <= 9; rank++) {
  if (!representedRanks.has(rank)) throw new Error("Sequence " + String(rank).padStart(2, "0") + " has no lessons.");
}
for (const [id, rank] of Object.entries({ conditional: 7, bayes: 6, "random-variables": 5, distributions: 5, "limit-theorems": 2, markov: 1 })) {
  if (!new RegExp('"' + id + '"\\s*:\\s*' + rank + '\\b|\\b' + id + '\\s*:\\s*' + rank + '\\b').test(legacyRankBlock)) {
    throw new Error("Legacy lesson " + id + " must remain in Sequence " + String(rank).padStart(2, "0") + ".");
  }
}

const routeSource = read("app/content/pathways.ts");
const routeBlocks = [...routeSource.matchAll(/lessonIds:\s*\[([\s\S]*?)\]/g)];
if (routeBlocks.length !== 5) throw new Error("Expected five overlapping learning pathways.");
const routeIds = new Set();
const routeNames = [...routeSource.matchAll(/id:\s*"([^"]+)"\s*,\s*\n\s*label:/g)].map((m) => m[1]);
if (new Set(routeNames).size !== routeNames.length) throw new Error("Duplicate pathway IDs.");
for (let i = 0; i < routeBlocks.length; i++) {
  const ids = [...routeBlocks[i][1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  if (ids.length < 8) throw new Error("Pathway " + (routeNames[i] ?? i) + " is too short to be meaningful.");
  if (new Set(ids).size !== ids.length) throw new Error("Pathway " + (routeNames[i] ?? i) + " contains duplicate lesson IDs.");
  for (const id of ids) {
    if (!lessonIds.has(id)) throw new Error("Pathway " + (routeNames[i] ?? i) + " references unknown lesson " + id);
    routeIds.add(id);
  }
}
for (const id of lessonIds) {
  if (!routeIds.has(id)) throw new Error("Lesson " + id + " is not included in any learning pathway.");
}

const authored = read("app/content/pathway-lessons.ts") + "\n" + read("app/content/pathway-lessons-advanced.ts");
const starts = [...authored.matchAll(/\n  \{\n    id: "([^"]+)", rank: \d+/g)];
if (starts.length !== 33) throw new Error("Expected 33 authored expansion lessons; found " + starts.length);
let questionTotal = 0;

for (let i = 0; i < starts.length; i++) {
  const start = starts[i].index;
  const end = i + 1 < starts.length ? starts[i + 1].index : authored.length;
  const block = authored.slice(start, end);
  const id = starts[i][1];
  const questionPattern = /\{\s*question:\s*"[^"]*",\s*options:\s*\[((?:[^"\\\]]|"(?:\\.|[^"\\])*")*)\]\s*,\s*answer:\s*(\d+),\s*difficulty:\s*"(easy|medium|hard)",\s*explanation:/g;
  const questions = [...block.matchAll(questionPattern)];
  if (questions.length !== 3) throw new Error(id + " must have three structured graded questions.");
  questionTotal += questions.length;
  const difficulties = new Set(questions.map((q) => q[3]));
  for (const level of ["easy", "medium", "hard"]) if (!difficulties.has(level)) throw new Error(id + " is missing " + level + " questions.");
  for (const q of questions) {
    const options = [...q[1].matchAll(/"(?:\\.|[^"\\])*"/g)];
    if (options.length < 2 || Number(q[2]) < 0 || Number(q[2]) >= options.length) {
      throw new Error(id + " has invalid answer index " + q[2] + " for " + options.length + " options.");
    }
  }
  const worked = [...block.matchAll(/\{\s*title:\s*"[^"]*",\s*problem:/g)].length;
  if (worked < 2) throw new Error(id + " needs at least two worked examples.");
  if (!routeIds.has(id)) throw new Error("New lesson " + id + " is not assigned to a pathway.");
}
// Quant extension lessons must be fully taught: five-paragraph body, three worked examples and three graded questions.
{
  const quantSource = read("app/content/pathway-lessons-quant.ts");
  const quantStarts = [...quantSource.matchAll(/\n  \{\n    id: "([^"]+)", rank: \d+/g)];
  if (quantStarts.length !== 6) throw new Error("Expected six quant extension lessons; found " + quantStarts.length);
  for (let i = 0; i < quantStarts.length; i++) {
    const end = i + 1 < quantStarts.length ? quantStarts[i + 1].index : quantSource.length;
    const block = quantSource.slice(quantStarts[i].index, end);
    const id = quantStarts[i][1];
    const bodyMatch = block.match(/body: \[([\s\S]*?)\n    \],\n    formulas/);
    const paragraphs = bodyMatch ? [...bodyMatch[1].matchAll(/^\s{6}"(.*)",?$/gm)] : [];
    if (paragraphs.length < 5 || paragraphs.some((paragraph) => paragraph[1].length < 300)) throw new Error(id + " needs five substantial teaching paragraphs.");
    const examples = [...block.matchAll(/\{\s*title:\s*"[^"]*",\s*problem:/g)].length;
    if (examples < 3) throw new Error(id + " needs at least three worked examples.");
    const questions = [...block.matchAll(/\{\s*question:\s*"[^"]*",\s*options:\s*\[((?:[^"\\\]]|"(?:\\.|[^"\\])*")*)\]\s*,\s*answer:\s*(\d+),\s*difficulty:\s*"(easy|medium|hard)",\s*explanation:/g)];
    if (questions.length !== 3) throw new Error(id + " needs three structured graded questions.");
    for (const level of ["easy", "medium", "hard"]) if (!questions.some((question) => question[3] === level)) throw new Error(id + " is missing a " + level + " question.");
    for (const question of questions) {
      const options = [...question[1].matchAll(/"(?:\\.|[^"\\])*"/g)];
      if (options.length < 2 || Number(question[2]) >= options.length) throw new Error(id + " has an invalid answer index.");
    }
    if (!routeIds.has(id)) throw new Error("Quant extension lesson " + id + " is not assigned to a pathway.");
  }
}
// Sequence 09 core-extension lessons must be fully taught, not title-and-formula stubs.
const rank09ExtraSource = read("app/content/rank09-extra.ts");
const rank09ExtraStarts = [...rank09ExtraSource.matchAll(/\n  \{\n    id: "([^"]+)", rank: 9/g)];
if (rank09ExtraStarts.length !== 9) {
  throw new Error("Expected nine Sequence 09 extension lessons; found " + rank09ExtraStarts.length);
}
for (let i = 0; i < rank09ExtraStarts.length; i++) {
  const start = rank09ExtraStarts[i].index;
  const end = i + 1 < rank09ExtraStarts.length ? rank09ExtraStarts[i + 1].index : rank09ExtraSource.lastIndexOf("\n];");
  const block = rank09ExtraSource.slice(start, end);
  const id = rank09ExtraStarts[i][1];
  const examples = [...block.matchAll(/\{\s*title:\s*"[^"]*",\s*problem:/g)].length;
  const questions = [...block.matchAll(/\{\s*question:\s*"[^"]*",\s*options:/g)];
  if (examples < 2) throw new Error("Sequence 09 lesson " + id + " needs at least two worked examples.");
  if (questions.length !== 3) throw new Error("Sequence 09 lesson " + id + " needs exactly three graded questions.");
  const difficulties = new Set([...block.matchAll(/difficulty:\s*"(easy|medium|hard)"/g)].map((m) => m[1]));
  for (const level of ["easy", "medium", "hard"]) {
    if (!difficulties.has(level)) throw new Error("Sequence 09 lesson " + id + " is missing its " + level + " question.");
  }
}
// Sequence 08 counting/occupancy/permutation lessons require worked application depth.
const sequence08Sources = [
  read("app/content/pathway-lessons.ts"),
  read("app/content/pathway-lessons-advanced.ts"),
];
const sequence08Lessons = [];
for (const source of sequence08Sources) {
  const starts = [...source.matchAll(/\n  \{\n    id: "([^"]+)", rank: 8/g)];
  const allStarts = [...source.matchAll(/\n  \{\n    id: "([^"]+)", rank: \d+/g)];
  for (const match of starts) {
    const next = allStarts.find((candidate) => candidate.index > match.index);
    const block = source.slice(match.index, next ? next.index : source.length);
    sequence08Lessons.push({ id: match[1], block });
  }
}
if (sequence08Lessons.length !== 3) {
  throw new Error("Expected three Sequence 08 lessons; found " + sequence08Lessons.length);
}
for (const { id, block } of sequence08Lessons) {
  const examples = [...block.matchAll(/\{\s*title:\s*"[^"]*",\s*problem:/g)].length;
  const questions = [...block.matchAll(/\{\s*question:\s*"[^"]*",\s*options:/g)];
  if (examples < 3) throw new Error("Sequence 08 lesson " + id + " needs at least three worked examples.");
  if (questions.length !== 3) throw new Error("Sequence 08 lesson " + id + " needs exactly three graded questions.");
}
// Sequence 07 and 06 retain their legacy IDs while requiring complete teaching material.
const legacyBayesSource = read("app/content/legacy.ts");
for (const id of ["conditional", "bayes", "random-variables", "distributions", "limit-theorems", "markov"]) {
  const lessonStart = legacyBayesSource.indexOf('id: "' + id + '"');
  const nextCommaEnd = legacyBayesSource.indexOf("\n  },", lessonStart);
  const finalObjectEnd = legacyBayesSource.indexOf("\n  }\n];", lessonStart);
  const lessonEnd = nextCommaEnd >= 0 ? nextCommaEnd : finalObjectEnd;
  const block = legacyBayesSource.slice(lessonStart, lessonEnd);
  if (lessonStart < 0 || lessonEnd < 0 ||
      [...block.matchAll(/\{\s*title:\s*"[^"]*",\s*problem:/g)].length < 2 ||
      [...block.matchAll(/\{\s*question:\s*"[^"]*",\s*options:/g)].length !== 2) {
    throw new Error("Legacy lesson " + id + " must retain its ID and contain two examples plus two additional graded questions.");
  }
}
const sequence07Source = read("app/content/pathway-lessons.ts");
const sequence07Starts = [...sequence07Source.matchAll(/\n  \{\n    id: "(conditional-independence|total-probability)", rank: 7/g)];
const sequence07AllStarts = [...sequence07Source.matchAll(/\n  \{\n    id: "[^"]+", rank: \d+/g)];
if (sequence07Starts.length !== 2) throw new Error("Expected two expanded Sequence 07 lessons.");
for (const match of sequence07Starts) {
  const next = sequence07AllStarts.find((candidate) => candidate.index > match.index);
  const block = sequence07Source.slice(match.index, next ? next.index : sequence07Source.length);
  const id = match[1];
  const examples = [...block.matchAll(/\{\s*title:\s*"[^"]*",\s*problem:/g)].length;
  const questions = [...block.matchAll(/\{\s*question:\s*"[^"]*",\s*options:/g)];
  if (examples < 3 || questions.length !== 3) {
    throw new Error("Sequence 07 lesson " + id + " needs three worked examples and three graded questions.");
  }
}
const bayesianInferenceSource = read("app/content/pathway-lessons-advanced.ts");
const bayesianInferenceStart = bayesianInferenceSource.indexOf('id: "bayesian-inference"');
const bayesianInferenceEnd = bayesianInferenceSource.indexOf("\n  },", bayesianInferenceStart);
const bayesianInferenceBlock = bayesianInferenceSource.slice(bayesianInferenceStart, bayesianInferenceEnd);
if (bayesianInferenceStart < 0 || bayesianInferenceEnd < 0 ||
    [...bayesianInferenceBlock.matchAll(/\{\s*title:\s*"[^"]*",\s*problem:/g)].length < 3 ||
    [...bayesianInferenceBlock.matchAll(/\{\s*question:\s*"[^"]*",\s*options:/g)].length !== 3) {
  throw new Error("Sequence 06 Bayesian inference lesson needs three worked examples and three graded questions.");
}
// Sequence 05 covers discrete random variables and distribution families in depth.
const sequence05Legacy = read("app/content/legacy.ts");
for (const id of ["random-variables", "distributions"]) {
  const lessonStart = sequence05Legacy.indexOf('id: "' + id + '"');
  const lessonEnd = sequence05Legacy.indexOf("\n  },", lessonStart);
  const block = sequence05Legacy.slice(lessonStart, lessonEnd);
  if (lessonStart < 0 || lessonEnd < 0 ||
      [...block.matchAll(/\{\s*title:\s*"[^"]*",\s*problem:/g)].length < 2 ||
      [...block.matchAll(/\{\s*question:\s*"[^"]*",\s*options:/g)].length !== 2) {
    throw new Error("Legacy Sequence 05 lesson " + id + " needs two worked examples and two additional questions.");
  }
}
const sequence05Files = [
  read("app/content/pathway-lessons.ts"),
  read("app/content/pathway-lessons-advanced.ts"),
];
const sequence05Ids = new Set(["discrete-distributions", "negative-binomial"]);
let sequence05Count = 0;
for (const source of sequence05Files) {
  const starts = [...source.matchAll(/\n  \{\n    id: "([^"]+)", rank: \d+/g)];
  for (let i = 0; i < starts.length; i++) {
    const id = starts[i][1];
    if (!sequence05Ids.has(id)) continue;
    sequence05Count++;
    const block = source.slice(starts[i].index, i + 1 < starts.length ? starts[i + 1].index : source.length);
    const examples = [...block.matchAll(/\{\s*title:\s*"[^"]*",\s*problem:/g)].length;
    const questions = [...block.matchAll(/\{\s*question:\s*"[^"]*",\s*options:/g)];
    if (examples < 3 || questions.length !== 3) {
      throw new Error("Sequence 05 lesson " + id + " needs three worked examples and three graded questions.");
    }
  }
}
if (sequence05Count !== 2) throw new Error("Expected both expanded Sequence 05 distribution lessons.");
// Sequence 04's expectation, continuous, normal and gamma/beta lessons need worked applications.
const sequence04Files = [
  read("app/content/pathway-lessons.ts"),
  read("app/content/pathway-lessons-advanced.ts"),
];
const sequence04Ids = new Set(["expectation-variance", "continuous-rv", "normal-distribution", "gamma-beta-distributions"]);
let sequence04Count = 0;
for (const source of sequence04Files) {
  const starts = [...source.matchAll(/\n  \{\n    id: "([^"]+)", rank: \d+/g)];
  for (let i = 0; i < starts.length; i++) {
    const id = starts[i][1];
    if (!sequence04Ids.has(id)) continue;
    sequence04Count++;
    const block = source.slice(starts[i].index, i + 1 < starts.length ? starts[i + 1].index : source.length);
    const examples = [...block.matchAll(/\{\s*title:\s*"[^"]*",\s*problem:/g)].length;
    const questions = [...block.matchAll(/\{\s*question:\s*"[^"]*",\s*options:/g)];
    if (examples < 3 || questions.length !== 3) {
      throw new Error("Sequence 04 lesson " + id + " needs three worked examples and three graded questions.");
    }
  }
}
if (sequence04Count !== 4) throw new Error("Expected all four expanded Sequence 04 lessons.");
// Sequence 03 requires joint-law, conditional-expectation and transformation applications.
const sequence03Files = [
  read("app/content/pathway-lessons.ts"),
  read("app/content/pathway-lessons-advanced.ts"),
];
const sequence03Ids = new Set([
  "joint-distributions", "conditional-expectation", "generating-functions",
  "joint-transformations", "sums-convolution", "order-statistics",
]);
let sequence03Count = 0;
for (const source of sequence03Files) {
  const starts = [...source.matchAll(/\n  \{\n    id: "([^"]+)", rank: \d+/g)];
  for (let i = 0; i < starts.length; i++) {
    const id = starts[i][1];
    if (!sequence03Ids.has(id)) continue;
    sequence03Count++;
    const block = source.slice(starts[i].index, i + 1 < starts.length ? starts[i + 1].index : source.length);
    const examples = [...block.matchAll(/\{\s*title:\s*"[^"]*",\s*problem:/g)].length;
    const questions = [...block.matchAll(/\{\s*question:\s*"[^"]*",\s*options:/g)];
    if (examples < 3 || questions.length !== 3) {
      throw new Error("Sequence 03 lesson " + id + " needs three worked examples and three graded questions.");
    }
  }
}
if (sequence03Count !== 6) throw new Error("Expected all six expanded Sequence 03 lessons.");
// Sequence 02 checks limit laws, concentration, Borel–Cantelli and inference foundations.
const sequence02Files = [
  read("app/content/pathway-lessons.ts"),
  read("app/content/pathway-lessons-advanced.ts"),
];
const sequence02Ids = new Set([
  "limit-theorems-deep", "concentration-inequalities", "chernoff-hoeffding",
  "likelihood-estimation", "confidence-hypothesis-tests",
]);
let sequence02Count = 0;
for (const source of sequence02Files) {
  const starts = [...source.matchAll(/\n  \{\n    id: "([^"]+)", rank: \d+/g)];
  for (let i = 0; i < starts.length; i++) {
    const id = starts[i][1];
    if (!sequence02Ids.has(id)) continue;
    sequence02Count++;
    const block = source.slice(starts[i].index, i + 1 < starts.length ? starts[i + 1].index : source.length);
    const examples = [...block.matchAll(/\{\s*title:\s*"[^"]*",\s*problem:/g)].length;
    const questions = [...block.matchAll(/\{\s*question:\s*"[^"]*",\s*options:/g)];
    if (examples < 3 || questions.length !== 3) {
      throw new Error("Sequence 02 lesson " + id + " needs three worked examples and three graded questions.");
    }
  }
}
if (sequence02Count !== 5) throw new Error("Expected all five expanded Sequence 02 lessons.");
// Sequence 01's Markov, walk, branching, Poisson and reliability lessons need worked applications.
const sequence01Legacy = read("app/content/legacy.ts");
const markovStart = sequence01Legacy.indexOf('id: "markov"');
const markovEnd = sequence01Legacy.indexOf("\n  }", markovStart);
const markovBlock = sequence01Legacy.slice(markovStart, markovEnd);
if (markovStart < 0 || markovEnd < 0 ||
    [...markovBlock.matchAll(/\{\s*title:\s*"[^"]*",\s*problem:/g)].length < 2 ||
    [...markovBlock.matchAll(/\{\s*question:\s*"[^"]*",\s*options:/g)].length !== 2) {
  throw new Error("Legacy Markov lesson needs two worked examples and two additional questions.");
}
const sequence01Files = [
  read("app/content/pathway-lessons.ts"),
  read("app/content/pathway-lessons-advanced.ts"),
];
const sequence01Ids = new Set([
  "markov-chain-analysis", "random-walks", "branching-processes",
  "poisson-processes", "reliability-hazards",
]);
let sequence01Count = 0;
for (const source of sequence01Files) {
  const starts = [...source.matchAll(/\n  \{\n    id: "([^"]+)", rank: \d+/g)];
  for (let i = 0; i < starts.length; i++) {
    const id = starts[i][1];
    if (!sequence01Ids.has(id)) continue;
    sequence01Count++;
    const block = source.slice(starts[i].index, i + 1 < starts.length ? starts[i + 1].index : source.length);
    const examples = [...block.matchAll(/\{\s*title:\s*"[^"]*",\s*problem:/g)].length;
    const questions = [...block.matchAll(/\{\s*question:\s*"[^"]*",\s*options:/g)];
    if (examples < 3 || questions.length !== 3) {
      throw new Error("Sequence 01 lesson " + id + " needs three worked examples and three graded questions.");
    }
  }
}
if (sequence01Count !== 5) throw new Error("Expected all five expanded Sequence 01 lessons.");
const geometricSource = read("app/content/chapter1-theory.ts");
const geometricStart = geometricSource.indexOf("export const geometricProbability");
const geometricEnd = geometricSource.indexOf("export const borelCantelli", geometricStart);
const geometricBlock = geometricSource.slice(geometricStart, geometricEnd);
if (geometricStart < 0 || geometricEnd < 0) throw new Error("Geometric probability lesson is missing.");
for (const required of ["Buffon’s needle", "Bertrand’s paradox", "P({x}) = 0"]) {
  if (!geometricBlock.includes(required)) throw new Error("Geometric probability lesson is missing: " + required);
}
const geometricExamples = [...geometricBlock.matchAll(/title:\s*"/g)].length;
const geometricQuestions = [...geometricBlock.matchAll(/question:\s*"/g)].length;
if (geometricExamples < 3 || geometricQuestions < 3) {
  throw new Error("Geometric probability needs at least three worked examples and three graded questions.");
}

const coverage = read("app/content/coverage.ts");
const coverageAreas = [...coverage.matchAll(/\{\s*(?:id:\s*"[^"]+",\s*)?area:\s*"([^"]+)"/g)].map((match) => match[1]);
if (new Set(coverageAreas).size !== coverageAreas.length) {
  throw new Error("Coverage ledger contains duplicate topic areas.");
}
if (!coverage.includes('status: "planned"') || !coverage.includes('status: "expanded"')) {
  throw new Error("Coverage ledger must distinguish current expansion from remaining work.");
}
const bankFiles = [
  "app/content/probability-pack-bank-seq08-a.ts",
  "app/content/probability-pack-bank-seq08-b.ts",
  "app/content/probability-pack-bank-seq07-a.ts",
  "app/content/probability-pack-bank-seq07-b.ts",
  "app/content/probability-pack-bank-seq07-c.ts",
];
const bankSource = bankFiles.map(read).join("\n");
const bankIds = [...bankSource.matchAll(/"source":"([^"]+)"/g)].map((match) => match[1]);
if (bankIds.length !== 99 || new Set(bankIds).size !== 99) {
  throw new Error("The Sequence 08/07 supplemental bank must contain 99 unique questions.");
}
const bankNumericCount = bankSource.split('"numericAnswer":{').length - 1;
if (bankNumericCount !== 53) throw new Error("Expected 53 numeric-response bank questions; found " + bankNumericCount + ".");

// Four-decimal numeric prompts must accept normal rounding without a ten-times
// wider tolerance. The raw target is retained at higher precision; half a unit
// in the fourth decimal place is the maximum rounding error.
const fourDecimalItems = [...bankSource.matchAll(/"question":\s*"([^"\n]*Give your answer to 4 decimal places\.[^"]*)"(?:(?!\n\s*"question":)[\s\S])*?"numericAnswer":\s*\{\s*"value":\s*[-\d.]+,\s*"tolerance":\s*([0-9.]+)/g)];
if (fourDecimalItems.length < 30) throw new Error("Expected at least 30 four-decimal numeric questions; found " + fourDecimalItems.length + ".");
for (const [, question, tolerance] of fourDecimalItems) {
  if (Number(tolerance) > 0.00005) throw new Error("Four-decimal question has an overly broad tolerance (" + tolerance + "): " + question);
}
const finalBankSource = read("app/content/probability-final-bank.ts");
const finalFourDecimalItems = [...finalBankSource.matchAll(/"question":\s*"([^"\n]*Give your answer to 4 decimal places\.[^"]*)"(?:(?!\n\s*"question":)[\s\S])*?"numericAnswer":\s*\{\s*"value":\s*[-\d.]+,\s*"tolerance":\s*([0-9.]+)/g)];
if (finalFourDecimalItems.length < 30) throw new Error("Expected at least 30 four-decimal questions in the final bank; found " + finalFourDecimalItems.length + ".");
for (const [, question, tolerance] of finalFourDecimalItems) {
  if (Number(tolerance) > 0.00005) throw new Error("Final-bank four-decimal question has an overly broad tolerance (" + tolerance + "): " + question);
}
const conditionalChildren = fourDecimalItems.find(([match, question]) => question.includes("A family has 3 children"));
if (!conditionalChildren) throw new Error("The three-child conditional-probability numeric question must remain in the audited four-decimal set.");

const bankMultiCount = bankSource.split('"answers":[').length - 1;
if (bankMultiCount !== 11) throw new Error("Expected 11 multi-select bank questions; found " + bankMultiCount + ".");
const bankTopics = new Map();
for (const id of bankIds) {
  const match = id.match(/^(.*)-b[0-9]{2}$/);
  if (!match) throw new Error("Malformed supplemental bank question ID: " + id);
  bankTopics.set(match[1], (bankTopics.get(match[1]) ?? 0) + 1);
}
if (bankTopics.size !== 11 || [...bankTopics.values()].some((count) => count !== 9)) {
  throw new Error("Each of the 11 supplemental topics must contain exactly nine bank questions.");
}
const chapterPackSource = read("app/content/probability-chapters-01-05-additions.ts");
const chapterPackQuestionIds = [...chapterPackSource.matchAll(/source:\s*"([^"]+)"/g)].map((match) => match[1]);
if (chapterPackQuestionIds.length !== 40 || new Set(chapterPackQuestionIds).size !== 40) {
  throw new Error("Expected 40 unique, non-duplicated chapter-pack question IDs; found " + chapterPackQuestionIds.length + ".");
}
console.log("Curriculum validation passed.");
console.log("- Unique lesson IDs: " + lessonIds.size);
console.log("- Overlapping pathways: " + routeBlocks.length);
console.log("- New lessons: " + starts.length);
console.log("- New graded questions: " + questionTotal);
console.log("- Every new lesson has two worked examples and easy/medium/hard questions with valid answer indexes.");

const coverageEvidence = parseCoverageLedger(coverage);
const evidenceResult = validateCoverageLedger(coverageEvidence, lessonIds, lessonSources);
if (!evidenceResult.valid) {
  const details = evidenceResult.errors.map((item) =>
    [item.code, item.area ?? "ledger", item.detail].join(" — "),
  );
  throw new Error("Curriculum evidence gate failed:\n" + details.join("\n"));
}
console.log("- Coverage evidence: " + evidenceResult.coverageAreaCount + " areas; " + evidenceResult.mappedLessonCount + " lessons mapped to teaching and assessment.");
console.log("- Reference editions, scope classifications, prerequisite links and prerequisite acyclicity validated.");