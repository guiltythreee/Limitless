import { HUMANITIES_KNOWLEDGE_GRAPH } from "./graph-data.mjs";

export const NODE_TYPES = new Set([
  "concept", "natural_entity", "place", "historical_event", "historical_period",
  "person_or_group", "institution", "process", "technology", "discipline",
  "question", "source"
]);

export const RELATIONSHIP_TYPES = new Set([
  "causes", "contributes_to", "reduces", "increases", "influences", "shapes",
  "constrains", "enables", "located_in", "distributed_in", "flows_through",
  "borders", "used_for", "provides", "supports", "depends_on", "governed_by",
  "regulated_by", "owned_by", "administered_by", "studied_by", "measured_by",
  "classified_as", "preceded", "followed", "emerged_during", "affected_by",
  "related_to", "contrasts_with", "analogous_to"
]);

const STATUSES = new Set(["draft", "reviewed", "published", "archived"]);
const SYMMETRIC_TYPES = new Set(["related_to", "contrasts_with", "analogous_to"]);

export function validateKnowledgeGraph(graph = HUMANITIES_KNOWLEDGE_GRAPH) {
  const errors = [];
  if (!graph || !Array.isArray(graph.nodes) || !Array.isArray(graph.relationships)) {
    return ["graph.nodes and graph.relationships must be arrays"];
  }

  const nodes = new Map();
  for (const node of graph.nodes) {
    if (!node || typeof node.id !== "string" || !node.id.trim()) {
      errors.push("Every node requires an id");
      continue;
    }
    if (nodes.has(node.id)) errors.push("Duplicate node id: " + node.id);
    nodes.set(node.id, node);
    if (!NODE_TYPES.has(node.type)) errors.push("Unknown node type: " + node.id);
    if (!node.title || !node.summary) errors.push("Node requires title and summary: " + node.id);
    if (!STATUSES.has(node.status)) errors.push("Invalid node status: " + node.id);
  }

  for (const node of graph.nodes) {
    if (node.status !== "published" || node.type === "source") continue;
    if (!Array.isArray(node.sourceRefs) || node.sourceRefs.length === 0) {
      errors.push("Published node requires sourceRefs: " + node.id);
      continue;
    }
    for (const ref of node.sourceRefs) {
      if (nodes.get(ref)?.type !== "source") {
        errors.push("Published node sourceRef must resolve to a source node: " + node.id + " -> " + ref);
      }
    }
  }

  const edgeIds = new Set();
  for (const edge of graph.relationships) {
    if (!edge || typeof edge.id !== "string" || !edge.id.trim()) {
      errors.push("Every relationship requires an id");
      continue;
    }
    if (edgeIds.has(edge.id)) errors.push("Duplicate relationship id: " + edge.id);
    edgeIds.add(edge.id);
    if (!nodes.has(edge.from)) errors.push("Unknown relationship source " + edge.from + " in " + edge.id);
    if (!nodes.has(edge.to)) errors.push("Unknown relationship target " + edge.to + " in " + edge.id);
    if (edge.from === edge.to) errors.push("Self relationship: " + edge.id);
    if (!RELATIONSHIP_TYPES.has(edge.type)) errors.push("Unknown relationship type: " + edge.id);
    if (!["directed", "symmetric"].includes(edge.directionality)) errors.push("Invalid direction: " + edge.id);
    if (!STATUSES.has(edge.status)) errors.push("Invalid relationship status: " + edge.id);
    if (!edge.summary) errors.push("Relationship requires explanation: " + edge.id);
    if (edge.directionality === "directed" && (!edge.forwardLabel || !edge.inverseLabel)) {
      errors.push("Directed relationship requires forward/inverse labels: " + edge.id);
    }
    if (edge.directionality === "symmetric" && !SYMMETRIC_TYPES.has(edge.type)) {
      errors.push("Symmetric directionality is not valid for predicate " + edge.type + ": " + edge.id);
    }
    if (edge.status === "published") {
      if (!Array.isArray(edge.evidence) || edge.evidence.length === 0) {
        errors.push("Published relationship requires evidence: " + edge.id);
      } else {
        for (const ref of edge.evidence) {
          if (nodes.get(ref)?.type !== "source") {
            errors.push("Published relationship evidence must resolve to a source node: " + edge.id + " -> " + ref);
          }
        }
      }
    }
  }
  return errors;
}

export function getNode(id, graph = HUMANITIES_KNOWLEDGE_GRAPH) {
  return graph.nodes.find((node) => node.id === id) ?? null;
}

export function searchNodes(query, graph = HUMANITIES_KNOWLEDGE_GRAPH) {
  const normalize = (value) => String(value ?? "").normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const term = normalize(query).trim();
  if (!term) return [];
  return graph.nodes.filter((node) => [
    node.title, node.summary, ...(node.aliases ?? []), ...(node.disciplines ?? [])
  ].join(" ").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().includes(term));
}

export function getConnections(nodeId, options = {}, graph = HUMANITIES_KNOWLEDGE_GRAPH) {
  const direction = options.direction ?? "both";
  const allowedTypes = options.types ? new Set(options.types) : null;
  const results = [];

  for (const edge of graph.relationships) {
    if (allowedTypes && !allowedTypes.has(edge.type)) continue;
    const outgoing = edge.from === nodeId;
    const incoming = edge.to === nodeId;
    if (!outgoing && !incoming) continue;
    const symmetric = edge.directionality === "symmetric";
    if (direction === "outgoing" && !outgoing && !(incoming && symmetric)) continue;
    if (direction === "incoming" && !incoming && !(outgoing && symmetric)) continue;

    const otherId = outgoing ? edge.to : edge.from;
    const node = getNode(otherId, graph);
    if (!node) continue;
    const reverse = incoming && !outgoing && !symmetric;
    results.push({
      node,
      relationship: edge,
      direction: symmetric ? "symmetric" : outgoing ? "outgoing" : "incoming",
      label: reverse ? edge.inverseLabel : edge.forwardLabel
    });
  }
  return results;
}

export function traverse(startId, options = {}, graph = HUMANITIES_KNOWLEDGE_GRAPH) {
  const requestedDepth = Number(options.maxDepth ?? 2);
  const maxDepth = Number.isFinite(requestedDepth)
    ? Math.max(1, Math.min(5, Math.floor(requestedDepth)))
    : 2;
  if (!getNode(startId, graph)) return [];

  const visited = new Set([startId]);
  const queue = [{ id: startId, depth: 0 }];
  const result = [];
  while (queue.length) {
    const current = queue.shift();
    if (current.depth >= maxDepth) continue;
    for (const connection of getConnections(current.id, options, graph)) {
      const id = connection.node.id;
      if (visited.has(id)) continue;
      visited.add(id);
      const depth = current.depth + 1;
      result.push({ node: connection.node, depth, via: connection.relationship.id });
      queue.push({ id, depth });
    }
  }
  return result;
}
