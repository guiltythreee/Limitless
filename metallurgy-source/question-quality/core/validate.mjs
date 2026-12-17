/** Discipline- and format-neutral validation runner. No file or UI access. */
export function validateQuestion(question, profile) {
  const issues = [];
  const add = (rule, severity, message, field) =>
    issues.push({ rule, severity, message, ...(field ? { field } : {}) });

  if (!question || typeof question !== "object") {
    add("CORE-000", "error", "Question record is missing");
    return { questionId: "(missing-record)", profileId: profile.id, issues, passed: false };
  }

  const rules = profile.rules || {};
  if (profile.format && question.format !== profile.format) {
    add("CORE-006", "error",
      `Profile expects format "${profile.format}"; question is "${question.format ?? "(missing)"}"`, "format");
  }

  if (!question.id) add("CORE-001", "error", "Question id is missing", "id");
  if (!question.stem?.trim()) add("CORE-002", "error", "Question stem is empty", "stem");
  if (rules.requireObjectiveTraceability
    && (!Array.isArray(question.objectiveIds) || question.objectiveIds.length === 0
      || question.objectiveIds.some(id => typeof id !== "string" || !id.trim()))) {
    add("CORE-007", "error", "Question must link to at least one stable learning outcome/objective ID", "objectiveIds");
  }
  if (rules.requireCognitiveSkill && (typeof question.cognitiveSkill !== "string" || !question.cognitiveSkill.trim())) {
    add("CORE-008", "error", "Question must declare its intended cognitive skill", "cognitiveSkill");
  }
  if (rules.requireObjectiveTraceability
    && (!Array.isArray(question.objectiveIds) || question.objectiveIds.length === 0
      || question.objectiveIds.some(id => typeof id !== "string" || !id.trim()))) {
    add("CORE-007", "error", "Question must link to at least one stable learning outcome/objective ID", "objectiveIds");
  }
  if (rules.requireCognitiveSkill && (typeof question.cognitiveSkill !== "string" || !question.cognitiveSkill.trim())) {
    add("CORE-008", "error", "Question must declare its intended cognitive skill", "cognitiveSkill");
  }

  if (rules.requireAssertionReason &&
      (!question.metadata?.assertion?.trim() || !question.metadata?.reason?.trim())) {
    add("FORMAT-007", "error", "Assertion–reason format requires both assertion and reason text", "metadata");
  }
  if (rules.requireStatements &&
      (!Array.isArray(question.metadata?.statements) || question.metadata.statements.length < 2)) {
    add("FORMAT-008", "error", "Statement-selection format requires at least two source statements", "metadata.statements");
  }
  if (rules.requireTableRows &&
      (!Array.isArray(question.metadata?.tableRows) || question.metadata.tableRows.length < 1)) {
    add("FORMAT-009", "error", "Match format requires table rows", "metadata.tableRows");
  }

  if (rules.requireExplanation && !question.explanation?.trim()) {
    add("CORE-003", "error", "A worked or explanatory answer is required", "explanation");
  }
  if (rules.requireSource && !question.source?.subtopic) {
    add("CORE-004", "error", "Question must identify its source subtopic", "source.subtopic");
  }
  if (rules.requireDifficulty &&
      (!Number.isInteger(question.difficulty?.level) ||
       !Number.isInteger(question.difficulty?.scale) ||
       question.difficulty.level < 1 ||
       question.difficulty.level > question.difficulty.scale)) {
    add("CORE-005", "error", "Difficulty level must be valid for its declared scale", "difficulty");
  }

  if (question.options !== undefined && !Array.isArray(question.options)) {
    add("FORMAT-000", "error", "Options must be an array", "options");
  }
  const options = Array.isArray(question.options) ? question.options : [];
  if (rules.optionCount !== undefined && options.length !== rules.optionCount) {
    add("FORMAT-001", "error",
      `Expected ${rules.optionCount} options; found ${options.length}`, "options");
  }
  if (options.length) {
    const ids = options.map((o) => o?.id);
    if (ids.some((id) => !id) || new Set(ids).size !== ids.length) {
      add("FORMAT-002", "error", "Option identifiers must be present and unique", "options");
    }
    const correct = options.filter((o) => o?.correct === true);
    if (!rules.allowMultipleCorrect && correct.length !== 1) {
      add("FORMAT-003", "error", "Exactly one option must be marked correct", "options");
    }
    if (rules.allowMultipleCorrect && correct.length < 1) {
      add("FORMAT-004", "error", "At least one option must be marked correct", "options");
    }
    for (const option of options) {
      if (!option?.text?.trim()) add("FORMAT-005", "error", `Option ${option?.id || "?"} is empty`, "options");
      if ((rules.forbiddenOptionPatterns || []).some((pattern) => pattern.test(option?.text || ""))) {
        add("FORMAT-006", "error", "Option matches a prohibited answer-choice pattern", "options");
      }
    }

    const incorrectOptions = options.filter((option) => option?.correct !== true);
    if (rules.requireOptionRationales) {
      const minimumWords = Number.isInteger(rules.minimumOptionRationaleWords) && rules.minimumOptionRationaleWords > 0
        ? rules.minimumOptionRationaleWords : 6;
      for (const option of incorrectOptions) {
        const rationale = typeof option?.rationale === "string" ? option.rationale.trim() : "";
        const wordCount = rationale ? rationale.split(/\s+/).filter(Boolean).length : 0;
        if (!rationale) add("FORMAT-010", "error",
          `Distractor option ${option?.id || "?"} has no option-specific rationale`, "options.rationale");
        else if (wordCount < minimumWords) add("FORMAT-011", "error",
          `Distractor option ${option?.id || "?"} rationale has ${wordCount} words; at least ${minimumWords} are required`,
          "options.rationale");
      }
    }

    if (rules.requireMisconceptionTags) {
      const kebabTag = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
      for (const option of incorrectOptions) {
        if (!kebabTag.test(option?.misconceptionTag || "")) add("FORMAT-012", "error",
          `Distractor option ${option?.id || "?"} needs a stable kebab-case misconception tag`,
          "options.misconceptionTag");
      }
      if (options.some((option) => option?.correct === true && option?.misconceptionTag)) {
        add("FORMAT-013", "error", "A misconception tag must not be attached to the correct option",
          "options.misconceptionTag");
      }
    }

    if (rules.warnOptionLengthGiveaway) {
      const correct = options.filter((option) => option?.correct === true);
      const proseOptions = options.filter((option) => typeof option?.text === "string" && option.text.length > 15);
      if (correct.length === 1 && proseOptions.length === options.length && incorrectOptions.length === 3) {
        const wrongLengths = incorrectOptions.map((option) => option.text.length);
        const meanWrongLength = wrongLengths.reduce((sum, length) => sum + length, 0) / wrongLengths.length;
        const correctLength = correct[0].text.length;
        if (correctLength > Math.max(...wrongLengths) && correctLength >= 1.3 * meanWrongLength) {
          add("HEURISTIC-001", "warning",
            "Correct option is uniquely longest and materially longer than the distractor mean; review for a length giveaway",
            "options");
        }
      }
    }
  }

  if (typeof profile.validateDomain === "function") {
    issues.push(...profile.validateDomain(question));
  }

  return {
    questionId: question.id || "(missing-id)",
    profileId: profile.id,
    issues,
    passed: !issues.some((issue) => issue.severity === "error"),
  };
}

export function validateBank(questions, profile) {
  return questions.map((question) => validateQuestion(question, profile));
}


const nonEmptyString = value => typeof value === "string" && value.trim().length > 0;
const normalizeQuestionStem = value => value.normalize("NFKC").trim().replace(/\s+/g, " ").toLocaleLowerCase("en");

/**
 * Produce an inspectable bank-level quality summary.
 *
 * The summary reports evidence coverage and distributions; it does not set
 * universal quotas or infer correctness, distractor plausibility, or mastery.
 * Optional profile targets produce review signals only.
 */
export function summarizeQuestionBank(questions = [], profile = {}) {
  const source = Array.isArray(questions) ? questions : [];
  const idCounts = new Map();
  const stemCounts = new Map();
  const formatCounts = new Map();
  const cognitiveSkillCounts = new Map();
  const difficultyCounts = new Map();
  const answerPositionCounts = new Map();
  const diagnostics = [];
  const target = profile.bankTargets ?? {};
  let missingSourceCount = 0;
  let missingObjectiveCount = 0;
  let missingCognitiveSkillCount = 0;
  let missingDifficultyCount = 0;
  let missingExplanationCount = 0;
  let incorrectOptionCount = 0;
  let optionRationaleCount = 0;
  let misconceptionTagCount = 0;
  let singleChoiceCount = 0;
  let invalidSingleChoiceKeyCount = 0;
  const answerPositionSequence = [];

  for (const question of source) {
    if (nonEmptyString(question?.id)) idCounts.set(question.id, (idCounts.get(question.id) || 0) + 1);
    const stem = nonEmptyString(question?.stem) ? normalizeQuestionStem(question.stem) : "";
    if (stem) stemCounts.set(stem, (stemCounts.get(stem) || 0) + 1);

    const format = nonEmptyString(question?.format) ? question.format : "(missing-format)";
    formatCounts.set(format, (formatCounts.get(format) || 0) + 1);

    if (!nonEmptyString(question?.source?.subtopic)) missingSourceCount++;
    if (!Array.isArray(question?.objectiveIds) || question.objectiveIds.length === 0
      || question.objectiveIds.some(id => !nonEmptyString(id))) missingObjectiveCount++;
    const cognitiveSkill = nonEmptyString(question?.cognitiveSkill)
      ? question.cognitiveSkill.trim() : "(missing)";
    cognitiveSkillCounts.set(cognitiveSkill, (cognitiveSkillCounts.get(cognitiveSkill) || 0) + 1);
    if (cognitiveSkill === "(missing)") missingCognitiveSkillCount++;

    if (Number.isInteger(question?.difficulty?.level)
      && Number.isInteger(question?.difficulty?.scale)
      && question.difficulty.scale > 0
      && question.difficulty.level >= 1
      && question.difficulty.level <= question.difficulty.scale) {
      const key = question.difficulty.level + "/" + question.difficulty.scale;
      difficultyCounts.set(key, (difficultyCounts.get(key) || 0) + 1);
    } else {
      missingDifficultyCount++;
      difficultyCounts.set("(missing)", (difficultyCounts.get("(missing)") || 0) + 1);
    }

    if (!nonEmptyString(question?.explanation)) missingExplanationCount++;

    if (format === "single-choice") {
      singleChoiceCount++;
      const options = Array.isArray(question.options) ? question.options : [];
      const correctIndices = options.flatMap((option, index) => option?.correct === true ? [index] : []);
      if (correctIndices.length !== 1) {
        invalidSingleChoiceKeyCount++;
      } else {
        const position = String(correctIndices[0] + 1);
        answerPositionSequence.push(position);
        answerPositionCounts.set(position, (answerPositionCounts.get(position) || 0) + 1);
      }
      const incorrect = options.filter(option => option?.correct !== true);
      incorrectOptionCount += incorrect.length;
      for (const option of incorrect) {
        if (nonEmptyString(option?.rationale)) optionRationaleCount++;
        if (nonEmptyString(option?.misconceptionTag)) misconceptionTagCount++;
      }
    }
  }

  const duplicateIds = [...idCounts].filter(([, count]) => count > 1).map(([id]) => id).sort();
  const duplicateStems = [...stemCounts].filter(([, count]) => count > 1).map(([stem]) => stem).sort();
  const countObject = map => Object.fromEntries([...map].sort(([a], [b]) => String(a).localeCompare(String(b))));
  const formatTotal = source.length;
  const answerTotal = answerPositionSequence.length;
  const percentageCounts = (map, total) => Object.fromEntries([...map].map(([key, count]) => [
    key, total ? Number((count / total * 100).toFixed(1)) : 0,
  ]));
  const answerPositionDistribution = percentageCounts(answerPositionCounts, answerTotal);
  const formatDistribution = percentageCounts(formatCounts, formatTotal);
  const difficultyDistribution = percentageCounts(difficultyCounts, formatTotal);
  const cognitiveSkillDistribution = percentageCounts(cognitiveSkillCounts, formatTotal);

  let longestSamePositionRun = 0;
  let currentPosition = null;
  let currentRun = 0;
  for (const position of answerPositionSequence) {
    if (position === currentPosition) currentRun++;
    else {
      currentPosition = position;
      currentRun = 1;
    }
    longestSamePositionRun = Math.max(longestSamePositionRun, currentRun);
  }

  if (duplicateIds.length) diagnostics.push({
    rule: "BANK-001", severity: "error", ids: duplicateIds,
    message: "Question IDs must be unique within a bank.",
  });
  if (duplicateStems.length) diagnostics.push({
    rule: "BANK-002", severity: "warning", count: duplicateStems.length,
    message: "Exact normalized duplicate stems need review; semantic near-duplicates require separate similarity analysis.",
  });
  if (missingSourceCount) diagnostics.push({
    rule: "BANK-003", severity: "warning", count: missingSourceCount,
    message: "Questions without a source subtopic cannot be traced reliably to their authored scope.",
  });
  if (missingObjectiveCount) diagnostics.push({
    rule: "BANK-004", severity: "warning", count: missingObjectiveCount,
    message: "Questions without explicit objective IDs need outcome-traceability review.",
  });
  if (missingCognitiveSkillCount) diagnostics.push({
    rule: "BANK-005", severity: "warning", count: missingCognitiveSkillCount,
    message: "Questions without a declared cognitive skill are not included in the cognitive-skill mix.",
  });
  if (missingDifficultyCount) diagnostics.push({
    rule: "BANK-006", severity: "warning", count: missingDifficultyCount,
    message: "Questions without valid difficulty metadata are not included in comparable difficulty evidence.",
  });
  if (missingExplanationCount) diagnostics.push({
    rule: "BANK-007", severity: "warning", count: missingExplanationCount,
    message: "Questions without an explanatory solution or feedback need review.",
  });
  if (invalidSingleChoiceKeyCount) diagnostics.push({
    rule: "BANK-008", severity: "error", count: invalidSingleChoiceKeyCount,
    message: "Single-choice questions must have exactly one keyed answer.",
  });
  if (incorrectOptionCount && optionRationaleCount < incorrectOptionCount) diagnostics.push({
    rule: "BANK-009", severity: "warning", count: incorrectOptionCount - optionRationaleCount,
    message: "Some incorrect options lack option-specific rationales.",
  });
  if (incorrectOptionCount && misconceptionTagCount < incorrectOptionCount) diagnostics.push({
    rule: "BANK-010", severity: "warning", count: incorrectOptionCount - misconceptionTagCount,
    message: "Some incorrect options lack misconception tags.",
  });
  if (answerTotal >= 10) {
    // answerPositionCounts is a Map; read its values rather than object properties.
    const positionCounts = [...answerPositionCounts.values()];
    const largestCount = positionCounts.length ? Math.max(...positionCounts) : 0;
    if (largestCount / answerTotal > 0.5) diagnostics.push({
      rule: "BANK-011", severity: "warning", answerPositionDistribution,
      message: "Correct-option positions are concentrated; review for answer-pattern clues.",
    });
  }
  if (answerTotal >= 10 && longestSamePositionRun >= 4) diagnostics.push({
    rule: "BANK-012", severity: "warning", longestSamePositionRun,
    message: "A long run of identical correct-option positions may reveal a key sequence pattern.",
  });

  let repeatedAnswerPattern = null;
  for (let period = 2; period <= Math.min(4, Math.floor(answerTotal / 3)); period++) {
    let runStart = 0;
    let runLength = 0;
    for (let index = period; index < answerPositionSequence.length; index++) {
      if (answerPositionSequence[index] === answerPositionSequence[index - period]) {
        runLength++;
      } else {
        runStart = index - period + 1;
        runLength = 0;
      }
      const candidateLength = index - runStart + 1;
      const candidatePattern = answerPositionSequence.slice(runStart, runStart + period);
      if (candidateLength >= period * 3
        && new Set(candidatePattern).size > 1
        && (!repeatedAnswerPattern || candidateLength > repeatedAnswerPattern.length)) {
        repeatedAnswerPattern = {
          period,
          length: candidateLength,
          startIndex: runStart,
          pattern: candidatePattern,
        };
      }
    }
  }
  if (repeatedAnswerPattern) diagnostics.push({
    rule: "BANK-015", severity: "warning", repeatedAnswerPattern,
    message: "A repeated multi-position answer sequence appears in the bank; review whether option order reveals a predictable key pattern.",
  });

  for (const requiredFormat of target.minimumFormatCoverage ?? []) {
    if ((formatCounts.get(requiredFormat) ?? 0) === 0) diagnostics.push({
      rule: "BANK-013", severity: "warning", format: requiredFormat,
      message: "The profile's question-bank target includes a format not represented in this bank.",
    });
  }

  const compareDistributionTarget = (actualDistribution, targetMap, tolerance, label, rule) => {
    const comparisons = [];
    if (!targetMap || typeof targetMap !== "object") return comparisons;
    for (const [key, targetPercent] of Object.entries(targetMap)) {
      if (!Number.isFinite(targetPercent) || targetPercent < 0 || targetPercent > 100) {
        diagnostics.push({
          rule: "BANK-016", severity: "warning", label, key, targetPercent,
          message: "A bank distribution target must be a percentage from 0 to 100; the invalid target was ignored.",
        });
        continue;
      }
      const actualPercent = actualDistribution[key] ?? 0;
      comparisons.push({
        key, targetPercent, actualPercent,
        differencePercentagePoints: Number((actualPercent - targetPercent).toFixed(1)),
      });
    }
    if (Number.isFinite(tolerance) && tolerance >= 0) {
      const outsideTolerance = comparisons.filter(item =>
        Math.abs(item.differencePercentagePoints) > tolerance);
      if (outsideTolerance.length) diagnostics.push({
        rule, severity: "warning", label, tolerancePercentagePoints: tolerance,
        comparisons: outsideTolerance,
        message: "Observed " + label + " mix differs from the discipline's declared target tolerance; review the sample, do not force quotas.",
      });
    }
    return comparisons;
  };

  const formatTarget = target.formatDistribution;
  const formatTargetComparison = compareDistributionTarget(
    formatDistribution, formatTarget?.formats, formatTarget?.tolerancePercentagePoints,
    "question-format", "BANK-017"
  );
  const cognitiveTarget = target.cognitiveSkillDistribution;
  const cognitiveSkillTargetComparison = compareDistributionTarget(
    cognitiveSkillDistribution, cognitiveTarget?.skills, cognitiveTarget?.tolerancePercentagePoints,
    "cognitive-skill", "BANK-018"
  );

  const difficultyTarget = target.difficultyDistribution;
  const targetComparison = [];
  const targetTolerance = Number.isFinite(difficultyTarget?.tolerancePercentagePoints)
    && difficultyTarget.tolerancePercentagePoints >= 0
    ? difficultyTarget.tolerancePercentagePoints : null;
  if (difficultyTarget && Number.isInteger(difficultyTarget.scale) && difficultyTarget.scale > 0) {
    const comparableTotal = source.filter(question =>
      question?.difficulty?.scale === difficultyTarget.scale
      && Number.isInteger(question?.difficulty?.level)
      && question.difficulty.level >= 1
      && question.difficulty.level <= difficultyTarget.scale).length;
    for (const [level, targetPercent] of Object.entries(difficultyTarget.levels ?? {})) {
      if (!Number.isFinite(targetPercent) || targetPercent < 0 || targetPercent > 100) {
        diagnostics.push({
          rule: "BANK-016", severity: "warning", level, targetPercent,
          message: "A difficulty target must be a percentage from 0 to 100; the invalid target was ignored.",
        });
        continue;
      }
      const actualCount = difficultyCounts.get(level + "/" + difficultyTarget.scale) ?? 0;
      const actualPercent = comparableTotal ? Number((actualCount / comparableTotal * 100).toFixed(1)) : 0;
      const differencePercentagePoints = Number((actualPercent - targetPercent).toFixed(1));
      targetComparison.push({
        level: Number(level), scale: difficultyTarget.scale,
        targetPercent, actualPercent, differencePercentagePoints,
      });
    }
    if (targetTolerance !== null) {
      const outsideTolerance = targetComparison.filter(item =>
        Math.abs(item.differencePercentagePoints) > targetTolerance);
      if (outsideTolerance.length) diagnostics.push({
        rule: "BANK-014", severity: "warning",
        tolerancePercentagePoints: targetTolerance,
        levels: outsideTolerance,
        message: "Observed difficulty mix differs from the course's declared target tolerance; review the sample, do not force quotas.",
      });
    }
  }

  return {
    questionCount: source.length,
    formatCounts: countObject(formatCounts),
    formatDistribution,
    cognitiveSkillCounts: countObject(cognitiveSkillCounts),
    cognitiveSkillDistribution,
    difficultyCounts: countObject(difficultyCounts),
    difficultyDistribution,
    sourceTraceability: { mapped: source.length - missingSourceCount, missing: missingSourceCount },
    objectiveTraceability: { mapped: source.length - missingObjectiveCount, missing: missingObjectiveCount },
    explanationCoverage: { present: source.length - missingExplanationCount, missing: missingExplanationCount },
    distractorEvidence: {
      incorrectOptions: incorrectOptionCount,
      rationales: optionRationaleCount,
      misconceptionTags: misconceptionTagCount,
    },
    singleChoiceAnswerKeys: { total: singleChoiceCount, invalid: invalidSingleChoiceKeyCount },
    answerPositionDistribution,
    longestSamePositionRun,
    repeatedAnswerPattern,
    duplicateIds,
    exactDuplicateStemCount: duplicateStems.length,
    targetComparison,
    formatTargetComparison,
    cognitiveSkillTargetComparison,
    diagnostics,
  };
}

/** Combine per-question validation with bank-level diagnostics. */
export function auditQuestionBank(questions = [], profile) {
  const source = Array.isArray(questions) ? questions : [];
  const questionResults = validateBank(source, profile);
  const bankSummary = summarizeQuestionBank(source, profile);
  const bankErrors = bankSummary.diagnostics.filter(item => item.severity === "error");
  return {
    questionCount: bankSummary.questionCount,
    passed: questionResults.every(result => result.passed) && bankErrors.length === 0,
    questionResults,
    bankSummary,
    diagnostics: bankSummary.diagnostics,
  };
}
