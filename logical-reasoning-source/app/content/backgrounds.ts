import type { CSSProperties } from "react";

// Logical Reasoning has no per-lesson artwork yet. Returning undefined keeps the
// plain page background; add images under public/backgrounds/ and return the
// same CSS variables as the Probability app when artwork exists.
export const EXPERIMENT_BACKGROUND = "truth-table";

export function backgroundStyle(_id: string): CSSProperties | undefined {
  return undefined;
}
