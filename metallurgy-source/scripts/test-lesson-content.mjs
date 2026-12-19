#!/usr/bin/env node
// Lesson / example files: validation, merging, loading, and the sync script's behaviour.
// Run: node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --import ./scripts/ts-resolve-hook.mjs scripts/test-lesson-content.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const { parseLessonFile, parseExamplesFile, combineLesson, summariseLessons } = await import("../app/platform/lesson-content.ts");
const { mdToHtml } = await import("../app/lib/md.ts");
const { loadCourseLessons, CourseLessonsLoadError } = await import("../app/platform/course-lessons.ts");

// ---- 0. shared Markdown document renderer: typography, maths, paper lists and local figures
const previousBasePath = process.env.NEXT_PUBLIC_BASE_PATH;
process.env.NEXT_PUBLIC_BASE_PATH = "/metallurgy";
const renderedDocument = mdToHtml([
  "A1. Derive the relation $\\sigma = E\\varepsilon$.",
  "",
  "(A) Young's modulus is structure-insensitive.",
  "(B) Yield strength is structure-sensitive.",
  "",
  "(1) First option.",
  "(2) Second option.",
  "",
  "![Stress–strain plot](/data/mt200/figures/d1-ring-shaft.svg)",
  "",
  "## Section heading",
  "",
  "**Bold text** and *italic text*."
].join("\n"));
assert.match(renderedDocument, /<h4 class="md-question-heading"><span>A1<\/span>/);
assert.match(renderedDocument, /<ol class="md-list md-list-upper-alpha">/);
assert.match(renderedDocument, /<ol class="md-list md-list-decimal">/);
assert.match(renderedDocument, /src="\/metallurgy\/data\/mt200\/figures\/d1-ring-shaft\.svg"/);
assert.match(renderedDocument, /<h3>Section heading<\/h3>/);
assert.match(renderedDocument, /<strong>Bold text<\/strong>/);
assert.match(renderedDocument, /<em>italic text<\/em>/);
assert.doesNotMatch(mdToHtml("![remote](https://example.com/plot.svg)"), /<img\b/, "remote Markdown images are not emitted");
if (previousBasePath === undefined) delete process.env.NEXT_PUBLIC_BASE_PATH;
else process.env.NEXT_PUBLIC_BASE_PATH = previousBasePath;

// ---- 1. lesson files: valid shapes are accepted, both section styles work
const good = parseLessonFile({
  title: "Stress and strain", aim: "Learn it",
  sections: [{ heading: "A", body: "text" }, { h: "B", p: "older shape" }],
  formulas: [{ name: "Hooke", expr: "\\sigma = E\\varepsilon", note: "elastic", vars: ["σ — stress"] }],
  memorise: ["E is stiffness"],
  examples: [{ title: "Bar", problem: "A bar...", steps: ["Find area", "Divide"] }],
}, "m1");
assert.equal(good.problems.length, 0, good.problems.join("; "));
assert.equal(good.value.topicId, "m1");
assert.deepEqual(good.value.sections.map((s) => s.heading), ["A", "B"]);
assert.equal(good.value.examples[0].steps.length, 2);

// a lesson may carry just one kind of content
for (const partial of [{ title: "T", formulas: [{ name: "n", expr: "x" }] }, { title: "T", examples: [{ title: "e", problem: "p", steps: ["s"] }] }, { title: "T", memorise: ["m"] }]) {
  assert.ok(parseLessonFile(partial, "t").value, JSON.stringify(partial));
}

// ---- 2. invalid files are rejected with clear, located messages
const bad = (raw) => parseLessonFile(raw, "t").problems.join(" | ");
assert.match(bad(null), /one JSON object/);
assert.match(bad([]), /one JSON object/);
assert.match(bad({ sections: [] }), /missing "title"/);
assert.match(bad({ title: "T" }), /no content/);
assert.match(bad({ title: "T", sections: [{ heading: "A" }] }), /sections\[0\]: missing "body"/);
assert.match(bad({ title: "T", formulas: [{ name: "n" }] }), /formulas\[0\]: missing "expr"/);
assert.match(bad({ title: "T", formulas: [{ name: "n", expr: "x", vars: [1] }] }), /"vars" must be a list of text/);
assert.match(bad({ title: "T", examples: [{ title: "e", problem: "p", steps: [] }] }), /examples\[0\].*steps/);
assert.match(bad({ title: "T", memorise: ["ok", ""] }), /"memorise"/);
assert.match(bad({ title: "T", sections: "nope" }), /"sections" must be a list/);
assert.equal(parseLessonFile({ title: "T", sections: [{ heading: "A" }] }, "t").value, null, "one bad part makes the lesson unusable (no half-loaded content)");

// ---- 3. examples files
assert.equal(parseExamplesFile([{ title: "e", problem: "p", steps: ["s"] }]).value.length, 1);
assert.match(parseExamplesFile({}).problems[0], /JSON list/);
assert.match(parseExamplesFile([]).problems.join(), /empty/);
assert.match(parseExamplesFile([{ title: "e" }]).problems.join(), /problem/);

// ---- 4. combining: a file wins over a built-in; extra examples are always added; nothing -> null
const built = { topicId: "t", title: "Built-in", sections: [{ heading: "B", body: "b" }], formulas: [], memorise: [], examples: [{ title: "own", problem: "p", steps: ["s"] }] };
const fileLesson = { ...built, title: "From file", examples: [] };
const extra = [{ title: "extra", problem: "p", steps: ["s"] }];
assert.equal(combineLesson({ topicId: "t", topicTitle: "T", fromFile: fileLesson, builtIn: built, extraExamples: [] }).title, "From file");
const merged = combineLesson({ topicId: "t", topicTitle: "T", fromFile: null, builtIn: built, extraExamples: extra });
assert.deepEqual(merged.examples.map((e) => e.title), ["own", "extra"], "extra examples are added to a built-in lesson");
assert.equal(built.examples.length, 1, "the built-in lesson is never mutated");
const stub = combineLesson({ topicId: "m2", topicTitle: "Topic two", fromFile: null, builtIn: null, extraExamples: extra });
assert.equal(stub.title, "Topic two");
assert.equal(stub.sections.length, 0);
assert.equal(combineLesson({ topicId: "t", topicTitle: "T", fromFile: null, builtIn: null, extraExamples: [] }), null);

// ---- 5. what a set of lessons offers drives the capability flags
assert.deepEqual(summariseLessons([null, built]), { theory: true, formulas: false, examples: true });
assert.deepEqual(summariseLessons([]), { theory: false, formulas: false, examples: false });

// ---- 6. loader: fetches ONLY indexed files, merges built-in + file + extra, survives bad files
const calls = [];
const files = {
  "/data/c/lessons/m1.json": { title: "File lesson", sections: [{ heading: "S", body: "b" }] },
  "/data/c/examples/m2.json": extra,
  "/data/c/lessons/m3.json": { title: "Broken" }, // invalid: no content
};
const fetchJson = async (url) => { calls.push(url); if (!(url in files)) throw new Error("404"); return files[url]; };
const index = { lessons: { m1: { sections: 1, formulas: 0, examples: 0, memorise: 0 } }, examples: { m2: 1 } };
const out = await loadCourseLessons({
  course: "c", basePath: "", index, fetchJson,
  topics: [{ id: "m1", title: "One" }, { id: "m2", title: "Two" }, { id: "m3", title: "Three" }, { id: "m4", title: "Four" }],
  builtIn: (id) => (id === "m4" ? { ...built, topicId: "m4", title: "Built m4" } : null),
});
assert.deepEqual(out.map((x) => x.topicId), ["m1", "m2", "m4"], "m3 is invalid and m4 has only a built-in lesson");
assert.equal(out[0].lesson.title, "File lesson");
assert.equal(out[1].lesson.title, "Two", "examples-only topic gets a stub lesson titled after the topic");
assert.equal(out[1].lesson.examples.length, 1);
assert.equal(out[2].lesson.title, "Built m4");
assert.ok(!calls.some((u) => u.includes("m4")), "topics without indexed files are never fetched");

// An indexed file with invalid content is a visible failure, not a missing lesson.
await assert.rejects(
  loadCourseLessons({
    course: "c", basePath: "", index: { lessons: { m3: 1 }, examples: {} },
    topics: [{ id: "m3", title: "Three" }],
    fetchJson: async () => ({ title: "Broken" }),
  }),
  (error) => error instanceof CourseLessonsLoadError && /no content/i.test(error.message),
);

// ---- 7. sync script, run in a throwaway project so the real data is never touched
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "content-sync-"));
try {
  fs.mkdirSync(path.join(tmp, "scripts"), { recursive: true });
  fs.mkdirSync(path.join(tmp, "app/platform"), { recursive: true });
  fs.mkdirSync(path.join(tmp, "app/courses"), { recursive: true });
  fs.copyFileSync(path.join(here, "sync-course-content.mjs"), path.join(tmp, "scripts/sync-course-content.mjs"));
  fs.copyFileSync(path.join(root, "app/platform/lesson-content.ts"), path.join(tmp, "app/platform/lesson-content.ts"));
  fs.writeFileSync(path.join(tmp, "app/courses/content-index.ts"), "");
  const put = (rel, data) => { const p = path.join(tmp, "public/data", rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, typeof data === "string" ? data : JSON.stringify(data)); };
  const run = (...args) => spawnSync(process.execPath, ["--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "--import", path.join(here, "ts-resolve-hook.mjs"), path.join(tmp, "scripts/sync-course-content.mjs"), ...args], { encoding: "utf8" });
  const idxText = () => fs.readFileSync(path.join(tmp, "app/courses/content-index.ts"), "utf8");

  put("zz/lessons/m1.json", { title: "L", sections: [{ heading: "A", body: "b" }], formulas: [{ name: "n", expr: "x" }] });
  put("zz/examples/m1.json", [{ title: "e", problem: "p", steps: ["s"] }]);
  assert.equal(run("--check").status, 1, "a missing index is reported as stale");
  const wrote = run();
  assert.equal(wrote.status, 0, wrote.stderr);
  assert.match(idxText(), /"zz"/);
  assert.match(idxText(), /"sections": 1/);
  assert.equal(run("--check").status, 0, "up to date after writing");

  // a new file makes the index stale until the script runs again
  put("zz/lessons/m2.json", { title: "L2", memorise: ["x"] });
  assert.equal(run("--check").status, 1);
  assert.equal(run().status, 0);
  assert.match(idxText(), /"m2"/);

  // an invalid file fails loudly, names the file and the problem, and writes nothing
  const before = idxText();
  put("zz/lessons/m3.json", { title: "Bad", sections: [{ heading: "no body" }] });
  const failed = run();
  assert.equal(failed.status, 1);
  assert.match(failed.stderr, /zz\/lessons\/m3\.json.*missing "body"/);
  assert.equal(idxText(), before, "an invalid file never changes the index");
  put("zz/lessons/m3.json", "{ not json");
  assert.match(run().stderr, /not valid JSON/);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}

console.log("lesson content: all checks passed");
