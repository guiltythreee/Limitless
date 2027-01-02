import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const elements = new Map();
function element(id = "") {
  return {
    id, value: "", textContent: "", href: "", children: [], listeners: {},
    classList: { add() {}, remove() {} },
    addEventListener(name, callback) { this.listeners[name] = callback; },
    append(...items) { this.children.push(...items); },
    replaceChildren(...items) { this.children = items; },
  };
}
const documentListeners = {};
const windowListeners = {};
const document = {
  getElementById(id) {
    if (!elements.has(id)) elements.set(id, element(id));
    return elements.get(id);
  },
  createElement: () => element(),
  createDocumentFragment: () => element("fragment"),
  addEventListener(name, callback) { documentListeners[name] = callback; },
};
const window = {
  addEventListener(name, callback) { windowListeners[name] = callback; },
  dispatchEvent() {},
};
const savedAccounts = { codeforcesHandle: "Unwonted_contriver", csesUserId: "386335" };
const localStorage = {
  getItem(key) { return key === "limitless.competition.linked-accounts.v1" ? JSON.stringify(savedAccounts) : null; },
  setItem() { throw new Error("The reconnect path must not rewrite saved account settings."); },
};
const parsedProfile = {
  querySelector(selector) { return selector === "h1" ? { textContent: "User 386335" } : null; },
  querySelectorAll(selector) {
    if (selector !== "tr") return [];
    return [{
      querySelectorAll() {
        return [{ textContent: "Submission count:" }, { textContent: "123" }];
      },
    }];
  },
};
class DOMParser {
  parseFromString() { return parsedProfile; }
}
let requests = 0;
const fetch = async (url, options) => {
  requests += 1;
  assert.equal(url, "/api/cses-profile/386335");
  assert.equal(options.credentials, "same-origin");
  assert.equal(options.headers.Accept, "text/html");
  assert.ok(options.signal instanceof AbortSignal, "CSES fetch must be cancellable and bounded");
  if (requests === 1) throw new TypeError("Failed to fetch");
  return {
    ok: true,
    async text() { return "<html><h1>User 386335</h1><table></table></html>"; },
  };
};
const source = readFileSync(new URL("./accounts.js", import.meta.url), "utf8");
runInNewContext(source, {
  document, window, localStorage, DOMParser, fetch,
  AbortController, AbortSignal, DOMException, setTimeout, clearTimeout,
  encodeURIComponent, Event,
});
assert.equal(typeof documentListeners.DOMContentLoaded, "function");
documentListeners.DOMContentLoaded();
await new Promise((resolve) => setTimeout(resolve, 0));
assert.equal(requests, 1, "initial CSES request should be attempted once");
assert.equal(elements.get("cses-link-state").textContent, "Profile saved · fetch unavailable");
assert.match(elements.get("cses-account-stats").children[0].textContent, /remains available|retry later/i);
assert.equal(typeof windowListeners.online, "function", "page must register a reconnect listener");

windowListeners.online();
for (let attempt = 0; attempt < 10 && elements.get("cses-link-state").textContent !== "Profile verified"; attempt += 1) {
  await new Promise((resolve) => setTimeout(resolve, 0));
}
assert.equal(requests, 2, "reconnect should issue exactly one new CSES request");
assert.equal(elements.get("cses-link-state").textContent, "Profile verified");
assert.equal(elements.get("cses-account-stats").children.length, 1);
assert.deepEqual(JSON.parse(localStorage.getItem("limitless.competition.linked-accounts.v1")), savedAccounts);
process.stdout.write("PASS CSES profile retries after reconnect without changing saved account settings\n");
