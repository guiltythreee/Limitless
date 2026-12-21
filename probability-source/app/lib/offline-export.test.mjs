import assert from "node:assert/strict";
import test from "node:test";
import { lessons } from "../content/index.ts";
import { grade } from "./questions.ts";
import { createOfflineLessonHtml, gradeOfflineAnswer } from "./offline-export.ts";

const lesson = lessons.find((item) => item.id === "sample-space");
assert.ok(lesson, "the foundation lesson must remain registered with its stable ID");

test("exports a complete selected Probability lesson without learner state or external dependencies", () => {
  const html = createOfflineLessonHtml(lesson, "09.1", "2026-12-22T00:00:00.000Z");
  assert.match(html, /<!doctype html>/i);
  assert.match(html, /Sample Spaces &amp; Events/);
  assert.match(html, /Learning objective/);
  assert.match(html, /The sample space/);
  assert.match(html, /A ⊆ Ω/);
  assert.match(html, /Two dice/);
  assert.match(html, /Check answer/);
  assert.match(html, /No internet connection is required/);
  assert.doesNotMatch(html, /<script[^>]+src=/i);
  assert.doesNotMatch(html, /<link[^>]+href=/i);
  assert.doesNotMatch(html, /localStorage|sessionStorage|supabase|XMLHttpRequest|WebSocket|fetch\\s*\\(/i);
  assert.ok(html.length < 150_000, "a single lesson should remain a compact HTML file");

  const match = html.match(/<script type="application\\/json" id="offline-lesson-data">([\\s\\S]*?)<\\/script>/);
  assert.ok(match, "the file must contain its self-contained lesson data");
  const payload = JSON.parse(match[1]);
  assert.deepEqual(Object.keys(payload), ["lessonId", "title", "rank", "unitLabel", "createdAt", "quiz"]);
  assert.equal(payload.lessonId, lesson.id);
  assert.equal(payload.title, lesson.title);
  assert.equal(payload.quiz.length, lesson.quiz.length);
  assert.equal(payload.quiz[0].question, lesson.quiz[0].question);
});

test("offline grading exactly matches the existing Probability workspace grader", () => {
  let checked = 0;
  for (const current of lessons) {
    for (const item of current.quiz) {
      const compare = (picked) => {
        assert.deepEqual(gradeOfflineAnswer(item, picked), grade(item, picked),
          "offline grading must match the workspace for " + current.id);
        checked += 1;
      };
      if (item.numericAnswer) {
        const target = item.numericAnswer.value;
        const tolerance = item.numericAnswer.tolerance;
        compare([]);
        compare([target]);
        compare([target + tolerance / 2]);
        compare([target + tolerance * 2]);
        compare([Number.NaN]);
      } else {
        const correct = item.answers ?? [item.answer];
        const wrong = item.options.findIndex((_, index) => !correct.includes(index));
        compare([]);
        compare([item.answer]);
        if (wrong >= 0) compare([wrong]);
        if ((item.answers?.length ?? 0) > 1) {
          compare([correct[0]]);
          compare(correct);
          if (wrong >= 0) compare([...correct, wrong]);
        } else {
          compare([item.answer, ...(wrong >= 0 ? [wrong] : [])]);
        }
      }
    }
  }
  assert.ok(checked > 0, "the parity check must exercise the real Probability question bank");
});

test("escapes HTML and script-closing lesson content before embedding it", () => {
  const hostile = {
    ...lesson,
    title: '</title><script>window.compromised = true</script>',
    objective: '<img src=x onerror="window.compromised=true">',
    body: ["</script><script>window.compromised = true</script>"],
    quiz: [{
      ...lesson.quiz[0],
      question: '</script><script>window.compromised = true</script>',
      explanation: "<svg onload=alert(1)>",
    }],
  };
  const html = createOfflineLessonHtml(hostile, "09.1", "2026-12-22T00:00:00.000Z");
  assert.doesNotMatch(html, /<script><script>window\\.compromised/);
  assert.doesNotMatch(html, /<img src=x onerror=/);
  const match = html.match(/<script type="application\\/json" id="offline-lesson-data">([\\s\\S]*?)<\\/script>/);
  assert.ok(match);
  const payload = JSON.parse(match[1]);
  assert.equal(payload.quiz[0].question, '</script><script>window.compromised = true</script>');
});

test("rejects an incomplete lesson instead of exporting a misleading empty page", () => {
  assert.throws(() => createOfflineLessonHtml({ ...lesson, body: [] }, "09.1"), /complete offline reading task/i);
});
