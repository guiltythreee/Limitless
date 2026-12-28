import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { PHASES, STEPS, PLAN_KEY, completedSteps, dailyTasks, nextStep, readPlan, setDailyDone, setStepDone } from "./jane-street-plan.mjs";
import { QUANT_CURRICULUM } from "./curriculum.mjs";
import { lessons } from "../probability-source/app/content/index.ts";
import { GUESSTIMATION_PUBLISHED_TOPICS } from "../guesstimation/published-topics.mjs";
import * as games from "../game-theory/curriculum-data.mjs";

const memory = (seed = {}) => ({ data: { ...seed }, getItem(k) { return k in this.data ? this.data[k] : null; }, setItem(k, v) { this.data[k] = String(v); } });

// Every step must lead to content that exists.
const gameIds = JSON.stringify(Object.values(games));
assert.equal(new Set(STEPS.map((s) => s.id)).size, STEPS.length, "step ids are unique");
for (const step of STEPS) {
  const [kind, a, b] = step.id.split(":");
  if (kind === "probability") assert.ok(lessons.some((l) => l.id === a), step.id);
  if (kind === "quant") assert.ok(QUANT_CURRICULUM[a]?.lessons[Number(b)], step.id);
  if (kind === "guess") assert.ok(GUESSTIMATION_PUBLISHED_TOPICS.some((t) => t.id === a), step.id);
  if (kind === "game") assert.ok(gameIds.includes(`"${a}"`), step.id);
}
for (let day = 4; day <= 10; day += 1) for (const task of dailyTasks(new Date(2027, 0, day))) {
  const path = task.href.split(/[?#]/)[0];
  assert.ok(existsSync(new URL(path.endsWith("/") ? `${path}index.html` : path, import.meta.url)), task.href);
}
assert.equal(PHASES.flatMap((p) => p.steps).length, STEPS.length);

const store = memory();
assert.equal(nextStep(completedSteps(store)).id, STEPS[0].id);
assert.equal(setStepDone(store, STEPS[0].id, true), true);
assert.equal(nextStep(completedSteps(store)).id, STEPS[1].id);
store.setItem("hc3-progress-v3", JSON.stringify({ completed: ["sample-space"] }));
assert.equal(nextStep(completedSteps(store)).id, "probability:counting", "probability course completion counts");
setDailyDone(store, "warmup", true, new Date(2027, 0, 4));
assert.deepEqual(readPlan(store).days["2027-01-04"], ["warmup"]);
const broken = memory({ [PLAN_KEY]: "{oops" });
assert.equal(setStepDone(broken, STEPS[0].id, true), false);
assert.equal(broken.data[PLAN_KEY], "{oops", "unreadable data is not overwritten");
console.log(`Jane Street plan: ${STEPS.length} steps, all linked content exists.`);
