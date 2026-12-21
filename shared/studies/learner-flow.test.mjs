import test from "node:test";
import assert from "node:assert/strict";
import { buildLessonGroups, lessonPosition } from "./learner-flow.mjs";

const lessons = [{ id: "a" }, { id: "b" }, { id: "c" }];
test("groups only published lessons and retains ungrouped lessons", () => {
  const groups = buildLessonGroups(lessons, [
    { title: "Start", topicIds: ["a", "draft", "a"] },
    { title: "Next", topicIds: ["b"] },
    { title: "Empty", topicIds: ["draft"] },
  ]);
  assert.deepEqual(groups.map(group => [group.title, group.lessons.map(item => item.id)]),
    [["Start", ["a"]], ["Next", ["b"]], ["Other lessons", ["c"]]]);
});
test("navigation stops at the ends and ignores unknown IDs", () => {
  assert.equal(lessonPosition(lessons, "a").previous, null);
  assert.equal(lessonPosition(lessons, "b").next.id, "c");
  assert.equal(lessonPosition(lessons, "c").next, null);
  assert.deepEqual(lessonPosition(lessons, "unknown"), { index: -1, previous: null, next: null });
});
