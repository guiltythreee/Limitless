import assert from "node:assert/strict";
import {
  buildCompletionOverview,
  readChecklistProgress,
  readExplicitCompletion,
} from "./home-learning-completion.mjs";

function storage(records = {}) {
  return {
    getItem(key) {
      return Object.hasOwn(records, key) ? records[key] : null;
    },
  };
}

const source = {
  type: "explicit-id-array",
  storageKey: "probability-progress",
  field: "completed",
  contentKind: "lesson",
  totalContent: 4,
};

assert.deepEqual(readExplicitCompletion(source, storage()), {
  status: "available", completed: 0, total: 4, remaining: 4, percent: 0,
});

const completion = readExplicitCompletion(source, storage({
  "probability-progress": JSON.stringify({ completed: ["lesson-a", "lesson-b", "lesson-a"] }),
}));
assert.deepEqual(completion, {
  status: "available", completed: 2, total: 4, remaining: 2, percent: 50,
});

assert.equal(readExplicitCompletion(source, storage({
  "probability-progress": JSON.stringify({ completed: "lesson-a" }),
})).status, "unavailable");
assert.equal(readExplicitCompletion(source, storage({
  "probability-progress": "{broken",
})).status, "unavailable");
assert.equal(readExplicitCompletion(null, storage()).status, "untracked");

const checklistSource = {
  title: "CP Learning Centre",
  href: "codeforces-red/#learning",
  storageKey: "cp-learning-centre",
  moduleIds: ["arrays", "binary-search"],
  checkpoints: ["concept", "cpp", "practice"],
};
const checklist = readChecklistProgress(checklistSource, storage({
  "cp-learning-centre": JSON.stringify({
    checks: {
      "arrays:concept": true,
      "arrays:cpp": true,
      "arrays:practice": true,
      "binary-search:concept": true,
    },
  }),
}));
assert.deepEqual(checklist, {
  status: "available",
  completedSteps: 4,
  totalSteps: 6,
  percent: 67,
  completedModules: 1,
  totalModules: 2,
  inProgressModules: 1,
  remainingModules: 0,
});

assert.equal(readChecklistProgress(checklistSource, storage({
  "cp-learning-centre": JSON.stringify({ checks: [] }),
})).status, "unavailable");

const overview = buildCompletionOverview([
  { id: "probability", title: "Probability", href: "probability/studies/", completion: source },
  { id: "metallurgy", title: "Metallurgy", href: "metallurgy/" },
], { cpLearningCentre: checklistSource }, storage({
  "probability-progress": JSON.stringify({ completed: ["lesson-a", "lesson-b"] }),
  "cp-learning-centre": JSON.stringify({ checks: {} }),
}));
assert.equal(overview.trackedCurricula, 1);
assert.equal(overview.availableCurricula, 1);
assert.equal(overview.completedLessons, 2);
assert.equal(overview.totalLessons, 4);
assert.equal(overview.overallPercent, 50);
assert.equal(overview.disciplines[1].progress.status, "untracked");
assert.equal(overview.checklist.status, "available");
assert.equal(overview.checklist.percent, 0);
assert.equal(buildCompletionOverview([], {}, storage()).overallPercent, null);

console.log("Learning Pulse completion projection checks passed.");
