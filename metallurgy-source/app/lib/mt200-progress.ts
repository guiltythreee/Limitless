// MT200 progress, built on the shared course-progress engine. Key: mm-mt200-v1.
// (The older written-answer drafts keep their own key, mm-mt200-practice-v1, untouched.)
//
// Question ids are "<paper>:<number>", e.g. "I:A1". Until MT200 has chapter/unit tags on its
// questions, each PAPER is the topic grouping the shared panels display. When questions gain
// unit tags, change topicOf only - nothing else needs to move.

import { createCourseProgress } from "../platform/course-progress";

export const MT200_PAPER_IDS = ["I", "II", "III", "IV"] as const;
export type Mt200PaperId = (typeof MT200_PAPER_IDS)[number];

export const mt200TopicId = (paper: string) => `paper-${paper.toLowerCase()}`;

/** Topic links for the shared panels: one per paper. */
export const MT200_TOPIC_LINKS = MT200_PAPER_IDS.map((id) => ({ id: mt200TopicId(id), title: `Paper ${id}` }));

export const mt200QuestionKey = (paper: string, questionId: string) => `${paper}:${questionId}`;

export function mt200TopicOf(q: string): string | undefined {
  const at = q.indexOf(":");
  if (at <= 0) return undefined;
  const paper = q.slice(0, at);
  return (MT200_PAPER_IDS as readonly string[]).includes(paper) && q.length > at + 1 ? mt200TopicId(paper) : undefined;
}

export const mt200Progress = createCourseProgress({
  courseId: "mt200",
  storageKey: "mm-mt200-v1",
  topicOf: mt200TopicOf,
});

/** Written answers are self-graded after the model solution is revealed. */
export type SelfGrade = "correct" | "partial" | "incorrect";
export const SELF_GRADES: readonly { id: SelfGrade; label: string }[] = [
  { id: "correct", label: "I got it right" },
  { id: "partial", label: "Partly right" },
  { id: "incorrect", label: "I got it wrong" },
];
