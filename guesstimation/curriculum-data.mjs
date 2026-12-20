/**
 * Internal Guesstimation authoring metadata. The published coverage map links
 * every learner outcome to its lesson, worked examples and scored practice.
 */
export const GUESSTIMATION_STAGES = [
  { id: "foundations", title: "Foundations", note: "Scale, scientific notation and rounding.", topicIds: ["powers-of-ten", "decomposition"] },
  { id: "methods", title: "Methods", note: "Rates, areas, volumes, bounds and error.", topicIds: ["rates-areas-volumes", "bounds-and-error"] },
  { id: "applications", title: "Applications and interview practice", note: "Market-size and quant-interview style estimation.", topicIds: ["market-sizing", "estimation-under-uncertainty"] }
];

export const GUESSTIMATION_TOPICS = [
  { id: "powers-of-ten", stage: "foundations", title: "Powers of ten and scale", summary: "Scientific notation, significant figures, order of magnitude and unit conversion." },
  { id: "decomposition", stage: "foundations", title: "Decomposing an estimate", summary: "Build a unit-consistent chain from familiar quantities; compare top-down and bottom-up routes." },
  { id: "rates-areas-volumes", stage: "methods", title: "Rates, areas and volumes", summary: "Choose the right geometric or rate model and convert units correctly." },
  { id: "bounds-and-error", stage: "methods", title: "Bounds and error", summary: "Use lower and upper bounds, geometric means, ratio error and sanity checks." },
  { id: "market-sizing", stage: "applications", title: "Market sizing", summary: "Estimate buyers, demand, segments, capacity and annual revenue." },
  { id: "estimation-under-uncertainty", stage: "applications", title: "Estimation under uncertainty", summary: "Report uncertainty and combine independent multiplicative errors on a log scale." }
];

/**
 * Source-owned outcome-to-evidence ledger. Worked-example labels refer to
 * headings in lessons.mjs; practice IDs refer to PRACTICE in practice.mjs.
 * Challenge problems are enrichment and never count as mastery prerequisites.
 */
export const GUESSTIMATION_COVERAGE = [
  { outcome: "Represent large and small quantities in scientific notation; round sensibly; preserve units across conversions.", lessonId: "powers-of-ten", workedExamples: ["a daily route", "seconds in a year", "use a known constant"], practiceIds: ["pt-1", "pt-2", "pt-3", "pt-4"], masteryIds: ["pt-3", "pt-4"] },
  { outcome: "Decompose an unknown into a short unit-consistent factor chain and cross-check top-down against bottom-up reasoning.", lessonId: "decomposition", workedExamples: ["cups of tea per day in India", "golf balls in a school bus", "petrol for a city's two-wheelers"], practiceIds: ["de-1", "de-2", "de-3"], masteryIds: ["de-2", "de-3"] },
  { outcome: "Select a rate, area or volume model; calculate with compatible units; interpret the resulting scale.", lessonId: "rates-areas-volumes", workedExamples: ["dripping tap", "areas: cover a surface", "volumes and unit conversion", "choosing the family"], practiceIds: ["rv-1", "rv-2", "rv-3", "rv-4"], masteryIds: ["rv-3", "rv-4"] },
  { outcome: "Bound an unknown, choose a geometric-mean point estimate and evaluate multiplicative error with unit, scale and independent-route checks.", lessonId: "bounds-and-error", workedExamples: ["measure error with a factor", "errors compound when you multiply", "bounds and the geometric mean", "sizing a book"], practiceIds: ["be-1", "be-2", "be-3", "be-4"], masteryIds: ["be-1", "be-3"] },
  { outcome: "Estimate a market by moving from population or households through buyer share, usage, price and capacity; segment heterogeneous demand.", lessonId: "market-sizing", workedExamples: ["bottled water cans", "cross-check with a second route", "segments: do not average people who behave differently", "when two routes disagree"], practiceIds: ["ms-1", "ms-2", "ms-3", "ms-4"], masteryIds: ["ms-3", "ms-4"] },
  { outcome: "State a best estimate with a typical multiplicative uncertainty; combine independent log-scale errors and identify the most valuable factor to improve.", lessonId: "estimation-under-uncertainty", workedExamples: ["a simple model: errors on the log scale", "combining independent factors", "unequal factors", "where to spend effort", "calibration"], practiceIds: ["eu-1", "eu-2", "eu-3", "eu-4"], masteryIds: ["eu-3", "eu-4"] }
];
