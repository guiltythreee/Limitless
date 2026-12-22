import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { createSeededRandom } from "../scripts/test-codeforces-stress-support.mjs";

const source = readFileSync(new URL("./codeforces-stress-generators.js", import.meta.url), "utf8");
const window = {};
runInNewContext(source, { window, Array, Number, String, Set, Math, TypeError, RangeError, Object });
const generators = window.LimitlessCodeforcesStressGenerators;
assert.ok(generators, "structured stress generators expose their browser API");

function generate(spec, seed) {
  return generators.createInputGenerator(spec)({ randomInt: createSeededRandom(seed).int });
}

const arraySpec = { type: "array", minLength: 5, maxLength: 9, minValue: -4, maxValue: 4 };
const arrayA = generate(arraySpec, 100);
assert.equal(arrayA, generate(arraySpec, 100), "array generator is deterministic for the same seed");
const arrayLines = arrayA.trim().split("\n");
const arrayLength = Number(arrayLines[0]);
const arrayValues = arrayLines[1].split(" ").map(Number);
assert.ok(arrayLength >= 5 && arrayLength <= 9);
assert.equal(arrayValues.length, arrayLength);
assert.ok(arrayValues.every(value => value >= -4 && value <= 4));

const matrix = generate({
  type: "matrix", minRows: 3, maxRows: 3, minColumns: 4, maxColumns: 4,
  minValue: 0, maxValue: 9
}, 9).trim().split("\n");
assert.equal(matrix[0], "3 4");
assert.equal(matrix.length, 4);
assert.ok(matrix.slice(1).every(row => row.split(" ").length === 4));

const string = generate({
  type: "string", minLength: 40, maxLength: 40, alphabet: "abc", includeLength: true
}, 7).trim().split("\n");
assert.equal(string[0], "40");
assert.equal(string[1].length, 40);
assert.ok(Array.from(string[1]).every(character => "abc".includes(character)));

const tree = generate({ type: "tree", minVertices: 25, maxVertices: 25 }, 77).trim().split("\n");
assert.equal(Number(tree[0]), 25);
assert.equal(tree.length, 25, "a tree has exactly n-1 edges");
for (const line of tree.slice(1)) {
  const [parent, child] = line.split(" ").map(Number);
  assert.ok(parent >= 1 && parent < child && child <= 25, "tree edges form a rooted connected tree");
}

const graph = generate({
  type: "graph", minVertices: 12, maxVertices: 12, minEdges: 30, maxEdges: 30
}, 12).trim().split("\n");
assert.equal(graph[0], "12 30");
const undirectedEdges = graph.slice(1).map(line => line.split(" ").map(Number));
const undirectedKeys = undirectedEdges.map(([a, b]) => [Math.min(a, b), Math.max(a, b)].join(":"));
assert.equal(new Set(undirectedKeys).size, 30, "undirected graph edges are unique");
assert.ok(undirectedEdges.every(([a, b]) => a !== b && a >= 1 && b <= 12));

const directed = generate({
  type: "graph", minVertices: 5, maxVertices: 5, minEdges: 20, maxEdges: 20, directed: true, weighted: true,
  minWeight: -3, maxWeight: 3
}, 13).trim().split("\n");
assert.equal(directed[0], "5 20");
const directedEdges = directed.slice(1).map(line => line.split(" ").map(Number));
const directedKeys = directedEdges.map(([a, b]) => a + ":" + b);
assert.equal(new Set(directedKeys).size, 20, "directed graph arcs are unique");
assert.ok(directedEdges.every(([a, b, weight]) => a !== b && weight >= -3 && weight <= 3));

const dense = generate({
  type: "graph", minVertices: 4, maxVertices: 4, minEdges: 6, maxEdges: 6
}, 14).trim().split("\n");
assert.equal(dense.length, 7, "the generator supports a complete four-vertex graph");

assert.throws(() => generators.createInputGenerator({ type: "matrix", minRows: 101, maxRows: 101, minColumns: 100, maxColumns: 100 }),
  RangeError, "matrix cell budgets are enforced");
assert.throws(() => generators.createInputGenerator({ type: "string", alphabet: "a a" }),
  RangeError, "whitespace alphabets are rejected");
assert.throws(() => generators.createInputGenerator({ type: "unknown" }),
  TypeError, "unknown generator types are rejected");
assert.throws(() => generators.createInputGenerator({ type: "array", minLength: 10001, maxLength: 10001 }),
  RangeError, "array size is bounded");
assert.throws(() => generate({ type: "graph", minVertices: 2, maxVertices: 2, minEdges: 2, maxEdges: 2 }, 1),
  RangeError, "impossible graph edge counts are rejected");
assert.throws(() => generators.createInputGenerator({ type: "array" })({}),
  TypeError, "generators require the engine's seeded random integer source");

console.log("Codeforces structured stress generator contracts passed.");
