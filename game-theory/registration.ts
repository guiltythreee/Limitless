import { GAME_THEORY_TOPICS } from "./curriculum-data.mjs";

import type { StudyDisciplineRegistration } from "../shared/studies/contracts";

function sectionContentId(topicId: string, title: string) {
  const slug = title.toLowerCase().replace(/^lesson\s+\d+\s*[.: -]*/, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `${topicId}-lesson-${slug}`;
}

/**
 * Game Theory is registered as a theory-only Studies discipline.
 * Topic IDs and pathway entries are derived from the canonical curriculum
 * data file. No assessments or learner-progress store are claimed.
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
    route: "/game-theory/",
    symbol: "♟",
    capabilities: ["theory"],
  }, ...GAME_THEORY_TOPICS.map((topic) => ({
    id: topic.id,
    disciplineId: "game-theory",
    kind: "topic" as const,
    title: topic.title,
    description: topic.summary,
    parentId: "game-theory-course",
    capabilities: ["theory"] as const,
  })), ...GAME_THEORY_TOPICS.flatMap((topic) => topic.lessons.map((lesson) => ({
    id: sectionContentId(topic.id, lesson.title),
    disciplineId: "game-theory",
    kind: "lesson" as const,
    title: lesson.title,
    description: Array.isArray(lesson.teach) ? String(lesson.teach[0] || "").slice(0, 260) : "",
    parentId: topic.id,
  })))],
  pathways: [{
    id: "game-theory-roadmap",
    disciplineId: "game-theory",
    title: "Game Theory Curriculum",
    description: "An ordered pathway through the stages and topics in the canonical curriculum.",
    sequenceLabel: GAME_THEORY_TOPICS.length + " topics",
    contentIds: GAME_THEORY_TOPICS.map((topic) => topic.id),
  }],
} satisfies StudyDisciplineRegistration;
