import { createHash } from "node:crypto";

const READINESS = new Set(["published", "partial", "empty", "planned"]);
const SUBSTANTIVE_KINDS = new Set(["lesson", "topic", "practice-set", "assessment"]);
const DUPLICATE_MIN_CHARACTERS = 500;

function normalizeRoute(route) {
  const path = String(route ?? "/").split(/[?#]/, 1)[0];
  const rooted = "/" + path.replace(/^\/+/, "");
  return rooted === "/" ? "/" : rooted.replace(/\/+$/, "") + "/";
}

function flattenTaxonomy(taxonomy) {
  const nodes = [];
  const visit = (item, parentId, directoryId, ancestors) => {
    if (!item || typeof item !== "object") return;
    const node = {
      id: item.id ?? null,
      title: item.title ?? "",
      kind: item.kind ?? null,
      registrationId: item.registrationId ?? null,
      route: item.route ?? null,
      status: item.status ?? null,
      curriculumReadiness: item.curriculumReadiness ?? null,
      parentId: parentId ?? null,
      directoryId,
      ancestors: [...ancestors],
    };
    nodes.push(node);
    const nextAncestors = [...ancestors, item.id].filter(Boolean);
    for (const branch of item.branches ?? []) {
      visit(branch, item.id, directoryId, nextAncestors);
    }
    for (const subject of item.subjects ?? []) {
      visit(subject, item.id, directoryId, nextAncestors);
    }
  };

  for (const directory of taxonomy?.directories ?? []) {
    for (const item of directory.items ?? []) {
      visit(item, directory.id, directory.id, [directory.id]);
    }
  }
  for (const tool of taxonomy?.tools ?? []) {
    nodes.push({
      id: tool.id ?? null,
      title: tool.title ?? "",
      registrationId: tool.registrationId ?? null,
      route: tool.route ?? null,
      status: tool.status ?? null,
      curriculumReadiness: tool.curriculumReadiness ?? null,
      parentId: null,
      directoryId: "tools",
      ancestors: [],
    });
  }
  return nodes;
}

function sortStrings(values) {
  return [...values].sort((a, b) => String(a).localeCompare(String(b)));
}

function normalizeTeachingText(value) {
  return String(value ?? "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/<[^>]*>/g, " ")
    .replace(/&(?:nbsp|amp|lt|gt|quot|#39);/g, " ")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function fingerprint(value) {
  return createHash("sha256").update(value).digest("hex");
}

function addFinding(findings, severity, code, sectionId, message, details = {}) {
  const key = [severity, code, sectionId ?? "", details.reference ?? "", message].join("|");
  if (findings.some((finding) => finding.key === key)) return;
  findings.push({ key, severity, code, sectionId: sectionId ?? null, message, ...details });
}

function countKinds(content) {
  const counts = {};
  for (const item of content ?? []) {
    const kind = item?.kind || "unknown";
    counts[kind] = (counts[kind] || 0) + 1;
  }
  return Object.fromEntries(Object.entries(counts).sort(([a], [b]) => a.localeCompare(b)));
}

function buildDuplicateCandidates(searchDocuments, academicCategories, pathwayCategories) {
  const minimum = DUPLICATE_MIN_CHARACTERS;
  const candidatesByFingerprint = new Map();
  const eligible = (searchDocuments ?? []).filter((document) => {
    if (document?.kind !== "content" || typeof document.content !== "string") return false;
    if (!academicCategories.has(document.category) && !pathwayCategories.has(document.category)) return false;
    return true;
  });

  for (const document of eligible) {
    const normalized = normalizeTeachingText(document.content);
    if (normalized.length < minimum) continue;
    const hash = fingerprint(normalized);
    const group = candidatesByFingerprint.get(hash) ?? [];
    group.push({
      category: document.category,
      title: document.title,
      source: document.source,
      sourceGroup: document.sourceGroup,
      normalizedCharacters: normalized.length,
    });
    candidatesByFingerprint.set(hash, group);
  }

  const candidates = [];
  for (const [hash, documents] of candidatesByFingerprint) {
    const academic = documents.filter((document) => academicCategories.has(document.category));
    const pathways = documents.filter((document) => pathwayCategories.has(document.category));
    if (!academic.length || !pathways.length) continue;
    candidates.push({
      fingerprint: hash,
      normalizedCharacters: Math.max(...documents.map((document) => document.normalizedCharacters)),
      canonicalOwners: academic.map((document) => ({
        discipline: document.category,
        title: document.title,
        source: document.source,
      })).sort((a, b) => a.source.localeCompare(b.source)),
      pathwayCopies: pathways.map((document) => ({
        pathway: document.category,
        title: document.title,
        source: document.source,
      })).sort((a, b) => a.source.localeCompare(b.source)),
    });
  }
  return candidates.sort((a, b) => a.fingerprint.localeCompare(b.fingerprint));
}

/**
 * Build a deterministic, source-only audit. This function never invokes
 * registration.readProgress and never accepts browser/Supabase progress data.
 */
export function buildCurriculumIntegrityReport({
  sourceCommit,
  registrations = [],
  registrationErrors = [],
  taxonomy = {},
  studyCatalog = [],
  contentRegistry = { documents: [] },
  searchIndex = { documents: [] },
  quantTradingTopics = [],
  quantTopicResources = {},
  mathAreas = {},
  topicMathSupport = {},
}) {
  const findings = [];
  const taxonomyNodes = flattenTaxonomy(taxonomy);
  const taxonomyByRegistration = new Map(
    taxonomyNodes.filter((node) => node.registrationId)
      .map((node) => [node.registrationId, node]),
  );
  const catalogById = new Map();
  for (const item of studyCatalog ?? []) {
    if (catalogById.has(item.id)) {
      addFinding(findings, "error", "duplicate-catalogue-id", item.id,
        "The generated Studies catalogue contains a duplicate discipline ID.", { reference: item.id });
    }
    catalogById.set(item.id, item);
  }
  const registryDocuments = contentRegistry?.documents ?? [];
  const searchDocuments = searchIndex?.documents ?? [];
  const searchById = new Map();
  for (const item of searchDocuments) {
    if (searchById.has(item.id)) {
      addFinding(findings, "error", "duplicate-search-document-id", null,
        "The generated search index contains a duplicate document ID.", { reference: item.id });
    }
    searchById.set(item.id, item);
  }
  const registryIds = new Set();
  for (const item of registryDocuments) {
    if (registryIds.has(item.id)) {
      addFinding(findings, "error", "duplicate-registry-document-id", null,
        "The generated content registry contains a duplicate document ID.", { reference: item.id });
    }
    registryIds.add(item.id);
  }
  const registrationsById = new Map((registrations ?? [])
    .map((registration) => [registration?.descriptor?.id, registration]));

  if (!sourceCommit || typeof sourceCommit !== "string") {
    addFinding(findings, "error", "source-commit-missing", null,
      "The audit report must identify the source commit.");
  }
  for (const error of registrationErrors ?? []) {
    addFinding(findings, "error", "study-registration-invalid", null, String(error));
  }

  if (contentRegistry?.count !== registryDocuments.length) {
    addFinding(findings, "error", "content-registry-count-mismatch", null,
      "Content registry count does not match its document list.", {
        reference: "content-registry",
        declared: contentRegistry?.count ?? null,
        actual: registryDocuments.length,
      });
  }
  if (searchIndex?.count !== searchDocuments.length) {
    addFinding(findings, "error", "search-index-count-mismatch", null,
      "Search index count does not match its document list.", {
        reference: "search-index",
        declared: searchIndex?.count ?? null,
        actual: searchDocuments.length,
      });
  }
  if (registryDocuments.length !== searchDocuments.length) {
    addFinding(findings, "error", "registry-search-count-mismatch", null,
      "Generated content registry and search index contain different numbers of documents.", {
        reference: "content-registry/search-index",
        registryCount: registryDocuments.length,
        searchCount: searchDocuments.length,
      });
  }

  for (const document of registryDocuments) {
    const indexed = searchById.get(document.id);
    if (!indexed || indexed.source !== document.source || indexed.url !== document.url
      || indexed.category !== document.category || indexed.title !== document.title) {
      addFinding(findings, "error", "registry-search-document-mismatch", null,
        "A generated content registry document has no matching search document with the same source, title, category and route.", {
          reference: document.source ?? document.id,
        });
    }
  }

  const sections = [];
  const seenRegistrationIds = new Set();
  for (const registration of registrations ?? []) {
    const descriptor = registration?.descriptor ?? {};
    const id = descriptor.id ?? "unknown";
    if (seenRegistrationIds.has(id)) {
      addFinding(findings, "error", "duplicate-registration-id", id,
        "A Studies registration ID occurs more than once.", { reference: id });
    }
    seenRegistrationIds.add(id);

    const taxonomyNode = taxonomyByRegistration.get(id) ?? null;
    const readiness = READINESS.has(taxonomyNode?.curriculumReadiness)
      ? taxonomyNode.curriculumReadiness
      : "not-assessed";
    const content = Array.isArray(registration?.content) ? registration.content : [];
    const pathways = Array.isArray(registration?.pathways) ? registration.pathways : [];
    const route = normalizeRoute(descriptor.route);
    const catalogEntry = catalogById.get(id) ?? null;
    const categoryDocuments = registryDocuments.filter((document) => document.category === descriptor.title);
    const searchCategoryDocuments = searchDocuments.filter((document) => document.category === descriptor.title);
    const routeDocument = categoryDocuments.find((document) => normalizeRoute(document.url) === route);
    const plannedRoute = descriptor.status === "planned" && taxonomyNode?.status === "planned";
    const contentIds = new Set(content.map((item) => item?.id).filter(Boolean));
    const pathwayContentIds = new Set(pathways.flatMap((pathway) => pathway?.contentIds ?? []));
    const unreferencedContentIds = sortStrings(content
      .filter((item) => item?.kind !== "course" && item?.id && !pathwayContentIds.has(item.id))
      .map((item) => item.id));
    const contentKinds = countKinds(content);
    const substantiveCount = content.filter((item) => SUBSTANTIVE_KINDS.has(item?.kind)).length;
    const missingItems = [];

    if (!catalogEntry) {
      missingItems.push("generated Studies catalogue entry");
      addFinding(findings, "error", "catalog-entry-missing", id,
        "A registered discipline is missing from the generated Studies catalogue.", { reference: id });
    } else if (normalizeRoute(catalogEntry.href) !== route) {
      missingItems.push("catalogue route aligned with the registration");
      addFinding(findings, "error", "catalog-route-mismatch", id,
        "Generated Studies catalogue route differs from the app-owned registration route.", {
          reference: id,
          registeredRoute: route,
          catalogueRoute: normalizeRoute(catalogEntry.href),
        });
    }
    if (catalogEntry && (catalogEntry.kind ?? "discipline") !== (descriptor.kind ?? "discipline")) {
      addFinding(findings, "error", "catalogue-registration-kind-mismatch", id,
        "Generated catalogue kind differs from the app-owned registration kind.", {
          reference: id,
          registeredKind: descriptor.kind ?? "discipline",
          catalogueKind: catalogEntry.kind ?? "discipline",
        });
    }

    if (!categoryDocuments.length && !plannedRoute) {
      missingItems.push("indexed content for category " + descriptor.title);
      addFinding(findings, "error", "indexed-category-missing", id,
        "A registered discipline has no generated content-registry documents.", {
          reference: descriptor.title,
        });
    }
    if (!routeDocument && !plannedRoute) {
      missingItems.push("indexed route document " + route);
      addFinding(findings, "error", "registered-route-missing", id,
        "The registered route is not represented by a content-registry document in its category.", {
          reference: route,
          category: descriptor.title,
        });
    }
    if (plannedRoute) {
      missingItems.push("public route not yet published");
      if (categoryDocuments.length || searchCategoryDocuments.length) {
        addFinding(findings, "error", "planned-learning-domain-indexed", id,
          "A planned learning domain must not publish content-registry or search documents before its public route is released.", {
            reference: descriptor.title,
            contentRegistryDocumentCount: categoryDocuments.length,
            searchDocumentCount: searchCategoryDocuments.length,
          });
      }
    }
    if (taxonomyNode && taxonomyNode.route
      && normalizeRoute(taxonomyNode.route) !== route) {
      addFinding(findings, "error", "taxonomy-registration-route-mismatch", id,
        "Academic taxonomy route differs from its registered Studies route.", {
          reference: id,
          taxonomyRoute: normalizeRoute(taxonomyNode.route),
          registeredRoute: route,
        });
    }
    if (!taxonomyNode) {
      addFinding(findings, "warning", "registration-not-placed-in-taxonomy", id,
        "The app-owned registration has no taxonomy node with a matching registrationId.", {
          reference: id,
        });
    }

    if (readiness === "empty" || readiness === "partial" || readiness === "planned") {
      const label = readiness === "empty"
        ? "is explicitly marked empty"
        : readiness === "partial" ? "is explicitly marked partial" : "is explicitly marked planned";
      addFinding(findings, "warning", "curriculum-readiness-" + readiness, id,
        descriptor.title + " " + label + "; linked routes are not evidence of a complete published curriculum.", {
          reference: id,
        });
      missingItems.push(readiness === "empty"
        ? "substantive lessons/topics"
        : readiness === "partial" ? "remaining curriculum coverage" : "authored curriculum");
    }
    if (readiness === "published" && substantiveCount === 0) {
      missingItems.push("registered substantive lesson/topic/practice content");
      addFinding(findings, "error", "published-curriculum-has-no-substantive-content", id,
        "The taxonomy marks this curriculum published, but its registration has no lesson, topic, practice-set or assessment refs.", {
          reference: id,
        });
    }
    if (readiness === "partial" && substantiveCount === 0) {
      addFinding(findings, "warning", "partial-curriculum-not-enumerated", id,
        "The taxonomy marks this curriculum partial, but its Studies registration exposes no lesson/topic/practice refs.", {
          reference: id,
        });
    }

    const parentIds = new Set(content.map((item) => item?.id).filter(Boolean));
    for (const item of content) {
      if (item?.parentId && !parentIds.has(item.parentId)) {
        addFinding(findings, "error", "orphan-content-parent", id,
          "A registered content item references a missing parent ID.", {
            reference: item.id,
            parentId: item.parentId,
          });
      }
      const prerequisiteIds = Array.isArray(item?.prerequisiteIds)
        ? item.prerequisiteIds
        : Array.isArray(item?.prerequisites) ? item.prerequisites : [];
      for (const prerequisiteId of prerequisiteIds) {
        if (!contentIds.has(prerequisiteId)) {
          addFinding(findings, "error", "orphan-content-prerequisite", id,
            "A registered content item references a missing prerequisite ID.", {
              reference: item.id,
              prerequisiteId,
            });
        }
      }
    }
    for (const pathway of pathways) {
      const seen = new Set();
      for (const contentId of pathway?.contentIds ?? []) {
        if (!contentIds.has(contentId)) {
          addFinding(findings, "error", "orphan-pathway-content-reference", id,
            "A pathway references a content ID absent from its discipline registration.", {
              reference: pathway.id,
              contentId,
            });
        }
        if (seen.has(contentId)) {
          addFinding(findings, "error", "duplicate-pathway-content-reference", id,
            "A pathway repeats the same content ID.", {
              reference: pathway.id,
              contentId,
            });
        }
        seen.add(contentId);
      }
    }

    const completion = registration?.completionSource ?? null;
    if (completion) {
      const totalContent = content.filter((item) => item?.kind === completion.contentKind).length;
      const hasKind = totalContent > 0;
      if (!completion.storageKey || completion.field !== "completed" || !hasKind) {
        addFinding(findings, "error", "completion-contract-incompatible", id,
          "The declared completion contract is inconsistent with the registered static content IDs/kinds.", {
            reference: id,
            completionContentKind: completion.contentKind ?? null,
          });
      }
      if (catalogEntry?.completion) {
        if (catalogEntry.completion.type !== completion.type
          || catalogEntry.completion.storageKey !== completion.storageKey
          || catalogEntry.completion.field !== completion.field
          || catalogEntry.completion.contentKind !== completion.contentKind
          || catalogEntry.completion.totalContent !== totalContent) {
          addFinding(findings, "error", "completion-catalogue-mismatch", id,
            "The generated catalogue completion denominator/contract differs from the app-owned static completion contract.", {
              reference: id,
              registeredTotal: totalContent,
              catalogueTotal: catalogEntry.completion.totalContent ?? null,
            });
        }
      } else {
        addFinding(findings, "error", "completion-catalogue-missing", id,
          "A registration declares completion tracking but the generated catalogue omits its static completion contract.", {
            reference: id,
          });
      }
    } else if (catalogEntry?.completion) {
      addFinding(findings, "error", "orphan-catalogue-completion-contract", id,
        "The generated catalogue declares completion tracking that the app-owned registration does not declare.", {
          reference: id,
        });
    }

    sections.push({
      id,
      title: descriptor.title ?? id,
      taxonomyNodeId: taxonomyNode?.id ?? null,
      taxonomyDirectory: taxonomyNode?.directoryId ?? null,
      status: descriptor.status ?? "unknown",
      registrationKind: descriptor.kind ?? "discipline",
      routeAvailability: taxonomyNode?.status === "planned" ? "planned" : taxonomyNode?.route ? "available" : "unavailable",
      publicRoutePublished: Boolean(routeDocument),
      readiness,
      route,
      catalogueEntry: Boolean(catalogEntry),
      indexedDocumentCount: categoryDocuments.length,
      indexedRouteDocument: Boolean(routeDocument),
      indexedSourceGroups: sortStrings(new Set(categoryDocuments.map((document) => document.sourceGroup))),
      registeredContentCount: content.length,
      contentKinds,
      substantiveContentCount: substantiveCount,
      pathwayCount: pathways.length,
      pathwayReferenceCount: pathways.reduce((sum, pathway) => sum + (pathway?.contentIds?.length ?? 0), 0),
      // Content can be valid without appearing in a pathway (e.g. standalone course topics).
      // Report pathway membership separately; it is not an orphan-content finding by itself.
      contentNotIncludedInRegistrationPathways: unreferencedContentIds,
      pathwayCoverage: {
        uniqueContentReferences: pathwayContentIds.size,
        contentNotIncludedInPathways: unreferencedContentIds.length,
      },
      completionContract: completion ? "declared-static-contract" : "not-declared",
      missingItems: sortStrings(missingItems),
    });
  }

  const catalogIds = new Set((studyCatalog ?? []).map((item) => item.id));
  for (const catalogEntry of studyCatalog ?? []) {
    if (!registrationsById.has(catalogEntry.id)) {
      addFinding(findings, "error", "orphan-catalogue-entry", catalogEntry.id,
        "The generated Studies catalogue contains an entry with no canonical Studies registration.", {
          reference: catalogEntry.id,
        });
    }
  }
  for (const node of taxonomyNodes) {
    if (node.registrationId && !registrationsById.has(node.registrationId)) {
      addFinding(findings, "error", "orphan-taxonomy-registration", node.registrationId,
        "Academic taxonomy references a Studies registration that is absent from the canonical registration manifest.", {
          reference: node.id,
        });
    }
  }
  for (const registration of registrations ?? []) {
    if (!catalogIds.has(registration?.descriptor?.id)) continue;
    const entry = catalogById.get(registration.descriptor.id);
    const registeredCourseIds = new Set((registration.content ?? [])
      .filter((item) => item.kind === "course").map((item) => item.id));
    const catalogueCourseIds = new Set((entry?.courses ?? []).map((item) => item.id));
    for (const courseId of registeredCourseIds) {
      if (!catalogueCourseIds.has(courseId)) {
        addFinding(findings, "error", "catalogue-course-missing", registration.descriptor.id,
          "A registered course is missing from the generated Studies catalogue.", {
            reference: courseId,
          });
        const section = sections.find((item) => item.id === registration.descriptor.id);
        if (section) section.missingItems.push("catalogue course " + courseId);
      }
    }
    for (const courseId of catalogueCourseIds) {
      if (!registeredCourseIds.has(courseId)) {
        addFinding(findings, "error", "orphan-catalogue-course", registration.descriptor.id,
          "The generated Studies catalogue contains a course absent from its app-owned registration.", {
            reference: courseId,
          });
      }
    }
  }

  const plannedTaxonomyNodes = taxonomyNodes
    .filter((node) => node.status === "planned" || node.curriculumReadiness === "planned")
    .map((node) => ({
      id: node.id,
      title: node.title,
      parentId: node.parentId,
      directoryId: node.directoryId,
      readiness: node.curriculumReadiness ?? "planned",
    }))
    .sort((a, b) => a.id.localeCompare(b.id));

  const academicDirectory = (taxonomy?.directories ?? [])
    .find((directory) => directory.id === "studies-disciplines");
  const pathwayDirectory = (taxonomy?.directories ?? [])
    .find((directory) => directory.id === "interdisciplinary-paths");
  const academicIds = new Set(flattenTaxonomy({ directories: [academicDirectory].filter(Boolean), tools: [] })
    .map((node) => node.registrationId).filter(Boolean));
  const pathwayIds = new Set(flattenTaxonomy({ directories: [pathwayDirectory].filter(Boolean), tools: [] })
    .map((node) => node.registrationId).filter(Boolean));
  const academicCategories = new Set((registrations ?? [])
    .filter((registration) => academicIds.has(registration.descriptor?.id))
    .map((registration) => registration.descriptor.title));
  const pathwayCategories = new Set((registrations ?? [])
    .filter((registration) => pathwayIds.has(registration.descriptor?.id))
    .map((registration) => registration.descriptor.title));
  const duplicateContentCandidates = buildDuplicateCandidates(
    searchDocuments, academicCategories, pathwayCategories,
  );
  for (const candidate of duplicateContentCandidates) {
    addFinding(findings, "warning", "cross-discipline-duplicate-content", null,
      "An exact long-form content fingerprint appears in both an academic discipline and an interdisciplinary pathway; review canonical ownership. Contextual or similar wording is not inferred.", {
        reference: candidate.fingerprint,
        normalizedCharacters: candidate.normalizedCharacters,
        canonicalSources: candidate.canonicalOwners.map((item) => item.source),
        pathwaySources: candidate.pathwayCopies.map((item) => item.source),
      });
  }

  const quantTopicIds = new Set((quantTradingTopics ?? []).map((topic) => topic.id));
  if (quantTradingTopics.length && quantTopicIds.size !== quantTradingTopics.length) {
    addFinding(findings, "error", "duplicate-quant-topic-id", "quant-trading",
      "Quant Trading contains duplicate topic IDs.");
  }
  const quantRegistration = registrationsById.get("quant-trading");
  const registeredQuantTopicIds = new Set((quantRegistration?.content ?? [])
    .filter((item) => item.kind === "topic").map((item) => item.id));
  for (const topic of quantTradingTopics ?? []) {
    if (!registeredQuantTopicIds.has(topic.id)) {
      addFinding(findings, "error", "quant-topic-registration-missing", "quant-trading",
        "A canonical Quant Trading topic is missing from its Studies registration.", {
          reference: topic.id,
        });
    }
    const source = "quant-trading/topics.mjs#" + topic.id;
    const indexed = registryDocuments.find((document) => document.source === source
      && document.category === "Quant Trading" && document.kind === "content");
    if (!indexed || !searchById.has(indexed.id)) {
      addFinding(findings, "error", "quant-topic-search-document-missing", "quant-trading",
        "A canonical Quant Trading topic is missing from generated content/search output.", {
          reference: source,
        });
    }

    const resources = quantTopicResources?.[topic.id];
    if (!resources) {
      addFinding(findings, "error", "quant-topic-resources-missing", "quant-trading",
        "A Quant Trading topic has no curated resource record.", { reference: topic.id });
      continue;
    }
    if (!["sufficient", "partial"].includes(resources.status) || !String(resources.gap ?? "").trim()
      || !Array.isArray(resources.items) || resources.items.length < 2) {
      addFinding(findings, "error", "quant-resource-coverage-invalid", "quant-trading",
        "A Quant Trading resource record must declare readiness, a remaining-gap note and at least two direct resources.", {
          reference: topic.id,
        });
    }
  }
  for (const topicId of registeredQuantTopicIds) {
    if (!quantTopicIds.has(topicId)) {
      addFinding(findings, "error", "orphan-quant-topic-registration", "quant-trading",
        "A Quant Trading registered topic no longer exists in the canonical topic source.", {
          reference: topicId,
        });
    }
  }
  for (const topicId of Object.keys(quantTopicResources ?? {})) {
    if (!quantTopicIds.has(topicId)) {
      addFinding(findings, "error", "orphan-quant-resource-record", "quant-trading",
        "A Quant Trading resource record has no canonical topic.", {
          reference: topicId,
        });
    }
  }

  const resourceLinks = [];
  for (const topic of quantTradingTopics ?? []) {
    const resources = quantTopicResources?.[topic.id];
    for (const item of resources?.items ?? []) {
      const url = String(item?.url ?? "").trim();
      let parsed = null;
      try { parsed = new URL(url); } catch {}
      if (!item?.title?.trim() || !item?.type?.trim() || !item?.use?.trim() || !parsed || parsed.protocol !== "https:") {
        addFinding(findings, "error", "resource-link-metadata-invalid", "quant-trading",
          "A curated resource needs a title, resource type/source descriptor, HTTPS URL and explicit usage note.", {
            reference: topic.id + ":" + (item?.title ?? url ?? "unknown"),
            url,
          });
      }
      resourceLinks.push({
        topicId: topic.id,
        title: item?.title ?? "",
        type: item?.type ?? "",
        url,
        host: parsed?.hostname ?? null,
        use: item?.use ?? "",
        required: item?.required !== false,
        reachability: "not-checked",
      });
    }
  }
  const uniqueUrls = new Set(resourceLinks.map((item) => item.url).filter(Boolean));
  for (const topicId of Object.keys(topicMathSupport ?? {})) {
    if (!quantTopicIds.has(topicId)) {
      addFinding(findings, "error", "orphan-quant-mathematics-map", "quant-trading",
        "Quant Trading Mathematics crosswalk has a topic key absent from the canonical Quant Trading curriculum.", {
          reference: topicId,
        });
    }
  }

  const areaReferences = new Map(Object.keys(mathAreas ?? {}).map((area) => [area, []]));
  for (const [topicId, links] of Object.entries(topicMathSupport ?? {})) {
    if (!Array.isArray(links) || !links.length) {
      addFinding(findings, "error", "empty-quant-mathematics-map", "quant-trading",
        "A Quant Trading topic Mathematics crosswalk must contain at least one destination.", {
          reference: topicId,
        });
      continue;
    }
    for (const link of links) {
      const areaKey = Array.isArray(link) ? link[0] : null;
      const reason = Array.isArray(link) ? link[1] : "";
      if (!areaReferences.has(areaKey)) {
        addFinding(findings, "error", "unknown-mathematics-area", "quant-trading",
          "A Quant Trading crosswalk references an unknown Mathematics area key.", {
            reference: topicId + ":" + String(areaKey),
          });
        continue;
      }
      if (typeof reason !== "string" || !reason.trim()) {
        addFinding(findings, "error", "mathematics-crosswalk-reason-missing", "quant-trading",
          "Every Quant Trading crosswalk destination needs a domain-specific usage reason.", {
            reference: topicId + ":" + areaKey,
          });
      }
      areaReferences.get(areaKey).push(topicId);
    }
  }

  const mathematicsDestinations = [];
  const mappedMathTopicIds = sortStrings(Object.keys(topicMathSupport ?? {}));
  const unmappedMathTopicIds = sortStrings(quantTradingTopics
    .filter((topic) => !Object.prototype.hasOwnProperty.call(topicMathSupport ?? {}, topic.id))
    .map((topic) => topic.id));
  for (const [areaKey, area] of Object.entries(mathAreas ?? {}).sort(([a], [b]) => a.localeCompare(b))) {
    const referencingTopics = sortStrings(new Set(areaReferences.get(areaKey) ?? []));
    if (!String(area?.role ?? "").trim()) {
      addFinding(findings, "error", "mathematics-area-role-missing", "quant-trading",
        "Every Mathematics area needs an explanation of its foundational role.", {
          reference: areaKey,
        });
    }
    if (area?.catalog == null) {
      addFinding(findings, "warning", "mathematics-destination-not-implemented", "quant-trading",
        "This Mathematics area is intentionally not a Limitless course yet; linked Quant Trading context must remain self-contained.", {
          reference: areaKey,
          referencingTopicCount: referencingTopics.length,
        });
      mathematicsDestinations.push({
        areaKey,
        role: area.role ?? "",
        catalogueId: null,
        canonicalSectionId: null,
        referenceGranularity: "planned-destination-only",
        stableContentIds: [],
        stableContentReferenceStatus: "contract-defined-not-adopted",
        canonicalOwner: "Mathematics",
        title: null,
        route: null,
        readiness: "planned",
        referencingTopics,
        availability: "no-limitless-destination",
      });
      continue;
    }
    const catalogEntry = catalogById.get(area.catalog);
    if (!catalogEntry) {
      addFinding(findings, "error", "mathematics-catalogue-target-missing", "quant-trading",
        "A Quant Trading Mathematics link points to a catalogue ID that does not exist.", {
          reference: areaKey + ":" + area.catalog,
        });
      continue;
    }
    const registration = registrationsById.get(area.catalog);
    const taxonomyNode = taxonomyByRegistration.get(area.catalog);
    const readiness = READINESS.has(taxonomyNode?.curriculumReadiness)
      ? taxonomyNode.curriculumReadiness : "not-assessed";
    const title = registration?.descriptor?.title ?? catalogEntry.title;
    if (readiness !== "published" && referencingTopics.length) {
      addFinding(findings, "warning", "mathematics-destination-not-published", "quant-trading",
        "A Quant Trading pathway references a Mathematics destination that is not marked published; the pathway link must not be counted as proof of completed foundational teaching.", {
          reference: areaKey + ":" + area.catalog,
          readiness,
          referencingTopicCount: referencingTopics.length,
        });
    }
    mathematicsDestinations.push({
      areaKey,
      role: area.role ?? "",
      catalogueId: area.catalog,
      canonicalSectionId: area.catalog,
      referenceGranularity: "studies-catalogue-section",
      stableContentIds: [],
      stableContentReferenceStatus: "contract-defined-not-adopted",
      canonicalOwner: academicIds.has(area.catalog) ? "Mathematics" : "registered academic owner / unclassified",
      title,
      route: catalogEntry.href ?? null,
      readiness,
      referencingTopics,
      availability: readiness === "published" ? "published" : "not-confirmed-published",
    });
  }

  if (mappedMathTopicIds.length) {
    addFinding(findings, "warning", "stable-content-reference-migration-not-established", "quant-trading",
      "The shared cross-discipline content-reference and alias contract is now defined in issue #416, but Quant Trading still points to Studies catalogue section IDs rather than adopted canonical lesson/resource IDs. Do not infer lesson IDs or aliases from route/title data. Inventory each topic and map only to real Mathematics content in issue #422.",
      {
        reference: "issues/416-and-422",
        mappedTopicCount: mappedMathTopicIds.length,
        unmappedTopicCount: unmappedMathTopicIds.length,
        currentReferenceGranularity: "studies-catalogue-section",
        contractOwner: "issue-416",
        requiredNextOwner: "issue-422",
        migrationWorkstream: "issue-422",
      });
  }

  for (const section of sections) {
    const sectionFindings = findings.filter((finding) => finding.sectionId === section.id);
    section.severity = sectionFindings.some((finding) => finding.severity === "error")
      ? "error"
      : sectionFindings.some((finding) => finding.severity === "warning") ? "warning" : "clear";
    section.findingCounts = {
      errors: sectionFindings.filter((finding) => finding.severity === "error").length,
      warnings: sectionFindings.filter((finding) => finding.severity === "warning").length,
      info: sectionFindings.filter((finding) => finding.severity === "info").length,
    };
  }

  const sortedFindings = findings.map(({ key, ...finding }) => finding).sort((a, b) =>
    a.severity.localeCompare(b.severity)
      || a.code.localeCompare(b.code)
      || String(a.sectionId ?? "").localeCompare(String(b.sectionId ?? ""))
      || String(a.reference ?? "").localeCompare(String(b.reference ?? "")),
  );
  const errorCount = sortedFindings.filter((finding) => finding.severity === "error").length;
  const warningCount = sortedFindings.filter((finding) => finding.severity === "warning").length;
  const infoCount = sortedFindings.filter((finding) => finding.severity === "info").length;

  return {
    schemaVersion: 1,
    sourceCommit: sourceCommit || "unknown",
    policy: {
      academicDisciplinesOwnFoundationalKnowledge: true,
      interdisciplinaryPathwaysOwnApplications: true,
      progressInspection: "prohibited",
      duplicateMethod: "exact normalized long-form fingerprint; semantic similarity is not inferred",
    },
    summary: {
      status: errorCount ? "failed" : warningCount ? "advisories" : "passed",
      sectionCount: sections.length,
      plannedTaxonomyNodeCount: plannedTaxonomyNodes.length,
      registryDocumentCount: registryDocuments.length,
      searchDocumentCount: searchDocuments.length,
      quantTradingTopicCount: quantTradingTopics.length,
      quantResourceLinkCount: resourceLinks.length,
      uniqueQuantResourceUrlCount: uniqueUrls.size,
      resourceReachability: {
        reachable: 0,
        unreachable: 0,
        blocked: 0,
        notChecked: resourceLinks.length,
      },
      duplicateContentCandidateCount: duplicateContentCandidates.length,
      errorCount,
      warningCount,
      infoCount,
    },
    sections: sections.sort((a, b) => a.id.localeCompare(b.id)),
    plannedTaxonomyNodes,
    crossDisciplinary: {
      ownershipPolicy: "Academic disciplines own foundational teaching; Quant Trading owns finance-specific application and integration.",
      quantTopicCount: quantTradingTopics.length,
      mathCrosswalkTopicCount: mappedMathTopicIds.length,
      unmappedTopicIds: unmappedMathTopicIds,
      stableContentReferenceCoverage: {
        status: "contract-defined-not-adopted",
        currentReferenceGranularity: "studies-catalogue-section",
        mappedTopicCount: mappedMathTopicIds.length,
        topicCount: quantTradingTopics.length,
        canonicalContentReferenceCount: 0,
        contractOwner: "issue-416",
        migrationWorkstream: "issue-422",
        note: "The shared contract and resolver are defined in issue #416, but Quant topic links still point to catalogue sections. Map real lesson/resource IDs and owner-declared aliases in issue #422; do not infer IDs from route/title data.",
      },
      topicSectionReferences: mappedMathTopicIds.flatMap((topicId) =>
        (topicMathSupport?.[topicId] ?? []).map(([areaKey, reason]) => ({
          topicId,
          areaKey,
          targetCatalogueId: mathAreas?.[areaKey]?.catalog ?? null,
          referenceKind: "studies-catalogue-section",
          reason,
        }))).sort((a, b) => a.topicId.localeCompare(b.topicId) || a.areaKey.localeCompare(b.areaKey)),
      destinations: mathematicsDestinations.sort((a, b) => a.areaKey.localeCompare(b.areaKey)),
      duplicateContentCandidates,
    },
    resourceLinks,
    findings: sortedFindings,
  };
}

/**
 * Optional live URL probe for CI. Structural validation is deterministic;
 * network outcomes are recorded separately and are advisory unless a resource
 * is explicitly marked required: true in its owning resource record.
 */
export async function checkExternalResourceReachability(report, {
  fetchImpl = globalThis.fetch,
  concurrency = 8,
  timeoutMs = 6500,
  retries = 1,
} = {}) {
  if (typeof fetchImpl !== "function") {
    for (const link of report.resourceLinks ?? []) link.reachability = "not-available";
    return report;
  }

  const urls = [...new Set((report.resourceLinks ?? []).map((link) => link.url).filter(Boolean))].sort();
  const outcomes = new Map();
  let cursor = 0;

  async function checkOne(url) {
    let finalState = "unreachable";
    let message = "Request failed";
    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        const response = await fetchImpl(url, {
          method: "HEAD",
          redirect: "follow",
          signal: AbortSignal.timeout(timeoutMs),
        });
        let checkedResponse = response;
        if (response.status === 404 || response.status === 405 || response.status === 501) {
          checkedResponse = await fetchImpl(url, {
            method: "GET",
            headers: { Range: "bytes=0-0" },
            redirect: "follow",
            signal: AbortSignal.timeout(timeoutMs),
          });
        }
        if (checkedResponse.ok || checkedResponse.status === 304) {
          finalState = "reachable";
          message = "HTTP " + checkedResponse.status;
          break;
        }
        // HTTP 418 is used by some hosts as an automated-client challenge; it does not prove the resource is gone.
        if (checkedResponse.status === 403 || checkedResponse.status === 418 || checkedResponse.status === 429) {
          finalState = "blocked";
          message = "HTTP " + checkedResponse.status + " does not establish whether the resource is unavailable";
          break;
        }
        finalState = checkedResponse.status >= 500 ? "unreachable" : "unreachable";
        message = "HTTP " + checkedResponse.status;
      } catch (error) {
        if (error instanceof TypeError || error?.name === "TimeoutError" || error?.name === "AbortError") {
          finalState = "blocked";
          message = "The network client could not confirm the destination within the probe limits; reachability remains unconfirmed";
        } else {
          finalState = "unreachable";
          message = String(error?.name || error?.message || "network request failed").slice(0, 160);
        }
      }
    }
    outcomes.set(url, { reachability: finalState, message });
  }

  async function worker() {
    while (cursor < urls.length) {
      const url = urls[cursor++];
      await checkOne(url);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, urls.length) }, () => worker()));

  for (const link of report.resourceLinks ?? []) {
    const outcome = outcomes.get(link.url);
    if (!outcome) continue;
    link.reachability = outcome.reachability;
    link.reachabilityMessage = outcome.message;
    if (outcome.reachability === "unreachable") {
      addFinding(report.findings, link.required ? "error" : "warning",
        "external-resource-unreachable", "quant-trading",
        "A curated external learning resource did not respond successfully to a bounded HTTP check.", {
          reference: link.topicId + ":" + link.title,
          url: link.url,
          required: link.required,
          result: outcome.message,
        });
    } else if (outcome.reachability === "blocked") {
      addFinding(report.findings, "warning", "external-resource-check-blocked", "quant-trading",
        "The resource host denied automated link verification; reachability remains unconfirmed.", {
          reference: link.topicId + ":" + link.title,
          url: link.url,
          result: outcome.message,
        });
    }
  }

  report.findings.sort((a, b) => a.severity.localeCompare(b.severity)
    || a.code.localeCompare(b.code)
    || String(a.sectionId ?? "").localeCompare(String(b.sectionId ?? ""))
    || String(a.reference ?? "").localeCompare(String(b.reference ?? "")));
  for (const section of report.sections ?? []) {
    const sectionFindings = report.findings.filter((finding) => finding.sectionId === section.id);
    section.severity = sectionFindings.some((finding) => finding.severity === "error")
      ? "error"
      : sectionFindings.some((finding) => finding.severity === "warning") ? "warning" : "clear";
    section.findingCounts = {
      errors: sectionFindings.filter((finding) => finding.severity === "error").length,
      warnings: sectionFindings.filter((finding) => finding.severity === "warning").length,
      info: sectionFindings.filter((finding) => finding.severity === "info").length,
    };
  }
  report.summary.errorCount = report.findings.filter((finding) => finding.severity === "error").length;
  report.summary.warningCount = report.findings.filter((finding) => finding.severity === "warning").length;
  report.summary.infoCount = report.findings.filter((finding) => finding.severity === "info").length;
  report.summary.status = report.summary.errorCount ? "failed"
    : report.summary.warningCount ? "advisories" : "passed";
  report.summary.resourceReachability = {
    reachable: report.resourceLinks.filter((link) => link.reachability === "reachable").length,
    unreachable: report.resourceLinks.filter((link) => link.reachability === "unreachable").length,
    blocked: report.resourceLinks.filter((link) => link.reachability === "blocked").length,
    notChecked: report.resourceLinks.filter((link) => link.reachability === "not-checked").length,
  };
  return report;
}
