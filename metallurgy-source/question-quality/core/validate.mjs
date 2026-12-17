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
        const wordCount = rationale ? rationale.split(/\\s+/).filter(Boolean).length : 0;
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
