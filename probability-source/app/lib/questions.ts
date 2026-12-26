import { lessons, type Difficulty, type QuizItem } from "../content";
import { legacyArchivedQuestions, legacyQuestionKeyByFingerprint } from "../content/legacy-question-identity";

export type Status = "correct" | "incorrect" | "partial" | "unattempted";

export type Q = {
  key: string;
  lessonId: string;
  index: number;
  rank: number; // the sequence (chapter) this topic belongs to
  item: QuizItem;
  difficulty: Difficulty;
  archived: boolean;
};

/**
 * Fingerprint the question's identity, not its source label or explanation.
 * Source labels can be reused during curation; explanations may be edited without
 * changing the underlying question. The 32-bit hash is collision-checked in tests.
 */
export function questionFingerprint(item: QuizItem): string {
  const payload = JSON.stringify({
    question: item.question,
    options: item.options,
    answer: item.answer,
    answers: item.answers ?? null,
    numericAnswer: item.numericAnswer ?? null,
  });
  let hash = 0x811c9dc5;
  for (let i = 0; i < payload.length; i++) {
    hash ^= payload.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

const activeQuestions: Q[] = lessons.flatMap((lesson) =>
  lesson.quiz.map((item, index) => {
    const fingerprint = questionFingerprint(item);
    const key = legacyQuestionKeyByFingerprint[fingerprint] ?? `${lesson.id}:new:${fingerprint}`;
    return {
      key,
      lessonId: lesson.id,
      index,
      rank: lesson.rank,
      item,
      difficulty: item.difficulty ?? "easy",
      archived: false,
    };
  }),
);

const archivedQuestions: Q[] = legacyArchivedQuestions.map((entry) => ({
  key: entry.key,
  lessonId: entry.lessonId,
  index: entry.index,
  rank: lessons.find((lesson) => lesson.id === entry.lessonId)?.rank ?? 0,
  item: entry.item,
  difficulty: entry.item.difficulty ?? "easy",
  archived: true,
}));

export const allQuestions: Q[] = activeQuestions;
// Keep removed/replaced questions addressable so old attempts, test results, drafts and
// bookmarks never resolve to a different question after a bank reorder. New questions use
// content fingerprints rather than array positions, so future insertions cannot shift their keys.
export const questionByKey: Record<string, Q> = Object.fromEntries(
  [...activeQuestions, ...archivedQuestions].map((question) => [question.key, question]),
);

if (Object.keys(questionByKey).length !== activeQuestions.length + archivedQuestions.length) {
  throw new Error("Probability question identity collision: active and archived keys must be unique.");
}

export const correctSet = (item: QuizItem) => item.numericAnswer ? [] : item.answers ?? [item.answer];
export const isMulti = (item: QuizItem) => (item.answers?.length ?? 0) > 1;

/** Marks an answer. A normal question is right or wrong; a multi-select question earns partial credit. */
export function grade(item: QuizItem, picked: number[]): { score: number; status: Exclude<Status, "unattempted"> } {
  if (item.numericAnswer) {
    const valid = picked.length === 1 && Number.isFinite(picked[0]);
    // When a prompt specifies decimal places, do not accept a value outside the
    // rounding interval for that precision, even if the bank's generic tolerance is wider.
    const precision = item.question.match(/\bto\s+(\d+)\s+decimal\s+places?\b/i);
    const places = precision ? Math.min(15, Number(precision[1])) : undefined;
    const target = places === undefined ? item.numericAnswer.value : Number(item.numericAnswer.value.toFixed(places));
    const requestedTolerance = places === undefined ? Number.POSITIVE_INFINITY : 0.5 * 10 ** -places;
    const tolerance = Math.min(item.numericAnswer.tolerance, requestedTolerance);
    const roundingSlack = Number.EPSILON * Math.max(1, Math.abs(target)) * 4;
    const distance = valid ? Math.abs(picked[0] - target) : Number.POSITIVE_INFINITY;
    // Exact rounded targets always pass. Midpoint ties are excluded because
    // the prompt does not specify a tie-breaking convention (half-up/even).
    const correct = valid && (distance === 0 || distance < tolerance - roundingSlack);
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
