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
  // Content-driven features. forwardOnly: the screens exist in every course's code and are only
  // reachable through a menu entry that needs the flag, so only "flag on => screen present" is checked.
  theory: { forwardOnly: true, label: "TheoryPanel or a native lesson view", test: (src) => /<TheoryPanel\b/.test(src) || /tab === ["']lesson["']|tab:\s*["']lesson["']|mode === ["']lesson["']/.test(src) },
  formulas: { forwardOnly: true, label: "FormulaSheetPanel or a native formula reference", test: (src) => /<FormulaSheetPanel\b/.test(src) || /extractFormulaSections|formulaSections/.test(src) },
  examples: { forwardOnly: true, label: "ExamplesPanel or LessonView", test: (src) => /<ExamplesPanel\b/.test(src) },
  tools: { forwardOnly: true, label: "ToolsPanel or the course's own tool view", test: (src) => /<ToolsPanel\b/.test(src) || /MANIFEST\.tools\.find/.test(src) },
  // Shared WrittenExam, or the course's own exam view (MT201-203 render one for view.kind === "exam").
  exam: { label: "WrittenExam or a native exam view", test: (src) => /<WrittenExam\b/.test(src) || /kind:\s*["']exam["']|kind === ["']exam["']/.test(src) },
  // Period filter + weekly chart are part of the shared attempt-history panel.
  analyticsCharts: { label: "ActivityHistoryPanel (period filter and weekly chart)", test: (src) => /<ActivityHistoryPanel\b/.test(src) },
  periodFilters: { label: "ActivityHistoryPanel (period filter)", test: (src) => /<ActivityHistoryPanel\b/.test(src) },
  // Shared hook, or MT200's own autosave of written working.
  drafts: { label: "useQuestionDraft or a native draft autosave", test: (src) => /useQuestionDraft[<(]/.test(src) || /saveAnswer\(/.test(src) },
  // Shared panel, or the course's own native implementation (MT203's practice runner and dashboard).
  weakArea: { label: "WeakAreaPanel or a native weak-area mode", test: (src) => /<WeakAreaPanel\b/.test(src) || /mode:\s*["']weak["']/.test(src) },
  spacedRevision: { label: "RevisionPanel or a native revision mode", test: (src) => /<RevisionPanel\b/.test(src) || /mode:\s*["']revision["']/.test(src) },
  mastery: { label: "MasteryPanel or a native mastery view", test: (src) => /<MasteryPanel\b/.test(src) || /buildConceptMastery|moduleAgg\(/.test(src) },
};

// Known gaps (flag declared, shared UI not used yet). Each one is work still to do, not a pass.
// Empty now: every declared flag in every course is shown through the shared UI.
const KNOWN_GAPS = {};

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
    } else if (!declared && shown && !w.forwardOnly) {
      problems.push(`${key}: ${w.label} is shown but the manifest flag is OFF`);
    } else if (KNOWN_GAPS[key]) {
      problems.push(`${key}: listed as a known gap but it is now wired - remove it from KNOWN_GAPS`);
    }
  }
}

for (const m of HUB_COURSES) {
  if ((m.tools.length > 0) !== !!m.capabilities.tools) {
    problems.push(`${m.id}:tools: manifest.tools has ${m.tools.length} tool(s) but capabilities.tools is ${m.capabilities.tools}`);
  }
}

// Back / Forward: a course page that changes views with setView must record them in the browser
// history (useViewHistory), or the Back button leaves the whole page instead of the previous view.
for (const m of HUB_COURSES) {
  const src = sourceOf(m.route);
  if (/\bsetView\(/.test(src) && !/\buseViewHistory\(/.test(src)) {
    problems.push(`${m.id}: changes views with setView but never calls useViewHistory, so the browser Back button would leave the page`);
  }
}

for (const g of gaps) console.log(`known gap: ${g}`);
if (problems.length) {
  for (const p of problems) console.error(`FAIL ${p}`);
  process.exit(1);
}
console.log(`feature wiring: ${HUB_COURSES.length} courses consistent (${gaps.length} known gap${gaps.length === 1 ? "" : "s"})`);
