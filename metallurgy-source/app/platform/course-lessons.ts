// app/platform/course-lessons.ts
//
// Loads course-wide lesson files. A failed indexed request is never treated as
// empty content: successful topics remain usable and failures stay retryable.

import type { Lesson } from "../courses/types";
import { contentFor } from "../courses/content";
import type { CourseContentIndex } from "../courses/content-index";
import { combineLesson, parseExamplesFile, parseLessonFile } from "./lesson-content";

export type TopicLesson = { topicId: string; title: string; lesson: Lesson };

export class CourseLessonsLoadError extends Error {
  readonly items: TopicLesson[];
  readonly failures: string[];

  constructor(items: TopicLesson[], failures: string[]) {
    super(`Some course content could not be loaded. ${failures.join("; ")}`);
    this.name = "CourseLessonsLoadError";
    this.items = items;
    this.failures = failures;
  }
}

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

const messageOf = (reason: unknown) => reason instanceof Error ? reason.message : String(reason);

export async function loadCourseLessons(options: Options): Promise<TopicLesson[]> {
  const { course, basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "", topics, builtIn, fetchJson = defaultFetchJson } = options;
  const index = options.index ?? contentFor(course);
  const base = `${basePath}/data/${course}`;

  const settled = await Promise.all(topics.map(async (topic) => {
    const failures: string[] = [];
    let fromFile: Lesson | null = null;
    let extra: Lesson["examples"] = [];
    let compiled: Lesson | null = null;

    if (index.lessons[topic.id]) {
      try {
        const raw = await fetchJson(`${base}/lessons/${topic.id}.json`);
        const parsed = parseLessonFile(raw, topic.id);
        if (!parsed.value) throw new Error(parsed.problems.join("; ") || "Invalid lesson file");
        fromFile = parsed.value;
      } catch (reason) {
        failures.push(`${topic.title} lesson: ${messageOf(reason)}`);
      }
    }

    if (index.examples[topic.id]) {
      try {
        const raw = await fetchJson(`${base}/examples/${topic.id}.json`);
        const parsed = parseExamplesFile(raw);
        if (!parsed.value) throw new Error(parsed.problems.join("; ") || "Invalid examples file");
        extra = parsed.value;
      } catch (reason) {
        failures.push(`${topic.title} examples: ${messageOf(reason)}`);
      }
    }

    try {
      compiled = (await builtIn?.(topic.id)) ?? null;
    } catch (reason) {
      failures.push(`${topic.title} built-in content: ${messageOf(reason)}`);
    }

    const lesson = combineLesson({ topicId: topic.id, topicTitle: topic.title, fromFile, builtIn: compiled, extraExamples: extra });
    return { item: lesson ? { topicId: topic.id, title: topic.title, lesson } : null, failures };
  }));

  const items = settled.flatMap((result) => result.item ? [result.item] : []);
  const failures = settled.flatMap((result) => result.failures);
  if (failures.length) throw new CourseLessonsLoadError(items, failures);
  return items;
}
