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
    assert.match(element(tags, "cf-practice-code", page.name), /aria-label="C\+\+ solution editor"/);
    assert.match(element(tags, "cf-practice-code", page.name), /aria-describedby="cf-practice-run-help"/);
    assert.match(element(tags, "cf-practice-run-help", page.name), /class="cf-practice-run-note"/);
    assert.match(element(tags, "cf-practice-editor-title", page.name), /Solution · C\+\+17/);
    assert.match(element(tags, "cf-practice-results", page.name), /role="region"/);
    assert.match(element(tags, "cf-practice-results", page.name), /aria-label="Test results"/);
    assert.match(
      page.html,
      /<aside class="cf-practice-editor-panel" aria-labelledby="cf-practice-editor-title">/
    );
  });

  test(page.name + " associates custom-test fields with their explanation", () => {
    const tags = tagsFor(page.html);
    assert.match(element(tags, "cf-practice-custom-help", page.name), /class="cf-practice-custom-note"/);
    for (const id of [
      "cf-practice-custom-label",
      "cf-practice-custom-input",
      "cf-practice-custom-expected"
    ]) {
      assert.match(element(tags, id, page.name), /aria-describedby="cf-practice-custom-help"/);
    }
  });
}
