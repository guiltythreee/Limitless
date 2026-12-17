import type { CurriculumQualityProfile } from "../../../shared/studies/contracts";

export const STATISTICS_CURRICULUM_QUALITY_PROFILE: CurriculumQualityProfile = {
 contractVersion:1, profileId:"statistics.empty-workspace", profileRevision:1,
 unitId:"statistics-course", unitKind:"empty-workspace", title:"Statistics workspace",
 learner:{
  level:"Not yet established",
  intendedLearner:"To be defined when the first substantive Statistics learning sequence is approved."
 },
 scope:{
  identified:["Statistical methods and data analysis","Mean (registered module; its lessons array is currently empty)"],core:[],elective:[],enrichment:[],
  planned:["Mean (registered module; its lessons array is currently empty)"],exclusions:[],scopeReviewStatus:"pending"
 },
 prerequisites:[],prerequisiteReviewStatus:"pending",references:[],outcomes:[],
 parameters:{
  "identity-boundary":{applicability:"required"},
  "reference-provenance":{applicability:"required"},
  "outcome-coverage":{applicability:"not-applicable",reason:"No authored lessons or outcomes exist in this registered workspace yet."},
  "prerequisite-integrity":{applicability:"not-applicable",reason:"Prerequisites will be defined with the first approved learning sequence."},
  "teaching-completeness":{applicability:"not-applicable",reason:"No authored teaching material exists yet."},
  "practice-completeness":{applicability:"not-applicable",reason:"No authored practice material exists yet."},
  "assessment-alignment":{applicability:"not-applicable",reason:"No assessments exist to align yet."},
  "accessibility-representation":{applicability:"not-applicable",reason:"Accessibility review begins when a learner-facing lesson path exists."},
  "evidence-provenance":{applicability:"required"}
 },
 accessibilityReview:{status:"not-applicable",reason:"There is no authored learner-facing Statistics lesson path yet."},
 sourceEvidence:{sourcePaths:["statistics-source/app/content/modules/index.ts","statistics-source/app/content/modules/topics/mean.ts"]},
 review:{profileStatus:"draft",independentSampleStatus:"not-applicable",independentSampleReason:"There are no authored outcomes or Core problems to sample."}
};
