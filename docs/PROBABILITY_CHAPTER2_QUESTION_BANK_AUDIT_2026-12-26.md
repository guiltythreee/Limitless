# Probability Chapter 2 question-bank quality audit — 2026-12-26

**Scope:** the four published Chapter 2 lesson banks in `probability-final-bank.ts` on branch `curriculum/probability-chapter2-conditional-bayes-batch-20261226`.

**Status:** the initial triage was non-destructive. Later phases independently checked all answer keys and safely retired two redundant items from active practice while preserving their original historical keys and adding two replacements. Full distractor-quality certification remains open.

## Preservation ledger

The Chapter 2 batch inherits the existing Probability entry and practice-progress work from its base: Chapter 1 remains directly reachable from the Probability landing page, and submissions from All Questions and chapter-scoped practice feed the same saved attempt record and progress meter. The batch itself adds eight guided open-response exercises and eight tracked MCQ companions. The guided-practice audit covers the earlier 13 exercises plus these eight (21 total).

The eight new MCQs are appended to their lesson arrays. The prior question positions remain unchanged. The question key remains `lessonId:index`; this is why retirement must not be implemented by deleting or reordering array entries.

Other preserved work represented in the existing audit/handoff records includes the targeted cold-solve work, independent numeric-response checks, printed answer-label cross-checks, pathway/coverage reconciliation, and prior question/grading regression tests. Those targeted checks must not be described as a full cold-solve of the complete bank.

## Current Chapter 2 inventory

| Lesson ID | Active items |
|---|---:|
| `conditional` | 21 |
| `conditional-independence` | 25 |
| `total-probability` | 10 |
| `bayes` | 12 |
| **Total** | **68** |

## Confirmed structural overlaps and candidates

| Lesson/key | Source ID | Pattern | First-pass disposition |
|---|---|---|---|
| `total-probability:0` | `new-R01` | Three-supplier weighted defect-rate average | Candidate canonical foundational example |
| `total-probability:2` | `legacy-319` | Two-supplier weighted defect-rate average | Strong retirement candidate if its solution/distractors add no distinct reasoning |
| `total-probability:5` | `new-R02` | Posterior supplier probability after observing a defect | Retain provisionally; compare with the three-machine posterior below |
| `total-probability:7` | `new-M02` | Posterior machine probability after observing a defect | **Retired from active practice**; canonical machine posterior retained in Bayes foundations |
| `conditional-independence:11` | `bayes-foundations-b06` | One fair coin plus one double-headed coin; one observed head | **Retired from active practice**; canonical copy retained at `bayes:0` |
| `bayes:0` | `repair-348` | Same fair/double-headed one-toss posterior | Retain provisionally as the canonical Bayes example |

The supplier posterior items in `conditional:15` and `total-probability:5` still share the prior-times-likelihood-over-evidence structure at different source counts; they are retained provisionally as a two-to-three-source progression. The three-machine posterior at `total-probability:7` was subsequently retired in Phase 7 because it repeated that same three-source update without adding a new inference step.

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

## Retirement engineering: implemented

The implementation now separates **historical identity** from **active practice membership**:
- `allQuestions` retains the complete historical catalogue in original lesson-array order; keys remain `lessonId:index`.
- `questionByKey` resolves active and archived historical entries for old attempts and test-result rendering.
- `activeQuestions` and `activeQuestionByKey` drive new practice, tests, lesson counts, progress denominators, current statistics, mastery and learning-intelligence recommendations.
- `archivedQuestions` exposes retired entries in History when they have saved attempts, drafts or bookmarks.
- Archived entries are read-only in Practice. Their saved selections and elapsed draft time are visible; retries are disabled and the store independently rejects new attempts keyed to archived questions.
- Studies registration and current analytics count active questions only. Existing attempts, test records, bookmarks and drafts are not migrated, rewritten or deleted.

Regression coverage verifies that archived keys still resolve to their original source IDs and prompts, active pools exclude them, current denominators use active counts, and new submissions against archived keys are rejected. No lesson-local array was spliced or reordered.

## Next audit phase

Answer-key cold-solving is complete for the 69 original items and three replacements (72/72). Continue with item-by-item distractor plausibility, wording, and pedagogical-value review. The two-supplier weighted-average pair and supplier-posterior progression still need a keep/replace decision. Do not claim full distractor certification or extrapolate the Chapter 2 classification to the whole Probability bank.

## Detailed check of the first overlap candidates

The source-level prompt, options, keyed answer, and explanation were inspected for the first candidate set. This refines the initial pattern-only triage:

- `new-R01` (three-supplier weighted defect rate) and `legacy-319` (two-supplier weighted defect rate) are genuinely close routine calculations. The second adds a two-branch special case but no new theorem or substantial reasoning. Keep both only if the two-branch version is intentionally used as a prerequisite scaffold; otherwise retire/replace one after the full lesson sequence is checked.
- `new-R02` and `new-M02` both asked for a three-source posterior after observing a defect. `new-M02` is now retired in Phase 7; `new-R02` remains paired with the three-supplier total-probability exercise, while the Bayes lesson retains the canonical machine-posterior example.
- `bayes-foundations-b06` and `repair-348` were the same one-head, fair-versus-two-headed-coin posterior exercise. The conditional-independence copy is now retired; the canonical Bayes copy remains active at `bayes:0`.
- The fair/biased-coin cluster (`repair-302`, `repair-303`, `repair-304`, `repair-305`, `repair-284`) was checked at the level of the stated task and worked answer. These are **not duplicates**: they separately test conditional independence given the latent coin, posterior identification, a marginal mixture probability, conditional-versus-marginal independence, and posterior-predictive updating. Preserve them for now; improve any weak distractors or routine arithmetic only if the complete audit establishes a better replacement.
- `new-P11` (two-source supplier posterior) is another Bayes calculation in a different lesson. It may serve as a two-source bridge to three-source examples, but the course should not keep multiple such items unless their learning progression is explicit.

The three retirements and replacements are recorded in Phases 5–7. Remaining candidates are the two-supplier weighted-average pair and the supplier-posterior progression; keep them only if their scaffold role is explicit and their distractors justify the space.


## Phase 2: independent cold-solve of Total probability and Bayes (23/23)

I independently recalculated the keyed results from the prompt data for all 11 `total-probability` items and all 12 `bayes` items. No numerical answer-key mismatch was found in this pass.

### Total probability — 11 items

| Key / source | Independent result | Check |
|---|---|---|
| `total-probability:0` / `new-R01` | (0.6(0.01)+0.3(0.03)+0.1(0.10)=0.025) | Keyed 0.025 |
| `total-probability:1` / `new-R03` | (0.3(0)+0.7(5)=3.5) minutes | Keyed 3.50 |
| `total-probability:2` / `legacy-319` | (0.75(0.02)+0.25(0.06)=0.03) | Keyed 3% |
| `total-probability:3` / `new-V01` | `0.5(3.5)+0.5(7)=5.25` | Keyed 5.25 |
| `total-probability:4` / `new-V02` | By symmetry, second-card ace probability (4/52=1/13) | Keyed 1/13 |
| `total-probability:5` / `new-R02` | (0.1(0.10)/0.025=0.4) | Keyed 0.400 |
| `total-probability:6` / `legacy-320` | (0.009/(0.009+0.0495)=2/13approx0.1538) | Keyed 15.4% |
| `total-probability:7` / `new-M02` | (0.2(0.05)/[0.5(0.01)+0.3(0.02)+0.2(0.05)]=10/21) | Keyed 0.476 |
| `total-probability:8` / `new-V03` | `P(6-sided die | observed 5)=(1/6)/(1/6+1/12)=2/3` | Keyed 2/3 |
| `total-probability:9` / `ch2-total-probability-01` | (P(D)=0.33), (P(B_3mid D)=0.16/0.33=16/33) | Keyed ((0.33,16/33)) |
| `total-probability:10` / `ch2-total-probability-02` | Partition disjointness and exhaustiveness imply (sum_iP(B_imid E)=1) | Keyed partition condition |

### Bayes — 12 items (pre-retirement snapshot)

| Key / source | Independent result | Check |
|---|---|---|
| `bayes:0` / `repair-348` | ((1/2)/(1/2+1/4)=2/3) | Keyed 2/3 |
| `bayes:1` / `repair-349` | (0.08/(0.08+0.09)=8/17approx0.471) | Keyed 0.471 |
| `bayes:2` / `bayes-foundations-q1` | (0.3(0.03)/[0.5(0.02)+0.3(0.03)+0.2(0.05)]=9/29) | Keyed 9/29 |
| `bayes:3` / `bayes-foundations-q2` | (0.3(0.8)/[0.3(0.8)+0.7(0.2)]=12/19) | Keyed 12/19 |
| `bayes:4` / `new-P07` | (128/(128+99)=128/227approx0.564) | Keyed 0.564 |
| `bayes:5` / `new-N02` | (0.9^3/(0.2^3+0.5^3+0.9^3)=0.729/0.862approx0.846) | Keyed 0.846 |
| `bayes:6` / `new-F08` | (0.15(0.8)/[0.15(0.8)+0.85(0.2)]=12/29approx0.414) | Keyed 0.414 |
| `bayes:7` / `new-G01` | (0.3(0.6)/[0.3(0.6)+0.7(0.1)]=0.72) | Keyed 0.720 |
| `bayes:8` / `new-G03` | (0.7^5(0.3)/[0.7^5(0.3)+0.5^6]approx0.763) | Keyed 0.763 |
| `bayes:9` / `new-G02` | Prior odds (1:4), two likelihood ratios (4^2), posterior (4/5=0.8) | Keyed 0.800 |
| `bayes:10` / `ch2-bayes-01` | Prior odds (1:49), posterior odds (16:49), probability (16/65) | Keyed 16/65 |
| `bayes:11` / `ch2-bayes-02` | Equal priors and joint likelihoods 0.25, 0.4 give (0.25/(0.25+0.4)=5/13) | Keyed 5/13 |

**Historical result:** 23/23 numerical or logical answer keys agreed with independent calculations before the later redundancy retirements. This does not certify distractor quality, pedagogical value, wording, or the remaining 46 questions.

### Additional quality notes

- `new-R01` and `legacy-319` are two routine weighted-average examples; their difference is the number of partition cells, not a new reasoning method.
- `new-R02` and `new-M02` are both three-source posterior calculations. Their surface data differ, but the reasoning template is the same. `ch2-total-probability-01` also combines the total probability and posterior calculation, so this trio needs a progression-based keep/replace decision.
- `new-V02` is a useful symmetry/invariance check: the second card's marginal probability is unchanged even though the first card is unobserved. Its explicit total-probability expansion supports the lesson.
- The Bayes bank has varied settings (diagnostic testing, manufacturing, witness reliability, email evidence, repeated signals, and coin identification). Some are structurally standard Bayes calculations, but no additional exact duplicate was found in this 12-item subset.


## Phase 3: independent cold-solve of Conditional probability and Conditional independence (46/46)

I checked the remaining 46 Chapter 2 prompts against their keyed answers and worked explanations. The independently derived results agree with the answer keys in this pass.

### Conditional probability — 21 items

| Key / source | Independent result |
|---|---|
| `conditional:0` / `ch3-monty-hall` | Switch wins with probability (2/3) under the stated informed-host protocol. |
| `conditional:1` / `ch3-polya-urn` | Second draw matches first with probability (2/3). |
| `conditional:2` / `conditional-b06` | (4/7). |
| `conditional:3` / `partitions-total-probability-b04` | ( (0.2+0.5+0.9)/3=8/15). |
| `conditional:4` / `new-P02` | (1/2) under the explicitly uninformed random-host protocol. |
| `conditional:5` / `new-N03` | (7/11). |
| `conditional:6` / `new-N05` | `P(A pardoned | guard says B)=1/3` under the stated guard rule. |
| `conditional:7` / `new-N06` | (1/2) when a uniformly selected child opens the door and is a boy. |
| `conditional:8` / `new-F10` | (2/3), by counting the three equally likely gold-coin faces. |
| `conditional:9` / `conditional-b07` | (1/17). |
| `conditional:10` / `conditional-b09` | Statements A, B and D. |
| `conditional:11` / `partitions-total-probability-b07` | (21/128). |
| `conditional:12` / `partitions-total-probability-b08` | (0.31). |
| `conditional:13` / `partitions-total-probability-b09` | (0.55). |
| `conditional:14` / `new-P01` | (13/27). |
| `conditional:15` / `new-P11` | (0.5625). |
| `conditional:16` / `new-N01` | (1/2) under the stated uninformed random-door selection rule. |
| `conditional:17` / `new-K28` | (1/2), by exchangeability of the Pólya urn draws. |
| `conditional:18` / `new-F07` | (244/495approx0.4929). |
| `conditional:19` / `ch2-conditional-01` | ((0.06,0.30)). |
| `conditional:20` / `ch2-conditional-02` | Countable additivity follows by intersecting the disjoint family with (B), then dividing by (P(B)>0). |

### Conditional independence — 25 items

| Key / source | Independent result |
|---|---|
| `conditional-independence:0` / `conditional-independence-q2` | Neither conditional-to-marginal nor marginal-to-conditional independence implication holds in general. |
| `conditional-independence:1` / `conditional-independence-q3` | (0). |
| `conditional-independence:2` / `independence-b03` | Statements A and B (complement closure). |
| `conditional-independence:3` / `independence-b05` | (4/9). |
| `conditional-independence:4` / `independence-b06` | Pairwise independent but not mutually independent. |
| `conditional-independence:5` / `repair-302` | (0.9^2=0.81). |
| `conditional-independence:6` / `repair-303` | (9/14approx0.6429). |
| `conditional-independence:7` / `repair-304` | (0.427). |
| `conditional-independence:8` / `repair-305` | Statements A, C and D. |
| `conditional-independence:9` / `bayes-foundations-b04` | (0.02/(0.02+0.98(0.05))approx0.2899). |
| `conditional-independence:10` / `bayes-foundations-b05` | (5/17approx0.2941). |
| `conditional-independence:11` / `bayes-foundations-b06` | (2/3); same one-head double-headed-coin posterior as `bayes:0`. |
| `conditional-independence:12` / `repair-315` | (0.8). |
| `conditional-independence:13` / `repair-284` | (0.53/0.70approx0.7571). |
| `conditional-independence:14` / `ch4-k-out-of-n` | (0.972). |
| `conditional-independence:15` / `independence-b07` | (0.846). |
| `conditional-independence:16` / `independence-b09` | Statements A, C and D, after the wording clarification below. |
| `conditional-independence:17` / `conditional-independence-b07` | (1/2). |
| `conditional-independence:18` / `conditional-independence-b08` | (0.45). |
| `conditional-independence:19` / `conditional-independence-b09` | (10/19approx0.5263). |
| `conditional-independence:20` / `bayes-foundations-b08` | (0.20/0.23approx0.8696). |
| `conditional-independence:21` / `bayes-foundations-b09` | (0.12/0.52approx0.2308). |
| `conditional-independence:22` / `new-M01` | (P(T_2^+mid T_1^+)=0.09/0.18=0.5). |
| `conditional-independence:23` / `ch2-independence-01` | (operatorname{Cov}(X,Y)=0.41-0.25=0.16). |
| `conditional-independence:24` / `ch2-independence-02` | Given (X
e Y), (P(X=1,Y=1)=0) while both conditional marginals are (1/2); dependence is induced. |

### Wording defect found and corrected

The original first option in `independence-b09` asserted the product rule for every subcollection without stating the necessary mutual-independence premise. That made the option under-specified as a general statement. It now reads: **“For a mutually independent family, the product rule holds for every subcollection of size at least two.”** The answer set remains A, C and D; no key or index changed. A regression assertion now protects this qualifier.

### Combined Chapter 2 answer-key result

The 23 Total-probability/Bayes items and 46 Conditional/Conditional-independence items have now been independently recalculated: **69/69 answer keys agree**. This is an answer-key arithmetic/logical check, not yet a full quality certification: distractor validity, wording, cognitive demand, duplication, and suitability of every item still require review. The one wording defect above was fixed; no assessment item was removed or reordered.


## Phase 4: first-pass cognitive-demand classification and distractor structure

A provisional primary-demand label was assigned to each of the 69 MCQ/numeric items, based on the reasoning required by the prompt rather than its easy/medium/hard tag. The labels are intentionally single-primary-category for this first pass; some items genuinely combine categories.

| Primary demand | Count | Share |
|---|---:|---:|
| Conceptual understanding | 6 | 8.7% |
| Routine foundations | 22 | 31.9% |
| Multi-step reasoning | 27 | 39.1% |
| Unfamiliar applications | 6 | 8.7% |
| Proofs and counterexamples | 6 | 8.7% |
| Mixed advanced | 2 | 2.9% |
| **Total** | **69** | **100%** |

This is a preliminary classification, not a claim of full curriculum compliance. It exposes the main quality gap: routine examples are overrepresented, while unfamiliar applications, proofs/counterexamples, and mixed advanced reasoning are underrepresented relative to the project's target mix. Do not keep routine questions merely to preserve volume; replace weak repetitions with genuinely different reasoning.

The eight new guided open-response additions have their own independently recorded batch classification (3 multi-step, 1 unfamiliar application, 2 proofs, 2 counterexamples). They are a separate exercise set and are not silently blended into the 69-item MCQ-bank distribution above.

### Distractor/explanation structure scan

A structural scan of the four Chapter 2 arrays found that:
- Every multiple-choice item has an explanation containing some explicit wrong-option rationale or false-statement explanation.
- Numeric-response items have worked calculation steps.
- This only checks for the presence of explanation structure. It does not establish that every distractor is plausible, diagnostically meaningful, or free of accidental ambiguity; those still require item-by-item review.

### Replacement priorities

1. Remove the cross-lesson duplicate one-head double-headed-coin prompt from one active location while preserving its historical key.
2. **Completed in Phase 7:** retire the repeated machine-posterior item and replace it with a latent-mode reliability application.
3. Review the two-supplier weighted-average item against the three-supplier version. Keep the simpler one only if it is intentionally scaffolded and useful to the learning sequence.
4. Add at least one mixed advanced and one proof/counterexample assessment that tests a genuinely new idea rather than merely increasing arithmetic.
5. Preserve the fair/biased-coin sequence, Monty Hall host-protocol variants, and two-child information-mechanism variants unless a later item-level review finds a real flaw; their repeated settings currently serve distinct learning objectives.

The classification and replacement list are audit evidence for the next editing pass, not a set of already-executed retirements.


## Phase 5: safe retirement and replacement implemented (snapshot before Phases 6–7)

The exact duplicate one-head double-headed-coin question has now been retired from active practice:

- Historical key retained: `conditional-independence:11` (`bayes-foundations-b06`).
- Canonical active copy retained: `bayes:0` (`repair-348`).
- Replacement appended, not inserted: `conditional-independence:25` (`ch2-independence-03`).

The replacement uses a binary Markov chain with factorisation `P(X,Y,Z)=P(X)P(Y|X)P(Z|Y)`. It asks for both `P(X=1,Z=1 | Y=1)` and `P(X=1,Z=1)`. The independent derivation is:
- `P(Y=1)=1/2`, so `P(X=1 | Y=1)=3/4`.
- `P(X=1,Z=1 | Y=1)=(3/4)(4/5)=0.60`.
- `P(X=1,Z=1)=0.5[(3/4)(4/5)+(1/4)(1/5)]=0.325`.
The pair is therefore `(0.60,0.325)`. The item tests conditional independence from a Markov factorisation and distinguishes it from marginal dependence.

### Catalogue and progress contract

The source now explicitly separates:
- `allQuestions`: the complete historical catalogue, including retired keys.
- `activeQuestions`: new practice, tests, lesson counts, mastery and progress denominators.
- `archivedQuestions`: retired entries available in saved/history review.
- `questionByKey`: historical lookup, so old attempts and test results still render.
- `activeQuestionByKey`: active-only lookup for current statistics and learning insights.

The retired question remains at its original lesson-array index; the replacement is appended at index 25. No existing key is shifted or overwritten.

The practice UI now:
- excludes the retired key from All Questions, chapter practice, tests, active lesson counts, mastery pools, statistics and progress denominators;
- retains the archived prompt in saved/mistake review when applicable;
- exposes archived questions with saved attempts, drafts or bookmarks in the History view;
- resolves historical test results through the unchanged historical key lookup.

The Studies registration now counts only active questions for current lesson activity. The saved attempt payload itself is not migrated, rewritten, or deleted.

### Phase 5 snapshot counts (before Phases 6–7)

- Active bank: **639 items** — 598 MCQ and 41 numeric-response.
- Historical catalogue: **640 entries** — 599 MCQ and 41 numeric-response, including one archived MCQ.
- Chapter 2: **69 active questions** across the four lessons, plus one archived historical entry.
- Chapter 2 active lesson counts remain 21, 25, 11 and 12 respectively.
- The first replacement is independently checked; the original 69 answer-key checks remain recorded above, for 70 verified catalogue entries.

Regression coverage now checks active/archive counts, historical lookup for the retired key, absence from active practice, unique Chapter 2 source IDs, and unchanged keys for all prior additions. The Probability question test file remains at 67 top-level tests.

**Still open:** the remaining supplier/manufacturing posterior near-duplicates have not been retired. They need a progression-aware decision and independently checked replacements. The full distractor and cognitive-demand review also remains open.


## Phase 6: retire a misplaced duplicate posterior and add a non-transitivity counterexample (snapshot before Phase 7)

A second routine item was removed from active practice: `conditional-independence:10` (`bayes-foundations-b05`). It asks for a three-machine posterior after observing a defect. The same manufacturing-posterior pattern is already taught in the total-probability and Bayes lessons, so this item did not test conditional independence and added little beyond another set of percentages.

Its historical entry remains at index 10. The replacement was appended at `conditional-independence:26` (`ch2-independence-04`), and the previous Markov-chain replacement remains at index 25.

The new counterexample uses A=U, B=V and D=U XOR N, with U, V and N mutually independent conditional on the binary state C. Given C=1:
- P(A=1)=0.8.
- P(D=1)=0.8(0.8)+0.2(0.2)=0.68.
- P(A=1,D=1)=P(U=1,N=0)=0.8(0.8)=0.64.
- The product of the marginals is 0.8(0.68)=0.544.
Therefore A and D are not conditionally independent given C, even though A and B are conditionally independent given C, and B and D are conditionally independent given C. This is a non-transitivity counterexample, not another coin or supplier calculation.

### Second retirement ledger

- Retired historical key: `conditional-independence:10` (`bayes-foundations-b05`); its canonical machine-posterior practice remains in the total-probability/Bayes sequence.
- Retired historical key: `conditional-independence:11` (`bayes-foundations-b06`); its canonical one-head double-headed-coin example remains at `bayes:0`.
- Active replacements: `conditional-independence:25` (`ch2-independence-03`, Markov chain) and `conditional-independence:26` (`ch2-independence-04`, non-transitivity).
- Both retired keys remain in `questionByKey` and `archivedQuestions`; neither appears in `activeQuestions` or `activeQuestionByKey`.
- No existing lesson-local array position changed, and no attempt, bookmark, test record, or progress record was deleted or migrated.

The active Chapter 2 count remains 69: 21 conditional, 25 conditional-independence, 11 total-probability, and 12 Bayes. The historical Chapter 2 catalogue now contains 71 entries, two of which are archived. The full Probability catalogue contains 641 entries, with 639 active.

**Answer verification:** the 69 original items and both replacements have independently checked answers (71/71). The two retired items remain mathematically verified as historical questions; they are excluded from the active cognitive-demand distribution. The active Chapter 2 provisional classification is now 6 conceptual, 22 routine, 27 multi-step, 6 unfamiliar, 6 proof/counterexample, and 2 mixed-advanced items.


## Reconciliation with the earlier Probability curation PR #1542

I checked the open draft PR #1542 (`content/probability-priority-prune-20261225`) against the current `main` and this Chapter 2 branch so its previous Probability work would not be lost or duplicated.

The following PR #1542 Probability artifacts are already present on `main` with matching content: the 631-source final bank (apart from one explanation improvement described below), the depth additions, the earlier guided-practice additions, coverage and pathway definitions, source attributions, third-party licences, the Poisson computational lab, curriculum validation script, question tests, and the handoff/guided-practice/targeted-cold-solve audit documents. The Chapter 2 branch starts from that current-main content and adds its eight guided exercises and tracked assessment companions.

Two PR #1542 differences should **not** be copied back:
- The current-main `new-W23` explanation is clearer about the distinction between a likelihood ratio and the city population; the PR branch's older distractor explanation is superseded.
- Its `math-answer-expressions.json` contains an `M44` numeric-expression case even though M44 is a multiple-choice countable-additivity question, and its `new-W17` expression records the numerator 266 rather than the conditional probability (266/333). The current-main verification file has the corrected 19 cases.

The PR #1542 branch also deletes the legacy `probability-pack-bank*.ts` files. Those files remain in current `main`, and the current content-engine configuration references them. Their deletion is therefore not imported into this branch without a separate configuration and usage audit. PR #1542 remains a stale, unmerged draft; no cherry-pick, rebase, or merge was performed.


## Phase 7: retire the repeated machine posterior and add a latent-mode reliability application

A third routine item is now archived: `total-probability:7` (`new-M02`). It asks for a posterior machine identity after observing a defect. The same three-source posterior calculation is already represented by the supplier-posterior question in this lesson and by the machine-posterior question in the Bayes foundations lesson. Changing the production shares and defect rates did not introduce a different inference step.

The original remains at index 7 for historical resolution. A new assessment was appended at `total-probability:11` (`ch2-total-probability-03`); no existing question key moved.

The replacement models a three-component system with a hidden operating mode. Components are independent only conditional on that mode. For mode-specific failure probabilities p1, p2 and p3, the probability of at least two failures is:

`p1*p2 + p1*p3 + p2*p3 - 2*p1*p2*p3`.

This gives mode-conditional system-failure probabilities 0.098, 0.124 and 0.150. Weighting by mode probabilities 1/2, 1/3 and 1/6 gives the true system-failure probability `173/1500 = 0.115333...`.

The unconditional component-failure marginals are 1/5, 1/4 and 13/60. Incorrectly treating them as independent gives `151/1200 = 0.125833...`, not the true value. The task tests total probability over a latent partition and the failure of conditional independence to survive marginalisation. It is classified as an unfamiliar application.

### Third retirement ledger

- Retired historical key: `total-probability:7` (`new-M02`); the canonical three-machine posterior remains covered in Bayes foundations, while the supplier posterior remains in this lesson.
- New active replacement: `total-probability:11` (`ch2-total-probability-03`).
- The three retired entries remain addressable through `questionByKey` and `archivedQuestions`, but not through `activeQuestions` or `activeQuestionByKey`.
- Historical attempts, bookmarks, test-result keys and saved drafts are not deleted, rewritten, or reindexed.
- Archived questions are now explicitly read-only in Practice: prior selections, feedback, explanations, bookmarks and saved draft selections/timing remain reviewable, but the UI does not allow a retry or a new submission. The store independently rejects attempts keyed to archived questions.
- Current statistics, learning intelligence, Studies progress, lesson counts, tests and mastery pools use active question keys only.

The active Chapter 2 count remains 69: 21 conditional, 25 conditional-independence, 11 total-probability and 12 Bayes. The historical Chapter 2 catalogue contains 72 entries, three archived. The full Probability catalogue contains 642 entries, with 639 active (599 MCQ and 40 numeric-response). Historical totals are 601 MCQ and 41 numeric-response.

The active Chapter 2 provisional primary-demand classification is now 6 conceptual, 21 routine, 27 multi-step, 7 unfamiliar, 6 proof/counterexample and 2 mixed-advanced items. This is still far from the desired target distribution; the current pass is a targeted deduplication and replacement pass, not a claim that the entire bank is finished or fully compliant.


## Phase 8: remove a misplaced diagnostic item and derive the general covariance identity

A fourth item has been archived from active Chapter 2 practice: `conditional-independence:9` (`bayes-foundations-b04`). It is a standalone diagnostic-test posterior calculation, not a conditional-independence question. The Bayes lesson already teaches posterior updating from diagnostic evidence, and the Conditional Independence lesson contains a more relevant two-test conditional-independence application. Retaining another isolated posterior calculation here diluted the lesson's purpose.

The historical key remains at its original index 9. The replacement was appended at `conditional-independence:27` (`ch2-independence-05`); no published key moved.

The replacement assumes (0<P(C)<1), with A and B conditionally independent both given C and given Cᶜ. Set (p=P(C)), (a_1=P(A|C)), (a_0=P(A|C^c)), (b_1=P(B|C)), and (b_0=P(B|C^c)). The law of total covariance gives
[
\operatorname{Cov}(1_A,1_B)
=E[\operatorname{Cov}(1_A,1_B\mid C)]
+\operatorname{Cov}(E[1_A\mid C],E[1_B\mid C]).
]
The first term is zero by conditional independence within each stratum. Expanding the second gives
[
\operatorname{Cov}(1_A,1_B)
=p(1-p)(a_1-a_0)(b_1-b_0).
]
Thus marginal independence holds exactly when at least one event's conditional probability is unchanged across the two strata (under the stated (0<p<1) assumption). This is the general result underlying the numerical common-cause example at `conditional-independence:23`, rather than a new set of percentages.

### Fourth retirement ledger

- Retired historical key: `conditional-independence:9` (`bayes-foundations-b04`); it remains resolvable in historical review and is excluded from active practice.
- New active replacement: `conditional-independence:27` (`ch2-independence-05`).
- The previous three archived keys remain unchanged: `conditional-independence:10`, `conditional-independence:11`, and `total-probability:7`.
- All four archived questions remain in the historical catalogue; no attempt, bookmark, draft, test result, or progress record was deleted or rewritten.
- The new theorem question is an MCQ with a full derivation and distractor rationales. A regression test verifies the theorem's identity and the numerical special case (p=1/2), (a_1=b_1=0.9), (a_0=b_0=0.1), which yields covariance (0.16).

### Current catalogue after Phase 8

- Active Probability bank: **639 questions** — 600 MCQ and 39 numeric-response.
- Historical Probability catalogue: **643 entries** — 602 MCQ and 41 numeric-response, including four archived items (two MCQs and two numeric-response items).
- Active Chapter 2: **69 questions** — 21 Conditional, 25 Conditional Independence, 11 Total Probability, 12 Bayes.
- Historical Chapter 2: **73 entries**, including four archived items.
- The active Chapter 2 provisional primary-demand classification is now 6 conceptual, 20 routine, 27 multi-step, 7 unfamiliar applications, 7 proofs/counterexamples, and 2 mixed-advanced. This is an improvement in lesson alignment and the proof/counterexample share, but it remains materially short of the target distribution. The full distractor-plausibility and cold-solve audits remain open.


## Phase 9: close a zero-mass partition edge case in posterior normalisation

A focused mathematical review found an assumption gap in the explanation for `total-probability:10` (`ch2-total-probability-02`). The question itself is correct: for (P(E)>0) and a finite partition ((B_i)), the posterior probabilities (P(B_i\mid E)) sum to one. The earlier explanation, however, used the product (P(E\mid B_i)P(B_i)) without acknowledging that the elementary ratio definition of (P(E\mid B_i)) is unavailable when (P(B_i)=0).

The explanation now uses the assumption-safe identity directly:
[
\sum_i P(B_i\mid E)
=\frac{\sum_i P(E\cap B_i)}{P(E)}
=\frac{P(E)}{P(E)}=1.
]
Because the (B_i) form a partition, the intersections (E\cap B_i) are pairwise disjoint and have union (E). This proof permits zero-probability partition cells and does not need to define conditional likelihoods on them.

A regression assertion now checks that the published explanation explicitly covers zero-mass cells, invokes the disjoint decomposition, and does not reintroduce the undefined (P(E\mid B_i)) term.

No question key, answer, option, active count, or saved learner record changed. This is a precision correction to the worked explanation, not a new assessment or retirement.


## Phase 10: replace a repeated finite weighted-average exercise with a continuous mixture

A fifth item is archived from active Chapter 2 practice: `total-probability:2` (`legacy-319`). It asks for the weighted average defect rate of two production sources. The lesson already has a three-source weighted defect-rate question (`total-probability:0`), so changing the source count from three to two does not add a new inference step.

The original question remains at index 2 for historical review. Its replacement is appended at `total-probability:12` (`ch2-total-probability-04`); all existing keys remain fixed.

### Replacement: continuous total probability and posterior inference

Let (X\sim\operatorname{Uniform}(0,1)) be a latent quality parameter. Conditional on (X=x), an inspection succeeds with probability (x^2). For success event (E):
[
P(E)=\int_0^1 x^2\,dx=\frac13.
]
The joint probability of success and a high latent quality is
[
P(X>1/2,E)=\int_{1/2}^1x^2\,dx=\frac7{24}.
]
Therefore
[
P(X>1/2\mid E)=\frac{7/24}{1/3}=\frac78.
]

The replacement tests the continuous law of total probability, a joint-event integral, and posterior normalisation in one problem. The distractors distinguish a joint probability from its conditional version, (E[X^2]) from ((E[X])^2), and a posterior from the prior region probability.

### Fifth retirement ledger

- Retired historical key: `total-probability:2` (`legacy-319`), a repetitive two-source weighted defect-rate average.
- New active replacement: `total-probability:12` (`ch2-total-probability-04`).
- The four earlier retired keys remain unchanged: `conditional-independence:9`, `conditional-independence:10`, `conditional-independence:11`, and `total-probability:7`.
- The archived item remains resolvable through the historical key map and is absent from active practice and progress denominators. No saved attempt, bookmark, test record, draft, or prior question key was rewritten.
- A regression test checks the new source/key, answer index, integral values, and posterior (7/8).

### Catalogue after Phase 10

- Active Probability bank: **639 questions** — 600 MCQ and 39 numeric-response.
- Historical Probability catalogue: **644 entries** — 603 MCQ and 41 numeric-response, including five archived questions (three MCQs and two numeric-response items).
- Active Chapter 2: **69 questions** — 21 Conditional, 25 Conditional Independence, 11 Total Probability, 12 Bayes.
- Historical Chapter 2: **74 entries**, including five archived questions.
- Active Chapter 2 provisional primary-demand classification: 6 conceptual, 19 routine, 27 multi-step, 8 unfamiliar applications, 7 proofs/counterexamples, and 2 mixed-advanced. This is a targeted classification; it does not yet meet the desired category distribution.


## Phase 11: replace a repeated coin-posterior calculation with posterior prediction

A sixth question is archived from active Bayes practice: `bayes:5` (`new-N02`). It asks for the posterior probability of a coin with success probability 0.9 after observing three heads, using three candidate coins with equal priors. The lesson already contains several coin-identification examples with repeated successes; this one repeats the same likelihood-weighting operation without adding a distinct inference principle.

The historical question remains at index 5. Its replacement is appended at `bayes:12` (`ch2-bayes-03`), preserving every existing key.

### Replacement: Bayesian posterior predictive probability

The unknown Bernoulli parameter has prior density
[
f(\theta)=12\theta(1-\theta)^2,\qquad 0<\theta<1.
]
Given three successes and one failure, the likelihood is proportional to
[
L(\theta)=\theta^3(1-\theta).
]
The posterior density is therefore proportional to
[
\theta^4(1-\theta)^3,
]
which is a Beta(5,4) density. The next-trial predictive probability is the posterior mean:
[
P(X_5=1\mid X_1=X_2=X_3=1,X_4=0)
=\frac{B(6,4)}{B(5,4)}=\frac59.
]
The distractors deliberately separate the empirical success fraction (3/4), prior mean (2/5), and posterior mode (4/7) from the posterior predictive mean (5/9).

### Sixth retirement ledger

- Retired historical key: `bayes:5` (`new-N02`), a repeated equal-prior multi-coin posterior calculation.
- New active replacement: `bayes:12` (`ch2-bayes-03`).
- The five earlier retired keys remain unchanged: `conditional-independence:9`, `conditional-independence:10`, `conditional-independence:11`, `total-probability:2`, and `total-probability:7`.
- The old item remains resolvable through the historical question map and is excluded from active practice and progress denominators. No attempt, bookmark, draft, test record, or previous key was rewritten.
- Regression coverage checks the new source and stable key, the Beta(5,4) posterior, and the exact beta-integral ratio (B(6,4)/B(5,4)=5/9).

### Catalogue after Phase 11

- Active Probability bank: **639 questions** — 600 MCQ and 39 numeric-response.
- Historical Probability catalogue: **645 entries** — 604 MCQ and 41 numeric-response, including six archived items (four MCQs and two numeric-response items).
- Active Chapter 2: **69 questions** — 21 Conditional, 25 Conditional Independence, 11 Total Probability, 12 Bayes.
- Historical Chapter 2: **75 entries**, including six archived questions.
- Active Chapter 2 provisional primary-demand classification: 6 conceptual, 18 routine, 27 multi-step, 8 unfamiliar applications, 7 proofs/counterexamples, and 3 mixed-advanced. This remains a targeted classification rather than a full-bank certification.


## Phase 12: remove a misplaced diagnostic posterior and add a count-mixture inference problem

A seventh question is archived from active Total Probability practice: `total-probability:6` (`legacy-320`). It asks for the posterior probability of disease after a positive diagnostic test. That is a Bayes inference task, not a standalone total-probability assessment, and the Bayes lesson already contains diagnostic-test posterior practice. Keeping another base-rate calculation in this lesson did not add a distinct total-probability idea.

The old question remains at its original index for historical review. Its replacement is appended at `total-probability:13` (`ch2-total-probability-05`).

### Replacement: Poisson counts under a latent regime

Let the calm regime have prior probability (2/3) and Poisson arrival rate (1) per hour; let the turbulent regime have prior probability (1/3) and rate (3) per hour. The regime is drawn once and remains fixed for the one-hour observation interval. Conditional on rate (lambda), the zero-arrival probability is (e^{-\lambda}). Thus
[
P(N=0)=\frac23e^{-1}+\frac13e^{-3}
=\frac{2e^{-1}+e^{-3}}3.
]
Bayes' rule gives
[
P(\text{turbulent}\mid N=0)
=\frac{(1/3)e^{-3}}{(2/3)e^{-1}+(1/3)e^{-3}}
=\frac1{2e^2+1}.
]
The question also tests the failure of a common shortcut: replacing a random regime-specific rate by its mean (5/3) does not make the mixed-Poisson count a Poisson(5/3) variable.

### Seventh retirement ledger

- Retired historical key: `total-probability:6` (`legacy-320`), a diagnostic-test posterior misplaced in Total Probability.
- New active replacement: `total-probability:13` (`ch2-total-probability-05`).
- The six earlier retired keys remain unchanged: `conditional-independence:9`, `conditional-independence:10`, `conditional-independence:11`, `total-probability:2`, `total-probability:7`, and `bayes:5`.
- The old key remains resolvable in historical review; no attempt, bookmark, draft, test record, or existing key was deleted or reindexed.
- Regression coverage checks the appended source/key, correct answer, total probability expression and posterior ratio.

### Catalogue after Phase 12

- Active Probability bank: **639 questions** — 600 MCQ and 39 numeric-response.
- Historical Probability catalogue: **646 entries** — 605 MCQ and 41 numeric-response, including seven archived items (five MCQs and two numeric-response items).
- Active Chapter 2: **69 questions** — 21 Conditional, 25 Conditional Independence, 11 Total Probability, 12 Bayes.
- Historical Chapter 2: **76 entries**, including seven archived questions.
- Active Chapter 2 provisional primary-demand classification: 6 conceptual, 17 routine, 27 multi-step, 9 unfamiliar applications, 7 proofs/counterexamples, and 3 mixed-advanced. This is still a targeted classification, not a full-bank certification.


## Phase 13: correct two Bayes distractor rationales

A close distractor review found two explanation defects that a schema-only check would not detect:

1. In `bayes:0` (`repair-348`), the option (1/4) was described incorrectly. It is the joint probability of choosing the fair coin and then observing heads, not a path involving the double-headed coin. The rationale now identifies the correct joint event.
2. In `bayes:10` (`ch2-bayes-01`), the (4/53) distractor corresponds exactly to updating with only one of the two likelihood-ratio-4 signals. The previous explanation did not identify that error. The distractor (1/5) was also too arbitrary; it is replaced by (0.32), the result of incorrectly multiplying the prior probability (0.02) directly by the joint likelihood ratio (16). The revised explanation explicitly distinguishes prior odds from prior probability.

Regression assertions now protect both rationales and the new option value. Correct answers and question keys are unchanged. This is a distractor/explanation correction, not a new question or retirement.


## Phase 14: preserve the host-protocol distinction and remove a same-protocol repeat

The earlier six-door ignorant-host question at `conditional:16` (`new-N01`) used the same host protocol as the three-door ignorant-host question at `conditional:4` (`new-P02`): the host does not know the car location and opens a uniformly random subset of the other doors. The six-door version changed the number of doors but not the inference mechanism. It is archived from active practice while its historical key remains unchanged.

The replacement is appended at `conditional:21` (`ch2-conditional-03`) and deliberately uses the *informed-host* protocol. With six doors, the initial choice is correct with probability (1/6). If it is wrong, there are exactly four goat doors among the other five, so a host who always opens four goats must leave the car door closed. Switching wins precisely when the initial choice was wrong, giving
[
P(\text{switch wins})=1-\frac16=\frac56.
]

This preserves three distinct protocol/scale cases in the lesson:
- Standard three-door informed host: switch probability (2/3).
- Three-door ignorant host: observing a randomly opened goat gives posterior (1/2).
- Six-door informed host: opening four goats leaves the switch probability (5/6).

The distinction is the host's information and selection rule, not merely the number of doors. The new test protects the archived old key, the appended replacement key and the (5/6) answer.

### Eighth retirement ledger

- Retired historical key: `conditional:16` (`new-N01`), the six-door ignorant-host version that repeats the same host protocol as the three-door ignorant-host question.
- New active replacement: `conditional:21` (`ch2-conditional-03`), a six-door informed-host generalisation.
- The seven earlier retired keys remain unchanged: `conditional-independence:9`, `conditional-independence:10`, `conditional-independence:11`, `total-probability:2`, `total-probability:6`, `total-probability:7`, and `bayes:5`.
- The old question remains resolvable in history. No attempt, bookmark, draft, test record or prior key was deleted or reassigned.

### Catalogue after Phase 14

- Active Probability bank: **639 questions** — 600 MCQ and 39 numeric-response.
- Historical Probability catalogue: **647 entries** — 606 MCQ and 41 numeric-response, including eight archived items (six MCQs and two numeric-response items).
- Active Chapter 2: **69 questions** — 21 Conditional, 25 Conditional Independence, 11 Total Probability, 12 Bayes.
- Historical Chapter 2: **77 entries**, including eight archived questions.
- Active Chapter 2 provisional primary-demand classification: 6 conceptual, 16 routine, 28 multi-step, 9 unfamiliar applications, 7 proofs/counterexamples, and 3 mixed-advanced. This remains a targeted classification rather than a full-bank certification.


## Phase 15: make the dependent-signal Bayes distractor diagnostically meaningful

The fourth option in `bayes:11` (`ch2-bayes-02`) was previously (4/13), with no clear derivation from a common reasoning error. It is replaced by (5/8), the exact joint likelihood ratio (P(E_1,E_2\mid H)/P(E_1,E_2\mid H^c)=0.25/0.4). The explanation now distinguishes that likelihood ratio from the posterior probability: equal prior odds convert likelihood ratio (5/8) into posterior probability (5/(5+8)=5/13).

A regression assertion checks both the option and the distinction in its rationale. The correct answer, question key, priors, joint likelihoods and all learner records are unchanged.


## Phase 16: state the Markov assumption in the weather-transition item

A wording review found that the weather-transition calculation at `conditional:13` (`partitions-total-probability-b09`) used the first-order Markov property without stating it. The supplied one-day conditional probabilities alone do not determine the two-day conditional probability unless the process is Markov (and the same transition probabilities apply on each day).

The prompt now explicitly says that daily weather follows a **time-homogeneous first-order Markov chain**. The original answer (0.55), worked calculation, source ID, question key, options, and all learner records remain unchanged.

A regression assertion now requires the prompt to state the Markov assumption. This is a wording/assumption correction, not a new question or a change to the answer key.

## Phase 17: make the Tuesday-child sample-space assumptions explicit

A second cold-read of the family/tuesday problem (`new-P01`) found that its counting argument treats each child as one of 14 equally likely sex-and-weekday types. The prompt previously stated equal sex and weekday marginals but did not explicitly state that sex and weekday are independent.

The prompt now states that, for each child, sex and weekday are independent and that the two children's sex-and-weekday pairs are independent. The existing count (196 ordered pairs; 27 satisfying the conditioning event; 13 with both children boys) and answer 13/27 remain unchanged. A regression assertion pins both independence clauses. The source key, answer, and historical learner records are unchanged.

## Phase 18: retire the repeated two-supplier posterior and add continuous conditioning

The provisional comparison between `conditional:15` (`new-P11`) and the three-supplier posterior in Total Probability (`new-R02`) is resolved. Both ask learners to perform the same prior-times-likelihood calculation and normalisation; changing from two suppliers to three does not add a distinct inference principle. The two-supplier item is therefore archived at its original key, while the three-source example remains the canonical finite-partition/posterior example.

A new problem is appended at `conditional:22` (`ch2-conditional-04`): for independent Uniform(0,1) variables X,Y, calculate P(X<1/4 | X<Y). By symmetry P(X<Y)=1/2, and the joint event has probability ∫₀^(1/4)(1−x)dx=7/32, giving 7/16 after normalisation. Its distractors separately encode the unnormalised joint probability, the unconditioned marginal, and the complementary conditional probability.

The retirement preserves `conditional:15` and all saved history. The active Chapter 2 count remains 69; the historical Chapter 2 catalogue increases to 78, with nine archived entries. A regression test checks the new source/key, answer, integral and normalisation, and the archive test verifies the old key remains resolvable but inactive.

**Audit boundary:** the recorded 72/72 answer-key cold-solve belongs to the earlier audit stage (the then-current 69-item bank plus three additions). It must not be presented as proof that all 69 questions in the current post-retirement bank have been independently cold-solved. The current replacements have checked derivations and regression coverage, but the complete current active-bank cold-solve and item-by-item distractor-plausibility/pedagogical-value audit remain open.


## Phase 19: retire a third finite-source defect posterior

The Chapter 2 cold-read comparison found that `total-probability:9` (`ch2-total-probability-01`) repeated the same finite-partition calculation already represented by the paired supplier questions `total-probability:0`/`total-probability:5` and the foundational machine-posterior question in Bayes. The values and wording changed, but the learner still performed the same weighted defect-rate sum followed by the same posterior normalisation. It did not add a distinct inference step.

The item is retained at its original historical key and excluded from new practice. The paired supplier example remains active because its two questions form a deliberate progression: first compute the marginal defect rate, then update the supplier probability after observing a defect. The separate Bayes foundations example remains the lesson's finite-source Bayes application. No learner attempt, bookmark, saved test, draft, or key was deleted or reindexed.

### Current counts after Phase 19

- Historical Probability catalogue: **649 entries** across 63 lessons.
- Active Probability bank: **616 questions** — 585 MCQ and 31 numeric-response.
- Archived Probability questions: **11** — 9 MCQ and 2 numeric-response.
- Active Chapter 2: **67 questions** — 21 Conditional, 25 Conditional Independence, 10 Total Probability, 11 Bayes.
- Historical Chapter 2: **78 entries**, including 10 archived questions.

A regression test now confirms that `total-probability:9` remains resolvable through historical lookup but is excluded from active practice and progress counts. This retirement is a quality-driven reduction; no replacement was added merely to preserve a target count.

**Historical note:** the earlier 72/72 cold-solve record did not certify the then-current 68 active Chapter 2 questions. That answer-key gap has since been closed: all 67 currently active Chapter 2 items have been independently cold-solved. The distractor/cognitive-demand audit remains in progress.


## Phase 20: repair equivalent distractors in the conditional-measure question

A distractor audit found that two incorrect options in `conditional:20` (`ch2-conditional-02`) were mathematically equivalent: because the events (A_i) are pairwise disjoint, (sum_i P(A_i)=P(igcup_i A_i)). The previous options A and D therefore expressed the same error and did not provide four distinct diagnostic choices.

Option D now gives the ordinary probability (P(igcup_i A_i)) without the conditional normalisation, while option A still tests the separate error of replacing each intersection (A_i\cap B) with (A_i). The explanation distinguishes those errors. The correct answer, proof, key, and learner history are unchanged. A regression assertion pins the corrected option and rationale.

This is a distractor-quality correction, not a new question or archive. It does not change the 616 active / 649 historical Probability counts or the 67 active Chapter 2 count.


## Phase 21: make independence quantifiers and nondegeneracy conditions explicit

A precision review found two wording ambiguities in active Conditional Independence questions:

- `conditional-independence:16` referred to "every subcollection" of a mutually independent family. Independence is defined through finite subcollections; the option now says "every finite subcollection of size at least two."
- `conditional-independence:2` used "when all probabilities are in (0,1)" to qualify the dependence of (A\cap B) and (A\cup B). The intended sufficient condition is now stated directly as (0<P(A),P(B)<1). Under independence this also ensures the intersection and union probabilities are strictly between zero and one.

Both changes clarify assumptions without changing the keyed answers or mathematical conclusions. Regression assertions protect the wording.


## Phase 22: independent cold-solve of the current active Chapter 2 bank

The post-retirement Chapter 2 bank was re-solved from the question statements and stated protocols, rather than treating the stored answer key or previous explanation as proof. The 67 currently active items are recorded below. Numeric values are shown at the requested precision or as exact values where convenient.

### Conditional Probability — 21/21

| Source | Independent result |
|---|---|
| `ch3-monty-hall` | Switching wins iff the initial choice is wrong: (2/3). |
| `ch3-polya-urn` | After the first colour, two of three balls match it: (2/3). |
| `conditional-b06` | Four of seven equally likely three-child outcomes have at least two girls, given at least one: (4/7). |
| `partitions-total-probability-b04` | Uniform bag choice: ((0.2+0.5+0.9)/3=8/15approx0.5333). |
| `new-P02` | Under the ignorant host's random choice, the two surviving car locations have equal likelihood: (1/2). |
| `new-N03` | Seven of the eleven ordered outcomes with at least one six have sum at least nine: (7/11). |
| `new-N05` | (P(A	ext{ pardoned and says B})=1/6), (P(	ext{says B})=1/2); posterior (1/3). |
| `new-N06` | A randomly selected child is a boy with probability (1/2); the joint probability of two boys and a boy opener is (1/4), giving (1/2). |
| `new-F10` | A gold draw selects uniformly among three gold coins; two belong to the gold-gold box: (2/3). |
| `conditional-b07` | Given the second card is an ace, three of the remaining 51 cards are aces: (3/51=1/17). |
| `conditional-b09` | Statements A, B and D follow from the conditional probability definition; C reverses the conditioning event. |
| `partitions-total-probability-b07` | Average over die outcomes: ((1/6)sum_{k=1}^{6}2^{-k}=21/128). |
| `partitions-total-probability-b08` | Shared latent coin: (E[p^2]=(0.04+0.25+0.64)/3=0.31). |
| `partitions-total-probability-b09` | Partition on Tuesday's weather: (0.7(0.7)+0.3(0.2)=0.55). |
| `new-P01` | Of 196 ordered child-type pairs, 27 meet the Tuesday-boy condition and 13 have two boys: (13/27). |
| `new-K28` | Pólya draws are exchangeable; the third draw has the same marginal red probability as the first: (1/2). |
| `new-F07` | Point-by-point craps calculation gives (244/495approx0.4929). |
| `ch2-conditional-01` | Chain rule (0.6(0.5)(0.2)=0.06); conditional mixture (0.5(0.2)+0.5(0.4)=0.30). |
| `ch2-conditional-02` | (Q(igcup_i A_i)=sum_iP(A_icap B)/P(B)); the intersections remain disjoint and union to (Bcapigcup_iA_i). |
| `ch2-conditional-03` | The informed six-door host leaves the car closed exactly when the initial choice was wrong: (5/6). |
| `ch2-conditional-04` | Joint probability (int_0^{1/4}(1-x),dx=7/32), divided by (P(X<Y)=1/2): (7/16). |

### Conditional Independence — 25/25

| Source | Independent result |
|---|---|
| `conditional-independence-q2` | Neither unconditional-to-conditional nor conditional-to-unconditional independence implication holds in general. |
| `conditional-independence-q3` | Both heads is impossible under exactly one head: conditional probability (0). |
| `independence-b03` | A and (B^c), and (A^c) and (B^c), are independent; the other two proposed pairs are not. |
| `independence-b05` | Exactly one of three independent (p=1/3) events: (3(1/3)(2/3)^2=4/9). |
| `independence-b06` | The parity construction is pairwise independent but not mutually independent; the triple intersection has probability zero, not (1/8). |
| `repair-302` | Conditional on the biased coin, two heads have probability (0.9^2=0.81). |
| `repair-303` | Posterior biased-coin probability after one head: (0.45/0.70=9/14). |
| `repair-304` | Three-head probability after a random fair/biased coin choice: ((0.5^3+0.9^3)/2=0.427). |
| `repair-305` | A, C and D are true; mixing over the hidden coin destroys unconditional independence. |
| `repair-315` | Two-headed coin posterior after HH: (0.5/(0.5+0.125)=0.8). |
| `repair-284` | (P(H_2mid H_1)=0.53/0.70approx0.757); the shared hidden coin creates marginal dependence. |
| `ch4-k-out-of-n` | Two-out-of-three reliability: (3(0.9^2)(0.1)+0.9^3=0.972). |
| `independence-b07` | Series component 1 times parallel pair 2/3: (0.9[1-(0.2)(0.3)]=0.846). |
| `independence-b09` | Statements A, C and D are true; pairwise independence alone does not imply mutual independence. |
| `conditional-independence-b07` | Given an even sum, both dice are even in (9) of (18) outcomes: (1/2). |
| `conditional-independence-b08` | Two positive tests: (0.01(0.9^2)/[0.01(0.9^2)+0.99(0.1^2)]=0.45). |
| `conditional-independence-b09` | (P(Bmid Bcup E)=0.1/0.19=10/19). |
| `bayes-foundations-b08` | Spam posterior after “free”: (0.20/(0.20+0.03)approx0.8696). |
| `bayes-foundations-b09` | After a negative search, region-1 posterior (0.6(0.2)/[0.6(0.2)+0.4]approx0.2308). |
| `new-M01` | (P(+_1)=0.18), (P(+_1,+_2)=0.09), hence (P(+_2mid+_1)=0.5). |
| `ch2-independence-01` | (E[XY]=0.41), (E[X]E[Y]=0.25), so covariance (0.16). |
| `ch2-independence-02` | Given (X\ne Y), the joint success probability is (0), while the product of conditional marginals is (1/4). |
| `ch2-independence-03` | Conditional joint pair (0.75(0.8)=0.60); marginal pair (0.5[(0.75)(0.8)+(0.25)(0.2)]=0.325). |
| `ch2-independence-04` | At (C=1), (P(A=1,D=1)=0.64), but (P(A=1)P(D=1)=0.8(0.68)=0.544). |
| `ch2-independence-05` | Law of total covariance gives (p(1-p)(a_1-a_0)(b_1-b_0)). |

### Total Probability — 10/10

| Source | Independent result |
|---|---|
| `new-R01` | Weighted defect rate (0.6(0.01)+0.3(0.03)+0.1(0.10)=0.025). |
| `new-R03` | Expected wait (0.3(0)+0.7(5)=3.5) minutes. |
| `new-V01` | Conditional expectation ((3.5+7)/2=5.25). |
| `new-V02` | By symmetry, the second card is an ace with probability (4/52=1/13). |
| `new-R02` | Supplier-3 defect joint mass (0.1(0.10)=0.01); total defect mass (0.025); posterior (0.4). |
| `new-V03` | A 4-sided die cannot show 5; the 6-sided likelihood is twice the 12-sided likelihood, giving (2/3). |
| `ch2-total-probability-02` | The partition gives a disjoint decomposition of (E); posterior masses sum to (P(E)/P(E)=1), including zero-mass cells. |
| `ch2-total-probability-03` | Mode failure probabilities (0.098,0.124,0.150) yield true mixture (173/1500approx0.1153); independent-marginal shortcut (151/1200approx0.1258). |
| `ch2-total-probability-04` | (P(E)=int_0^1x^2dx=1/3); joint high-quality mass (7/24); posterior (7/8). |
| `ch2-total-probability-05` | (P(N=0)=(2e^{-1}+e^{-3})/3); Bayes gives turbulent-regime posterior (1/(2e^2+1)). |

### Bayes — 12/12 (pre-retirement snapshot)

| Source | Independent result |
|---|---|
| `repair-348` | Double-headed coin posterior after H: ((1/2)/(1/2+1/4)=2/3). |
| `repair-349` | Positive-test posterior (0.08/(0.08+0.09)=8/17approx0.4706). |
| `bayes-foundations-q1` | Machine-2 posterior (0.009/0.029=9/29). |
| `bayes-foundations-q2` | (P(Amid B)=0.24/0.38=12/19). |
| `new-P07` | Rare two-headed coin posterior after seven heads (128/(128+99)=128/227approx0.5639). |
| `new-F08` | Taxi-colour posterior (0.12/(0.12+0.17)=12/29approx0.4138). |
| `new-G01` | Spam posterior (0.18/(0.18+0.07)=0.72). |
| `new-G03` | Biased-coin posterior (0.7^5(0.3)/[0.7^5(0.3)+0.5^6]approx0.763). |
| `new-G02` | Prior odds (1:4), multiplied by likelihood ratio (4^2), give posterior probability (4/5). |
| `ch2-bayes-01` | Prior odds (1:49), joint likelihood ratio (16), posterior probability (16/65). |
| `ch2-bayes-02` | Joint likelihoods (0.25) and (0.4) with equal priors give posterior (0.25/0.65=5/13). |
| `ch2-bayes-03` | Beta(2,3) prior plus 3 successes and 1 failure gives Beta(5,4); next-trial predictive mean (5/9). |

**Cold-solve result:** 67/67 current active Chapter 2 answer keys independently reproduce from the prompts and stated assumptions. This verifies the keyed answers and principal calculations; it does not by itself certify every distractor as pedagogically optimal or establish the desired six-category cognitive-demand distribution. The full current Probability active bank has also now been independently cold-solved (626/626); pedagogical quality remains a separate open review.


## Phase 22: discrete-distribution mixture contrast and archive-safe replacement

A focused review of the `distributions` bank found that `distributions:9` stated the general geometric memorylessness ratio directly, while `distributions:0` already tested the same conditional-tail property in a numerical application. The general item was therefore retired from active practice without deleting its historical key.

It was replaced by `distributions:12` (`priority-dist-05`), a two-regime mixture problem. Conditional on a persistent regime, daily event indicators are independent with event probability 1/4 or 3/4. After two non-occurrences, the posterior probability of the low-event regime is 9/10, so the predictive probability of another non-occurrence is:

`(9/10)(3/4) + (1/10)(1/4) = 7/10`.

This distinguishes a geometric waiting time conditional on a known success probability from a mixture over an unobserved persistent probability, which is generally not memoryless after marginalising over the regime. A regression assertion independently checks the posterior and predictive arithmetic.

The replacement preserves stable indices: the old `distributions:9` remains in the historical catalogue and the new question is appended at `distributions:12`. The historical catalogue now has 649 entries (608 MCQ, 41 numeric-response), with 33 archived (23 MCQ, 10 numeric-response); the active bank now has 616 (585 MCQ, 31 numeric-response). Chapter 2 now has 67 active questions after retiring one redundant factory-source posterior item from Bayes.

This is a targeted redundancy correction, not a full audit of the 30 questions in the random-variable/distribution lesson cluster or of the complete Probability bank.
