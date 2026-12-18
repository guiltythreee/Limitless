import { COMBINATORICS_TOPICS } from "./curriculum-data.mjs";

/**
 * Learner-visible Combinatorics topics. Keep this list aligned with the lesson
 * modules actually published in lessons.mjs; internal outline topics stay out.
 * stageId is dashboard-only grouping metadata derived from the existing outline.
 */
const stageByTopicId = new Map(COMBINATORICS_TOPICS.map((topic) => [topic.id, topic.stage]));

const publishedTopics = [
  { id: "counting", title: "Counting principles", summary: "Sum rule, product rule and complements" },
  { id: "permutations", title: "Permutations", summary: "Arrangements where order matters" },
  { id: "combinations", title: "Combinations", summary: "Selections where order does not matter" },
  { id: "binomial", title: "Binomial theorem and Pascal's triangle", summary: "Counting inside an expansion" },
];

export const COMBINATORICS_PUBLISHED_TOPICS = publishedTopics.map((topic) => {
  const stageId = stageByTopicId.get(topic.id);
  if (!stageId) throw new Error(`Published Combinatorics topic ${topic.id} has no curriculum stage.`);
  return { ...topic, stageId };
});
