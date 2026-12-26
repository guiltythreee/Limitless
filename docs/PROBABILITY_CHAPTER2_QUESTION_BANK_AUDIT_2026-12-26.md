# Probability Chapter 2 question-bank quality audit — 2026-12-26

**Scope:** the four published Chapter 2 lesson banks in `probability-final-bank.ts` on branch `curriculum/probability-chapter2-conditional-bayes-batch-20261226`.

**Status:** first-pass structural and duplicate-pattern triage. This is not yet a full independent cold-solve, distractor audit, or authorization to retire any item. No existing question has been removed, reordered, or rewritten in this pass.

## Preservation ledger

The Chapter 2 batch inherits the existing Probability entry and practice-progress work from its base: Chapter 1 remains directly reachable from the Probability landing page, and submissions from All Questions and chapter-scoped practice feed the same saved attempt record and progress meter. The batch itself adds eight guided open-response exercises and eight tracked MCQ companions. The guided-practice audit covers the earlier 13 exercises plus these eight (21 total).

The eight new MCQs are appended to their lesson arrays. The prior question positions remain unchanged. The question key remains `lessonId:index`; this is why retirement must not be implemented by deleting or reordering array entries.

Other preserved work represented in the existing audit/handoff records includes the targeted cold-solve work, independent numeric-response checks, printed answer-label cross-checks, pathway/coverage reconciliation, and prior question/grading regression tests. Those targeted checks must not be described as a full cold-solve of the complete bank.

## Current Chapter 2 inventory

| Lesson ID | Active items |
|---|---:|
| `conditional` | 21 |
| `conditional-independence` | 25 |
| `total-probability` | 11 |
| `bayes` | 12 |
| **Total** | **69** |

## Confirmed structural overlaps and candidates

| Lesson/key | Source ID | Pattern | First-pass disposition |
|---|---|---|---|
| `total-probability:0` | `new-R01` | Three-supplier weighted defect-rate average | Candidate canonical foundational example |
| `total-probability:2` | `legacy-319` | Two-supplier weighted defect-rate average | Strong retirement candidate if its solution/distractors add no distinct reasoning |
| `total-probability:5` | `new-R02` | Posterior supplier probability after observing a defect | Retain provisionally; compare with the three-machine posterior below |
| `total-probability:7` | `new-M02` | Posterior machine probability after observing a defect | Strong near-duplicate candidate; verify answer/distractor quality before deciding |
| `conditional-independence:11` | `bayes-foundations-b06` | One fair coin plus one double-headed coin; one observed head | Exact-pattern duplicate of `bayes:0`; candidate to retire from this lesson if the other copy is retained |
| `bayes:0` | `repair-348` | Same fair/double-headed one-toss posterior | Retain provisionally as the canonical Bayes example |

The supplier posterior items in `conditional:15`, `total-probability:5`, and `total-probability:7` also repeat the same prior-times-likelihood-over-evidence structure at different source counts. They are not automatically duplicates: the two-source and three-source versions may serve a deliberate progression. The full solution and distractor audit must determine whether each earns its place.

## Repeated model cluster requiring deeper review

The fair/biased-coin family in `conditional-independence` is not one interchangeable question set:

- `repair-302`: independence of tosses conditional on the selected coin.
- `repair-303`: posterior probability of the selected coin after one head.
- `repair-304`: marginal probability of three heads under a latent coin choice.
- `repair-305`: multi-statement reasoning about conditional versus marginal independence.
- `repair-284`: predictive probability of a second head after observing the first.

These share a model but target different conditional-independence/Bayesian-learning claims. Do not retire them solely because the story is repeated. Compare their reasoning demand, solution quality, and distractors; at most the weakest genuinely redundant calculation should be replaced.

## Similar-looking examples to preserve pending full review

- Monty Hall variants distinguish an informed host from a host who opens randomly without knowing the prize location; the six-door variant also changes the number of doors opened. These are protocol changes, not cosmetic renumberings.
- Two-child questions distinguish “at least one child is a girl”, a randomly selected child opening the door, and a boy born on a specified weekday. The information-generating mechanism changes the sample space.
- The two-test diagnostic example and the latent-signal examples require explicit conditional-independence assumptions. Keep distinct versions when they test whether the assumption holds under both hypotheses.

## Retirement engineering requirements

Current implementation facts:
- `allQuestions` is generated from lesson-local quiz arrays.
- Keys are generated as `lessonId:index`.
- `questionByKey` currently resolves the same generated catalogue.
- The key lookup is used by attempt storage/migration, test-result rendering, statistics, learning-intelligence conversion, and player session construction.
- The active list is also used for practice pools, test pools, lesson counts, progress denominators, and Studies registration.

A safe retirement design must therefore separate **active practice membership** from **historical key resolution**:
1. Preserve every original array position and key. Do not splice, reorder, or overwrite a retired item.
2. Keep a historical key-to-question lookup so old attempts, test records, drafts, and bookmarks can still resolve the original prompt and answer explanation.
3. Build active practice/test pools and active progress denominators from an explicit active catalogue that excludes retired keys.
4. Preserve access to bookmarked and historical retired items through a history/review route; do not make saved work disappear.
5. Decide and test how archived attempts contribute to analytics and lesson activity separately from active practice completion. Do not silently discard them.
6. Add regression tests proving old keys still resolve to the same source IDs, active pools exclude retired keys, active denominators shrink correctly, and existing saved attempts/bookmarks remain renderable.
7. Retire an item only after its answer, explanation, distractors, mathematical assumptions, and replacement have been independently checked.

## Next audit phase

Complete item-by-item cold-solving and distractor review for all 69 questions in these four lesson banks. For each candidate, record the exact source ID, mathematical issue or redundancy, cognitive-demand category, independent solution check, and final retain/replace/retire decision. No bank-wide cognitive-demand distribution claim is valid until all active questions have been classified.