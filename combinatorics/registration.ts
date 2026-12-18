import type { StudyDisciplineRegistration } from "../shared/studies/contracts";
import { LESSONS } from "./lessons.mjs";
import { COMBINATORICS_PUBLISHED_TOPICS } from "./published-topics.mjs";
import { COMBINATORICS_STAGES } from "./curriculum-data.mjs";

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
    ...(() => {
      const publishedTopics = COMBINATORICS_PUBLISHED_TOPICS.filter((topic) =>
        Object.prototype.hasOwnProperty.call(LESSONS, topic.id),
      );
      const publishedStageIds = new Set(publishedTopics.map((topic) => topic.stageId));
      const publishedStages = COMBINATORICS_STAGES.filter((stage) => publishedStageIds.has(stage.id));
      return [
        ...publishedStages.map((stage) => ({
          id: `combinatorics-stage-${stage.id}`,
          disciplineId: "combinatorics",
          kind: "topic" as const,
          title: stage.title,
          description: stage.note,
          parentId: "combinatorics-course",
        })),
        ...publishedTopics.map((topic) => ({
          id: topic.id,
          disciplineId: "combinatorics",
          kind: "lesson" as const,
          title: topic.title,
          description: topic.summary,
          parentId: `combinatorics-stage-${topic.stageId}`,
          route: `/combinatorics/#topic-${topic.id}`,
        })),
      ];
    })(),
  ],
  pathways: [],
} satisfies StudyDisciplineRegistration;
