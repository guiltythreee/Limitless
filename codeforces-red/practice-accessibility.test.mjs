import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const tags = [...html.matchAll(/<[a-z][^>]*>/gi)].map(match => match[0]);

function element(id) {
  const matches = tags.filter(tag => new RegExp('\\bid="' + id + '"').test(tag));
  assert.equal(matches.length, 1, "Expected exactly one element with id " + id);
  return matches[0];
}

test("solution editor exposes its label and remote-execution disclosure", () => {
  assert.match(element("cf-practice-code"), /aria-label="C\\+\\+ solution editor"/);
  assert.match(element("cf-practice-code"), /aria-describedby="cf-practice-run-help"/);
  assert.match(element("cf-practice-run-help"), /class="cf-practice-run-note"/);
  assert.match(element("cf-practice-editor-title"), /Solution · C\\+\\+17/);
  assert.match(element("cf-practice-results"), /role="region"/);
  assert.match(element("cf-practice-results"), /aria-label="Test results"/);
  assert.match(
    html,
    /<aside class="cf-practice-editor-panel" aria-labelledby="cf-practice-editor-title">/
  );
});

test("custom-test fields expose the shared local-storage and remote-execution explanation", () => {
  assert.match(element("cf-practice-custom-help"), /class="cf-practice-custom-note"/);
  for (const id of [
    "cf-practice-custom-label",
    "cf-practice-custom-input",
    "cf-practice-custom-expected"
  ]) {
    assert.match(element(id), /aria-describedby="cf-practice-custom-help"/);
  }
});
