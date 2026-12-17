import parameterCatalog from "./curriculum-quality-parameters.json" with { type: "json" };
import assert from "node:assert/strict";
import { auditCurriculumQualityProfiles, validateCurriculumQualityParameterCatalog } from "./curriculum-quality-contract.mjs";

assert.deepEqual(validateCurriculumQualityParameterCatalog(), [], "canonical catalog must satisfy the enforceable contract");
assert.equal(parameterCatalog.parameters.length, 17);
const duplicateCatalog=structuredClone(parameterCatalog); duplicateCatalog.parameters[1].id=duplicateCatalog.parameters[0].id;
assert.ok(validateCurriculumQualityParameterCatalog(duplicateCatalog).some(message=>message.includes("Duplicate catalog parameter ID")));
const unmappedCatalog=structuredClone(parameterCatalog); delete unmappedCatalog.parameters[0].profileGroup;
assert.ok(validateCurriculumQualityParameterCatalog(unmappedCatalog).some(message=>message.includes("unknown or missing profileGroup")));
const incompleteCatalog=structuredClone(parameterCatalog); incompleteCatalog.parameters[0].requiredEvidence=[];
assert.ok(validateCurriculumQualityParameterCatalog(incompleteCatalog).some(message=>message.includes("requiredEvidence")));
const unknownTopLevel = structuredClone(parameterCatalog); unknownTopLevel.mystery = true;
assert.ok(validateCurriculumQualityParameterCatalog(unknownTopLevel).some(message=>message.includes("unknown property")));
const missingTopLevel = structuredClone(parameterCatalog); delete missingTopLevel.purpose;
assert.ok(validateCurriculumQualityParameterCatalog(missingTopLevel).some(message=>message.includes("missing required property purpose")));
const invalidStatus = structuredClone(parameterCatalog); invalidStatus.status = "certified";
assert.ok(validateCurriculumQualityParameterCatalog(invalidStatus).some(message=>message.includes("Catalog status")));
const unresolvedAuthority = structuredClone(parameterCatalog); unresolvedAuthority.parameters[0].authority = "unknown.md";
assert.ok(validateCurriculumQualityParameterCatalog(unresolvedAuthority).some(message=>message.includes("authority must resolve")));
const unknownParameterField = structuredClone(parameterCatalog); unknownParameterField.parameters[0].unreviewedShortcut = true;
assert.ok(validateCurriculumQualityParameterCatalog(unknownParameterField).some(message=>message.includes("unknown property")));
const missingCompletionRule = structuredClone(parameterCatalog); delete missingCompletionRule.parameters[0].completionRule;
assert.ok(validateCurriculumQualityParameterCatalog(missingCompletionRule).some(message=>message.includes("completionRule")));
const duplicateEvidence = structuredClone(parameterCatalog); duplicateEvidence.parameters[0].requiredEvidence.push(duplicateEvidence.parameters[0].requiredEvidence[0]);
assert.ok(validateCurriculumQualityParameterCatalog(duplicateEvidence).some(message=>message.includes("duplicate values")));
const emptyHumanGate = structuredClone(parameterCatalog); emptyHumanGate.parameters[0].humanChecks = [];
assert.ok(validateCurriculumQualityParameterCatalog(emptyHumanGate).some(message=>message.includes("human approval but has no human checks")));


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
const validContent=[{id:"math-course",kind:"course"},{id:"topic-rank-nullity",kind:"topic"},{id:"rank-nullity-lesson",kind:"lesson"},{id:"rank-nullity-practice",kind:"practice-set"},{id:"rank-nullity-guided",kind:"practice-set"},{id:"rank-nullity-independent",kind:"practice-set"},{id:"rank-nullity-variation",kind:"practice-set"},{id:"rank-nullity-mixed",kind:"practice-set"},{id:"rank-nullity-transfer",kind:"practice-set"},{id:"rank-nullity-assessment",kind:"assessment"}];
const registration=(p,content=validContent)=>({descriptor:{id:"mathematics",title:"Mathematics"},content,curriculumQualityProfiles:[p],readProgress(){throw new Error("Quality checks must not inspect private learner progress.");}});

const lessonArchetypeComponents = {
  theory:["learning-outcome","conceptual-intuition","definitions-notation","principles-results","explanation-reasoning","example-application","limitations-boundaries"],
  "proof-derivation":["learning-outcome","prerequisite-link","statement-assumptions","proof-derivation-steps","conclusion-interpretation","counterexample-or-validation"],
  "numerical-method":["learning-outcome","problem-specification","method-selection","algorithm-procedure","worked-calculation","result-interpretation","result-validation"],
  "experimental-laboratory":["learning-outcome","experiment-objective","apparatus-materials","procedure","observations-data","uncertainty-error-analysis","conclusion"],
  "historical-source-interpretation":["learning-outcome","source-provenance","historical-context","interpretive-claim","supporting-evidence","alternative-interpretation","limitations-bias"]
};
const proofLessonEvidence = {
  lessonId:"rank-nullity-lesson",
  archetype:"proof-derivation",
  outcomeIds:["rank-nullity"],
  components:lessonArchetypeComponents["proof-derivation"].map(kind=>({
    kind,evidence:[{contentId:"rank-nullity-lesson",locator:"lesson-section:"+kind}]
  }))
};

const rankNullityTopicEvidence = [{
  topicId:"topic-rank-nullity",title:"Rank–nullity",scopeClass:"core",
  sourcePath:"math/coverage.ts",sourceLocator:"topic:rank-nullity",evidenceContentId:"topic-rank-nullity",
  lessons:[proofLessonEvidence],
  concepts:[{
    id:"rank-nullity-theorem",title:"Rank–nullity theorem",
    canonicalElements:[
      {kind:"result",evidence:[{contentId:"rank-nullity-lesson",locator:"theorem:rank-nullity"}]},
      {kind:"assumptions",evidence:[{contentId:"rank-nullity-lesson",locator:"theorem:assumptions"}]}
    ],
    illustration:{applicability:"required",assets:[{
      id:"rank-nullity-diagram",contentId:"rank-nullity-lesson",assetRef:"/assets/rank-nullity.svg",
          assetFilePath:"linear-algebra-source/public/assets/rank-nullity.svg",
      purpose:"Show the map, kernel and image dimensions together.",
      caption:"A finite-dimensional linear map decomposes dimension into rank and nullity.",
      altText:"Diagram labels the domain, kernel and image dimensions and shows their sum."
    }]},
    workedExamples:[{
      id:"rank-nullity-worked-example",contentId:"rank-nullity-lesson",locator:"example:rank-nullity",
      methodSelection:"Use the theorem after establishing the rank and domain dimension.",
      setup:"State the linear map and finite-dimensional domain.",
      reasoningSteps:["Compute the rank.","Subtract the rank from the domain dimension."],
      interpretation:"The result is the dimension of the kernel.",
      resultCheck:"Verify that rank plus nullity equals the domain dimension."
    }],
    practiceFamilies:[{
      id:"rank-nullity-routine",title:"Compute rank and nullity",family:"routine-calculation",
      requiredStages:["guided","independent","variation","mixed","transfer"],
      stages:[
        {stage:"guided",evidence:[{contentId:"rank-nullity-guided"}]},
        {stage:"independent",evidence:[{contentId:"rank-nullity-independent"}]},
        {stage:"variation",evidence:[{contentId:"rank-nullity-variation"}]},
        {stage:"mixed",evidence:[{contentId:"rank-nullity-mixed"}]},
        {stage:"transfer",evidence:[{contentId:"rank-nullity-transfer"}]}
      ]
    }]
  }]
}];
const validWithTopicEvidence = profile({topicEvidence:rankNullityTopicEvidence});
const valid=auditCurriculumQualityProfiles([registration(validWithTopicEvidence)]);
assert.equal(valid.summary.errorCount,0);
assert.equal(valid.profiles[0].qualityStatus,"ready-for-owner-decision");
assert.equal(valid.profiles[0].certified,false,"CI must never automatically certify academic completeness");
assert.ok(!valid.findings.some(f=>f.code.startsWith("curriculum-quality-topic-") || f.code.startsWith("curriculum-quality-core-")
  || f.code.startsWith("curriculum-quality-required-illustration") || f.code.startsWith("curriculum-quality-worked-example")
  || f.code.startsWith("curriculum-quality-practice-")), "complete topic evidence should pass deterministic structure checks");

// Every lesson archetype has a distinct, independently checked component contract.
for (const [archetype, componentKinds] of Object.entries(lessonArchetypeComponents)) {
  const evidence = structuredClone(rankNullityTopicEvidence);
  evidence[0].lessons = [{
    lessonId:"rank-nullity-lesson",archetype,outcomeIds:["rank-nullity"],
    components:componentKinds.map(kind=>({kind,evidence:[{contentId:"rank-nullity-lesson",locator:"lesson-section:"+kind}]}))
  }];
  const audit = auditCurriculumQualityProfiles([registration(profile({topicEvidence:evidence}))]);
  assert.ok(!audit.findings.some(f=>f.code==="curriculum-quality-lesson-component-missing"),
    archetype+" must use its own required instructional components");
  assert.ok(!audit.findings.some(f=>f.code==="curriculum-quality-lesson-archetype-invalid"));
}

const missingArchetype = structuredClone(rankNullityTopicEvidence);
missingArchetype[0].lessons[0].components = missingArchetype[0].lessons[0].components
  .filter(component=>component.kind!=="proof-derivation-steps");
const missingArchetypeAudit = auditCurriculumQualityProfiles([registration(profile({topicEvidence:missingArchetype}))]);
assert.ok(missingArchetypeAudit.findings.some(f=>f.code==="curriculum-quality-lesson-component-missing"
  && f.reference==="rank-nullity-lesson"));
assert.equal(missingArchetypeAudit.profiles[0].qualityStatus,"failed");

const unresolvedLessonOutcome = structuredClone(rankNullityTopicEvidence);
unresolvedLessonOutcome[0].lessons[0].outcomeIds=["unknown-outcome"];
const unresolvedLessonOutcomeAudit = auditCurriculumQualityProfiles([registration(profile({topicEvidence:unresolvedLessonOutcome}))]);
assert.ok(unresolvedLessonOutcomeAudit.findings.some(f=>f.code==="curriculum-quality-lesson-outcome-unresolved"));

const missingLessonMap = structuredClone(rankNullityTopicEvidence);
missingLessonMap[0].lessons=[];
const missingLessonMapAudit = auditCurriculumQualityProfiles([registration(profile({topicEvidence:missingLessonMap}))]);
assert.ok(missingLessonMapAudit.findings.some(f=>f.code==="curriculum-quality-lesson-archetype-evidence-missing"));

const draftWithoutLessonArchetypes = profile({
  topicEvidence:missingLessonMap,
  review:{profileStatus:"draft",independentSampleStatus:"pending"}
});
const draftLessonAudit = auditCurriculumQualityProfiles([registration(draftWithoutLessonArchetypes)]);
assert.equal(draftLessonAudit.summary.errorCount,0,
  "draft topic evidence reports missing lesson archetypes as review findings until baseline approval");
assert.ok(draftLessonAudit.findings.some(f=>f.code==="curriculum-quality-lesson-archetype-evidence-missing"
  && f.severity==="warning"));

const missingTopicComponents = structuredClone(rankNullityTopicEvidence);
missingTopicComponents[0].concepts[0].illustration.assets = [];
missingTopicComponents[0].concepts[0].workedExamples = [];
missingTopicComponents[0].concepts[0].practiceFamilies[0].stages = [
  {stage:"independent",evidence:[{contentId:"rank-nullity-independent"}]}
];
const topicGaps = auditCurriculumQualityProfiles([registration(profile({topicEvidence:missingTopicComponents}))]);
assert.ok(topicGaps.findings.some(f=>f.code==="curriculum-quality-required-illustration-missing"));
assert.ok(topicGaps.findings.some(f=>f.code==="curriculum-quality-core-worked-example-missing"));
assert.ok(topicGaps.findings.some(f=>f.code==="curriculum-quality-practice-progression-incomplete"));
assert.ok(topicGaps.findings.some(f=>f.code==="curriculum-quality-practice-progression-incomplete" && f.message.includes("variation")) || topicGaps.findings.some(f=>f.message.includes("transfer progression evidence")));
assert.equal(topicGaps.profiles[0].qualityStatus,"failed");

const unjustifiedNoVisual = structuredClone(rankNullityTopicEvidence);
unjustifiedNoVisual[0].concepts[0].illustration = {applicability:"not-applicable"};
const noVisualReason = auditCurriculumQualityProfiles([registration(profile({topicEvidence:unjustifiedNoVisual}))]);
assert.ok(noVisualReason.findings.some(f=>f.code==="curriculum-quality-illustration-exception-reason-missing"));

const unresolvedVisual = structuredClone(rankNullityTopicEvidence);
unresolvedVisual[0].concepts[0].illustration.assets[0].assetRef = "";
unresolvedVisual[0].concepts[0].illustration.assets[0].contentId = "missing-lesson";
const brokenVisual = auditCurriculumQualityProfiles([registration(profile({topicEvidence:unresolvedVisual}))]);
assert.ok(brokenVisual.findings.some(f=>f.code==="curriculum-quality-illustration-metadata-incomplete"));
assert.ok(brokenVisual.findings.some(f=>f.code==="curriculum-quality-illustration-content-id-unresolved"));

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

// Draft profiles must expose missing required practice/assessment evidence as
// review warnings rather than silently passing or blocking the engineering gate.
const draftWithoutPracticeAssessment = profile({
  outcomes:[{
    id:"rank-nullity",
    statement:"Use rank and nullity to determine the dimension of a matrix kernel.",
    evidence:{teaching:["rank-nullity-lesson"],demonstration:["rank-nullity-lesson"]}
  }],
  review:{profileStatus:"draft",independentSampleStatus:"pending"}
});
const incompleteDraft=auditCurriculumQualityProfiles([registration(draftWithoutPracticeAssessment)]);
assert.equal(incompleteDraft.summary.errorCount,0);
assert.ok(incompleteDraft.findings.some(f=>f.code==="curriculum-quality-outcome-evidence-missing" && f.parameterId==="practice-completeness" && f.severity==="warning"));
assert.ok(incompleteDraft.findings.some(f=>f.code==="curriculum-quality-outcome-evidence-missing" && f.parameterId==="assessment-alignment" && f.severity==="warning"));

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
assert.ok(auditCurriculumQualityProfiles([registration(profile())]).findings
  .some(f=>f.code==="curriculum-quality-topic-evidence-missing" && f.severity==="error"),
  "an approved course must not pass without the topic-level evidence map");

assert.equal(valid.profiles[0].resultState,"subject-reviewed");
assert.equal(valid.profiles[0].reviewState,"approved");
assert.equal(valid.profiles[0].certificationState,"not-certified");
assert.equal(broken.profiles[0].resultState,"failed");
assert.equal(pending.profiles[0].resultState,"needs-semantic-review");
assert.equal(empty.profiles[0].resultState,"blocked");
assert.equal(unprofiled.unprofiledRegistrations[0].resultState,"not-assessed");
assert.equal(unprofiled.unprofiledRegistrations[0].certificationState,"not-certified");
assert.equal(valid.summary.resultStateCounts["verified-within-scope"],0,
  "deterministic checks and subject review must never imply final academic certification");
assert.ok(pending.findings.every(f =>
  f.id && f.ownerDisciplineId === "mathematics"
  && Array.isArray(f.ownerSourcePaths) && f.remediation
  && ["deterministic","automated-signal","human-approval"].includes(f.validationMode)
  && ["blocker","review"].includes(f.severityClass)
), "findings must be stable, owned, source-addressable and actionable");


console.log("Curriculum quality contract tests passed.");

const appliedProfile=profile({profileId:"metallurgy.mt202",unitId:"mt202",unitKind:"applied-module",title:"Physical Metallurgy",
 scope:{identified:["Crystal structures"],core:["Crystal structures"],elective:[],enrichment:[],planned:[],exclusions:[],scopeReviewStatus:"pending"},
 outcomes:[{id:"crystal-structures",statement:"Explain crystal structures and relate them to material properties.",evidence:{teaching:["mt202-lesson"],demonstration:["mt202-lesson"],practice:["mt202-practice"],assessment:["mt202-assessment"]}}],
 sourceEvidence:{sourcePaths:["metallurgy-source/app/courses/manifests/mt202.ts"]},
 review:{profileStatus:"draft",independentSampleStatus:"pending"}});
const applied=auditCurriculumQualityProfiles([registration(appliedProfile,[{id:"mt202",kind:"course"},{id:"mt202-lesson",kind:"lesson"},{id:"mt202-practice",kind:"practice-set"},{id:"mt202-assessment",kind:"assessment"}])]);
assert.equal(applied.profiles[0].unitKind,"applied-module");
assert.equal(applied.summary.errorCount,0);
assert.ok(applied.summary.warningCount>0);

const invalidEmpty=auditCurriculumQualityProfiles([registration(profile({unitKind:"empty-workspace",scope:{identified:["x"],core:[],elective:[],enrichment:[],planned:["x"],exclusions:[],scopeReviewStatus:"pending"}}),[{id:"math-course",kind:"course"},{id:"unexpected-lesson",kind:"lesson"}])]);
assert.ok(invalidEmpty.findings.some(f=>f.code==="curriculum-quality-empty-workspace-has-authored-content"));

const invalidVersionCatalog=structuredClone(parameterCatalog); invalidVersionCatalog.version="";
assert.ok(validateCurriculumQualityParameterCatalog(invalidVersionCatalog).some(message=>message.includes("Catalog version")));

const programmeProfile=profile({
  profileId:"quant-trading.programme",unitId:"programme-course",unitKind:"programme",title:"Quant Trading programme",
  scope:{identified:["Probability and statistical foundations"],core:[],elective:[],enrichment:[],planned:[],exclusions:[],scopeReviewStatus:"pending"},
  outcomes:[{id:"probability-foundations",statement:"Model uncertain outcomes and interpret probability distributions in quantitative research.",evidence:{teaching:["programme-topic"],demonstration:["programme-topic"]}}],
  parameters:{
    "identity-boundary":{applicability:"required"},"reference-provenance":{applicability:"required"},
    "outcome-coverage":{applicability:"required"},"prerequisite-integrity":{applicability:"required"},
    "teaching-completeness":{applicability:"required"},
    "practice-completeness":{applicability:"not-applicable",reason:"This programme currently provides topic outlines and curated external practice sources, not native Limitless practice sets."},
    "assessment-alignment":{applicability:"not-applicable",reason:"The programme does not yet own an assessment bank or grading workflow."},
    "accessibility-representation":{applicability:"required"},"evidence-provenance":{applicability:"required"}
  },
  sourceEvidence:{sourcePaths:["quant-trading/registration.ts","quant-trading/topics.mjs","quant-trading/resources.mjs"]},
  review:{profileStatus:"draft",independentSampleStatus:"pending"}
});
const programme=auditCurriculumQualityProfiles([registration(programmeProfile,[
  {id:"programme-course",kind:"course"},{id:"programme-topic",kind:"topic"}
])]);
assert.equal(programme.profiles[0].unitKind,"programme");
assert.equal(programme.summary.errorCount,0,"a programme may explicitly defer native practice and assessment");
assert.ok(!programme.findings.some(f=>f.code==="curriculum-quality-outcome-evidence-missing" && ["practice-completeness","assessment-alignment"].includes(f.parameterId)));
