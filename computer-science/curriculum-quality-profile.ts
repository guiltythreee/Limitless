import type { CurriculumQualityProfile } from "../shared/studies/contracts";

export const COMPUTER_SCIENCE_CURRICULUM_QUALITY_PROFILE: CurriculumQualityProfile = {
 contractVersion:1, profileId:"computer-science.resource-directory", profileRevision:1,
 unitId:"computer-science", unitKind:"resource-directory", title:"Computer Science resource directory",
 learner:{
  level:"Mixed; formal programme level not yet classified",
  intendedLearner:"Learners seeking curated starting points for algorithms, operating systems, programming languages and C++."
 },
 scope:{
  identified:["Algorithms and data structures","Operating systems","Programming languages and interpreters","C++ language","C++ standard library reference"],
  core:[],elective:[],enrichment:[],planned:[],exclusions:[],scopeReviewStatus:"pending"
 },
 prerequisites:[],prerequisiteReviewStatus:"pending",references:[],outcomes:[],
 parameters:{
  "identity-boundary":{applicability:"required"},
  "reference-provenance":{applicability:"required"},
  "outcome-coverage":{applicability:"not-applicable",reason:"This registration is a curated external-resource directory, not a taught or assessed Computer Science course."},
  "prerequisite-integrity":{applicability:"not-applicable",reason:"It presents optional entry points rather than a mandatory lesson sequence."},
  "teaching-completeness":{applicability:"not-applicable",reason:"Teaching remains with linked resources; the directory does not claim to author lessons."},
  "practice-completeness":{applicability:"not-applicable",reason:"Practice is hosted by linked resources, not represented as Limitless-owned practice content."},
  "assessment-alignment":{applicability:"not-applicable",reason:"The directory does not assess learner outcomes."},
  "accessibility-representation":{applicability:"required"},
  "evidence-provenance":{applicability:"required"}
 },
 resourceContentIds:["cs-algorithms-resource","cs-systems-resource","cs-languages-resource","cs-cpp-resource","cs-reference-resource"],
 domainRequirements:[{
  id:"resource-attribution-and-usage",
  description:"Every selected resource needs verified source/attribution information and a specific note explaining the learner task it supports.",
  applicability:"required",validationMode:"deterministic",
  evidenceContentIds:["cs-algorithms-resource","cs-systems-resource","cs-languages-resource","cs-cpp-resource","cs-reference-resource"]
 }],
 accessibilityReview:{status:"pending"},
 sourceEvidence:{sourcePaths:["computer-science/registration.ts"]},
 review:{profileStatus:"draft",independentSampleStatus:"not-applicable",independentSampleReason:"The directory claims no Limitless-owned course outcomes or assessments."},
 evidenceGranularity:"The profile covers five existing registered resource IDs; detailed resource attribution, edition and first-use validation remain to be audited."
};
