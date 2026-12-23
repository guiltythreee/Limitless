import { grade, type Q } from "../lib/questions";
import { createReasoningPlayerAdapter } from "./adapter-core";

/** Production bridge to Logical Reasoning's existing authoritative grader. */
export const reasoningPlayerAdapter = createReasoningPlayerAdapter<Q>(
  (question, picked) => grade(question.item, picked),
);
