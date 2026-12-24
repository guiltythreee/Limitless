import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");

function scriptTags(source) {
  return [...source.matchAll(/<script\b[^>]*>/gi)].map(([tag]) => tag);
}

test("shared account UI waits for document.body before mounting", async () => {
  const auth = await readFile(new URL("../supabase/auth.js", import.meta.url), "utf8");
  assert.match(auth, /function mountAccountHost\(\)[\s\S]*?if \(!document\.body\)[\s\S]*?addEventListener\("DOMContentLoaded", mountAccountHost/);
  assert.match(auth, /function appendToBodyWhenReady\(element\)[\s\S]*?if \(document\.body\)[\s\S]*?document\.body\.append\(element\)[\s\S]*?addEventListener\("DOMContentLoaded"/);
  assert.match(auth, /appendToBodyWhenReady\(backdrop\)/);
  assert.doesNotMatch(auth, /document\.body\.append\(backdrop\)/, "the dialog must use the body-ready helper");
});

test("homepage application scripts are deferred", () => {
  const expected = [
    "hub-theme.js",
    "limitless.js",
    "studies-catalog.js",
    "home-dashboard.js",
    "site-search.js",
  ];
  for (const source of expected) {
    const tag = scriptTags(html).find((item) => item.includes(source));
    assert.ok(tag, `Missing homepage script: ${source}`);
    assert.match(tag, /\bdefer(?:\s|>|=)/i, `${source} must not block HTML parsing`);
  }
});

test("homepage Supabase runtime is deferred in dependency order", () => {
  const expected = [
    "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2",
    "./supabase/config.js",
    "./supabase/client.js",
    "./supabase/cloud-sync.js",
    "./supabase/auth.js",
  ];
  const tags = scriptTags(html);
  const positions = expected.map((source) => {
    const index = tags.findIndex((tag) => tag.includes(source));
    assert.notEqual(index, -1, `Missing account runtime script: ${source}`);
    assert.match(tags[index], /\bdefer(?:\s|>|=)/i, `${source} must not block HTML parsing`);
    return index;
  });
  assert.deepEqual(positions, [...positions].sort((a, b) => a - b), "Account runtime dependency order must remain unchanged");
});


test("secondary workspaces stay progressively disclosed without replacing the primary action", () => {
  assert.match(html, /<a class="primary-link" href="#continue-learning">Continue learning/);
  const disclosure = html.match(/<details class="home-more-workspaces">([\s\S]*?)<\/details>/);
  assert.ok(disclosure, "secondary workspaces must be inside a native disclosure");
  assert.match(disclosure[1], /class="competition-promo"/);
  assert.match(disclosure[1], /class="red-promo"/);
  assert.match(disclosure[1], /<a class="competition-promo" href="competition\/">[\s\S]*?Regional Qualification/);
  assert.match(disclosure[1], /<a class="red-promo" href="codeforces-red\/">[\s\S]*?Road to Codeforces Red/);
  assert.doesNotMatch(disclosure[1], /<a class="competition-promo"[^>]*aria-label=/);
  assert.doesNotMatch(disclosure[1], /<a class="red-promo"[^>]*aria-label=/);
  assert.doesNotMatch(html, /href="#learning-intelligence">Find your next step/);
});
