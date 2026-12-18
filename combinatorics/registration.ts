import type { StudyDisciplineRegistration } from "../shared/studies/contracts";
import { LESSONS } from "./lessons.mjs";
import { COMBINATORICS_PUBLISHED_TOPICS } from "./published-topics.mjs";

/**
 * Combinatorics is registered as a theory-only Studies discipline.
 * Internal topic outlines are deliberately not counted as published content.
 */
export const COMBINATORICS_STUDIES_REGISTRATION = {
  descriptor: {
    id: "combinatorics",
    title: "Combinatorics",
    description: "A dedicated study space for counting, arrangements and discrete structure.",
    route: "/combinatorics",
    status: "active",
    capabilities: ["theory"],
  },
  content: [
    {
      id: "combinatorics-course",
      disciplineId: "combinatorics",
      kind: "course",
      title: "Combinatorics",
      description: "Published Combinatorics learning materials.",
      route: "/",
      symbol: "C",
      capabilities: ["theory"],
    },
    ...COMBINATORICS_PUBLISHED_TOPICS.filter((topic) =>
      Object.prototype.hasOwnProperty.call(LESSONS, topic.id),
    ).map((topic) => ({
      id: `combinatorics-topic-${topic.id}`,
      disciplineId: "combinatorics",
      kind: "topic" as const,
      title: topic.title,
      description: topic.summary,
      parentId: "combinatorics-course",
      route: `/combinatorics/#topic-${topic.id}`,
    })),
    ...COMBINATORICS_PUBLISHED_TOPICS.filter((topic) =>
      Object.prototype.hasOwnProperty.call(LESSONS, topic.id),
    ).map((topic) => ({
      id: `combinatorics-lesson-${topic.id}`,
      disciplineId: "combinatorics",
      kind: "lesson" as const,
      title: topic.title,
      description: topic.summary,
      parentId: `combinatorics-topic-${topic.id}`,
      route: `/combinatorics/#topic-${topic.id}`,
    })),
  ],
  pathways: [],
} satisfies StudyDisciplineRegistration;
