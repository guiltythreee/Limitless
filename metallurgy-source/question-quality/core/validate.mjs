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


/**
 * Bank-level diagnostics are intentionally separate from per-question validity.
 * A passing item-level check cannot hide duplicate identities or bank-wide answer patterns. The owning module reports these diagnostics without mutating the bank.
 * Exact duplicates are deterministic; semantic similarity remains a human review task.
 */
export function summarizeQuestionBank(questions = []) {
  const source = Array.isArray(questions) ? questions : [];
  const countBy = (items) => {
    const counts = new Map();
    for (const item of items) counts.set(item, (counts.get(item) || 0) + 1);
    return Object.fromEntries([...counts].sort(([a], [b]) => String(a).localeCompare(String(b))));
  };
  const ids = source.map(question => question?.id || "(missing-id)");
  const stems = source.map(question => typeof question?.stem === "string"
    ? question.stem.trim().replace(/\\s+/g, " ").toLowerCase() : "").filter(Boolean);
  const formatCounts = countBy(source.map(question => question?.format || "(missing-format)"));
  const difficultyCounts = countBy(source.map(question =>
    Number.isInteger(question?.difficulty?.level) && Number.isInteger(question?.difficulty?.scale)
      ? question.difficulty.level + "/" + question.difficulty.scale : "(missing)"));
  const answerPositions = [];
  for (const question of source) {
    if (question?.format !== "single-choice" || !Array.isArray(question.options)) continue;
    const index = question.options.findIndex(option => option?.correct === true);
    if (index >= 0) answerPositions.push(String(index + 1));
  }
  const answerPositionCounts = countBy(answerPositions);
  const answerTotal = answerPositions.length;
  const answerPositionDistribution = Object.fromEntries(Object.entries(answerPositionCounts).map(([position, count]) =>
    [position, answerTotal ? Number((count / answerTotal * 100).toFixed(1)) : 0]));
  const duplicateIds = Object.entries(countBy(ids)).filter(([, count]) => count > 1).map(([id]) => id);
  const duplicateStems = Object.entries(countBy(stems)).filter(([, count]) => count > 1).map(([stem]) => stem);
  const diagnostics = [];
  if (duplicateIds.length) diagnostics.push({rule:"BANK-001",severity:"error",ids:duplicateIds,
    message:"Question IDs must be unique within a bank."});
  if (duplicateStems.length) diagnostics.push({rule:"BANK-002",severity:"warning",count:duplicateStems.length,
    message:"Exact duplicate stems require review; semantic near-duplicates need separate similarity review."});
  const missingDifficultyCount = difficultyCounts["(missing)"] || 0;
  if (missingDifficultyCount) diagnostics.push({rule:"BANK-003",severity:"warning",count:missingDifficultyCount,
    message:"Some questions lack comparable difficulty metadata."});
  if (answerTotal >= 10 && Math.max(...Object.values(answerPositionCounts)) / answerTotal > 0.5) {
    diagnostics.push({rule:"BANK-004",severity:"warning",answerPositionDistribution,
      message:"Correct-option positions are concentrated; review for answer-pattern clues."});
  }
  return {questionCount:source.length,formatCounts,difficultyCounts,answerPositionDistribution,
    duplicateIds,exactDuplicateStemCount:duplicateStems.length,diagnostics};
}

export function auditQuestionBank(questions = [], profile) {
  const questionResults = validateBank(questions, profile);
  const bankSummary = summarizeQuestionBank(questions);
  return {
    questionCount:bankSummary.questionCount,
    passed:questionResults.every(result=>result.passed)
      && !bankSummary.diagnostics.some(diagnostic=>diagnostic.severity==="error"),
    questionResults,
    bankSummary,
  };
}
