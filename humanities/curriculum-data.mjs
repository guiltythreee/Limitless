/**
 * Humanities curriculum mapping registry.
 *
 * Keep external curriculum metadata separate from canonical graph nodes.
 * Add mappings only after the source edition, class, subject and section have
 * been verified. The initial NCERT entry is a planned scope declaration only.
 */
export const HUMANITIES_CURRICULA = [{
  id: "ncert-humanities-classes-6-12",
  title: "NCERT-informed Humanities",
  source: "NCERT",
  classes: [6, 7, 8, 9, 10, 11, 12],
  subjects: ["history", "geography", "political-science", "economics"],
  status: "planned",
  editionPolicy: "Record the exact textbook title, edition/year and section before publishing each mapping.",
  mappings: []
}];

export const HUMANITIES_LEARNING_PATHS = [];
