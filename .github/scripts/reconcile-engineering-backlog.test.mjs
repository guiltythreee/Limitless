import test from "node:test";
import assert from "node:assert/strict";
import {
  addMissingProjectItems,
  collectEligibleItems,
  fetchAllPages,
  formatSummary,
  loadExistingProjectNodeIds,
  nextPageUrl,
  planMissingItems,
} from "./reconcile-engineering-backlog.mjs";

const repository = "guiltythreee/Limitless";
const issue = (number, nodeId = `ISSUE_${number}`) => ({ state: "open", number, node_id: nodeId, title: `Issue ${number}`, html_url: `https://github.com/${repository}/issues/${number}` });
const pull = (number, headRepo = repository, nodeId = `PR_${number}`) => ({ state: "open", number, node_id: nodeId, title: `PR ${number}`, html_url: `https://github.com/${repository}/pull/${number}`, head: { repo: { full_name: headRepo } } });

test("follows Link pagination and stops when no next page exists", async () => {
  const calls = [];
  const fetchImpl = async url => {
    calls.push(url);
    const page = calls.length === 1 ? [1, 2] : [3];
    const link = calls.length === 1 ? '<https://api.github.com/page2>; rel="next"' : null;
    return { ok: true, headers: { get: () => link }, json: async () => page };
  };
  assert.deepEqual(await fetchAllPages("https://api.github.com/page1", "token", fetchImpl), [1, 2, 3]);
  assert.deepEqual(calls, ["https://api.github.com/page1", "https://api.github.com/page2"]);
});

test("stops on partial REST failure rather than returning an incomplete inventory", async () => {
  let calls = 0;
  const fetchImpl = async () => {
    calls += 1;
    if (calls === 1) return { ok: true, headers: { get: () => '<https://api.github.com/page2>; rel="next"' }, json: async () => [1] };
    return { ok: false, status: 503, text: async () => "upstream unavailable" };
  };
  await assert.rejects(() => fetchAllPages("https://api.github.com/page1", "token", fetchImpl), /503/);
});

test("extracts only next links and ignores last/first/prev links", () => {
  assert.equal(nextPageUrl('<https://api.github.com/p2>; rel="next", <https://api.github.com/p9>; rel="last"'), "https://api.github.com/p2");
  assert.equal(nextPageUrl('<https://api.github.com/p1>; rel="first"'), null);
  assert.equal(nextPageUrl(null), null);
});

test("collects open issues and same-repository PRs, excluding issue endpoint PR duplicates and fork PRs", () => {
  const candidates = collectEligibleItems([issue(1), { ...issue(2), pull_request: { url: "https://api.github.com/pulls/2" } }, { ...issue(3), state: "closed" }], [pull(4), pull(5, "contributor/fork"), { ...pull(6), state: "closed" }], repository);
  assert.deepEqual(candidates.map(item => item.nodeId), ["ISSUE_1", "PR_4"]);
  assert.deepEqual(candidates.map(item => item.kind), ["issue", "pull_request"]);
});

test("deduplicates candidates and preserves existing project nodes", () => {
  const candidates = collectEligibleItems([issue(1), issue(2, "DUP")], [pull(3, repository, "DUP"), pull(4)], repository);
  const missing = planMissingItems(candidates, new Set(["ISSUE_1"]));
  assert.deepEqual(missing.map(item => item.nodeId), ["DUP", "PR_4"]);
});

test("reads every ProjectV2 item page before planning additions", async () => {
  const calls = [];
  const graphqlRequest = async (_token, _query, variables) => {
    calls.push(variables.cursor);
    if (!variables.cursor) return { node: { items: { nodes: [{ content: { id: "ISSUE_1" } }, { content: null }], pageInfo: { hasNextPage: true, endCursor: "cursor-2" } } } };
    return { node: { items: { nodes: [{ content: { id: "PR_2" } }], pageInfo: { hasNextPage: false, endCursor: null } } } };
  };
  const ids = await loadExistingProjectNodeIds({ projectId: "project", token: "token", graphqlRequest });
  assert.deepEqual([...ids].sort(), ["ISSUE_1", "PR_2"]);
  assert.deepEqual(calls, [null, "cursor-2"]);
});

test("fails closed when Project pagination does not advance", async () => {
  const graphqlRequest = async () => ({ node: { items: { nodes: [], pageInfo: { hasNextPage: true, endCursor: null } } } });
  await assert.rejects(() => loadExistingProjectNodeIds({ projectId: "project", token: "token", graphqlRequest }), /did not advance/);
});

test("adds only missing nodes, and stops with a visible partial failure", async () => {
  const candidates = [{ nodeId: "one", number: 1 }, { nodeId: "two", number: 2 }, { nodeId: "three", number: 3 }];
  const calls = [];
  const result = await addMissingProjectItems({
    candidates,
    existingNodeIds: new Set(["one"]),
    addItem: async id => { calls.push(id); if (id === "three") throw new Error("permission denied"); },
  });
  assert.deepEqual(calls, ["two", "three"]);
  assert.equal(result.added, 1);
  assert.equal(result.skipped, 1);
  assert.equal(result.planned, 2);
  assert.equal(result.failure.item.nodeId, "three");
});

test("reports counts and explicitly states that existing fields were preserved", () => {
  const summary = formatSummary({ projectTitle: "Limitless Engineering Backlog", issuesDiscovered: 10, pullRequestsDiscovered: 20, existingItems: 25, plannedAdditions: 5, added: 5, failure: null });
  assert.match(summary, /Newly added: 5 of 5/);
  assert.match(summary, /Existing card fields and statuses were not modified/);
});