import { appendFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const API_HEADERS = Object.freeze({
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
});

export function nextPageUrl(linkHeader) {
  if (typeof linkHeader !== "string" || !linkHeader.trim()) return null;
  const next = linkHeader.match(/<([^>]+)>\s*;\s*rel="?next"?/i);
  return next?.[1] ?? null;
}

export async function fetchAllPages(firstUrl, token, fetchImpl = fetch) {
  if (!firstUrl || !token) throw new Error("REST pagination requires a URL and repository token.");
  const items = [];
  const seenUrls = new Set();
  let url = firstUrl;
  while (url) {
    if (seenUrls.has(url)) throw new Error("GitHub REST pagination returned a repeated next-page URL.");
    seenUrls.add(url);
    if (seenUrls.size > 100) throw new Error("GitHub REST pagination exceeded the 100-page safety limit.");
    const response = await fetchImpl(url, { headers: { ...API_HEADERS, Authorization: `Bearer ${token}` } });
    if (!response.ok) {
      const detail = (await response.text()).slice(0, 500);
      throw new Error(`GitHub REST request failed (${response.status}) for ${url}: ${detail}`);
    }
    const page = await response.json();
    if (!Array.isArray(page)) throw new Error(`GitHub REST returned a non-array page for ${url}.`);
    items.push(...page);
    url = nextPageUrl(response.headers?.get?.("link"));
  }
  return items;
}

export function collectEligibleItems(issues, pullRequests, repository) {
  if (!repository) throw new Error("A repository name is required to classify backlog items.");
  const items = new Map();
  for (const issue of issues ?? []) {
    if (issue?.state !== "open" || issue.pull_request || !issue.node_id) continue;
    items.set(issue.node_id, { nodeId: issue.node_id, kind: "issue", number: issue.number, title: issue.title, url: issue.html_url });
  }
  for (const pullRequest of pullRequests ?? []) {
    if (pullRequest?.state !== "open" || !pullRequest.node_id) continue;
    if (pullRequest.head?.repo?.full_name !== repository) continue;
    items.set(pullRequest.node_id, { nodeId: pullRequest.node_id, kind: "pull_request", number: pullRequest.number, title: pullRequest.title, url: pullRequest.html_url });
  }
  return [...items.values()];
}

export function planMissingItems(candidates, existingNodeIds) {
  const existing = existingNodeIds instanceof Set ? existingNodeIds : new Set(existingNodeIds ?? []);
  const seen = new Set(existing);
  const missing = [];
  for (const candidate of candidates ?? []) {
    if (!candidate?.nodeId || seen.has(candidate.nodeId)) continue;
    seen.add(candidate.nodeId);
    missing.push(candidate);
  }
  return missing;
}

export async function loadExistingProjectNodeIds({ projectId, token, graphqlRequest }) {
  if (!projectId || !token || typeof graphqlRequest !== "function") throw new Error("Project item lookup is missing project ID, token or GraphQL client.");
  const query = `
    query ProjectBackfillItems($projectId: ID!, $cursor: String) {
      node(id: $projectId) {
        ... on ProjectV2 {
          items(first: 100, after: $cursor) {
            nodes { content { ... on Issue { id } ... on PullRequest { id } } }
            pageInfo { hasNextPage endCursor }
          }
        }
      }
    }
  `;
  const ids = new Set();
  let cursor = null;
  const cursors = new Set();
  do {
    const data = await graphqlRequest(token, query, { projectId, cursor });
    const connection = data.node?.items;
    if (!connection || !Array.isArray(connection.nodes) || !connection.pageInfo) throw new Error("GitHub Projects returned an incomplete item page.");
    for (const item of connection.nodes) if (item.content?.id) ids.add(item.content.id);
    if (!connection.pageInfo.hasNextPage) break;
    cursor = connection.pageInfo.endCursor;
    if (!cursor || cursors.has(cursor)) throw new Error("GitHub Projects pagination did not advance; refusing a partial backfill.");
    cursors.add(cursor);
  } while (cursor);
  return ids;
}

export async function addMissingProjectItems({ candidates, existingNodeIds, addItem }) {
  if (typeof addItem !== "function") throw new Error("A Project item add callback is required.");
  const missing = planMissingItems(candidates, existingNodeIds);
  let added = 0;
  let failure = null;
  for (const item of missing) {
    try {
      await addItem(item.nodeId);
      added += 1;
    } catch (error) {
      failure = { item, message: error.message };
      break;
    }
  }
  return { added, skipped: (candidates?.length ?? 0) - missing.length, planned: missing.length, failure };
}

async function graphql(token, query, variables, fetchImpl = fetch) {
  const response = await fetchImpl("https://api.github.com/graphql", {
    method: "POST",
    headers: { ...API_HEADERS, Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
  });
  const result = await response.json();
  if (!response.ok || result.errors?.length) {
    const details = (result.errors ?? []).map(error => error.message).join("; ");
    throw new Error(`GitHub Projects GraphQL request failed (${response.status}): ${details || "unknown error"}`);
  }
  return result.data;
}

export async function readProjectStatuses({ projectId, token, graphqlRequest, targetIssueNumbers, repository }) {
  if (!projectId || !token || typeof graphqlRequest !== "function" || !repository) {
    throw new Error("Project status readback requires project ID, token and GraphQL client.");
  }
  const targets = new Set((targetIssueNumbers ?? []).filter(Number.isInteger));
  const found = new Map();
  let cursor = null;
  const cursors = new Set();
  do {
    const query = `
      query ProjectStatusReadback($projectId: ID!, $cursor: String) {
        node(id: $projectId) {
          ... on ProjectV2 {
            items(first: 100, after: $cursor) {
              nodes {
                id
                content {
                  ... on Issue { __typename id number title url }
                  ... on PullRequest { __typename id number title url }
                }
                fieldValues(first: 100) {
                  nodes {
                    ... on ProjectV2ItemFieldSingleSelectValue {
                      name
                      field { ... on ProjectV2SingleSelectField { name } }
                    }
                  }
                }
              }
              pageInfo { hasNextPage endCursor }
            }
          }
        }
      }
    `;
    const data = await graphqlRequest(token, query, { projectId, cursor });
    const connection = data.node?.items;
    if (!connection || !Array.isArray(connection.nodes) || !connection.pageInfo) {
      throw new Error("GitHub Projects returned an incomplete status readback page.");
    }
    for (const item of connection.nodes) {
      const issue = item.content;
      if (issue?.__typename !== "Issue" || !targets.has(issue.number)) continue;
      if (issue.url !== `https://github.com/${repository}/issues/${issue.number}`) continue;
      const statusValue = item.fieldValues?.nodes?.find(value => value.field?.name === "Status");
      const entries = found.get(issue.number) ?? [];
      entries.push({
        number: issue.number,
        title: issue.title,
        url: issue.url,
        itemId: item.id,
        status: statusValue?.name ?? "(unset)",
      });
      found.set(issue.number, entries);
    }
    if (!connection.pageInfo.hasNextPage) break;
    cursor = connection.pageInfo.endCursor;
    if (!cursor || cursors.has(cursor)) {
      throw new Error("GitHub Projects status pagination did not advance; refusing a partial readback.");
    }
    cursors.add(cursor);
  } while (cursor);

  return [...targets].sort((a, b) => a - b).map(number => {
    const entries = found.get(number) ?? [];
    return {
      number,
      status: entries.length === 1 ? entries[0].status : entries.length === 0 ? "(not on project)" : "(duplicate cards)",
      cards: entries,
    };
  });
}

export async function reconcileEngineeringBacklog({ repository, owner, projectNumber = 1, repositoryToken, projectToken, fetchImpl = fetch }) {
  if (!repository || !owner || !repositoryToken || !projectToken) throw new Error("Backlog reconciliation requires repository, owner, repository token and Project token.");
  const api = `https://api.github.com/repos/${repository}`;
  const [issueResults, pullResults] = await Promise.all([
    fetchAllPages(`${api}/issues?state=open&per_page=100`, repositoryToken, fetchImpl),
    fetchAllPages(`${api}/pulls?state=open&per_page=100`, repositoryToken, fetchImpl),
  ]);
  const candidates = collectEligibleItems(issueResults, pullResults, repository);
  const projectQuery = `query BacklogProject($owner: String!, $number: Int!) { user(login: $owner) { projectV2(number: $number) { id title } } }`;
  const projectData = await graphql(projectToken, projectQuery, { owner, number: projectNumber }, fetchImpl);
  const project = projectData.user?.projectV2;
  if (!project?.id) throw new Error(`GitHub user project #${projectNumber} was not found for ${owner}.`);
  const graphqlRequest = (token, query, variables) => graphql(token, query, variables, fetchImpl);
  const existing = await loadExistingProjectNodeIds({ projectId: project.id, token: projectToken, graphqlRequest });
  const statusReadback = await readProjectStatuses({
    projectId: project.id,
    token: projectToken,
    graphqlRequest,
    targetIssueNumbers: [535, 418, 414, 394, 311],
    repository,
  });
  const addMutation = `mutation AddBacklogItem($projectId: ID!, $contentId: ID!) { addProjectV2ItemById(input: { projectId: $projectId, contentId: $contentId }) { item { id } } }`;
  const result = await addMissingProjectItems({
    candidates,
    existingNodeIds: existing,
    addItem: async contentId => {
      const data = await graphqlRequest(projectToken, addMutation, { projectId: project.id, contentId });
      if (!data.addProjectV2ItemById?.item?.id) throw new Error("GitHub did not confirm the Project item insertion.");
    },
  });
  return {
    projectTitle: project.title,
    issuesDiscovered: candidates.filter(item => item.kind === "issue").length,
    pullRequestsDiscovered: candidates.filter(item => item.kind === "pull_request").length,
    existingItems: result.skipped,
    plannedAdditions: result.planned,
    added: result.added,
    failure: result.failure,
    statusReadback,
  };
}

export function formatSummary(result) {
  const lines = [
    "## Engineering Backlog Project #1 reconciliation",
    "",
    `- Project: ${result.projectTitle}`,
    `- Eligible open issues: ${result.issuesDiscovered}`,
    `- Eligible same-repository open pull requests: ${result.pullRequestsDiscovered}`,
    `- Already present (preserved): ${result.existingItems}`,
    `- Newly added: ${result.added} of ${result.plannedAdditions}` ,
    "- Existing card fields and statuses were not modified.",
  ];
  if (Array.isArray(result.statusReadback)) {
    lines.push("", "### Historical status readback (read-only)", "", "| Issue | Status | Card count |", "|---:|---|---:|");
    for (const item of result.statusReadback) {
      lines.push(`| #${item.number} | ${item.status} | ${item.cards.length} |`);
    }
  }
  if (result.failure) lines.push(`- Failure: ${result.failure.message} (item #${result.failure.item.number})`);
  return lines.join("\n");
}

async function main() {
  const result = await reconcileEngineeringBacklog({
    repository: process.env.REPOSITORY,
    owner: process.env.PROJECT_OWNER,
    projectNumber: Number(process.env.PROJECT_NUMBER ?? 1),
    repositoryToken: process.env.REPOSITORY_TOKEN,
    projectToken: process.env.PROJECT_TOKEN,
  });
  const summary = formatSummary(result);
  console.log(summary);
  if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, summary + "\n");
  if (result.failure) {
    process.exitCode = 1;
    throw new Error(`Backfill stopped safely after ${result.added} successful additions: ${result.failure.message}`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
}