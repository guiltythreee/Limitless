import type { StudyDisciplineRegistration } from "../shared/studies/contracts";
import { LESSONS } from "./lessons.mjs";
import { GUESSTIMATION_TOPICS } from "./curriculum-data.mjs";

/**
 * Guesstimation reuses the Combinatorics Studies registration contract.
 * Only topics with published lesson content are exposed to the catalogue.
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
    ...GUESSTIMATION_TOPICS.filter((topic) =>
      Object.prototype.hasOwnProperty.call(LESSONS, topic.id),
    ).map((topic) => ({
      id: `guesstimation-topic-${topic.id}`,
      disciplineId: "guesstimation",
      kind: "topic" as const,
      title: topic.title,
      description: topic.summary,
      parentId: "guesstimation-course",
      route: `/guesstimation/#topic-${topic.id}`,
    })),
    ...GUESSTIMATION_TOPICS.filter((topic) =>
      Object.prototype.hasOwnProperty.call(LESSONS, topic.id),
    ).map((topic) => ({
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
