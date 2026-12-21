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
  exclusionNote: "Prerequisite lessons, chapter tests, the Matrix Lab and the experiment tab are not bundled. Your Limitless progress, attempts, bookmarks and account data are not included or changed.",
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
