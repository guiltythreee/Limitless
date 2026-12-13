import { grade, type Q } from "../lib/questions";
import { createAlgebraPlayerAdapter } from "./adapter-core";

/** Production bridge to Linear Algebra's existing authoritative grader. */
export const algebraPlayerAdapter = createAlgebraPlayerAdapter<Q>(
  (question, picked) => grade(question.item, picked),
);
