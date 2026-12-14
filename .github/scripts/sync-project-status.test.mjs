import test from "node:test";
import assert from "node:assert/strict";
import {
  PROJECT_STATUSES,
  findStatusOption,
  parseStatusMarker,
  resolveStatusRequest,
} from "./sync-project-status.mjs";

const marker = (status) => `<!-- limitless-project-status:${status} -->`;
const owner = "guiltythreee";
const repository = "guiltythreee/Limitless";

test("accepts every existing Project #1 status without changing its spelling", () => {
  for (const status of PROJECT_STATUSES) {
    const body = `Existing issue description\n${marker(status)}`;
    assert.deepEqual(parseStatusMarker(body), {
      status,
      cleanBody: "Existing issue description",
    });
  }
});

test("removes only the temporary marker and its inserted line break", () => {
  const original = "First line\r\nSecond line\r\n";
  assert.deepEqual(parseStatusMarker(original + "\n" + marker("Todo")), {
    status: "Todo",
    cleanBody: original,
  });
});

test("supports an empty body", () => {
  assert.deepEqual(parseStatusMarker(marker("Backlog")), {
    status: "Backlog",
    cleanBody: "",
  });
});

test("returns null when there is no terminal status marker", () => {
  assert.equal(parseStatusMarker("No status request"), null);
  assert.equal(parseStatusMarker(`${marker("Todo")}\nMore text`), null);
});

test("rejects unknown status values instead of silently mapping them", () => {
  assert.throws(
    () => parseStatusMarker(marker("Doing")),
    /Unsupported Project #1 status "Doing"/,
  );
});

test("resolves an owner-authored issue edit", () => {
  const payload = {
    action: "edited",
    sender: { login: owner },
    repository: { full_name: repository },
    issue: {
      number: 433,
      node_id: "I_issue_433",
      body: `Sound feedback\n${marker("Todo")}`,
      html_url: "https://github.com/guiltythreee/Limitless/issues/433",
    },
  };

  assert.deepEqual(resolveStatusRequest(payload, "issues", owner, repository), {
    kind: "issue",
    number: 433,
    nodeId: "I_issue_433",
    status: "Todo",
    cleanBody: "Sound feedback",
    url: "https://github.com/guiltythreee/Limitless/issues/433",
  });
});

test("resolves an owner-authored same-repository pull request edit", () => {
  const payload = {
    action: "edited",
    sender: { login: owner },
    repository: { full_name: repository },
    pull_request: {
      number: 435,
      node_id: "PR_pull_435",
      body: marker("Blocked"),
      html_url: "https://github.com/guiltythreee/Limitless/pull/435",
      head: { repo: { full_name: repository } },
    },
  };

  assert.equal(
    resolveStatusRequest(payload, "pull_request", owner, repository).status,
    "Blocked",
  );
});

test("ignores non-owner edits, fork PRs, unrelated events and other repositories", () => {
  const base = {
    action: "edited",
    sender: { login: "someone-else" },
    repository: { full_name: repository },
    issue: { number: 1, node_id: "I_1", body: marker("Todo") },
  };

  assert.equal(resolveStatusRequest(base, "issues", owner, repository), null);
  assert.equal(
    resolveStatusRequest(
      { ...base, sender: { login: owner }, action: "opened" },
      "issues",
      owner,
      repository,
    ),
    null,
  );
  assert.equal(
    resolveStatusRequest(
      { ...base, sender: { login: owner }, repository: { full_name: "other/repo" } },
      "issues",
      owner,
      repository,
    ),
    null,
  );

  const forkPullRequest = {
    action: "edited",
    sender: { login: owner },
    repository: { full_name: repository },
    pull_request: {
      number: 2,
      node_id: "PR_2",
      body: marker("Todo"),
      head: { repo: { full_name: "contributor/fork" } },
    },
  };
  assert.equal(resolveStatusRequest(forkPullRequest, "pull_request", owner, repository), null);
});

test("matches Project status options without depending on display-name casing", () => {
  const options = [
    { id: "todo", name: "Todo" },
    { id: "progress", name: "In progress" },
    { id: "review", name: "In review" },
    { id: "blocked", name: "Blocked" },
  ];
  assert.equal(findStatusOption(options, "In Progress").id, "progress");
  assert.equal(findStatusOption(options, "In Review").id, "review");
  assert.equal(findStatusOption(options, "Todo").id, "todo");
});

test("does not guess an unavailable or ambiguous Project status option", () => {
  assert.equal(findStatusOption([{ id: "doing", name: "Doing" }], "In Progress"), null);
  assert.throws(
    () => findStatusOption([
      { id: "one", name: "In progress" },
      { id: "two", name: "IN PROGRESS" },
    ], "In Progress"),
    /multiple Status options matching/,
  );
});
