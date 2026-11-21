#!/usr/bin/env node
// Declared == shown. For every hub course, each feature flag must have its UI wired, and each
// shared feature panel must be backed by its flag. Known gaps are listed explicitly below, with
// a reason, so they stay visible and cannot grow.
// Run: node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --import ./scripts/ts-resolve-hook.mjs scripts/test-feature-wiring.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { HUB_COURSES } = await import("../app/courses/hub-courses.ts");

// flag -> the way its UI shows up in a course's source
const WIRING = {
  bookmarks: { label: "BookmarksPanel", test: (src) => /<BookmarksPanel\b/.test(src) },
  attemptHistory: { label: "ActivityHistoryPanel (history)", test: (src) => /<ActivityHistoryPanel\b/.test(src) },
  // The shared panel is used AND "mistakes" exists as a menu id / view kind / view value (MT203 passes view={view.kind}).
  mistakes: { label: "ActivityHistoryPanel for mistakes", test: (src) => /<ActivityHistoryPanel\b/.test(src) && /["']mistakes["']/.test(src) },
  goals: { label: "DailyGoalsPanel", test: (src) => /<DailyGoalsPanel\b/.test(src) },
};

// Known gaps (flag declared, shared UI not used yet). Each one is work for Batch 3, not a pass.
const KNOWN_GAPS = {
  "mt203:goals": "MT203 shows goals through its own dashboard.tsx, not the shared DailyGoalsPanel",
};

function sourceOf(route) {
  const dir = path.join(root, "app", route);
  const out = [];
  (function walk(d) {
    for (const n of fs.readdirSync(d)) {
      const p = path.join(d, n);
      if (fs.statSync(p).isDirectory()) walk(p);
      else if (/\.(tsx|ts)$/.test(n)) out.push(fs.readFileSync(p, "utf8"));
    }
  })(dir);
  return out.join("\n");
}

const problems = [];
const gaps = [];
for (const m of HUB_COURSES) {
  const src = sourceOf(m.route);
  for (const [flag, w] of Object.entries(WIRING)) {
    const declared = !!m.capabilities[flag];
    const shown = w.test(src);
    const key = `${m.id}:${flag}`;
    if (declared && !shown) {
      if (KNOWN_GAPS[key]) gaps.push(`${key} - ${KNOWN_GAPS[key]}`);
      else problems.push(`${key}: flag is ON but ${w.label} is not in app/${m.route}`);
    } else if (!declared && shown) {
      problems.push(`${key}: ${w.label} is shown but the manifest flag is OFF`);
    } else if (KNOWN_GAPS[key]) {
      problems.push(`${key}: listed as a known gap but it is now wired - remove it from KNOWN_GAPS`);
    }
  }
}

for (const g of gaps) console.log(`known gap: ${g}`);
if (problems.length) {
  for (const p of problems) console.error(`FAIL ${p}`);
  process.exit(1);
}
console.log(`feature wiring: ${HUB_COURSES.length} courses consistent (${gaps.length} known gap${gaps.length === 1 ? "" : "s"})`);
