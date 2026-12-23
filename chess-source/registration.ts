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
    description: "A Games & Strategy learning domain. Three verified mate-in-one puzzles are available in the source workspace; a full adaptive curriculum and published route are still in preparation.",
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
      description: "A three-position controlled puzzle session. Full curriculum coverage, saved learner progress and engine analysis are not yet available.",
      route: "/chess/",
      symbol: "♞",
      capabilities: ["practice"],
    },
    {
      id: "chess-mate-in-one-first-puzzle",
      disciplineId: "chess",
      kind: "practice-set",
      title: "Mate in one: king protection",
      description: "A verified mate-in-one exercise with legal move validation and feedback.",
      parentId: "chess-trainer-course",
    },
    {
      id: "chess-mate-in-one-protected-queen",
      disciplineId: "chess",
      kind: "practice-set",
      title: "Mate in one: protected queen",
      description: "A second verified mate-in-one exercise focused on a protected checking square.",
      parentId: "chess-trainer-course",
    },
    {
      id: "chess-mate-in-one-queen-king-coordination",
      disciplineId: "chess",
      kind: "practice-set",
      title: "Mate in one: queen and king coordination",
      description: "A third verified mate-in-one exercise focused on coordinated attack and king protection.",
      parentId: "chess-trainer-course",
    },
  ],
  pathways: [
    {
      id: "chess-tactical-foundations",
      disciplineId: "chess",
      title: "Tactical foundations",
      description: "Begin with forcing moves and checkmate patterns.",
      sequenceLabel: "3 verified exercises",
      contentIds: ["chess-mate-in-one-first-puzzle","chess-mate-in-one-protected-queen","chess-mate-in-one-queen-king-coordination"],
    },
  ],
} satisfies StudyLearningDomainRegistration;
