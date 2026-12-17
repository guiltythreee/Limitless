import {
  buildConceptMastery,
  buildConceptMistakeSummary,
  buildRevisionCandidates,
  recommendConceptPractice,
} from "../../shared/studies/intelligence.mjs";

const VALID_CATEGORIES = new Set([
  "conceptual", "observation", "mathematical", "implementation", "time-management",
  "recall", "formula-selection", "units", "procedure",
]);

/** Adapt Math Trainer's compact attempt history without changing its storage format. */
export function toMathTrainerLearningAttempts(rawAttempts, rawRuns = []) {
  if (!Array.isArray(rawAttempts)) return [];
  const questionIdentity=(row)=>{
    if(typeof row.questionId==="string"&&row.questionId)return row.questionId;
    if(typeof row.q==="string"&&row.q.trim())return "legacy-prompt:"+row.q.normalize("NFKC").replace(/\s+/g," ").trim();
    // A generator recipe identifies a family, not a distinct displayed question.
    // Without prompt identity, legacy attempts must not inflate question breadth.
    return "legacy-unknown-question";
  };
  const modes = new Map((Array.isArray(rawRuns) ? rawRuns : [])
    .filter((run) => run && typeof run.id === "string")
    .map((run) => [run.id, run.mode]));
  return rawAttempts.flatMap((row) => {
    if (!row || typeof row !== "object" || Array.isArray(row)) return [];
    const runId = typeof row.run === "string" ? row.run : "";
    const index = Number(row.i);
    const timestamp = Number(row.ts);
    const skill = typeof row.s === "string" ? row.s.trim() : "";
    if (!runId || !Number.isInteger(index) || index < 1 || !skill ||
        !Number.isFinite(timestamp) || timestamp <= 0) return [];
    const responseType=row.r==="timeout"?"timeout":row.r==="skip"?"skipped"
      :row.r==="correct"?"correct":row.r==="wrong"?"incorrect":"unknown";
    if(responseType==="unknown")return [];
    const outcome=responseType==="timeout"||responseType==="skipped"?"skipped":responseType;
    const mode=modes.get(runId);
    const conceptIds=Array.isArray(row.conceptIds)&&row.conceptIds.length
      ?[...new Set(row.conceptIds.filter((id)=>typeof id==="string"&&id.trim()))]:[skill];
    return [{
      id:runId+":"+index,disciplineId:"mathematics",courseId:"math-trainer",
      contentId:typeof row.t==="string"&&row.t?row.t:"general",
      questionId:questionIdentity(row,runId,index),
      questionInstanceId:typeof row.questionInstanceId==="string"?row.questionInstanceId:runId+":"+index,
      questionFamilyId:typeof row.questionFamilyId==="string"?row.questionFamilyId:undefined,
      primarySkillId:typeof row.primarySkillId==="string"?row.primarySkillId:undefined,
      taxonomyVersion:Number.isInteger(Number(row.taxonomyVersion))?Number(row.taxonomyVersion):0,
      questionFeatures:row.questionFeatures&&typeof row.questionFeatures==="object"?row.questionFeatures:undefined,
      questionSettings:row.questionSettings&&typeof row.questionSettings==="object"?row.questionSettings:undefined,
      subjectId:"mental-arithmetic",conceptIds,outcome,responseType,timedOut:responseType==="timeout",
      occurredAt: timestamp + index,
      elapsedMs: Number.isFinite(Number(row.time)) && Number(row.time) >= 0
        ? Number(row.time) * 1000 : undefined,
      independent: row.independent === true,
      hintCount: Number.isFinite(Number(row.hintCount)) ? Number(row.hintCount) : undefined,
      mode: ["learn", "practice", "exam", "revision", "contest"].includes(mode) ? mode : "practice",
      mistakeCategory: VALID_CATEGORIES.has(row.mistakeCategory) ? row.mistakeCategory : undefined,
    }];
  });
}

export function analyzeMathTrainerLearning(rawAttempts, rawRuns = [], now = Date.now()) {
  const attempts = toMathTrainerLearningAttempts(rawAttempts, rawRuns);
  const mastery=buildConceptMastery(attempts,{
    minDistinctQuestionsByDiscipline:{mathematics:5},
  });
  return {
    attempts,
    mastery,
    weakConcepts: recommendConceptPractice(mastery, 5),
    recurringMistakes:buildConceptMistakeSummary(attempts).slice(0,5),
    revision:buildRevisionCandidates(attempts,now).slice(0,20),
    timedOutAttempts:attempts.filter((attempt)=>attempt.timedOut).length,
    unclassifiedAttempts:attempts.filter((attempt)=>!attempt.primarySkillId).length,
  };
}
