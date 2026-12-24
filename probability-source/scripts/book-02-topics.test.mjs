import assert from "node:assert/strict";
import test from "node:test";
import { bookExercises } from "../app/book-02/book-exercises.ts";
import { bookExerciseTopics } from "../app/content/book-02-topics.ts";
import { lessons } from "../app/content/index.ts";

test("every Book 02 exercise is mapped to exactly one real topic", () => {
  const all = Object.entries(bookExercises).flatMap(([chapter, list]) => list.map((e) => `${chapter}.${e.n}`));
  const mapped = Object.values(bookExerciseTopics).flat();
  const ids = new Set(lessons.map((l) => l.id));
  assert.deepEqual(Object.keys(bookExerciseTopics).filter((id) => !ids.has(id)), []);
  assert.equal(mapped.length, new Set(mapped).size);
  assert.deepEqual([...mapped].sort(), [...all].sort());
});
