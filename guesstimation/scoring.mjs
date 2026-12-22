/** Pure scoring helpers for Guesstimation practice (unit-tested in scoring.test.mjs). */

/** Parse "1.7e9", "1,700,000,000", "1.7 x 10^9", "1.7×10^9". Returns a positive finite number or null. */
export function parseEstimate(text) {
  if (typeof text !== "string") return null;
  let t = text.trim().toLowerCase().replace(/,/g, "").replace(/\s+/g, "");
  if (!t) return null;
  const sci = t.match(/^([0-9]*\.?[0-9]+)(?:x|\*|×)10\^?([+-]?[0-9]+)$/);
  if (sci) t = sci[1] + "e" + sci[2];
  if (!/^[0-9]*\.?[0-9]+(e[+-]?[0-9]+)?$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) && n > 0 ? n : null;
}

/** Ratio error: max(guess/true, true/guess) >= 1. */
export function errorFactor(guess, truth) {
  if (!(guess > 0) || !(truth > 0)) return Infinity;
  return Math.max(guess / truth, truth / guess);
}

/** Editorial teaching bands: within 1.5, 3 or 10 times. */
export function verdictFor(f) {
  if (f <= 1.5) return "Excellent: within a factor of 1.5.";
  if (f <= 3) return "Good: within a factor of 3.";
  if (f <= 10) return "Right order of magnitude: within a factor of 10.";
  return "More than 10 times off. Check the units and the size of each factor.";
}
