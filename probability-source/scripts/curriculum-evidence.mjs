const SCOPES = new Set(["core", "elective", "enrichment", "planned"]);
const STATUSES = new Set(["expanded", "starter", "planned"]);

function readString(block, field) {
  const match = block.match(new RegExp("\\b" + field + ":\\s*\"([^\"]*)\""));
  return match?.[1] ?? null;
}

function readStringArray(block, field) {
  const match = block.match(new RegExp("\\b" + field + ":\\s*\\[([^\\]]*)\\]"));
  if (!match) return null;
  return [...match[1].matchAll(/"([^"]*)"/g)].map((item) => item[1]);
}

export function parseCoverageLedger(source) {
  const start = source.indexOf("export const coverageAreas");
  if (start < 0) throw new Error("Coverage ledger export is missing.");
  const ledger = source.slice(start);
  const rows = [...ledger.matchAll(/^  \{ id: "([^"]+)", area: "([^"]+)"([\s\S]*?)^  \},/gm)];
  return rows.map((match) => {
    const block = match[0];
    return {
      id: match[1],
      area: match[2],
      status: readString(block, "status"),
      scope: readString(block, "scope"),
      pathways: readStringArray(block, "pathways"),
      referenceSections: readStringArray(block, "referenceSections"),
      lessonIds: readStringArray(block, "lessonIds"),
      prerequisiteLessonIds: readStringArray(block, "prerequisiteLessonIds"),
      assessmentLessonIds: readStringArray(block, "assessmentLessonIds"),
    };
  });
}

function lessonBlockFor(id, sources) {
  const pattern = new RegExp("\\bid:\\s*\"" + id + "\"\\s*,");
  for (const source of sources) {
    const match = pattern.exec(source);
    if (!match) continue;
    const start = match.index;
    const candidates = [source.indexOf("\n  },", start), source.indexOf("\n};", start)]
      .filter((position) => position >= 0);
    const end = candidates.length ? Math.min(...candidates) : source.length;
    return source.slice(start, end);
  }
  return null;
}

export function validateCoverageLedger(rows, knownLessonIds, lessonSources = []) {
  const errors = [];
  const known = knownLessonIds instanceof Set ? knownLessonIds : new Set(knownLessonIds);
  const seenAreas = new Set();
  const seenTopicIds = new Set();
  const mappedLessons = new Set();
  const graph = new Map();
  const fail = (code, area, detail) => errors.push({ code, area, detail });

  if (!Array.isArray(rows) || rows.length === 0) {
    return { valid: false, errors: [{ code: "ledger-empty", area: null, detail: "No coverage rows were parsed." }] };
  }

  for (const row of rows) {
    const area = row?.area ?? "(unnamed area)";
    const topicId = row?.id;
    if (typeof topicId !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(topicId)) {
      fail("topic-id-invalid", area, "Every coverage row needs a canonical stable lowercase topic ID.");
    } else if (seenTopicIds.has(topicId)) {
      fail("duplicate-topic-id", area, "Coverage topic IDs must be unique.");
    }
    if (typeof topicId === "string") seenTopicIds.add(topicId);
    if (seenAreas.has(area)) fail("duplicate-area", area, "Coverage area names must be unique.");
    seenAreas.add(area);

    if (!STATUSES.has(row.status)) fail("invalid-status", area, "A valid existing coverage status is required.");
    if (!SCOPES.has(row.scope)) fail("invalid-scope", area, "Scope must be core, elective, enrichment or planned.");
    if (!Array.isArray(row.pathways) || row.pathways.length === 0) fail("pathway-missing", area, "At least one existing learning pathway must be named.");
    if (!Array.isArray(row.referenceSections) || row.referenceSections.length < 2) {
      fail("references-missing", area, "Record inspected sections from both reference textbooks.");
    } else {
      if (!row.referenceSections.some((value) => value.includes("Blitzstein & Hwang (2e)"))) {
        fail("blitzstein-reference-missing", area, "Reference baseline must identify Blitzstein & Hwang, second edition.");
      }
      if (!row.referenceSections.some((value) => value.includes("Ross (10e)"))) {
        fail("ross-reference-missing", area, "Reference baseline must identify Ross, tenth edition.");
      }
    }

    const lessonIds = Array.isArray(row.lessonIds) ? row.lessonIds : [];
    const prerequisiteIds = Array.isArray(row.prerequisiteLessonIds) ? row.prerequisiteLessonIds : [];
    const assessmentIds = Array.isArray(row.assessmentLessonIds) ? row.assessmentLessonIds : [];

    if (row.status === "planned") {
      if (row.scope !== "planned") fail("planned-scope-mismatch", area, "A planned topic must use planned scope.");
      if (lessonIds.length || assessmentIds.length) fail("planned-has-false-evidence", area, "Planned content cannot claim lesson or assessment evidence.");
    } else {
      if (row.scope === "planned") fail("expanded-scope-mismatch", area, "An authored topic cannot be classified as planned.");
      if (!lessonIds.length) fail("teaching-evidence-missing", area, "An authored coverage area must link to at least one teaching lesson.");
      if (!assessmentIds.length) fail("assessment-evidence-missing", area, "An authored coverage area must link to at least one assessment-bearing lesson.");
    }

    if (new Set(lessonIds).size !== lessonIds.length) fail("duplicate-lesson-link", area, "Lesson evidence links must be unique.");
    if (new Set(prerequisiteIds).size !== prerequisiteIds.length) fail("duplicate-prerequisite", area, "Prerequisite links must be unique.");
    if (new Set(assessmentIds).size !== assessmentIds.length) fail("duplicate-assessment-link", area, "Assessment evidence links must be unique.");

    for (const id of lessonIds) {
      if (!known.has(id)) fail("lesson-reference-unresolved", area, "Unknown teaching lesson: " + id);
      mappedLessons.add(id);
      const block = lessonBlockFor(id, lessonSources);
      if (lessonSources.length && !block) fail("lesson-source-unresolved", area, "No source record found for lesson: " + id);
      if (block && (!/\bobjective\s*:/.test(block) || !/\bbody\s*:\s*\[/.test(block))) {
        fail("lesson-teaching-structure-missing", area, "Lesson " + id + " must include an objective and teaching body.");
      }
      if (block && !(/\bquiz\s*:/.test(block) || /\bquestion\s*:/.test(block))) {
        fail("lesson-assessment-structure-missing", area, "Lesson " + id + " has no quiz/question assessment structure.");
      }
      if (block && row.scope === "core") {
        const workedExamples = [...block.matchAll(/\{\s*title:\s*"[^"]*",\s*problem:/g)].length;
        const workedSteps = [...block.matchAll(/\bsteps:\s*\[/g)].length;
        const questions = [...block.matchAll(/\bquestion:\s*"/g)].length;
        const answers = [...block.matchAll(/\banswer:\s*\d+/g)].length;
        const explanations = [...block.matchAll(/\bexplanation:\s*"/g)].length;
        if (workedExamples < 2) fail("core-worked-examples-missing", area, "Core lesson " + id + " needs at least two worked examples.");
        if (workedSteps < workedExamples) fail("core-worked-solutions-missing", area, "Every Core worked example must contain solution steps: " + id);
        if (!questions || answers !== questions || explanations !== questions) {
          fail("core-assessment-solution-incomplete", area, "Every Core assessment question must have a valid answer and explanation: " + id);
        }
      }
      if (!graph.has(id)) graph.set(id, new Set());
      for (const prerequisite of prerequisiteIds) graph.get(id).add(prerequisite);
    }

    for (const id of assessmentIds) {
      if (!known.has(id)) fail("assessment-reference-unresolved", area, "Unknown assessment lesson: " + id);
      if (!lessonIds.includes(id)) fail("assessment-not-taught", area, "Assessment lesson must also be linked as taught material: " + id);
    }

    for (const id of prerequisiteIds) {
      if (!known.has(id)) fail("prerequisite-reference-unresolved", area, "Unknown prerequisite lesson: " + id);
      if (lessonIds.includes(id)) fail("self-prerequisite", area, "A lesson cannot be its own prerequisite: " + id);
    }
  }

  for (const id of known) {
    if (!mappedLessons.has(id)) fail("lesson-unmapped", null, "Published lesson has no coverage-ledger outcome mapping: " + id);
  }

  const visiting = new Set();
  const visited = new Set();
  const visit = (id, chain = []) => {
    if (visiting.has(id)) {
      fail("prerequisite-cycle", null, "Prerequisite cycle: " + [...chain, id].join(" -> "));
      return;
    }
    if (visited.has(id)) return;
    visiting.add(id);
    for (const prerequisite of graph.get(id) ?? []) {
      if (graph.has(prerequisite)) visit(prerequisite, [...chain, id]);
    }
    visiting.delete(id);
    visited.add(id);
  };
  for (const id of graph.keys()) visit(id);

  return { valid: errors.length === 0, errors, mappedLessonCount: mappedLessons.size, coverageAreaCount: rows.length };
}
