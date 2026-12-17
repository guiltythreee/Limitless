import assert from "node:assert/strict";
import {
  CURRICULUM_QUALITY_CONCEPT_ARCHETYPES,
  CURRICULUM_QUALITY_CONCEPT_ELEMENT_KINDS,
  validateCurriculumQualityConceptArchetypeCatalog,
  validateCurriculumQualityConceptArchetypeEvidence
} from "./curriculum-quality-topic-archetypes.mjs";

assert.deepEqual(validateCurriculumQualityConceptArchetypeCatalog(),[],
  "the generic concept-archetype catalog must satisfy its own schema");
assert.ok(CURRICULUM_QUALITY_CONCEPT_ELEMENT_KINDS.includes("source-provenance"));
assert.ok(CURRICULUM_QUALITY_CONCEPT_ELEMENT_KINDS.includes("alternative-reading"));

const overlappingKinds = structuredClone(CURRICULUM_QUALITY_CONCEPT_ARCHETYPES);
overlappingKinds["concept-principle"].conditionalElements.push("definition");
assert.ok(validateCurriculumQualityConceptArchetypeCatalog(overlappingKinds)
  .some(message => message.includes("both required and conditional")));

const fixtures = [
  ["concept-principle",["definition","principle","canonical-example"]],
  ["theorem-result",["assumptions","result","proof","canonical-example"]],
  ["method-algorithm",["method","canonical-example","problem-family"]],
  ["quantitative-model",["assumptions","notation","result","derivation","canonical-example"]],
  ["mechanism-process",["mechanism","principle","canonical-example"]],
  ["experimental-observation",["experiment","method","canonical-example","limitation"]],
  ["historical-source-interpretation",[
    "source-provenance","historical-context","source-claim","evidence-analysis",
    "interpretation","alternative-reading","source-limitations"
  ]]
];

for (const [archetype,kinds] of fixtures) {
  const concept={
    id:"fixture-"+archetype,
    title:"Synthetic "+CURRICULUM_QUALITY_CONCEPT_ARCHETYPES[archetype].title,
    archetype,
    canonicalElements:kinds.map(kind=>({kind,evidence:[{contentId:"synthetic-lesson",locator:"element:"+kind}]}))
  };
  const result=validateCurriculumQualityConceptArchetypeEvidence(concept);
  assert.equal(result.status,"structurally-valid",archetype+" complete evidence fixture");
  assert.equal(result.certified,false,"structural validity never certifies academic quality");
  assert.equal(result.summary.errorCount,0);
  assert.ok(result.humanReviewChecklist.length>0);
}

const missingProof={
  id:"theorem-1",title:"Synthetic theorem",archetype:"theorem-result",
  canonicalElements:[
    {kind:"assumptions",evidence:[{contentId:"lesson"}]},
    {kind:"result",evidence:[{contentId:"lesson"}]},
    {kind:"canonical-example",evidence:[{contentId:"lesson"}]}
  ]
};
const missingProofResult=validateCurriculumQualityConceptArchetypeEvidence(missingProof);
assert.equal(missingProofResult.status,"failed");
assert.ok(missingProofResult.findings.some(f=>f.code==="concept-archetype-required-element-missing"
  && f.elementGroup==="proof|derivation"));

const duplicateKind=validateCurriculumQualityConceptArchetypeEvidence({
  ...fixturesConcept("concept-principle"),
  canonicalElements:[
    {kind:"definition",evidence:[{contentId:"lesson"}]},
    {kind:"definition",evidence:[{contentId:"lesson"}]},
    {kind:"principle",evidence:[{contentId:"lesson"}]},
    {kind:"canonical-example",evidence:[{contentId:"lesson"}]}
  ]
});
assert.ok(duplicateKind.findings.some(f=>f.code==="concept-element-kind-duplicate"));

const missingEvidence=validateCurriculumQualityConceptArchetypeEvidence({
  id:"concept-2",title:"Concept",archetype:"concept-principle",
  canonicalElements:[
    {kind:"definition",evidence:[]},
    {kind:"principle",evidence:[{contentId:"lesson"}]},
    {kind:"canonical-example",evidence:[{contentId:"lesson"}]}
  ]
});
assert.ok(missingEvidence.findings.some(f=>f.code==="concept-element-evidence-missing"));

const unknownArchetype=validateCurriculumQualityConceptArchetypeEvidence({
  id:"concept-3",title:"Concept",archetype:"generic-everything",canonicalElements:[]
});
assert.ok(unknownArchetype.findings.some(f=>f.code==="concept-archetype-unknown"));

const missingCatalogGroup=structuredClone(CURRICULUM_QUALITY_CONCEPT_ARCHETYPES);
missingCatalogGroup["theorem-result"].requiredElementGroups[0]=[];
assert.ok(validateCurriculumQualityConceptArchetypeCatalog(missingCatalogGroup)
  .some(message=>message.includes("required element group")));

const mismatchedCatalogId=structuredClone(CURRICULUM_QUALITY_CONCEPT_ARCHETYPES);
mismatchedCatalogId["method-algorithm"].id="not-method";
assert.ok(validateCurriculumQualityConceptArchetypeCatalog(mismatchedCatalogId)
  .some(message=>message.includes("key and declared ID")));

function fixturesConcept(archetype) {
  const [id,kinds]=fixtures.find(item=>item[0]===archetype);
  return {
    id:"fixture-"+id,title:"Synthetic concept",archetype:id,
    canonicalElements:kinds.map(kind=>({kind,evidence:[{contentId:"lesson"}]}))
  };
}

console.log("Curriculum concept-archetype fixtures passed (7 archetypes; positive, incomplete, duplicate and malformed cases).");
