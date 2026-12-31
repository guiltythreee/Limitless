import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { LEVELS, TOPICS, carryOver, problemId } from "./practice-list.mjs";

assert.equal(new Set(TOPICS.map((topic) => topic.id)).size, TOPICS.length, "topic ids are unique");
const problems = TOPICS.flatMap((topic) => [...topic.solve, ...(topic.backup ?? []).filter((e) => e[1].startsWith("interview.html"))]);
assert.equal(new Set(problems.map(problemId)).size, problems.length, "each problem is listed once");
for (const topic of TOPICS) {
  assert.ok(topic.level >= 1 && topic.level <= LEVELS.length && topic.stars >= 1 && topic.stars <= 3, topic.id);
  assert.ok(topic.learn.length || topic.solve.length, topic.id);
  for (const [title, href, source] of [...topic.learn, ...topic.solve, ...(topic.backup ?? [])]) {
    assert.ok(title && source, `${topic.id}: ${href}`);
    if (href.startsWith("https://")) continue;
    const path = href.split(/[?#]/)[0];
    assert.ok(existsSync(new URL(path.endsWith("/") ? `${path}index.html` : path, import.meta.url)), href);
  }
}
const socks = problems.find((entry) => entry[0] === "Pair of Socks");
assert.deepEqual(carryOver(["counting:Pair of Socks"]), [problemId(socks)], "earlier ticks follow the problem");
console.log(`Topic list: ${TOPICS.length} topics, ${problems.length} problems.`);
