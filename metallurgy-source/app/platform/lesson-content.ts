// app/platform/lesson-content.ts
//
// How a course's theory, formulas and worked examples are supplied as plain files, and how they
// are checked. Pure functions: no fetching, no React, so scripts and tests can use them.
//
//   public/data/<course>/lessons/<topicId>.json    a whole lesson (theory, formulas, memorise, examples)
//   public/data/<course>/examples/<topicId>.json   extra worked examples only: [{ title, problem, steps }]
//                                                  (merged into the topic's lesson, so MT202/MT203 can
//                                                   gain examples without rewriting their lessons)
//
// A lesson file accepts sections as { heading, body } or the older { h, p } shape.

import type { Example, Formula, Lesson, Section } from "../courses/types";

export type Parsed<T> = { value: T | null; problems: string[] };

const isObj = (v: unknown): v is Record<string, unknown> => v !== null && typeof v === "object" && !Array.isArray(v);
const str = (v: unknown) => (typeof v === "string" ? v : undefined);
const nonEmpty = (v: unknown) => typeof v === "string" && v.trim().length > 0;

function parseSection(raw: unknown, at: string, problems: string[]): Section | null {
  if (!isObj(raw)) return void problems.push(`${at}: must be an object`), null;
  const heading = str(raw.heading) ?? str(raw.h);
  const body = str(raw.body) ?? str(raw.p);
  if (!nonEmpty(heading)) return void problems.push(`${at}: missing "heading"`), null;
  if (!nonEmpty(body)) return void problems.push(`${at}: missing "body"`), null;
  return { heading: heading!, body: body! };
}

function parseFormula(raw: unknown, at: string, problems: string[]): Formula | null {
  if (!isObj(raw)) return void problems.push(`${at}: must be an object`), null;
  if (!nonEmpty(raw.name)) return void problems.push(`${at}: missing "name"`), null;
  if (!nonEmpty(raw.expr)) return void problems.push(`${at}: missing "expr"`), null;
  const f: Formula = { name: raw.name as string, expr: raw.expr as string };
  if (raw.note !== undefined) {
    if (typeof raw.note !== "string") problems.push(`${at}: "note" must be text`);
    else f.note = raw.note;
  }
  if (raw.vars !== undefined) {
    if (!Array.isArray(raw.vars) || raw.vars.some((v) => typeof v !== "string")) problems.push(`${at}: "vars" must be a list of text`);
    else f.vars = raw.vars as string[];
  }
  return f;
}

export function parseExample(raw: unknown, at: string, problems: string[]): Example | null {
  if (!isObj(raw)) return void problems.push(`${at}: must be an object`), null;
  if (!nonEmpty(raw.title)) return void problems.push(`${at}: missing "title"`), null;
  if (!nonEmpty(raw.problem)) return void problems.push(`${at}: missing "problem"`), null;
  if (!Array.isArray(raw.steps) || raw.steps.length === 0 || raw.steps.some((s) => !nonEmpty(s))) {
    return void problems.push(`${at}: "steps" must be a non-empty list of text`), null;
  }
  return { title: raw.title as string, problem: raw.problem as string, steps: raw.steps as string[] };
}

function list<T>(raw: unknown, label: string, each: (item: unknown, at: string, problems: string[]) => T | null, problems: string[]): T[] {
  if (raw === undefined) return [];
  if (!Array.isArray(raw)) return void problems.push(`"${label}" must be a list`), [];
  return raw.map((item, i) => each(item, `${label}[${i}]`, problems)).filter((x): x is T => x !== null);
}

/** Validates and normalises a lesson file. Any problem makes the lesson unusable (value null). */
export function parseLessonFile(raw: unknown, topicId: string): Parsed<Lesson> {
  const problems: string[] = [];
  if (!isObj(raw)) return { value: null, problems: ["the file must contain one JSON object"] };
  if (!nonEmpty(raw.title)) problems.push('missing "title"');
  const sections = list(raw.sections, "sections", parseSection, problems);
  const formulas = list(raw.formulas, "formulas", parseFormula, problems);
  const examples = list(raw.examples, "examples", parseExample, problems);
  const exercises = list(raw.exercises, "exercises", (item, at, issues) => {
    if (!isObj(item)) return void issues.push(`${at}: must be an object`), null;
    if (!nonEmpty(item.prompt)) return void issues.push(`${at}: missing "prompt"`), null;
    if (typeof item.solution !== "string") return void issues.push(`${at}: missing "solution" text`), null;
    return { prompt: item.prompt as string, solution: item.solution };
  }, problems);
  if (raw.checkpoint !== undefined && !nonEmpty(raw.checkpoint)) problems.push('"checkpoint" must be non-empty text');
  let memorise: string[] = [];
  if (raw.memorise !== undefined) {
    if (!Array.isArray(raw.memorise) || raw.memorise.some((m) => !nonEmpty(m))) problems.push('"memorise" must be a list of text');
    else memorise = raw.memorise as string[];
  }
  if (!sections.length && !formulas.length && !examples.length && !memorise.length && problems.length === 0) {
    problems.push("the lesson has no content (add sections, formulas, examples or memorise)");
  }
  if (problems.length) return { value: null, problems };
  return {
    value: {
      topicId,
      title: raw.title as string,
      subtitle: str(raw.subtitle),
      aim: str(raw.aim),
      sections,
      formulas,
      memorise,
      examples,
      ...(raw.exercises !== undefined ? { exercises } : {}),
      ...(raw.checkpoint !== undefined ? { checkpoint: raw.checkpoint as string } : {}),
    },
    problems,
  };
}

/** Validates an examples file: a JSON list of worked examples. */
export function parseExamplesFile(raw: unknown): Parsed<Example[]> {
  const problems: string[] = [];
  if (!Array.isArray(raw)) return { value: null, problems: ["the file must contain a JSON list of examples"] };
  const examples = list(raw, "examples", parseExample, problems);
  if (!raw.length) problems.push("the list is empty");
  return problems.length ? { value: null, problems } : { value: examples, problems };
}

/** One topic's lesson: a lesson file wins over a built-in lesson; extra examples are always added. */
export function combineLesson(opts: {
  topicId: string;
  topicTitle: string;
  fromFile: Lesson | null;
  builtIn: Lesson | null;
  extraExamples: readonly Example[];
}): Lesson | null {
  const base = opts.fromFile ?? opts.builtIn;
  if (!base && opts.extraExamples.length === 0) return null;
  const lesson: Lesson = base
    ? { ...base, examples: [...base.examples] }
    : { topicId: opts.topicId, title: opts.topicTitle, sections: [], formulas: [], memorise: [], examples: [] };
  lesson.examples.push(...opts.extraExamples);
  return lesson;
}

/** What a set of lessons offers, used to turn capability flags on automatically. */
export function summariseLessons(lessons: readonly (Lesson | null)[]) {
  const real = lessons.filter((l): l is Lesson => !!l);
  return {
    theory: real.some((l) => l.sections.length > 0),
    formulas: real.some((l) => l.formulas.length > 0),
    examples: real.some((l) => l.examples.length > 0),
  };
}
