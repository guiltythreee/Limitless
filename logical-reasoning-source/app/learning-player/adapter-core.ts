import type {
  LearningPlayerAdapter,
  PlayerGrade,
} from "../../../shared/learning-player/contracts";

export type ReasoningPlayerAnswer =
  | { kind: "single-choice"; optionId: string }
  | { kind: "multi-choice"; optionIds: readonly string[] }
  | { kind: "numeric"; value: number; unit?: string };

export interface ReasoningQuestionLike {
  key: string;
  item: { options: readonly unknown[]; numericAnswer?: { value: number; tolerance: number; unit?: string } };
}

export type ReasoningGrade = {
  score: number;
  status: "correct" | "partial" | "incorrect";
};

function parseOptionId(id: string, optionCount: number): number {
  const index = Number(id);
  if (!Number.isInteger(index) || index < 0 || index >= optionCount) {
    throw new RangeError(`Invalid Reasoning option id: ${id}`);
  }
  return index;
}

/**
 * Builds the Logical Reasoning bridge around its existing grade function.
 * The caller supplies the real grader; this layer only translates answer
 * representation and preserves its score/status without recalculating them.
 */
export function createReasoningPlayerAdapter<
  TQuestion extends ReasoningQuestionLike,
>(
  gradeQuestion: (question: TQuestion, picked: number[]) => ReasoningGrade,
): LearningPlayerAdapter<TQuestion, ReasoningPlayerAnswer> {
  return {
    courseId: "logical-reasoning",
    questionId: (question) => question.key,
    canRetry: () => true,
    grade(question, answer): PlayerGrade {
      const picked = answer.kind === "numeric"
        ? (() => {
            if (!question.item.numericAnswer || !Number.isFinite(answer.value)) {
              throw new TypeError("A finite numeric response requires a numeric Logical Reasoning question.");
            }
            return [answer.value];
          })()
        : answer.kind === "single-choice"
          ? [parseOptionId(answer.optionId, question.item.options.length)]
          : answer.optionIds.map((id) => parseOptionId(id, question.item.options.length));
      const result = gradeQuestion(question, picked);
      return {
        correct: result.status === "correct",
        score: result.score,
        status: result.status,
      };
    },
  };
}
