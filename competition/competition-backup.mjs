import { readRewardLedger, isValidRewardLedgerArchive } from "../shared/rewards.mjs";
import { isValidCodeforcesAttemptArchive, CODEFORCES_ACCOUNT_HISTORY_STORAGE_KEY } from "./codeforces-sync.mjs";
import { sanitiseCodeforcesRevisionState } from "./learning-intelligence.mjs";

export { CODEFORCES_ACCOUNT_HISTORY_STORAGE_KEY };

export const CODEFORCES_SYNC_STORAGE_KEY = "limitless.competition.codeforces-learning.v1";
export const COMPETITION_REWARD_STORAGE_KEY = "limitless-competitive-programming-lsr1-v1";
export const CP_LEARNING_CENTRE_STORAGE_KEY = "limitless.cp.learning-centre.v1";
export const CODEFORCES_RED_TRAINING_STORAGE_KEY = "limitless.codeforces-red.training.v1";

const isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);

function readStoredJsonForBackup(storage, key) {
  let raw;
  try {
    raw = storage.getItem(key);
  } catch {
    throw new Error("Competition backup could not read storage key: " + key);
  }
  if (raw === null || raw === undefined) return null;
  try {
    return JSON.parse(raw);
  } catch {
    throw new Error("Competition backup found malformed JSON in storage key: " + key);
  }
}

function validLearningCentre(value) {
  return isRecord(value) && isRecord(value.checks) &&
    Object.values(value.checks).every((checked) => typeof checked === "boolean");
}

function validCodeforcesRedTraining(value) {
  if (!isRecord(value) || !isRecord(value.checks) || !isRecord(value.resourceChecks) ||
      !isRecord(value.weekly) || !isRecord(value.weeklyManual) || !Array.isArray(value.ready)) return false;
  if (Object.values(value.checks).some((tasks) => !Array.isArray(tasks) ||
      tasks.some((task) => !Number.isSafeInteger(task) || task < 0))) return false;
  if (Object.values(value.resourceChecks).some((checked) => typeof checked !== "boolean")) return false;
  if (!Number.isFinite(value.weekly.solved) || value.weekly.solved < 0 ||
      !Number.isFinite(value.weekly.contests) || value.weekly.contests < 0 ||
      !Number.isFinite(value.weeklyManual.contests) || value.weeklyManual.contests < 0 ||
      value.ready.some((stage) => !Number.isSafeInteger(stage) || stage < 0)) return false;
  return true;
}

/** Version 4 adds the two module-owned, device-local CP checklists. */
export function createCompetitionBackup(storage, state, exportedAt = new Date().toISOString()) {
  if (!storage || typeof storage.getItem !== "function") {
    throw new TypeError("Competition backup requires readable storage");
  }
  const backup = {
    version: 4,
    exportedAt,
    data: state,
    codeforcesLearning: readStoredJsonForBackup(storage, CODEFORCES_SYNC_STORAGE_KEY),
    codeforcesAccountHistories: readStoredJsonForBackup(storage, CODEFORCES_ACCOUNT_HISTORY_STORAGE_KEY),
    codeforcesRewards: readStoredJsonForBackup(storage, COMPETITION_REWARD_STORAGE_KEY),
    cpLearningCentre: readStoredJsonForBackup(storage, CP_LEARNING_CENTRE_STORAGE_KEY),
    codeforcesRedTraining: readStoredJsonForBackup(storage, CODEFORCES_RED_TRAINING_STORAGE_KEY),
  };
  const validation = inspectBackupExtras(backup);
  if (!validation.ok) {
    throw new Error("Competition backup found invalid stored data: " + validation.error);
  }
  return backup;
}

function validCodeforcesRevisionSnapshot(value) {
  return value === undefined || (Array.isArray(value) &&
    sanitiseCodeforcesRevisionState(value).length === value.length);
}

function validCodeforcesLearning(value) {
  return isRecord(value) &&
    value.version === 1 &&
    typeof value.handle === "string" &&
    Number.isFinite(value.baselineAt) && value.baselineAt >= 0 &&
    Number.isFinite(value.lastSyncAt) && value.lastSyncAt >= 0 &&
    Array.isArray(value.seenSubmissionIds) &&
    value.seenSubmissionIds.every((id) => Number.isSafeInteger(id) && id > 0) &&
    isValidCodeforcesAttemptArchive(value.attemptsArchive) &&
    validCodeforcesRevisionSnapshot(value.revisionState) &&
    Array.isArray(value.attempts) &&
    value.attempts.every((attempt) =>
      isRecord(attempt) &&
      typeof attempt.id === "string" && attempt.id.startsWith("codeforces:") &&
      Number.isFinite(attempt.occurredAt) && attempt.occurredAt > 0
    );
}

function validCodeforcesRewards(value) {
  if (!isRecord(value) || !Array.isArray(value.rewardLedger) ||
      !isValidRewardLedgerArchive(value.rewardLedgerArchive)) return false;
  const archived = value.rewardLedgerArchive == null ? [] : value.rewardLedgerArchive.records;
  const clean = readRewardLedger(value);
  return clean.length === archived.length + value.rewardLedger.length &&
    clean.every((record) => record.moduleId === "competitive-programming");
}

function inspectBackupExtras(parsed) {
  if (!isRecord(parsed)) return { ok: false, error: "invalid-backup" };
  const hasLearning = Object.prototype.hasOwnProperty.call(parsed, "codeforcesLearning");
  const hasRewards = Object.prototype.hasOwnProperty.call(parsed, "codeforcesRewards");
  const hasAccountHistories = Object.prototype.hasOwnProperty.call(parsed, "codeforcesAccountHistories");
  const hasCpLearningCentre = Object.prototype.hasOwnProperty.call(parsed, "cpLearningCentre");
  const hasCodeforcesRedTraining = Object.prototype.hasOwnProperty.call(parsed, "codeforcesRedTraining");
  if (hasLearning && parsed.codeforcesLearning !== null && !validCodeforcesLearning(parsed.codeforcesLearning)) {
    return { ok: false, error: "invalid-codeforces-learning" };
  }
  if (hasAccountHistories && parsed.codeforcesAccountHistories !== null &&
      (!isRecord(parsed.codeforcesAccountHistories) || parsed.codeforcesAccountHistories.version !== 1 || !isRecord(parsed.codeforcesAccountHistories.accounts) ||
       Object.entries(parsed.codeforcesAccountHistories.accounts).some(([handle, value]) => !isRecord(value) || value.version !== 1 || value.handle !== handle ||
         !Array.isArray(value.seenSubmissionIds) || !value.seenSubmissionIds.every((id) => Number.isSafeInteger(id) && id > 0) || !isValidCodeforcesAttemptArchive(value.attemptsArchive) || !validCodeforcesRevisionSnapshot(value.revisionState) ||
         !Array.isArray(value.attempts) || value.attempts.some((attempt) => !isRecord(attempt) || typeof attempt.id !== "string" || !attempt.id.startsWith("codeforces:") || !Number.isFinite(attempt.occurredAt) || attempt.occurredAt <= 0))))
    return { ok: false, error: "invalid-codeforces-account-histories" };
  if (hasRewards && parsed.codeforcesRewards !== null && !validCodeforcesRewards(parsed.codeforcesRewards)) {
    return { ok: false, error: "invalid-codeforces-rewards" };
  }
  if (hasCpLearningCentre && parsed.cpLearningCentre !== null && !validLearningCentre(parsed.cpLearningCentre)) {
    return { ok: false, error: "invalid-cp-learning-centre" };
  }
  if (hasCodeforcesRedTraining && parsed.codeforcesRedTraining !== null && !validCodeforcesRedTraining(parsed.codeforcesRedTraining)) {
    return { ok: false, error: "invalid-codeforces-red-training" };
  }
  return {
    ok: true,
    hasLearning,
    hasRewards,
    hasAccountHistories,
    hasCpLearningCentre,
    hasCodeforcesRedTraining,
    codeforcesAccountHistories: parsed.codeforcesAccountHistories,
    codeforcesLearning: parsed.codeforcesLearning,
    codeforcesRewards: parsed.codeforcesRewards,
    cpLearningCentre: parsed.cpLearningCentre,
    codeforcesRedTraining: parsed.codeforcesRedTraining,
  };
}

/**
 * Restore the tracker and optional Codeforces stores together. If any write
 * fails, best-effort rollback restores every key to its pre-import value.
 * Version 2/legacy backups omit the optional fields and leave those stores alone.
 */
export function restoreCompetitionBackup(storage, primaryKey, state, parsed) {
  const extras = inspectBackupExtras(parsed);
  if (!extras.ok) return extras;

  let primaryState = state;
  const backupData = isRecord(parsed.data) ? parsed.data : null;
  // Legacy backups predate the ICPC team checklist. Preserve the current nested
  // record when importing one, rather than replacing it with the new empty default.
  if (!backupData || !Object.prototype.hasOwnProperty.call(backupData, "icpcTeam")) {
    try {
      const currentState = readStoredJsonForBackup(storage, primaryKey);
      if (isRecord(currentState) && isRecord(currentState.icpcTeam)) {
        primaryState = { ...state, icpcTeam: currentState.icpcTeam };
      }
    } catch (error) {
      if (String(error && error.message).includes("could not read storage key")) {
        return { ok: false, error: "storage-read-failed" };
      }
    }
  }

  const updates = [{ key: primaryKey, value: JSON.stringify(primaryState) }];
  if (extras.hasLearning) updates.push({
    key: CODEFORCES_SYNC_STORAGE_KEY,
    value: extras.codeforcesLearning === null ? null : JSON.stringify(extras.codeforcesLearning),
  });
  if (extras.hasAccountHistories) updates.push({
    key: CODEFORCES_ACCOUNT_HISTORY_STORAGE_KEY,
    value: extras.codeforcesAccountHistories === null ? null : JSON.stringify(extras.codeforcesAccountHistories),
  });
  if (extras.hasRewards) updates.push({
    key: COMPETITION_REWARD_STORAGE_KEY,
    value: extras.codeforcesRewards === null ? null : JSON.stringify(extras.codeforcesRewards),
  });
  // Null means the exporting device had no record; preserve the importing
  // device's local-only checklist rather than treating absence as deletion.
  if (extras.hasCpLearningCentre && extras.cpLearningCentre !== null) updates.push({
    key: CP_LEARNING_CENTRE_STORAGE_KEY,
    value: JSON.stringify(extras.cpLearningCentre),
  });
  if (extras.hasCodeforcesRedTraining && extras.codeforcesRedTraining !== null) updates.push({
    key: CODEFORCES_RED_TRAINING_STORAGE_KEY,
    value: JSON.stringify(extras.codeforcesRedTraining),
  });

  const previous = updates.map(({ key }) => storage.getItem(key));
  try {
    updates.forEach(({ key, value }) => {
      if (value === null) storage.removeItem(key);
      else storage.setItem(key, value);
    });
    return { ok: true };
  } catch {
    updates.forEach(({ key }, index) => {
      try {
        if (previous[index] === null) storage.removeItem(key);
        else storage.setItem(key, previous[index]);
      } catch { /* Continue best-effort rollback for the remaining keys. */ }
    });
    return { ok: false, error: "storage-write-failed" };
  }
}

/**
 * Reset Competition progress, all Codeforces account learning histories and
 * Competition-only rewards atomically. A failed removal restores every key.
 * Other modules' progress and reward ledgers are never touched.
 */
export function resetCompetitionData(storage, primaryKey) {
  if (!storage || typeof storage.getItem !== "function" ||
      typeof storage.removeItem !== "function" || typeof storage.setItem !== "function" ||
      typeof primaryKey !== "string" || !primaryKey.trim()) {
    return { ok: false, error: "invalid-storage" };
  }
  const keys = [...new Set([
    primaryKey,
    CODEFORCES_SYNC_STORAGE_KEY,
    CODEFORCES_ACCOUNT_HISTORY_STORAGE_KEY,
    COMPETITION_REWARD_STORAGE_KEY,
  ])];
  let previous;
  try { previous = keys.map((key) => storage.getItem(key)); }
  catch { return { ok: false, error: "storage-read-failed" }; }
  try {
    keys.forEach((key) => storage.removeItem(key));
    return { ok: true };
  } catch {
    keys.forEach((key, index) => {
      try {
        if (previous[index] === null) storage.removeItem(key);
        else storage.setItem(key, previous[index]);
      } catch { /* Continue best-effort rollback for remaining keys. */ }
    });
    return { ok: false, error: "storage-write-failed" };
  }
}
