#!/usr/bin/env node
// Builds the Pagefind search index into out/pagefind from the same lesson files the pages load,
// because those lessons are fetched after the page opens and a crawl of the HTML would miss them.
// Solutions, worked steps and test answers are left out on purpose, so search cannot spoil them.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as pagefind from "pagefind";
import { LESSONS as MT202 } from "../app/data/lessons.ts";
import { LESSONS as MT203 } from "../app/data/lessons-mt203.ts";
import { MT200_PAPERS, splitQuestions } from "../app/lib/mt200-papers.ts";

const app = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const COURSES = ["mt251", "mt252", "mt253", "mt254", "mt255", "mt256"];

// Turns LaTeX into readable text, so previews and queries see "ΔP/L" and not commands.
const SYMBOLS = {
  alpha: "α", beta: "β", gamma: "γ", delta: "δ", varepsilon: "ε", zeta: "ζ", eta: "η", theta: "θ", kappa: "κ",
  lambda: "λ", mu: "μ", nu: "ν", xi: "ξ", pi: "π", rho: "ρ", sigma: "σ", tau: "τ", varphi: "φ", psi: "ψ", omega: "ω",
  Delta: "Δ", Omega: "Ω", sum: "Σ", prod: "Π", partial: "∂", nabla: "∇", int: "∫", to: "→", times: "×", approx: "≈",
  le: "≤", ge: "≥", ne: "≠", propto: "∝", ll: "≪", infty: "∞", perp: "⊥", pm: "±", cdot: "·", cdots: "…", dots: "…",
  circ: "°", ast: "*", vert: "|", langle: "⟨", rangle: "⟩", in: "∈", rightleftharpoons: "⇌", leftrightarrow: "↔",
};
const GROUP = "\\{((?:[^{}]|\\{(?:[^{}]|\\{[^{}]*\\})*\\})*)\\}";
function readable(tex) {
  let out = tex.replace(/\\(?:left|right)(?![a-z])/g, "").replace(/\\(?:t?frac)\{(\d)\}\{(\d)\}/g, "$1/$2");
  for (let before = ""; before !== out;) {
    before = out;
    out = out
      .replace(new RegExp("\\\\(?:text|mathrm|mathbf|operatorname|dot|bar|tilde)" + GROUP, "g"), "$1")
      .replace(new RegExp("\\\\sqrt" + GROUP, "g"), "√($1)")
      .replace(new RegExp("\\\\frac" + GROUP + GROUP, "g"), "($1)/($2)");
  }
  return out
    .replace(/\\([A-Za-z]+) ?/g, (_c, name) => SYMBOLS[name] ?? name)
    .replace(/\\[,; ]/g, " ")
    .replace(/\\([%{}])/g, "$1")
    .replace(/[{}^]/g, "");
}
export function plain(text) {
  return String(text)
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\|[\s:|-]*---[\s:|-]*\|/g, " ")
    .replace(/\$\$?([^$]+)\$\$?/g, (_m, tex) => readable(tex))
    .replace(/[*`#]+|\s\|\s/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const { index } = await pagefind.createIndex();
let records = 0;
async function add(course, url, title, parts) {
  const { errors } = await index.addCustomRecord({
    url,
    content: parts.map(plain).filter(Boolean).join(". "),
    language: "en",
    meta: { title, course },
    filters: { course: [course] },
  });
  if (errors.length) throw new Error(errors.join("; "));
  records++;
}
const formulaText = (f) => [f.name, /[`$]/.test(f.expr) || !f.expr.includes("\\") ? f.expr : `$${f.expr}$`];
const read = (file) => fs.readFileSync(path.join(app, "public/data", file), "utf8");

// Semester 4: one file per course.
for (const course of COURSES) {
  for (const [topic, lesson] of Object.entries(JSON.parse(read(`semester-four/${course}.json`)))) {
    await add(course.toUpperCase(), `/semester-four/${course}/?lesson=${topic}`, lesson.title, [
      lesson.title, lesson.aim,
      ...lesson.sections.flatMap((s) => [s.heading, s.body]),
      ...lesson.formulas.flatMap(formulaText),
      ...lesson.examples.flatMap((e) => [e.title, e.problem]),
      ...lesson.exercises.map((e) => e.prompt),
      lesson.checkpoint,
    ]);
  }
}
// MT201: theory notes, one file per chapter.
for (const file of fs.readdirSync(path.join(app, "public/data/mt201/lessons")).filter((f) => f.endsWith(".json")).sort()) {
  const lesson = JSON.parse(read(`mt201/lessons/${file}`));
  await add("MT201", `/mt201/?notes=${file.replace(".json", "")}`, lesson.title, [
    lesson.title, lesson.aim,
    ...(lesson.sections ?? []).flatMap((s) => [s.heading, s.body]),
    ...(lesson.formulas ?? []).flatMap(formulaText),
    ...(lesson.examples ?? []).map((e) => e.problem),
    ...(lesson.memorise ?? []),
  ]);
}
// MT202 and MT203: lessons compiled into the app.
for (const [course, lessons] of [["MT202", MT202], ["MT203", MT203]]) {
  for (const [topic, lesson] of Object.entries(lessons)) {
    await add(course, `/${course.toLowerCase()}/?chapter=${topic}`, lesson.title, [
      lesson.title, lesson.aim,
      ...lesson.sections.flatMap((s) => [s.h, s.p]),
      ...lesson.formulas.flatMap(formulaText),
      ...lesson.memorise,
    ]);
  }
}
// MT200: paper questions only; model solutions stay out.
for (const paper of MT200_PAPERS) {
  for (const question of splitQuestions(read(`mt200/${paper.questions}`))) {
    const title = `${paper.title} · ${question.id}`;
    await add("MT200", `/mt200/practice/?paper=${paper.id}&q=${question.id}`, title, [title, question.text]);
  }
}
// WO200: the lesson part of each module, which ends where its questions begin.
const bank = read("wo200/lessons-and-question-bank.md");
const heads = [...bank.matchAll(/^# Module (\d+)\. ([^\n]+)$/gm)];
for (const [i, head] of heads.entries()) {
  const section = bank.slice(head.index + head[0].length, heads[i + 1]?.index ?? bank.length);
  const end = section.search(/^## Questions \(\d+\)/m);
  await add("WO200", `/wo200/learn/?m=m${head[1]}`, head[2].trim(), [head[2], end < 0 ? section : section.slice(0, end)]);
}
const written = await index.writeFiles({ outputPath: path.join(app, "out/pagefind") });
if (written.errors.length) throw new Error(written.errors.join("; "));
await pagefind.close();
console.log(`Search index: ${records} records`);
