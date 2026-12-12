# Humanities graph authoring

The initial graph fixture is deliberately draft. It demonstrates the schema and explorer, not verified curriculum.

1. Keep IDs stable once published.
2. Use controlled node types and predicates.
3. Explain every relationship.
4. Attach evidence to the exact claim it supports.
5. Do not publish factual edges before evidence review.
6. Directed edges require forward and inverse labels.
7. Use symmetric directionality only for genuinely symmetric predicates.
8. Add geographic and temporal qualifiers where needed.
9. Do not infer causation from correlation, proximity or thematic association.
10. Reuse canonical nodes across lessons and curricula.

Runtime: getNode, searchNodes, getConnections, traverse, validateKnowledgeGraph.
Test: node humanities/graph/knowledge-graph.test.mjs
