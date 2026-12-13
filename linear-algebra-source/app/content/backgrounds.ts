import type { CSSProperties } from "react";

// Linear Algebra has no per-lesson artwork yet. Returning undefined keeps the
// plain page background; add images under public/backgrounds/ and return the
// same CSS variables as the Probability app when artwork exists.
export const EXPERIMENT_BACKGROUND = "matrix-lab";

export function backgroundStyle(_id: string): CSSProperties | undefined {
  return undefined;
}
