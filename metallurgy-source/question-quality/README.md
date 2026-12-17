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
