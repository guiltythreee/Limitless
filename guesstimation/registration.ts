import type { StudyDisciplineRegistration } from "../shared/studies/contracts";
import { LESSONS } from "./lessons.mjs";
import { GUESSTIMATION_PUBLISHED_TOPICS } from "./published-topics.mjs";

/**
 * Guesstimation reuses the Combinatorics Studies registration contract.
 * Only published lesson-backed topics are exposed to the catalogue.
 */
export const GUESSTIMATION_STUDIES_REGISTRATION = {
  descriptor: {
    id: "guesstimation",
    title: "Guesstimation",
    description: "Fermi estimation: reasoning to a sensible answer when you cannot look it up.",
    route: "/guesstimation",
    status: "active",
    capabilities: ["theory"],
  },
  content: [
    {
      id: "guesstimation-course",
      disciplineId: "guesstimation",
      kind: "course",
      title: "Guesstimation",
      description: "Published Guesstimation learning materials.",
      route: "/",
      symbol: "≈",
      capabilities: ["theory"],
    },
    ...GUESSTIMATION_PUBLISHED_TOPICS.map((topic) => ({
      id: `guesstimation-topic-${topic.id}`,
      disciplineId: "guesstimation",
      kind: "topic" as const,
      title: topic.title,
      description: topic.summary,
      parentId: "guesstimation-course",
      route: `/guesstimation/#topic-${topic.id}`,
    })),
    ...GUESSTIMATION_PUBLISHED_TOPICS.map((topic) => ({
      id: `guesstimation-lesson-${topic.id}`,
      disciplineId: "guesstimation",
      kind: "lesson" as const,
      title: topic.title,
      description: topic.summary,
      parentId: `guesstimation-topic-${topic.id}`,
      route: `/guesstimation/#topic-${topic.id}`,
    })),
  ],
  pathways: [],
} satisfies StudyDisciplineRegistration;
