import assert from "node:assert/strict";
import { PLAN_KEY, STEPS, setStepDone } from "./jane-street-plan.mjs";
import { CORE, currentTopic, readId, readProgress, setTick, solveId, topicStatus } from "./path.mjs";
import { PROBLEMS } from "./interview-problems.mjs";
import { QUANT_CURRICULUM } from "./curriculum.mjs";
import { lessons } from "../probability-source/app/content/index.ts";

const memory = (seed = {}) => ({ data: { ...seed }, getItem(k) { return k in this.data ? this.data[k] : null; }, setItem(k, v) { this.data[k] = String(v); } });

// Nothing from the earlier plan is left off the path, and every link leads to something.
const read = new Set(CORE.flatMap((topic) => [...topic.learn, ...(topic.backup ?? [])].map((entry) => entry[1])));
for (const step of STEPS) assert.ok(read.has(step.href), `not on the path: ${step.title}`);
for (const href of [...read, ...CORE.flatMap((topic) => [...topic.solve, ...(topic.backup ?? [])].map((entry) => entry[1]))]) {
  let match;
  if ((match = href.match(/probability\/\?lesson=([\w-]+)/))) assert.ok(lessons.some((l) => l.id === match[1]), href);
  if ((match = href.match(/^index\.html\?lesson=(\d+)#([\w-]+)/))) assert.ok(QUANT_CURRICULUM[match[2]]?.lessons[Number(match[1])], href);
  if ((match = href.match(/^interview\.html\?problem=([\w-]+)/))) assert.ok(PROBLEMS.some((p) => p.id === match[1]), href);
}

const store = memory();
assert.equal(currentTopic(readProgress(store).done).id, CORE[0].id);
setTick(store, "t:" + CORE[0].id, true);
assert.equal(currentTopic(readProgress(store).done).id, CORE[1].id, "finishing a topic moves to the next");
for (const entry of CORE[1].learn) setTick(store, readId(entry), true);
assert.equal(topicStatus(CORE[1], readProgress(store).done), "done");

// Outside material comes first; reading the Limitless backup instead still finishes the reading.
for (const topic of CORE) assert.ok((topic.backup ?? []).every((entry) => !entry[1].startsWith("https://")), topic.id);
const withBackup = CORE.find((topic) => topic.id === "symmetry");
assert.equal(topicStatus(withBackup, new Set([...withBackup.backup.map((e) => "r:" + e[1]), ...withBackup.solve.map(solveId)])), "done");

// Earlier records still count.
const counting = CORE.find((topic) => topic.id === "counting");
const step = STEPS.find((item) => item.id === "probability:counting");
const socks = counting.solve[0];
const old = memory({ "limitless.quant.practice-list.v1": JSON.stringify({ version: 1, done: ["counting:Pair of Socks"] }) });
setStepDone(old, step.id, true);
let progress = readProgress(old);
assert.ok(progress.done.has("r:" + step.href) && progress.done.has(solveId(socks)));
setTick(old, "r:" + step.href, false);
setTick(old, solveId(socks), false);
progress = readProgress(old);
assert.ok(!progress.done.has("r:" + step.href) && !progress.done.has(solveId(socks)), "unticking sticks");
const course = memory({ "hc3-progress-v3": JSON.stringify({ completed: ["sample-space"] }) });
assert.ok(readProgress(course).locked.has("r:../probability/?lesson=sample-space#study"));
const broken = memory({ [PLAN_KEY]: "{oops" });
assert.equal(setTick(broken, "t:x", true), false);
assert.equal(broken.data[PLAN_KEY], "{oops", "unreadable data is not overwritten");
console.log(`Study path: ${CORE.length} topics in order.`);
