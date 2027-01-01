import assert from "node:assert/strict";
import { MODULES } from "../public/topics/data.mjs";
import { KEY, createStore } from "../public/topics/store.mjs";

const topics = MODULES.flatMap((module) => module.topics);
assert.equal(new Set(topics.map((t) => t.id)).size, topics.length);
for (const topic of topics) {
  assert.ok(topic.learn.length && topic.learn.every((e) => e[1].startsWith("https://")), topic.id);
  assert.ok((topic.backup ?? []).every((e) => e[1].startsWith("/metallurgy/")), topic.id);
  assert.ok(topic.level >= 1 && topic.level <= 5 && topic.stars >= 1 && topic.stars <= 3, topic.id);
}
// Ticks already saved on a device stay on the same subject.
assert.match(topics.find((t) => t.id === "mt251-4").title, /heat conduction/);
assert.match(topics.find((t) => t.id === "mt255-2").title, /TGA/);
assert.ok(topics.some((t) => t.must) && topics.every((t) => !t.must || t.id.startsWith("mt25")));
const data = { [KEY]: "{oops" };
const store = createStore({ getItem: (k) => data[k] ?? null, setItem: (k, v) => { data[k] = v; } });
assert.equal(store.set("t:x", true), false);
assert.equal(data[KEY], "{oops", "unreadable data is not overwritten");
console.log(`Metallurgy topic list: ${topics.length} topics.`);
