import test from "node:test";
import assert from "node:assert/strict";
import {
  createStatisticsOfflineChapterHtml,
  STATISTICS_OFFLINE_CHAPTER_MAX_BYTES,
} from "./offline-export.mjs";

const sections = [
  { id: "theory", title: "Theory & concepts", html: "<div class=\"statistics-reader\"><h2>Descriptive statistics</h2><p>Mean <strong>and</strong> median.</p></div>" },
  { id: "mcq-easy", title: "Easy MCQs", html: "<div class=\"statistics-reader\"><details><summary>Show answer and explanation</summary><p>Answer: 2</p></details></div>" },
  { id: "mcq-medium-hard", title: "Medium and hard MCQs", html: "<div class=\"statistics-reader\"><div class=\"statistics-table\"><table><tbody><tr><td>Sample</td><td>Value</td></tr></tbody></table></div></div>" },
  { id: "problems", title: "Long problems", html: "<div class=\"statistics-reader\"><ol><li>Calculate the sample mean.</li></ol></div>" },
  { id: "problem-solutions", title: "Problem solutions", html: "<div class=\"statistics-reader\"><pre>Solution: 42</pre></div>" },
];

test("creates one self-contained chapter with all supplied sections and in-file navigation", () => {
  const html = createStatisticsOfflineChapterHtml({
    chapterId: "chapter-01",
    chapterTitle: "Descriptive Statistics",
    createdAt: "2026-12-22T00:00:00.000Z",
    sections,
  });
  for (const section of sections) {
    assert.ok(html.includes('id="section-' + section.id + '"'));
    assert.ok(html.includes('href="#section-' + section.id + '"'));
    assert.ok(html.includes(section.title.replace("&", "&amp;")));
  }
  assert.match(html, /Content-Security-Policy/);
  assert.match(html, /connect-src 'none'/);
  assert.match(html, /script-src 'none'/);
  assert.match(html, /<details>/);
  assert.match(html, /<table>/);
  assert.match(html, /<pre>/);
  assert.doesNotMatch(html, /<script\b|<iframe\b|localStorage|sessionStorage|supabase/i);
  assert.doesNotMatch(html, /<link\b|<img\b|https?:\/\//i);
});

test("escapes chapter and section titles before inserting them into the document", () => {
  const html = createStatisticsOfflineChapterHtml({
    chapterId: "chapter-01",
    chapterTitle: "<img src=x onerror=alert(1)>",
    createdAt: "2026-12-22T00:00:00.000Z",
    sections: [{ id: "theory", title: "<script>alert(1)</script>", html: "<p>Safe rendered content</p>" }],
  });
  assert.match(html, /&lt;img src=x onerror=alert\(1\)&gt;/);
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(html, /<img\b|<script\b/i);
});

test("rejects active content, event handlers and external resource references", () => {
  for (const html of [
    '<p>before<script>alert(1)</script></p>',
    '<div onclick="alert(1)">click</div>',
    '<img src="https://example.com/tracker.png">',
    '<a href="https://example.com/">external</a>',
  ]) {
    assert.throws(() => createStatisticsOfflineChapterHtml({
      chapterId: "chapter-01",
      chapterTitle: "Descriptive Statistics",
      sections: [{ id: "theory", title: "Theory", html }],
    }), /unsupported|event handler|external resource/i);
  }
});

test("rejects malformed, incomplete or oversized chapter packages", () => {
  assert.throws(() => createStatisticsOfflineChapterHtml({
    chapterId: "../chapter-01", chapterTitle: "Invalid", sections,
  }), /chapter ID/);
  assert.throws(() => createStatisticsOfflineChapterHtml({
    chapterId: "chapter-01", chapterTitle: "Empty", sections: [],
  }), /all of its published sections/);
  assert.throws(() => createStatisticsOfflineChapterHtml({
    chapterId: "chapter-01", chapterTitle: "Duplicate", sections: [sections[0], sections[0]],
  }), /duplicated/);
  assert.throws(() => createStatisticsOfflineChapterHtml({
    chapterId: "chapter-01", chapterTitle: "Oversized",
    sections: [{ id: "theory", title: "Theory", html: "<p>" + "x".repeat(STATISTICS_OFFLINE_CHAPTER_MAX_BYTES) + "</p>" }],
  }), /1.5 MB/);
});
