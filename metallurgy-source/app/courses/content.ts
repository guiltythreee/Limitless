// app/courses/content.ts
//
// What content each course has, read from the generated content-index.ts. Manifests spread
// contentCapabilities() into their flags, so theory / formulas / examples switch on by themselves
// once a lesson or example file is added (and the sync script has been run).

import { CONTENT_INDEX, type CourseContentIndex } from "./content-index";

const EMPTY: CourseContentIndex = { lessons: {}, examples: {} };

export const contentFor = (courseId: string): CourseContentIndex => CONTENT_INDEX[courseId] ?? EMPTY;

export function contentCapabilities(courseId: string, index?: CourseContentIndex) {
  const c = index ?? contentFor(courseId);
  const lessons = Object.values(c.lessons);
  return {
    theory: lessons.some((l) => l.sections > 0),
    formulas: lessons.some((l) => l.formulas > 0),
    examples: lessons.some((l) => l.examples > 0) || Object.values(c.examples).some((n) => n > 0),
  };
}
