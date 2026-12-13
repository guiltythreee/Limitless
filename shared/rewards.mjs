/**
 * Limitless Standard Rewards, version 1 (LSR-1).
 * Pure, shared policy: modules submit verified evidence; this file assigns EXP.
 * It deliberately does not read/write storage and does not calculate mastery.
 */

export const REWARD_POLICY_VERSION = "LSR-1";

export const ACTIVITY_BASE_EXP = Object.freeze({
  "micro-practice": 5,
  "standard-task": 10,
  "focused-practice": 20,
  assessment: 25,
  "unit-milestone": 50,
  "major-completion": 100,
});

export const DIFFICULTY_MULTIPLIER = Object.freeze({
  foundational: 1,
  intermediate: 1.25,
  advanced: 1.5,
});

/**
 * Rating-scaled practice (Codeforces). Codeforces defines a problem's rating on
 * an Elo-style scale: a problem rated equal to your rating is solved about half
 * the time, and every 400 points multiplies the odds by ten. Effort for such a
 * problem roughly doubles per 400 points, so base EXP doubles per 400 points.
 * Anchors from published fast-solve targets: ~5-7 min at 800, ~15-25 min at 1100.
 * Above ~1100 this is an extrapolation; verify during beta testing.
 *   EXP = round(10 * 2^((rating - 800) / 400)), clamped to [10, 160]
 */
export const RATED_PROBLEM_POLICY = Object.freeze({
  baseRating: 800,
  baseExp: 10,
  doublingPoints: 400,
  maxExp: 160,
});

export function ratedProblemBaseExp(rating) {
  const policy = RATED_PROBLEM_POLICY;
  if (typeof rating !== "number" || !Number.isFinite(rating)) return policy.baseExp;
  const raw = policy.baseExp * 2 ** ((rating - policy.baseRating) / policy.doublingPoints);
  return Math.min(policy.maxExp, Math.max(policy.baseExp, Math.round(raw)));
}

/**
 * Assessments scale with the number of questions in the scored pool. The same
 * questions answered one at a time as micro-practice pay 5 EXP each, so a
 * completed assessment of n questions pays at least n x 5 base EXP and can never
 * be worth less than casual practice on the same material. Clamped to [25, 100]:
 * 25 is the previous flat value (small sets are unchanged), and 100 is the
 * major-completion ceiling so a huge archive test cannot outweigh a course.
 */
export const ASSESSMENT_POLICY = Object.freeze({ perQuestionExp: 5, minBase: 25, maxBase: 100 });

export function assessmentBaseExp(questionCount) {
  const policy = ASSESSMENT_POLICY;
  if (typeof questionCount !== "number" || !Number.isFinite(questionCount) || questionCount <= 0) {
    return ACTIVITY_BASE_EXP.assessment; // legacy callers that do not report a size
  }
  return Math.min(policy.maxBase, Math.max(policy.minBase, Math.round(questionCount) * policy.perQuestionExp));
}

/**
 * ACTIVITY CLASS REGISTRY - the single place that decides how a class turns
 * evidence into base EXP. To support a new kind of work, add one entry here:
 *   baseExp              fixed base EXP (also the fallback for resolveBase)
 *   resolveBase(input)   optional: compute base from input fields (e.g. rating, size)
 *   difficultyMultiplier false when the base already carries difficulty
 *   validate(input)      optional: false marks the activity invalid (no EXP)
 *   correctnessFloor     opt-in: scale base by floor + (1 - floor) x input.correctness
 *   dailyBudget          false for one-time awards that must not count toward
 *                        the daily practice budget (milestones, projects)
 * No other engine code needs to change. The contract test in
 * shared/registry.contract.test.mjs automatically exercises every entry.
 */
const projectBase = (input) => {
  const value = input?.assignedBaseExp;
  return isFiniteNumber(value) && Number.isInteger(value) && value >= 20 && value <= 100 ? value : 0;
};

/**
 * A scored answer that is wrong still earns partial practice credit (retrieval
 * attempts followed by feedback help learning), but guessing must not pay the
 * same as knowing. Callers that report `correctness` (0 to 1, partial credit
 * allowed) get base x (floor + (1 - floor) x correctness): wrong = half,
 * right = full. Callers that do not report it are unchanged.
 */
export const CORRECTNESS_FLOOR = 0.5;

export const ACTIVITY_CLASS_DEFS = Object.freeze({
  "micro-practice": Object.freeze({ baseExp: ACTIVITY_BASE_EXP["micro-practice"], correctnessFloor: CORRECTNESS_FLOOR }),
  "standard-task": Object.freeze({ baseExp: ACTIVITY_BASE_EXP["standard-task"] }),
  "focused-practice": Object.freeze({ baseExp: ACTIVITY_BASE_EXP["focused-practice"] }),
  assessment: Object.freeze({ baseExp: ACTIVITY_BASE_EXP.assessment, resolveBase: (input) => assessmentBaseExp(input?.questionCount) }),
  "unit-milestone": Object.freeze({ baseExp: ACTIVITY_BASE_EXP["unit-milestone"], dailyBudget: false }),
  "major-completion": Object.freeze({ baseExp: ACTIVITY_BASE_EXP["major-completion"], dailyBudget: false }),
  "bespoke-project": Object.freeze({ baseExp: 0, resolveBase: projectBase, dailyBudget: false, validate: (input) => projectBase(input) > 0 }),
  "rated-problem": Object.freeze({
    baseExp: RATED_PROBLEM_POLICY.baseExp,
    resolveBase: (input) => ratedProblemBaseExp(input?.problemRating),
    difficultyMultiplier: false,
  }),
});

/** Provisional repeat policy: three full-value completions per item per local day. */
export const REPEAT_POLICY = Object.freeze({
  fullAwardsPerItemPerDay: 3,
  laterRepeatExp: 0,
});

/**
 * Daily deliberate-practice budget, per module per local day. Ericsson, Krampe &
 * Tesch-Romer (1993) reviewed studies finding essentially no benefit from
 * effortful practice beyond about 4 hours a day and reduced benefit beyond about
 * 2 hours, so EXP follows the same shape: full value, then a quarter, then none.
 * EXP-per-hour is anchored to the Codeforces curve (about 1.4 EXP per minute at
 * a rating of 800), which puts ~2 h near 170-200 EXP and ~4 h near 340-400 EXP.
 * Provisional: calibrate in beta. The limit in the research is per person, but a
 * module's ledger cannot see other modules, so it is applied per module here.
 * Only repeatable practice counts; one-time milestones and pass bonuses do not.
 */
export const DAILY_PRACTICE_POLICY = Object.freeze({
  fullRateExp: 200,
  reducedRateExp: 400,
  reducedMultiplier: 0.25,
  // Modules not yet calibrated for the budget. Remove an id once its pace is measured.
  exemptModules: Object.freeze(["bookkeys"]),
});

/** Portion of a new award that survives the daily budget, given EXP already earned today. */
export function applyDailyPracticeBudget(rawExp, usedToday) {
  const policy = DAILY_PRACTICE_POLICY;
  const used = Math.max(0, isFiniteNumber(usedToday) ? usedToday : 0);
  const raw = Math.max(0, isFiniteNumber(rawExp) ? rawExp : 0);
  const fullPart = Math.min(raw, Math.max(0, policy.fullRateExp - used));
  const reducedRoom = Math.max(0, policy.reducedRateExp - Math.max(used, policy.fullRateExp));
  const reducedPart = Math.min(raw - fullPart, reducedRoom);
  return Math.round(fullPart + reducedPart * policy.reducedMultiplier);
}

/** Provisional pass and quality thresholds; calibrate from measured study sessions. */
export const CHECKPOINT_PASS_THRESHOLD = 0.7;
export const QUALITY_BONUS_THRESHOLD = 0.8;
export const QUALITY_BONUS_CAP = 0.2;

/** Universal, non-spendable rewards. Unlocks follow the global level, never module XP. */
export const UNIVERSAL_REWARD_UNLOCKS = Object.freeze([
  { level: 2, id: "first-light", slot: "title", name: "First Light", description: "Your first global level-up." },
  { level: 5, id: "scholars-mark", slot: "emblem", name: "Scholar's Mark", description: "A mark earned through steady cross-discipline learning." },
  { level: 10, id: "polymath", slot: "title", name: "Polymath", description: "Progress across disciplines has reached double-digit level." },
  { level: 10, id: "polymath-glow", slot: "effect", name: "Polymath Glow", description: "A luminous profile effect for sustained study." },
  { level: 15, id: "wayfinder", slot: "emblem", name: "Wayfinder", description: "A sign of progress through multiple domains." },
  { level: 20, id: "keeper-of-knowledge", slot: "title", name: "Keeper of Knowledge", description: "A long-term commitment to learning across fields." },
  { level: 20, id: "radiant-archive", slot: "effect", name: "Radiant Archive", description: "A brighter archive appearance earned through continued work." },
  { level: 25, id: "luminous-archive", slot: "emblem", name: "Luminous Archive", description: "A rare emblem for a long learning journey." },
  { level: 30, id: "limitless-sigil", slot: "emblem", name: "Limitless Sigil", description: "An emblem for sustained global progression." },
  { level: 30, id: "limitless-aura", slot: "effect", name: "Limitless Aura", description: "A distinctive profile effect for high global progression." },
]);

export function unlockedRewardsForLevel(value) {
  const level = Math.max(1, Math.floor(isFiniteNumber(value) ? value : 1));
  return UNIVERSAL_REWARD_UNLOCKS
    .filter((reward) => reward.level <= level)
    .map((reward) => ({ ...reward }));
}

export function nextRewardForLevel(value) {
  const level = Math.max(1, Math.floor(isFiniteNumber(value) ? value : 1));
  const next = UNIVERSAL_REWARD_UNLOCKS.find((reward) => reward.level > level);
  return next ? { ...next } : null;
}

export const REWARD_SOURCE_REGISTRY = Object.freeze([
  {
    moduleId: "probability",
    label: "Probability",
    storageKey: "hc3-progress-v3",
    shape: "rewardLedger",
  },
  {
    moduleId: "logical-reasoning",
    label: "Logical Reasoning",
    storageKey: "lr-progress-v1",
    shape: "rewardLedger",
  },
  {
    moduleId: "linear-algebra",
    label: "Linear Algebra",
    storageKey: "la-progress-v1",
    shape: "rewardLedger",
  },
  {
    moduleId: "math-trainer",
    label: "Math Trainer",
    storageKey: "limitless-math-lsr1-v1",
    shape: "rewardLedger",
  },
  {
    moduleId: "bookkeys",
    label: "Bookkeys",
    storageKey: "bookkeys-lsr1-v1",
    shape: "rewardLedger",
  },
  {
    moduleId: "metallurgy-mt201",
    label: "MT201 · Metallurgical Thermodynamics",
    storageKey: "mm-mt201-v1",
    shape: "rewardLedger",
  },
  {
    moduleId: "metallurgy-mt202",
    label: "MT202 · Physical Metallurgy",
    storageKey: "mm-mt202-v1",
    shape: "rewardLedger",
  },
  {
    moduleId: "metallurgy-mt203",
    label: "MT203 · Polymer Science",
    storageKey: "mm-mt203-v1",
    shape: "rewardLedger",
  },
  {
    moduleId: "personal-projects",
    label: "Personal Projects",
    storageKey: "limitless-lsr1-personal-projects-v1",
    shape: "rewardLedger",
  },
  {
    moduleId: "competitive-programming",
    label: "Competitive Programming",
    storageKey: "limitless-competitive-programming-lsr1-v1",
    shape: "rewardLedger",
  },
]);

const ACTIVITY_CLASSES = new Set(Object.keys(ACTIVITY_CLASS_DEFS));
const DIFFICULTY_TIERS = new Set(Object.keys(DIFFICULTY_MULTIPLIER));

const isRecord = (value) =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const isString = (value) => typeof value === "string" && value.trim().length > 0;
const isFiniteNumber = (value) => typeof value === "number" && Number.isFinite(value);
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function localDayKey(timestamp) {
  const d = new Date(timestamp);
  if (!Number.isFinite(d.getTime())) return "";
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}

export function sanitiseRewardRecord(value) {
  if (!isRecord(value)) return null;
  if (value.policyVersion !== REWARD_POLICY_VERSION) return null;
  if (!isString(value.eventId) || !isString(value.moduleId) || !isString(value.itemId)) return null;
  if (!isFiniteNumber(value.ts) || value.ts <= 0) return null;
  if (!isString(value.activityClass) || !ACTIVITY_CLASSES.has(value.activityClass)) return null;
  if (!isString(value.difficulty) || !DIFFICULTY_TIERS.has(value.difficulty)) return null;
  if (!isFiniteNumber(value.totalExp) || value.totalExp < 0) return null;
  if (!isFiniteNumber(value.baseExp) || value.baseExp < 0) return null;
  if (!isFiniteNumber(value.difficultyMultiplier) || value.difficultyMultiplier <= 0) return null;
  if (typeof value.eligible !== "boolean" || typeof value.countsTowardRepeatCap !== "boolean") return null;

  const exp = (candidate) => isFiniteNumber(candidate) && candidate >= 0 ? Math.round(candidate) : 0;
  return {
    policyVersion: REWARD_POLICY_VERSION,
    eventId: value.eventId,
    moduleId: value.moduleId,
    itemId: value.itemId,
    ts: Math.round(value.ts),
    activityClass: value.activityClass,
    difficulty: value.difficulty,
    completionEvidence: isString(value.completionEvidence) ? value.completionEvidence : "unspecified",
    completed: value.completed === true,
    eligible: value.eligible,
    reason: isString(value.reason) ? value.reason : (value.eligible ? "awarded" : "not-eligible"),
    countsTowardRepeatCap: value.countsTowardRepeatCap,
    repeatOrdinal: Math.max(0, Math.round(isFiniteNumber(value.repeatOrdinal) ? value.repeatOrdinal : 0)),
    baseExp: Math.round(value.baseExp),
    difficultyMultiplier: value.difficultyMultiplier,
    correctnessWeight: isFiniteNumber(value.correctnessWeight) ? clamp(value.correctnessWeight, 0, 1) : 1,
    qualityBonus: exp(value.qualityBonus),
    passBonus: exp(value.passBonus),
    totalExp: exp(value.totalExp),
    checkpointId: isString(value.checkpointId) ? value.checkpointId : null,
  };
}

export function sanitiseRewardRecords(raw) {
  if (!Array.isArray(raw)) return [];
  const seen = new Set();
  const valid = [];
  for (const item of raw) {
    const record = sanitiseRewardRecord(item);
    if (!record || seen.has(record.eventId)) continue;
    seen.add(record.eventId);
    valid.push(record);
  }
  return valid;
}

// Compact historical LSR-1 records into dictionary-backed tuples. Event IDs,
// daily repeat evidence and checkpoint identities remain lossless; only JSON
// property-name repetition is removed. The newest twenty records stay expanded.
export const REWARD_ARCHIVE_VERSION = 1;
export const REWARD_RECENT_RECORD_LIMIT = 20;
const ARCHIVE_STRING_FIELDS = [0, 1, 2, 4, 5, 6, 9, 17];
const ARCHIVE_RECORD_WIDTH = 18;

export function decodeRewardLedgerArchive(raw) {
  if (!isRecord(raw) || raw.version !== REWARD_ARCHIVE_VERSION ||
      !Array.isArray(raw.strings) || !Array.isArray(raw.records)) return [];
  const strings = raw.strings;
  if (!strings.every((value) => typeof value === "string")) return [];
  const decoded = [];
  for (const tuple of raw.records) {
    if (!Array.isArray(tuple) || tuple.length !== ARCHIVE_RECORD_WIDTH) continue;
    let valid = true;
    const values = tuple.slice();
    for (const index of ARCHIVE_STRING_FIELDS) {
      const dictionaryIndex = values[index];
      if (index === 17 && dictionaryIndex === -1) {
        values[index] = null;
        continue;
      }
      if (!Number.isInteger(dictionaryIndex) || dictionaryIndex < 0 || dictionaryIndex >= strings.length) {
        valid = false;
        break;
      }
      values[index] = strings[dictionaryIndex];
    }
    if (!valid) continue;
    const [eventId, moduleId, itemId, ts, activityClass, difficulty, completionEvidence,
      completed, eligible, reason, countsTowardRepeatCap, repeatOrdinal, baseExp,
      difficultyMultiplier, qualityBonus, passBonus, totalExp, checkpointId] = values;
    const record = sanitiseRewardRecord({
      policyVersion: REWARD_POLICY_VERSION, eventId, moduleId, itemId, ts,
      activityClass, difficulty, completionEvidence, completed, eligible, reason,
      countsTowardRepeatCap, repeatOrdinal, baseExp, difficultyMultiplier,
      qualityBonus, passBonus, totalExp, checkpointId,
    });
    if (record) decoded.push(record);
  }
  return sanitiseRewardRecords(decoded);
}

export function encodeRewardLedgerArchive(records) {
  const valid = sanitiseRewardRecords(records);
  const strings = [];
  const indices = new Map();
  const intern = (value) => {
    if (value === null) return -1;
    if (!indices.has(value)) {
      indices.set(value, strings.length);
      strings.push(value);
    }
    return indices.get(value);
  };
  const tuples = valid.map((record) => [
    intern(record.eventId), intern(record.moduleId), intern(record.itemId), record.ts,
    intern(record.activityClass), intern(record.difficulty), intern(record.completionEvidence),
    record.completed, record.eligible, intern(record.reason), record.countsTowardRepeatCap,
    record.repeatOrdinal, record.baseExp, record.difficultyMultiplier, record.qualityBonus,
    record.passBonus, record.totalExp, intern(record.checkpointId),
  ]);
  return { version: REWARD_ARCHIVE_VERSION, strings, records: tuples };
}

export function isValidRewardLedgerArchive(raw) {
  if (raw == null) return true;
  if (!isRecord(raw) || raw.version !== REWARD_ARCHIVE_VERSION ||
      !Array.isArray(raw.records) || !Array.isArray(raw.strings)) return false;
  return decodeRewardLedgerArchive(raw).length === raw.records.length;
}

export function readRewardLedger(payload) {
  if (!isRecord(payload) ||
      (payload.rewardLedger !== undefined && !Array.isArray(payload.rewardLedger)) ||
      !isValidRewardLedgerArchive(payload.rewardLedgerArchive)) return [];
  const recent = Array.isArray(payload.rewardLedger) ? sanitiseRewardRecords(payload.rewardLedger) : [];
  const archived = decodeRewardLedgerArchive(payload.rewardLedgerArchive);
  if (Array.isArray(payload.rewardLedger) && recent.length !== payload.rewardLedger.length) return [];
  const combined = sanitiseRewardRecords([...archived, ...recent]);
  return combined.length === archived.length + recent.length ? combined : [];
}

export function compactRewardLedgerPayload(payload, recentLimit = REWARD_RECENT_RECORD_LIMIT) {
  const source = isRecord(payload) ? payload : {};
  if (source.rewardLedger !== undefined && !Array.isArray(source.rewardLedger)) {
    throw new TypeError("Cannot compact an invalid reward ledger");
  }
  if (!isValidRewardLedgerArchive(source.rewardLedgerArchive)) {
    throw new TypeError("Cannot compact an invalid reward archive");
  }
  const records = readRewardLedger(source);
  const expectedCount = decodeRewardLedgerArchive(source.rewardLedgerArchive).length +
    (Array.isArray(source.rewardLedger) ? source.rewardLedger.length : 0);
  if (records.length !== expectedCount) throw new TypeError("Cannot compact malformed or duplicate reward records");
  const keep = Number.isInteger(recentLimit) && recentLimit >= 0 ? recentLimit : REWARD_RECENT_RECORD_LIMIT;
  const splitAt = Math.max(0, records.length - keep);
  return {
    ...source,
    rewardLedgerArchive: encodeRewardLedgerArchive(records.slice(0, splitAt)),
    rewardLedger: records.slice(splitAt),
  };
}

/**
 * Deterministic award calculation. A completed activity is counted even when a
 * daily repeat cap makes its EXP award zero. Duplicate event IDs never award twice.
 */
export function calculateReward(input, priorRecords = []) {
  const ts = isFiniteNumber(input?.ts) ? Math.round(input.ts) : 0;
  const activityClass = input?.activityClass;
  const difficulty = input?.difficulty;
  const moduleId = isString(input?.moduleId) ? input.moduleId : "";
  const eventId = isString(input?.eventId) ? input.eventId : "";
  const itemId = isString(input?.itemId) ? input.itemId : "";
  const completed = input?.completed === true;
  const evidence = isString(input?.completionEvidence) ? input.completionEvidence : "unspecified";
  const checkpointId = isString(input?.checkpointId) ? input.checkpointId : null;
  const quality = isFiniteNumber(input?.quality) ? clamp(input.quality, 0, 1) : 0;

  const classDef = ACTIVITY_CLASS_DEFS[activityClass];
  const baseExp = classDef ? (classDef.resolveBase ? classDef.resolveBase(input) : classDef.baseExp) : 0;
  // Some classes (rated problems) already carry difficulty in the base; no second multiplier.
  const multiplier = classDef?.difficultyMultiplier === false ? 1 : (DIFFICULTY_MULTIPLIER[difficulty] ?? 1);
  const correctnessWeight = classDef?.correctnessFloor !== undefined && isFiniteNumber(input?.correctness)
    ? classDef.correctnessFloor + (1 - classDef.correctnessFloor) * clamp(input.correctness, 0, 1)
    : 1;
  const prior = sanitiseRewardRecords(priorRecords);
  const duplicate = eventId !== "" && prior.some((r) => r.eventId === eventId);
  const day = ts > 0 ? localDayKey(ts) : "";
  const repeatCount = moduleId && itemId && day
    ? prior.filter((r) => r.moduleId === moduleId && r.itemId === itemId && localDayKey(r.ts) === day && r.countsTowardRepeatCap).length
    : 0;
  const repeatOrdinal = repeatCount + 1;
  const validActivityClass = Boolean(classDef) && (classDef.validate ? classDef.validate(input) : true);
  const basicValid =
    isString(moduleId) && isString(eventId) && isString(itemId) && ts > 0 &&
    isString(activityClass) && validActivityClass &&
    isString(difficulty) && DIFFICULTY_TIERS.has(difficulty) && isString(evidence);

  let eligible = false;
  let reason = "invalid-activity";
  let countsTowardRepeatCap = false;
  let qualityBonus = 0;
  let passBonus = 0;
  let totalExp = 0;

  // The first-pass checkpoint bonus is a separate lifetime milestone. It remains
  // payable even when the ordinary activity award has reached its daily cap.
  if (basicValid && !duplicate && completed && input?.passed === true && checkpointId) {
    const checkpointPreviouslyPassed = prior.some((r) =>
      r.moduleId === moduleId && r.checkpointId === checkpointId && r.passBonus > 0
    );
    if (!checkpointPreviouslyPassed) passBonus = 15;
  }

  if (basicValid && duplicate) {
    reason = "duplicate-event";
  } else if (basicValid && !completed) {
    reason = "incomplete";
  } else if (basicValid && repeatOrdinal > REPEAT_POLICY.fullAwardsPerItemPerDay) {
    reason = "daily-repeat-cap";
    countsTowardRepeatCap = true;
  } else if (basicValid) {
    eligible = true;
    reason = "awarded";
    countsTowardRepeatCap = true;
    qualityBonus = Math.round(baseExp * QUALITY_BONUS_CAP * clamp((quality - QUALITY_BONUS_THRESHOLD) / (1 - QUALITY_BONUS_THRESHOLD), 0, 1));
    const rawExp = Math.round(baseExp * multiplier * correctnessWeight + qualityBonus);
    let practiceExp = rawExp;
    if (classDef?.dailyBudget !== false && day && !DAILY_PRACTICE_POLICY.exemptModules.includes(moduleId)) {
      const usedToday = prior
        .filter((r) => r.moduleId === moduleId && r.eligible && localDayKey(r.ts) === day &&
          ACTIVITY_CLASS_DEFS[r.activityClass]?.dailyBudget !== false)
        // Count full-value effort (before any reduction), not EXP already paid,
        // so reduced awards still use up the budget at their true weight.
        .reduce((sum, r) => sum + Math.max(0, Math.round(r.baseExp * r.difficultyMultiplier * (r.correctnessWeight ?? 1) + r.qualityBonus)), 0);
      practiceExp = applyDailyPracticeBudget(rawExp, usedToday);
      if (practiceExp < rawExp) reason = "daily-budget-reduced";
    }
    totalExp = practiceExp + passBonus;
  }

  return sanitiseRewardRecord({
    policyVersion: REWARD_POLICY_VERSION,
    eventId: eventId || ("invalid-" + String(ts)),
    moduleId: moduleId || "unknown",
    itemId: itemId || "unknown",
    ts,
    activityClass: ACTIVITY_CLASSES.has(activityClass) ? activityClass : "micro-practice",
    difficulty: DIFFICULTY_TIERS.has(difficulty) ? difficulty : "foundational",
    completionEvidence: evidence,
    completed,
    eligible,
    reason,
    countsTowardRepeatCap,
    repeatOrdinal,
    baseExp: Math.max(0, baseExp),
    difficultyMultiplier: multiplier,
    correctnessWeight,
    qualityBonus,
    passBonus,
    totalExp,
    checkpointId,
  }) ?? {
    policyVersion: REWARD_POLICY_VERSION,
    eventId: eventId || ("invalid-" + String(Date.now())),
    moduleId: moduleId || "unknown",
    itemId: itemId || "unknown",
    ts: Math.max(1, ts),
    activityClass: "micro-practice",
    difficulty: "foundational",
    completionEvidence: evidence,
    completed: false,
    eligible: false,
    reason: "invalid-activity",
    countsTowardRepeatCap: false,
    repeatOrdinal: 0,
    baseExp: 0,
    difficultyMultiplier: 1,
    qualityBonus: 0,
    passBonus: 0,
    totalExp: 0,
    checkpointId: null,
  };
}

/**
 * Persistence adapters store checkpoint bonuses as their own uniquely identified
 * award record. calculateReward remains a pure one-activity breakdown; this helper
 * splits a first-pass bonus before writing it to an authoritative ledger.
 */
export function buildRewardRecords(input, priorRecords = []) {
  const calculated = calculateReward(input, priorRecords);
  if (!calculated.passBonus || !calculated.checkpointId) return [calculated];

  const activityRecord = sanitiseRewardRecord({
    ...calculated,
    passBonus: 0,
    totalExp: Math.max(0, calculated.totalExp - calculated.passBonus),
  });
  const bonusRecord = sanitiseRewardRecord({
    ...calculated,
    eventId: "lsr1:pass-bonus:" + calculated.moduleId + ":" + calculated.checkpointId,
    itemId: "checkpoint-pass:" + calculated.checkpointId,
    activityClass: "assessment",
    completionEvidence: "first-checkpoint-pass-bonus",
    completed: true,
    eligible: true,
    reason: "first-checkpoint-pass-bonus",
    countsTowardRepeatCap: false,
    repeatOrdinal: 0,
    baseExp: 0,
    difficultyMultiplier: 1,
    qualityBonus: 0,
    passBonus: calculated.passBonus,
    totalExp: calculated.passBonus,
  });
  return [activityRecord, bonusRecord].filter(Boolean);
}

export function levelForExp(value) {
  const exp = Math.max(0, Math.floor(isFiniteNumber(value) ? value : 0));
  let level = 1;
  let currentLevelStart = 0;
  let required = 100;
  while (exp >= currentLevelStart + required && level < 100000) {
    currentLevelStart += required;
    level += 1;
    required = 100 + 25 * (level - 1);
  }
  const nextLevelAt = currentLevelStart + required;
  return {
    level,
    currentLevelStart,
    nextLevelAt,
    xpIntoLevel: exp - currentLevelStart,
    xpForNextLevel: required,
    xpToNextLevel: Math.max(0, nextLevelAt - exp),
    progressPct: Math.round(clamp((exp - currentLevelStart) / required, 0, 1) * 100),
  };
}

export function summariseRewards(records) {
  const valid = sanitiseRewardRecords(records);
  const byModule = new Map();
  for (const record of valid) {
    if (record.totalExp <= 0 || !record.eligible) continue;
    const old = byModule.get(record.moduleId) ?? { moduleId: record.moduleId, exp: 0, awards: 0 };
    old.exp += record.totalExp;
    old.awards += 1;
    byModule.set(record.moduleId, old);
  }
  const awarded = valid.filter((record) => record.totalExp > 0 && record.eligible);
  const totalExp = awarded.reduce((sum, record) => sum + record.totalExp, 0);
  return {
    totalExp,
    awardCount: awarded.length,
    level: levelForExp(totalExp),
    unlockedRewards: unlockedRewardsForLevel(levelForExp(totalExp).level),
    nextReward: nextRewardForLevel(levelForExp(totalExp).level),
    byModule: [...byModule.values()].sort((a, b) => b.exp - a.exp),
    recentAwards: [...awarded].sort((a, b) => b.ts - a.ts).slice(0, 20),
    recordCount: valid.length,
  };
}

/** Read only explicitly registered LSR-1 module roots; never count legacy local XP. */
export function readGlobalRewardSummary(storage) {
  const all = [];
  const sources = [];
  for (const source of REWARD_SOURCE_REGISTRY) {
    let payload;
    try {
      const raw = storage?.getItem(source.storageKey);
      if (!raw) continue;
      payload = JSON.parse(raw);
    } catch {
      continue;
    }
    if (!isRecord(payload)) continue;
    const records = readRewardLedger(payload).filter((r) => r.moduleId === source.moduleId);
    all.push(...records);
    sources.push({
      moduleId: source.moduleId,
      label: source.label,
      exp: records.filter((r) => r.eligible && r.totalExp > 0).reduce((n, r) => n + r.totalExp, 0),
      awards: records.filter((r) => r.eligible && r.totalExp > 0).length,
    });
  }
  const summary = summariseRewards(all);
  return { ...summary, sources, registeredModules: REWARD_SOURCE_REGISTRY.map(({ moduleId, label }) => ({ moduleId, label })) };
}

export function dispatchRewardUpdate() {
  if (typeof window !== "undefined" && typeof window.dispatchEvent === "function") {
    window.dispatchEvent(new Event("limitless:rewards-updated"));
  }
}
