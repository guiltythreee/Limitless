import type { Lesson } from "../content";
import {
  createOfflineLessonHtml as createSharedOfflineLessonHtml,
  downloadOfflineLesson as downloadSharedOfflineLesson,
  gradeOfflineAnswer,
  type OfflineLessonExportOptions,
} from "../../../shared/offline/lesson-export";

export { gradeOfflineAnswer };

const OFFLINE_OPTIONS: OfflineLessonExportOptions = {
  discipline: "Linear Algebra",
  filePrefix: "limitless-linear-algebra",
  exclusionNote: "Prerequisite lessons, chapter tests, the Analysis and Coverage tabs, the Experiment tab and Matrix Lab are not bundled. Your Limitless progress, attempts, bookmarks and account data are not included or changed.",
};

export function createOfflineLessonHtml(
  lesson: Lesson,
  unitLabel: string,
  createdAt = new Date().toISOString(),
): string {
  return createSharedOfflineLessonHtml(lesson, unitLabel, { ...OFFLINE_OPTIONS, createdAt });
}

export function downloadOfflineLesson(lesson: Lesson, unitLabel: string): void {
  downloadSharedOfflineLesson(lesson, unitLabel, OFFLINE_OPTIONS);
}
