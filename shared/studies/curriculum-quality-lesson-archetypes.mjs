/**
 * Discipline-neutral lesson-archetype evidence contract.
 *
 * This is an in-memory validation adapter, not a persisted lesson schema.
 * Discipline adapters project their existing lesson/source records and stable
 * locators into this view. Native lesson formats, question records, renderers
 * and learner-progress stores remain owned by their current disciplines.
 *
 * Passing this validator proves structural evidence links only. It never
 * certifies academic correctness, explanatory quality, visual effectiveness,
 * historical interpretation, experimental validity or learner mastery.
 */

const freezeArchetype = value => Object.freeze({
  ...value,
  requiredComponents: Object.freeze([...value.requiredComponents]),
  conditionalComponents: Object.freeze([...value.conditionalComponents]),
  humanReview: Object.freeze([...value.humanReview])
});

export const CURRICULUM_QUALITY_LESSON_ARCHETYPES = Object.freeze({
  "theory-exposition": freezeArchetype({
    id: "theory-exposition",
    title: "Theory and exposition",
    purpose: "Teach concepts, definitions and principles with clear explanation and representative examples.",
    requiredComponents: [
      "learning-outcome",
      "core-definitions",
      "explanation",
      "worked-examples",
      "synthesis"
    ],
    conditionalComponents: [
      "illustration",
      "misconceptions",
      "limitations",
      "application"
    ],
    humanReview: [
      "Definitions, notation and assumptions are accurate for the declared level.",
      "The explanation connects intuition to precise statements without hiding important conditions.",
      "Worked examples demonstrate the stated concepts and use only taught or declared prerequisite knowledge.",
      "Required visuals genuinely clarify the concept and do not introduce misleading representations.",
      "Misconceptions and limitations are substantive where they matter."
    ]
  }),
  "proof-derivation": freezeArchetype({
    id: "proof-derivation",
    title: "Proof and derivation",
    purpose: "Establish a theorem, result or formula from explicit assumptions using traceable reasoning.",
    requiredComponents: [
      "learning-outcome",
      "claim-or-theorem",
      "assumptions",
      "proof-or-derivation-steps",
      "conclusion",
      "validity-check"
    ],
    conditionalComponents: [
      "intuition-or-motivation",
      "example-or-counterexample",
      "diagram",
      "application",
      "limitations"
    ],
    humanReview: [
      "The claim and assumptions are stated precisely and are neither too weak nor too strong.",
      "Every inference follows from the stated assumptions or an explicitly cited prior result.",
      "Notation is consistent and important boundary cases are handled.",
      "The conclusion follows from the proof and the validity check is meaningful.",
      "Examples, counterexamples and diagrams support rather than replace the argument."
    ]
  }),
  "numerical-computational-method": freezeArchetype({
    id: "numerical-computational-method",
    title: "Numerical and computational method",
    purpose: "Teach a reproducible calculation, numerical procedure or computational algorithm and its interpretation.",
    requiredComponents: [
      "learning-outcome",
      "problem-specification",
      "inputs-units-and-conditions",
      "method-selection",
      "procedure-or-algorithm",
      "worked-calculation-or-execution",
      "result-check",
      "interpretation"
    ],
    conditionalComponents: [
      "error-or-uncertainty-analysis",
      "sensitivity-analysis",
      "implementation-or-code",
      "visualisation"
    ],
    humanReview: [
      "The method is appropriate for the problem and its assumptions are explicit.",
      "Inputs, units, significant figures, boundary conditions and conventions are consistent.",
      "The worked calculation or execution can be reproduced from the supplied information.",
      "The result check is independent enough to detect material mistakes.",
      "Error, sensitivity and numerical limitations are discussed when they affect interpretation."
    ]
  }),
  "experimental-laboratory": freezeArchetype({
    id: "experimental-laboratory",
    title: "Experimental and laboratory",
    purpose: "Teach an investigation or practical method using reproducible procedures and interpretable observations.",
    requiredComponents: [
      "learning-outcome",
      "investigation-question",
      "materials-and-apparatus",
      "procedure",
      "observations-and-data",
      "analysis",
      "uncertainty-or-error",
      "conclusion"
    ],
    conditionalComponents: [
      "safety-and-ethical-controls",
      "visualisation",
      "controls-or-replication",
      "limitations"
    ],
    humanReview: [
      "The procedure is reproducible and the apparatus/materials are correctly described.",
      "Safety, ethical and environmental controls are appropriate to the actual activity.",
      "Observations are distinguished from interpretation and data provenance is clear.",
      "Analysis uses valid units, assumptions and uncertainty treatment.",
      "The conclusion is supported by the data and acknowledges experimental limitations."
    ]
  }),
  "historical-source-interpretation": freezeArchetype({
    id: "historical-source-interpretation",
    title: "Historical and source interpretation",
    purpose: "Teach evidence-based interpretation of historical sources in their context.",
    requiredComponents: [
      "learning-outcome",
      "source-provenance",
      "historical-context",
      "source-claim",
      "evidence-analysis",
      "interpretation",
      "alternative-reading",
      "source-limitations"
    ],
    conditionalComponents: [
      "chronology-or-map",
      "corroborating-sources",
      "historiographical-debate",
      "translation-or-editorial-note"
    ],
    humanReview: [
      "Source authorship, date, provenance and context are represented accurately.",
      "Claims are distinguished from evidence and from the author's interpretation.",
      "The analysis accounts for perspective, intended audience and source limitations.",
      "Alternative readings are credible and not presented as false equivalence.",
      "Maps, timelines and translations preserve context rather than distorting it."
    ]
  })
});

/** Validate the archetype catalogue itself before it is used by adapters. */
export function validateCurriculumQualityLessonArchetypeCatalog(catalog = CURRICULUM_QUALITY_LESSON_ARCHETYPES) {
  const errors = [];
  const add = message => errors.push(message);
  if (!catalog || typeof catalog !== "object" || Array.isArray(catalog)) {
    return ["Lesson archetype catalog must be an object keyed by stable archetype ID."];
  }
  const ids = Object.keys(catalog);
  if (ids.length === 0) add("Lesson archetype catalog must not be empty.");
  for (const [key, definition] of Object.entries(catalog)) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(key)) add("Invalid lesson archetype ID: " + key);
    if (definition?.id !== key) add("Archetype key and declared ID must match: " + key);
    if (!NON_EMPTY(definition?.title) || !NON_EMPTY(definition?.purpose)) {
      add("Archetype " + key + " needs a title and purpose.");
    }
    for (const field of ["requiredComponents","conditionalComponents","humanReview"]) {
      if (!Array.isArray(definition?.[field]) || definition[field].length === 0
        || definition[field].some(value => !NON_EMPTY(value))) {
        add("Archetype " + key + " needs a non-empty " + field + " list.");
      }
    }
    const required = Array.isArray(definition?.requiredComponents) ? definition.requiredComponents : [];
    const conditional = Array.isArray(definition?.conditionalComponents) ? definition.conditionalComponents : [];
    const seen = new Set();
    for (const componentId of [...required,...conditional]) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(componentId)) {
        add("Archetype " + key + " has invalid component ID: " + componentId);
      }
      if (seen.has(componentId)) add("Archetype " + key + " repeats or overlaps component ID: " + componentId);
      seen.add(componentId);
    }
  }
  return errors;
}

const NON_EMPTY = value => typeof value === "string" && value.trim().length > 0;
const VALID_APPLICABILITY = new Set(["required", "recommended", "not-applicable"]);
const contentKey = (ownerDisciplineId, contentId) => ownerDisciplineId + "::" + contentId;
const isRepositoryRelativePath = value => NON_EMPTY(value)
  && !value.startsWith("/")
  && !/^[A-Za-z]:[\\/]/.test(value)
  && !value.includes(String.fromCharCode(92))
  && !value.split("/").includes("..");

function normalizeContentIndex(contentIndex) {
  if (contentIndex instanceof Map) return contentIndex;
  if (contentIndex instanceof Set) return new Map([...contentIndex].map(key => [key, null]));
  if (Array.isArray(contentIndex)) {
    return new Map(contentIndex
      .filter(item => NON_EMPTY(item?.ownerDisciplineId) && NON_EMPTY(item?.id))
      .map(item => [contentKey(item.ownerDisciplineId, item.id), item]));
  }
  return null;
}

/**
 * Validate one lesson's normalized evidence projection.
 *
 * The owning discipline adapter supplies:
 * {
 *   lessonId, title, archetype, outcomeIds,
 *   source: { ownerDisciplineId, contentId, sourcePath, sourceLocator },
 *   components: { [componentId]: [{ ownerDisciplineId?, contentId, locator }] },
 *   applicability: { [conditionalComponentId]: { applicability, reason? } },
 *   review?: { status, author?, reviewer?, reviewedAt?,
 *              independentReviewer?, independentReviewedAt?, checkedComponents? }
 * }
 *
 * options.contentIndex must be a Set of "disciplineId::contentId" keys or an
 * array of {ownerDisciplineId,id} records from existing registrations.
 *
 * The projection is ephemeral: adapters continue to own their native lesson
 * schemas and stable IDs. No new global lesson/content registry is introduced.
 */
export function validateCurriculumQualityLessonEvidence(lesson, options = {}) {
  const findings = [];
  const add = (code, severity, message, componentId = null, reference = null) => findings.push({
    code, severity, message,
    lessonId: lesson?.lessonId ?? null,
    sourcePath: lesson?.source?.sourcePath ?? null,
    componentId,
    reference
  });

  if (!lesson || typeof lesson !== "object" || Array.isArray(lesson)) {
    add("lesson-record-missing", "error", "A lesson evidence record must be an object.");
    return finish(findings, "not-recorded", []);
  }

  const archetype = CURRICULUM_QUALITY_LESSON_ARCHETYPES[lesson.archetype];
  if (!archetype) {
    add("lesson-archetype-unknown", "error",
      "The lesson must select a registered archetype; do not silently fall back to a generic lesson type.",
      "archetype", lesson.archetype ?? null);
    return finish(findings, lesson.review?.status ?? "not-recorded", []);
  }

  if (!NON_EMPTY(lesson.lessonId)) {
    add("lesson-id-missing", "error", "The lesson must use its existing stable lesson/content ID.", "lessonId");
  }
  if (!NON_EMPTY(lesson.title)) {
    add("lesson-title-missing", "error", "The lesson needs a non-empty title.", "title");
  }
  if (!Array.isArray(lesson.outcomeIds) || lesson.outcomeIds.length === 0
    || lesson.outcomeIds.some(id => !NON_EMPTY(id))
    || new Set(lesson.outcomeIds).size !== lesson.outcomeIds.length) {
    add("lesson-outcome-ids-invalid", "error",
      "A lesson must link to one or more unique, non-empty outcome IDs.", "outcomeIds");
  }

  const source = lesson.source ?? {};
  if (!NON_EMPTY(source.ownerDisciplineId) || !NON_EMPTY(source.contentId) || !NON_EMPTY(source.sourceLocator)) {
    add("lesson-source-provenance-incomplete", "error",
      "Source provenance must identify the owning discipline, existing content ID and stable locator.",
      "source");
  }
  if (!isRepositoryRelativePath(source.sourcePath)) {
    add("lesson-source-path-invalid", "error",
      "The source path must be repository-relative, canonical and must not escape the repository root.",
      "source.sourcePath", source.sourcePath ?? null);
  }
  if (NON_EMPTY(source.contentId) && source.contentId !== lesson.lessonId) {
    add("lesson-source-id-mismatch", "error",
      "The source content ID must match the lesson's existing stable lessonId.", "source.contentId", source.contentId);
  }

  const contentIds = normalizeContentIndex(options.contentIndex);
  if (!contentIds) {
    add("lesson-content-index-missing", "error",
      "Pass the owning registrations' existing content IDs so every evidence link can be resolved.", "contentIndex");
  } else if (NON_EMPTY(source.ownerDisciplineId) && NON_EMPTY(source.contentId)) {
    const sourceKey = contentKey(source.ownerDisciplineId, source.contentId);
    const sourceRecord = contentIds.get(sourceKey);
    if (!sourceRecord && !contentIds.has(sourceKey)) {
      add("lesson-source-content-unresolved", "error",
        "The lesson source content ID does not resolve in the supplied discipline registrations.",
        "source.contentId", sourceKey);
    } else if (sourceRecord?.sourcePath && sourceRecord.sourcePath !== source.sourcePath) {
      add("lesson-source-path-mismatch", "error",
        "The supplied source path does not match the source path registered for this lesson ID.",
        "source.sourcePath", source.sourcePath);
    } else if (sourceRecord?.sourceLocator && sourceRecord.sourceLocator !== source.sourceLocator) {
      add("lesson-source-locator-mismatch", "error",
        "The supplied source locator does not match the source locator registered for this lesson ID.",
        "source.sourceLocator", source.sourceLocator);
    }
  }

  const components = lesson.components ?? {};
  if (!components || typeof components !== "object" || Array.isArray(components)) {
    add("lesson-components-invalid", "error", "Lesson components must be an object keyed by archetype component ID.", "components");
  }
  const componentMap = components && typeof components === "object" && !Array.isArray(components) ? components : {};
  const allowed = new Set([...archetype.requiredComponents, ...archetype.conditionalComponents]);
  for (const componentId of Object.keys(componentMap)) {
    if (!allowed.has(componentId)) {
      add("lesson-component-unknown", "error",
        "The component is not defined for this lesson archetype; extend the archetype contract deliberately.",
        componentId);
    }
  }

  const validateReferences = (componentId, refs, required) => {
    if (!Array.isArray(refs)) {
      add("lesson-component-evidence-invalid", "error",
        "Component evidence must be an array of stable content references.", componentId);
      return;
    }
    if (required && refs.length === 0) {
      add("lesson-component-evidence-missing", "error",
        "Required archetype component has no evidence reference.", componentId);
    }
    const seen = new Set();
    for (const ref of refs) {
      const owner = ref?.ownerDisciplineId ?? source.ownerDisciplineId;
      if (!NON_EMPTY(owner) || !NON_EMPTY(ref?.contentId) || !NON_EMPTY(ref?.locator)) {
        add("lesson-component-reference-invalid", "error",
          "Each component reference needs an owning discipline, existing content ID and stable locator.",
          componentId, ref?.contentId ?? null);
        continue;
      }
      const key = [owner, ref.contentId, ref.locator].join("::");
      if (seen.has(key)) {
        add("lesson-component-reference-duplicate", "warning",
          "The same source locator is referenced more than once for this component.", componentId, key);
      }
      seen.add(key);
      if (contentIds && !contentIds.has(contentKey(owner, ref.contentId))) {
        add("lesson-component-content-unresolved", "error",
          "The component content ID does not resolve in the supplied discipline registrations.",
          componentId, contentKey(owner, ref.contentId));
      }
    }
  };

  for (const componentId of archetype.requiredComponents) {
    if (lesson.applicability?.[componentId]
      && lesson.applicability[componentId].applicability !== "required") {
      add("lesson-required-component-downgraded", "error",
        "A core archetype component cannot be marked recommended or not applicable.", componentId);
    }
    validateReferences(componentId, componentMap[componentId], true);
  }

  const applicability = lesson.applicability ?? {};
  if (!applicability || typeof applicability !== "object" || Array.isArray(applicability)) {
    add("lesson-applicability-invalid", "error",
      "Conditional component applicability must be an object.", "applicability");
  }
  for (const componentId of archetype.conditionalComponents) {
    const decision = applicability[componentId];
    if (!decision || !VALID_APPLICABILITY.has(decision.applicability)) {
      add("lesson-component-applicability-missing", "error",
        "Declare whether this conditional component is required, recommended or not applicable.",
        componentId);
      continue;
    }
    const refs = componentMap[componentId] ?? [];
    if (decision.applicability === "not-applicable") {
      if (!NON_EMPTY(decision.reason)) {
        add("lesson-component-exception-reason-missing", "error",
          "A not-applicable component needs a reason.", componentId);
      }
      if (componentMap[componentId] !== undefined) {
        validateReferences(componentId, refs, false);
        if (Array.isArray(refs) && refs.length) {
          add("lesson-component-exception-has-evidence", "warning",
            "A component marked not applicable also has evidence; reconcile the decision.", componentId);
        }
      }
    } else if (decision.applicability === "required") {
      validateReferences(componentId, refs, true);
    } else {
      validateReferences(componentId, refs, false);
      if (!Array.isArray(refs) || refs.length === 0) {
        add("lesson-recommended-component-absent", "warning",
          "A recommended component has no evidence; confirm that the omission is appropriate.", componentId);
      }
    }
  }

  for (const componentId of Object.keys(applicability)) {
    if (!archetype.conditionalComponents.includes(componentId)) {
      add("lesson-applicability-component-unknown", "error",
        "Applicability decisions may only refer to conditional components in this archetype.", componentId);
    }
  }

  const review = lesson.review;
  let reviewStatus = "not-recorded";
  if (review !== undefined) {
    if (!review || typeof review !== "object" || Array.isArray(review)
      || !["pending", "approved"].includes(review.status)) {
      add("lesson-review-record-invalid", "error",
        "A review record must be explicitly pending or approved.", "review");
      reviewStatus = "invalid";
    } else {
      reviewStatus = review.status;
      if (review.status === "approved") {
        if (!NON_EMPTY(review.reviewer) || !Number.isFinite(Date.parse(review.reviewedAt ?? ""))) {
          add("lesson-review-approval-incomplete", "error",
            "An approved review needs a reviewer and valid review date.", "review");
        }
        if (!NON_EMPTY(review.independentReviewer) || !Number.isFinite(Date.parse(review.independentReviewedAt ?? ""))) {
          add("lesson-independent-review-incomplete", "error",
            "Approval needs a separate independent reviewer and valid review date.", "review");
        }
        if (NON_EMPTY(review.author) && review.author === review.reviewer) {
          add("lesson-self-review-not-independent", "error",
            "The author cannot approve their own work as the reviewer.", "review.reviewer");
        }
        if (NON_EMPTY(review.author) && review.author === review.independentReviewer) {
          add("lesson-independent-reviewer-is-author", "error",
            "The independent reviewer must be different from the author.", "review.independentReviewer");
        }
        if (NON_EMPTY(review.reviewer) && review.reviewer === review.independentReviewer) {
          add("lesson-reviewers-not-independent", "error",
            "The independent review must be performed by a different reviewer.", "review.independentReviewer");
        }
        const requiredReviewed = new Set(archetype.requiredComponents);
        for (const componentId of archetype.conditionalComponents) {
          if (applicability[componentId]?.applicability === "required") requiredReviewed.add(componentId);
        }
        const checked = new Set(Array.isArray(review.checkedComponents) ? review.checkedComponents : []);
        const unchecked = [...requiredReviewed].filter(componentId => !checked.has(componentId));
        if (unchecked.length) {
          add("lesson-review-coverage-incomplete", "error",
            "The review record does not cover all required and required-by-decision components.",
            "review.checkedComponents", unchecked.join(", "));
        }
      } else {
        add("lesson-review-pending", "warning",
          "Semantic quality remains pending review; structural validation is not academic approval.", "review");
      }
    }
  }

  return finish(findings, reviewStatus, archetype.humanReview);
}

function finish(findings, reviewStatus, humanReview) {
  const errorCount = findings.filter(finding => finding.severity === "error").length;
  const warningCount = findings.filter(finding => finding.severity === "warning").length;
  return {
    status: errorCount ? "failed" : warningCount ? "needs-review" : "structurally-valid",
    humanReviewStatus: reviewStatus,
    certified: false,
    certificationAuthority: "This validator never certifies academic completeness or correctness.",
    summary: { errorCount, warningCount, humanReviewCheckCount: humanReview.length },
    humanReviewChecklist: [...humanReview],
    findings
  };
}
