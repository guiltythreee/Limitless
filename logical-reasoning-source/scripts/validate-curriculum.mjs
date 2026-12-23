import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import os from "node:os";

const root = process.cwd();
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");
const fail = (message) => { throw new Error(message); };

// Evaluate a content module that only has type-only imports and plain exports.
// TypeScript 7 exposes its compiler through the CLI, so emit one file into a
// temporary directory instead of depending on the removed programmatic API.
function load(relative) {
  const sourcePath = path.join(root, relative);
  const outputDir = fs.mkdtempSync(path.join(os.tmpdir(), "curriculum-validate-"));
  try {
    const compilerPath = path.join(root, "node_modules/typescript/bin/tsc");
    const result = spawnSync(process.execPath, [
      compilerPath, sourcePath,
      "--ignoreConfig",
      "--module", "commonjs",
      "--target", "ES2022",
      "--noCheck",
      "--noResolve",
      "--rootDir", path.dirname(sourcePath),
      "--outDir", outputDir,
      "--pretty", "false",
    ], { encoding: "utf8" });
    if (result.error || result.status !== 0) {
      fail("TypeScript CLI failed to emit " + relative + ": " + (result.error?.message || result.stdout + result.stderr));
    }
    const outputPath = path.join(outputDir, path.basename(sourcePath).replace(/\.ts$/, ".js"));
    const output = fs.readFileSync(outputPath, "utf8");
    const module = { exports: {} };
    vm.runInNewContext(output, { module, exports: module.exports });
    return module.exports;
  } finally {
    fs.rmSync(outputDir, { recursive: true, force: true });
  }
}

const lessonFiles = [
  ["app/content/rank09.ts", "rank09", 9],
  ["app/content/rank08.ts", "rank08", 8],
  ["app/content/rank07.ts", "rank07", 7],
  ["app/content/rank06.ts", "rank06", 6],
  ["app/content/rank05.ts", "rank05", 5],
  ["app/content/rank04.ts", "rank04", 4],
  ["app/content/rank03.ts", "rank03", 3],
  ["app/content/rank02.ts", "rank02", 2],
  ["app/content/rank01.ts", "rank01", 1],
  ["app/content/rank00.ts", "rank00", 0],
];
const requiredFiles = [
  ...lessonFiles.map(([file]) => file),
  "app/content/types.ts", "app/content/pathways.ts", "app/content/coverage.ts", "app/content/index.ts",
];
for (const file of requiredFiles) {
  if (!fs.existsSync(path.join(root, file))) fail("Required curriculum file missing: " + file);
}

const lessons = [];
const seenIds = new Map();
for (const [file, exportName, expectedRank] of lessonFiles) {
  const list = load(file)[exportName];
  if (!Array.isArray(list) || list.length === 0) fail(file + " must export a non-empty " + exportName + " array.");
  for (const lesson of list) {
    if (seenIds.has(lesson.id)) fail("Duplicate lesson ID " + lesson.id + " in " + file + " and " + seenIds.get(lesson.id));
    seenIds.set(lesson.id, file);
    if (lesson.rank !== expectedRank) fail("Lesson " + lesson.id + " has rank " + lesson.rank + " but lives in the sequence " + expectedRank + " file.");
    lessons.push(lesson);
  }
}

// The explicit teaching order in content/index.ts must list exactly the lessons of each sequence.
const indexSource = read("app/content/index.ts");
for (const [, , rank] of lessonFiles) {
  const name = "rank" + String(rank).padStart(2, "0") + "Order";
  const match = indexSource.match(new RegExp("const " + name + " = \\[([\\s\\S]*?)\\]"));
  const actual = match ? [...match[1].matchAll(/"([^"]+)"/g)].map((item) => item[1]) : [];
  const expected = lessons.filter((lesson) => lesson.rank === rank).map((lesson) => lesson.id);
  if (JSON.stringify([...actual].sort()) !== JSON.stringify([...expected].sort())) {
    fail(name + " in content/index.ts must list exactly the lessons of Sequence " + String(rank).padStart(2, "0") + ".");
  }
}

// Pathways: unique IDs, known lessons, no duplicates, every lesson reachable.
const { pathways } = load("app/content/pathways.ts");
const pathwayIds = pathways.map((pathway) => pathway.id);
if (new Set(pathwayIds).size !== pathwayIds.length) fail("Duplicate pathway IDs.");
const routed = new Set();
for (const pathway of pathways) {
  if (pathway.lessonIds.length < 5) fail("Pathway " + pathway.id + " is too short to be meaningful.");
  if (new Set(pathway.lessonIds).size !== pathway.lessonIds.length) fail("Pathway " + pathway.id + " contains duplicate lesson IDs.");
  for (const id of pathway.lessonIds) {
    if (!seenIds.has(id)) fail("Pathway " + pathway.id + " references unknown lesson " + id);
    routed.add(id);
  }
}
for (const id of seenIds.keys()) if (!routed.has(id)) fail("Lesson " + id + " is not included in any learning pathway.");
const types = read("app/content/pathways.ts").match(/export type PathwayId = ([^;]+);/);
const declared = types ? [...types[1].matchAll(/"([^"]+)"/g)].map((item) => item[1]) : [];
if (JSON.stringify([...declared].sort()) !== JSON.stringify([...pathwayIds].sort())) fail("PathwayId type must list exactly the pathway IDs.");

// Lesson quality: worked examples, graded questions at every difficulty, valid answer indexes.
let questionTotal = 0;
for (const lesson of lessons) {
  if (!lesson.title || !lesson.description || !lesson.objective) fail(lesson.id + " needs a title, description and objective.");
  if (lesson.body.length < 4) fail(lesson.id + " needs at least four theory paragraphs.");
  if (lesson.formulas.length < 3) fail(lesson.id + " needs at least three formulas or rules.");
  if (lesson.examples.length < 3) fail(lesson.id + " needs at least three worked examples.");
  for (const example of lesson.examples) {
    if (!example.problem || example.steps.length < 2) fail(lesson.id + " has a worked example without a problem and at least two steps.");
  }
  if (lesson.quiz.length < 6) fail(lesson.id + " needs at least six graded questions.");
  const counts = { easy: 0, medium: 0, hard: 0 };
  for (const [index, q] of lesson.quiz.entries()) {
    const label = lesson.id + " question " + (index + 1);
    if (!["easy", "medium", "hard"].includes(q.difficulty)) fail(label + " needs an explicit difficulty.");
    counts[q.difficulty]++;
    if (!Array.isArray(q.options) || q.options.length !== 4) fail(label + " must have exactly four options.");
    if (new Set(q.options).size !== q.options.length) fail(label + " has duplicate options.");
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) fail(label + " has an answer index outside its options.");
    if (!q.explanation || q.explanation.length < 25) fail(label + " needs a real explanation.");
    if (/(?:option|answer)\\s+[ABCD]\\b/i.test(q.explanation)) {
      fail(label + " explanation refers to an option letter; explanations must remain valid after display-order balancing.");
    }
    questionTotal++;
  }
  for (const level of ["easy", "medium", "hard"]) if (counts[level] < 2) fail(lesson.id + " needs at least two " + level + " questions.");
}

const practiceSource = read("app/components/Practice.tsx");
const testSource = read("app/components/Test.tsx");
const storeSource = read("app/lib/store.ts");
if (!practiceSource.includes("displayQuestionByKey[key]") ||
    !practiceSource.includes("displayQuestionByKey[q.key]") ||
    !practiceSource.includes("toDisplayOptionIndices(q, draft?.picked ?? [])") ||
    !practiceSource.includes("toDisplayOptionIndices(q, last?.picked ?? [])")) {
  fail("Practice must use the balanced display bank and map saved source-order picks back for rendering.");
}
if (!testSource.includes("displayQuestionByKey[question.key]")) {
  fail("Test sessions must use the balanced display bank.");
}
if (!storeSource.includes("toSourceOptionIndices")) {
  fail("Saved attempts and drafts must be converted back to canonical source-order indexes.");
}

// Coverage ledger: valid status and pathway tags.
const { coverageAreas } = load("app/content/coverage.ts");
const tags = new Set(pathways.map((pathway) => pathway.shortLabel));
for (const area of coverageAreas) {
  if (!["expanded", "starter", "planned"].includes(area.status)) fail("Coverage area " + area.area + " has an invalid status.");
  for (const tag of area.pathways) if (!tags.has(tag)) fail("Coverage area " + area.area + " uses unknown pathway tag " + tag);
}

const topicIds = new Set();
const mappedLessonIds = new Set();
for (const area of coverageAreas) {
  if (typeof area.id !== "string" || !area.id.trim()) fail("Coverage area " + area.area + " needs a stable topic ID.");
  if (topicIds.has(area.id)) fail("Duplicate coverage topic ID " + area.id + ".");
  topicIds.add(area.id);
  if (!Array.isArray(area.lessonIds)) {
    fail("Coverage area " + area.area + " needs an explicit lessonIds array.");
    continue;
  }
  for (const lessonId of area.lessonIds) {
    if (!seenIds.has(lessonId)) fail("Coverage area " + area.area + " references unknown lesson " + lessonId + ".");
    if (mappedLessonIds.has(lessonId)) fail("Lesson " + lessonId + " is assigned to multiple coverage topics.");
    mappedLessonIds.add(lessonId);
  }
}
for (const lessonId of seenIds.keys()) {
  if (!mappedLessonIds.has(lessonId)) fail("Lesson " + lessonId + " is missing a coverage topic.");
}


// Sequences with lessons must be continuous from 09 downward so no sealed gap opens in the middle.
const populated = [...new Set(lessons.map((lesson) => lesson.rank))].sort((a, b) => b - a);
populated.forEach((rank, i) => { if (rank !== 9 - i) fail("Sequences with lessons must run continuously from 09; found a gap before " + rank + "."); });

console.log("Logical Reasoning curriculum valid: " + lessons.length + " lessons, " + questionTotal + " graded questions, " + pathways.length + " pathways, " + coverageAreas.length + " coverage areas.");
