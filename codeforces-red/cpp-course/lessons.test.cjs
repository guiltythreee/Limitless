"use strict";
// The checks must be solvable: a reference solution has to produce every expected output.
const assert = require("node:assert");
const { execFileSync } = require("node:child_process");
const { mkdtempSync, writeFileSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { join } = require("node:path");
const { project, normalise } = require("./lessons.js");

const solution = project.starter.replace("    // 1. Work out value, fee and total.\n    // 2. Print the three lines with two decimals.", [
  "    double value = price * quantity;",
  "    double fee = value * feePercent / 100;",
  "    std::cout << std::fixed << std::setprecision(2) << \"Value: \" << value << '\\n'",
  "              << \"Fee: \" << fee << '\\n' << \"Total: \" << value + fee << '\\n';"
].join("\n"));
const dir = mkdtempSync(join(tmpdir(), "cpp-course-"));
writeFileSync(join(dir, "a.cpp"), solution);
execFileSync("g++", ["-std=c++17", "-Wall", "-Werror", join(dir, "a.cpp"), "-o", join(dir, "a")]);
for (const test of project.cases) {
  assert.strictEqual(normalise(execFileSync(join(dir, "a"), { input: test.stdin, encoding: "utf8" })), test.expected, test.stdin);
}
console.log("C++ course checks are solvable.");
