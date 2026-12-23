import { validateKnowledgeGraph } from "./knowledge-graph.mjs";

/**
 * Convert only evidence-reviewed, published graph nodes into site-search documents.
 * Draft and merely reviewed nodes stay out of public search until publication.
 */
export function buildHumanitiesSearchDocuments(graph, options = {}) {
  const errors = validateKnowledgeGraph(graph);
  if (errors.length) {
    throw new Error("Invalid Humanities knowledge graph:\n" + errors.map((error) => "- " + error).join("\n"));
  }

  const category = options.category ?? "Interdisciplinary Exploration";
  const route = options.route ?? "/explore/";
  const graphFile = options.graphFile ?? "humanities/graph/graph-data.mjs";
  const sourceGroup = options.sourceGroup ?? "humanities-graph-nodes";
  const nodes = new Map(graph.nodes.map((node) => [node.id, node]));
  const documents = [];

  for (const node of graph.nodes.filter((item) => item.status === "published" && item.type !== "source")) {
    const relationships = graph.relationships.filter((edge) =>
      edge.status === "published" && (edge.from === node.id || edge.to === node.id));
    const relationshipText = relationships.map((edge) => {
      const outgoing = edge.from === node.id;
      const other = nodes.get(outgoing ? edge.to : edge.from);
      return [edge.type, outgoing ? edge.forwardLabel : edge.inverseLabel, edge.summary, other?.title]
        .filter(Boolean).join(" ");
    }).join(" ");
    const topicText = [node.title, node.summary, ...(node.aliases ?? []), ...(node.disciplines ?? [])]
      .filter(Boolean).join(" ");
    const content = [topicText, node.description, relationshipText].filter(Boolean).join(" ");

    documents.push({
      title: node.title,
      url: route + "#" + encodeURIComponent(node.id),
      category,
      content,
      topicText,
      source: graphFile + "#" + node.id,
      sourceGroup,
      kind: "content"
    });
  }
  return documents;
}
