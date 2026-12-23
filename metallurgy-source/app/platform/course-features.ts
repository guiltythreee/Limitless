// app/platform/course-features.ts
//
// Capability flags -> what the learner sees. A course declares flags in its manifest;
// this file is the ONE place that turns a flag into a visible menu entry, with the same
// label in every course. Declaring a flag therefore shows the feature, and a feature cannot
// appear without its flag.
//
// Labels match the ones MT201/MT202 already show, so migrating them is a no-op for users.

import type { CourseCapabilities } from "../courses/types";
import type { StudyUtilityItem } from "../../../shared/studies/StudyUtilityNav";

export type UtilityId = "bookmarks" | "history" | "mistakes" | "goals" | "revision" | "weak" | "mastery" | "exam" | "theory" | "formulas" | "examples" | "tools";

/** Single table: flag -> menu entry. Add a feature here and every course picks it up. */
const UTILITIES: readonly { id: UtilityId; label: string; enabled: (c: CourseCapabilities) => boolean }[] = [
  { id: "bookmarks", label: "Bookmarked questions", enabled: (c) => c.bookmarks },
  { id: "history", label: "Attempt history", enabled: (c) => c.attemptHistory },
  { id: "mistakes", label: "Latest mistakes", enabled: (c) => c.mistakes },
  { id: "goals", label: "Daily goal & streak", enabled: (c) => c.goals },
  { id: "revision", label: "Spaced revision", enabled: (c) => c.spacedRevision },
  { id: "weak", label: "Weak-area training", enabled: (c) => c.weakArea },
  { id: "mastery", label: "Mastery", enabled: (c) => c.mastery },
  { id: "exam", label: "Exam simulator", enabled: (c) => c.exam },
  { id: "theory", label: "Theory notes", enabled: (c) => c.theory },
  { id: "formulas", label: "Formula sheet", enabled: (c) => c.formulas },
  { id: "examples", label: "Worked examples", enabled: (c) => c.examples },
  { id: "tools", label: "Subject tools", enabled: (c) => c.tools },
];

export const UTILITY_FLAGS = UTILITIES.map(({ id, label }) => ({ id, label }));

export function courseUtilityIds(caps: CourseCapabilities): UtilityId[] {
  return UTILITIES.filter((u) => u.enabled(caps)).map((u) => u.id);
}

export function courseUtilityItems(
  caps: CourseCapabilities,
  opts: {
    active?: string;
    bookmarkCount?: number;
    /** Utilities the course already provides in its own native UI (MT203's practice runner and dashboard). */
    exclude?: readonly UtilityId[];
  } = {},
): StudyUtilityItem[] {
  return UTILITIES.filter((u) => u.enabled(caps) && !(opts.exclude ?? []).includes(u.id)).map((u) => ({
    id: u.id,
    label: u.label,
    active: opts.active === u.id,
    ...(u.id === "bookmarks" ? { count: opts.bookmarkCount ?? 0 } : {}),
  }));
}
