import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { TOPICS, itemId, carryOver } from "./practice-list.mjs";

const ids = TOPICS.flatMap((topic) => topic.solve.map(([title]) => itemId(topic, title)));
assert.equal(new Set(ids).size, ids.length, "tick ids are unique");
for (const topic of TOPICS) {
  assert.ok(topic.learn.length && topic.solve.length && topic.why, topic.id);
  assert.equal(new Set(topic.solve.map((entry) => entry[1])).size, topic.solve.length, `${topic.id} repeats a link`);
  for (const [title, href, source] of [...topic.learn, ...topic.solve]) {
    assert.ok(title && source, `${topic.id}: ${href}`);
    if (href.startsWith("https://")) continue;
    const path = href.split(/[?#]/)[0];
    assert.ok(existsSync(new URL(path.endsWith("/") ? `${path}index.html` : path, import.meta.url)), href);
  }
}
console.log(`Practice list: ${TOPICS.length} topics, ${ids.length} problem links.`);
assert.ok(carryOver(["more-easy:Half Time"]).includes("more-probability:Half Time"), "old ticks follow a moved puzzle");
const links = TOPICS.flatMap((topic) => topic.solve.map((entry) => entry[1])).filter((href) => href.includes("brainstellar.com/puzzles/"));
assert.equal(new Set(links).size, links.length, "each puzzle is listed once");
