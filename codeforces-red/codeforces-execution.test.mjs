import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("./codeforces-execution.js", import.meta.url), "utf8");
test("no remote execution provider exists, so source code cannot leave the device", () => {
  const window = { CustomEvent: class {}, dispatchEvent: () => true };
  runInNewContext(source, { window });
  assert.equal(window.LimitlessCodeforcesExecution.getProviders().length, 0);
  assert.equal(window.LimitlessCodeforcesExecution.selectProvider({ language: "cpp17" }), null);
});
