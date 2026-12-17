/**
 * Dependency graph for curriculum-quality evidence already declared by
 * discipline-owned registrations and profiles.
 *
 * It reads stable IDs and provenance metadata only. It does not create a
 * second curriculum registry, copy learning content or inspect learner data.
 *
 * Edges point from a dependent item to the evidence/prerequisite it depends on.
 * Revalidation walks reverse edges to identify downstream evidence to refresh.
 */
const nonEmpty = value => typeof value === "string" && value.trim().length > 0;
const encode = value => encodeURIComponent(String(value ?? ""));
const nodeId = (kind, ...parts) => kind + "/" + parts.map(encode).join("/");
const stableJson = value => {
  if (Array.isArray(value)) return "[" + value.map(stableJson).join(",") + "]";
  if (value && typeof value === "object") {
    return "{" + Object.keys(value).sort().map(key => encode(key) + ":" + stableJson(value[key])).join(",") + "}";
  }
  return JSON.stringify(value);
};

export const curriculumQualityContentNodeId = (disciplineId, contentId) =>
  nodeId("content", disciplineId, contentId);
export const curriculumQualityProfileNodeId = (disciplineId, profileId) =>
  nodeId("profile", disciplineId, profileId);
export const curriculumQualityOutcomeNodeId = (disciplineId, profileId, outcomeId) =>
  nodeId("outcome", disciplineId, profileId, outcomeId);
export const curriculumQualityReferenceNodeId = (disciplineId, profileId, referenceId) =>
  nodeId("reference", disciplineId, profileId, referenceId);
export const curriculumQualitySourceNodeId = (disciplineId, profileId, sourcePath) =>
  nodeId("source", disciplineId, profileId, sourcePath);

/**
 * Build a deterministic, serialisable evidence graph.
 * Missing targets are retained as unresolved nodes; they are never discarded.
 */
export function buildCurriculumQualityDependencyGraph(registrations = []) {
  const source = Array.isArray(registrations) ? registrations : [];
  const nodes = new Map();
  const dependencies = new Map();
  const unresolvedDependencies = [];
  const issues = [];
  const contentItems = [];

  const addNode = node => {
    const existing = nodes.get(node.id);
    if (!existing) {
      nodes.set(node.id, node);
      return;
    }
    if (stableJson(existing) !== stableJson(node)) {
      issues.push({
        code: "curriculum-quality-dependency-node-collision",
        nodeId: node.id,
        message: "Two different evidence records resolve to the same stable dependency node ID."
      });
    }
  };

  const addDependency = (dependentId, dependencyId, reason, details = {}) => {
    if (!nodes.has(dependentId)) {
      issues.push({
        code: "curriculum-quality-dependent-node-missing",
        nodeId: dependentId,
        message: "A dependency edge has no registered dependent node."
      });
      return;
    }
    if (!nodes.has(dependencyId)) {
      addNode({
        id: dependencyId,
        kind: "unresolved",
        disciplineId: details.ownerDisciplineId ?? null,
        contentId: details.contentId ?? null,
        resolved: false
      });
      unresolvedDependencies.push({
        dependentId,
        dependencyId,
        reason,
        ownerDisciplineId: details.ownerDisciplineId ?? null,
        contentId: details.contentId ?? null
      });
    }
    const key = [dependentId, dependencyId, reason].join("\u0000");
    dependencies.set(key, { dependentId, dependencyId, reason });
  };

  const addContentEvidence = (dependentId, reference, reason, details = {}) => {
    const contentId = typeof reference === "string" ? reference : reference?.contentId;
    const locator = typeof reference === "object" ? reference?.locator : null;
    const ownerDisciplineId = details.ownerDisciplineId ?? details.disciplineId;
    if (!nonEmpty(ownerDisciplineId) || !nonEmpty(contentId)) {
      issues.push({
        code: "curriculum-quality-dependency-reference-invalid",
        nodeId: dependentId,
        message: "An evidence dependency must identify its owner discipline and stable content ID."
      });
      return;
    }
    const targetId = curriculumQualityContentNodeId(ownerDisciplineId, contentId);
    if (nonEmpty(locator)) {
      const locationId = nodeId("location", ownerDisciplineId, contentId, reason, locator);
      addNode({
        id: locationId,
        kind: "content-location",
        disciplineId: ownerDisciplineId,
        contentId,
        locator,
        evidenceKind: reason
      });
      addDependency(dependentId, locationId, reason + "-location");
      addDependency(locationId, targetId, "location-content", { ownerDisciplineId, contentId });
    } else {
      addDependency(dependentId, targetId, reason, { ownerDisciplineId, contentId });
    }
  };

  // Register all content first so cross-discipline prerequisites can resolve.
  for (const registration of source) {
    const disciplineId = registration?.descriptor?.id;
    if (!nonEmpty(disciplineId)) continue;
    const content = Array.isArray(registration.content) ? registration.content : [];
    const seen = new Set();
    for (const item of content) {
      if (!nonEmpty(item?.id)) continue;
      const id = curriculumQualityContentNodeId(disciplineId, item.id);
      if (seen.has(item.id)) {
        issues.push({
          code: "curriculum-quality-dependency-content-id-duplicate",
          nodeId: id,
          disciplineId,
          contentId: item.id,
          message: "A discipline registration contains duplicate content IDs."
        });
      }
      seen.add(item.id);
      addNode({
        id,
        kind: "content",
        disciplineId,
        contentId: item.id,
        contentKind: item.kind ?? null,
        sourcePath: item.sourcePath ?? null,
        sourceLocator: item.sourceLocator ?? null,
        revision: item.revision ?? item.sourceRevision ?? null,
        contentHash: item.contentHash ?? null
      });
      contentItems.push({ disciplineId, item, nodeId: id });
    }
  }

  // Existing registration-level prerequisites remain the source of truth.
  for (const { disciplineId, item, nodeId: dependentId } of contentItems) {
    const prerequisites = Array.isArray(item.prerequisiteIds) ? item.prerequisiteIds : [];
    for (const prerequisiteId of prerequisites) {
      if (!nonEmpty(prerequisiteId)) continue;
      addDependency(
        dependentId,
        curriculumQualityContentNodeId(disciplineId, prerequisiteId),
        "content-prerequisite",
        { ownerDisciplineId: disciplineId, contentId: prerequisiteId }
      );
    }
  }

  for (const registration of source) {
    const disciplineId = registration?.descriptor?.id;
    if (!nonEmpty(disciplineId)) continue;
    const profiles = Array.isArray(registration.curriculumQualityProfiles)
      ? registration.curriculumQualityProfiles : [];
    const content = Array.isArray(registration.content) ? registration.content : [];
    const contentIds = new Set(content.filter(item => nonEmpty(item?.id)).map(item => item.id));

    profiles.forEach((profile, profileIndex) => {
      const profileId = nonEmpty(profile?.profileId) ? profile.profileId : "unidentified-" + profileIndex;
      const profileNode = curriculumQualityProfileNodeId(disciplineId, profileId);
      addNode({
        id: profileNode,
        kind: "profile",
        disciplineId,
        profileId,
        unitId: profile?.unitId ?? null,
        profileRevision: profile?.profileRevision ?? null,
        contractVersion: profile?.contractVersion ?? null
      });

      if (nonEmpty(profile?.unitId) && contentIds.has(profile.unitId)) {
        addDependency(profileNode, curriculumQualityContentNodeId(disciplineId, profile.unitId), "profile-unit");
      }

      const sourceEvidence = profile?.sourceEvidence ?? {};
      const declaredSourcePaths = Array.isArray(sourceEvidence.sourcePaths) ? sourceEvidence.sourcePaths : [];
      const sourceFiles = Array.isArray(sourceEvidence.sourceFiles) ? sourceEvidence.sourceFiles : [];
      const sourceFileByPath = new Map(sourceFiles.filter(file => nonEmpty(file?.path)).map(file => [file.path, file]));
      const allSourcePaths = [...new Set([
        ...declaredSourcePaths.filter(nonEmpty),
        ...sourceFiles.map(file => file?.path).filter(nonEmpty)
      ])];
      for (const sourcePath of allSourcePaths) {
        const file = sourceFileByPath.get(sourcePath) ?? {};
        const sourceNode = curriculumQualitySourceNodeId(disciplineId, profileId, sourcePath);
        addNode({
          id: sourceNode,
          kind: "source",
          disciplineId,
          profileId,
          sourcePath,
          revision: file.revision ?? sourceEvidence.sourceRevision ?? null,
          contentHash: file.contentHash ?? null,
          lastVerifiedAt: file.lastVerifiedAt ?? sourceEvidence.lastVerifiedAt ?? null
        });
        addDependency(profileNode, sourceNode, "profile-source");
      }

      for (const prerequisite of Array.isArray(profile?.prerequisites) ? profile.prerequisites : []) {
        const ownerDisciplineId = prerequisite?.ownerDisciplineId ?? disciplineId;
        const prerequisiteContentId = prerequisite?.contentId;
        if (!nonEmpty(ownerDisciplineId) || !nonEmpty(prerequisiteContentId)) continue;
        const dependentId = nonEmpty(profile?.unitId) && contentIds.has(profile.unitId)
          ? curriculumQualityContentNodeId(disciplineId, profile.unitId)
          : profileNode;
        addDependency(
          dependentId,
          curriculumQualityContentNodeId(ownerDisciplineId, prerequisiteContentId),
          "profile-prerequisite",
          { ownerDisciplineId, contentId: prerequisiteContentId }
        );
      }

      for (const reference of Array.isArray(profile?.references) ? profile.references : []) {
        if (!nonEmpty(reference?.id)) continue;
        const referenceNode = curriculumQualityReferenceNodeId(disciplineId, profileId, reference.id);
        addNode({
          id: referenceNode,
          kind: "reference",
          disciplineId,
          profileId,
          referenceId: reference.id,
          title: reference.title ?? null,
          edition: reference.edition ?? null,
          sections: Array.isArray(reference.sections) ? [...reference.sections] : [],
          sourceUrl: reference.sourceUrl ?? null,
          verificationStatus: reference.verificationStatus ?? null,
          revision: reference.revision ?? null,
          contentHash: reference.contentHash ?? null
        });
        addDependency(profileNode, referenceNode, "profile-reference");
      }

      for (const outcome of Array.isArray(profile?.outcomes) ? profile.outcomes : []) {
        if (!nonEmpty(outcome?.id)) continue;
        const outcomeNode = curriculumQualityOutcomeNodeId(disciplineId, profileId, outcome.id);
        addNode({ id: outcomeNode, kind: "outcome", disciplineId, profileId, outcomeId: outcome.id });
        addDependency(profileNode, outcomeNode, "profile-outcome");
        const evidence = outcome.evidence ?? {};
        for (const kind of ["teaching", "demonstration", "practice", "assessment"]) {
          const references = Array.isArray(evidence[kind]) ? evidence[kind] : [];
          for (const reference of references) {
            addContentEvidence(outcomeNode, reference, "outcome-" + kind, { disciplineId });
          }
        }
      }

      // Optional topic/concept records arrive through the topic-evidence
      // adapter. This graph consumes them without owning their schema.
      for (const topic of Array.isArray(profile?.topicEvidence) ? profile.topicEvidence : []) {
        if (!nonEmpty(topic?.topicId)) continue;
        const topicNode = nodeId("topic", disciplineId, profileId, topic.topicId);
        addNode({
          id: topicNode,
          kind: "topic",
          disciplineId,
          profileId,
          topicId: topic.topicId,
          title: topic.title ?? null,
          scopeClass: topic.scopeClass ?? null,
          sourcePath: topic.sourcePath ?? null,
          sourceLocator: topic.sourceLocator ?? null
        });
        addDependency(profileNode, topicNode, "profile-topic");
        if (nonEmpty(topic.evidenceContentId)) {
          addContentEvidence(topicNode, topic.evidenceContentId, "topic-anchor", { disciplineId });
        }
        if (nonEmpty(topic.sourcePath)) {
          const topicSourceNode = curriculumQualitySourceNodeId(disciplineId, profileId, topic.sourcePath);
          if (!nodes.has(topicSourceNode)) {
            addNode({
              id: topicSourceNode,
              kind: "source",
              disciplineId,
              profileId,
              sourcePath: topic.sourcePath,
              revision: sourceEvidence.sourceRevision ?? null,
              contentHash: null,
              lastVerifiedAt: sourceEvidence.lastVerifiedAt ?? null
            });
          }
          addDependency(topicNode, topicSourceNode, "topic-source");
        }

        // Lesson-specific evidence is a graph projection over existing lesson IDs.
        // It links the lesson, outcome mapping and each instructional component.
        for (const lesson of Array.isArray(topic.lessons) ? topic.lessons : []) {
          if (!nonEmpty(lesson?.lessonId)) continue;
          const lessonNode = nodeId("lesson-evidence", disciplineId, profileId, topic.topicId, lesson.lessonId);
          addNode({
            id: lessonNode,
            kind: "lesson-evidence",
            disciplineId,
            profileId,
            topicId: topic.topicId,
            lessonId: lesson.lessonId,
            archetype: lesson.archetype ?? null,
            outcomeIds: Array.isArray(lesson.outcomeIds) ? [...lesson.outcomeIds] : []
          });
          addDependency(lessonNode, topicNode, "lesson-topic");
          addContentEvidence(lessonNode, lesson.lessonId, "lesson-source", {disciplineId});
          for (const outcomeId of Array.isArray(lesson.outcomeIds) ? lesson.outcomeIds : []) {
            addDependency(lessonNode,
              curriculumQualityOutcomeNodeId(disciplineId, profileId, outcomeId),
              "lesson-outcome");
          }
          for (const component of Array.isArray(lesson.components) ? lesson.components : []) {
            if (!nonEmpty(component?.kind)) continue;
            const componentNode = nodeId("lesson-component", disciplineId, profileId,
              topic.topicId, lesson.lessonId, component.kind);
            addNode({
              id: componentNode,
              kind: "lesson-component",
              disciplineId,
              profileId,
              topicId: topic.topicId,
              lessonId: lesson.lessonId,
              componentKind: component.kind
            });
            addDependency(lessonNode, componentNode, "lesson-component");
            for (const reference of Array.isArray(component.evidence) ? component.evidence : []) {
              addContentEvidence(componentNode, reference, "lesson-component-" + component.kind, {disciplineId});
            }
          }
        }

        for (const concept of Array.isArray(topic.concepts) ? topic.concepts : []) {
          if (!nonEmpty(concept?.id)) continue;
          const conceptNode = nodeId("concept", disciplineId, profileId, topic.topicId, concept.id);
          addNode({
            id: conceptNode,
            kind: "concept",
            disciplineId,
            profileId,
            topicId: topic.topicId,
            conceptId: concept.id,
            title: concept.title ?? null
          });
          addDependency(conceptNode, topicNode, "concept-topic");
          const conceptLessonIds = new Set();
          for (const element of Array.isArray(concept.canonicalElements) ? concept.canonicalElements : []) {
            for (const reference of Array.isArray(element?.evidence) ? element.evidence : []) {
              if (nonEmpty(reference?.contentId) && Array.isArray(topic.lessons)
                && topic.lessons.some(lesson => lesson?.lessonId === reference.contentId)) conceptLessonIds.add(reference.contentId);
            }
          }
          for (const example of Array.isArray(concept.workedExamples) ? concept.workedExamples : []) {
            if (Array.isArray(topic.lessons) && topic.lessons.some(lesson => lesson?.lessonId === example?.contentId)) conceptLessonIds.add(example.contentId);
          }
          for (const asset of Array.isArray(concept.illustration?.assets) ? concept.illustration.assets : []) {
            if (Array.isArray(topic.lessons) && topic.lessons.some(lesson => lesson?.lessonId === asset?.contentId)) conceptLessonIds.add(asset.contentId);
          }
          for (const family of Array.isArray(concept.practiceFamilies) ? concept.practiceFamilies : []) {
            for (const stage of Array.isArray(family?.stages) ? family.stages : []) {
              for (const reference of Array.isArray(stage?.evidence) ? stage.evidence : []) {
                if (Array.isArray(topic.lessons) && topic.lessons.some(lesson => lesson?.lessonId === reference?.contentId)) conceptLessonIds.add(reference.contentId);
              }
            }
          }
          for (const lessonId of conceptLessonIds) {
            addDependency(conceptNode,
              nodeId("lesson-evidence", disciplineId, profileId, topic.topicId, lessonId),
              "concept-lesson-evidence");
          }

          for (const element of Array.isArray(concept.canonicalElements) ? concept.canonicalElements : []) {
            const elementNode = nodeId("concept-element", disciplineId, profileId, topic.topicId, concept.id, element.kind ?? "unknown");
            addNode({
              id: elementNode,
              kind: "concept-element",
              disciplineId,
              profileId,
              topicId: topic.topicId,
              conceptId: concept.id,
              elementKind: element.kind ?? null
            });
            addDependency(conceptNode, elementNode, "concept-canonical-element");
            for (const evidenceReference of Array.isArray(element.evidence) ? element.evidence : []) {
              addContentEvidence(elementNode, evidenceReference, "concept-" + String(element.kind ?? "element"), { disciplineId });
            }
          }

          const illustration = concept.illustration;
          if (illustration && typeof illustration === "object") {
            const illustrationNode = nodeId("illustration", disciplineId, profileId, topic.topicId, concept.id);
            addNode({
              id: illustrationNode,
              kind: "illustration-decision",
              disciplineId,
              profileId,
              topicId: topic.topicId,
              conceptId: concept.id,
              applicability: illustration.applicability ?? null,
              reason: illustration.reason ?? null
            });
            addDependency(conceptNode, illustrationNode, "concept-illustration");
            for (const asset of Array.isArray(illustration.assets) ? illustration.assets : []) {
              const assetNode = nodeId("visual-asset", disciplineId, profileId, asset?.id ?? "unidentified", asset?.assetRef ?? "");
              addNode({
                id: assetNode,
                kind: "visual-asset",
                disciplineId,
                profileId,
                topicId: topic.topicId,
                conceptId: concept.id,
                assetId: asset?.id ?? null,
                assetRef: asset?.assetRef ?? null,
                assetFilePath: asset?.assetFilePath ?? null,
                purpose: asset?.purpose ?? null,
                caption: asset?.caption ?? null,
                altText: asset?.altText ?? null,
                labels: Array.isArray(asset?.labels) ? [...asset.labels] : [],
                units: Array.isArray(asset?.units) ? [...asset.units] : [],
                scale: asset?.scale ?? null,
                attribution: asset?.attribution ?? null
              });
              addDependency(illustrationNode, assetNode, "illustration-asset");
              if (nonEmpty(asset?.contentId)) {
                addContentEvidence(assetNode, asset.contentId, "illustration-anchor", { disciplineId });
              }
            }
          }

          for (const example of Array.isArray(concept.workedExamples) ? concept.workedExamples : []) {
            if (!nonEmpty(example?.id)) continue;
            const exampleNode = nodeId("worked-example", disciplineId, profileId, topic.topicId, concept.id, example.id);
            addNode({
              id: exampleNode,
              kind: "worked-example",
              disciplineId,
              profileId,
              topicId: topic.topicId,
              conceptId: concept.id,
              exampleId: example.id,
              locator: example.locator ?? null,
              methodSelection: example.methodSelection ?? null,
              setup: example.setup ?? null,
              reasoningSteps: Array.isArray(example.reasoningSteps) ? [...example.reasoningSteps] : [],
              interpretation: example.interpretation ?? null,
              resultCheck: example.resultCheck ?? null
            });
            addDependency(conceptNode, exampleNode, "concept-worked-example");
            addContentEvidence(exampleNode, example, "worked-example-source", { disciplineId });
          }

          for (const family of Array.isArray(concept.practiceFamilies) ? concept.practiceFamilies : []) {
            if (!nonEmpty(family?.id)) continue;
            const familyNode = nodeId("practice-family", disciplineId, profileId, topic.topicId, concept.id, family.id);
            addNode({
              id: familyNode,
              kind: "practice-family",
              disciplineId,
              profileId,
              topicId: topic.topicId,
              conceptId: concept.id,
              familyId: family.id,
              title: family.title ?? null,
              family: family.family ?? null,
              requiredStages: Array.isArray(family.requiredStages) ? [...family.requiredStages] : ["guided", "independent"]
            });
            addDependency(conceptNode, familyNode, "concept-practice-family");
            for (const stage of Array.isArray(family.stages) ? family.stages : []) {
              const stageNode = nodeId("practice-stage", disciplineId, profileId, topic.topicId, concept.id, family.id, stage.stage ?? "unknown");
              addNode({
                id: stageNode,
                kind: "practice-stage",
                disciplineId,
                profileId,
                topicId: topic.topicId,
                conceptId: concept.id,
                familyId: family.id,
                stage: stage.stage ?? null
              });
              addDependency(familyNode, stageNode, "practice-family-stage");
              for (const evidenceReference of Array.isArray(stage.evidence) ? stage.evidence : []) {
                addContentEvidence(stageNode, evidenceReference, "practice-" + String(stage.stage ?? "stage"), { disciplineId });
              }
            }
          }
        }
      }

      for (const requirement of Array.isArray(profile?.domainRequirements) ? profile.domainRequirements : []) {
        if (!nonEmpty(requirement?.id)) continue;
        const requirementNode = nodeId("domain-requirement", disciplineId, profileId, requirement.id);
        addNode({
          id: requirementNode,
          kind: "domain-requirement",
          disciplineId,
          profileId,
          requirementId: requirement.id,
          validationMode: requirement.validationMode ?? null,
          applicability: requirement.applicability ?? null
        });
        addDependency(profileNode, requirementNode, "profile-domain-requirement");
        for (const contentId of Array.isArray(requirement.evidenceContentIds) ? requirement.evidenceContentIds : []) {
          addContentEvidence(requirementNode, contentId, "domain-requirement-evidence", { disciplineId });
        }
      }
    });
  }

  const edgeList = [...dependencies.values()].sort((a, b) =>
    a.dependentId.localeCompare(b.dependentId)
    || a.dependencyId.localeCompare(b.dependencyId)
    || a.reason.localeCompare(b.reason)
  );
  const nodeList = [...nodes.values()].sort((a, b) => a.id.localeCompare(b.id));
  const cycles = findDependencyCycles(nodeList.map(node => node.id), edgeList);
  unresolvedDependencies.sort((a, b) =>
    a.dependentId.localeCompare(b.dependentId) || a.dependencyId.localeCompare(b.dependencyId)
  );
  issues.sort((a, b) => a.code.localeCompare(b.code) || String(a.nodeId).localeCompare(String(b.nodeId)));

  return {
    schemaVersion: 1,
    direction: "dependent-to-dependency",
    nodes: nodeList,
    dependencies: edgeList,
    unresolvedDependencies,
    cycles,
    issues,
    summary: {
      nodeCount: nodeList.length,
      dependencyCount: edgeList.length,
      unresolvedDependencyCount: unresolvedDependencies.length,
      cycleCount: cycles.length,
      issueCount: issues.length
    }
  };
}

function findDependencyCycles(nodeIds, edgeList) {
  const adjacency = new Map(nodeIds.map(id => [id, []]));
  for (const edge of edgeList) {
    if (!adjacency.has(edge.dependentId)) adjacency.set(edge.dependentId, []);
    if (adjacency.has(edge.dependencyId)) adjacency.get(edge.dependentId).push(edge.dependencyId);
  }
  for (const neighbours of adjacency.values()) neighbours.sort();

  const state = new Map();
  const stackIndex = new Map();
  const cycles = [];
  const seen = new Set();
  for (const root of [...adjacency.keys()].sort()) {
    if (state.get(root) === 2) continue;
    const stack = [{ id: root, next: 0 }];
    state.set(root, 1);
    stackIndex.set(root, 0);
    while (stack.length) {
      const frame = stack[stack.length - 1];
      const neighbours = adjacency.get(frame.id) ?? [];
      if (frame.next < neighbours.length) {
        const next = neighbours[frame.next++];
        const nextState = state.get(next) ?? 0;
        if (nextState === 0) {
          state.set(next, 1);
          stackIndex.set(next, stack.length);
          stack.push({ id: next, next: 0 });
        } else if (nextState === 1) {
          const start = stackIndex.get(next);
          const cycle = stack.slice(start).map(item => item.id).concat(next);
          const key = canonicalCycleKey(cycle);
          if (!seen.has(key)) {
            seen.add(key);
            cycles.push(cycle);
          }
        }
      } else {
        state.set(frame.id, 2);
        stackIndex.delete(frame.id);
        stack.pop();
      }
    }
  }
  return cycles.sort((a, b) => a.join("|").localeCompare(b.join("|")));
}
function canonicalCycleKey(cycle) {
  const body = cycle.slice(0, -1);
  if (!body.length) return "";
  return body.map((_, index) => body.slice(index).concat(body.slice(0, index)).join("|")).sort()[0];
}

/** Return downstream evidence invalidated by one or more changed node IDs. */
export function findAffectedCurriculumQualityEvidence(graph, changedNodeIds = []) {
  const changed = [...new Set((Array.isArray(changedNodeIds) ? changedNodeIds : []).filter(nonEmpty))].sort();
  const reverse = new Map();
  for (const edge of Array.isArray(graph?.dependencies) ? graph.dependencies : []) {
    if (!reverse.has(edge.dependencyId)) reverse.set(edge.dependencyId, new Set());
    reverse.get(edge.dependencyId).add(edge.dependentId);
  }
  const affected = new Set();
  const visited = new Set(changed);
  const queue = [...changed];
  while (queue.length) {
    const current = queue.shift();
    for (const dependent of reverse.get(current) ?? []) {
      if (visited.has(dependent)) continue;
      visited.add(dependent);
      affected.add(dependent);
      queue.push(dependent);
    }
  }
  return {
    changedNodeIds: changed,
    affectedNodeIds: [...affected].sort(),
    invalidatedNodeIds: [...new Set([...changed, ...affected])].sort()
  };
}


const GLOBAL_CURRICULUM_CONTRACT_FILES = new Set([
  "docs/CURRICULUM_DESIGN_STANDARD.md",
  "QUESTION_AUTHORING_STANDARD.md",
  "shared/studies/contracts.ts",
  "shared/studies/academic-taxonomy.json",
  "shared/studies/registrations.ts",
  "shared/studies/registry.ts",
  "shared/studies/curriculum-quality-parameters.json",
  "shared/studies/curriculum-quality-contract.mjs",
  "shared/studies/curriculum-quality-dependencies.mjs",
  "shared/studies/curriculum-quality-assets.mjs",
  "scripts/validate-content-registrations.mjs"
]);
const GLOBAL_CURRICULUM_CONTRACT_PREFIXES = [
  "metallurgy-source/question-quality/core/",
  "metallurgy-source/question-quality/profiles/",
  "metallurgy-source/question-quality/adapters/"
];
const COURSE_SOURCE_ROOTS = [
  "probability-source/","statistics-source/","linear-algebra-source/",
  "logical-reasoning-source/","metallurgy-source/","probability/",
  "statistics/","linear-algebra/","logical-reasoning/","metallurgy/",
  "quant-trading/","calculus/","combinatorics/","game-theory/",
  "humanities/","computer-science/"
];
const SOURCE_FILE_EXTENSION = /\.(?:ts|tsx|js|jsx|mjs|cjs|json|md|mdx|tex|csv|svg|png|webp|jpe?g|gif|avif|pdf)$/i;

function normaliseRepositoryPath(value) {
  return String(value ?? "").replaceAll("\\","/").replace(/^\.\/+/,"").replace(/^\/+/,"");
}
function isGeneratedOutputPath(path) {
  return /(^|\/)(?:_next|\.next|node_modules|out|dist|coverage)(\/|$)/.test(path)
    || /(^|\/)(?:index|404)\.html$/.test(path)
    || /\.(?:source-commit|txt)$/.test(path);
}
function isCourseSourceChange(path) {
  return COURSE_SOURCE_ROOTS.some(root => path.startsWith(root))
    && SOURCE_FILE_EXTENSION.test(path)
    && !isGeneratedOutputPath(path)
    && !/(?:^|[.-])(?:test|spec)\.(?:mjs|cjs|js|ts|tsx)$/.test(path)
    && !/(?:^|\/)package(?:-lock)?\.json$/.test(path);
}
function isGlobalCurriculumContractChange(path) {
  return GLOBAL_CURRICULUM_CONTRACT_FILES.has(path)
    || GLOBAL_CURRICULUM_CONTRACT_PREFIXES.some(prefix => path.startsWith(prefix));
}

/** Map a base-to-head path diff to affected source-owned curriculum evidence. */
export function findChangedCurriculumQualityEvidence(graph, changedPaths = []) {
  const paths = [...new Set((Array.isArray(changedPaths) ? changedPaths : [])
    .map(normaliseRepositoryPath).filter(nonEmpty))].sort();
  const nodes = Array.isArray(graph?.nodes) ? graph.nodes : [];
  const nodesBySourcePath = new Map();
  for (const node of nodes) {
    for (const declaredPath of [node?.sourcePath,node?.assetFilePath]) {
      const sourcePath = normaliseRepositoryPath(declaredPath);
      if (!sourcePath) continue;
      if (!nodesBySourcePath.has(sourcePath)) nodesBySourcePath.set(sourcePath,[]);
      nodesBySourcePath.get(sourcePath).push(node.id);
    }
  }

  const globalContractPaths = paths.filter(isGlobalCurriculumContractChange);
  const mappedSourcePaths = [];
  const changedNodeIds = new Set();
  const unmappedSourcePaths = [];
  for (const path of paths) {
    if (isGlobalCurriculumContractChange(path)) continue;
    const matches = nodesBySourcePath.get(path) ?? [];
    if (matches.length) {
      mappedSourcePaths.push(path);
      for (const id of matches) changedNodeIds.add(id);
    } else if (isCourseSourceChange(path)) unmappedSourcePaths.push(path);
  }
  if (globalContractPaths.length) {
    for (const node of nodes) if (node?.kind === "profile" && nonEmpty(node.id)) changedNodeIds.add(node.id);
  }

  const impact = findAffectedCurriculumQualityEvidence(graph,[...changedNodeIds]);
  const globalInvalidatedNodeIds = globalContractPaths.length ? nodes.map(node=>node.id).filter(nonEmpty).sort() : [];
  const changedSet = new Set(impact.changedNodeIds);
  const affectedNodeIds = [...new Set([
    ...impact.affectedNodeIds,
    ...globalInvalidatedNodeIds.filter(id=>!changedSet.has(id))
  ])].sort();
  const invalidatedNodeIds = [...new Set([...impact.invalidatedNodeIds,...globalInvalidatedNodeIds])].sort();
  const nodeById = new Map(nodes.map(node=>[node.id,node]));
  const describe = id => {
    const node=nodeById.get(id);
    if(!node) return {id};
    return {
      id,kind:node.kind,disciplineId:node.disciplineId??null,profileId:node.profileId??null,
      contentId:node.contentId??null,topicId:node.topicId??null,conceptId:node.conceptId??null,
      sourcePath:node.sourcePath??null,assetFilePath:node.assetFilePath??null
    };
  };
  return {
    schemaVersion:1,
    changedPaths:paths,
    globalContractPaths,
    mappedSourcePaths:mappedSourcePaths.sort(),
    unmappedSourcePaths:unmappedSourcePaths.sort(),
    changedNodeIds:impact.changedNodeIds,
    affectedNodeIds,
    invalidatedNodeIds,
    globalInvalidatedNodeIds,
    affectedEvidence:affectedNodeIds.map(describe),
    invalidatedEvidence:invalidatedNodeIds.map(describe),
    summary:{
      changedPathCount:paths.length,
      globalContractChangeCount:globalContractPaths.length,
      mappedSourcePathCount:mappedSourcePaths.length,
      unmappedSourcePathCount:unmappedSourcePaths.length,
      changedNodeCount:impact.changedNodeIds.length,
      affectedNodeCount:affectedNodeIds.length,
      invalidatedNodeCount:invalidatedNodeIds.length,
      requiresReview:unmappedSourcePaths.length>0
    }
  };
}

/**
 * Compare two graph snapshots. Metadata changes under stable IDs (e.g.
 * reference editions, visual assets or source fingerprints) invalidate the
 * corresponding evidence and all affected downstream nodes.
 */
export function diffCurriculumQualityDependencyGraphs(previous, current) {
  const previousNodes = new Map((previous?.nodes ?? []).map(node => [node.id, node]));
  const currentNodes = new Map((current?.nodes ?? []).map(node => [node.id, node]));
  const allNodeIds = new Set([...previousNodes.keys(), ...currentNodes.keys()]);
  const addedNodeIds = [];
  const removedNodeIds = [];
  const updatedNodeIds = [];
  for (const id of allNodeIds) {
    const before = previousNodes.get(id);
    const after = currentNodes.get(id);
    if (!before) addedNodeIds.push(id);
    else if (!after) removedNodeIds.push(id);
    else if (stableJson(before) !== stableJson(after)) updatedNodeIds.push(id);
  }
  const edgeKey = edge => [edge.dependentId, edge.dependencyId, edge.reason].join("\u0000");
  const previousEdges = new Map((previous?.dependencies ?? []).map(edge => [edgeKey(edge), edge]));
  const currentEdges = new Map((current?.dependencies ?? []).map(edge => [edgeKey(edge), edge]));
  const addedDependencies = [...currentEdges].filter(([key]) => !previousEdges.has(key)).map(([, edge]) => edge);
  const removedDependencies = [...previousEdges].filter(([key]) => !currentEdges.has(key)).map(([, edge]) => edge);
  const changedByEdges = addedDependencies.concat(removedDependencies)
    .flatMap(edge => [edge.dependentId, edge.dependencyId]);
  const changedNodeIds = [...new Set([
    ...addedNodeIds, ...removedNodeIds, ...updatedNodeIds, ...changedByEdges
  ])].sort();
  const beforeImpact = findAffectedCurriculumQualityEvidence(previous, changedNodeIds);
  const afterImpact = findAffectedCurriculumQualityEvidence(current, changedNodeIds);
  const affectedNodeIds = [...new Set([
    ...beforeImpact.affectedNodeIds,
    ...afterImpact.affectedNodeIds
  ])].filter(id => !changedNodeIds.includes(id)).sort();

  return {
    schemaVersion: 1,
    changedNodeIds,
    addedNodeIds: addedNodeIds.sort(),
    removedNodeIds: removedNodeIds.sort(),
    updatedNodeIds: updatedNodeIds.sort(),
    addedDependencies: addedDependencies.sort((a, b) => edgeKey(a).localeCompare(edgeKey(b))),
    removedDependencies: removedDependencies.sort((a, b) => edgeKey(a).localeCompare(edgeKey(b))),
    affectedNodeIds,
    invalidatedNodeIds: [...new Set([...changedNodeIds, ...affectedNodeIds])].sort()
  };
}
