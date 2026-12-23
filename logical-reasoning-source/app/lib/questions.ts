import { lessons, type Difficulty, type QuizItem } from "../content";

export type Status = "correct" | "incorrect" | "partial" | "unattempted";

export type Q = {
  key: string; // "lessonId:index" - the same key the first release used for saved answers
  lessonId: string;
  index: number;
  rank: number; // the sequence (chapter) this topic belongs to
  item: QuizItem;
  difficulty: Difficulty;
  /** Displayed option index -> canonical source option index; persisted progress stays source-ordered. */
  displayToSource?: number[];
};

export const allQuestions: Q[] = lessons.flatMap((l) =>
  l.quiz.map((item, index) => ({ key: `${l.id}:${index}`, lessonId: l.id, index, rank: l.rank, item, difficulty: item.difficulty ?? "easy" })),
);
export const questionByKey: Record<string, Q> = Object.fromEntries(allQuestions.map((q) => [q.key, q]));

// Keep option order stable per question so saved drafts and attempts retain their meaning.
// The fixed seed was selected to balance the 180 learner-facing correct positions exactly.
const OPTION_ORDER_SEED = "LR-positions-v1-1";
function stableHash(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}
function displayQuestion(question: Q): Q {
  const item = question.item;
  if (item.numericAnswer || item.options.length < 2) return question;
  const sourceIndexes = item.options.map((_, index) => index);
  const optionHash = (index: number) => stableHash(`${OPTION_ORDER_SEED}|${question.key}|option:${index}`);
  const isMultiple = (item.answers?.length ?? 0) > 1;
  let displayToSource: number[];
  if (isMultiple) {
    displayToSource = [...sourceIndexes].sort((a, b) => optionHash(a) - optionHash(b) || a - b);
  } else {
    const correctSourceIndex = item.answer;
    const target = stableHash(`${OPTION_ORDER_SEED}|${question.key}`) % sourceIndexes.length;
    const distractors = sourceIndexes.filter((index) => index !== correctSourceIndex)
      .sort((a, b) => optionHash(a) - optionHash(b) || a - b);
    displayToSource = [...distractors];
    displayToSource.splice(target, 0, correctSourceIndex);
  }
  const sourceToDisplay = new Map(displayToSource.map((sourceIndex, displayIndex) => [sourceIndex, displayIndex]));
  return {
    ...question,
    item: {
      ...item,
      options: displayToSource.map((sourceIndex) => item.options[sourceIndex]),
      answer: sourceToDisplay.get(item.answer) ?? item.answer,
      ...(item.answers ? { answers: item.answers.map((sourceIndex) => sourceToDisplay.get(sourceIndex) ?? sourceIndex) } : {}),
    },
    displayToSource,
  };
}
export const displayQuestionByKey: Record<string, Q> = Object.fromEntries(
  allQuestions.map((question) => [question.key, displayQuestion(question)]),
);

/** Convert learner-visible option indexes to the canonical source indexes used in saved progress. */
export function toSourceOptionIndices(question: Q | undefined, picked: number[]): number[] {
  if (!question?.displayToSource || question.item.numericAnswer) return [...picked];
  return picked.map((displayIndex) => question.displayToSource?.[displayIndex] ?? displayIndex);
}

/** Convert canonical saved option indexes back to the learner-visible order for rendering. */
export function toDisplayOptionIndices(question: Q, picked: number[]): number[] {
  if (!question.displayToSource || question.item.numericAnswer) return [...picked];
  const sourceToDisplay = new Map(question.displayToSource.map((sourceIndex, displayIndex) => [sourceIndex, displayIndex]));
  return picked.map((sourceIndex) => sourceToDisplay.get(sourceIndex) ?? sourceIndex);
}

export const correctSet = (item: QuizItem) => item.numericAnswer ? [] : item.answers ?? [item.answer];
export const isMulti = (item: QuizItem) => (item.answers?.length ?? 0) > 1;

/** Marks an answer. A normal question is right or wrong; a multi-select question earns partial credit. */
export function grade(item: QuizItem, picked: number[]): { score: number; status: Exclude<Status, "unattempted"> } {
  if (item.numericAnswer) {
    const valid = picked.length === 1 && Number.isFinite(picked[0]);
    const correct = valid && Math.abs(picked[0] - item.numericAnswer.value) <= item.numericAnswer.tolerance;
    return { score: correct ? 1 : 0, status: correct ? "correct" : "incorrect" };
  }
  const right = correctSet(item);
  const hits = picked.filter((p) => right.includes(p)).length;
  const wrong = picked.length - hits;
  if (!isMulti(item)) {
    const ok = picked.length === 1 && picked[0] === item.answer;
    return { score: ok ? 1 : 0, status: ok ? "correct" : "incorrect" };
  }
  const score = Math.max(0, (hits - wrong) / right.length);
  return { score, status: score === 1 ? "correct" : score > 0 ? "partial" : "incorrect" };
}
