import test from "node:test";
import assert from "node:assert/strict";
import { extractReuseSection, parseExternalCandidateReceipts, verifyExternalReuseEvidence } from "./verify-reuse-evidence.mjs";

const sha = "0123456789abcdef0123456789abcdef01234567";
const identity = `example/project@${sha}`;
const block = (overrides = {}) => {
  const fields = {
    Artifact: `https://github.com/example/project/tree/${sha}`,
    Compatibility: `package.json — Node engine range; https://github.com/example/project/blob/${sha}/package.json`,
    Behavior: `src/retry.ts#retryRequest; https://github.com/example/project/blob/${sha}/src/retry.ts`,
    Corroboration: `test/retry.test.ts; https://github.com/example/project/blob/${sha}/test/retry.test.ts`,
    Rights: `MIT license terms; https://github.com/example/project/blob/${sha}/LICENSE`,
    ...overrides,
  };
  return [
    `### External candidate: ${identity}`,
    `- Status: selected`,
    ...Object.entries(fields).map(([key, value]) => `- ${key}: ${value}`),
  ].join("\n");
};
const section = (receipt) => `Decision: Borrow\n**External candidates:**\n${receipt}`;

function mockFetch({ missingPath } = {}) {
  const calls = [];
  const requests = [];
  const fetchImpl = async (url, options = {}) => {
    calls.push(String(url));
    requests.push({ url: String(url), headers: options.headers ?? {} });
    if (String(url).includes("/commits/")) {
      return { ok: true, status: 200, json: async () => ({ sha }) };
    }
    if (missingPath && String(url).endsWith(missingPath)) {
      return { ok: false, status: 404, text: async () => "" };
    }
    return { ok: true, status: 200, text: async () => "export function retryRequest() {}" };
  };
  return { fetchImpl, calls, requests };
}

test("accepts an explicit local-only decision without external network calls", async () => {
  const result = await verifyExternalReuseEvidence("Decision: Take\n**External candidates:** None — existing local code satisfies the requirement.");
  assert.equal(result.valid, true);
  assert.equal(result.checked, 0);
});

test("parses one candidate receipt and all five evidence fields", () => {
  const parsed = parseExternalCandidateReceipts(section(block()));
  assert.equal(parsed.candidates.length, 1);
  assert.equal(parsed.candidates[0].identity, identity);
  assert.deepEqual(Object.keys(parsed.candidates[0].fields).sort(), ["Artifact", "Behavior", "Compatibility", "Corroboration", "Rights"]);
});

test("fetches the pinned commit and manifest, implementation, test and license files", async () => {
  const mock = mockFetch();
  const result = await verifyExternalReuseEvidence(section(block()), { fetchImpl: mock.fetchImpl });
  assert.equal(result.valid, true);
  assert.equal(result.checked, 4);
  assert.equal(mock.calls.length, 5);
  assert.ok(mock.calls.some((url) => url.includes(`/commits/${sha}`)));
});

test("rejects mutable tags and branch names instead of treating them as immutable pins", async () => {
  const receipt = block().replace(identity, "example/project@main").replace(
    `https://github.com/example/project/tree/${sha}`,
    "https://github.com/example/project/tree/main",
  );
  const result = await verifyExternalReuseEvidence(section(receipt), { fetchImpl: mockFetch().fetchImpl });
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /40-character immutable commit SHA/);
});

test("rejects evidence files pinned to a different revision", async () => {
  const other = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";
  const receipt = block({
    Rights: `MIT license terms; https://github.com/example/project/blob/${other}/LICENSE`,
  });
  const result = await verifyExternalReuseEvidence(section(receipt), { fetchImpl: mockFetch().fetchImpl });
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /Rights must link to a file in the same repository at the same pinned commit/);
});

test("rejects an incomplete candidate receipt", async () => {
  const receipt = block({ Rights: "" });
  const result = await verifyExternalReuseEvidence(section(receipt), { fetchImpl: mockFetch().fetchImpl });
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /Rights must link/);
});

test("rejects source files that do not exist at the pinned revision", async () => {
  const mock = mockFetch({ missingPath: "/LICENSE" });
  const result = await verifyExternalReuseEvidence(section(block()), { fetchImpl: mock.fetchImpl });
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /Rights source file could not be fetched/);
});

test("does not allow more than three screened candidates", async () => {
  const receipt = [block(), block(), block(), block()].join("\n");
  const result = await verifyExternalReuseEvidence(section(receipt), { fetchImpl: mockFetch().fetchImpl });
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /at most 3 external candidates/);
});

test("keeps explicitly unverified candidates out of adoption decisions", async () => {
  const receipt = block().replace("- Status: selected", "- Status: unverified");
  const result = await verifyExternalReuseEvidence(section(receipt), { fetchImpl: mockFetch().fetchImpl });
  assert.equal(result.valid, true);
  assert.match(result.warnings.join("\n"), /explicitly unverified/);
  assert.equal(result.checked, 0);
});

test("rejects a local-only declaration that also includes external candidate receipts", async () => {
  const mixed = `Decision: Borrow\n**External candidates:** None — local-only\n${block()}`;
  const mock = mockFetch();
  const result = await verifyExternalReuseEvidence(mixed, { fetchImpl: mock.fetchImpl });
  assert.equal(result.valid, false);
  assert.equal(mock.calls.length, 0);
  assert.match(result.errors.join(" "), /local-only declaration cannot be combined/);
});

test("sends the GitHub token only to api.github.com, never to raw.githubusercontent.com", async () => {
  const mock = mockFetch();
  const result = await verifyExternalReuseEvidence(section(block()), { fetchImpl: mock.fetchImpl, token: "test-token" });
  assert.equal(result.valid, true);
  const apiRequest = mock.requests.find((request) => request.url.startsWith("https://api.github.com/"));
  assert.equal(apiRequest.headers.Authorization, "Bearer test-token");
  const rawRequests = mock.requests.filter((request) => request.url.startsWith("https://raw.githubusercontent.com/"));
  assert.equal(rawRequests.length, 4);
  assert.ok(rawRequests.every((request) => !request.headers.Authorization));
});


test("extracts the canonical Reuse Decision heading", () => {
  const body = "## Outcome\\nDone\\n\\n## Reuse Decision\\nDecision: Borrow\\n\\n## Validation\\nPassed";
  assert.equal(extractReuseSection(body), "Decision: Borrow");
});

test("accepts the documented Reuse Decision Record heading alias", () => {
  const body = "## Outcome\\nDone\\n\\n## Reuse decision record\\nDecision: Borrow\\nEvidence: Existing parser\\n\\n## Validation\\nPassed";
  assert.equal(extractReuseSection(body), "Decision: Borrow\\nEvidence: Existing parser");
});

test("does not match a longer unrelated reuse heading", () => {
  assert.equal(extractReuseSection("## Reuse Decision Summary\\nNot the evidence section"), null);
});
