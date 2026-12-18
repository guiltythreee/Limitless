import { PUBLISHED_CALCULUS_TOPICS } from "./lessons.mjs";
import type { StudyDisciplineRegistration } from "../shared/studies/contracts";

/**
 * Calculus is registered as a theory-only Studies discipline.
 * Internal topic outlines are deliberately not counted as published content.
 */
export const CALCULUS_STUDIES_REGISTRATION = {
  descriptor: {
    id: "calculus",
    title: "Calculus",
    description: "A dedicated study space for change, accumulation and mathematical modelling.",
    route: "/calculus",
    status: "active",
    capabilities: ["theory"],
  },
  content: [
    {
      id: "calculus-course",
      disciplineId: "calculus",
      kind: "course",
      title: "Calculus",
      description: "Published Calculus learning materials.",
      route: "/",
      symbol: "∫",
      capabilities: ["theory"],
    },
    ...PUBLISHED_CALCULUS_TOPICS.map((topic) => ({
      id: `calculus-topic-${topic.id}`,
      disciplineId: "calculus",
      kind: "topic" as const,
      title: topic.title,
      description: topic.summary,
      parentId: "calculus-course",
      route: `/calculus/#topic-${topic.id}`,
    })),
    ...PUBLISHED_CALCULUS_TOPICS.map((topic) => ({
      // Preserve the existing lesson ID so any future progress integration can
      // keep using the same stable identity.
      id: topic.id,
      disciplineId: "calculus",
      kind: "lesson" as const,
      title: topic.title,
      description: topic.summary,
      parentId: `calculus-topic-${topic.id}`,
      route: `/calculus/#topic-${topic.id}`,
    })),
  ],
  pathways: [],
} satisfies StudyDisciplineRegistration;
