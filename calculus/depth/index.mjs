/**
 * Depth material for published Calculus topics.
 * Each entry: { html, practice: [[question, answer], ...] }, rendered by calculus/index.html
 * below the core lesson. Topics without an entry simply show no "Go deeper" section.
 */
import limits from "./limits.mjs";
import continuity from "./continuity.mjs";
import derivatives from "./derivatives.mjs";
import applications from "./applications.mjs";
import integrals from "./integrals.mjs";
import techniques from "./techniques.mjs";
import intApps from "./int-apps.mjs";
import sequences from "./sequences.mjs";
import taylor from "./taylor.mjs";
import partials from "./partials.mjs";
import multiple from "./multiple.mjs";
import vector from "./vector.mjs";
import odes from "./odes.mjs";

export const DEPTH = {
  limits, continuity, derivatives, applications,
  integrals, techniques, "int-apps": intApps, sequences,
  taylor, partials, multiple, vector, odes,
};
