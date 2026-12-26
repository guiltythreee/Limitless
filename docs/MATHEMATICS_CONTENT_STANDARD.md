# Mathematics Content Standard

**Status:** Mandatory, permanent authoring and curation standard  
**Applies to:** Every existing and future Limitless Mathematics subject, lesson, derivation, proof, worked example, problem, quiz, assessment and mathematics component inside an interdisciplinary course. This includes Probability, Statistics, Linear Algebra, Calculus, Combinatorics and Logical Reasoning, plus mathematical material within Game Theory and other interdisciplinary courses; future Mathematics subjects are also covered. Quant Trading follows this standard for its mathematical foundations and adds the application requirements in [the Quant Authoring Rulebook](QUANT_AUTHORING_RULEBOOK.md).

**Purpose:** Build durable mathematical understanding and independent problem-solving ability. Quantitative-trading preparation—including mathematical interviews associated with Jane Street, Optiver, IMC and SIG—is an important application target, not a reason to replace a coherent mathematics curriculum with a catalogue of interview puzzles.

This standard governs educational quality. It does not create a new curriculum registry, content schema, route, renderer, progress system or question bank. Existing discipline owners, stable IDs, grading and learner data remain authoritative. Legacy pathway metadata may be preserved only where required for technical compatibility or historical progress; it is not a learner-facing curriculum artifact and must not drive study-plan navigation.

---

## 1. Non-negotiable teaching principles

1. **Teach foundations before testing them.** State prerequisites, define notation and build the required ideas in a deliberate order. Do not assume a learner knows an unstated theorem, trick, convention or technique.
2. **Explain from first principles.** Give intuition, precise definitions, assumptions and the chain of reasoning. Explain why a result is true, not only how to apply it.
3. **Derive consequential results.** Show algebraic, probabilistic, geometric, computational or logical derivations at the level appropriate to the course. Do not hide the central step behind “clearly”, “obviously” or an unexplained formula.
4. **Use proof where mathematics requires proof.** Include proof strategies, proof exercises, constructions, necessity/sufficiency arguments and counterexamples when they are part of the subject or learning outcome. A multiple-choice recognition item is not a substitute for a proof.
5. **Connect representations.** Move deliberately between symbolic, verbal, geometric, tabular, graphical, algorithmic and numerical views where they clarify the concept.
6. **Make assumptions visible.** State domains, independence, distributions, regularity, boundary conditions, constraints, units, sampling assumptions and other conditions that make a claim valid.
7. **Teach failure and limits.** Include boundary cases, counterexamples, common misconceptions and situations where a familiar method fails or ceases to apply.
8. **Use applications to deepen the mathematics.** Quantitative-finance and market examples are valuable when they illuminate a mathematical idea. Do not force a trading story into a topic where a cleaner mathematical, scientific or everyday example teaches it better.
9. **Prefer depth over volume.** A small bank of distinct, correct, well-explained problems is better than a large bank padded with recall, repeated templates or cosmetic variations.
10. **Preserve curriculum coherence.** Respect the existing Mathematics subject owner, prerequisite sequence, canonical source files, content IDs, coverage ledgers and project priorities. Do not duplicate a full foundation course inside Quant Trading.
11. **Teach the mathematics, not a study plan.** Mathematics pages contain substantive explanations, definitions, results, proofs, derivations, examples and exercises. Do not present learner-facing roadmaps, preparation schedules, week-by-week plans, prescribed study programmes or lists of future learning tasks as substitutes for that content. Remove such material from Mathematics learning experiences. Keep the natural logical order of a subject, explicit prerequisites and cross-references between related topics: these are mathematical structure, not a study plan. Internal authoring records, coverage ledgers and engineering handoffs remain internal and must not be rendered as learner-facing plans.

## 2. Lesson authoring sequence

Use the following elements in an order that suits the mathematical topic; this is a reasoning sequence, not a rigid page template:

1. **Mathematical question and scope:** explain the question the topic answers, the mathematical objects under study and the scope of the treatment.
2. **Prerequisites:** name and link the required prior ideas. Teach or bridge any prerequisite not already taught in the learner's course or an explicitly linked subject.
3. **Intuition and objects:** introduce the underlying idea with a concrete example, diagram, experiment, small finite model or geometric interpretation.
4. **Definitions and notation:** state precise definitions, symbols, domains and conventions before relying on them.
5. **Core results:** state the theorem, identity, algorithm, model or principle together with all hypotheses.
6. **Derivation or proof:** show the key steps and explain why each follows. Distinguish intuition, heuristic, numerical evidence and formal proof.
7. **Worked examples:** demonstrate the method on representative cases, including at least one meaningful decision or interpretation when the topic supports it. Do not require every lesson to contain an artificial fixed number of examples.
8. **Boundary and failure cases:** show what changes when a key assumption is removed, a parameter reaches a boundary, or a tempting shortcut fails.
9. **Applications and connections:** include canonical applications and, where useful, quantitative-trading contexts such as market making, probability of execution, inventory/risk, auctions, order-book reasoning, portfolio constraints, statistical validation and stochastic models.
10. **Independent practice:** move from essential fluency to method selection, multi-step work, transfer, proof/counterexample and synthesis.
11. **Consolidation:** summarize the central reasoning, assumptions, limitations and links to directly related mathematical concepts.

A lesson is not required to force an “interview-level opening puzzle” before the learner has been taught the tools. Do not use a surprise puzzle as a substitute for a clear conceptual introduction.

## 3. Core problem-bank cognitive-demand targets

For the retained core problem bank, use these six categories as the target distribution:

| Primary demand | Target | What qualifies |
|---|---:|---|
| Conceptual understanding | 10% | Explain why a claim holds or fails; interpret a result; distinguish close ideas; identify the role of an assumption. More than naming or recalling a definition. |
| Routine foundations | 10% | Essential short applications that establish fluency with notation, definitions and standard methods. Retain only where they serve a genuine prerequisite or diagnostic purpose. |
| Multi-step reasoning | 25% | Choose and connect multiple ideas, stages, cases, representations or methods. |
| Unfamiliar applications | 25% | Transfer known mathematics to a genuinely new setting or formulation without an obvious template or signposted formula. |
| Proofs and counterexamples | 15% | Prove or disprove a statement, construct an example, test necessity/sufficiency, derive a bound or expose a hidden assumption. |
| Mixed advanced problems | 15% | Synthesize topics, compare models, optimize under constraints, derive a non-obvious result or reason across several layers. |

These are **quality targets, not quotas**. Measure the distribution over a sufficiently substantial retained bank, report actual counts and percentages, and explain meaningful deviations where a subject's scope naturally differs. Never keep, create or relabel a weak question to fill a percentage. A small topic bank should contain the strongest distinct problems it needs; judge its adequacy against its learning outcomes, not an artificial quota.

Assign each retained item one primary demand category for bank-level reporting. Secondary tags may record additional skills, but do not double-count an item in the distribution. Classification must reflect the actual reasoning needed to solve it, not the author's intended label.

The six demand categories are independent of difficulty metadata (for example L1–L5 or easy/medium/hard). Difficulty describes the level of challenge; cognitive demand describes the kind of thinking. Do not conflate the two scales or force one distribution to imitate the other.

## 4. Keep/delete decision

**Delete from the core bank** when an item is:
- definition, terminology, symbol or formula-name recall with no meaningful interpretation;
- direct substitution into a formula just stated or practised, with no decision or inference;
- a repeated template with only changed numbers, names, ordering or surface story;
- weaker than another item testing the same reasoning move;
- ambiguous, underspecified, mathematically invalid or missing a necessary assumption;
- dependent on an untaught trick, hidden convention or unannounced prerequisite;
- built around implausible distractors, accidental clues or a non-unique answer;
- an arithmetic-length exercise falsely labelled as advanced reasoning;
- irrelevant to the declared outcomes or misplaced in the owning subject.

Do not cosmetically rewrite a failing item to make it look sophisticated. Remove it. If deleting it exposes a real outcome gap, record that gap and later fill it with a genuinely distinct, taught, verified problem. Do not inflate counts as a substitute for curriculum completion.

**Retain** when it provides distinct learning value: an important foundation, a meaningful modelling choice, an assumption test, a derivation, an interpretation, a non-routine transfer, a proof/counterexample, a realistic application or synthesis not already covered more effectively.

For every candidate ask:
1. What mathematical decision, inference, construction or explanation must the learner make?
2. Could a learner answer by matching a keyword to a memorised definition or formula?
3. Is the mathematical reasoning distinct from items already retained?
4. Are all required ideas taught or linked through explicit prerequisites?
5. Is the statement complete and the answer defensible under its assumptions?
6. Does the solution explain the decisive reasoning and likely wrong turns?

If there is no substantive answer to 1, 3, 4 or 6, the item does not belong in the core bank.

## 5. Solution and verification standard

Every retained problem must have a defensible solution in the response format supported by its owning course. The solution must:

- identify the governing idea and why it applies;
- state assumptions and define variables;
- show decisive intermediate steps, not just a final answer;
- use valid algebra, logic, probability, calculus, proof or computational reasoning;
- interpret the result and check units, bounds, edge cases or consistency where relevant;
- explain meaningful distractors or common incorrect approaches when the format includes them;
- be independently checked before approval.

**Independent verification means a genuinely separate check**, not copying the same derivation into a second paragraph. Use an alternative derivation, a second mathematical formulation, exact symbolic calculation, exhaustive enumeration for a finite case, or a small independently written computation/simulation where appropriate. For proofs, check every implication, quantifier, hypothesis and boundary case; code or simulation is supporting evidence, never a substitute for proof. For numerical items, recompute from the stated data and verify units, precision and rounding. For probability and statistics, verify sample-space assumptions, dependence, conditioning and base rates.

For single-correct MCQs, there must be exactly one defensible key under the stated assumptions. Distractors must represent plausible misconceptions or errors, not absurd alternatives. If the intended mathematical reasoning cannot be assessed properly in MCQ form, use a proof, derivation, numerical response, short answer, construction, data interpretation or other existing supported format. Preserve each course's schema.

## 6. Duplicate and bank-level review

Detect duplicates by both wording and mathematical skill. Exact-stem matching is only a first pass: semantically equivalent questions with different wording or numbers are still duplicates when they require the same reasoning without adding a new learning objective. Conversely, similar contexts may be retained when they test genuinely different reasoning.

For each bank review:
- report retained and deleted counts, by topic and primary cognitive-demand category;
- report the six-category distribution and difficulty distribution separately;
- identify exact and near-duplicate clusters and explain any retained variants;
- verify stable IDs, options, answer keys and option-specific explanations after edits;
- identify topics/outcomes with no adequate independent practice;
- record mathematical verification method and unresolved human review;
- preserve the owning course's IDs, routes, grading and progress contracts.

Do not call a bank complete because it meets a target percentage, item count or automated score. Completion requires adequate outcome coverage and a learner path from taught foundations to independent demonstration.

## 7. Quantitative-trading preparation

Quantitative trading is a motivating application of relevant mathematics. It is not a separate mathematical foundation that should compete with the canonical Mathematics subjects.

Keep general mathematical foundations in their canonical subject owners and preserve the distinction between:
- **General mathematics:** probability, statistics, combinatorics, linear algebra, calculus, optimization, stochastic processes, game theory and logical reasoning in their canonical subject owners.
- **Trading applications:** market-making decisions, execution uncertainty, order books, adverse selection, inventory and risk, auctions, portfolio construction, model validation, backtesting, market microstructure and financial stochastic models in Quant Trading.
- **Interview practice:** timed or compact problems that assess rapid modelling, probability, combinatorics, estimation and clear reasoning. These are an application context for mathematical reasoning that is taught in the canonical subject owners, not a substitute for that teaching.

For interview-oriented material, prefer problems that reward setting up the model, stating assumptions, selecting a method, checking edge cases and explaining the result. Avoid trick questions, puzzle collections detached from taught foundations and memorised interview-question lists. Do not claim that any bank reproduces a firm's current interview process without verified evidence.

## 8. Existing curriculum curation and rollout

Apply this standard to existing as well as future Mathematics content. Audit the actual assembled learner-facing content, not only individual source files; supplements, overrides, imported modules and generated banks may change what learners receive.

For each existing subject:
1. Identify its canonical owner, published lessons, actual composed problem banks and coverage ledger.
2. Establish the declared scope, prerequisites and outcomes from the existing curriculum and its reference baseline.
3. Classify every retained candidate by primary cognitive demand and check it against the keep/delete rules.
4. Delete failing questions from the authoritative source. Remove unreachable/dead copies only when the assembly path is understood and stable IDs/consumers have been checked.
5. Independently verify retained answers and explanations; correct or remove invalid items.
6. Identify missing foundational teaching and genuine outcome gaps separately from question-bank quality.
7. Preserve curriculum architecture, project priorities, stable IDs where possible, routes, grading, progress and learner data.
8. Report what was actually audited, what was deleted, what remains, and what was not independently reviewed.

Do not mass-delete from a heuristic label or keyword match alone. Use semantic review of the actual problem and its solution. If correctness or demand is uncertain, mark it for review rather than silently passing or deleting it. A removal must not leave a published lesson testing an untaught concept or break references/progress data.

The Mathematics curriculum includes published, partial, empty and planned subjects. Apply the standard to every authored Mathematics source, but keep readiness honest: an empty or planned course is not a completed course, and a standard does not itself certify compliance.

## 9. Architecture and project-priority boundary

Use the [Curriculum Design Standard](CURRICULUM_DESIGN_STANDARD.md), [Curriculum Quality Parameter Contract](CURRICULUM_QUALITY_PARAMETER_CONTRACT.md), [Question Authoring Standard](../QUESTION_AUTHORING_STANDARD.md), each discipline's existing source modules and coverage ledger. Respect [Content Placement](CONTENT_PLACEMENT.md) before moving material between Mathematics and Quant Trading.

Do not create parallel course engines, registries, question schemas, progress systems or duplicate teaching content. Do not rewrite unrelated infrastructure or reorder project priorities to satisfy a content-quality review. Make focused content changes in the owning project, preserve existing contracts, and validate the affected content path with proportionate checks.

This standard is mandatory for all future Mathematics content-writing and curation work. Exceptions require an explicit rationale, affected scope, owner and review date; a percentage target is never grounds for an exception.
