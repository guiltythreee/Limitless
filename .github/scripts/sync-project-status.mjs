import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

export const PROJECT_STATUSES = Object.freeze([
  "Backlog",
  "Todo",
  "In Progress",
  "In Review",
  "Blocked",
  "Deferred",
  "Done",
]);

const STATUS_MARKER = /(?:\r?\n)?<!-- limitless-project-status:([^<>]+) -->$/;

export function parseStatusMarker(body) {
  const source = typeof body === "string" ? body : "";
  const match = source.match(STATUS_MARKER);
  if (!match) return null;

  const status = match[1];
  if (!PROJECT_STATUSES.includes(status)) {
    throw new Error(
      `Unsupported Project #1 status "${status}". Allowed values: ${PROJECT_STATUSES.join(", ")}.`,
    );
  }

  return {
    status,
    cleanBody: source.slice(0, source.length - match[0].length),
  };
}

export function findStatusOption(options, requestedStatus) {
  const normalize = (value) => String(value ?? "").trim().replace(/\s+/g, " ").toLowerCase();
  const requested = normalize(requestedStatus);
  const matches = (options ?? []).filter((option) => normalize(option.name) === requested);
  if (matches.length > 1) {
    throw new Error(`Project #1 has multiple Status options matching "${requestedStatus}": ${matches.map((option) => option.name).join(", ")}.`);
  }
  return matches[0] ?? null;
}

export function resolveStatusRequest(payload, eventName, owner, repository) {
  if (!payload || payload.sender?.login !== owner) return null;
  if (payload.repository?.full_name !== repository) return null;

  let content;
  let kind;

  if (eventName === "issues" && payload.action === "edited") {
    content = payload.issue;
    kind = "issue";
  } else if (eventName === "pull_request" && payload.action === "edited") {
    content = payload.pull_request;
    kind = "pull_request";
    if (content?.head?.repo?.full_name !== repository) return null;
  } else {
    return null;
  }

  if (!Number.isInteger(content?.number) || !content?.node_id) return null;
  const request = parseStatusMarker(content.body);
  if (!request) return null;

  return {
    kind,
    number: content.number,
    nodeId: content.node_id,
    status: request.status,
    cleanBody: request.cleanBody,
    url: content.html_url,
  };
}

async function graphql(token, query, variables) {
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables }),
  });

  const result = await response.json();
  if (!response.ok || result.errors?.length) {
    const details = (result.errors ?? []).map((item) => item.message).join("; ");
    throw new Error(`GitHub Projects GraphQL request failed (${response.status}): ${details || "unknown error"}`);
  }
  return result.data;
}

async function getProject(token, owner, number) {
  const query = `
    query ProjectStatusConfiguration($owner: String!, $number: Int!) {
      user(login: $owner) {
        projectV2(number: $number) {
          id
          title
          fields(first: 100) {
            nodes {
              __typename
              ... on ProjectV2Field { id name }
              ... on ProjectV2SingleSelectField {
                id
                name
                options { id name }
              }
            }
          }
        }
      }
    }
  `;
  const data = await graphql(token, query, { owner, number });
  const project = data.user?.projectV2;
  if (!project) throw new Error(`GitHub user project #${number} was not found for ${owner}.`);

  const statusField = project.fields.nodes.find(
    (field) => field.__typename === "ProjectV2SingleSelectField" && field.name === "Status",
  );
  if (!statusField) throw new Error('Project #1 is missing its single-select "Status" field.');

  return { project, statusField };
}

async function findProjectItem(token, projectId, contentNodeId) {
  const query = `
    query ProjectItems($projectId: ID!, $cursor: String) {
      node(id: $projectId) {
        ... on ProjectV2 {
          items(first: 100, after: $cursor) {
            nodes {
              id
              content {
                ... on Issue { id }
                ... on PullRequest { id }
              }
            }
            pageInfo { hasNextPage endCursor }
          }
        }
      }
    }
  `;

  let cursor = null;
  do {
    const data = await graphql(token, query, { projectId, cursor });
    const connection = data.node?.items;
    if (!connection) throw new Error("Could not read the Project #1 item list.");

    const existing = connection.nodes.find((item) => item.content?.id === contentNodeId);
    if (existing) return existing.id;

    cursor = connection.pageInfo.hasNextPage ? connection.pageInfo.endCursor : null;
  } while (cursor);

  return null;
}

async function ensureProjectItem(token, projectId, contentNodeId) {
  const existingItemId = await findProjectItem(token, projectId, contentNodeId);
  if (existingItemId) return existingItemId;

  const mutation = `
    mutation AddProjectItem($projectId: ID!, $contentId: ID!) {
      addProjectV2ItemById(input: { projectId: $projectId, contentId: $contentId }) {
        item { id }
      }
    }
  `;
  const data = await graphql(token, mutation, { projectId, contentId: contentNodeId });
  const itemId = data.addProjectV2ItemById?.item?.id;
  if (!itemId) throw new Error("GitHub did not return the newly added Project #1 item.");
  return itemId;
}

async function setProjectStatus(token, projectId, itemId, fieldId, optionId) {
  const mutation = `
    mutation SetProjectItemStatus(
      $projectId: ID!,
      $itemId: ID!,
      $fieldId: ID!,
      $optionId: String!
    ) {
      updateProjectV2ItemFieldValue(input: {
        projectId: $projectId,
        itemId: $itemId,
        fieldId: $fieldId,
        value: { singleSelectOptionId: $optionId }
      }) {
        projectV2Item { id }
      }
    }
  `;
  const data = await graphql(token, mutation, { projectId, itemId, fieldId, optionId });
  if (!data.updateProjectV2ItemFieldValue?.projectV2Item?.id) {
    throw new Error("GitHub did not confirm the Project #1 status update.");
  }
}

async function removeMarkerFromContent(token, repository, number, cleanBody) {
  const response = await fetch(
    `https://api.github.com/repos/${repository}/issues/${number}`,
    {
      method: "PATCH",
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "X-GitHub-Api-Version": "2022-11-28",
      },
      body: JSON.stringify({ body: cleanBody }),
    },
  );

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Project status was updated, but the temporary request marker could not be removed (${response.status}): ${details.slice(0, 500)}`);
  }
}

export async function applyStatusRequest({
  request,
  projectToken,
  repositoryToken,
  owner,
  projectNumber = 1,
  repository,
}) {
  if (!request) return { skipped: true };
  if (!projectToken || !repositoryToken || !owner || !repository) {
    throw new Error("Project status sync is missing one or more required credentials or repository settings.");
  }

  const { project, statusField } = await getProject(projectToken, owner, projectNumber);
  const option = findStatusOption(statusField.options, request.status);
  if (!option) {
    const available = statusField.options.map((item) => item.name).join(", ");
    throw new Error(`Project #${projectNumber} Status field has no option matching "${request.status}". Available options: ${available || "(none)"}.`);
  }

  const itemId = await ensureProjectItem(projectToken, project.id, request.nodeId);
  await setProjectStatus(projectToken, project.id, itemId, statusField.id, option.id);
  await removeMarkerFromContent(repositoryToken, repository, request.number, request.cleanBody);

  return { skipped: false, projectTitle: project.title, itemId, status: request.status };
}

async function main() {
  const eventPath = process.env.GITHUB_EVENT_PATH;
  if (!eventPath) throw new Error("GITHUB_EVENT_PATH is required.");

  const payload = JSON.parse(await readFile(eventPath, "utf8"));
  const owner = process.env.PROJECT_OWNER;
  const repository = process.env.REPOSITORY;
  const eventName = process.env.GITHUB_EVENT_NAME;
  const request = resolveStatusRequest(payload, eventName, owner, repository);

  if (!request) {
    console.log("No owner-authored Project #1 status request was found; nothing to update.");
    return;
  }

  const result = await applyStatusRequest({
    request,
    projectToken: process.env.PROJECT_TOKEN,
    repositoryToken: process.env.REPOSITORY_TOKEN,
    owner,
    projectNumber: Number(process.env.PROJECT_NUMBER ?? 1),
    repository,
  });

  console.log(`Project #${process.env.PROJECT_NUMBER ?? 1}: set ${request.status} for ${request.kind} #${request.number} (${result.itemId}).`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
