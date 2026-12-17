import parameterCatalog from "./curriculum-quality-parameters.json" with { type: "json" };
/**
 * Universal metadata contract for discipline-owned curriculum quality profiles.
 *
 * Profiles stay attached to existing StudyDisciplineRegistration objects. The
 * owning discipline remains authoritative for lessons, questions, grading and
 * learner progress. This module reads static registration metadata only: it
 * never invokes readProgress or inspects browser/Supabase learner data.
 */
export const CURRICULUM_QUALITY_PARAMETER_DEFINITIONS = Object.freeze({
  "identity-boundary": {
    "title": "Identity and boundary",
    "description": "Identify the unit, intended learner, entry level, prerequisites, declared scope, exclusions and observable outcomes.",
    "severity": "error",
    "validationModes": [
      "deterministic",
      "human-approval"
    ],
    "requiredEvidence": [
      "unitId",
      "unitKind",
      "learner",
      "scope",
      "outcomes"
    ]
  },
  "reference-provenance": {
    "title": "Reference baseline and provenance",
    "description": "Record applicable frameworks, syllabi and canonical references with edition/date and exact inspected sections or knowledge units.",
    "severity": "error",
    "validationModes": [
      "deterministic",
      "reference-drift",
      "human-approval"
    ],
    "requiredEvidence": [
      "references[].edition",
      "references[].sections",
      "references[].verificationStatus"
    ]
  },
  "outcome-coverage": {
    "title": "Outcome-to-evidence traceability",
    "description": "Map each essential outcome to actual teaching, demonstration, independent practice and assessment evidence.",
    "severity": "error",
    "validationModes": [
      "deterministic",
      "semantic-signal",
      "human-approval"
    ],
    "requiredEvidence": [
      "outcomes[].evidence.teaching",
      "outcomes[].evidence.demonstration",
      "outcomes[].evidence.practice",
      "outcomes[].evidence.assessment"
    ]
  },
  "prerequisite-integrity": {
    "title": "Prerequisite integrity",
    "description": "Resolve assumed knowledge to taught or canonical prerequisites and detect missing references and dependency cycles.",
    "severity": "error",
    "validationModes": [
      "deterministic",
      "semantic-signal"
    ],
    "requiredEvidence": [
      "prerequisites[]",
      "content[].prerequisiteIds"
    ]
  },
  "teaching-completeness": {
    "title": "Teaching completeness",
    "description": "Check subject-appropriate definitions, principles/results, derivations/proofs, methods, examples and limitations.",
    "severity": "warning",
    "validationModes": [
      "deterministic",
      "semantic-signal",
      "human-approval"
    ],
    "requiredEvidence": [
      "outcomes[].evidence.teaching",
      "outcomes[].evidence.demonstration"
    ]
  },
  "practice-completeness": {
    "title": "Practice completeness",
    "description": "Check guided and independent tasks, canonical problem families, transfer practice and useful feedback or solutions.",
    "severity": "warning",
    "validationModes": [
      "deterministic",
      "semantic-signal",
      "human-approval"
    ],
    "requiredEvidence": [
      "outcomes[].evidence.practice"
    ]
  },
  "assessment-alignment": {
    "title": "Assessment alignment",
    "description": "Check that assessment measures the stated outcomes and includes a valid answer, worked solution or rubric.",
    "severity": "error",
    "validationModes": [
      "deterministic",
      "semantic-signal",
      "human-approval"
    ],
    "requiredEvidence": [
      "outcomes[].evidence.assessment"
    ]
  },
  "accessibility-representation": {
    "title": "Accessibility and representation",
    "description": "Review notation, diagrams, alternative representations, keyboard operation and assistive-technology access where relevant.",
    "severity": "warning",
    "validationModes": [
      "semantic-signal",
      "human-approval"
    ],
    "requiredEvidence": [
      "accessibilityReview.status",
      "accessibilityReview.evidence"
    ]
  },
  "evidence-provenance": {
    "title": "Evidence provenance and freshness",
    "description": "Retain stable source IDs, source paths/revisions, verification dates, review decisions and explicit exceptions.",
    "severity": "error",
    "validationModes": [
      "deterministic",
      "reference-drift",
      "human-approval"
    ],
    "requiredEvidence": [
      "sourceEvidence.sourcePaths",
      "sourceEvidence.sourceRevision",
      "review"
    ]
  }
});
export const CURRICULUM_QUALITY_PARAMETER_IDS = Object.freeze(Object.keys(CURRICULUM_QUALITY_PARAMETER_DEFINITIONS));

const UNIT_KINDS = new Set(["course","applied-module","programme","resource-directory","empty-workspace"]);
const APPLICABILITY = new Set(["required","recommended","not-applicable"]);
const REVIEW_STATES = new Set(["draft","approved"]);
const EVIDENCE_KINDS = ["teaching","demonstration","practice","assessment"];
const VALIDATION_MODES = new Set(["deterministic","semantic-signal","reference-drift","human-approval"]);
const TOPIC_SCOPE_FIELDS = Object.freeze({
  core: "core",
  elective: "elective",
  enrichment: "enrichment",
  planned: "planned",
  "out-of-scope": "exclusions",
});
const CONCEPT_ELEMENT_KINDS = new Set([
  "definition","notation","assumptions","principle","result","method","proof","derivation",
  "mechanism","experiment","canonical-example","problem-family","misconception","boundary","limitation"
]);
const PRACTICE_STAGE_ORDER = ["guided","independent","variation","mixed","transfer"];
const PRACTICE_STAGES = new Set(PRACTICE_STAGE_ORDER);
const LESSON_ARCHETYPE_REQUIREMENTS = Object.freeze({
  theory: [
    "learning-outcome","conceptual-intuition","definitions-notation","principles-results",
    "explanation-reasoning","example-application","limitations-boundaries"
  ],
  "proof-derivation": [
    "learning-outcome","prerequisite-link","statement-assumptions","proof-derivation-steps",
    "conclusion-interpretation","counterexample-or-validation"
  ],
  "numerical-method": [
    "learning-outcome","problem-specification","method-selection","algorithm-procedure",
    "worked-calculation","result-interpretation","result-validation"
  ],
  "experimental-laboratory": [
    "learning-outcome","experiment-objective","apparatus-materials","procedure",
    "observations-data","uncertainty-error-analysis","conclusion"
  ],
  "historical-source-interpretation": [
    "learning-outcome","source-provenance","historical-context","interpretive-claim",
    "supporting-evidence","alternative-interpretation","limitations-bias"
  ]
});
const LESSON_ARCHETYPE_IDS = new Set(Object.keys(LESSON_ARCHETYPE_REQUIREMENTS));
const LESSON_COMPONENT_KINDS = new Set(Object.values(LESSON_ARCHETYPE_REQUIREMENTS).flat());
const nonEmpty = value => typeof value === "string" && value.trim().length > 0;
const validDate = value => nonEmpty(value) && Number.isFinite(Date.parse(value));
const isArray = Array.isArray;
const nodeKey = (disciplineId,contentId) => disciplineId+"::"+contentId;
const PROFILE_GROUPS = new Set(Object.keys(CURRICULUM_QUALITY_PARAMETER_DEFINITIONS));
const CATALOG_SEVERITIES = new Set(["blocker","major","review"]);
const CATALOG_VALIDATION_MODES = new Set(["deterministic","automated-signal","human-approval","profile-defined"]);

/** Validate the entire machine-readable catalog contract, not only its IDs. */
export function validateCurriculumQualityParameterCatalog(catalog = parameterCatalog) {
  const errors = [];
  const add = message => errors.push(message);
  const exactObject = (value,keys,label) => {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      add(label+" must be an object.");
      return false;
    }
    const allowed = new Set(keys);
    for (const key of Object.keys(value)) if (!allowed.has(key)) add(label+" has unknown property "+key+".");
    for (const key of keys) if (!Object.hasOwn(value,key)) add(label+" is missing required property "+key+".");
    return true;
  };
  const stringArray = (value,label,{allowEmpty=false,unique=true}={}) => {
    if (!isArray(value) || (!allowEmpty && value.length === 0) || value.some(item => !nonEmpty(item))) {
      add(label+" must be "+(allowEmpty?"an array":"a non-empty array")+" of non-empty strings.");
      return false;
    }
    if (unique && new Set(value).size !== value.length) add(label+" contains duplicate values.");
    return true;
  };
  const sameMembers = (actual,expected) =>
    isArray(actual) && actual.length === expected.length
      && expected.every(value => actual.includes(value));

  const catalogKeys = ["catalogId","version","status","purpose","authorities","architecture","enums","profileModel","parameters"];
  if (!exactObject(catalog,catalogKeys,"Catalog")) return errors;
  if (catalog.catalogId !== "limitless.curriculum-quality-parameters") add("Invalid catalogId.");
  if (!nonEmpty(catalog.version) || !/^\d+\.\d+\.\d+$/.test(catalog.version)) add("Catalog version must use semantic version form X.Y.Z.");
  if (!["definition","active","deprecated"].includes(catalog.status)) add("Catalog status must be definition, active or deprecated.");
  if (!nonEmpty(catalog.purpose)) add("Catalog purpose must be a non-empty explanation.");
  const authorityValid = stringArray(catalog.authorities,"Catalog authorities");
  const authoritySet = new Set(isArray(catalog.authorities) ? catalog.authorities : []);

  if (exactObject(catalog.architecture,["sourceOfTruth","sharedOwners","adapterRule","forbiddenParallelSystems"],"Catalog architecture")) {
    if (!nonEmpty(catalog.architecture.sourceOfTruth)) add("Catalog architecture sourceOfTruth must be non-empty.");
    if (!nonEmpty(catalog.architecture.adapterRule)) add("Catalog architecture adapterRule must be non-empty.");
    stringArray(catalog.architecture.forbiddenParallelSystems,"Catalog forbiddenParallelSystems");
    if (exactObject(catalog.architecture.sharedOwners,[
      "academicPlacement","registrations","crossDisciplineIntegrity","questionQuality"
    ],"Catalog architecture sharedOwners")) {
      for (const [key,value] of Object.entries(catalog.architecture.sharedOwners)) {
        if (!nonEmpty(value)) add("Catalog shared owner "+key+" must be a source path.");
      }
    }
  }

  const expectedEnums = {
    scopeClass:["core","elective","enrichment","out-of-scope"],
    illustrationApplicability:["required","recommended","not-applicable"],
    result:["pass","fail","needs-review","not-applicable"],
    severity:["blocker","major","review"],
    validationMode:["deterministic","automated-signal","human-approval","profile-defined"]
  };
  if (exactObject(catalog.enums,Object.keys(expectedEnums),"Catalog enums")) {
    for (const [key,expected] of Object.entries(expectedEnums)) {
      const value = catalog.enums[key];
      stringArray(value,"Catalog enum "+key);
      if (!sameMembers(value,expected)) add("Catalog enum "+key+" must contain exactly the registered values.");
    }
  }

  if (exactObject(catalog.profileModel,["storage","requiredCapabilities","constraints"],"Catalog profileModel")) {
    if (!nonEmpty(catalog.profileModel.storage)) add("Catalog profileModel.storage must be non-empty.");
    stringArray(catalog.profileModel.requiredCapabilities,"Catalog profileModel.requiredCapabilities");
    stringArray(catalog.profileModel.constraints,"Catalog profileModel.constraints");
  }

  if (!isArray(catalog.parameters) || catalog.parameters.length === 0) {
    add("Catalog parameters must be a non-empty array.");
    return errors;
  }
  const allowedParameterKeys = [
    "id","level","severity","applicability","validationModes","requiredEvidence",
    "deterministicChecks","automatedSignals","humanChecks","completionRule","authority","profileGroup"
  ];
  const levels = new Set(["course","topic","lesson","assessment","question","assessment-bank","course-evidence"]);
  const seen = new Set();
  const representedGroups = new Set();
  const knownModes = new Set(expectedEnums.validationMode);
  const knownSeverities = new Set(expectedEnums.severity);

  catalog.parameters.forEach((item,index) => {
    const label = "Parameter "+String(item?.id ?? "#"+index);
    if (!exactObject(item,allowedParameterKeys,label)) return;
    if (!nonEmpty(item.id) || !/^[a-z][a-z0-9-]*(\.[a-z0-9][a-z0-9.-]*)+$/.test(item.id)) add(label+" needs a stable namespaced lowercase ID.");
    else if (seen.has(item.id)) add("Duplicate catalog parameter ID: "+item.id);
    else seen.add(item.id);
    if (!levels.has(item.level)) add(label+" has an unsupported level.");
    if (!knownSeverities.has(item.severity)) add(label+" has invalid severity.");
    if (!nonEmpty(item.applicability)) add(label+" needs an explicit applicability rule.");
    if (!authoritySet.has(item.authority)) add(label+" authority must resolve to one of catalog.authorities.");
    if (!PROFILE_GROUPS.has(item.profileGroup)) add(label+" has an unknown or missing profileGroup.");
    else representedGroups.add(item.profileGroup);
    stringArray(item.requiredEvidence,label+" requiredEvidence");
    stringArray(item.validationModes,label+" validationModes");
    if (isArray(item.validationModes)) {
      if (item.validationModes.some(mode => !knownModes.has(mode))) add(label+" has an unsupported validation mode.");
      if (new Set(item.validationModes).size !== item.validationModes.length) add(label+" has duplicate validation modes.");
    }
    for (const key of ["deterministicChecks","automatedSignals","humanChecks"]) {
      stringArray(item[key],label+" "+key,{allowEmpty:true});
    }
    if (isArray(item.validationModes) && item.validationModes.includes("deterministic")
      && isArray(item.deterministicChecks) && item.deterministicChecks.length === 0) {
      add(label+" declares deterministic validation but has no deterministic checks.");
    }
    if (isArray(item.validationModes) && item.validationModes.includes("human-approval")
      && isArray(item.humanChecks) && item.humanChecks.length === 0) {
      add(label+" declares human approval but has no human checks.");
    }
    if (!nonEmpty(item.completionRule)) add(label+" needs a measurable completionRule.");
  });
  for (const group of PROFILE_GROUPS) {
    if (!representedGroups.has(group)) add("No catalog parameter maps to profile group "+group+".");
  }
  if (!authorityValid) return errors;
  return errors;
}

/**
 * Audit optional profiles inside the current discipline registrations.
 * Incomplete draft profiles produce review findings. Once a profile is approved,
 * required structural omissions become hard errors. No profile can be
 * automatically certified by a successful deterministic audit.
 */
export function auditCurriculumQualityProfiles(registrations = []) {
  const source = isArray(registrations) ? registrations : [];
  const registrationsById = new Map(source
    .filter(registration => nonEmpty(registration?.descriptor?.id))
    .map(registration => [registration.descriptor.id,registration]));
  const findings = [];
  const profiles = [];
  const unprofiledRegistrationIds = [];
  const seenProfileIds = new Set();

  const inferValidationMode = code => {
    if (/review-pending|approval|independent.*pending|sample-pending|accessibility-review/i.test(code)) return "human-approval";
    if (/semantic|plausibility|instructional-relevance|likely-gap/i.test(code)) return "automated-signal";
    return "deterministic";
  };
  const remediationFor = (code,sourcePaths) => {
    const owner = sourcePaths.length ? sourcePaths.join(", ") : "the discipline-owned source";
    if (/unresolved|broken|missing.*id/.test(code)) return "Resolve the stable evidence ID in "+owner+", or correct it to the canonical owner.";
    if (/review-pending|approval|independent.*sample|accessibility-review/.test(code)) return "Complete the required independent review and record reviewer, date, evidence IDs and disposition in "+owner+".";
    if (/missing|invalid|incomplete|duplicate|cycle/.test(code)) return "Correct the declared evidence or dependency in "+owner+" and rerun the owning validator.";
    return "Inspect "+owner+" and resolve this finding; use an explicit, approved exception only when the requirement genuinely does not apply.";
  };
  const add = (profile,disciplineId,code,parameterId,message,severity="warning",reference=null) => {
    const sourcePaths = Array.isArray(profile?.sourceEvidence?.sourcePaths)
      ? profile.sourceEvidence.sourcePaths.filter(nonEmpty) : [];
    const profileId = profile?.profileId ?? null;
    const stableParts = [disciplineId,profileId ?? "unprofiled",code,parameterId ?? "",reference ?? ""]
      .map(value => encodeURIComponent(String(value)));
    findings.push({
      id:"curriculum-quality:"+stableParts.join(":"),
      severity,
      severityClass:severity === "error" ? "blocker" : "review",
      validationMode:inferValidationMode(code),
      ownerDisciplineId:disciplineId,
      ownerSourcePaths:sourcePaths,
      sourceRevision:profile?.sourceEvidence?.sourceRevision ?? null,
      profileRevision:profile?.profileRevision ?? null,
      code,sectionId:disciplineId,profileId,
      unitId:profile?.unitId ?? null,parameterId:parameterId ?? null,
      reference,evidenceId:typeof reference === "string" ? reference : null,
      message,remediation:remediationFor(code,sourcePaths)
    });
  };

  // Check prerequisite edges already declared by the canonical content owners.
  const nodes = new Map();
  for (const registration of source) {
    const disciplineId = registration?.descriptor?.id ?? "unknown";
    for (const item of registration?.content ?? []) {
      if (nonEmpty(item?.id)) nodes.set(nodeKey(disciplineId,item.id),{
        prerequisites:(item.prerequisiteIds ?? []).map(id => nodeKey(disciplineId,id))
      });
    }
  }
  const visitState = new Map();
  const cycles = [];
  const visit = (key,stack) => {
    if (visitState.get(key) === 2) return;
    if (visitState.get(key) === 1) {
      const start = stack.indexOf(key);
      cycles.push(stack.slice(start).concat(key));
      return;
    }
    visitState.set(key,1);
    for (const next of nodes.get(key)?.prerequisites ?? []) {
      if (nodes.has(next)) visit(next,[...stack,key]);
    }
    visitState.set(key,2);
  };
  for (const key of nodes.keys()) visit(key,[]);

  for (const registration of source) {
    const disciplineId = registration?.descriptor?.id ?? "unknown";
    const content = isArray(registration?.content) ? registration.content : [];
    const contentById = new Map(content.filter(item => nonEmpty(item?.id)).map(item => [item.id,item]));
    const ownedProfiles = registration?.curriculumQualityProfiles;
    if (ownedProfiles === undefined) {
      unprofiledRegistrationIds.push(disciplineId);
      continue;
    }
    if (!isArray(ownedProfiles)) {
      add(null,disciplineId,"curriculum-quality-profiles-invalid",null,
        "curriculumQualityProfiles must be an array attached to its owning discipline registration.","error");
      continue;
    }

    for (const profile of ownedProfiles) {
      const before = findings.length;
      const profileId = profile?.profileId;
      const approved = profile?.review?.profileStatus === "approved";
      const gateSeverity = () => approved ? "error" : "warning";
      const params = profile?.parameters ?? {};
      const applies = id => params[id]?.applicability === "required";
      const unitKind = profile?.unitKind;
      const unitId = profile?.unitId;

      if (!nonEmpty(profileId)) add(profile,disciplineId,"curriculum-quality-profile-id-missing",null,
        "Every profile needs a stable profileId.",gateSeverity());
      else if (seenProfileIds.has(profileId)) add(profile,disciplineId,"curriculum-quality-profile-id-duplicate",null,
        "Profile IDs must be unique across all registrations.","error");
      else seenProfileIds.add(profileId);

      if (profile?.contractVersion !== 1) add(profile,disciplineId,"curriculum-quality-contract-version-invalid",null,
        "The profile must declare contractVersion 1.",gateSeverity());
      if (!Number.isInteger(profile?.profileRevision) || profile.profileRevision < 1) add(profile,disciplineId,"curriculum-quality-profile-revision-invalid",null,
        "profileRevision must be a positive integer.",gateSeverity());
      if (!UNIT_KINDS.has(unitKind)) add(profile,disciplineId,"curriculum-quality-unit-kind-invalid","identity-boundary",
        "unitKind must distinguish course, applied-module, programme, resource-directory or empty-workspace.",gateSeverity());
      if (!nonEmpty(unitId) || (unitId !== disciplineId && !contentById.has(unitId))) add(profile,disciplineId,"curriculum-quality-unit-id-unresolved","identity-boundary",
        "unitId must resolve to the descriptor or an existing registered content ID.",gateSeverity(),unitId);
      if (!nonEmpty(profile?.title)) add(profile,disciplineId,"curriculum-quality-title-missing","identity-boundary",
        "The profile needs a human-readable unit title.",gateSeverity());
      if (!nonEmpty(profile?.learner?.level) || !nonEmpty(profile?.learner?.intendedLearner)) add(profile,disciplineId,"curriculum-quality-learner-boundary-missing","identity-boundary",
        "Declare the learner level and intended learner.",gateSeverity());

      const scope = profile?.scope ?? {};
      const scopeFields = ["identified","core","elective","enrichment","planned","exclusions"];
      for (const field of scopeFields) {
        if (!isArray(scope[field]) || scope[field].some(item => !nonEmpty(item))) add(profile,disciplineId,
          "curriculum-quality-scope-field-invalid","identity-boundary","scope."+field+" must be an array of non-empty labels.",gateSeverity());
      }
      if (!isArray(scope.identified) || scope.identified.length === 0) add(profile,disciplineId,"curriculum-quality-scope-empty","identity-boundary",
        "The profile must list identified scope; an empty list is not proof of completeness.",gateSeverity());
      const classified = ["core","elective","enrichment","planned"].flatMap(field => isArray(scope[field]) ? scope[field] : []);
      const identified = new Set(isArray(scope.identified) ? scope.identified : []);
      const unclassified = [...identified].filter(item => !classified.includes(item));
      const orphaned = classified.filter(item => !identified.has(item));
      if (orphaned.length) add(profile,disciplineId,"curriculum-quality-scope-classification-orphan","identity-boundary",
        "A scope classification contains items absent from scope.identified.",gateSeverity(),orphaned.join(", "));
      if (unclassified.length && scope.scopeReviewStatus === "approved") add(profile,disciplineId,"curriculum-quality-scope-classification-incomplete","identity-boundary",
        "Approved scope must classify every identified item as core, elective, enrichment or planned.","error",unclassified.join(", "));
      if (scope.scopeReviewStatus !== "approved") add(profile,disciplineId,"curriculum-quality-scope-review-pending","identity-boundary",
        "Core/elective/enrichment/planned boundaries still require subject-owner review.","warning");

      for (const parameterId of CURRICULUM_QUALITY_PARAMETER_IDS) {
        const declaration = params[parameterId];
        if (!declaration || !APPLICABILITY.has(declaration.applicability)) {
          add(profile,disciplineId,"curriculum-quality-parameter-declaration-missing",parameterId,
            "Every universal parameter needs a required, recommended or not-applicable declaration.",gateSeverity());
          continue;
        }
        if (declaration.applicability === "not-applicable" && !nonEmpty(declaration.reason)) add(profile,disciplineId,
          "curriculum-quality-exception-reason-missing",parameterId,"A not-applicable parameter must explain why it does not fit this unit.",gateSeverity());
      }
      for (const parameterId of Object.keys(params)) if (!Object.hasOwn(CURRICULUM_QUALITY_PARAMETER_DEFINITIONS,parameterId)) {
        add(profile,disciplineId,"curriculum-quality-parameter-unknown",parameterId,
          "Unknown parameter; extend the shared contract deliberately before using it.","error");
      }

      if (applies("reference-provenance")) {
        if (!isArray(profile?.references) || profile.references.length === 0) add(profile,disciplineId,
          "curriculum-quality-reference-baseline-missing","reference-provenance","A required reference baseline has no source records.",gateSeverity());
        else for (const ref of profile.references) {
          if (!nonEmpty(ref?.id) || !nonEmpty(ref?.title) || !nonEmpty(ref?.edition)
            || !isArray(ref?.sections) || ref.sections.length === 0) add(profile,disciplineId,
            "curriculum-quality-reference-metadata-incomplete","reference-provenance",
            "Each reference needs a stable ID, exact edition and inspected sections/knowledge units.",gateSeverity(),ref?.id ?? null);
          if (ref?.verificationStatus !== "verified") add(profile,disciplineId,
            "curriculum-quality-reference-review-pending","reference-provenance",
            "The reference baseline has not been independently verified for this profile revision.","warning",ref?.id ?? null);
        }
      }

      const outcomes = profile?.outcomes;
      const requiresOutcomes = applies("outcome-coverage");
      if (requiresOutcomes && (!isArray(outcomes) || outcomes.length === 0)) add(profile,disciplineId,
        "curriculum-quality-outcomes-missing","outcome-coverage","A required outcome map must contain observable course outcomes.",gateSeverity());
      const seenOutcomeIds = new Set();
      if (isArray(outcomes)) for (const outcome of outcomes) {
        if (!nonEmpty(outcome?.id) || !nonEmpty(outcome?.statement)) add(profile,disciplineId,
          "curriculum-quality-outcome-invalid","outcome-coverage","Every outcome needs a stable ID and observable statement.",gateSeverity());
        if (seenOutcomeIds.has(outcome?.id)) add(profile,disciplineId,"curriculum-quality-outcome-duplicate","outcome-coverage",
          "Outcome IDs must be unique within a profile.",gateSeverity(),outcome?.id ?? null);
        if (nonEmpty(outcome?.id)) seenOutcomeIds.add(outcome.id);
        const evidence = outcome?.evidence ?? {};
        for (const kind of EVIDENCE_KINDS) {
          const required = (requiresOutcomes && ["teaching","demonstration"].includes(kind))
            || (applies("teaching-completeness") && ["teaching","demonstration"].includes(kind))
            || (applies("practice-completeness") && kind === "practice")
            || (applies("assessment-alignment") && kind === "assessment");
          const refs = evidence[kind];
          if (required && (!isArray(refs) || refs.length === 0)) {
            const parameterId = kind === "assessment" ? "assessment-alignment"
              : kind === "practice" ? "practice-completeness" : "teaching-completeness";
            add(profile,disciplineId,"curriculum-quality-outcome-evidence-missing",parameterId,
              "Outcome "+String(outcome?.id ?? "(unknown)")+" has no "+kind+" evidence reference.",gateSeverity(),outcome?.id ?? null);
            continue;
          }
          for (const contentId of refs ?? []) if (!contentById.has(contentId)) add(profile,disciplineId,
            "curriculum-quality-evidence-id-unresolved","outcome-coverage",
            "Outcome "+String(outcome?.id ?? "(unknown)")+" references unknown local content ID "+String(contentId)+".",
            "error",contentId);
        }
      }

      // Topic-level evidence is the learning-level bridge from approved scope
      // to actual teaching, visuals, worked examples and practice.
      // Directories and empty workspaces are deliberately outside this course contract.
      const topicEvidenceApplies = !["resource-directory","empty-workspace"].includes(unitKind)
        && (applies("outcome-coverage") || applies("teaching-completeness") || applies("practice-completeness"));
      if (topicEvidenceApplies) {
        const topicEvidence = profile?.topicEvidence;
        if (!isArray(topicEvidence) || topicEvidence.length === 0) {
          add(profile,disciplineId,"curriculum-quality-topic-evidence-missing","outcome-coverage",
            "A taught course/programme must map its declared topics to concept-level source evidence.",gateSeverity());
        } else {
          const seenTopicIds = new Set();
          const seenTopicTitles = new Set();
          const seenExampleIds = new Set();
          const seenVisualIds = new Set();
          const seenConceptIds = new Set();
          const expectedTopicTitles = new Set([
            ...(scope.core ?? []),...(scope.elective ?? []),...(scope.enrichment ?? []),...(scope.planned ?? [])
          ]);
          const mappedTopicTitles = new Set();

          const checkEvidenceReference = (reference, parameterId, ownerLabel) => {
            if (!reference || !nonEmpty(reference.contentId)) {
              add(profile,disciplineId,"curriculum-quality-topic-evidence-reference-invalid",parameterId,
                ownerLabel+" must identify an existing contentId.","error");
              return;
            }
            if (!contentById.has(reference.contentId)) {
              add(profile,disciplineId,"curriculum-quality-topic-evidence-reference-unresolved",parameterId,
                ownerLabel+" references unknown local content ID "+reference.contentId+".","error",reference.contentId);
            }
          };

          for (const topic of topicEvidence) {
            const topicId = topic?.topicId;
            const title = topic?.title;
            const scopeClass = topic?.scopeClass;
            if (!nonEmpty(topicId) || !nonEmpty(title)) {
              add(profile,disciplineId,"curriculum-quality-topic-identity-invalid","outcome-coverage",
                "Each topic evidence record needs a stable topicId and title.",gateSeverity());
              continue;
            }
            if (seenTopicIds.has(topicId)) add(profile,disciplineId,"curriculum-quality-topic-id-duplicate","outcome-coverage",
              "Topic evidence IDs must be unique within a profile.","error",topicId);
            if (seenTopicTitles.has(title)) add(profile,disciplineId,"curriculum-quality-topic-title-duplicate","outcome-coverage",
              "A declared scope topic must have only one evidence record.","error",title);
            seenTopicIds.add(topicId);
            seenTopicTitles.add(title);
            mappedTopicTitles.add(title);

            if (!Object.hasOwn(TOPIC_SCOPE_FIELDS,scopeClass)) add(profile,disciplineId,
              "curriculum-quality-topic-scope-class-invalid","identity-boundary",
              "Topic scopeClass must be core, elective, enrichment, planned or out-of-scope.",gateSeverity(),topicId);
            else if (!(scope[TOPIC_SCOPE_FIELDS[scopeClass]] ?? []).includes(title)) add(profile,disciplineId,
              "curriculum-quality-topic-scope-mismatch","identity-boundary",
              "Topic scope class/title does not match the corresponding course scope declaration.",gateSeverity(),title);

            if (!nonEmpty(topic.sourcePath) || !nonEmpty(topic.sourceLocator)) add(profile,disciplineId,
              "curriculum-quality-topic-source-location-missing","evidence-provenance",
              "Each topic must identify its discipline-owned source file and stable row/key/heading locator.",gateSeverity(),topicId);
            else if (!((profile?.sourceEvidence?.sourcePaths ?? []).includes(topic.sourcePath))) add(profile,disciplineId,
              "curriculum-quality-topic-source-path-unregistered","evidence-provenance",
              "Topic sourcePath must also be listed in profile.sourceEvidence.sourcePaths.",gateSeverity(),topic.sourcePath);
            if (topic.evidenceContentId && !contentById.has(topic.evidenceContentId)) add(profile,disciplineId,
              "curriculum-quality-topic-content-id-unresolved","outcome-coverage",
              "Topic evidenceContentId does not resolve to an existing registered content ID.","error",topic.evidenceContentId);

            // Planned and explicitly excluded topics are mapped for scope integrity,
            // but they do not pretend that authored teaching already exists.
            if (scopeClass === "planned" || scopeClass === "out-of-scope") continue;

            const concepts = topic.concepts;
            const isCoreTopic = scopeClass === "core";
            if (!isArray(concepts) || (isCoreTopic && concepts.length === 0)) {
              add(profile,disciplineId,"curriculum-quality-topic-concepts-missing","outcome-coverage",
                "A core topic must enumerate its actual concepts before it can be treated as covered.",gateSeverity(),topicId);
              continue;
            }

            for (const concept of concepts) {
              const conceptId = concept?.id;
              if (!nonEmpty(conceptId) || !nonEmpty(concept?.title)) {
                add(profile,disciplineId,"curriculum-quality-concept-identity-invalid","outcome-coverage",
                  "Each concept needs a stable source ID and title.",gateSeverity(),topicId);
                continue;
              }
              const globalConceptKey = topicId+"::"+conceptId;
              if (seenConceptIds.has(globalConceptKey)) add(profile,disciplineId,"curriculum-quality-concept-id-duplicate",
                "outcome-coverage","Concept IDs must be unique within their topic.","error",globalConceptKey);
              seenConceptIds.add(globalConceptKey);

              const elements = concept.canonicalElements;
              if (!isArray(elements) || elements.length === 0) add(profile,disciplineId,
                "curriculum-quality-concept-elements-missing","teaching-completeness",
                "A concept must state the applicable canonical teaching elements and map them to actual evidence.",gateSeverity(),conceptId);
              else for (const element of elements) {
                if (!CONCEPT_ELEMENT_KINDS.has(element?.kind)) add(profile,disciplineId,
                  "curriculum-quality-concept-element-kind-invalid","teaching-completeness",
                  "Concept elements must use a recognised domain-neutral element kind.",gateSeverity(),conceptId);
                if (!isArray(element?.evidence) || element.evidence.length === 0) add(profile,disciplineId,
                  "curriculum-quality-concept-element-evidence-missing","teaching-completeness",
                  "Each declared canonical element must resolve to existing teaching/source evidence.",gateSeverity(),conceptId);
                else for (const reference of element.evidence) checkEvidenceReference(reference,"teaching-completeness",
                  "Concept "+conceptId+" element "+String(element?.kind ?? "(unknown)"));
              }

              const illustration = concept.illustration;
              if (!illustration || !APPLICABILITY.has(illustration.applicability)) add(profile,disciplineId,
                "curriculum-quality-illustration-decision-missing","accessibility-representation",
                "Every core concept needs a required, recommended or not-applicable illustration decision.",gateSeverity(),conceptId);
              else {
                const assets = isArray(illustration.assets) ? illustration.assets : [];
                if (illustration.applicability === "not-applicable" && !nonEmpty(illustration.reason)) add(profile,disciplineId,
                  "curriculum-quality-illustration-exception-reason-missing","accessibility-representation",
                  "A concept with no useful visual must record why a visual is not applicable.",gateSeverity(),conceptId);
                if (illustration.applicability === "required" && assets.length === 0) add(profile,disciplineId,
                  "curriculum-quality-required-illustration-missing","accessibility-representation",
                  "A required visual must reference at least one real asset.",gateSeverity(),conceptId);
                if (illustration.applicability === "recommended" && assets.length === 0) add(profile,disciplineId,
                  "curriculum-quality-recommended-illustration-missing","accessibility-representation",
                  "A recommended visual is not yet represented in the source evidence.","warning",conceptId);
                for (const asset of assets) {
                  if (!nonEmpty(asset?.id) || seenVisualIds.has(asset.id)) add(profile,disciplineId,
                    "curriculum-quality-illustration-id-invalid","accessibility-representation",
                    "Illustration asset IDs must be present and unique within the profile.","error",asset?.id ?? conceptId);
                  else seenVisualIds.add(asset.id);
                  if (!nonEmpty(asset?.assetRef) || !nonEmpty(asset?.purpose) || !nonEmpty(asset?.caption) || !nonEmpty(asset?.altText)) add(profile,
                    disciplineId,"curriculum-quality-illustration-metadata-incomplete","accessibility-representation",
                    "A visual needs an actual asset reference, purpose, caption and meaningful text alternative.",gateSeverity(),asset?.id ?? conceptId);
                  if (nonEmpty(asset?.assetRef) && !/^https?:\/\//i.test(asset.assetRef) && !nonEmpty(asset?.assetFilePath)) add(profile,
                    disciplineId,"curriculum-quality-illustration-local-file-path-missing","accessibility-representation",
                    "A local illustration must declare its repository-relative assetFilePath so CI can verify the actual file.",gateSeverity(),asset?.id ?? conceptId);
                  if (nonEmpty(asset?.assetFilePath)
                    && (asset.assetFilePath.startsWith("/") || asset.assetFilePath.split(/[\\/]+/).includes(".."))) add(profile,
                    disciplineId,"curriculum-quality-illustration-local-file-path-invalid","accessibility-representation",
                    "assetFilePath must be repository-relative and cannot traverse outside the repository.", "error",asset.assetFilePath);
                  if (nonEmpty(asset?.contentId) && !contentById.has(asset.contentId)) add(profile,disciplineId,
                    "curriculum-quality-illustration-content-id-unresolved","accessibility-representation",
                    "Illustration teaching anchor does not resolve to an existing content ID.","error",asset.contentId);
                  else if (!nonEmpty(asset?.contentId)) add(profile,disciplineId,
                    "curriculum-quality-illustration-anchor-missing","accessibility-representation",
                    "Illustration evidence must point to the existing lesson/topic that teaches it.",gateSeverity(),asset?.id ?? conceptId);
                }
              }

              if (isCoreTopic && applies("teaching-completeness")) {
                const examples = concept.workedExamples;
                if (!isArray(examples) || examples.length === 0) add(profile,disciplineId,
                  "curriculum-quality-core-worked-example-missing","worked-example-coverage",
                  "Every core concept needs at least one complete worked example.",gateSeverity(),conceptId);
                else for (const example of examples) {
                  if (!nonEmpty(example?.id) || seenExampleIds.has(example.id)) add(profile,disciplineId,
                    "curriculum-quality-worked-example-id-invalid","worked-example-coverage",
                    "Worked-example IDs must be present and unique within the profile.","error",example?.id ?? conceptId);
                  else seenExampleIds.add(example.id);
                  checkEvidenceReference(example,"worked-example-coverage","Worked example "+String(example?.id ?? "(unknown)"));
                  const missingParts = ["methodSelection","setup","interpretation","resultCheck"]
                    .filter(field => !nonEmpty(example?.[field]));
                  if (!isArray(example?.reasoningSteps) || example.reasoningSteps.length === 0
                    || example.reasoningSteps.some(step => !nonEmpty(step))) missingParts.push("reasoningSteps");
                  if (missingParts.length) add(profile,disciplineId,"curriculum-quality-worked-example-incomplete",
                    "worked-example-coverage","Worked example is missing "+missingParts.join(", ")+".",gateSeverity(),example?.id ?? conceptId);
                  if (!nonEmpty(example?.locator)) add(profile,disciplineId,"curriculum-quality-worked-example-locator-missing",
                    "worked-example-coverage","Worked example must identify its nested source locator.",gateSeverity(),example?.id ?? conceptId);
                }
              }

              if (isCoreTopic && applies("practice-completeness")) {
                const families = concept.practiceFamilies;
                if (!isArray(families) || families.length === 0) add(profile,disciplineId,
                  "curriculum-quality-core-practice-family-missing","practice-completeness",
                  "Every core concept must map to its applicable practice family/families.",gateSeverity(),conceptId);
                else for (const family of families) {
                  if (!nonEmpty(family?.id) || !nonEmpty(family?.title) || !nonEmpty(family?.family)) add(profile,
                    disciplineId,"curriculum-quality-practice-family-invalid","practice-completeness",
                    "Practice families need stable ID, title and domain-specific family label.",gateSeverity(),conceptId);
                  const stages = family?.stages;
                  if (!isArray(stages)) {
                    add(profile,disciplineId,"curriculum-quality-practice-stages-missing","practice-completeness",
                      "A practice family must list its learning progression stages.",gateSeverity(),family?.id ?? conceptId);
                    continue;
                  }
                  const stageNames = [];
                  for (const stage of stages) {
                    if (!PRACTICE_STAGES.has(stage?.stage)) {
                      add(profile,disciplineId,"curriculum-quality-practice-stage-invalid","practice-completeness",
                        "Practice stages must use guided, independent, variation, mixed or transfer.",gateSeverity(),family?.id ?? conceptId);
                      continue;
                    }
                    if (stageNames.includes(stage.stage)) add(profile,disciplineId,"curriculum-quality-practice-stage-duplicate",
                      "practice-completeness","A practice family cannot repeat the same progression stage.","error",family?.id ?? conceptId);
                    stageNames.push(stage.stage);
                    if (!isArray(stage.evidence) || stage.evidence.length === 0) add(profile,disciplineId,
                      "curriculum-quality-practice-stage-evidence-missing","practice-completeness",
                      "Each declared practice stage must link to one or more real practice/task records.",gateSeverity(),family?.id ?? conceptId);
                    else for (const reference of stage.evidence) {
                      checkEvidenceReference(reference,"practice-completeness","Practice family "+String(family?.id ?? "(unknown)")+" stage "+stage.stage);
                      const target = contentById.get(reference?.contentId);
                      if (target && !["practice-set","assessment"].includes(target.kind) && !nonEmpty(reference?.locator)) add(profile,
                        disciplineId,"curriculum-quality-practice-locator-missing","practice-completeness",
                        "Embedded practice needs a stable nested locator within its lesson/topic content ID.",gateSeverity(),reference.contentId);
                    }
                  }
                  const requiredStages = isArray(family.requiredStages) ? family.requiredStages : ["guided","independent"];
                  if (!requiredStages.length || requiredStages.some(stage => !PRACTICE_STAGES.has(stage))) add(profile,disciplineId,
                    "curriculum-quality-required-practice-stages-invalid","practice-completeness",
                    "requiredStages must be a non-empty list of recognised stages for this topic archetype.",gateSeverity(),family?.id ?? conceptId);
                  if (new Set(requiredStages).size !== requiredStages.length) add(profile,disciplineId,
                    "curriculum-quality-required-practice-stages-duplicate","practice-completeness",
                    "requiredStages cannot repeat a stage.",gateSeverity(),family?.id ?? conceptId);
                  for (const requiredStage of requiredStages) if (!stageNames.includes(requiredStage)) add(profile,disciplineId,
                    "curriculum-quality-practice-progression-incomplete","practice-completeness",
                    "Core practice is missing required "+requiredStage+" progression evidence.",gateSeverity(),family?.id ?? conceptId);
                  const requiredPositions = requiredStages.map(stage => PRACTICE_STAGE_ORDER.indexOf(stage));
                  if (requiredPositions.some((position,index) => index > 0 && position < requiredPositions[index-1])) add(profile,
                    disciplineId,"curriculum-quality-required-practice-stage-order-invalid","practice-completeness",
                    "requiredStages must be declared in guided-to-transfer order.",gateSeverity(),family?.id ?? conceptId);
                  const stagePositions = stageNames.map(stage => PRACTICE_STAGE_ORDER.indexOf(stage));
                  if (stagePositions.some((position,index) => index > 0 && position < stagePositions[index-1])) add(profile,
                    disciplineId,"curriculum-quality-practice-progression-order-invalid","practice-completeness",
                    "Practice progression stages must appear in guided-to-transfer order.",gateSeverity(),family?.id ?? conceptId);
                }
              }
            }
          }
          // Lesson archetypes validate different instructional evidence contracts.
          // They point into existing lesson/source IDs; this does not create lesson records.
          for (const topic of topicEvidence) {
            if (!nonEmpty(topic?.topicId) || !nonEmpty(topic?.title)
              || topic.scopeClass === "planned" || topic.scopeClass === "out-of-scope") continue;

            const referencedLessonIds = new Set();
            for (const concept of Array.isArray(topic.concepts) ? topic.concepts : []) {
              for (const element of Array.isArray(concept?.canonicalElements) ? concept.canonicalElements : []) {
                for (const reference of Array.isArray(element?.evidence) ? element.evidence : []) {
                  if (contentById.get(reference?.contentId)?.kind === "lesson") referencedLessonIds.add(reference.contentId);
                }
              }
              for (const example of Array.isArray(concept?.workedExamples) ? concept.workedExamples : []) {
                if (contentById.get(example?.contentId)?.kind === "lesson") referencedLessonIds.add(example.contentId);
              }
              for (const asset of Array.isArray(concept?.illustration?.assets) ? concept.illustration.assets : []) {
                if (contentById.get(asset?.contentId)?.kind === "lesson") referencedLessonIds.add(asset.contentId);
              }
              for (const family of Array.isArray(concept?.practiceFamilies) ? concept.practiceFamilies : []) {
                for (const stage of Array.isArray(family?.stages) ? family.stages : []) {
                  for (const reference of Array.isArray(stage?.evidence) ? stage.evidence : []) {
                    if (contentById.get(reference?.contentId)?.kind === "lesson") referencedLessonIds.add(reference.contentId);
                  }
                }
              }
            }

            const lessonEntries = isArray(topic.lessons) ? topic.lessons : [];
            const lessonEvidenceById = new Map();
            for (const lesson of lessonEntries) {
              const lessonId = lesson?.lessonId;
              if (!nonEmpty(lessonId)) {
                add(profile,disciplineId,"curriculum-quality-lesson-id-missing","teaching-completeness",
                  "Every lesson-archetype record needs an existing stable lessonId.",gateSeverity(),topic.topicId);
                continue;
              }
              if (lessonEvidenceById.has(lessonId)) add(profile,disciplineId,
                "curriculum-quality-lesson-evidence-duplicate","teaching-completeness",
                "A lesson must have exactly one archetype record within a profile.","error",lessonId);
              else {
                lessonEvidenceById.set(lessonId,lesson);
              }

              const lessonContent = contentById.get(lessonId);
              if (!lessonContent || lessonContent.kind !== "lesson") add(profile,disciplineId,
                "curriculum-quality-lesson-content-unresolved","teaching-completeness",
                "Lesson archetype evidence must resolve to an existing discipline-owned lesson content ID.","error",lessonId);

              const requiredComponents = LESSON_ARCHETYPE_REQUIREMENTS[lesson.archetype];
              if (!requiredComponents) add(profile,disciplineId,
                "curriculum-quality-lesson-archetype-invalid","teaching-completeness",
                "Lesson archetype must be theory, proof-derivation, numerical-method, experimental-laboratory or historical-source-interpretation.",
                gateSeverity(),lessonId);

              if (!isArray(lesson.outcomeIds) || lesson.outcomeIds.length === 0) add(profile,disciplineId,
                "curriculum-quality-lesson-outcomes-missing","outcome-coverage",
                "Each lesson must map to at least one existing observable course outcome.",gateSeverity(),lessonId);
              else {
                if (new Set(lesson.outcomeIds).size !== lesson.outcomeIds.length) add(profile,disciplineId,
                  "curriculum-quality-lesson-outcome-duplicate","outcome-coverage",
                  "A lesson cannot repeat an outcome ID.","error",lessonId);
                for (const outcomeId of lesson.outcomeIds) if (!seenOutcomeIds.has(outcomeId)) add(profile,disciplineId,
                  "curriculum-quality-lesson-outcome-unresolved","outcome-coverage",
                  "Lesson archetype references an unknown outcome ID "+String(outcomeId)+".","error",outcomeId);
              }

              if (!isArray(lesson.components)) {
                add(profile,disciplineId,"curriculum-quality-lesson-components-missing","teaching-completeness",
                  "A lesson archetype must enumerate its required component evidence.",gateSeverity(),lessonId);
                continue;
              }
              const componentsByKind = new Map();
              for (const component of lesson.components) {
                if (!LESSON_COMPONENT_KINDS.has(component?.kind)) {
                  add(profile,disciplineId,"curriculum-quality-lesson-component-kind-invalid","teaching-completeness",
                    "Lesson components must use a recognised component kind from the shared archetype contract.",gateSeverity(),lessonId);
                  continue;
                }
                if (componentsByKind.has(component.kind)) add(profile,disciplineId,
                  "curriculum-quality-lesson-component-duplicate","teaching-completeness",
                  "A lesson cannot repeat the same component evidence kind.","error",lessonId+":"+component.kind);
                componentsByKind.set(component.kind,component);
                if (!isArray(component.evidence) || component.evidence.length === 0) {
                  add(profile,disciplineId,"curriculum-quality-lesson-component-evidence-missing","teaching-completeness",
                    "Lesson component "+component.kind+" must point to actual source content and a stable locator.",gateSeverity(),lessonId);
                  continue;
                }
                for (const reference of component.evidence) {
                  if (!reference || !nonEmpty(reference.contentId) || !contentById.has(reference.contentId)) add(profile,
                    disciplineId,"curriculum-quality-lesson-component-reference-unresolved","teaching-completeness",
                    "Lesson component "+component.kind+" references an unknown content ID.","error",reference?.contentId ?? lessonId);
                  else if (reference.contentId === lessonId && !nonEmpty(reference.locator)) add(profile,disciplineId,
                    "curriculum-quality-lesson-component-locator-missing","teaching-completeness",
                    "A component inside its owning lesson must identify a stable subsection/heading locator.",gateSeverity(),lessonId+":"+component.kind);
                }
              }
              for (const requiredKind of requiredComponents ?? []) if (!componentsByKind.has(requiredKind)) add(profile,
                disciplineId,"curriculum-quality-lesson-component-missing","teaching-completeness",
                "The "+String(lesson.archetype)+" lesson is missing required component: "+requiredKind+".",
                gateSeverity(),lessonId);
            }

            if (topic.scopeClass === "core" && applies("teaching-completeness") && referencedLessonIds.size === 0) add(profile,
              disciplineId,"curriculum-quality-topic-lesson-evidence-missing","teaching-completeness",
              "A core topic must link its concepts to at least one typed lesson record.",gateSeverity(),topic.topicId);
            for (const lessonId of referencedLessonIds) if (!lessonEvidenceById.has(lessonId)) add(profile,
              disciplineId,"curriculum-quality-lesson-archetype-evidence-missing","teaching-completeness",
              "Referenced lesson "+lessonId+" has no lesson-archetype evidence record.",gateSeverity(),lessonId);
            for (const lessonId of lessonEvidenceById.keys()) if (!referencedLessonIds.has(lessonId)) add(profile,
              disciplineId,"curriculum-quality-lesson-evidence-unlinked","teaching-completeness",
              "Lesson-archetype evidence is not linked from a concept's canonical teaching evidence.", "warning",lessonId);
          }

          for (const expectedTitle of expectedTopicTitles) if (!mappedTopicTitles.has(expectedTitle)) add(profile,disciplineId,
            "curriculum-quality-topic-scope-unmapped","outcome-coverage",
            "Declared in-scope topic has no topic-level evidence map.",gateSeverity(),expectedTitle);
        }
      }

      if (applies("prerequisite-integrity")) {
        if (!isArray(profile?.prerequisites)) add(profile,disciplineId,"curriculum-quality-prerequisites-missing","prerequisite-integrity",
          "Declare prerequisites explicitly, including an empty array when none are assumed.",gateSeverity());
        else for (const prerequisite of profile.prerequisites) {
          const ownerId = prerequisite?.ownerDisciplineId ?? disciplineId;
          const owner = registrationsById.get(ownerId);
          if (!owner || !nonEmpty(prerequisite?.contentId) || !(owner.content ?? []).some(item => item.id === prerequisite.contentId)) add(profile,
            disciplineId,"curriculum-quality-prerequisite-unresolved","prerequisite-integrity",
            "A prerequisite must resolve to an existing canonical content ID in its owning discipline.",gateSeverity(),prerequisite?.contentId ?? null);
          if (ownerId === disciplineId && prerequisite?.contentId === unitId) add(profile,disciplineId,
            "curriculum-quality-prerequisite-self-reference","prerequisite-integrity","A unit cannot list itself as its own prerequisite.","error",prerequisite.contentId);
        }
        if (profile?.prerequisiteReviewStatus !== "approved") add(profile,disciplineId,
          "curriculum-quality-prerequisite-review-pending","prerequisite-integrity","Prerequisite completeness has not been independently reviewed.","warning");
      }

      for (const cycle of cycles.filter(cycle => cycle.some(key => key.startsWith(disciplineId+"::")))) {
        add(profile,disciplineId,"curriculum-quality-prerequisite-cycle","prerequisite-integrity",
          "Registered prerequisite references contain a cycle: "+cycle.join(" -> "),"error",cycle.join(" -> "));
      }

      if (unitKind === "resource-directory") {
        const resourceIds = profile?.resourceContentIds;
        if (!isArray(resourceIds) || resourceIds.length === 0) add(profile,disciplineId,"curriculum-quality-directory-resources-missing",
          "reference-provenance","A resource-directory profile must list its existing curated resource IDs.",gateSeverity());
        else for (const id of resourceIds) {
          const item = contentById.get(id);
          if (!item || item.kind !== "resource") add(profile,disciplineId,"curriculum-quality-directory-resource-unresolved",
            "reference-provenance","Directory resource IDs must resolve to registered resource content.",gateSeverity(),id);
          else if (!item.resource || !["type","url","source","attribution","usageNote"].every(field => nonEmpty(item.resource[field]))) add(profile,
            disciplineId,"curriculum-quality-resource-provenance-incomplete","evidence-provenance",
            "A curated resource needs source, attribution and a specific usage note, not just a URL.",gateSeverity(),id);
        }
      }

      if (unitKind === "empty-workspace") {
        const authored = content.filter(item => ["lesson","practice-set","assessment"].includes(item.kind));
        if (authored.length) add(profile,disciplineId,"curriculum-quality-empty-workspace-has-authored-content","identity-boundary",
          "An empty-workspace profile contains authored lessons or assessments; reclassify the unit.","error",authored.map(item => item.id).join(", "));
        if (!isArray(scope.planned) || scope.planned.length === 0) add(profile,disciplineId,"curriculum-quality-empty-workspace-plan-missing",
          "identity-boundary","An empty workspace must record intended next scope.",gateSeverity());
      }

      for (const req of profile?.domainRequirements ?? []) {
        const severity = req?.validationMode === "deterministic" ? gateSeverity() : "warning";
        if (!nonEmpty(req?.id) || !nonEmpty(req?.description) || !APPLICABILITY.has(req?.applicability) || !VALIDATION_MODES.has(req?.validationMode)) {
          add(profile,disciplineId,"curriculum-quality-domain-requirement-invalid",null,
            "Domain requirements need an ID, description, applicability and recognised validation mode.",severity);
          continue;
        }
        if (req.applicability === "not-applicable" && !nonEmpty(req.reason)) add(profile,disciplineId,
          "curriculum-quality-domain-exception-reason-missing",null,"A not-applicable domain requirement needs an explanation.",severity,req.id);
        if (req.applicability === "required" && req.validationMode === "deterministic") {
          if (!isArray(req.evidenceContentIds) || req.evidenceContentIds.length === 0) add(profile,disciplineId,
            "curriculum-quality-domain-evidence-missing",null,"A required deterministic domain rule has no registered evidence IDs.",severity,req.id);
          else for (const id of req.evidenceContentIds) if (!contentById.has(id)) add(profile,disciplineId,
            "curriculum-quality-domain-evidence-unresolved",null,"Domain requirement references an unknown local content ID.","error",id);
        }
      }

      const accessibility = profile?.accessibilityReview ?? {};
      if (applies("accessibility-representation")) {
        if (!["pending","approved","not-applicable"].includes(accessibility.status)) add(profile,disciplineId,
          "curriculum-quality-accessibility-review-missing","accessibility-representation",
          "Accessibility review must be pending, approved or explicitly not-applicable.",gateSeverity());
        else if (accessibility.status === "pending") add(profile,disciplineId,
          "curriculum-quality-accessibility-review-pending","accessibility-representation",
          "Subject-appropriate accessibility/representation review remains open.","warning");
        else if (accessibility.status === "not-applicable" && !nonEmpty(accessibility.reason)) add(profile,disciplineId,
          "curriculum-quality-accessibility-exception-reason-missing","accessibility-representation",
          "A not-applicable accessibility declaration must explain why.","error");
      }

      const sourceEvidence = profile?.sourceEvidence ?? {};
      if (!isArray(sourceEvidence.sourcePaths) || !sourceEvidence.sourcePaths.length || sourceEvidence.sourcePaths.some(path => !nonEmpty(path))) add(profile,
        disciplineId,"curriculum-quality-source-provenance-missing","evidence-provenance",
        "The profile must identify its existing source/coverage owner files.",gateSeverity());
      if (approved && (!nonEmpty(sourceEvidence.sourceRevision) || !validDate(sourceEvidence.lastVerifiedAt))) add(profile,
        disciplineId,"curriculum-quality-source-revision-missing","evidence-provenance",
        "Approved profiles must record the exact source revision and verification date.","error");
      if (!REVIEW_STATES.has(profile?.review?.profileStatus)) add(profile,disciplineId,
        "curriculum-quality-profile-review-state-invalid","evidence-provenance","review.profileStatus must be draft or approved.",gateSeverity());
      if (approved && (!nonEmpty(profile.review.profileReviewer) || !validDate(profile.review.profileReviewedAt))) add(profile,
        disciplineId,"curriculum-quality-profile-approval-provenance-missing","evidence-provenance",
        "Profile approval must identify the reviewer and date.","error");
      if (!approved) add(profile,disciplineId,"curriculum-quality-profile-review-pending","evidence-provenance",
        "Initial scope and reference baseline still need discipline-owner approval.","warning");

      const sampleStatus = profile?.review?.independentSampleStatus;
      if (!["pending","approved","not-applicable"].includes(sampleStatus)) add(profile,disciplineId,
        "curriculum-quality-independent-sample-status-invalid","evidence-provenance",
        "Independent sample status must be pending, approved or not-applicable.",gateSeverity());
      if (sampleStatus === "approved" && (!nonEmpty(profile.review.independentReviewer) || !validDate(profile.review.independentReviewedAt))) add(profile,
        disciplineId,"curriculum-quality-independent-review-provenance-missing","evidence-provenance",
        "An approved independent sample must identify the reviewer and date.","error");
      if (sampleStatus === "pending") add(profile,disciplineId,"curriculum-quality-independent-sample-pending","evidence-provenance",
        "Independent subject review/cold-solving remains a human gate.","warning");
      if (sampleStatus === "not-applicable" && !nonEmpty(profile?.review?.independentSampleReason)) add(profile,
        disciplineId,"curriculum-quality-independent-sample-exception-missing","evidence-provenance",
        "A not-applicable independent review needs a reason.",gateSeverity());

      const additions = findings.slice(before);
      const errorCount = additions.filter(item => item.severity === "error").length;
      const warningCount = additions.filter(item => item.severity === "warning").length;
      let qualityStatus = "needs-review";
      if (unitKind === "empty-workspace") qualityStatus = "not-ready";
      else if (errorCount) qualityStatus = "failed";
      else if (approved && sampleStatus !== "approved") qualityStatus = "deterministic-pass-pending-human-review";
      else if (approved && sampleStatus === "approved") qualityStatus = "ready-for-owner-decision";
      const resultState = errorCount ? "failed"
        : unitKind === "empty-workspace" ? "blocked"
        : warningCount ? "needs-semantic-review"
        : approved && sampleStatus === "approved" ? "subject-reviewed"
        : "structurally-valid";
      const reviewState = approved && sampleStatus === "approved" ? "approved"
        : approved && sampleStatus === "not-applicable" ? "not-applicable"
        : "pending";
      profiles.push({
        disciplineId,profileId:profileId ?? null,unitId:unitId ?? null,unitKind:unitKind ?? "invalid",
        title:profile?.title ?? "",profileRevision:profile?.profileRevision ?? null,qualityStatus,
        resultState,reviewState,certificationState:"not-certified",
        certified:false,readyForOwnerDecision:qualityStatus === "ready-for-owner-decision",
        errorCount,warningCount,evidenceGranularity:profile?.evidenceGranularity ?? "content-id"
      });
    }
  }

  profiles.sort((a,b) => a.disciplineId.localeCompare(b.disciplineId) || String(a.profileId).localeCompare(String(b.profileId)));
  findings.sort((a,b) => a.severity.localeCompare(b.severity) || a.code.localeCompare(b.code)
    || String(a.sectionId ?? "").localeCompare(String(b.sectionId ?? "")) || String(a.profileId ?? "").localeCompare(String(b.profileId ?? "")));
  const unprofiledRegistrations = unprofiledRegistrationIds.sort().map(disciplineId => ({
    disciplineId,resultState:"not-assessed",reviewState:"not-assessed",certificationState:"not-certified",
    reason:"No discipline-owned quality profile has been declared."
  }));
  const resultStateCounts = {
    "not-assessed":unprofiledRegistrations.length,
    blocked:profiles.filter(profile => profile.resultState === "blocked").length,
    failed:profiles.filter(profile => profile.resultState === "failed").length,
    "needs-semantic-review":profiles.filter(profile => profile.resultState === "needs-semantic-review").length,
    "structurally-valid":profiles.filter(profile => profile.resultState === "structurally-valid").length,
    "subject-reviewed":profiles.filter(profile => profile.resultState === "subject-reviewed").length,
    "verified-within-scope":0
  };
  return {
    schemaVersion:1,
    summary:{
      registrationCount:source.length,profiledRegistrationCount:new Set(profiles.map(p => p.disciplineId)).size,
      unprofiledRegistrationIds:unprofiledRegistrationIds.sort(),profileCount:profiles.length,
      failedProfileCount:profiles.filter(p => p.qualityStatus === "failed").length,
      needsReviewProfileCount:profiles.filter(p => p.qualityStatus === "needs-review").length,
      notReadyProfileCount:profiles.filter(p => p.qualityStatus === "not-ready").length,
      readyForOwnerDecisionCount:profiles.filter(p => p.readyForOwnerDecision).length,
      resultStateCounts,
      reviewPendingProfileCount:profiles.filter(p => p.reviewState === "pending").length,
      notCertifiedProfileCount:profiles.length,certifiedProfileCount:0,
      errorCount:findings.filter(f => f.severity === "error").length,
      warningCount:findings.filter(f => f.severity === "warning").length
    },
    profiles,findings,unprofiledRegistrations,
    contractCatalog:{catalogId:parameterCatalog.catalogId,version:parameterCatalog.version,parameterCount:parameterCatalog.parameters.length},
    policy:{
      contentOwnership:"discipline-registration-and-source",learnerProgressInspection:"prohibited",
      automaticAcademicCertification:false,humanApprovalRequired:true,
      finalStatesNotEmitted:["verified-within-scope"],
      semanticAndReferenceDriftChecks:"signals-only; not implemented by deterministic profile metadata validator"
    }
  };
}
