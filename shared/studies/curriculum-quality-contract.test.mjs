import assert from "node:assert/strict";
import { auditCurriculumQualityProfiles } from "./curriculum-quality-contract.mjs";

const ids = ["identity-boundary","reference-provenance","outcome-coverage","prerequisite-integrity","teaching-completeness","practice-completeness","assessment-alignment","accessibility-representation","evidence-provenance"];
const requiredParameters = () => Object.fromEntries(ids.map(id => [id,{applicability:"required"}]));
function profile(overrides={}) {
  return {
    contractVersion:1,profileId:"math.rank-nullity",profileRevision:1,unitId:"math-course",unitKind:"course",
    title:"Linear Algebra — rank–nullity",
    learner:{level:"Undergraduate foundation",intendedLearner:"Learners studying finite-dimensional linear algebra."},
    scope:{identified:["Rank–nullity"],core:["Rank–nullity"],elective:[],enrichment:[],planned:[],exclusions:[],scopeReviewStatus:"approved"},
    prerequisites:[],prerequisiteReviewStatus:"approved",
    references:[{id:"textbook",title:"Linear Algebra reference",edition:"6th edition",publicationYear:2023,sections:["Rank and nullity"],verificationStatus:"verified"}],
    outcomes:[{id:"rank-nullity",statement:"Use rank and nullity to determine the dimension of a matrix kernel.",evidence:{teaching:["rank-nullity-lesson"],demonstration:["rank-nullity-lesson"],practice:["rank-nullity-practice"],assessment:["rank-nullity-assessment"]}}],
    parameters:requiredParameters(),domainRequirements:[],
    accessibilityReview:{status:"approved",evidence:["keyboard-and-notation"],reviewer:"Reviewer",reviewedAt:"2026-12-17T00:00:00Z"},
    sourceEvidence:{sourcePaths:["math/coverage.ts"],sourceRevision:"abc123",lastVerifiedAt:"2026-12-17T00:00:00Z"},
    review:{profileStatus:"approved",profileReviewer:"Subject reviewer",profileReviewedAt:"2026-12-17T00:00:00Z",independentSampleStatus:"approved",independentReviewer:"Independent reviewer",independentReviewedAt:"2026-12-17T00:00:00Z"},
    ...overrides
  };
}
const validContent=[{id:"math-course",kind:"course"},{id:"rank-nullity-lesson",kind:"lesson"},{id:"rank-nullity-practice",kind:"practice-set"},{id:"rank-nullity-assessment",kind:"assessment"}];
const registration=(p,content=validContent)=>({descriptor:{id:"mathematics",title:"Mathematics"},content,curriculumQualityProfiles:[p],readProgress(){throw new Error("Quality checks must not inspect private learner progress.");}});

const valid=auditCurriculumQualityProfiles([registration(profile())]);
assert.equal(valid.summary.errorCount,0);
assert.equal(valid.profiles[0].qualityStatus,"ready-for-owner-decision");
assert.equal(valid.profiles[0].certified,false,"CI must never automatically certify academic completeness");

const broken=auditCurriculumQualityProfiles([registration(profile({outcomes:[{id:"rank-nullity",statement:"Use rank–nullity.",evidence:{teaching:["rank-nullity-lesson"],demonstration:["rank-nullity-lesson"],practice:["missing-practice"],assessment:[]}}]}))]);
assert.ok(broken.findings.some(f=>f.code==="curriculum-quality-evidence-id-unresolved" && f.reference==="missing-practice"));
assert.ok(broken.findings.some(f=>f.code==="curriculum-quality-outcome-evidence-missing" && f.parameterId==="assessment-alignment"));
assert.ok(broken.summary.errorCount>0);
assert.equal(broken.profiles[0].qualityStatus,"failed");

const draft=profile({references:[{id:"pending",title:"Reference listed in a source ledger",edition:null,sections:[],verificationStatus:"pending"}],review:{profileStatus:"draft",independentSampleStatus:"pending"},sourceEvidence:{sourcePaths:["math/coverage.ts"]}});
const pending=auditCurriculumQualityProfiles([registration(draft)]);
assert.equal(pending.summary.errorCount,0,"draft profiles surface unfinished review as warnings");
assert.ok(pending.summary.warningCount>0);
assert.equal(pending.profiles[0].qualityStatus,"needs-review");

const directoryProfile=profile({
 profileId:"computer-science.resources",unitId:"computer-science",unitKind:"resource-directory",title:"Computer Science resource directory",
 scope:{identified:["Algorithms"],core:[],elective:[],enrichment:[],planned:[],exclusions:[],scopeReviewStatus:"pending"},
 references:[],outcomes:[],
 parameters:{
  "identity-boundary":{applicability:"required"},"reference-provenance":{applicability:"required"},
  "outcome-coverage":{applicability:"not-applicable",reason:"A resource directory does not claim to teach a course."},
  "prerequisite-integrity":{applicability:"not-applicable",reason:"Resources are optional entry points, not a course sequence."},
  "teaching-completeness":{applicability:"not-applicable",reason:"Teaching is hosted by linked resources."},
  "practice-completeness":{applicability:"not-applicable",reason:"Practice is hosted by linked resources."},
  "assessment-alignment":{applicability:"not-applicable",reason:"The directory does not assess outcomes."},
  "accessibility-representation":{applicability:"required"},"evidence-provenance":{applicability:"required"}
 },
 resourceContentIds:["cs-resource"],accessibilityReview:{status:"pending"},
 sourceEvidence:{sourcePaths:["computer-science/registration.ts"]},
 review:{profileStatus:"draft",independentSampleStatus:"not-applicable",independentSampleReason:"No Limitless-owned course outcomes or assessments are claimed."}
});
const directory=auditCurriculumQualityProfiles([{descriptor:{id:"computer-science",title:"Computer Science"},content:[{id:"cs-resource",kind:"resource",route:"https://example.org"}],curriculumQualityProfiles:[directoryProfile]}]);
assert.equal(directory.summary.errorCount,0);
assert.ok(directory.findings.some(f=>f.code==="curriculum-quality-resource-provenance-incomplete"));
assert.ok(!directory.findings.some(f=>f.code==="curriculum-quality-outcomes-missing"));

const emptyProfile=profile({
 profileId:"statistics.empty-workspace",unitId:"statistics-course",unitKind:"empty-workspace",title:"Statistics workspace",
 scope:{identified:["Statistical methods"],core:[],elective:[],enrichment:[],planned:["Mean"],exclusions:[],scopeReviewStatus:"pending"},
 references:[],outcomes:[],
 parameters:{
  "identity-boundary":{applicability:"required"},"reference-provenance":{applicability:"required"},
  "outcome-coverage":{applicability:"not-applicable",reason:"No authored outcomes exist yet."},
  "prerequisite-integrity":{applicability:"not-applicable",reason:"Prerequisites will be defined when lessons are authored."},
  "teaching-completeness":{applicability:"not-applicable",reason:"No authored teaching exists yet."},
  "practice-completeness":{applicability:"not-applicable",reason:"No authored practice exists yet."},
  "assessment-alignment":{applicability:"not-applicable",reason:"No assessments exist yet."},
  "accessibility-representation":{applicability:"not-applicable",reason:"Accessibility review starts with the first learner-facing lesson."},
  "evidence-provenance":{applicability:"required"}
 },
 accessibilityReview:{status:"not-applicable",reason:"No learner-facing course path exists."},
 sourceEvidence:{sourcePaths:["statistics-source/app/content/modules/topics/mean.ts"]},
 review:{profileStatus:"draft",independentSampleStatus:"not-applicable",independentSampleReason:"There are no authored outcomes or Core problems."}
});
const empty=auditCurriculumQualityProfiles([{descriptor:{id:"statistics",title:"Statistics"},content:[{id:"statistics-course",kind:"course"},{id:"statistics-mean",kind:"topic"}],curriculumQualityProfiles:[emptyProfile]}]);
assert.equal(empty.profiles[0].qualityStatus,"not-ready");
assert.ok(empty.findings.some(f=>f.code==="curriculum-quality-reference-baseline-missing"));
assert.equal(empty.summary.errorCount,0);

const cyclic=auditCurriculumQualityProfiles([{descriptor:{id:"cyclic",title:"Cycle test"},content:[{id:"a",kind:"lesson",prerequisiteIds:["b"]},{id:"b",kind:"lesson",prerequisiteIds:["a"]}],curriculumQualityProfiles:[{
 contractVersion:1,profileId:"cycle",profileRevision:1,unitId:"a",unitKind:"course",title:"Cycle",
 learner:{level:"x",intendedLearner:"x"},scope:{identified:["x"],core:[],elective:[],enrichment:[],planned:[],exclusions:[],scopeReviewStatus:"pending"},
 prerequisites:[],prerequisiteReviewStatus:"pending",references:[],outcomes:[],parameters:{},sourceEvidence:{sourcePaths:["cycle.ts"]},
 review:{profileStatus:"draft",independentSampleStatus:"not-applicable",independentSampleReason:"Test"}
}]}]);
assert.ok(cyclic.findings.some(f=>f.code==="curriculum-quality-prerequisite-cycle"));
const unprofiled=auditCurriculumQualityProfiles([{descriptor:{id:"unprofiled",title:"Unprofiled"},content:[],pathways:[]}]);
assert.deepEqual(unprofiled.summary.unprofiledRegistrationIds,["unprofiled"]);
assert.equal(unprofiled.summary.profileCount,0);
console.log("Curriculum quality contract tests passed.");
