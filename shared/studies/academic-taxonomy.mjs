/**
 * Pure helpers for the canonical Studies taxonomy.
 *
 * The taxonomy owns canonical placement across academic disciplines,
 * interdisciplinary pathways and Games & Strategy learning domains. This module
 * derives navigation and search projections without creating a second registry.
 */

function routePrefix(route) {
  const clean = String(route ?? "").replace(/^\/+/, "");
  const first = clean.split("/").filter(Boolean)[0];
  return first ? first + "/" : "";
}

export function flattenAcademicTaxonomy(taxonomy) {
  if (!taxonomy || !Array.isArray(taxonomy.directories) || !Array.isArray(taxonomy.tools)) {
    throw new Error("Academic taxonomy must declare directories and tools arrays");
  }

  const nodes = [];
  const nodeById = new Map();
  const add = (source, parentId, kind, extra = {}) => {
    if (!source?.id || nodeById.has(source.id)) {
      throw new Error("Missing or duplicate academic taxonomy ID: " + source?.id);
    }
    const parent = parentId ? nodeById.get(parentId) : null;
    if (parentId && !parent) throw new Error("Academic taxonomy parent is missing: " + parentId);
    const node = {
      id: source.id,
      title: source.title,
      breadcrumbTitle: source.breadcrumbTitle ?? source.title,
      description: source.description ?? "",
      kind,
      parentId: parentId ?? null,
      route: source.route ?? null,
      searchCategory: source.searchCategory ?? parent?.searchCategory ?? null,
      academicClassification: source.academicClassification ?? null,
      visibility: source.visibility ?? "visible",
      registrationId: source.registrationId ?? null,
      status: source.status ?? null,
      curriculumReadiness: source.curriculumReadiness ?? null,
      href: source.route ? "/" + source.route.replace(/^\/+/, "") : (source.anchor ? "/#" + source.anchor : null),
      ...extra,
      childIds: [],
    };
    nodes.push(node);
    nodeById.set(source.id, node);
    if (parent) parent.childIds.push(source.id);
    return node;
  };

  for (const directory of taxonomy.directories) {
    add(directory, null, "directory", { anchor: directory.anchor ?? null });
    for (const item of directory.items ?? []) {
      add(item, directory.id, item.kind);
      for (const branch of item.branches ?? []) {
        add(branch, item.id, "branch");
        for (const subject of branch.subjects ?? []) {
          add(subject, branch.id, "subject");
        }
      }
    }
  }

  for (const tool of taxonomy.tools) {
    add(tool, null, "learning-tool", { academicDiscipline: tool.academicDiscipline === true });
  }

  return nodes;
}

export function buildAcademicSearchCategoryRules(taxonomy) {
  const rules = new Map();
  for (const node of flattenAcademicTaxonomy(taxonomy)) {
    if (!node.route || !node.searchCategory || node.kind === "learning-tool") continue;
    const prefix = routePrefix(node.route);
    if (!prefix) continue;
    const existing = rules.get(prefix);
    if (existing && existing.category !== node.searchCategory) {
      throw new Error("Conflicting academic search categories for " + prefix + ": "
        + existing.category + " vs " + node.searchCategory);
    }
    rules.set(prefix, { prefix, category: node.searchCategory, taxonomyId: node.id });
  }
  return [...rules.values()].sort((a, b) =>
    b.prefix.length - a.prefix.length || a.prefix.localeCompare(b.prefix)
  );
}

export function buildAcademicRouteEntries(taxonomy) {
  const nodes = flattenAcademicTaxonomy(taxonomy);
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const routes = [];
  for (const node of nodes) {
    if (!node.route) continue;
    const breadcrumbs = [];
    let current = node;
    while (current) {
      breadcrumbs.unshift({
        id: current.id,
        title: current.breadcrumbTitle ?? current.title,
        href: current.id === node.id ? null : current.href,
        kind: current.kind,
      });
      current = current.parentId ? byId.get(current.parentId) : null;
    }
    routes.push({
      id: node.id,
      route: node.route,
      title: node.title,
      kind: node.kind,
      parentId: node.parentId,
      searchCategory: node.searchCategory,
      breadcrumbs,
    });
  }
  return routes.sort((a, b) => a.route.localeCompare(b.route));
}

export function buildAcademicNavigation(taxonomy) {
  const nodes = flattenAcademicTaxonomy(taxonomy);
  const nodeIds = new Set();
  for (const node of nodes) {
    if (!node.id || nodeIds.has(node.id)) throw new Error("Missing or duplicate taxonomy navigation ID: " + node.id);
    nodeIds.add(node.id);
    if (node.parentId && !nodes.some((candidate) => candidate.id === node.parentId)) {
      throw new Error("Missing parent for taxonomy node " + node.id + ": " + node.parentId);
    }
  }
  return {
    version: 1,
    source: "shared/studies/academic-taxonomy.json",
    nodes,
    routes: buildAcademicRouteEntries(taxonomy),
    searchCategoryRules: buildAcademicSearchCategoryRules(taxonomy),
  };
}


const CURRICULUM_READINESS = new Set(["published", "partial", "empty", "planned"]);

/**
 * Expose route/readiness as a read-only projection of the canonical taxonomy.
 * Keys include taxonomy IDs and registration IDs; no registration duplicates
 * or competing readiness source are created.
 */
export function buildStudyCurriculumStateIndex(taxonomy) {
  const states = new Map();
  for (const node of flattenAcademicTaxonomy(taxonomy)) {
    const routeAvailability = node.status === "planned"
      ? "planned"
      : node.status === "unavailable" || !node.route ? "unavailable" : "available";
    const state = {
      taxonomyId: node.id,
      routeAvailability,
      ...(CURRICULUM_READINESS.has(node.curriculumReadiness)
        ? { curriculumReadiness: node.curriculumReadiness }
        : {}),
    };
    states.set(node.id, state);
    if (node.registrationId) states.set(node.registrationId, state);
  }
  return states;
}
