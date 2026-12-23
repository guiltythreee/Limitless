import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { appendFile, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

function hash(value) {
  return createHash("sha256").update(String(value ?? "")).digest("hex");
}
function signature(document) {
  return JSON.stringify({
    title: document.title, url: document.url, category: document.category,
    source: document.source, sourceGroup: document.sourceGroup, kind: document.kind,
    topics: document.topics, contentHash: hash(document.content),
  });
}
function countBy(documents, field) {
  const counts = new Map();
  for (const document of documents) {
    const key = document[field] || "(unclassified)";
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return Object.fromEntries([...counts].sort(([a], [b]) => a.localeCompare(b)));
}
function relationshipEdges(graph) {
  const edges = new Map();
  for (const node of graph?.documents || []) {
    for (const related of node.related || []) {
      edges.set(node.id + "->" + related.id, {
        from: node.id, to: related.id, crossDiscipline: Boolean(related.crossDiscipline),
        topics: related.topicLabels || [],
      });
    }
  }
  return edges;
}

export function compareContentArtifacts(baseRegistry, headRegistry, baseGraph, headGraph) {
  const baseDocuments = baseRegistry.documents || [];
  const headDocuments = headRegistry.documents || [];
  const baseById = new Map(baseDocuments.map((document) => [document.id, document]));
  const headById = new Map(headDocuments.map((document) => [document.id, document]));
  const added = headDocuments.filter((document) => !baseById.has(document.id));
  const removed = baseDocuments.filter((document) => !headById.has(document.id));
  const modified = headDocuments.filter((document) => {
    const prior = baseById.get(document.id);
    return prior && signature(prior) !== signature(document);
  });
  const baseEdges = relationshipEdges(baseGraph);
  const headEdges = relationshipEdges(headGraph);
  const edgeKey = (edge) => edge.from + "->" + edge.to;
  const edgeSignature = (edge) => JSON.stringify({
    crossDiscipline: edge.crossDiscipline,
    topics: [...edge.topics].sort(),
  });
  const addedEdges = [...headEdges.values()].filter((edge) => !baseEdges.has(edgeKey(edge)));
  const removedEdges = [...baseEdges.values()].filter((edge) => !headEdges.has(edgeKey(edge)));
  const modifiedEdges = [...headEdges.values()].filter((edge) => {
    const prior = baseEdges.get(edgeKey(edge));
    return prior && edgeSignature(prior) !== edgeSignature(edge);
  });

  return {
    documents: {
      base: baseDocuments.length, head: headDocuments.length,
      added: added.length, removed: removed.length, modified: modified.length,
      addedByCategory: countBy(added, "category"),
      removedByCategory: countBy(removed, "category"),
      modifiedByCategory: countBy(modified, "category"),
      addedBySourceGroup: countBy(added, "sourceGroup"),
      removedBySourceGroup: countBy(removed, "sourceGroup"),
      modifiedBySourceGroup: countBy(modified, "sourceGroup"),
    },
    relationships: {
      baseDirectedEdges: baseEdges.size, headDirectedEdges: headEdges.size,
      addedDirectedEdges: addedEdges.length, removedDirectedEdges: removedEdges.length,
      modifiedDirectedEdges: modifiedEdges.length,
      addedCrossDisciplineEdges: addedEdges.filter((edge) => edge.crossDiscipline).length,
      removedCrossDisciplineEdges: removedEdges.filter((edge) => edge.crossDiscipline).length,
      modifiedCrossDisciplineEdges: modifiedEdges.filter((edge) => edge.crossDiscipline).length,
      modifiedTopicLabelEdges: modifiedEdges.filter((edge) => {
        const prior = baseEdges.get(edgeKey(edge));
        return JSON.stringify([...prior.topics].sort()) !== JSON.stringify([...edge.topics].sort());
      }).length,
    },
    examples: {
      added: added.slice(0, 12).map((item) => ({ id: item.id, title: item.title, category: item.category, source: item.source })),
      removed: removed.slice(0, 12).map((item) => ({ id: item.id, title: item.title, category: item.category, source: item.source })),
      modified: modified.slice(0, 12).map((item) => ({ id: item.id, title: item.title, category: item.category, source: item.source })),
      addedRelationships: addedEdges.slice(0, 12),
      removedRelationships: removedEdges.slice(0, 12),
      modifiedRelationships: modifiedEdges.slice(0, 12),
    },
  };
}

export function mapChangedPaths(changes, config) {
  const adapters = [...(config.sources || [])].sort((a, b) => (b.root || "").length - (a.root || "").length);
  const categoryRules = [...(config.html?.categoryRules || [])].sort((a, b) => b.prefix.length - a.prefix.length);
  return changes.map((change) => {
    const path = change.path;
    const adapter = adapters.find((item) => {
      if (item.sourceFile === path || item.topicsFile === path || item.resourcesFile === path
        || item.graphFile === path || item.searchAdapterFile === path) return true;
      return item.root && (path === item.root || path.startsWith(item.root.replace(/\/$/, "") + "/"));
    });
    if (adapter) return { ...change, owner: adapter.id, category: adapter.category || null };
    if (path === "content-engine.config.json") return { ...change, owner: "content-engine-configuration", category: null };
    if (path.startsWith("shared/studies/academic-taxonomy")) {
      return { ...change, owner: "academic-taxonomy", category: "Academic registry" };
    }
    if (path.startsWith("shared/studies/registrations") || path.startsWith("shared/studies/registry")) {
      return { ...change, owner: "studies-registrations", category: "Academic registry" };
    }
    if (/\.html?$/i.test(path)) {
      const rule = categoryRules.find((item) => path.startsWith(item.prefix));
      return { ...change, owner: "published-html", category: rule?.category || null };
    }
    return { ...change, owner: "unmapped", category: null };
  });
}

function markdownTable(entries) {
  const rows = Object.entries(entries || {}).sort(([a], [b]) => a.localeCompare(b));
  return rows.length ? rows.map(([key, value]) => "| " + key + " | " + value + " |").join("\n") : "| None | 0 |";
}
function summarizeMarkdown(report) {
  const d = report.coverage.documents;
  const r = report.coverage.relationships;
  const groups = [...new Set([
    ...Object.keys(d.addedBySourceGroup), ...Object.keys(d.removedBySourceGroup), ...Object.keys(d.modifiedBySourceGroup),
  ])].sort();
  const categories = [...new Set([
    ...Object.keys(d.addedByCategory), ...Object.keys(d.removedByCategory), ...Object.keys(d.modifiedByCategory),
  ])].sort();
  const groupRows = groups.length ? groups.map((name) => "| " + name + " | " + (d.addedBySourceGroup[name] || 0)
    + " | " + (d.removedBySourceGroup[name] || 0) + " | " + (d.modifiedBySourceGroup[name] || 0) + " |").join("\n")
    : "| None | 0 | 0 | 0 |";
  const categoryRows = categories.length ? categories.map((name) => "| " + name + " | " + (d.addedByCategory[name] || 0)
    + " | " + (d.removedByCategory[name] || 0) + " | " + (d.modifiedByCategory[name] || 0) + " |").join("\n")
    : "| None | 0 | 0 | 0 |";
  const pathRows = report.changedSources.map((item) =>
    "| " + item.status + " | " + item.path + " | " + item.owner + " | " + (item.category || "—") + " |"
  ).join("\n") || "| — | — | — | — |";
  return [
    "## Content source and coverage delta",
    "",
    "**This report measures indexed-source changes, not curriculum quality or pedagogical completeness.**",
    "",
    "- Base: " + report.baseSha,
    "- Head: " + report.headSha,
    "- Indexed documents: " + d.base + " → " + d.head + " (+" + d.added + " added, −" + d.removed + " removed, " + d.modified + " modified)",
    "- Related-resource edges: " + r.baseDirectedEdges + " → " + r.headDirectedEdges + " (+" + r.addedDirectedEdges + " added, −" + r.removedDirectedEdges + " removed)",
    "- Relationship metadata changes: " + r.modifiedDirectedEdges + " modified (" + r.modifiedCrossDisciplineEdges + " cross-discipline status changes; " + r.modifiedTopicLabelEdges + " topic-label changes)",
    "- Cross-discipline edges: +" + r.addedCrossDisciplineEdges + " added, −" + r.removedCrossDisciplineEdges + " removed, " + r.modifiedCrossDisciplineEdges + " modified",
    "",
    "### Document delta by source group",
    "",
    "| Source group | Added | Removed | Modified |",
    "| --- | ---: | ---: | ---: |",
    groupRows,
    "",
    "### Document delta by category",
    "",
    "| Category | Added | Removed | Modified |",
    "| --- | ---: | ---: | ---: |",
    categoryRows,
    "",
    "### Changed files and inferred owners",
    "",
    "| Change | Path | Owner | Category |",
    "| --- | --- | --- | --- |",
    pathRows,
    "",
    "### Current indexed source groups",
    "",
    "| Source group | Documents |",
    "| --- | ---: |",
    markdownTable(report.sourceGroups),
    "",
    "### Current indexed categories",
    "",
    "| Category | Documents |",
    "| --- | ---: |",
    markdownTable(report.categories),
    "",
    "_The content engine indexes published source metadata and extracted text. It does not certify subject coverage, correctness, mastery, or the quality of generated relationships._",
    "",
  ].join("\n");
}

function parseNameStatus(output) {
  const tokens = output.split("\0").filter(Boolean);
  const changes = [];
  for (let index = 0; index < tokens.length;) {
    const status = tokens[index++];
    if (/^[RC]/.test(status)) {
      const oldPath = tokens[index++];
      const newPath = tokens[index++];
      changes.push({ status, path: newPath, previousPath: oldPath });
    } else {
      changes.push({ status, path: tokens[index++] });
    }
  }
  return changes;
}

async function run() {
  const baseSha = process.env.BASE_SHA;
  const headSha = process.env.HEAD_SHA;
  if (!/^[0-9a-f]{40}$/i.test(baseSha || "") || !/^[0-9a-f]{40}$/i.test(headSha || "")) {
    throw new Error("BASE_SHA and HEAD_SHA must be full Git commit SHAs.");
  }
  const root = process.cwd();
  const reportDirectory = process.env.REPORT_DIR || root;
  const tempRoot = await mkdtemp(join(tmpdir(), "limitless-content-diff-"));
  const baseWorktree = join(tempRoot, "base");
  let worktreeAdded = false;
  try {
    execFileSync("git", ["fetch", "--no-tags", "origin", baseSha, headSha], { cwd: root, stdio: "inherit" });
    const changedOutput = execFileSync("git", ["diff", "--name-status", "--find-renames", "-z", baseSha, headSha], {
      cwd: root, encoding: "utf8",
    });
    const changedSources = mapChangedPaths(parseNameStatus(changedOutput),
      JSON.parse(await readFile(join(root, "content-engine.config.json"), "utf8")));
    execFileSync("git", ["worktree", "add", "--detach", baseWorktree, baseSha], { cwd: root, stdio: "inherit" });
    worktreeAdded = true;
    execFileSync(process.execPath, ["scripts/content-engine.mjs", "scan"], { cwd: baseWorktree, stdio: "inherit" });
    const [baseRegistry, baseGraph, headRegistry, headGraph] = await Promise.all([
      readFile(join(baseWorktree, "content-registry.json"), "utf8").then(JSON.parse),
      readFile(join(baseWorktree, "content-relationships.json"), "utf8").then(JSON.parse),
      readFile(join(root, "content-registry.json"), "utf8").then(JSON.parse),
      readFile(join(root, "content-relationships.json"), "utf8").then(JSON.parse),
    ]);
    const coverage = compareContentArtifacts(baseRegistry, headRegistry, baseGraph, headGraph);
    const report = {
      generatedAt: new Date().toISOString(), baseSha, headSha, changedSources,
      sourceGroups: countBy(headRegistry.documents || [], "sourceGroup"),
      categories: countBy(headRegistry.documents || [], "category"),
      coverage,
      interpretation: { indexedContentDeltaOnly: true, notCurriculumCertification: true, privateLearnerDataRead: false },
    };
    const markdown = summarizeMarkdown(report);
    await mkdir(reportDirectory, { recursive: true });
    await writeFile(join(reportDirectory, "content-engine-pr-report.json"), JSON.stringify(report, null, 2) + "\n");
    await writeFile(join(reportDirectory, "content-engine-pr-report.md"), markdown);
    if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, markdown + "\n");
    console.log("Content-engine PR delta written: " + coverage.documents.added + " added, "
      + coverage.documents.removed + " removed, " + coverage.documents.modified + " modified documents.");
  } finally {
    if (worktreeAdded) {
      try { execFileSync("git", ["worktree", "remove", "--force", baseWorktree], { cwd: root, stdio: "inherit" }); }
      catch (error) { console.error("Could not fully remove the base worktree: " + error.message); }
    }
    await rm(tempRoot, { recursive: true, force: true });
  }
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  await run();
}
