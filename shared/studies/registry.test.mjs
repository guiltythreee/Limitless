import assert from "node:assert/strict";
import {
  resolveStudyContentReference,
  summarizeStudyProgress,
  uniquePathwayContentRefs,
  validateStudyRegistration,
  validateStudyRegistry,
} from "./registry.ts";

const probability = {
  descriptor: {
    id: "probability",
    title: "Probability",
    description: "Probability curriculum",
    route: "/probability",
    status: "active",
    capabilities: ["theory", "examples", "practice", "assessment", "revision", "bookmarks", "drafts", "timers", "attempt-history", "analytics", "goals", "mastery"],
  },
  content: [
    { id: "sample-space", disciplineId: "probability", kind: "lesson" },
    { id: "conditional", disciplineId: "probability", kind: "lesson" },
    { id: "bayes", disciplineId: "probability", kind: "lesson" },
  ],
  pathways: [
    { id: "statistics", disciplineId: "probability", title: "Statistics", contentIds: ["sample-space", "conditional", "bayes"] },
    { id: "quant-finance", disciplineId: "probability", title: "Quant Finance", contentIds: ["sample-space", "conditional"] },
  ],
  readProgress: () => [
    { contentId: "sample-space", status: "completed" },
    { contentId: "conditional", status: "in-progress" },
  ],
};

const mt201 = {
  descriptor: {
    id: "mt201",
    title: "MT201",
    description: "Question-led course",
    route: "/metallurgy/mt201",
    status: "active",
    capabilities: ["practice", "assessment", "revision", "bookmarks", "timers", "attempt-history", "analytics", "goals"],
  },
  content: [{ id: "ch01", disciplineId: "mt201", kind: "topic" }],
  pathways: [],
};

const explicitCompletion = {
  ...probability,
  completionSource: {
    type: "explicit-id-array",
    storageKey: "probability-progress",
    field: "completed",
    contentKind: "lesson",
  },
};
assert.deepEqual(validateStudyRegistration(explicitCompletion), []);
assert.ok(validateStudyRegistration({
  ...explicitCompletion,
  completionSource: { ...explicitCompletion.completionSource, field: "attempts" },
}).some((error) => error.includes("field must be completed")));
assert.ok(validateStudyRegistration({
  ...explicitCompletion,
  completionSource: { ...explicitCompletion.completionSource, storageKey: " " },
}).some((error) => error.includes("storageKey is required")));
assert.deepEqual(validateStudyRegistration(probability), []);
assert.deepEqual(validateStudyRegistration(mt201), []);
assert.deepEqual(validateStudyRegistry([probability, mt201]), []);

// Future courses must declare their capability surface explicitly. An empty
// list is a valid, deliberate declaration; omission must fail closed.
const futureCourse = {
  descriptor: {
    id: "future-course",
    title: "Future Course",
    description: "A newly registered course",
    route: "/future-course/",
    status: "planned",
    capabilities: [],
  },
  content: [{
    id: "future-course",
    disciplineId: "future-course",
    kind: "course",
    title: "Future Course",
    capabilities: [],
  }],
  pathways: [],
};
assert.deepEqual(validateStudyRegistration(futureCourse), []);
const undeclaredFutureCourse = {
  ...futureCourse,
  content: [{ ...futureCourse.content[0], capabilities: undefined }],
};
assert.ok(validateStudyRegistration(undeclaredFutureCourse)
  .some((error) => error.includes("must explicitly declare capabilities")));
assert.deepEqual(validateStudyRegistry([probability, mt201, futureCourse]), []);
assert.deepEqual(uniquePathwayContentRefs([probability]), [
  { disciplineId: "probability", contentId: "sample-space" },
  { disciplineId: "probability", contentId: "conditional" },
  { disciplineId: "probability", contentId: "bayes" },
]);
const otherDiscipline = {
  descriptor: { id: "statistics", title: "Statistics", description: "Statistics", route: "/statistics", status: "active", capabilities: [] },
  content: [{ id: "sample-space", disciplineId: "statistics", kind: "lesson" }],
  pathways: [{ id: "intro", disciplineId: "statistics", title: "Intro", contentIds: ["sample-space"] }],
};
assert.equal(uniquePathwayContentRefs([probability, otherDiscipline]).length, 4);
assert.deepEqual(summarizeStudyProgress(probability), {
  totalContent: 3,
  completed: 1,
  inProgress: 1,
  notStarted: 0,
  unknown: 1,
  snapshots: [
    { contentId: "sample-space", status: "completed" },
    { contentId: "conditional", status: "in-progress" },
  ],
});

const broken = {
  ...probability,
  pathways: [
    ...probability.pathways,
    { id: "bad", disciplineId: "probability", title: "Bad route", contentIds: ["missing"] },
  ],
};
assert.ok(validateStudyRegistration(broken).some((error) => error.includes("unknown content")));
assert.ok(validateStudyRegistry([probability, probability]).some((error) => error.includes("duplicate discipline id")));


// Cross-discipline foundations are links to another owner's canonical item,
// not a second content item or progress identity in the referring pathway.
const mathematics = {
  descriptor: {
    id: "mathematics",
    title: "Mathematics",
    description: "Canonical mathematical foundations",
    route: "/mathematics/",
    status: "active",
    capabilities: ["theory"],
  },
  content: [
    {
      id: "probability-foundations",
      disciplineId: "mathematics",
      kind: "lesson",
      title: "Probability foundations",
    },
    {
      id: "conditional-probability",
      disciplineId: "mathematics",
      kind: "lesson",
      title: "Conditional Probability",
      route: "/probability/studies/conditional-probability/",
      prerequisiteIds: ["probability-foundations"],
      difficulty: { label: "Intermediate", level: 2, scale: "mathematics-foundations-v1" },
      aliases: ["conditional-probability-v0"],
    },
    {
      id: "probability-reference",
      disciplineId: "mathematics",
      kind: "resource",
      title: "Probability reference shelf",
      resource: {
        type: "Reference",
        url: "https://example.org/probability",
        source: "Open Example Press",
        attribution: "Open Example Press, Probability Handbook",
        usageNote: "Use the distribution table as a quick lookup after the canonical lesson.",
      },
    },
    { id: "unrouted-topic", disciplineId: "mathematics", kind: "topic", title: "Unrouted topic" },
  ],
  pathways: [],
};
const quantTopic = {
  descriptor: {
    id: "quant-trading",
    title: "Quant Trading",
    description: "Finance-specific applications",
    route: "/quant-trading/",
    status: "active",
    capabilities: ["theory"],
  },
  content: [{
    id: "quant-probability-topic",
    disciplineId: "quant-trading",
    kind: "topic",
    title: "Probability for Trading",
    references: [{
      ownerDisciplineId: "mathematics",
      canonicalContentId: "conditional-probability",
      purpose: "canonical",
      label: "Study conditional probability",
      usageNote: "Use the canonical derivation first; return here for market-making and pricing applications.",
    }],
  }],
  pathways: [{
    id: "quant-roadmap",
    disciplineId: "quant-trading",
    title: "Quant Trading",
    contentIds: ["quant-probability-topic"],
  }],
};
const crossDisciplineRegistry = [mathematics, quantTopic];
assert.deepEqual(validateStudyRegistry(crossDisciplineRegistry), []);
const curriculumStates = new Map([
  ["mathematics", {
    taxonomyId: "mathematics",
    routeAvailability: "available",
    curriculumReadiness: "partial",
  }],
]);
assert.equal(
  quantTopic.content.some((item) => item.id === "conditional-probability"),
  false,
  "the referring discipline must not register a second copy of canonical content",
);
assert.deepEqual(uniquePathwayContentRefs(crossDisciplineRegistry), [
  { disciplineId: "quant-trading", contentId: "quant-probability-topic" },
]);
const canonicalResolution = resolveStudyContentReference(
  crossDisciplineRegistry,
  quantTopic.content[0].references[0],
  curriculumStates,
);
assert.equal(canonicalResolution?.owner.id, "mathematics");
assert.equal(canonicalResolution?.content.id, "conditional-probability");
assert.equal(canonicalResolution?.route, "/probability/studies/conditional-probability/");
assert.equal(canonicalResolution?.curriculumState?.routeAvailability, "available");
assert.equal(canonicalResolution?.curriculumState?.curriculumReadiness, "partial");
assert.equal(canonicalResolution?.resolvedViaAlias, false);
assert.equal(
  resolveStudyContentReference(crossDisciplineRegistry, quantTopic.content[0].references[0])?.route,
  null,
  "an unassessed target must not receive a guessed route",
);
const unassessedStates = new Map([[
  "mathematics",
  { taxonomyId: "mathematics", routeAvailability: "available" },
]]);
assert.equal(
  resolveStudyContentReference(crossDisciplineRegistry, quantTopic.content[0].references[0], unassessedStates)?.route,
  null,
  "an available route with unassessed curriculum readiness must remain non-launchable",
);
for (const state of [
  { taxonomyId: "statistics-subject", routeAvailability: "available", curriculumReadiness: "empty" },
  { taxonomyId: "planned-subject", routeAvailability: "planned", curriculumReadiness: "planned" },
  { taxonomyId: "unavailable-subject", routeAvailability: "unavailable" },
]) {
  const statusIndex = new Map([["mathematics", state]]);
  const result = resolveStudyContentReference(crossDisciplineRegistry, quantTopic.content[0].references[0], statusIndex);
  assert.equal(result?.route, null, "empty, planned and unavailable targets must not produce launch routes");
}

// Legacy references resolve to the canonical item through an owner-declared
// alias; the alias does not become another registration or progress item.
const legacyResolution = resolveStudyContentReference(crossDisciplineRegistry, {
  ...quantTopic.content[0].references[0],
  canonicalContentId: "conditional-probability-v0",
}, curriculumStates);
assert.equal(legacyResolution?.content.id, "conditional-probability");
assert.equal(legacyResolution?.resolvedViaAlias, true);
assert.equal(legacyResolution?.route, "/probability/studies/conditional-probability/");

// Resource URLs are the owner's canonical link; content without a deeper route
// falls back to the owner's route only after taxonomy-backed availability passes.
const resourceResolution = resolveStudyContentReference(crossDisciplineRegistry, {
  ...quantTopic.content[0].references[0],
  canonicalContentId: "probability-reference",
}, curriculumStates);
assert.equal(resourceResolution?.route, "https://example.org/probability");
assert.equal(resourceResolution?.content.kind, "resource");
const fallbackResolution = resolveStudyContentReference(crossDisciplineRegistry, {
  ...quantTopic.content[0].references[0],
  canonicalContentId: "unrouted-topic",
}, curriculumStates);
assert.equal(fallbackResolution?.route, "/mathematics/");

// Dangling targets and unknown owners fail the whole read-only registry validation.
const missingContentRegistration = {
  ...quantTopic,
  content: [{
    ...quantTopic.content[0],
    references: [{
      ...quantTopic.content[0].references[0],
      canonicalContentId: "not-published",
    }],
  }],
};
assert.ok(validateStudyRegistry([mathematics, missingContentRegistration])
  .some((error) => error.includes("references missing or ambiguous canonical content")));
const missingOwnerRegistration = {
  ...quantTopic,
  content: [{
    ...quantTopic.content[0],
    references: [{
      ...quantTopic.content[0].references[0],
      ownerDisciplineId: "unregistered-discipline",
    }],
  }],
};
assert.ok(validateStudyRegistry([mathematics, missingOwnerRegistration])
  .some((error) => error.includes("unregistered-discipline::conditional-probability")));

// Alias collisions cannot redirect a reference to two records or shadow a
// canonical ID. Duplicate edges and same-discipline pseudo-references are invalid.
const aliasCollision = {
  ...mathematics,
  content: [
    ...mathematics.content,
    { id: "other-lesson", disciplineId: "mathematics", kind: "lesson", aliases: ["conditional-probability"] },
  ],
};
assert.ok(validateStudyRegistration(aliasCollision)
  .some((error) => error.includes("content alias collides with a canonical ID")));
const duplicateAlias = {
  ...mathematics,
  content: [
    { ...mathematics.content[0], aliases: ["old-id"] },
    { id: "other-lesson", disciplineId: "mathematics", kind: "lesson", aliases: ["old-id"] },
  ],
};
assert.ok(validateStudyRegistration(duplicateAlias)
  .some((error) => error.includes("duplicate content alias: old-id")));
const duplicateReference = {
  ...quantTopic,
  content: [{
    ...quantTopic.content[0],
    references: [
      quantTopic.content[0].references[0],
      quantTopic.content[0].references[0],
    ],
  }],
};
assert.ok(validateStudyRegistration(duplicateReference)
  .some((error) => error.includes("repeats canonical reference")));
const localReference = {
  ...quantTopic,
  content: [{
    ...quantTopic.content[0],
    references: [{
      ...quantTopic.content[0].references[0],
      ownerDisciplineId: "quant-trading",
    }],
  }],
};
assert.ok(validateStudyRegistration(localReference)
  .some((error) => error.includes("must point to another discipline")));
assert.equal(
  resolveStudyContentReference([mathematics, mathematics], quantTopic.content[0].references[0]),
  null,
  "ambiguous canonical owners must fail closed",
);

const brokenPrerequisite = {
  ...mathematics,
  content: [
    ...mathematics.content,
    { id: "bad-prerequisite", disciplineId: "mathematics", kind: "lesson", prerequisiteIds: ["missing"] },
  ],
};
assert.ok(validateStudyRegistration(brokenPrerequisite)
  .some((error) => error.includes("unknown prerequisite: missing")));
const selfPrerequisite = {
  ...mathematics,
  content: [
    ...mathematics.content,
    { id: "self-prerequisite", disciplineId: "mathematics", kind: "lesson", prerequisiteIds: ["self-prerequisite"] },
  ],
};
assert.ok(validateStudyRegistration(selfPrerequisite)
  .some((error) => error.includes("cannot be its own prerequisite")));
const invalidResource = {
  ...mathematics,
  content: [{
    ...mathematics.content[1],
    resource: { type: "Reference", url: "https://example.org" },
  }, mathematics.content[0], mathematics.content[2]],
};
assert.ok(validateStudyRegistration(invalidResource)
  .some((error) => error.includes("resource.attribution is required")));
const invalidDifficulty = {
  ...mathematics,
  content: [{
    ...mathematics.content[1],
    difficulty: { label: "Intermediate", level: 2 },
  }, mathematics.content[0], mathematics.content[2]],
};
assert.ok(validateStudyRegistration(invalidDifficulty)
  .some((error) => error.includes("difficulty.scale is required")));
const activityRegistration = {
  descriptor: {
    id: "probability-practice",
    title: "Probability Practice",
    description: "Course-owned question player",
    route: "/probability/practice/",
    status: "active",
    capabilities: ["practice", "assessment"],
  },
  content: [{
    id: "probability-practice-set",
    disciplineId: "probability-practice",
    kind: "practice-set",
    activity: { playerCourseId: "probability", questionRefs: [{ courseId: "probability", questionId: "conditional-01" }], solutionContentIds: ["probability-solution"], modes: ["practice", "exam"] },
  }, {
    id: "probability-solution",
    disciplineId: "probability-practice",
    kind: "lesson",
    title: "Conditional probability worked solution",
  }],
  pathways: [{
    id: "probability-practice-path",
    disciplineId: "probability-practice",
    title: "Practice",
    contentIds: ["probability-practice-set"],
  }],
};
assert.deepEqual(validateStudyRegistration(activityRegistration), []);
const badCourse = {
  ...activityRegistration,
  content: [{
    ...activityRegistration.content[0],
    activity: { ...activityRegistration.content[0].activity, questionRefs: [{ courseId: "wrong", questionId: "q1" }] },
  }, activityRegistration.content[1]],
};
assert.ok(validateStudyRegistration(badCourse).some((error) => error.includes("different player course")));
const badSolution = {
  ...activityRegistration,
  content: [{
    ...activityRegistration.content[0],
    activity: { ...activityRegistration.content[0].activity, solutionContentIds: ["missing"] },
  }, activityRegistration.content[1]],
};
assert.ok(validateStudyRegistration(badSolution).some((error) => error.includes("unknown solution content")));
const invalidActivity = {
  ...activityRegistration,
  content: [{
    ...activityRegistration.content[0],
    kind: "resource",
    activity: { playerCourseId: "probability", modes: ["practice", "practice", "unknown"] },
  }],
};
const activityErrors = validateStudyRegistration(invalidActivity);
assert.ok(activityErrors.some((error) => error.includes("only valid for practice-set or assessment")));
assert.ok(activityErrors.some((error) => error.includes("repeats player mode: practice")));
assert.ok(activityErrors.some((error) => error.includes("unknown player mode: unknown")));
const prerequisiteCycle = {
  ...mathematics,
  content: [
    { id: "cycle-a", disciplineId: "mathematics", kind: "lesson", prerequisiteIds: ["cycle-b"] },
    { id: "cycle-b", disciplineId: "mathematics", kind: "lesson", prerequisiteIds: ["cycle-a"] },
  ],
};
assert.ok(validateStudyRegistration(prerequisiteCycle)
  .some((error) => error.includes("prerequisite cycle")));
const parentCycle = {
  ...mathematics,
  content: [
    { id: "parent-a", disciplineId: "mathematics", kind: "topic", parentId: "parent-b" },
    { id: "parent-b", disciplineId: "mathematics", kind: "topic", parentId: "parent-a" },
  ],
};
assert.ok(validateStudyRegistration(parentCycle)
  .some((error) => error.includes("parent cycle")));


const learningDomainRegistration = {
  ...mathematics,
  descriptor: { ...mathematics.descriptor, kind: "learning-domain" },
};
assert.deepEqual(validateStudyRegistration(learningDomainRegistration), [],
  "Learning domains must use the shared Studies registration contract");
const invalidDomainKind = {
  ...mathematics,
  descriptor: { ...mathematics.descriptor, kind: "tool" },
};
assert.ok(validateStudyRegistration(invalidDomainKind)
  .some((error) => error.includes("descriptor.kind must be discipline or learning-domain")),
  "Unknown registration kinds must fail closed");

console.log("Studies registry contract: existing and cross-discipline checks passed");
