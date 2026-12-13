// Written answers cannot be auto-graded: the learner reveals the model solution and marks
// themselves. Shared by practice and the written-exam simulator of any written-answer course.
export type SelfGrade = "correct" | "partial" | "incorrect";

export const SELF_GRADES: readonly { id: SelfGrade; label: string }[] = [
  { id: "correct", label: "I got it right" },
  { id: "partial", label: "Partly right" },
  { id: "incorrect", label: "I got it wrong" },
];

/** Partly right earns half. Used for exam scores. */
export const SELF_GRADE_POINTS: Readonly<Record<SelfGrade, number>> = { correct: 1, partial: 0.5, incorrect: 0 };
