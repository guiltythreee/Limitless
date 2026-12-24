import type {
  LearningPlayerAdapter,
  PlayerGrade,
} from "../../../shared/learning-player/contracts";
import type { StatisticsMcq } from "../content/question-bank";

export type StatisticsPlayerAnswer = {
  kind: "single-choice";
  optionId: string;
};

/** Statistics' source banks are single-answer MCQs; the source option ID is authoritative. */
export const statisticsPlayerAdapter: LearningPlayerAdapter<StatisticsMcq, StatisticsPlayerAnswer> = {
  courseId: "statistics",
  questionId: question => question.id,
  grade(question, answer): PlayerGrade {
    const correct = answer.optionId === question.correctOptionId;
    return {
      correct,
      score: correct ? 1 : 0,
      status: correct ? "correct" : "incorrect",
    };
  },
};
