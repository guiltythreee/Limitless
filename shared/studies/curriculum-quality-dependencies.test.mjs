import assert from "node:assert/strict";
import {
  buildCurriculumQualityDependencyGraph,
  curriculumQualityContentNodeId,
  curriculumQualityProfileNodeId,
  curriculumQualityOutcomeNodeId,
  curriculumQualityReferenceNodeId,
  curriculumQualitySourceNodeId,
  findAffectedCurriculumQualityEvidence,
  findChangedCurriculumQualityEvidence,
  diffCurriculumQualityDependencyGraphs
} from "./curriculum-quality-dependencies.mjs";

const profile = (overrides = {}) => ({
  profileId: "math.rank-nullity",
  profileRevision: 1,
  contractVersion: 1,
  unitId: "math-course",
  references: [{
    id: "linear-algebra-text",
    title: "Linear Algebra Text",
    edition: "2024",
    sections: ["Rank and nullity"],
    verificationStatus: "verified",
    revision: "reference-r1",
    contentHash: "reference-hash-1"
  }],
  prerequisites: [{ownerDisciplineId: "statistics", contentId: "mean"}],
  sourceEvidence: {
    sourcePaths: ["linear-algebra/coverage.ts"],
    sourceRevision: "source-r1",
    lastVerifiedAt: "2026-12-17T00:00:00Z",
    sourceFiles: [{
      path: "linear-algebra/coverage.ts",
      revision: "source-r1",
      contentHash: "source-hash-1",
      lastVerifiedAt: "2026-12-17T00:00:00Z"
    }]
  },
  outcomes: [{
    id: "rank-nullity",
    statement: "Use the rank-nullity theorem.",
    evidence: {
      teaching: ["rank-nullity-lesson"],
      demonstration: ["rank-nullity-lesson"],
      practice: ["rank-nullity-practice"],
      assessment: ["rank-nullity-assessment"]
    }
  }],
  topicEvidence: [{
    topicId: "rank-nullity",
    title: "Rank–nullity",
    scopeClass: "core",
    sourcePath: "linear-algebra/coverage.ts",
    sourceLocator: "topic:rank-nullity",
    evidenceContentId: "rank-nullity-topic",
    lessons: [{
      lessonId:"rank-nullity-lesson",
      archetype:"proof-derivation",
      outcomeIds:["rank-nullity"],
      components:[{
        kind:"proof-derivation-steps",
        evidence:[{contentId:"rank-nullity-lesson",locator:"proof:rank-nullity"}]
      }]
    }],
    concepts: [{
      id: "rank-nullity-theorem",
      title: "Rank–nullity theorem",
      canonicalElements: [{
        kind: "result",
        evidence: [{contentId: "rank-nullity-lesson", locator: "theorem:rank-nullity"}]
      }],
      illustration: {
        applicability: "required",
        assets: [{
          id: "rank-nullity-diagram",
          assetRef: "/assets/rank-nullity.svg",
          assetFilePath: "linear-algebra-source/public/assets/rank-nullity.svg",
          purpose: "Show the theorem's domain, kernel and image dimensions.",
          caption: "Dimension of the domain equals rank plus nullity.",
          altText: "Diagram labels the domain, image and kernel dimensions.",
          contentId: "rank-nullity-lesson"
        }]
      },
      workedExamples: [{
        id: "rank-nullity-example",
        contentId: "rank-nullity-lesson",
        locator: "example:rank-nullity",
        methodSelection: "Apply the theorem after finding rank.",
        setup: "State the map and domain dimension.",
        reasoningSteps: ["Compute rank.", "Subtract rank from dimension."],
        interpretation: "The result is nullity.",
        resultCheck: "Verify rank plus nullity equals dimension."
      }],
      practiceFamilies: [{
        id: "rank-nullity-routine",
        title: "Compute rank and nullity",
        family: "routine-calculation",
        requiredStages: ["guided", "independent", "transfer"],
        stages: [
          {stage:"guided",evidence:[{contentId:"rank-guided"}]},
          {stage:"independent",evidence:[{contentId:"rank-independent"}]},
          {stage:"transfer",evidence:[{contentId:"rank-transfer"}]}
        ]
      }]
    }]
  }],
  ...overrides
});

const mathRegistration = profileOverrides => ({
  descriptor: {id:"linear-algebra", title:"Linear Algebra"},
  content: [
    {id:"math-course",kind:"course"},
    {id:"rank-nullity-topic",kind:"topic"},
    {id:"rank-nullity-lesson",kind:"lesson",prerequisiteIds:["vector-space-basics"]},
    {id:"vector-space-basics",kind:"lesson"},
    {id:"rank-nullity-practice",kind:"practice-set"},
    {id:"rank-nullity-assessment",kind:"assessment"},
    {id:"rank-guided",kind:"practice-set"},
    {id:"rank-independent",kind:"practice-set"},
    {id:"rank-transfer",kind:"practice-set"},
    {id:"unrelated-lesson",kind:"lesson"}
  ],
  pathways: [],
  curriculumQualityProfiles: [profile(profileOverrides)]
});
const statisticsRegistration = {
  descriptor: {id:"statistics",title:"Statistics"},
  content: [{id:"mean",kind:"lesson"}],
  pathways: [],
  curriculumQualityProfiles: []
};

const graph = buildCurriculumQualityDependencyGraph([mathRegistration(),statisticsRegistration]);
assert.equal(graph.summary.unresolvedDependencyCount,0);
assert.equal(graph.summary.cycleCount,0);
assert.equal(graph.summary.issueCount,0);
assert.ok(graph.summary.nodeCount > 0);
assert.ok(graph.summary.dependencyCount > 0);
assert.ok(graph.nodes.some(node => node.kind === "visual-asset" && node.assetRef === "/assets/rank-nullity.svg"));
assert.ok(graph.nodes.some(node => node.kind === "visual-asset"
  && node.assetFilePath === "linear-algebra-source/public/assets/rank-nullity.svg"));
assert.ok(graph.nodes.some(node => node.kind === "worked-example" && node.exampleId === "rank-nullity-example"));
assert.ok(graph.nodes.some(node => node.kind === "practice-stage" && node.stage === "transfer"));
assert.ok(graph.nodes.some(node => node.kind === "lesson-evidence" && node.archetype === "proof-derivation"));
assert.ok(graph.nodes.some(node => node.kind === "lesson-component" && node.componentKind === "proof-derivation-steps"));

const lessonNode = curriculumQualityContentNodeId("linear-algebra","rank-nullity-lesson");
const prerequisiteNode = curriculumQualityContentNodeId("linear-algebra","vector-space-basics");
const profileNode = curriculumQualityProfileNodeId("linear-algebra","math.rank-nullity");
const outcomeNode = curriculumQualityOutcomeNodeId("linear-algebra","math.rank-nullity","rank-nullity");
assert.ok(graph.dependencies.some(edge => edge.dependentId === profileNode
  && edge.dependencyId === curriculumQualityReferenceNodeId("linear-algebra","math.rank-nullity","linear-algebra-text")));
assert.ok(graph.dependencies.some(edge => edge.dependentId === profileNode
  && edge.dependencyId === curriculumQualitySourceNodeId("linear-algebra","math.rank-nullity","linear-algebra/coverage.ts")));

const changedLesson = findAffectedCurriculumQualityEvidence(graph,[lessonNode]);
const lessonEvidenceNode = graph.nodes.find(node => node.kind === "lesson-evidence" && node.lessonId === "rank-nullity-lesson");
assert.ok(lessonEvidenceNode);
assert.ok(changedLesson.affectedNodeIds.includes(lessonEvidenceNode.id));
assert.ok(changedLesson.affectedNodeIds.includes(outcomeNode));
assert.ok(changedLesson.affectedNodeIds.includes(profileNode));
assert.ok(!changedLesson.affectedNodeIds.includes(curriculumQualityContentNodeId("linear-algebra","unrelated-lesson")));

const changedPrerequisite = findAffectedCurriculumQualityEvidence(graph,[prerequisiteNode]);
assert.ok(changedPrerequisite.affectedNodeIds.includes(lessonNode));
assert.ok(changedPrerequisite.affectedNodeIds.includes(outcomeNode));
assert.ok(changedPrerequisite.affectedNodeIds.includes(profileNode));

// An absent content ID remains a named unresolved dependency in the graph.
const unresolved = buildCurriculumQualityDependencyGraph([{
  descriptor:{id:"mathematics",title:"Mathematics"},
  content:[{id:"course",kind:"course"}],
  pathways:[],
  curriculumQualityProfiles:[profile({
    profileId:"math.unresolved",
    unitId:"course",
    prerequisites:[],
    outcomes:[{id:"missing-outcome",statement:"Missing evidence.",evidence:{teaching:["missing-lesson"]}}],
    topicEvidence:[]
  })]
}]);
assert.equal(unresolved.summary.unresolvedDependencyCount,1);
assert.ok(unresolved.unresolvedDependencies.some(item => item.contentId === "missing-lesson"));
assert.ok(unresolved.nodes.some(node => node.kind === "unresolved" && node.contentId === "missing-lesson"));

// A source/reference fingerprint change keeps stable IDs but invalidates the
// affected profile and its dependants.
const updated = buildCurriculumQualityDependencyGraph([
  mathRegistration({
    references:[{
      id:"linear-algebra-text",title:"Linear Algebra Text",edition:"2025",
      sections:["Rank and nullity","Kernel dimension"],verificationStatus:"verified",
      revision:"reference-r2",contentHash:"reference-hash-2"
    }],
    sourceEvidence:{
      sourcePaths:["linear-algebra/coverage.ts"],sourceRevision:"source-r2",
      lastVerifiedAt:"2026-12-17T00:01:00Z",
      sourceFiles:[{
        path:"linear-algebra/coverage.ts",revision:"source-r2",
        contentHash:"source-hash-2",lastVerifiedAt:"2026-12-17T00:01:00Z"
      }]
    }
  }),
  statisticsRegistration
]);
const diff = diffCurriculumQualityDependencyGraphs(graph,updated);
assert.ok(diff.updatedNodeIds.includes(curriculumQualityReferenceNodeId("linear-algebra","math.rank-nullity","linear-algebra-text")));
assert.ok(diff.updatedNodeIds.includes(curriculumQualitySourceNodeId("linear-algebra","math.rank-nullity","linear-algebra/coverage.ts")));
assert.ok(diff.affectedNodeIds.includes(profileNode));
assert.ok(diff.invalidatedNodeIds.includes(profileNode));

// A prerequisite cycle is reported with the exact stable content node IDs.
const cyclic = buildCurriculumQualityDependencyGraph([{
  descriptor:{id:"cycle-test",title:"Cycle test"},
  content:[
    {id:"a",kind:"lesson",prerequisiteIds:["b"]},
    {id:"b",kind:"lesson",prerequisiteIds:["a"]}
  ],
  pathways:[],
  curriculumQualityProfiles:[]
}]);
assert.equal(cyclic.summary.cycleCount,1);
assert.ok(cyclic.cycles[0].includes(curriculumQualityContentNodeId("cycle-test","a")));
assert.ok(cyclic.cycles[0].includes(curriculumQualityContentNodeId("cycle-test","b")));

// Duplicate IDs surface as structural issues instead of being overwritten.
const duplicate = buildCurriculumQualityDependencyGraph([{
  descriptor:{id:"duplicate-test",title:"Duplicate test"},
  content:[{id:"same",kind:"lesson"},{id:"same",kind:"topic"}],
  pathways:[],
  curriculumQualityProfiles:[]
}]);
assert.ok(duplicate.issues.some(issue => issue.code === "curriculum-quality-dependency-content-id-duplicate"));


// Base-to-head source-change mapping must invalidate only its dependent
// evidence. Deleted files still match the last approved source-path record.
const sourceImpact = findChangedCurriculumQualityEvidence(graph, [
  "linear-algebra/coverage.ts",
  "linear-algebra-source/public/assets/rank-nullity.svg",
  "linear-algebra/removed-core-topic.mjs",
  "probability/_next/static/chunks/generated.js",
  "logical-reasoning/index.html"
]);
assert.ok(sourceImpact.mappedSourcePaths.includes("linear-algebra/coverage.ts"));
assert.ok(sourceImpact.mappedSourcePaths.includes("linear-algebra-source/public/assets/rank-nullity.svg"));
const changedAssetNode = graph.nodes.find(node => node.kind === "visual-asset"
  && node.assetFilePath === "linear-algebra-source/public/assets/rank-nullity.svg");
assert.ok(changedAssetNode && sourceImpact.changedNodeIds.includes(changedAssetNode.id));
assert.ok(sourceImpact.invalidatedNodeIds.includes(profileNode),
  "editing a local illustration invalidates its concept, topic and owning profile evidence");
assert.ok(sourceImpact.changedNodeIds.includes(
  curriculumQualitySourceNodeId("linear-algebra","math.rank-nullity","linear-algebra/coverage.ts")
));
assert.ok(sourceImpact.invalidatedNodeIds.includes(profileNode));
assert.ok(sourceImpact.unmappedSourcePaths.includes("linear-algebra/removed-core-topic.mjs"));
assert.ok(!sourceImpact.mappedSourcePaths.includes("probability/_next/static/chunks/generated.js")
  && !sourceImpact.unmappedSourcePaths.includes("probability/_next/static/chunks/generated.js"),
  "generated framework exports are excluded from source invalidation");
assert.ok(!sourceImpact.mappedSourcePaths.includes("logical-reasoning/index.html")
  && !sourceImpact.unmappedSourcePaths.includes("logical-reasoning/index.html"),
  "generated learner-facing HTML is excluded from source invalidation");
assert.equal(sourceImpact.summary.requiresReview,true,
  "an unmapped course source change must not be silently declared unaffected");

// A shared contract or quality-engine change invalidates every declared
// profile, even when no course-specific source file changed.
const globalImpact = findChangedCurriculumQualityEvidence(graph, [
  "shared/studies/curriculum-quality-parameters.json"
]);
assert.ok(globalImpact.globalContractPaths.includes("shared/studies/curriculum-quality-parameters.json"));
assert.ok(globalImpact.changedNodeIds.includes(profileNode));
assert.ok(globalImpact.invalidatedNodeIds.includes(profileNode));
assert.ok(globalImpact.invalidatedNodeIds.includes(outcomeNode),
  "a global contract change invalidates the profile's outcome evidence too");
assert.ok(globalImpact.invalidatedEvidence.some(node => node.kind === "topic"),
  "a global contract change invalidates topic-level evidence too");
assert.ok(globalImpact.invalidatedEvidence.some(node => node.kind === "visual-asset"),
  "a global contract change invalidates illustration evidence too");
assert.equal(globalImpact.summary.globalContractChangeCount,1);

// A content source path that is not declared by the current profile is a
// review finding candidate, not a false claim that no dependency exists.
const unmappedImpact = findChangedCurriculumQualityEvidence(graph, [
  "linear-algebra/lessons/new-proof.mjs"
]);
assert.deepEqual(unmappedImpact.unmappedSourcePaths,["linear-algebra/lessons/new-proof.mjs"]);
assert.equal(unmappedImpact.summary.requiresReview,true);

console.log("Curriculum quality dependency graph tests passed.");
