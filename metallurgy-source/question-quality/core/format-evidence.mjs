/**
 * Versioned structural evidence contracts for each supported question format.
 *
 * The contracts operate on the existing NormalizedQuestion adapter view. They
 * do not create a second question schema, renderer, grading engine or bank.
 * A discipline opts in through ValidationProfile.rules.requireFormatEvidence;
 * registering or testing a contract never enrolls a live question bank.
 *
 * Structural validity does not establish answer correctness, ambiguity-free
 * wording, genuine distractor plausibility, fair difficulty or mastery.
 */
const nonEmpty = value => typeof value === "string" && value.trim().length > 0;
const isFiniteNumber = value => typeof value === "number" && Number.isFinite(value);
const uniqueStrings = values => Array.isArray(values)
  && values.every(nonEmpty) && new Set(values).size === values.length;
const isRecord = value => value !== null && typeof value === "object" && !Array.isArray(value);

export const QUESTION_FORMAT_EVIDENCE_CONTRACTS = Object.freeze({
  "single-choice": {
    version: "1.0.0",
    requiredEvidence: ["stable option IDs", "exactly one correct option", "answer key matching the correct option ID"]
  },
  "multiple-choice": {
    version: "1.0.0",
    requiredEvidence: ["at least two correct options", "stable option IDs", "answer set matching all and only marked correct options"]
  },
  "statement-selection": {
    version: "1.0.0",
    requiredEvidence: ["statement IDs and text", "declared correct statement set", "single response key matching the correct option"]
  },
  "assertion-reason": {
    version: "1.0.0",
    requiredEvidence: ["assertion and reason", "truth value of each", "explicit logical relation", "response key"]
  },
  numerical: {
    version: "1.0.0",
    requiredEvidence: ["numeric answer", "expected value", "unit or explicit unitless declaration", "tolerance/range", "precision and rounding rule"]
  },
  match: {
    version: "1.0.0",
    requiredEvidence: ["stable left/right item IDs", "complete answer mapping", "declared target-reuse policy"]
  },
  sequence: {
    version: "1.0.0",
    requiredEvidence: ["stable sequence-item IDs", "complete ordering containing each item exactly once"]
  },
  "true-false": {
    version: "1.0.0",
    requiredEvidence: ["precise proposition", "boolean answer key"]
  },
  "data-reading": {
    version: "1.0.0",
    requiredEvidence: ["resolvable data source/content ID or asset reference", "purpose", "caption", "text alternative for visual sources"]
  },
  "graph-data": {
    version: "1.0.0",
    requiredEvidence: ["resolvable graph source/content ID or asset reference", "caption and text alternative", "labeled axes with units and scales", "declared plotted series"]
  },
  "short-answer": {
    version: "1.0.0",
    requiredEvidence: ["model answer", "stable rubric criteria", "positive criterion points", "consistent total points"]
  },
  proof: {
    version: "1.0.0",
    requiredEvidence: ["precise statement", "explicit assumptions", "proof method and steps", "conclusion and verification"]
  }
});

function issue(code, message, field) {
  return { rule: code, severity: "error", message, ...(field ? { field } : {}) };
}

function validateSingleChoice(question) {
  const options = Array.isArray(question.options) ? question.options : [];
  const correct = options.filter(option => option?.correct === true);
  const key = question.answer;
  const valid = options.length >= 2
    && options.every(option => nonEmpty(option?.id) && nonEmpty(option?.text))
    && new Set(options.map(option => option.id)).size === options.length
    && correct.length === 1
    && nonEmpty(key)
    && correct[0]?.id === key;
  return valid ? [] : [issue("FORMAT-EVIDENCE-001",
    "Single-choice evidence needs unique non-empty options, exactly one correct option, and an answer key matching that option ID.", "options/answer")];
}

function validateMultipleChoice(question) {
  const options = Array.isArray(question.options) ? question.options : [];
  const correctIds = options.filter(option => option?.correct === true).map(option => option?.id);
  const answerIds = question.answer;
  const valid = options.length >= 3
    && options.every(option => nonEmpty(option?.id) && nonEmpty(option?.text))
    && new Set(options.map(option => option.id)).size === options.length
    && correctIds.length >= 2
    && uniqueStrings(answerIds)
    && answerIds.length === correctIds.length
    && [...answerIds].sort().join("|") === [...correctIds].sort().join("|");
  return valid ? [] : [issue("FORMAT-EVIDENCE-002",
    "Multiple-choice evidence needs stable options, at least two correct options, and an answer ID set matching all and only the correct options.", "options/answer")];
}

function validateStatementSelection(question) {
  const data = question.metadata?.statementSelection;
  const items = data?.items;
  const correctStatementIds = data?.correctStatementIds;
  const options = Array.isArray(question.options) ? question.options : [];
  const correctOptions = options.filter(option => option?.correct === true);
  const itemIds = Array.isArray(items) ? items.map(item => item?.id) : [];
  const itemSet = new Set(itemIds);
  const valid = Array.isArray(items) && items.length >= 2
    && items.every(item => nonEmpty(item?.id) && nonEmpty(item?.text))
    && new Set(itemIds).size === itemIds.length
    && uniqueStrings(correctStatementIds) && correctStatementIds.length > 0
    && correctStatementIds.every(id => itemSet.has(id))
    && options.length >= 2 && options.every(option => nonEmpty(option?.id) && nonEmpty(option?.text))
    && new Set(options.map(option => option.id)).size === options.length
    && correctOptions.length === 1 && correctOptions[0]?.id === question.answer;
  return valid ? [] : [issue("FORMAT-EVIDENCE-003",
    "Statement-selection evidence needs unique statement IDs/text, a non-empty valid correct-statement set, and one response option matching the answer key.", "metadata.statementSelection")];
}

function validateAssertionReason(question) {
  const data = question.metadata?.assertionReason;
  const options = Array.isArray(question.options) ? question.options : [];
  const correctOptions = options.filter(option => option?.correct === true);
  const valid = isRecord(data)
    && nonEmpty(data.assertion) && nonEmpty(data.reason)
    && typeof data.assertionTruth === "boolean"
    && typeof data.reasonTruth === "boolean"
    && nonEmpty(data.logicalRelation)
    && options.length >= 2
    && options.every(option => nonEmpty(option?.id) && nonEmpty(option?.text))
    && new Set(options.map(option => option.id)).size === options.length
    && correctOptions.length === 1 && correctOptions[0]?.id === question.answer;
  return valid ? [] : [issue("FORMAT-EVIDENCE-004",
    "Assertion–reason evidence needs separate assertion/reason text, explicit truth values, a declared logical relation and one response key.", "metadata.assertionReason")];
}

function validateNumerical(question) {
  const data = question.metadata?.numerical;
  const answer = typeof question.answer === "number" ? question.answer
    : (typeof question.answer === "string" && question.answer.trim() ? Number(question.answer) : NaN);
  const toleranceValid = isFiniteNumber(data?.tolerance) && data.tolerance >= 0;
  const rangeValid = isRecord(data?.acceptedRange)
    && isFiniteNumber(data.acceptedRange.min) && isFiniteNumber(data.acceptedRange.max)
    && data.acceptedRange.min <= data.acceptedRange.max;
  const unitValid = nonEmpty(data?.unit) || data?.unitless === true;
  const expected = data?.expectedValue;
  const withinTolerance = toleranceValid && isFiniteNumber(expected)
    && Math.abs(answer - expected) <= data.tolerance;
  const withinRange = rangeValid && isFiniteNumber(expected)
    && answer >= data.acceptedRange.min && answer <= data.acceptedRange.max;
  const valid = isRecord(data)
    && Number.isFinite(answer) && isFiniteNumber(expected)
    && unitValid && (toleranceValid || rangeValid)
    && Number.isInteger(data.precision) && data.precision >= 0
    && nonEmpty(data.roundingRule)
    && (withinTolerance || withinRange);
  return valid ? [] : [issue("FORMAT-EVIDENCE-005",
    "Numerical evidence needs a finite keyed answer/expected value, a unit or explicit unitless declaration, a valid tolerance/range, precision and rounding rule.", "metadata.numerical")];
}

function validateMatch(question) {
  const data = question.metadata?.matching;
  const left = data?.leftItems;
  const right = data?.rightItems;
  const answer = question.answer;
  const leftIds = Array.isArray(left) ? left.map(item => item?.id) : [];
  const rightIds = Array.isArray(right) ? right.map(item => item?.id) : [];
  const answerKeys = isRecord(answer) ? Object.keys(answer) : [];
  const valid = Array.isArray(left) && left.length >= 2
    && Array.isArray(right) && right.length >= 2
    && left.every(item => nonEmpty(item?.id) && nonEmpty(item?.text))
    && right.every(item => nonEmpty(item?.id) && nonEmpty(item?.text))
    && uniqueStrings(leftIds) && uniqueStrings(rightIds)
    && answerKeys.length === leftIds.length
    && [...answerKeys].sort().join("|") === [...leftIds].sort().join("|")
    && answerKeys.every(id => nonEmpty(answer[id]) && rightIds.includes(answer[id]))
    && (data.allowRightReuse === true || new Set(Object.values(answer)).size === Object.values(answer).length);
  return valid ? [] : [issue("FORMAT-EVIDENCE-006",
    "Matching evidence needs unique left/right item IDs and a complete answer mapping to declared right-side IDs, respecting the right-reuse policy.", "metadata.matching/answer")];
}

function validateSequence(question) {
  const items = question.metadata?.sequence?.items;
  const ids = Array.isArray(items) ? items.map(item => item?.id) : [];
  const answer = question.answer;
  const valid = Array.isArray(items) && items.length >= 2
    && items.every(item => nonEmpty(item?.id) && nonEmpty(item?.text))
    && uniqueStrings(ids)
    && uniqueStrings(answer)
    && answer.length === ids.length
    && [...answer].sort().join("|") === [...ids].sort().join("|");
  return valid ? [] : [issue("FORMAT-EVIDENCE-007",
    "Sequence evidence needs unique item IDs/text and an answer ordering that contains every declared item exactly once.", "metadata.sequence/answer")];
}

function validateTrueFalse(question) {
  const proposition = question.metadata?.proposition;
  const valid = nonEmpty(proposition) && typeof question.answer === "boolean";
  return valid ? [] : [issue("FORMAT-EVIDENCE-008",
    "True/false evidence needs a precise proposition and a boolean answer key.", "metadata.proposition/answer")];
}

function validateDataReading(question) {
  const data = question.metadata?.dataReference;
  const hasSource = nonEmpty(data?.contentId) || nonEmpty(data?.assetRef);
  const visualMetadataValid = !nonEmpty(data?.assetRef)
    || (nonEmpty(data?.caption) && nonEmpty(data?.altText));
  const valid = isRecord(data)
    && ["table","graph","dataset","experiment"].includes(data.kind)
    && hasSource && nonEmpty(data.purpose) && visualMetadataValid;
  return valid ? [] : [issue("FORMAT-EVIDENCE-009",
    "Data-reading evidence needs a declared table/graph/dataset/experiment source, a stable content ID or asset reference, purpose, and caption/text alternative for visual assets.", "metadata.dataReference")];
}

function validateGraphData(question) {
  const data = question.metadata?.graphData;
  const validAxis = axis => isRecord(axis)
    && nonEmpty(axis.label) && nonEmpty(axis.unit)
    && ["linear","logarithmic","categorical","time"].includes(axis.scale);
  const hasSource = nonEmpty(data?.contentId) || nonEmpty(data?.assetRef);
  const valid = isRecord(data)
    && hasSource && nonEmpty(data.caption) && nonEmpty(data.altText)
    && validAxis(data.xAxis) && validAxis(data.yAxis)
    && Array.isArray(data.series) && data.series.length > 0
    && data.series.every(series => nonEmpty(series?.id) && nonEmpty(series?.label))
    && new Set(data.series.map(series => series.id)).size === data.series.length;
  return valid ? [] : [issue("FORMAT-EVIDENCE-010",
    "Graph-data evidence needs a source/content ID or asset reference, caption/text alternative, labeled axes with units/scales, and uniquely identified plotted series.", "metadata.graphData")];
}

function validateShortAnswer(question) {
  const rubric = question.metadata?.responseRubric;
  const criteria = rubric?.criteria;
  const ids = Array.isArray(criteria) ? criteria.map(item => item?.id) : [];
  const pointSum = Array.isArray(criteria)
    ? criteria.reduce((sum, item) => sum + (isFiniteNumber(item?.maxPoints) ? item.maxPoints : NaN), 0)
    : NaN;
  const valid = isRecord(rubric)
    && nonEmpty(question.metadata?.modelAnswer)
    && Array.isArray(criteria) && criteria.length > 0
    && criteria.every(item => nonEmpty(item?.id) && nonEmpty(item?.description)
      && isFiniteNumber(item.maxPoints) && item.maxPoints > 0)
    && uniqueStrings(ids)
    && isFiniteNumber(rubric.totalPoints) && rubric.totalPoints > 0
    && pointSum === rubric.totalPoints;
  return valid ? [] : [issue("FORMAT-EVIDENCE-011",
    "Short-answer evidence needs a model answer, unique rubric criteria with positive points, and a total equal to the sum of criterion points.", "metadata.responseRubric")];
}

function validateProof(question) {
  const data = question.metadata?.proof;
  const valid = isRecord(data)
    && nonEmpty(data.statement)
    && Array.isArray(data.assumptions)
    && data.assumptions.every(nonEmpty)
    && nonEmpty(data.method)
    && Array.isArray(data.steps) && data.steps.length > 0 && data.steps.every(nonEmpty)
    && nonEmpty(data.conclusion)
    && nonEmpty(data.verification);
  return valid ? [] : [issue("FORMAT-EVIDENCE-012",
    "Proof evidence needs the precise statement, an explicit assumptions list (which may be empty), method, proof steps, conclusion and a verification/check strategy.", "metadata.proof")];
}

const validators = Object.freeze({
  "single-choice": validateSingleChoice,
  "multiple-choice": validateMultipleChoice,
  "statement-selection": validateStatementSelection,
  "assertion-reason": validateAssertionReason,
  numerical: validateNumerical,
  match: validateMatch,
  sequence: validateSequence,
  "true-false": validateTrueFalse,
  "data-reading": validateDataReading,
  "graph-data": validateGraphData,
  "short-answer": validateShortAnswer,
  proof: validateProof
});

export function validateQuestionFormatEvidence(question) {
  if (!question || typeof question !== "object") {
    return [issue("FORMAT-EVIDENCE-000","Question record is required for format evidence validation.","question")];
  }
  const validate = validators[question.format];
  if (!validate) return [issue("FORMAT-EVIDENCE-999",
    "No structural evidence contract is registered for this question format.","format")];
  return validate(question);
}
