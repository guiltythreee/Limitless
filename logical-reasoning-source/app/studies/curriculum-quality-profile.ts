import { coverageAreas } from "../content/coverage";
import type { CurriculumQualityProfile } from "../../../shared/studies/contracts";

// Outcome evidence can legitimately reuse a lesson across outcomes; coverageAreas.lessonIds separately defines its single dashboard parent.
const LOGICAL_REASONING_OUTCOME_EVIDENCE: Record<string, readonly string[]> = {
  "Statements, connectives and truth tables": ["statements-connectives","tautologies-simplification"],
  "Logical equivalence and De Morgan": ["logical-equivalence","tautologies-simplification"],
  "Conditionals and contrapositive": ["conditionals","necessary-sufficient"],
  "Valid arguments and rules of inference": ["valid-arguments"],
  "Quantifiers": ["quantifiers","quantified-proofs"],
  "Categorical syllogisms and set diagrams": ["syllogisms-sets"],
  "Truth-teller and liar puzzles": ["knights-knaves","self-reference-consistency"],
  "Case analysis and proof by contradiction": ["case-analysis"],
  "Ordering, seating and grid puzzles": ["linear-ordering","grid-matching","arrangements-adjacency"],
  "Sequences, patterns and modular reasoning": ["sequences-patterns","modular-reasoning","divisibility-digits"],
  "Induction, invariants and extremal arguments": ["induction","strong-induction","invariants-extremal"],
  "Games, strategy and backward induction": ["winning-positions","strategy-symmetry","nim-xor"],
  "Estimation and Fermi reasoning": ["fermi-estimation","bounds-sanity","scaling-rates"],
  "Interview-style brain teasers": ["information-counting","mixed-problem-sets","hats-parity"]
};
const slug=(value:string)=>value.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const allLessons=[...new Set(Object.values(LOGICAL_REASONING_OUTCOME_EVIDENCE).flat())];

export const LOGICAL_REASONING_CURRICULUM_QUALITY_PROFILE: CurriculumQualityProfile = {
 contractVersion:1, profileId:"logical-reasoning.course", profileRevision:1,
 unitId:"reasoning-course", unitKind:"course", title:"Logical Reasoning",
 learner:{
  level:"Introductory / foundational; formal academic level awaits subject review",
  intendedLearner:"Learners building formal logic, deduction, structured puzzle-solving and quantitative-interview reasoning."
 },
 scope:{
  identified:coverageAreas.map(area=>area.area),core:[],elective:[],enrichment:[],planned:[],exclusions:[],
  scopeReviewStatus:"pending"
 },
 prerequisites:[],prerequisiteReviewStatus:"pending",
 references:coverageAreas.map((area,index)=>({
  id:"logical-reasoning-reference-"+String(index+1),
  title:area.references,edition:null,publicationYear:null,sections:[],verificationStatus:"pending"
 })),
 outcomes:coverageAreas.map(area=>{
  const ids=LOGICAL_REASONING_OUTCOME_EVIDENCE[area.area] ?? [];
  return {id:slug(area.area),statement:area.acceptance,evidence:{teaching:ids,demonstration:ids,practice:ids,assessment:ids}};
 }),
 parameters:{
  "identity-boundary":{applicability:"required"},
  "reference-provenance":{applicability:"required"},
  "outcome-coverage":{applicability:"required"},
  "prerequisite-integrity":{applicability:"required"},
  "teaching-completeness":{applicability:"required"},
  "practice-completeness":{applicability:"required"},
  "assessment-alignment":{applicability:"required"},
  "accessibility-representation":{applicability:"required"},
  "evidence-provenance":{applicability:"required"}
 },
 domainRequirements:[{
  id:"lesson-embedded-example-and-quiz-validation",
  description:"Use the existing Logical Reasoning lesson validator for lesson body, formulas, worked examples, quiz options, answer indexes, explanations and difficulty coverage.",
  applicability:"required",validationMode:"deterministic",evidenceContentIds:allLessons
 }],
 accessibilityReview:{status:"pending"},
 sourceEvidence:{
  sourcePaths:["logical-reasoning-source/app/content/coverage.ts","logical-reasoning-source/app/content/index.ts","logical-reasoning-source/scripts/validate-curriculum.mjs"]
 },
 review:{profileStatus:"draft",independentSampleStatus:"pending"},
 evidenceGranularity:"StudyContentRef lesson IDs; worked examples and quiz questions are embedded in lesson records and do not currently have separate Studies content IDs."
};
