// app/platform/course-lessons.ts
//
// Loads a course's lessons for the course-wide screens (theory, formula sheet, worked examples).
// For each topic: a lesson FILE wins over a built-in lesson; extra example files are always added.
// Only files listed in the generated content index are fetched, so there are no blind 404s.

import type { Lesson } from "../courses/types";
import { contentFor } from "../courses/content";
import type { CourseContentIndex } from "../courses/content-index";
import { combineLesson, parseExamplesFile, parseLessonFile } from "./lesson-content";

export type TopicLesson = { topicId: string; title: string; lesson: Lesson };

type Options = {
  course: string;
  basePath?: string;
  topics: readonly { id: string; title: string }[];
  /** A course's compiled-in lesson, if it has one (MT202, MT203). */
  builtIn?: (topicId: string) => Lesson | null | undefined | Promise<Lesson | null | undefined>;
  /** Tests pass a fake index; the app uses the generated one. */
  index?: CourseContentIndex;
  /** Tests pass a fake; the app uses fetch. */
  fetchJson?: (url: string) => Promise<unknown>;
};

const defaultFetchJson = async (url: string) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.json();
};

export async function loadCourseLessons(options: Options): Promise<TopicLesson[]> {
  const { course, basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "", topics, builtIn, fetchJson = defaultFetchJson } = options;
  const index = options.index ?? contentFor(course);
  const base = `${basePath}/data/${course}`;

  const results = await Promise.all(
    topics.map(async (topic): Promise<TopicLesson | null> => {
      const [fromFile, extra, compiled] = await Promise.all([
        index.lessons[topic.id]
          ? fetchJson(`${base}/lessons/${topic.id}.json`)
              .then((raw) => parseLessonFile(raw, topic.id).value)
              .catch(() => null)
          : null,
        index.examples[topic.id]
          ? fetchJson(`${base}/examples/${topic.id}.json`)
              .then((raw) => parseExamplesFile(raw).value ?? [])
              .catch(() => [])
          : [],
        Promise.resolve(builtIn?.(topic.id)).then((l) => l ?? null),
      ]);
      const lesson = combineLesson({ topicId: topic.id, topicTitle: topic.title, fromFile, builtIn: compiled, extraExamples: extra });
      return lesson ? { topicId: topic.id, title: topic.title, lesson } : null;
    }),
  );
  return results.filter((r): r is TopicLesson => r !== null);
}
