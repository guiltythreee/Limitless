import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { LINKS } from "../public/topics/links.mjs";
import { PAPERS } from "../public/topics/papers.mjs";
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
// Every paper points at real topics, and anything asked in two or more years is a must-do.
for (const [code, list] of Object.entries(PAPERS)) {
  for (const paper of list) for (const n of paper[4]) assert.ok(topics.some((t) => t.id === `${code}-${n}`), `${code} ${paper[0]} ${n}`);
  for (const topic of topics.filter((t) => t.id.startsWith(code + "-"))) {
    const n = Number(topic.id.split("-")[1]);
    const years = new Set(list.filter((p) => p[2] && p[4].includes(n)).map((p) => p[2]));
    if (years.size >= 2) assert.ok(topic.must, `${topic.id} asked in ${[...years]}`);
  }
}
// Topic-specific links belong to real topics, and every MT251 topic has a video.
const ids = new Set(MODULES.flatMap((m) => m.topics.map((t) => t.id)));
for (const id of Object.keys(LINKS)) assert.ok(ids.has(id), id);
for (const t of [...MODULES[0].topics, ...MODULES[1].topics]) assert.ok(t.learn.some((e) => e[1].includes("youtube.com")), t.id);
// Every paper link opens a file that is really in the site.
for (const module of MODULES) {
  for (const [label, href] of [...module.papers, ...module.topics.flatMap((t) => t.asked ?? [])]) {
    assert.ok(existsSync(new URL(`../public/topics/${href}`, import.meta.url)), `${label}: ${href}`);
  }
}
const data = { [KEY]: "{oops" };
const store = createStore({ getItem: (k) => data[k] ?? null, setItem: (k, v) => { data[k] = v; } });
assert.equal(store.set("t:x", true), false);
assert.equal(data[KEY], "{oops", "unreadable data is not overwritten");
console.log(`Metallurgy topic list: ${topics.length} topics.`);
