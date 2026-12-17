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

## Safety guarantees

The engine is read-only. It does not rewrite question text, alter answers,
renumber questions, migrate user progress, or change the study UI.


## Bank-level diagnostics and LQAS opt-in profile

`summarizeQuestionBank` reports duplicate IDs, exact duplicate stems, format/difficulty counts and correct-option position concentration. `auditQuestionBank` combines these diagnostics with the existing per-question validator. Duplicate IDs are errors; exact duplicate stems and concentrated key positions are review signals. These checks do not detect semantic near-duplicates or establish question correctness.

The registered `general.single-choice.lqas.v1` profile is opt-in. It requires four options, one key, an explanation, source and difficulty metadata, a rationale and misconception tag on each distractor, and warns about conspicuously long correct options. Registering the profile does not automatically enrol any existing question bank. A course owner must compare audit results and approve enforcement.

Run `npm run test:quality` from `metallurgy-source` to exercise the shared engine and discipline adapters.


No live course bank is enrolled in the LQAS profile by registration alone; explicit owner review is required before enforcement.
