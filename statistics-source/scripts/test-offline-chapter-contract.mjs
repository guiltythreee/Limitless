import assert from "node:assert/strict";
import test from "node:test";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { chapterSections, statisticsChapters } from "../app/content/chapters.ts";
import { parseStatisticsMcqSource } from "../app/content/question-bank.ts";

const root = process.cwd();
const contentRoot = path.join(root, "content", "chapters");
const markdownReader = readFileSync(path.join(root, "app", "content", "MarkdownReader.tsx"), "utf8");
const offlineRoute = readFileSync(path.join(root, "app", "chapters", "[chapter]", "offline", "page.tsx"), "utf8");
const chapterPage = readFileSync(path.join(root, "app", "chapters", "[chapter]", "page.tsx"), "utf8");
const studiesPage = readFileSync(path.join(root, "app", "studies", "page.tsx"), "utf8");
const standaloneHelper = readFileSync(path.resolve(root, "..", "shared", "offline", "standalone-export.js"), "utf8");
const readerCss = readFileSync(path.join(root, "app", "statistics-reader.css"), "utf8");
const practiceRoute = readFileSync(path.join(root, "app", "chapters", "[chapter]", "practice", "page.tsx"), "utf8");
const practiceComponent = readFileSync(path.join(root, "app", "practice", "StatisticsPractice.tsx"), "utf8");
const practiceStore = readFileSync(path.join(root, "app", "practice", "store.ts"), "utf8");
const questionBank = readFileSync(path.join(root, "app", "content", "question-bank.ts"), "utf8");

test("every chapter exports all available Markdown sections and answer reveals", () => {
  assert.equal(statisticsChapters.length, 5);
  let totalBytes = 0;
  for (const chapter of statisticsChapters) {
    const sections = chapterSections(chapter);
    assert.equal(sections.length, chapter.practice ? 5 : 3, chapter.id + " section count");
    let answerCount = 0;
    for (const section of sections) {
      const file = path.join(contentRoot, chapter.id + "-" + section.id + ".md");
      assert.ok(existsSync(file), "missing source section " + file);
      const source = readFileSync(file, "utf8");
      assert.ok(source.trim().length > 100, "empty or incomplete source section " + file);
      totalBytes += Buffer.byteLength(source);
      assert.doesNotMatch(source, /https?:\/\/|!\[[^\]]*\]\(/i,
        "chapter content must not introduce an unreviewed external URL or image: " + file);
      assert.doesNotMatch(source, /short[- ]answer/i,
        "the shipped Markdown content must not imply a short-answer grading contract: " + file);
      if (section.id.startsWith("mcq-")) {
        answerCount += (source.match(/^\*\*Answer:\s*.+\*\*/gim) || []).length;
      }
    }
    assert.equal(answerCount, chapter.practice ? 165 : 0,
      chapter.id + " should preserve all available MCQ answer/explanation blocks");
  }
  assert.ok(totalBytes < 1024 * 1024, "the five chapter sources should remain a compact, self-contained content set");
});

test("the authored Statistics MCQ banks parse into a complete, stable practice catalogue", () => {
  const ids = new Set();
  let total = 0;
  for (const chapter of statisticsChapters) {
    const mcqSections = chapterSections(chapter).filter(section => section.id.startsWith("mcq-"));
    if (!chapter.practice) {
      assert.equal(mcqSections.length, 0, chapter.id + " must not expose a question bank without a practice contract");
      continue;
    }
    assert.deepEqual(mcqSections.map(section => section.id), ["mcq-easy", "mcq-medium-hard"]);
    for (const section of mcqSections) {
      const source = readFileSync(path.join(contentRoot, chapter.id + "-" + section.id + ".md"), "utf8");
      const questions = parseStatisticsMcqSource(source, { chapterId: chapter.id, sectionId: section.id });
      assert.equal(questions.length, section.id === "mcq-easy" ? 100 : 65,
        chapter.id + "/" + section.id + " authored question count");
      for (const question of questions) {
        assert.ok(!ids.has(question.id), "question IDs remain unique across the Statistics curriculum: " + question.id);
        ids.add(question.id);
        assert.equal(question.chapterId, chapter.id);
        assert.equal(question.sectionId, section.id);
        assert.ok(question.promptMarkdown.length > 0, question.id + " has a prompt");
        assert.deepEqual(question.options.map(option => option.id), ["A", "B", "C", "D"], question.id + " has four canonical options");
        assert.ok(question.options.some(option => option.id === question.correctOptionId), question.id + " answer points to a real option");
        assert.ok(question.explanationMarkdown.startsWith("**Answer:"), question.id + " reveals the source-authored answer only after submission");
        assert.ok(["easy", "medium", "hard"].includes(question.difficulty));
      }
      total += questions.length;
    }
  }
  assert.equal(total, 660, "the four published practice chapters expose all 660 authored MCQs");
});

test("the MCQ parser fails closed instead of silently dropping malformed questions", () => {
  const source = readFileSync(path.join(contentRoot, "chapter-01-mcq-easy.md"), "utf8");
  assert.throws(
    () => parseStatisticsMcqSource(source.replace("- D.", "- E."), {
      chapterId: "chapter-01", sectionId: "mcq-easy",
    }),
    /expected exactly four options/,
    "an unrecognised option label must invalidate the bank rather than omit an option",
  );
  assert.throws(
    () => parseStatisticsMcqSource(source.replace("### E002 ·", "### E001 ·"), {
      chapterId: "chapter-01", sectionId: "mcq-easy",
    }),
    /duplicate question ID/,
    "duplicate authored IDs must fail the build",
  );
  assert.throws(
    () => parseStatisticsMcqSource(source.replace("**Why the others are wrong.**", "**Why the distractors are wrong.**"), {
      chapterId: "chapter-01", sectionId: "mcq-easy",
    }),
    /correct-answer and distractor rationales must both be present/,
    "missing source-authored rationale must fail the build",
  );
});

test("Statistics Studies presents one compact, learner-facing entry", () => {
  assert.match(studiesPage, /className="studies-landing statistics-studies-page"/);
  assert.match(studiesPage, /Describe data, quantify uncertainty, and build statistical estimates\./);
  assert.doesNotMatch(studiesPage, /Studies &amp; Disciplines/);
  assert.match(studiesPage, /Open Statistics workspace/);
  assert.match(readerCss, /statistics-studies-page \.studies-landing__hero/);
  assert.match(readerCss, /font-size: clamp\(2rem, 4vw, 2\.8rem\)/);
  assert.match(readerCss, /html\[data-theme="light"\] body\.study-neon \.statistics-studies-page \.studies-landing__hero h1/);
  assert.match(readerCss, /color: #172b43/);
  assert.match(readerCss, /html\[data-theme="light"\] body\.study-neon \.statistics-studies-page \.studies-landing__hero p/);
  assert.match(readerCss, /color: #425c75/);
  assert.match(readerCss, /background-image: linear-gradient\(120deg, #f2f7fc 0%, #f7f2ff 100%\)/);
});

test("chapter entry uses one compact primary action and keeps secondary tools progressive", () => {
  assert.match(chapterPage, /className="learner-navigation statistics-primary-action"/);
  assert.match(chapterPage, /aria-label="Start chapter"/);
  assert.match(chapterPage, /Practice and solutions/);
  assert.match(chapterPage, /Study offline/);
  assert.match(readerCss, /statistics-workspace > \.statistics-primary-action/);
  assert.match(readerCss, /font-size: clamp\(1\.65rem, 3\.4vw, 2\.5rem\)/);
});

test("interactive MCQ practice reuses the shared player and browser-only progress contract", () => {
  assert.match(chapterPage, /Practice all MCQs/);
  assert.match(practiceRoute, /filter\(chapter => chapter\.practice\)/);
  assert.match(practiceRoute, /parseStatisticsMcqSource/);
  assert.match(practiceRoute, /mcq-easy\.md/);
  assert.match(practiceRoute, /mcq-medium-hard\.md/);
  assert.match(practiceComponent, /createLearningPlayerSession/);
  assert.match(practiceComponent, /handleNextQuestionKey/);
  assert.match(practiceComponent, /handleQuestionShortcut/);
  assert.match(practiceComponent, /keyboardActionsRef/);
  assert.match(practiceComponent, /submitPlayerAnswer/);
  assert.match(practiceComponent, /<MarkdownReader source=\{option\.text\} revealAnswers=\{false\} \/>/,
    "answer options preserve the original Markdown formatting and math rendering");
  assert.match(practiceComponent, /statisticsPlayerAdapter/);
  assert.match(practiceComponent, /data-statistics-practice/);
  assert.match(practiceComponent, /selectReviewView/);
  assert.match(practiceComponent, /removeAttribute\("open"\)/);
  assert.match(practiceComponent, /attemptToRestore/,
    "mistakes and history rows pass the exact submitted attempt into the player");
  assert.match(practiceComponent, /phase: "review"/,
    "restored attempts open in answer-review phase");
  assert.match(practiceComponent, /submissions: \[\{/,
    "the shared player receives the restored submission for authoritative feedback");
  assert.match(practiceComponent, /function saveCurrentDraft/);
  assert.match(practiceComponent, /addEventListener\("pagehide"/);
  assert.match(practiceComponent, /visibilitychange/);
  assert.match(practiceComponent, /Questions/);
  assert.match(practiceComponent, /My mistakes/);
  assert.match(practiceComponent, /Bookmarked questions/);
  assert.match(practiceStore, /limitless\.statistics\.practice\.v1/);
  assert.match(practiceStore, /createStorageGuard/);
  assert.match(practiceStore, /reportStorageFailure/);
  assert.doesNotMatch(practiceStore, /supabase|fetch\s*\(/i,
    "Statistics practice progress stays local and does not introduce a hosted data path");
  assert.match(questionBank, /source of truth/);
  assert.match(readerCss, /\.statistics-practice-actions/);
  assert.match(readerCss, /\[data-learning-player\] \.statistics-practice-palette > \.statistics-practice-palette__items/);
  assert.match(readerCss, /flex: 1 1 0%/);
  assert.match(readerCss, /\[data-learning-player\] \.statistics-practice-palette/);
  assert.match(readerCss, /box-sizing: border-box/);
  assert.match(readerCss, /max-width: 100%/);
  assert.match(readerCss, /width: 0/);
});

test("the existing MarkdownReader answer-reveal behavior remains the export source of truth", () => {
  assert.match(markdownReader, /revealAnswers = true/);
  assert.match(markdownReader, /<details key=/);
  assert.match(markdownReader, /Show answer and explanation/);
  assert.match(offlineRoute, /<MarkdownReader source=\{section\.source\} \/>/);
  assert.match(offlineRoute, /chapterSections\(chapter\)/);
});

test("chapter export reuses the shared standalone packager without shipping the Next runtime", () => {
  assert.match(chapterPage, /Prepare a complete offline chapter/);
  assert.match(offlineRoute, /data-offline-export-button/);
  assert.match(offlineRoute, /data-offline-export-skip-scripts="true"/);
  assert.match(offlineRoute, /\/shared\/offline\/standalone-export\.js/);
  assert.match(standaloneHelper, /button\.dataset\.offlineExportSkipScripts === "true"/);
  assert.match(standaloneHelper, /clone\.querySelectorAll\("script, link\[rel~='preload'\], link\[rel~='modulepreload'\]"\)/);
  assert.match(standaloneHelper, /if \(skipScripts\) \{[\s\S]*?\} else \{[\s\S]*?inlineScripts/);
  assert.match(readerCss, /\.statistics-offline-controls/);
  assert.match(readerCss, /\.statistics-offline-cta/);
});


function installFakePracticeWindow(initial = {}, failWrites = 0) {
  const values = new Map(Object.entries(initial));
  const previousDescriptor = Object.getOwnPropertyDescriptor(globalThis, "window");
  const storage = {
    getItem(key) {
      return values.has(key) ? values.get(key) : null;
    },
    setItem(key, value) {
      if (failWrites > 0) {
        failWrites -= 1;
        throw new Error("synthetic quota failure");
      }
      values.set(key, String(value));
    },
  };
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    writable: true,
    value: { localStorage: storage },
  });
  return {
    getItem: key => values.get(key) ?? null,
    setRaw: (key, value) => values.set(key, value),
    restore() {
      if (previousDescriptor) Object.defineProperty(globalThis, "window", previousDescriptor);
      else delete globalThis.window;
    },
  };
}

const sampleStatisticsAttempt = {
  id: "test-attempt",
  questionId: "chapter-01:E001",
  optionId: "C",
  correct: true,
  elapsedMs: 1200,
  submittedAt: 1_800_000_000_000,
};

test("Statistics practice refuses to replace malformed saved progress during retry", async () => {
  const key = "limitless.statistics.practice.v1";
  const fake = installFakePracticeWindow({ [key]: "{not valid JSON" });
  try {
    const store = await import("../app/practice/store.ts?malformed-retry-regression");
    assert.equal(store.recordStatisticsPracticeAttempt(sampleStatisticsAttempt), false);
    assert.equal(store.retryStatisticsPracticeSave(), false,
      "retry must re-parse the saved record rather than enabling writes around the parser");
    assert.equal(fake.getItem(key), "{not valid JSON",
      "the corrupt record remains intact until the learner explicitly resolves it");
  } finally {
    fake.restore();
  }
});

test("Statistics practice retries a transient write only against the verified storage baseline", async () => {
  const key = "limitless.statistics.practice.v1";
  const fake = installFakePracticeWindow({}, 1);
  try {
    const store = await import("../app/practice/store.ts?transient-write-regression");
    assert.equal(store.recordStatisticsPracticeAttempt(sampleStatisticsAttempt), false,
      "the first synthetic write fails");
    assert.equal(fake.getItem(key), null, "a failed write must not publish a partial record");
    assert.equal(store.retryStatisticsPracticeSave(), true,
      "retry succeeds after the same record baseline remains available");
    const saved = JSON.parse(fake.getItem(key));
    assert.deepEqual(saved.attempts, [sampleStatisticsAttempt]);
  } finally {
    fake.restore();
  }
});

test("Statistics practice never overwrites a record changed by another tab", async () => {
  const key = "limitless.statistics.practice.v1";
  const fake = installFakePracticeWindow();
  try {
    const store = await import("../app/practice/store.ts?external-conflict-regression");
    assert.equal(store.recordStatisticsPracticeAttempt(sampleStatisticsAttempt), true);
    const otherTabRecord = JSON.stringify({
      attempts: [],
      bookmarks: ["chapter-01:E002"],
      drafts: {},
      externalTab: "newer",
    });
    fake.setRaw(key, otherTabRecord);
    assert.equal(store.recordStatisticsPracticeAttempt({
      ...sampleStatisticsAttempt,
      id: "stale-tab-attempt",
      questionId: "chapter-01:E003",
    }), false, "the stale tab is blocked when the record changes");
    assert.equal(store.retryStatisticsPracticeSave(), false, "a stale tab cannot retry over the newer record");
    assert.equal(fake.getItem(key), otherTabRecord,
      "the other tab's newer record remains untouched after conflict and retry");
  } finally {
    fake.restore();
  }
});

test("Statistics practice refuses to overwrite a newer cross-tab progress record", async () => {
  const key = "limitless.statistics.practice.v1";
  const fake = installFakePracticeWindow();
  try {
    const store = await import("../app/practice/store.ts?cross-tab-conflict-regression");
    assert.equal(store.recordStatisticsPracticeAttempt(sampleStatisticsAttempt), true);
    const externalRecord = JSON.stringify({
      attempts: [],
      bookmarks: ["chapter-01:E002"],
      drafts: {},
      updatedByOtherTab: true,
    });
    fake.setRaw(key, externalRecord);
    assert.equal(store.recordStatisticsPracticeAttempt({
      ...sampleStatisticsAttempt,
      id: "stale-tab-attempt",
      questionId: "chapter-01:E003",
    }), false, "the stale tab must report the conflicting write");
    assert.equal(store.retryStatisticsPracticeSave(), false,
      "retry must refuse to overwrite the newer tab's saved record");
    assert.equal(fake.getItem(key), externalRecord,
      "the newer cross-tab record remains byte-for-byte intact");
  } finally {
    fake.restore();
  }
});

test("Statistics practice preserves unknown root fields in an existing progress record", async () => {
  const key = "limitless.statistics.practice.v1";
  const initial = JSON.stringify({
    attempts: [],
    bookmarks: [],
    drafts: {},
    futureExtension: { retained: true },
  });
  const fake = installFakePracticeWindow({ [key]: initial });
  try {
    const store = await import("../app/practice/store.ts?extension-preservation-regression");
    assert.equal(store.recordStatisticsPracticeAttempt(sampleStatisticsAttempt), true);
    const saved = JSON.parse(fake.getItem(key));
    assert.deepEqual(saved.futureExtension, { retained: true });
    assert.deepEqual(saved.attempts, [sampleStatisticsAttempt]);
  } finally {
    fake.restore();
  }
});

