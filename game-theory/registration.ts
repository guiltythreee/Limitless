import { GAME_THEORY_TOPICS } from "./curriculum-data.mjs";

function lessonContentId(topicId: string, title: string): string {
  const slug = title.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `${topicId}:lesson:${slug || "untitled"}`;
}
import type { StudyDisciplineRegistration } from "../shared/studies/contracts";

/**
 * This existing registration remains the owner of Game Theory content and its
 * read-only learning metadata. The canonical taxonomy places the route under
 * Games & Strategy as a learning domain, not as a Mathematics subject.
 * Topic IDs and pathway entries are derived from the canonical curriculum
 * data file. No assessments or learner-progress store are claimed.
 */
export const GAME_THEORY_STUDIES_REGISTRATION = {
  descriptor: {
    id: "game-theory",
    kind: "learning-domain",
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
    route: "/game-theory/",
    symbol: "♟",
    capabilities: ["theory"],
  }, ...GAME_THEORY_TOPICS.flatMap((topic) => [
    {
      id: topic.id,
      disciplineId: "game-theory",
      kind: "topic" as const,
      title: topic.title,
      description: topic.summary,
      parentId: "game-theory-course",
      capabilities: ["theory"] as const,
    },
    ...(topic.lessons ?? []).map((lesson) => ({
      id: lessonContentId(topic.id, lesson.title),
      disciplineId: "game-theory",
      kind: "lesson" as const,
      title: lesson.title,
      description: lesson.time ? `Estimated study time: ${lesson.time}` : undefined,
      parentId: topic.id,
      capabilities: ["theory"] as const,
    })),
  ])],
  pathways: [{
    id: "game-theory-roadmap",
    disciplineId: "game-theory",
    title: "Game Theory Curriculum",
    description: "An ordered pathway through the stages and topics in the canonical curriculum.",
    sequenceLabel: GAME_THEORY_TOPICS.length + " topics",
    contentIds: GAME_THEORY_TOPICS.map((topic) => topic.id),
  }],
} satisfies StudyDisciplineRegistration;
