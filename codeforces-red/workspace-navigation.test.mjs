import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const read = name => readFileSync(new URL(name, import.meta.url), "utf8");
test("contest and workspace pages have independent entry points", () => {
  const home = read("./index.html");
  assert.ok(home.includes('href="./virtual-contests.html"'));
  assert.ok(!home.includes('id="cf-vc-section"'));
  assert.ok(read("./virtual-contests.html").includes('id="cf-vc-section"'));
  const workspace = read("./workspace.html");
  assert.ok(workspace.includes('id="workspace-open-form"'));
  assert.ok(workspace.includes('id="cf-practice-workspace"'));
  assert.ok(read("./codeforces-problems.js").includes("workspace.html?problem="));
});
test("offline navigation returns each page's own cached shell", async () => {
  const handlers = new Map();
  const self = {
    location: { origin: "https://limitless.test" },
    addEventListener: (type, handler) => handlers.set(type, handler)
  };
  const caches = { match: async path => path };
  runInNewContext(read("./codeforces-offline-sw.js"), {
    self, caches, URL, Response, fetch: async () => { throw new Error("offline"); }
  });
  for (const [page, expected] of [
    ["/codeforces-red/", "/codeforces-red/index.html"],
    ["/codeforces-red/workspace.html?problem=1900A", "/codeforces-red/workspace.html"],
    ["/codeforces-red/virtual-contests.html", "/codeforces-red/virtual-contests.html"]
  ]) {
    let response;
    handlers.get("fetch")({
      request: { method: "GET", mode: "navigate", url: "https://limitless.test" + page },
      respondWith: promise => { response = promise; }
    });
    assert.equal(await response, expected);
  }
});
