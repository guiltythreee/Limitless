# Limitless Question Quality Engine

This is the shared validation foundation. It is intentionally independent of any
course's stored question schema: each course supplies an adapter that maps its
native record to `NormalizedQuestion`, then selects a profile by both discipline
and question format.

## Architecture

- `core/types.ts`: shared normalized contracts.
- `core/validate.mjs`: format-neutral validation runner.
- `profiles/`: versioned discipline/format profiles.
- Course adapters remain beside their existing question banks; they must not
  rewrite chapter ids, question ids, or persisted attempt data.

## Current support

- Shared validation contracts and runner for all declared question formats.
- Optional single-choice rules for stable option IDs, distractor-specific rationales,
  misconception tags, and heuristic length-giveaway warnings.
- The MT203 adapter now preserves legacy distractor explanations and misconception
  tags when they exist. This does not automatically enroll a bank in the stricter
  profile or certify distractor plausibility.
- MT203's existing MCQ-QS validator remains the authoritative legacy audit until
  its complete-bank output is compared with the normalized engine on a reviewed
  source revision.

## Adding a discipline

1. Inspect the course's actual question schema and question formats.
2. Write a lossless adapter to `NormalizedQuestion`.
3. Add a versioned profile for each format that course uses.
4. Add fixtures from real questions, including edge cases.
5. Compare old and new audit outputs before replacing any validator.
6. Enrol the course only after a human review; never infer scientific correctness
   or distractor plausibility from structural checks alone.

For single-correct MCQs, opt into `requireOptionRationales` and
`requireMisconceptionTags` only after the native adapter supplies both fields
per incorrect option. Rationales and tags stay on the option object so they
remain bound to the stable option ID when choices are reordered. Heuristics may
flag likely giveaways; plausibility and defensibility remain human review gates.

## Format-specific evidence contracts

\`core/format-evidence.mjs\` defines a versioned structural evidence contract for
all 12 normalized formats: single-choice, multiple-choice, statement-selection,
assertion–reason, numerical, match, sequence, true/false, data-reading,
graph-data, short-answer and proof.

The contracts validate format-specific evidence such as:

- A single-correct key that agrees with the stable correct-option ID; a
  multiple-correct answer set that matches every and only the correct options.
- Distinct statement IDs and a declared correct-statement set; assertion and
  reason text with separately declared truth values and a logical relation.
- Numerical expected values, explicit units/unitless status, tolerance or
  accepted range, precision and rounding rule.
- Complete match mappings and sequence permutations over stable item IDs.
- Explicit proposition/boolean key, data-source provenance, graph axes/units/
  scales/series, short-answer rubric arithmetic, and proof assumptions/steps/
  conclusion/verification.

The shared runner applies these checks only when a selected profile opts into
\`rules.requireFormatEvidence\`. Existing course profiles and live question
banks are not automatically enrolled. A discipline must first supply a
lossless adapter view, fixtures from its real source records, and a reviewed
format profile. The synthetic format suite proves that the generic validators
accept valid shapes and reject missing, malformed, conflicting and unknown
evidence; it does not establish that the answer is scientifically correct,
that wording is unambiguous, or that distractors are genuinely plausible.

## Bank-level diagnostics

Use `summarizeQuestionBank` to inspect a bank without imposing one universal
question distribution. It reports stable-ID duplicates, exact normalized
duplicate stems, source-subtopic and objective traceability, format/cognitive
skill/difficulty distributions, explanatory-feedback coverage, option
rationale and misconception-tag coverage, single-choice key validity, correct
option positions and repeated answer-position patterns.

`auditQuestionBank` combines the bank summary with the selected
question-format profile. Duplicate IDs, invalid single-choice keys and
question-level hard failures block the audit. Missing metadata, duplicate
stems, concentrated answer positions, repeated key sequences and deviations
from a profile-declared target produce review warnings.

Profiles may declare optional minimum format coverage and target format,
cognitive-skill and difficulty distributions. Each target can carry its own
tolerance. These are diagnostic comparisons, not universal quotas. Difficulty
levels are grouped by their declared scale; scales must not be compared as if
they were equivalent. Exact duplicate stems do not detect semantic
near-duplicates.

## Safety guarantees

The engine is read-only. It does not rewrite question text, alter answers,
renumber questions, migrate user progress, or change the study UI.


## Opt-in LQAS profile

The registered `general.single-choice.lqas.v1` profile requires four options, one correct answer, explanation, source and valid difficulty metadata, plus option-specific distractor rationales and misconception tags. Registration does not enroll any live bank. A discipline must explicitly select the profile only after its adapter preserves rationale/tag metadata on stable option IDs and a human reviewer accepts the evidence. Bank diagnostics remain separate from per-question checks; target distributions are review signals, not universal quotas.
