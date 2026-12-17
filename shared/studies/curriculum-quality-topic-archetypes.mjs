/**
 * Generic concept archetypes used within discipline-owned topic evidence.
 *
 * A topic can contain different concept types, so archetypes attach to its
 * individual concepts rather than forcing one topic-wide content template.
 * Discipline profiles may define narrower expectations later; this catalogue
 * supplies reusable baseline evidence shapes before any course-specific
 * parameter values are authored.
 *
 * This module checks structural evidence declarations only. It does not judge
 * academic correctness, canonical scope, proof validity or teaching quality.
 */

const freezeArchetype = value => Object.freeze({
  ...value,
  requiredElementGroups: Object.freeze(value.requiredElementGroups.map(group => Object.freeze([...group]))),
  conditionalElements: Object.freeze([...value.conditionalElements]),
  humanReview: Object.freeze([...value.humanReview])
});

export const CURRICULUM_QUALITY_CONCEPT_ARCHETYPES = Object.freeze({
  "concept-principle": freezeArchetype({
    id:"concept-principle",
    title:"Concept, definition and principle",
    purpose:"Teach a concept or principle with precise meaning and a representative anchor.",
    requiredElementGroups:[
      ["definition"],
      ["principle"],
      ["canonical-example"]
    ],
    conditionalElements:["notation","assumptions","misconception","boundary","limitation","problem-family"],
    humanReview:[
      "Definitions, terminology and notation are precise for the declared level.",
      "The principle follows from its stated assumptions and is not overgeneralised.",
      "The canonical example genuinely illustrates the concept.",
      "Common misconceptions, boundary cases and limitations are addressed where they materially affect understanding."
    ]
  }),
  "theorem-result": freezeArchetype({
    id:"theorem-result",
    title:"Theorem, law or formal result",
    purpose:"State a result with assumptions, justification and representative use.",
    requiredElementGroups:[
      ["assumptions"],
      ["result"],
      ["proof","derivation"],
      ["canonical-example"]
    ],
    conditionalElements:["notation","misconception","boundary","limitation","problem-family"],
    humanReview:[
      "The theorem/law/result and all hypotheses are stated accurately.",
      "The proof or derivation is valid and every inference is justified.",
      "Boundary cases and counterexamples are handled; the result is not applied outside its assumptions.",
      "The worked/canonical example is independently checked and follows from the result."
    ]
  }),
  "method-algorithm": freezeArchetype({
    id:"method-algorithm",
    title:"Method, procedure or algorithm",
    purpose:"Teach a repeatable method and the tasks for which it is appropriate.",
    requiredElementGroups:[
      ["method"],
      ["canonical-example"],
      ["problem-family"]
    ],
    conditionalElements:["definition","notation","assumptions","principle","result","proof","derivation","mechanism","boundary","limitation","misconception"],
    humanReview:[
      "The method is appropriate for its declared problem family and prerequisites.",
      "Inputs, assumptions, steps and stopping/validity conditions are complete.",
      "The example can be reproduced and its result independently checked.",
      "Failure cases, complexity, uncertainty or limitations are explained where relevant."
    ]
  }),
  "quantitative-model": freezeArchetype({
    id:"quantitative-model",
    title:"Quantitative or mathematical model",
    purpose:"Define a model, its variables and assumptions, and interpret its derived results.",
    requiredElementGroups:[
      ["assumptions"],
      ["notation"],
      ["result"],
      ["method","derivation"],
      ["canonical-example"]
    ],
    conditionalElements:["definition","principle","proof","problem-family","misconception","boundary","limitation"],
    humanReview:[
      "Variables, units, conventions, assumptions and domains are explicit.",
      "The derivation or solution method is valid under the stated assumptions.",
      "The model's output is interpreted in the original application, not just calculated.",
      "Sensitivity, boundary behaviour and model limitations are discussed where they matter."
    ]
  }),
  "mechanism-process": freezeArchetype({
    id:"mechanism-process",
    title:"Mechanism or process",
    purpose:"Explain how a physical, chemical, biological, technical or social process operates.",
    requiredElementGroups:[
      ["mechanism"],
      ["principle"],
      ["canonical-example"]
    ],
    conditionalElements:["assumptions","notation","experiment","result","method","problem-family","misconception","boundary","limitation"],
    humanReview:[
      "The causal sequence and relevant conditions are explained without skipping a necessary mechanism.",
      "The governing principle and process variables are accurately represented.",
      "The example is consistent with the stated mechanism and conditions.",
      "Competing mechanisms, exceptions and limitations are covered where relevant."
    ]
  }),
  "experimental-observation": freezeArchetype({
    id:"experimental-observation",
    title:"Experiment or empirical observation",
    purpose:"Ground an empirical claim in an experiment, observation or measured dataset.",
    requiredElementGroups:[
      ["experiment"],
      ["method"],
      ["canonical-example"],
      ["limitation"]
    ],
    conditionalElements:["assumptions","notation","mechanism","result","problem-family","misconception","boundary"],
    humanReview:[
      "The observation/data source, procedure and relevant conditions are described accurately.",
      "Measurements are distinguished from inference and interpretation.",
      "Units, uncertainty, controls, reproducibility and data limitations are addressed as appropriate.",
      "The conclusion is supported by the evidence and does not overstate causation."
    ]
  }),
  "historical-source-interpretation": freezeArchetype({
    id:"historical-source-interpretation",
    title:"Historical or primary-source interpretation",
    purpose:"Interpret source evidence in its provenance, historical context and competing readings.",
    requiredElementGroups:[
      ["source-provenance"],
      ["historical-context"],
      ["source-claim"],
      ["evidence-analysis"],
      ["interpretation"],
      ["alternative-reading"],
      ["source-limitations"]
    ],
    conditionalElements:["canonical-example","principle","boundary","limitation","misconception"],
    humanReview:[
      "Authorship, date, provenance, translation and historical context are represented accurately.",
      "The source's claims are distinguished from the historian's analysis and interpretation.",
      "The reading considers perspective, audience, purpose and relevant corroborating evidence.",
      "Alternative readings are credible, and uncertainty or source limitations are explicit."
    ]
  })
});

export const CURRICULUM_QUALITY_CONCEPT_ELEMENT_KINDS = Object.freeze([
  "definition","notation","assumptions","principle","result","method","proof","derivation",
  "mechanism","experiment","canonical-example","problem-family","misconception","boundary","limitation",
  "source-provenance","historical-context","source-claim","evidence-analysis","interpretation",
  "alternative-reading","source-limitations"
]);
const ELEMENT_KINDS = new Set(CURRICULUM_QUALITY_CONCEPT_ELEMENT_KINDS);
const NON_EMPTY = value => typeof value === "string" && value.trim().length > 0;

/** Validate the reusable archetype catalogue before course profiles refer to it. */
export function validateCurriculumQualityConceptArchetypeCatalog(catalog = CURRICULUM_QUALITY_CONCEPT_ARCHETYPES) {
  const errors = [];
  const add = message => errors.push(message);
  if (!catalog || typeof catalog !== "object" || Array.isArray(catalog)) {
    return ["Concept archetype catalog must be an object keyed by stable archetype ID."];
  }
  if (Object.keys(catalog).length === 0) add("Concept archetype catalog must not be empty.");
  for (const [key, definition] of Object.entries(catalog)) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(key)) add("Invalid concept archetype ID: " + key);
    if (definition?.id !== key) add("Concept archetype key and declared ID must match: " + key);
    if (!NON_EMPTY(definition?.title) || !NON_EMPTY(definition?.purpose)) {
      add("Concept archetype " + key + " needs a title and purpose.");
    }
    if (!Array.isArray(definition?.requiredElementGroups) || definition.requiredElementGroups.length === 0) {
      add("Concept archetype " + key + " needs requiredElementGroups.");
    } else {
      for (const [index, group] of definition.requiredElementGroups.entries()) {
        if (!Array.isArray(group) || group.length === 0
          || group.some(kind => !ELEMENT_KINDS.has(kind))) {
          add("Concept archetype " + key + " has an empty or invalid required element group at index " + index + ".");
        }
      }
    }
    if (!Array.isArray(definition?.conditionalElements)
      || definition.conditionalElements.some(kind => !ELEMENT_KINDS.has(kind))) {
      add("Concept archetype " + key + " has invalid conditionalElements.");
    }
    const requiredKinds = Array.isArray(definition?.requiredElementGroups)
      ? definition.requiredElementGroups.flat() : [];
    const conditionalKinds = Array.isArray(definition?.conditionalElements)
      ? definition.conditionalElements : [];
    if (new Set(requiredKinds).size !== requiredKinds.length) {
      add("Concept archetype " + key + " repeats a required element kind.");
    }
    if (new Set(conditionalKinds).size !== conditionalKinds.length) {
      add("Concept archetype " + key + " repeats a conditional element kind.");
    }
    for (const kind of conditionalKinds) if (requiredKinds.includes(kind)) {
      add("Concept archetype " + key + " marks " + kind + " as both required and conditional.");
    }
    if (!Array.isArray(definition?.humanReview) || definition.humanReview.length === 0
      || definition.humanReview.some(item => !NON_EMPTY(item))) {
      add("Concept archetype " + key + " needs a non-empty humanReview checklist.");
    }
  }
  return errors;
}

/**
 * Validate the declared canonical-element groups for one concept.
 * Missing required element groups are structural gaps; correctness remains a
 * separate subject-review responsibility.
 */
export function validateCurriculumQualityConceptArchetypeEvidence(concept) {
  const findings = [];
  const add = (code, message, elementGroup = null) => findings.push({
    code, severity:"error", conceptId:concept?.id ?? null, archetype:concept?.archetype ?? null,
    elementGroup, message
  });
  if (!concept || typeof concept !== "object" || Array.isArray(concept)) {
    add("concept-record-invalid","A concept evidence record must be an object.");
    return finish(findings,[]);
  }
  if (!NON_EMPTY(concept.id) || !NON_EMPTY(concept.title)) {
    add("concept-identity-invalid","A concept requires a stable ID and title.");
  }
  const archetype = CURRICULUM_QUALITY_CONCEPT_ARCHETYPES[concept.archetype];
  if (!archetype) {
    add("concept-archetype-unknown","Declare a supported concept archetype before checking its domain-specific evidence.");
    return finish(findings,[]);
  }
  if (!Array.isArray(concept.canonicalElements)) {
    add("concept-elements-invalid","canonicalElements must be an array.");
    return finish(findings,archetype.humanReview);
  }
  const kinds = new Set();
  for (const element of concept.canonicalElements) {
    if (!ELEMENT_KINDS.has(element?.kind)) {
      add("concept-element-kind-invalid","Concept element kind is not in the canonical element vocabulary.",element?.kind ?? null);
      continue;
    }
    if (kinds.has(element.kind)) {
      add("concept-element-kind-duplicate","Each canonical element kind must be declared once; add its evidence references to that record.",element.kind);
    }
    kinds.add(element.kind);
    if (!Array.isArray(element.evidence) || element.evidence.length === 0) {
      add("concept-element-evidence-missing","Every declared canonical element must reference at least one source item.",element.kind);
    } else for (const reference of element.evidence) {
      if (!NON_EMPTY(reference?.contentId)) {
        add("concept-element-reference-invalid","Every concept element reference needs a stable contentId.",element.kind);
      }
    }
  }
  for (const group of archetype.requiredElementGroups) {
    if (!group.some(kind => kinds.has(kind))) {
      add("concept-archetype-required-element-missing",
        "Archetype " + archetype.id + " requires at least one of: " + group.join(" or ") + ".",group.join("|"));
    }
  }
  return finish(findings,archetype.humanReview);
}

function finish(findings,humanReview) {
  const errorCount=findings.filter(item=>item.severity==="error").length;
  return {
    status:errorCount?"failed":"structurally-valid",
    certified:false,
    certificationAuthority:"This validator checks declared evidence structure only; it never certifies academic correctness or completeness.",
    summary:{errorCount,humanReviewCheckCount:humanReview.length},
    humanReviewChecklist:[...humanReview],
    findings
  };
}
