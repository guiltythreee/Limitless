import type {
  StudyCapability,
  StudyContentId,
  StudyContentRef,
  StudyContentReference,
  StudyCurriculumState,
  StudyCurriculumStateIndex,
  StudyDisciplineDescriptor,
  StudyDisciplineRegistration,
  StudyProgressSnapshot,
} from "./contracts";

const CAPABILITIES = new Set<StudyCapability>([
  "theory", "formulas", "examples", "practice", "assessment", "answer-review", "revision", "subject-tools", "bookmarks",
  "drafts", "timers", "attempt-history", "analytics", "goals", "mastery",
]);
const REFERENCE_PURPOSES = new Set<StudyContentReference["purpose"]>([
  "canonical", "contextual", "recommended",
]);
const PLAYER_MODES = new Set(["learn", "practice", "exam", "revision"]);

const isNonEmpty = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;

/** Return validation errors; never mutates or repairs a registration. */
export function validateStudyRegistration(
  registration: StudyDisciplineRegistration,
): string[] {
  const errors: string[] = [];
  const descriptor = registration?.descriptor;
  if (!descriptor || !isNonEmpty(descriptor.id)) return ["descriptor.id is required"];
  if (!Array.isArray(registration.content)) errors.push("content must be an array");
  if (!Array.isArray(registration.pathways)) errors.push("pathways must be an array");
  if (!Array.isArray(descriptor.capabilities)) errors.push("descriptor.capabilities must be an array");
  if (!isNonEmpty(descriptor.title)) errors.push("descriptor.title is required");
  if (!isNonEmpty(descriptor.route)) errors.push("descriptor.route is required");
  if (!["active", "planned"].includes(descriptor.status)) errors.push("descriptor.status is invalid");
  if (descriptor.kind !== undefined && !["discipline", "learning-domain"].includes(descriptor.kind)) {
    errors.push("descriptor.kind must be discipline or learning-domain");
  }

  const seenCapabilities = new Set<string>();
  for (const capability of descriptor.capabilities ?? []) {
    if (!CAPABILITIES.has(capability)) errors.push(`unknown capability: ${capability}`);
    if (seenCapabilities.has(capability)) errors.push(`duplicate capability: ${capability}`);
    seenCapabilities.add(capability);
  }

  if (registration.completionSource) {
    const source = registration.completionSource;
    if (source.type !== "explicit-id-array") errors.push("completionSource.type is invalid");
    if (!isNonEmpty(source.storageKey)) errors.push("completionSource.storageKey is required");
    if (source.field !== "completed") errors.push("completionSource.field must be completed");
    if (source.contentKind !== "lesson") errors.push("completionSource.contentKind must be lesson");
    if (Array.isArray(registration.content) && !registration.content.some((item) => item.kind === source.contentKind)) {
      errors.push("completionSource must reference a content kind present in the registration");
    }
  }

  const content = Array.isArray(registration.content) ? registration.content : [];
  const contentIds = new Set<StudyContentId>();
  for (const item of content) {
    if (!isNonEmpty(item.id)) {
      errors.push("content item id is required");
      continue;
    }
    if (item.disciplineId !== descriptor.id) errors.push(`content ${item.id} belongs to another discipline`);
    if (contentIds.has(item.id)) errors.push(`duplicate content id: ${item.id}`);
    contentIds.add(item.id);
    if (item.route !== undefined && !isNonEmpty(item.route)) {
      errors.push(`content ${item.id} has an empty route`);
    }
    // Every registered course must make an explicit capability declaration.
    // An empty array is valid: it means the course has been assessed and
    // currently offers none of the shared capabilities. Omission is ambiguous.
    if (item.kind === "course" && !Array.isArray(item.capabilities)) {
      errors.push(`course ${item.id} must explicitly declare capabilities (use [] when none apply)`);
    }
    if (item.difficulty !== undefined) {
      if (!item.difficulty || !isNonEmpty(item.difficulty.label)) {
        errors.push(`content ${item.id} difficulty.label is required`);
      }
      if (item.difficulty?.level !== undefined
        && (!Number.isFinite(item.difficulty.level) || item.difficulty.level < 1)) {
        errors.push(`content ${item.id} difficulty.level must be a positive finite number`);
      }
      if (item.difficulty?.level !== undefined && !isNonEmpty(item.difficulty.scale)) {
        errors.push(`content ${item.id} difficulty.scale is required when a level is supplied`);
      }
    }
    if (item.resource !== undefined) {
      if (item.kind !== "resource") {
        errors.push(`content ${item.id} resource metadata is only valid for resource content`);
      }
      for (const field of ["type", "url", "source", "attribution", "usageNote"] as const) {
        if (!isNonEmpty(item.resource?.[field])) {
          errors.push(`content ${item.id} resource.${field} is required`);
        }
      }
    }
    if (item.activity !== undefined) {
      if (item.kind !== "practice-set" && item.kind !== "assessment") {
        errors.push(`content ${item.id} activity binding is only valid for practice-set or assessment content`);
      }
      if (!isNonEmpty(item.activity?.playerCourseId)) {
        errors.push(`content ${item.id} activity.playerCourseId is required`);
      }
      if (item.activity?.questionRefs !== undefined && !Array.isArray(item.activity.questionRefs)) {
        errors.push(`content ${item.id} activity.questionRefs must be an array`);
      }
      const seenQuestionRefs = new Set<string>();
      for (const questionRef of item.activity?.questionRefs ?? []) {
        if (!isNonEmpty(questionRef?.courseId) || !isNonEmpty(questionRef?.questionId)) {
          errors.push(`content ${item.id} activity question references require courseId and questionId`);
          continue;
        }
        if (questionRef.courseId !== item.activity?.playerCourseId) {
          errors.push(`content ${item.id} activity question ref belongs to a different player course`);
        }
        if (seenQuestionRefs.has(questionRef.questionId)) {
          errors.push(`content ${item.id} activity repeats question ID: ${questionRef.questionId}`);
        }
        seenQuestionRefs.add(questionRef.questionId);
      }
      if (!Array.isArray(item.activity?.modes) || item.activity.modes.length === 0) {
        errors.push(`content ${item.id} activity.modes must contain at least one mode`);
      } else {
        const seenModes = new Set<string>();
        for (const mode of item.activity.modes) {
          if (!PLAYER_MODES.has(mode)) errors.push(`content ${item.id} activity has unknown player mode: ${mode}`);
          if (seenModes.has(mode)) errors.push(`content ${item.id} activity repeats player mode: ${mode}`);
          seenModes.add(mode);
        }
      }
    }
    if (item.capabilities) {
      const itemCapabilities = new Set<string>();
      for (const capability of item.capabilities) {
        if (!CAPABILITIES.has(capability)) errors.push("content " + item.id + " has unknown capability: " + capability);
        if (itemCapabilities.has(capability)) errors.push("content " + item.id + " repeats capability: " + capability);
        itemCapabilities.add(capability);
      }
    }
  }

  // Aliases resolve old IDs to an existing canonical item. They are not
  // catalogue entries and cannot shadow another canonical ID or alias.
  const aliasOwners = new Map<StudyContentId, StudyContentId>();
  for (const item of content) {
    if (item.aliases !== undefined && !Array.isArray(item.aliases)) {
      errors.push(`content ${item.id} aliases must be an array`);
      continue;
    }
    const seenAliases = new Set<StudyContentId>();
    for (const alias of item.aliases ?? []) {
      if (!isNonEmpty(alias)) {
        errors.push(`content ${item.id} has an empty alias`);
        continue;
      }
      if (alias === item.id) errors.push(`content ${item.id} repeats its canonical ID as an alias`);
      if (seenAliases.has(alias) || aliasOwners.has(alias)) {
        errors.push(`duplicate content alias: ${alias}`);
      }
      seenAliases.add(alias);
      aliasOwners.set(alias, item.id);
    }
  }
  for (const alias of aliasOwners.keys()) {
    if (contentIds.has(alias)) errors.push(`content alias collides with a canonical ID: ${alias}`);
  }

  for (const item of content) {
    if (item.parentId && !contentIds.has(item.parentId)) errors.push(`content ${item.id} has unknown parent: ${item.parentId}`);
    if (item.prerequisiteIds !== undefined && !Array.isArray(item.prerequisiteIds)) {
      errors.push(`content ${item.id} prerequisiteIds must be an array`);
    }
    const seenPrerequisites = new Set<StudyContentId>();
    for (const prerequisiteId of item.prerequisiteIds ?? []) {
      if (!isNonEmpty(prerequisiteId)) {
        errors.push(`content ${item.id} has an empty prerequisite ID`);
        continue;
      }
      if (prerequisiteId === item.id) errors.push(`content ${item.id} cannot be its own prerequisite`);
      if (!contentIds.has(prerequisiteId)) errors.push(`content ${item.id} has unknown prerequisite: ${prerequisiteId}`);
      if (seenPrerequisites.has(prerequisiteId)) errors.push(`content ${item.id} repeats prerequisite: ${prerequisiteId}`);
      seenPrerequisites.add(prerequisiteId);
    }
  }

  for (const item of content) {
    if (item.activity?.solutionContentIds !== undefined && !Array.isArray(item.activity.solutionContentIds)) {
      errors.push(`content ${item.id} activity.solutionContentIds must be an array`);
    }
    const seenSolutionIds = new Set<StudyContentId>();
    for (const solutionId of item.activity?.solutionContentIds ?? []) {
      if (!isNonEmpty(solutionId) || !contentIds.has(solutionId)) {
        errors.push(`content ${item.id} activity references unknown solution content: ${solutionId}`);
      }
      if (seenSolutionIds.has(solutionId)) errors.push(`content ${item.id} activity repeats solution content: ${solutionId}`);
      seenSolutionIds.add(solutionId);
    }
  }

  // Parent and prerequisite relationships are DAGs. Detect cycles without
  // mutating the source order or relying on array insertion order.
  const contentById = new Map(content.map((item) => [item.id, item]));
  for (const relation of [
    {
      label: "parent",
      targets: (item: StudyContentRef) => item.parentId ? [item.parentId] : [],
    },
    {
      label: "prerequisite",
      targets: (item: StudyContentRef) => Array.isArray(item.prerequisiteIds) ? item.prerequisiteIds : [],
    },
  ]) {
    const visiting = new Set<StudyContentId>();
    const visited = new Set<StudyContentId>();
    const visit = (id: StudyContentId) => {
      if (visiting.has(id)) {
        errors.push(`content ${id} participates in a ${relation.label} cycle`);
        return;
      }
      if (visited.has(id)) return;
      const item = contentById.get(id);
      if (!item) return;
      visiting.add(id);
      for (const target of relation.targets(item)) {
        if (contentById.has(target)) visit(target);
      }
      visiting.delete(id);
      visited.add(id);
    };
    for (const item of content) visit(item.id);
  }

  const pathwayIds = new Set<string>();
  for (const pathway of Array.isArray(registration.pathways) ? registration.pathways : []) {
    if (!isNonEmpty(pathway.id)) {
      errors.push("pathway id is required");
      continue;
    }
    if (pathway.disciplineId !== descriptor.id) errors.push(`pathway ${pathway.id} belongs to another discipline`);
    if (pathwayIds.has(pathway.id)) errors.push(`duplicate pathway id: ${pathway.id}`);
    pathwayIds.add(pathway.id);

    const seenInPathway = new Set<string>();
    for (const contentId of pathway.contentIds ?? []) {
      if (!contentIds.has(contentId)) errors.push(`pathway ${pathway.id} references unknown content: ${contentId}`);
      if (seenInPathway.has(contentId)) errors.push(`pathway ${pathway.id} repeats content: ${contentId}`);
      seenInPathway.add(contentId);
    }
  }

  for (const item of content) {
    if (item.references !== undefined && !Array.isArray(item.references)) {
      errors.push(`content ${item.id} references must be an array`);
      continue;
    }
    const seenReferences = new Set<string>();
    for (const reference of item.references ?? []) {
      if (!reference || !isNonEmpty(reference.ownerDisciplineId)) {
        errors.push(`content ${item.id} reference ownerDisciplineId is required`);
        continue;
      }
      if (!isNonEmpty(reference.canonicalContentId)) {
        errors.push(`content ${item.id} reference canonicalContentId is required`);
      }
      if (reference.ownerDisciplineId === descriptor.id) {
        errors.push(`content ${item.id} reference must point to another discipline; use parentId or pathway contentIds for local content`);
      }
      if (!REFERENCE_PURPOSES.has(reference.purpose)) {
        errors.push(`content ${item.id} reference purpose is invalid`);
      }
      if (!isNonEmpty(reference.label)) errors.push(`content ${item.id} reference label is required`);
      if (!isNonEmpty(reference.usageNote)) errors.push(`content ${item.id} reference usageNote is required`);
      const targetKey = reference.ownerDisciplineId + "::" + String(reference.canonicalContentId ?? "");
      if (seenReferences.has(targetKey)) errors.push(`content ${item.id} repeats canonical reference: ${targetKey}`);
      seenReferences.add(targetKey);
    }
  }

  return errors;
}

/**
 * Resolve a cross-discipline pointer to its single canonical owner.
 *
 * A legacy target ID is accepted only when that owner explicitly lists it in
 * the canonical content item's aliases. The returned content/route always
 * belongs to the owner registration; no target content is copied to the source.
 */
export interface ResolvedStudyContentReference {
  reference: StudyContentReference;
  owner: StudyDisciplineDescriptor;
  content: StudyContentRef;
  route: string | null;
  curriculumState?: StudyCurriculumState;
  requestedContentId: StudyContentId;
  resolvedViaAlias: boolean;
}

export function resolveStudyContentReference(
  registrations: readonly StudyDisciplineRegistration[],
  reference: StudyContentReference,
  curriculumStates?: StudyCurriculumStateIndex,
): ResolvedStudyContentReference | null {
  if (!reference || !isNonEmpty(reference.ownerDisciplineId) || !isNonEmpty(reference.canonicalContentId)) {
    return null;
  }
  const owners = registrations.filter((registration) =>
    registration?.descriptor?.id === reference.ownerDisciplineId
  );
  if (owners.length !== 1) return null;

  const owner = owners[0];
  const candidates = (Array.isArray(owner.content) ? owner.content : []).filter((item) =>
    item.id === reference.canonicalContentId || item.aliases?.includes(reference.canonicalContentId)
  );
  if (candidates.length !== 1) return null;

  const content = candidates[0];
  const curriculumState = curriculumStates?.get(owner.descriptor.id);
  // Without taxonomy-backed readiness, retain the content resolution but do
  // not manufacture a public route from a course/descriptor fallback.
  const routeIsAvailable = curriculumState?.routeAvailability === "available";
  const readinessAllowsRoute = curriculumState?.curriculumReadiness === "published"
    || curriculumState?.curriculumReadiness === "partial";
  const route = routeIsAvailable && readinessAllowsRoute
    ? content.route ?? content.resource?.url ?? owner.descriptor.route
    : null;
  return {
    reference,
    owner: owner.descriptor,
    content,
    route: isNonEmpty(route) ? route : null,
    curriculumState,
    requestedContentId: reference.canonicalContentId,
    resolvedViaAlias: content.id !== reference.canonicalContentId,
  };
}

/** Validate a complete registry, including discipline-ID uniqueness and external targets. */
export function validateStudyRegistry(
  registrations: readonly StudyDisciplineRegistration[],
): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();
  for (const registration of registrations) {
    const id = registration?.descriptor?.id;
    if (isNonEmpty(id) && ids.has(id)) errors.push(`duplicate discipline id: ${id}`);
    if (isNonEmpty(id)) ids.add(id);
    errors.push(...validateStudyRegistration(registration));
  }

  for (const registration of registrations) {
    const sourceDisciplineId = registration?.descriptor?.id;
    for (const item of Array.isArray(registration?.content) ? registration.content : []) {
      for (const reference of Array.isArray(item.references) ? item.references : []) {
        if (!reference || !isNonEmpty(reference.ownerDisciplineId) || !isNonEmpty(reference.canonicalContentId)) continue;
        if (resolveStudyContentReference(registrations, reference)) continue;
        errors.push(
          `content ${sourceDisciplineId}::${item.id} references missing or ambiguous canonical content: `
          + reference.ownerDisciplineId + "::" + reference.canonicalContentId,
        );
      }
    }
  }

  return errors;
}

/**
 * Return pathway content once, preserving first-seen order.
 * A shared lesson in Statistics and Quant Finance remains one content item.
 */
export function uniquePathwayContentRefs(
  registrations: readonly StudyDisciplineRegistration[],
): Array<{ disciplineId: string; contentId: StudyContentId }> {
  const seen = new Set<string>();
  const result: Array<{ disciplineId: string; contentId: StudyContentId }> = [];
  for (const registration of registrations) {
    for (const pathway of registration.pathways) {
      for (const id of pathway.contentIds) {
        const key = `${registration.descriptor.id}::${id}`;
        if (seen.has(key)) continue;
        seen.add(key);
        result.push({ disciplineId: registration.descriptor.id, contentId: id });
      }
    }
  }
  return result;
}

/**
 * Read-only progress summary over canonical content IDs, not pathway appearances.
 * Mastery is deliberately not averaged because disciplines may use different
 * mastery definitions and scales.
 */
export function summarizeStudyProgress(
  registration: StudyDisciplineRegistration,
  projectedSnapshots?: readonly StudyProgressSnapshot[],
): {
  totalContent: number;
  completed: number;
  inProgress: number;
  notStarted: number;
  unknown: number;
  snapshots: readonly StudyProgressSnapshot[];
} {
  const snapshots = projectedSnapshots ?? registration.readProgress?.() ?? [];
  const byId = new Map(snapshots.map((snapshot) => [snapshot.contentId, snapshot]));
  let completed = 0;
  let inProgress = 0;
  let notStarted = 0;
  let unknown = 0;

  for (const item of registration.content) {
    const status = byId.get(item.id)?.status;
    if (status === "completed") completed++;
    else if (status === "in-progress") inProgress++;
    else if (status === "not-started") notStarted++;
    else unknown++;
  }

  return {
    totalContent: registration.content.length,
    completed,
    inProgress,
    notStarted,
    unknown,
    snapshots: [...snapshots],
  };
}
