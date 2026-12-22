import { QUANT_CAREER_TRACK } from "./career-track.mjs";

export const QUANT_CAREER_PROGRESS_KEY = "limitless.quant.career-track.v1";
export const QUANT_CAREER_PROGRESS_VERSION = 1;

const STAGE_IDS = new Set(QUANT_CAREER_TRACK.stages.map((stage) => stage.id));

const emptyProgress = () => ({
  version: QUANT_CAREER_PROGRESS_VERSION,
  readyStages: [],
  updatedAt: null,
});

/**
 * Read only the career track's one explicit progress record.
 * Malformed or future-version data is reported, never overwritten or migrated.
 */
export function readQuantCareerProgress(storage) {
  try {
    const raw = storage.getItem(QUANT_CAREER_PROGRESS_KEY);
    if (raw === null) return { status: "available", value: emptyProgress() };
    const parsed = JSON.parse(raw);
    if (
      !parsed ||
      typeof parsed !== "object" ||
      Array.isArray(parsed) ||
      parsed.version !== QUANT_CAREER_PROGRESS_VERSION ||
      !Array.isArray(parsed.readyStages) ||
      !Number.isFinite(parsed.updatedAt) ||
      parsed.updatedAt <= 0
    ) {
      return { status: "invalid" };
    }
    const seen = new Set();
    for (const id of parsed.readyStages) {
      if (typeof id !== "string" || !STAGE_IDS.has(id) || seen.has(id)) {
        return { status: "invalid" };
      }
      seen.add(id);
    }
    return {
      status: "available",
      value: {
        version: QUANT_CAREER_PROGRESS_VERSION,
        readyStages: [...STAGE_IDS].filter((id) => seen.has(id)),
        updatedAt: parsed.updatedAt,
      },
    };
  } catch {
    return { status: "invalid" };
  }
}

/**
 * Record a learner's own readiness declaration for one stage.
 * The declaration is not an exam result or automatic mastery judgement.
 * Invalid records and storage failures are left untouched.
 */
export function setQuantCareerStageReady(storage, stageId, ready, now = Date.now()) {
  if (!STAGE_IDS.has(stageId) || typeof ready !== "boolean") {
    return { status: "invalid-input" };
  }
  if (!Number.isFinite(now) || now <= 0) {
    return { status: "invalid-input" };
  }
  const current = readQuantCareerProgress(storage);
  if (current.status !== "available") return current;

  const readyStages = new Set(current.value.readyStages);
  if (ready) readyStages.add(stageId);
  else readyStages.delete(stageId);

  const value = {
    version: QUANT_CAREER_PROGRESS_VERSION,
    readyStages: [...STAGE_IDS].filter((id) => readyStages.has(id)),
    updatedAt: now,
  };
  try {
    storage.setItem(QUANT_CAREER_PROGRESS_KEY, JSON.stringify(value));
    return { status: "saved", value };
  } catch {
    return { status: "storage-error" };
  }
}
