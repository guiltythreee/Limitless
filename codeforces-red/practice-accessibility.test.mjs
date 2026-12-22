import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
function element(id) {
  const tags = [...html.matchAll(/<[a-z][^>]*>/gi)].map(match => match[0]);
  const matches = tags.filter(tag => tag.includes('id="' + id + '"'));
  assert.equal(matches.length, 1, "Expected one element with id " + id);
  return matches[0];
}

test("editor exposes its execution disclosure to assistive technology", () => {
  assert.match(element("cf-practice-code"), /aria-label="C\+\+ solution editor"/);
  assert.match(element("cf-practice-code"), /aria-describedby="cf-practice-run-help"/);
  assert.match(element("cf-practice-run-help"), /cf-practice-run-note/);
  assert.match(html, /aria-labelledby="cf-practice-editor-title"/);
  element("cf-practice-editor-title");
  assert.match(element("cf-practice-results"), /role="region".*aria-label="Test results"/);
});

test("custom test fields share the saved-test explanation", () => {
  element("cf-practice-custom-help");
  for (const id of ["cf-practice-custom-label", "cf-practice-custom-input", "cf-practice-custom-expected"]) {
    assert.match(element(id), /aria-describedby="cf-practice-custom-help"/);
  }
});
