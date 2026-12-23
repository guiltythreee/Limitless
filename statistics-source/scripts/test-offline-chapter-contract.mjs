import assert from "node:assert/strict";
import test from "node:test";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { chapterSections, statisticsChapters } from "../app/content/chapters.ts";

const root = process.cwd();
const contentRoot = path.join(root, "content", "chapters");
const markdownReader = readFileSync(path.join(root, "app", "content", "MarkdownReader.tsx"), "utf8");
const offlineRoute = readFileSync(path.join(root, "app", "chapters", "[chapter]", "offline", "page.tsx"), "utf8");
const chapterPage = readFileSync(path.join(root, "app", "chapters", "[chapter]", "page.tsx"), "utf8");
const standaloneHelper = readFileSync(path.resolve(root, "..", "shared", "offline", "standalone-export.js"), "utf8");
const readerCss = readFileSync(path.join(root, "app", "statistics-reader.css"), "utf8");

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


test("statistics theory qualifies kurtosis shape claims and MLE asymptotics", () => {
  const kurtosis = readFileSync(path.join(contentRoot, "chapter-01-theory.md"), "utf8");
  assert.ok(kurtosis.includes("does **not** by itself guarantee a sharper central peak or heavier asymptotic tails"),
    "positive excess kurtosis must not be equated with a sharper peak or universally heavier tails");
  assert.ok(!kurtosis.includes("Positive excess kurtosis** means heavier tails and a sharper peak"),
    "the old overclaim must not return");

  const mle = readFileSync(path.join(contentRoot, "chapter-05-theory.md"), "utf8");
  assert.ok(mle.includes("not automatic for every model"),
    "MLE consistency and asymptotic properties must be qualified by assumptions");
  assert.ok(mle.includes("non-normal, n-scaled limiting error"),
    "the non-regular Uniform(0, theta) counterexample must remain explicit");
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
