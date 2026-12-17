import type { PlayerQuestionRef, PlayerSubmission } from "../learning-player/contracts";

/**
 * Discipline-neutral contracts for the Limitless Studies layer.
 *
 * These describe discovery and read projections only. Discipline-owned
 * adapters remain authoritative for content, grading, persistence and mastery.
 * No React, browser storage, course imports or reward-policy dependencies.
 */

export type StudyDisciplineId = string;
export type StudyContentId = string;
export type StudyPathwayId = string;

export type StudyContentKind =
  | "course"
  | "lesson"
  | "topic"
  | "practice-set"
  | "assessment"
  | "resource";

export type StudyContentReferencePurpose =
  /** The target owns the reusable foundation taught by the referring pathway. */
  | "canonical"
  /** A short domain-specific bridge or application context points to the owner. */
  | "contextual"
  /** Optional further study; it is not a prerequisite or a replacement. */
  | "recommended";

/**
 * A link from one discipline-owned content item to another discipline's
 * canonical content. This stores an address and learner-facing context only;
 * it never copies the target lesson, solution, question or resource.
 */
export interface StudyContentReference {
  /** Discipline that owns the authoritative target. */
  ownerDisciplineId: StudyDisciplineId;
  /** Stable content ID in the owner's registration, not a catalogue/route ID. */
  canonicalContentId: StudyContentId;
  /** Why the referring item exposes this canonical content. */
  purpose: StudyContentReferencePurpose;
  /** Learner-facing link label. */
  label: string;
  /** Explicit note explaining what to use from the target and why. */
  usageNote: string;
}

/**
 * Readiness is projected from academic-taxonomy.json; it is not independently
 * authored by a pathway or copied into a second curriculum registry.
 */
export type StudyRouteAvailability = "available" | "planned" | "unavailable";
export type StudyCurriculumReadiness = "published" | "partial" | "empty" | "planned";

export interface StudyCurriculumState {
  /** Academic taxonomy node that owns route/readiness classification. */
  taxonomyId: string;
  /** Route existence is separate from how much learning content is published. */
  routeAvailability: StudyRouteAvailability;
  /** Omitted when the taxonomy has not assessed curriculum readiness. */
  curriculumReadiness?: StudyCurriculumReadiness;
}

/** Build once from the canonical taxonomy and pass to reference resolution. */
export type StudyCurriculumStateIndex = ReadonlyMap<string, StudyCurriculumState>;

/**
 * Metadata for a registered resource content item. The resource itself remains
 * owned by its discipline; this is not a second global resource catalogue.
 */
export interface StudyResourceMetadata {
  type: string;
  url: string;
  source: string;
  attribution: string;
  usageNote: string;
}

/** Difficulty scales are discipline-owned; do not compare levels across scales. */
export interface StudyContentDifficulty {
  label: string;
  level?: number;
  scale?: string;
}

/**
 * Entry point into an existing discipline-owned Learning Player adapter.
 * Question IDs, question data, answer formats and grading remain with that
 * course adapter; this binding only identifies the adapter and supported modes.
 */
export interface StudyLearningActivity {
  /** Must match the courseId used by the owning LearningPlayerAdapter. */
  playerCourseId: string;
  /** Optional stable question references; question content remains adapter-owned. */
  questionRefs?: readonly PlayerQuestionRef[];
  /** Optional local content IDs for the owning course's worked solutions/reviews. */
  solutionContentIds?: readonly StudyContentId[];
  modes: readonly PlayerSubmission["mode"][];
}

export type StudyCapability =
  | "theory"
  | "formulas"
  | "examples"
  | "practice"
  | "assessment"
  | "answer-review"
  | "revision"
  | "subject-tools"
  | "bookmarks"
  | "drafts"
  | "timers"
  | "attempt-history"
  | "analytics"
  | "goals"
  | "mastery";

export interface StudyDisciplineDescriptor {
  /** Stable, lowercase identifier; never reused for another discipline. */
  id: StudyDisciplineId;
  title: string;
  description: string;
  /** Existing app route or future Studies route; resolved by the host app. */
  route: string;
  status: "active" | "planned";
  /** Only capabilities that the discipline can actually provide. */
  capabilities: readonly StudyCapability[];
}

export interface StudyContentRef {
  /** Stable ID within the discipline, retained across pathway changes. */
  id: StudyContentId;
  disciplineId: StudyDisciplineId;
  kind: StudyContentKind;
  title?: string;
  description?: string;
  route?: string;
  symbol?: string;
  /** Optional parent reference, e.g. a lesson's course or topic. */
  parentId?: StudyContentId;
  /** Prerequisites are local canonical IDs; pathway.contentIds retains order. */
  prerequisiteIds?: readonly StudyContentId[];
  /** Difficulty is optional and meaningful only within its declared scale. */
  difficulty?: StudyContentDifficulty;
  /** Resource provenance and use; present only on resource content items. */
  resource?: StudyResourceMetadata;
  /** Optional bridge to the existing course-owned question-player adapter. */
  activity?: StudyLearningActivity;
  /** Optional narrower capability set for this course/content entry. */
  capabilities?: readonly StudyCapability[];
  /**
   * Legacy IDs that resolve to this item within this discipline. An alias is
   * not another content item and must never create a second progress identity.
   */
  aliases?: readonly StudyContentId[];
  /**
   * Cross-discipline pointers from this item to canonical owner content.
   * Local explanations, examples, labs and projects stay in this item/source.
   */
  references?: readonly StudyContentReference[];
}

export interface StudyPathway {
  id: StudyPathwayId;
  disciplineId: StudyDisciplineId;
  title: string;
  description?: string;
  /** Compact human-readable sequence coverage, supplied by the discipline adapter. */
  sequenceLabel?: string;
  /** Ordered references to canonical content; may overlap other pathways. */
  contentIds: readonly StudyContentId[];
}

export type StudyProgressStatus =
  | "not-started"
  | "in-progress"
  | "completed";

export interface StudyProgressSnapshot {
  contentId: StudyContentId;
  status?: StudyProgressStatus;
  /** Discipline-defined mastery projection; omitted when not meaningful. */
  mastery?: {
    value: number;
    scale: "fraction" | "percent";
    label?: string;
  };
  /** Omit when the source does not know the timestamp. */
  lastActivityAt?: number;
}

/**
 * A truthful, read-only completion signal. Only declare this when the owning
 * discipline persists explicit completion IDs for the named content type.
 * Practice attempts and mastery must never be converted into completion.
 */
export interface StudyCompletionSource {
  type: "explicit-id-array";
  storageKey: string;
  field: "completed";
  contentKind: "lesson";
}

export type CurriculumQualityParameterId =
  | "identity-boundary" | "reference-provenance" | "outcome-coverage"
  | "prerequisite-integrity" | "teaching-completeness" | "practice-completeness"
  | "assessment-alignment" | "accessibility-representation" | "evidence-provenance";
export type CurriculumQualityApplicability = "required" | "recommended" | "not-applicable";
export type CurriculumQualityUnitKind = "course" | "applied-module" | "programme" | "resource-directory" | "empty-workspace";
export type CurriculumQualityEvidenceKind = "teaching" | "demonstration" | "practice" | "assessment";

export type CurriculumQualityScopeClass = "core" | "elective" | "enrichment" | "planned" | "out-of-scope";
export type CurriculumQualityConceptElementKind =
  | "definition" | "notation" | "assumptions" | "principle" | "result"
  | "method" | "proof" | "derivation" | "mechanism" | "experiment"
  | "canonical-example" | "problem-family" | "misconception" | "boundary" | "limitation";

export interface CurriculumQualityEvidenceReference {
  /** Existing stable Studies content ID; nested material is located by locator. */
  contentId: string;
  /** Source-owned subsection, figure, example, exercise, question, or other stable locator. */
  locator?: string;
}

export interface CurriculumQualityTopicElementEvidence {
  kind: CurriculumQualityConceptElementKind;
  evidence: readonly CurriculumQualityEvidenceReference[];
}

export interface CurriculumQualityIllustrationAsset {
  /** Stable ID from the owning discipline's existing asset/source model. */
  id: string;
  /** Existing lesson/topic record that teaches or embeds this asset. */
  contentId: string;
  /** Actual path or URL to the visual, not a descriptive placeholder. */
  assetRef: string;
  /** Optional repository-relative path for a local asset; CI verifies it is a real file within the repository. */
  assetFilePath?: string;
  purpose: string;
  caption: string;
  altText: string;
  labels?: readonly string[];
  units?: readonly string[];
  scale?: string;
  attribution?: string;
}

export interface CurriculumQualityIllustrationEvidence {
  applicability: CurriculumQualityApplicability;
  reason?: string;
  assets?: readonly CurriculumQualityIllustrationAsset[];
}

export interface CurriculumQualityWorkedExampleEvidence {
  /** Stable example ID in the discipline-owned source; not a new global content ID. */
  id: string;
  contentId: string;
  locator?: string;
  methodSelection: string;
  setup: string;
  reasoningSteps: readonly string[];
  interpretation: string;
  resultCheck: string;
  unitsAndConditions?: string;
}

export type CurriculumQualityPracticeStage = "guided" | "independent" | "variation" | "mixed" | "transfer";
export interface CurriculumQualityPracticeStageEvidence {
  stage: CurriculumQualityPracticeStage;
  evidence: readonly CurriculumQualityEvidenceReference[];
}

export interface CurriculumQualityPracticeFamilyEvidence {
  id: string;
  title: string;
  family: string;
  /** Stages required by this discipline's topic archetype; defaults to guided + independent. */
  requiredStages?: readonly CurriculumQualityPracticeStage[];
  stages: readonly CurriculumQualityPracticeStageEvidence[];
}

export interface CurriculumQualityConceptEvidence {
  id: string;
  title: string;
  canonicalElements: readonly CurriculumQualityTopicElementEvidence[];
  illustration: CurriculumQualityIllustrationEvidence;
  workedExamples: readonly CurriculumQualityWorkedExampleEvidence[];
  practiceFamilies: readonly CurriculumQualityPracticeFamilyEvidence[];
}

export type CurriculumQualityLessonArchetype =
  | "theory"
  | "proof-derivation"
  | "numerical-method"
  | "experimental-laboratory"
  | "historical-source-interpretation";

export type CurriculumQualityLessonComponentKind =
  | "learning-outcome" | "conceptual-intuition" | "definitions-notation"
  | "principles-results" | "explanation-reasoning" | "example-application"
  | "limitations-boundaries" | "prerequisite-link" | "statement-assumptions"
  | "proof-derivation-steps" | "conclusion-interpretation" | "counterexample-or-validation"
  | "problem-specification" | "method-selection" | "algorithm-procedure"
  | "worked-calculation" | "result-interpretation" | "result-validation"
  | "experiment-objective" | "apparatus-materials" | "procedure"
  | "observations-data" | "uncertainty-error-analysis" | "conclusion"
  | "source-provenance" | "historical-context" | "interpretive-claim"
  | "supporting-evidence" | "alternative-interpretation" | "limitations-bias";

export interface CurriculumQualityLessonComponentEvidence {
  kind: CurriculumQualityLessonComponentKind;
  evidence: readonly CurriculumQualityEvidenceReference[];
}

/** A structural view of an existing lesson, not a second lesson/content record. */
export interface CurriculumQualityLessonEvidence {
  lessonId: string;
  archetype: CurriculumQualityLessonArchetype;
  outcomeIds: readonly string[];
  components: readonly CurriculumQualityLessonComponentEvidence[];
}

export interface CurriculumQualityTopicEvidence {
  /** Stable topic ID from the existing discipline-owned ledger or registration. */
  topicId: string;
  title: string;
  scopeClass: CurriculumQualityScopeClass;
  /** Source file and stable row/key/heading where this topic is defined. */
  sourcePath: string;
  sourceLocator: string;
  /** Optional existing StudyContentRef that anchors the topic in learner content. */
  evidenceContentId?: string;
  /** Lesson archetypes are evidence views over existing lesson IDs and locators. */
  lessons?: readonly CurriculumQualityLessonEvidence[];
  concepts: readonly CurriculumQualityConceptEvidence[];
}

export interface CurriculumQualityProfile {
  contractVersion: 1;
  profileId: string;
  profileRevision: number;
  unitId: string;
  unitKind: CurriculumQualityUnitKind;
  title: string;
  learner: { level: string; intendedLearner: string };
  scope: {
    identified: readonly string[];
    core: readonly string[];
    elective: readonly string[];
    enrichment: readonly string[];
    planned: readonly string[];
    exclusions: readonly string[];
    scopeReviewStatus: "pending" | "approved";
  };
  prerequisites: readonly { ownerDisciplineId?: string; contentId: string; reason?: string }[];
  prerequisiteReviewStatus: "pending" | "approved";
  references: readonly {
    id: string; title: string; edition?: string | null; publicationYear?: number | null;
    sections: readonly string[]; sourceUrl?: string | null; verificationStatus: "pending" | "verified";
    revision?: string | null; contentHash?: string | null;
  }[];
  outcomes: readonly {
    id: string; statement: string;
    evidence: Partial<Record<CurriculumQualityEvidenceKind, readonly string[]>>;
  }[];
  /** Topic/concept evidence stays with the owning discipline profile and source ledger. */
  topicEvidence?: readonly CurriculumQualityTopicEvidence[];
  parameters: Partial<Record<CurriculumQualityParameterId, { applicability: CurriculumQualityApplicability; reason?: string }>>;
  resourceContentIds?: readonly string[];
  domainRequirements?: readonly {
    id: string; description: string; applicability: CurriculumQualityApplicability; reason?: string;
    validationMode: "deterministic" | "semantic-signal" | "reference-drift" | "human-approval";
    evidenceContentIds?: readonly string[];
  }[];
  accessibilityReview?: {
    status: "pending" | "approved" | "not-applicable"; evidence?: readonly string[];
    reason?: string; reviewer?: string; reviewedAt?: string;
  };
  sourceEvidence?: {
    sourcePaths: readonly string[];
    sourceRevision?: string | null;
    lastVerifiedAt?: string | null;
    /** Optional per-file fingerprints allow downstream evidence to be invalidated without changing content IDs. */
    sourceFiles?: readonly {
      path: string;
      revision?: string | null;
      contentHash?: string | null;
      lastVerifiedAt?: string | null;
    }[];
  };
  review?: {
    profileStatus: "draft" | "approved"; profileReviewer?: string; profileReviewedAt?: string;
    independentSampleStatus: "pending" | "approved" | "not-applicable";
    independentReviewer?: string; independentReviewedAt?: string; independentSampleReason?: string;
  };
  evidenceGranularity?: string;
}

export interface StudyDisciplineRegistration {
  descriptor: StudyDisciplineDescriptor;
  content: readonly StudyContentRef[];
  pathways: readonly StudyPathway[];
  /** Read-only projection from the discipline's existing canonical store. */
  readProgress?: () => readonly StudyProgressSnapshot[];
  /** Explicit syllabus completion source, when the discipline owns one. */
  completionSource?: StudyCompletionSource;
  /** Optional quality profiles remain attached to their discipline-owned source registration. */
  curriculumQualityProfiles?: readonly CurriculumQualityProfile[];
}
