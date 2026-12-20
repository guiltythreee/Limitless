/**
 * Depth material for published Calculus topics.
 * Each entry: { html, practice: [[question, answer], ...] }, rendered by calculus/index.html
 * below the core lesson. Topics without an entry simply show no "Go deeper" section.
 */
import limits from "./limits.mjs";
import continuity from "./continuity.mjs";
import derivatives from "./derivatives.mjs";
import applications from "./applications.mjs";

export const DEPTH = { limits, continuity, derivatives, applications };
