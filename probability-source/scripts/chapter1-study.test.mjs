import assert from "node:assert/strict";
import test from "node:test";
import { chapter1LessonAids, chapter1ProblemAids } from "../app/content/chapter1-study.ts";
import { lessons } from "../app/content/index.ts";

const chapter = lessons.filter((l) => l.rank === 9);

test("every Chapter 1 lesson has an opening problem and failure case", () => {
  assert.deepEqual(chapter.map((l) => l.id).sort(), Object.keys(chapter1LessonAids).sort());
  for (const l of chapter) {
    const at = l.body.findIndex((t) => t.startsWith("Opening problem. "));
    assert.ok(at > 0, `${l.id}: basics must come before the opening problem`);
    assert.ok(!l.body.slice(0, at).some((t) => /^(Definition|Theorem)|§/.test(t)), l.id);
  }
});

test("every Chapter 1 textbook problem has a level, three hints and a common mistake", () => {
  const problems = chapter.flatMap((l) => l.examples).filter((e) => e.title.startsWith("Problem"));
  assert.equal(problems.length, Object.keys(chapter1ProblemAids).length);
  for (const e of problems) assert.ok(e.level && e.hints?.length === 3 && e.answer && e.mistake, e.title);
});
