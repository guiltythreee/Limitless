import type { StudyLearningDomainRegistration } from "../shared/studies/contracts";

/**
 * Chess is registered in the shared Studies layer so discovery and curriculum
 * contracts stay canonical. The public route is planned, and no learner
 * persistence, mastery, engine analysis or assessment capability is claimed.
 */
export const CHESS_STUDIES_REGISTRATION = {
  descriptor: {
    id: "chess",
    kind: "learning-domain",
    title: "Chess",
    description: "A Games & Strategy learning domain. One verified mate-in-one puzzle is available in the source workspace; a full adaptive curriculum and published route are still in preparation.",
    route: "/chess/",
    status: "planned",
    capabilities: ["practice"],
  },
  content: [
    {
      id: "chess-trainer-course",
      disciplineId: "chess",
      kind: "course",
      title: "Chess Trainer",
      description: "A controlled first-use puzzle experience. Full curriculum coverage, saved learner progress and engine analysis are not yet available.",
      route: "/chess/",
      symbol: "♞",
    },
    {
      id: "chess-mate-in-one-first-puzzle",
      disciplineId: "chess",
      kind: "practice-set",
      title: "Mate in one: first puzzle",
      description: "One verified legal mate-in-one position with immediate move validation and feedback.",
      parentId: "chess-trainer-course",
    },
  ],
  pathways: [
    {
      id: "chess-tactical-foundations",
      disciplineId: "chess",
      title: "Tactical foundations",
      description: "Begin with forcing moves and checkmate patterns.",
      sequenceLabel: "1 verified exercise",
      contentIds: ["chess-mate-in-one-first-puzzle"],
    },
  ],
} satisfies StudyLearningDomainRegistration;
