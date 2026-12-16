import type { StudyDisciplineRegistration } from "../shared/studies/contracts";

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
  content: [{
    id: "combinatorics-course",
    disciplineId: "combinatorics",
    kind: "course",
    title: "Combinatorics",
    description: "Published Combinatorics learning materials.",
    route: "/",
    symbol: "C",
    capabilities: ["theory"],
  }],
  pathways: [],
} satisfies StudyDisciplineRegistration;
