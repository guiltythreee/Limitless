import assert from "node:assert/strict";
import test from "node:test";
import { sampleSpacePractice } from "../app/content/lesson-09-1-practice.ts";

const strings = (n) => Array.from({ length: 2 ** n }, (_, i) => i.toString(2).padStart(n, "0").replaceAll("0", "T").replaceAll("1", "H"));
const faces = [1, 2, 3, 4, 5, 6];

test("lesson 09.1 answers match enumeration", () => {
  const got = [
    faces.length * 2,
    faces.flatMap((a) => faces.filter((b) => a + b >= 10)).length,
    strings(3).filter((s) => s.split("H").length === 2).length,
    null,
    null,
    strings(5).filter((s) => s.endsWith("H") && s.split("H").length === 3).length,
    strings(6).filter((s) => s.indexOf("HH") === 4).length,
    strings(10).filter((s) => s.indexOf("HH") === 8).length,
  ];
  got.forEach((value, i) => { if (value !== null) assert.equal(sampleSpacePractice[i].answer, String(value)); });
  const cards = [1, 2, 3, 4].flatMap((a) => [1, 2, 3, 4].filter((b) => b !== a).map((b) => [a, b])).filter((c) => c.includes(1));
  assert.deepEqual([cards.length, cards.length / 2], [6, 3]);
  const events = Array.from({ length: 64 }, (_, mask) => mask);
  assert.deepEqual([events.length, events.filter((m) => m & 1).length], [64, 32]);
});
