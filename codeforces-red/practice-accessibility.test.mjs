import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const pages = ["index.html", "workspace.html"].map(name => ({
  name,
  html: readFileSync(new URL("./" + name, import.meta.url), "utf8")
}));

function tagsFor(html) {
  return [...html.matchAll(/<[a-z][^>]*>/gi)].map(match => match[0]);
}
function element(tags, id, page) {
  const matches = tags.filter(tag => new RegExp("\\bid=\"" + id + "\"").test(tag));
  assert.equal(matches.length, 1, page + ": expected exactly one element with id " + id);
  return matches[0];
}
for (const page of pages) {
  test(page.name + " exposes editor instructions and test results to assistive technology", () => {
    const tags = tagsFor(page.html);
    assert.ok(element(tags, "cf-practice-code", page.name).includes('aria-label="C++ solution editor"'));
    assert.ok(element(tags, "cf-practice-code", page.name).includes('aria-describedby="cf-practice-run-help"'));
    assert.match(element(tags, "cf-practice-run-help", page.name), /class="cf-practice-run-note"/);
    assert.match(page.html, /<h3 id="cf-practice-editor-title">Solution · C\+\+17<\/h3>/,
      "the editor heading must expose its language to assistive technology");
    assert.match(element(tags, "cf-practice-results", page.name), /role="region"/);
    assert.match(element(tags, "cf-practice-results", page.name), /aria-label="Test results"/);
    assert.match(page.html, /<aside class="cf-practice-editor-panel" aria-labelledby="cf-practice-editor-title">/);
  });
  test(page.name + " announces save, execution, and custom-test status changes", () => {
    const tags = tagsFor(page.html);
    for (const id of ["cf-practice-save-status", "cf-practice-run-status", "cf-practice-custom-status"]) {
      const tag = element(tags, id, page.name);
      assert.match(tag, /role="status"/, id + " must be a status region");
      assert.match(tag, /aria-live="polite"/, id + " must announce updates without interrupting the learner");
    }
    assert.match(element(tags, "cf-practice-draft-conflict", page.name), /role="alert"/,
      "a draft conflict requires an assertive announcement");
    assert.match(element(tags, "cf-practice-close", page.name), /aria-label=/,
      "the close action must have a stable accessible name");
    assert.match(page.html, /<button id="cf-practice-run"[^>]*>[^<]*Run sample tests<\/button>/,
      "the sample execution control's visible text must provide its accessible name");
  });
  test(page.name + " associates custom-test fields with their explanation", () => {
    const tags = tagsFor(page.html);
    assert.match(element(tags, "cf-practice-custom-help", page.name), /class="cf-practice-custom-note"/);
    for (const id of ["cf-practice-custom-label", "cf-practice-custom-input", "cf-practice-custom-expected"]) {
      assert.match(element(tags, id, page.name), /aria-describedby="cf-practice-custom-help"/);
    }
  });
}


test("offline library empty and unavailable states are valid list items", () => {
  const offlineSource = readFileSync(new URL("./codeforces-offline.js", import.meta.url), "utf8");
  assert.match(offlineSource, /<p role="listitem" class="cf-empty">No problems downloaded yet\./);
  assert.match(offlineSource, /<p role="listitem" class="cf-empty">Offline library unavailable:/);
});


test("Codeforces Solve here accessible name includes its visible label", () => {
  const rendererSource = readFileSync(new URL("./codeforces-problems.js", import.meta.url), "utf8");
  assert.match(rendererSource, /aria-label="Solve here: ' \+ esc\(p\.name\) \+ ' in Limitless"/);
});


test("problem explorer keeps its first view compact while preserving every filter", () => {
  const page = pages.find(item => item.name === "index.html");
  const tags = tagsFor(page.html);
  assert.match(page.html, /id="cf-search" type="search" placeholder="Problem name or ID"/);
  assert.match(element(tags, "cf-submission-status", "index.html"), /hidden/);
  assert.match(element(tags, "cf-sync-codeforces", "index.html"), /aria-label="Sync Codeforces submissions"/);
  assert.match(page.html, /<summary>Learning analytics<\/summary>/);
  assert.match(page.html, /data-cf-status-tab="noted"/);
  assert.match(element(tags, "cf-status-filter", "index.html"), /hidden/);
  for (const id of ["cf-category-filter", "cf-rating-min", "cf-rating-max", "cf-include-unrated", "cf-tag-filter", "cf-mistake-filter", "cf-sort"]) element(tags, id, "index.html");
  assert.match(element(tags, "cf-offline-bulk-toolbar", "index.html"), /hidden/);
  assert.doesNotMatch(page.html, /Within each rating bracket: Core/);
  assert.doesNotMatch(page.html, /Select problems on this page to download together/);
  assert.doesNotMatch(page.html, /Search the live catalogue, filter by rating/);
  assert.match(page.html, /Sync a linked Codeforces account to view history\./);
});
