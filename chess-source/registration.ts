import type { StudyLearningDomainRegistration } from "../shared/studies/contracts";

/**
 * Chess is registered in the shared Studies layer so discovery and curriculum
 * contracts stay canonical. Attempt history and conservative analytics are
 * stored locally only; no Elo rating, mastery claim or engine analysis is made.
 */
export const CHESS_STUDIES_REGISTRATION = {
  descriptor: {
    id: "chess",
    kind: "learning-domain",
    title: "Chess",
    description: "A Games & Strategy learning domain with three verified mate-in-one puzzles, local attempt history and conservative performance analytics. A full adaptive curriculum, rating estimates, engine analysis and published route remain in preparation.",
    route: "/chess/",
    status: "planned",
    capabilities: ["practice", "attempt-history", "analytics"],
  },
  content: [
    {
      id: "chess-trainer-course",
      disciplineId: "chess",
      kind: "course",
      title: "Chess Trainer",
      description: "A three-position puzzle session with legal move validation, saved local attempts, candidate moves, elapsed time and hint/solution evidence. It does not estimate Elo or mastery.",
      route: "/chess/",
      symbol: "♞",
      capabilities: ["practice", "attempt-history", "analytics"],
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
