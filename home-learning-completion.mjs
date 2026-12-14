function isRecord(value) {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function readRecord(storage, key) {
  try {
    const raw = storage.getItem(key);
    if (raw === null) return { status: "available", value: {} };
    const value = JSON.parse(raw);
    return isRecord(value)
      ? { status: "available", value }
      : { status: "unavailable", reason: "Saved progress has an invalid format." };
  } catch {
    return { status: "unavailable", reason: "Saved progress could not be read from this browser." };
  }
}

/**
 * Read a discipline-owned explicit completion array.
 * Attempts, time spent and mastery scores are deliberately not accepted here.
 */
export function readExplicitCompletion(source, storage) {
  if (!source || source.type !== "explicit-id-array" ||
      typeof source.storageKey !== "string" ||
      typeof source.field !== "string" ||
      !Number.isSafeInteger(source.totalContent) || source.totalContent < 1) {
    return { status: "untracked" };
  }

  const stored = readRecord(storage, source.storageKey);
  if (stored.status !== "available") return stored;

  const rawCompleted = stored.value[source.field];
  if (rawCompleted !== undefined && !Array.isArray(rawCompleted)) {
    return { status: "unavailable", reason: "The saved completion list is malformed." };
  }

  // Owning study apps write canonical IDs to this array. Set semantics remove
  // duplicate entries; the count is bounded by the generated canonical total.
  const completedIds = new Set(
    (Array.isArray(rawCompleted) ? rawCompleted : [])
      .filter((id) => typeof id === "string" && id.trim().length > 0),
  );
  const completed = Math.min(source.totalContent, completedIds.size);
  const total = source.totalContent;
  return {
    status: "available",
    completed,
    total,
    remaining: Math.max(0, total - completed),
    percent: Math.round((completed / total) * 100),
  };
}

/**
 * Read the CP Learning Centre's three self-managed checkpoints per module.
 * The percentage means checklist steps checked off, not Codeforces rating or
 * mastery. A module is "complete" only when all three checkpoints are true.
 */
export function readChecklistProgress(source, storage) {
  if (!source || typeof source.storageKey !== "string" ||
      !Array.isArray(source.moduleIds) || source.moduleIds.length === 0 ||
      !Array.isArray(source.checkpoints) || source.checkpoints.length === 0) {
    return { status: "untracked" };
  }
  const moduleIds = [...new Set(source.moduleIds.filter((id) => typeof id === "string" && id.trim()))];
  const checkpoints = [...new Set(source.checkpoints.filter((id) => typeof id === "string" && id.trim()))];
  if (moduleIds.length !== source.moduleIds.length || checkpoints.length !== source.checkpoints.length) {
    return { status: "unavailable", reason: "The checklist catalogue contains duplicate or invalid IDs." };
  }

  const stored = readRecord(storage, source.storageKey);
  if (stored.status !== "available") return stored;
  const rawChecks = stored.value.checks;
  if (rawChecks !== undefined && !isRecord(rawChecks)) {
    return { status: "unavailable", reason: "The saved checklist is malformed." };
  }
  const checks = rawChecks ?? {};

  let completedSteps = 0;
  let completedModules = 0;
  let inProgressModules = 0;
  for (const moduleId of moduleIds) {
    const moduleDone = checkpoints.filter((step) => checks[moduleId + ":" + step] === true).length;
    completedSteps += moduleDone;
    if (moduleDone === checkpoints.length) completedModules++;
    else if (moduleDone > 0) inProgressModules++;
  }

  const totalSteps = moduleIds.length * checkpoints.length;
  return {
    status: "available",
    completedSteps,
    totalSteps,
    percent: Math.round((completedSteps / totalSteps) * 100),
    completedModules,
    totalModules: moduleIds.length,
    inProgressModules,
    remainingModules: moduleIds.length - completedModules - inProgressModules,
  };
}

/** Build one honest progress model from the generated discipline catalogue. */
export function buildCompletionOverview(catalogue, trackers, storage) {
  const disciplines = (Array.isArray(catalogue) ? catalogue : []).map((discipline) => {
    const progress = discipline.completion
      ? readExplicitCompletion(discipline.completion, storage)
      : { status: "untracked" };
    return {
      id: discipline.id,
      title: discipline.title,
      href: discipline.href,
      progress,
      tracking: discipline.completion ? "explicit-completion" : "not-connected",
    };
  });
  const tracked = disciplines.filter((discipline) => discipline.tracking === "explicit-completion");
  const available = tracked.filter((discipline) => discipline.progress.status === "available");
  const completedLessons = available.reduce((sum, discipline) => sum + discipline.progress.completed, 0);
  const totalLessons = available.reduce((sum, discipline) => sum + discipline.progress.total, 0);
  const checklistSource = trackers?.cpLearningCentre ?? null;

  return {
    disciplines,
    trackedCurricula: tracked.length,
    availableCurricula: available.length,
    completedLessons,
    totalLessons,
    overallPercent: totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : null,
    checklist: checklistSource ? {
      title: checklistSource.title,
      href: checklistSource.href,
      ...readChecklistProgress(checklistSource, storage),
    } : { status: "untracked" },
  };
}
