export type QType = "recall" | "concept" | "compare" | "apply" | "numerical" | "statement" | "graph" | "higher";
export type MisconceptionKind = "conceptual" | "observation" | "mathematical";

export interface OptionSource { label: string; text: string }

export interface QuestionSource {
  id: string;
  type: QType;
  diff: 1 | 2 | 3 | 4;
  qsLevel: 1 | 2 | 3 | 4 | 5;
  sub: string;
  text: string;
  statements?: { num: number; text: string }[];
  tableRows?: string[][];
  options: OptionSource[];
  answer: string;
  why: string;
  distractors: Record<string, string>;
  concept?: string;
  tags?: string[];
  misconceptions: Record<string, { tag: string; kind: MisconceptionKind }>;
}

export interface TopicSource {
  id: string;
  module: string;
  title: string;
  subtitle: string;
  subs: { id: string; title: string }[];
  questions: QuestionSource[];
}

export interface Section { h: string; p: string }
export interface Formula { name: string; expr: string; note?: string; vars?: string[] }
export interface Lesson {
  id: string;
  num: number;
  title: string;
  subtitle: string;
  aim: string;
  sections: Section[];
  formulas: Formula[];
  memorise: string[];
}

export const TYPE_NAMES: Record<string, string> = {
  recall: "Recall", concept: "Concept", compare: "Compare", apply: "Apply",
  numerical: "Numerical", statement: "Statements", graph: "Graph / data", higher: "Higher order",
};
export const DIFF_NAMES: Record<number, string> = { 1: "Basic", 2: "Intermediate", 3: "Advanced", 4: "Exam challenge" };

/** Saved practice record: question id -> chosen label and whether it was correct. */
export type LearnSaved = Record<string, { p: string; c: boolean }>;
export const LEARN_KEY = "mm-wo200-learn-v1";
export const LEARN_ID = /^t[1-7]-\d{2}$/;

/** Read the saved record defensively: only well-formed entries survive. */
export function readLearnSaved(raw: string | null): LearnSaved {
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const clean: LearnSaved = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (!LEARN_ID.test(key) || !value || typeof value !== "object") continue;
      const v = value as { p?: unknown; c?: unknown };
      if (typeof v.p === "string" && /^[a-d]$/.test(v.p) && typeof v.c === "boolean") clean[key] = { p: v.p, c: v.c };
    }
    return clean;
  } catch {
    return {};
  }
}
