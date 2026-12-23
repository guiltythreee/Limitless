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
const layout = readFileSync(path.join(root, "app", "layout.tsx"), "utf8");
const learnerExperienceCss = readFileSync(path.resolve(root, "..", "shared", "studies", "learner-experience.css"), "utf8");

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


test("Statistics reader and offline controls use the shared theme-aware learner roles", () => {
  assert.match(layout, /learner-experience\.css/);
  assert.match(readerCss, /color: var\(--le-cyan\)/);
  assert.match(readerCss, /border-left: 3px solid var\(--le-cyan\)/);
  assert.match(readerCss, /background: var\(--le-surface\)/);
  assert.match(readerCss, /background: var\(--le-active\)/);
  assert.match(readerCss, /color: var\(--le-ink\)/);
  assert.match(readerCss, /color: var\(--le-muted\)/);
  assert.doesNotMatch(readerCss, /#46b9cd|rgba\(10, 19, 38, \.62\)|var\(--study-neon-(?:line|cyan|muted|text)/);
});


function relativeLuminance(hex) {
  const channels = hex.slice(1).match(/.{2}/g).map((channel) => parseInt(channel, 16) / 255);
  const linear = channels.map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrastRatio(foreground, background) {
  const values = [relativeLuminance(foreground), relativeLuminance(background)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

test("shared learner text and focus roles meet contrast thresholds in both themes", () => {
  const roleValues = (role) => [...learnerExperienceCss.matchAll(
    new RegExp("--le-" + role + ":\\s*(#[0-9a-f]{6})", "gi"),
  )].map((match) => match[1]);
  const roles = {
    ink: roleValues("ink"),
    muted: roleValues("muted"),
    surface: roleValues("surface"),
    cyan: roleValues("cyan"),
  };
  for (const [name, values] of Object.entries(roles)) {
    assert.equal(values.length, 2, "expected dark and light values for --le-" + name);
  }
  for (const themeIndex of [0, 1]) {
    const surface = roles.surface[themeIndex];
    assert.ok(contrastRatio(roles.ink[themeIndex], surface) >= 4.5,
      "primary learner text must meet WCAG AA in " + (themeIndex ? "light" : "dark") + " theme");
    assert.ok(contrastRatio(roles.muted[themeIndex], surface) >= 4.5,
      "secondary learner text must meet WCAG AA in " + (themeIndex ? "light" : "dark") + " theme");
    assert.ok(contrastRatio(roles.cyan[themeIndex], surface) >= 3,
      "focus/accent role must meet non-text contrast in " + (themeIndex ? "light" : "dark") + " theme");
  }
});
