#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
const buildCommand = packageJson.scripts?.build ?? "";
assert.match(
  buildCommand,
  /node --experimental-strip-types --import \.\/scripts\/ts-resolve-hook\.mjs scripts\/build-search-index\.mjs/,
  "the post-Next search-index builder must use the existing TypeScript resolution hook",
);

// Import the exact application module that previously failed during Pagefind
// generation. This verifies the resolver contract rather than only matching a
// package.json string.
const papers = await import("../app/lib/mt200-papers.ts");
assert.equal(typeof papers.loadPaper, "function");
assert.equal(typeof papers.splitQuestions, "function");
assert.equal(papers.MT200_PAPERS.length, 4, "the four paper definitions remain available to the build-time import");

console.log("Metallurgy search-index build wiring: TypeScript resolver and MT200 paper module passed.");

// Keep this test focused on Node-side build-time resolution; Next.js owns browser bundling.
