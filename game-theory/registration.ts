import type { StudyDisciplineRegistration } from "../shared/studies/contracts";

/**
 * Game Theory is registered as a theory-only Studies discipline.
 * Topic IDs and pathway entries will be added from the curriculum material
 * supplied for this section. No assessments or learner-progress store are
 * claimed by this registration.
 */
export const GAME_THEORY_STUDIES_REGISTRATION = {
  descriptor: {
    id: "game-theory",
    title: "Game Theory",
    description: "A structured study of strategic interaction, equilibrium, sequential decisions, information and applications.",
    route: "/game-theory",
    status: "active",
    capabilities: ["theory"],
  },
  content: [{
    id: "game-theory-course",
    disciplineId: "game-theory",
    kind: "course",
    title: "Game Theory",
    description: "A dedicated space for the Game Theory curriculum and its learning resources.",
    route: "/",
    symbol: "♟",
    capabilities: ["theory"],
  }],
  pathways: [{
    id: "game-theory-roadmap",
    disciplineId: "game-theory",
    title: "Game Theory Curriculum",
    description: "An ordered pathway through the stages and topics that will be added from the supplied curriculum.",
    sequenceLabel: "Curriculum framework",
    contentIds: [],
  }],
} satisfies StudyDisciplineRegistration;
