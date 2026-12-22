/**
 * Explicit publication metadata for every learner-facing Guesstimation lesson.
 * Kept separate from internal stage/coverage authoring data, following the
 * Combinatorics published-topics boundary.
 */
import { LESSONS } from "./lessons.mjs";

const TOPIC_METADATA = {
  "powers-of-ten": { title: "Powers of ten and scale", summary: "Scientific notation, significant figures, order of magnitude and unit conversion." },
  "decomposition": { title: "Decomposing an estimate", summary: "Build a unit-consistent chain from familiar quantities; compare top-down and bottom-up routes." },
  "rates-areas-volumes": { title: "Rates, areas and volumes", summary: "Choose the right geometric or rate model and convert units correctly." },
  "bounds-and-error": { title: "Bounds and error", summary: "Use lower and upper bounds, geometric means, ratio error and sanity checks." },
  "market-sizing": { title: "Market sizing", summary: "Estimate buyers, demand, segments, capacity and annual revenue." },
  "estimation-under-uncertainty": { title: "Estimation under uncertainty", summary: "Report uncertainty and combine independent multiplicative errors on a log scale." }
};

export const GUESSTIMATION_PUBLISHED_TOPICS = Object.keys(LESSONS).map((id) => {
  const metadata = TOPIC_METADATA[id];
  if (!metadata) throw new Error("Missing published Guesstimation topic metadata for " + id);
  return { id, ...metadata };
});
