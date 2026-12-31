#!/usr/bin/env node
// Builds the Pagefind search index into out/pagefind from the same lesson files the pages load,
// because those lessons are fetched after the page opens and a crawl of the HTML would miss them.
// Solutions, worked steps and test answers are left out on purpose, so search cannot spoil them.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as pagefind from "pagefind";

const app = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const COURSES = ["mt252"]; // add a course here once its maths is written in LaTeX

const SYMBOLS = { alpha: "α", beta: "β", gamma: "γ", delta: "δ", mu: "μ", sum: "Σ", partial: "∂", to: "→", times: "×", approx: "≈", le: "≤", ge: "≥", circ: "°" };
export function plain(text) {
  return String(text)
    .replace(/\$([^$]*)\$/g, (_m, tex) => tex
      .replace(/\\frac\{((?:[^{}]|\{[^{}]*\})*)\}\{((?:[^{}]|\{[^{}]*\})*)\}/g, "($1)/($2)")
      .replace(/\\(?:text|mathrm)\{((?:[^{}]|\{[^{}]*\})*)\}/g, "$1")
      .replace(/\\([A-Za-z]+) ?/g, (_c, name) => SYMBOLS[name] ?? name)
      .replace(/\\[,;]/g, " ")
      .replace(/\\%/g, "%")
      .replace(/[{}^]/g, ""))
    .replace(/[*`#]+|\s\|\s/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const { index } = await pagefind.createIndex();
let records = 0;
for (const course of COURSES) {
  const bundle = JSON.parse(fs.readFileSync(path.join(app, "public/data/semester-four", course + ".json"), "utf8"));
  for (const [topic, lesson] of Object.entries(bundle)) {
    const content = [
      lesson.title, lesson.aim,
      ...lesson.sections.flatMap((s) => [s.heading, s.body]),
      ...lesson.formulas.flatMap((f) => [f.name, f.expr]),
      ...lesson.examples.flatMap((e) => [e.title, e.problem]),
      ...lesson.exercises.map((e) => e.prompt),
      lesson.checkpoint,
    ].map(plain).filter(Boolean).join(". ");
    const { errors } = await index.addCustomRecord({
      url: `/semester-four/${course}/?lesson=${topic}`,
      content,
      language: "en",
      meta: { title: lesson.title, course: course.toUpperCase() },
      filters: { course: [course.toUpperCase()] },
    });
    if (errors.length) throw new Error(errors.join("; "));
    records++;
  }
}
const written = await index.writeFiles({ outputPath: path.join(app, "out/pagefind") });
if (written.errors.length) throw new Error(written.errors.join("; "));
await pagefind.close();
console.log(`Search index: ${records} lessons`);
