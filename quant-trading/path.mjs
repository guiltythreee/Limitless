// One study path over the topic list: what is ticked, and which topic is next.
import { MODULES, TOPICS, carryOver } from "./practice-list.mjs";
import { PLAN_KEY, STEPS, readPlan, setStepDone } from "./jane-street-plan.mjs";

const LIST_KEY = "limitless.quant.practice-list.v1";
const SET_KEY = "limitless.quant.interview-set.v1";
const COURSE_KEY = "hc3-progress-v3";

export const CORE = MODULES.filter((module) => !module.extra).flatMap((module) => module.topics);
export const readId = (entry) => "r:" + entry[1];
export const solveId = (entry) => "p:" + entry[1];
export const topicItems = (topic) => [...topic.learn.map(readId), ...topic.solve.map(solveId)];
// Backup is Limitless's own material: optional, but reading it instead still counts.
export const backupId = (entry) => (entry[1].startsWith("interview.html") ? solveId(entry) : readId(entry));
export function topicStatus(topic, done) {
  const has = (id) => done.has(id), backup = (topic.backup ?? []).map(backupId);
  const read = topic.learn.map(readId), solve = topic.solve.map(solveId);
  const readDone = read.every(has) || (backup.length > 0 && backup.every(has));
  if (has("t:" + topic.id) || (readDone && solve.every(has))) return "done";
  return [...read, ...solve, ...backup].some(has) ? "started" : "new";
}
export const currentTopic = (done) => CORE.find((topic) => topicStatus(topic, done) !== "done") ?? null;

function json(storage, key) { try { return JSON.parse(storage.getItem(key)); } catch { return undefined; } }

// Ticks from the plan, plus work already recorded elsewhere on Limitless.
// `locked` items come from another course's record and are changed there.
export function readProgress(storage) {
  const plan = readPlan(storage);
  const done = new Set(), locked = new Set();
  for (const id of plan.done) {
    const step = STEPS.find((item) => item.id === id);
    done.add(step ? "r:" + step.href : id);
  }
  const list = json(storage, LIST_KEY);
  if (list?.version === 1 && Array.isArray(list.done)) for (const id of carryOver(list.done)) done.add(id);
  const course = json(storage, COURSE_KEY)?.completed;
  if (Array.isArray(course)) for (const lesson of course) locked.add(`r:../probability/?lesson=${lesson}#study`);
  const results = json(storage, SET_KEY)?.results;
  if (results && typeof results === "object") for (const [id, outcome] of Object.entries(results)) if (outcome === "solved") locked.add(`p:interview.html?problem=${id}`);
  for (const id of locked) done.add(id);
  return { ok: plan.ok, done, locked };
}

export function setTick(storage, id, on) {
  if (on) return setStepDone(storage, id, true);
  const plan = readPlan(storage);
  if (!plan.ok) return false;
  // An earlier record of the same item has to be cleared too, or the tick comes back.
  const earlier = plan.done.filter((item) => item === id || STEPS.some((step) => step.id === item && "r:" + step.href === id));
  let ok = earlier.every((item) => setStepDone(storage, item, false));
  const list = json(storage, LIST_KEY);
  if (list?.version === 1 && Array.isArray(list.done)) {
    try { storage.setItem(LIST_KEY, JSON.stringify({ version: 1, done: carryOver(list.done).filter((item) => item !== id) })); } catch { ok = false; }
  }
  return ok;
}
export { PLAN_KEY, TOPICS };
