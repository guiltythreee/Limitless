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
  content: [{
    id: "calculus-course",
    disciplineId: "calculus",
    kind: "course",
    title: "Calculus",
    description: "Published Calculus learning materials.",
    route: "/",
    symbol: "∫",
    capabilities: ["theory"],
  }],
  pathways: [],
} satisfies StudyDisciplineRegistration;
