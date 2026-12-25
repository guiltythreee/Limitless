# Quant authoring rulebook: exactly what to write

**Applies to:** lessons and problems in quant trading, interview preparation, probability, statistics, linear algebra, calculus, logical reasoning and guesstimation.
These are minimums, added to the [Curriculum Design Standard](CURRICULUM_DESIGN_STANDARD.md).
If you cannot meet a rule, say which one and why in the PR, and call the lesson partial.

## 1. Before writing
1. Name the topic and its prerequisites.
2. List the methods and classic problem families of the topic. Each one must appear in your lesson or problems, or be listed as left out with a reason.
3. Write original text and problems. Never cite a source you have not read.

## 2. Every lesson, in this order
0. **Basics first:** plain words and one small example, assuming only the stated prerequisites. A beginner must be able to follow this before meeting anything harder.
1. **Opening problem** at interview level that the learner cannot yet solve comfortably.
2. **Definitions** with every symbol defined and every assumption stated.
3. **Derivation** of each result used, with no skipped algebra or unexplained "so".
4. **Figure** (tree, state diagram, plot or table) when the method has states, branches or geometry.
5. **Three worked examples:** one warm-up, one interview, one hard. For the hard one, show the failed first approach and what suggests the better idea.
6. **Failure case:** a concrete example where the method gives a wrong answer because an assumption is broken.
7. **Solution of the opening problem.**

## 3. Difficulty levels
| Level | A problem is this level when | Example (expected value) |
|---|---|---|
| Warm-up | One step, and the method is obvious from the lesson | You are paid the face of one fair die roll. What is a fair price? **3.5** |
| Interview | The solver must choose the method and link two or more steps | Toss a fair coin until two heads in a row. Expected number of tosses? Uses states. **6** |
| Hard | Direct calculation is impractical; it needs an idea the question does not point to | 100 strings; join random pairs of free ends until none remain. Expected number of loops? Uses indicators. **1 + 1/3 + ... + 1/199, about 3.28** |

A longer calculation does not make a problem harder.

### 3.1 Cognitive-demand priorities (mandatory for Probability)

Probability assessment must reward modelling, judgement and reasoning—not recognition of familiar wording. Across the retained core question bank, target this distribution:

| Demand | Target | What qualifies |
|---|---:|---|
| Conceptual understanding | 10% | Explain why a claim holds or fails, identify assumptions, interpret a result, or distinguish close concepts. Not bare definition recall. |
| Routine application | 10% | A short application that checks essential fluency. Keep only where it is a necessary prerequisite or diagnostic; do not let routine substitution dominate. |
| Multi-step reasoning | 25% | Select and connect at least two ideas, stages, cases or representations. |
| Unfamiliar transfer | 25% | Apply known ideas in a new setting, with no obvious template or signposted formula. |
| Proofs and counterexamples | 15% | Establish a claim, find a counterexample, test necessity/sufficiency, or expose a hidden assumption. |
| Mixed advanced reasoning | 15% | Combine topics, compare competing models, optimize/derive, or reason under constraints. |

Treat these percentages as targets for the retained bank as a whole, not quotas that justify weak questions in every lesson. Report actual counts and percentages after curation. A lesson may concentrate on the demand its topic naturally supports, provided the full Probability bank meets the overall balance.

**Keep** a problem when the learner must make a meaningful modelling choice, identify a hidden constraint, compare plausible approaches, derive a result, explain a counterexample, or combine concepts. A concise problem can be demanding; a long arithmetic exercise can be trivial.

**Delete rather than cosmetically rewrite** a problem when it is definition-only, formula-name/identity recall, direct substitution into a just-stated formula, a duplicate or near-duplicate of a stronger item, a routine calculation repeated without a new decision, ambiguous/underspecified, or dependent on an untaught trick. Preserve only the minimum routine practice needed to establish prerequisite fluency.

For every candidate, ask:
1. What decision or inference must the learner make before calculating?
2. Could the answer be obtained by matching a keyword to a memorised formula?
3. Does it test a distinct skill or merely repeat another item with changed numbers?
4. Is the intended method available from the lesson and its prerequisites?
5. Does the explanation justify the reasoning and address the tempting wrong approach?

If questions 1 and 5 have no substantive answer, the item does not qualify for the core bank. If question 2 is yes and no further reasoning is required, keep it only when it is essential foundational fluency and within the routine-practice budget.

### 3.2 Avoid false difficulty

- Difficulty labels describe the reasoning required, not the size of the numbers or length of arithmetic.
- A “hard” item must require a non-obvious idea, model choice, proof, counterexample or synthesis; a complicated substitution is not hard.
- A “medium” item must require a method choice or linked reasoning; a one-line formula application is normally warm-up.
- A “select all that apply” format is not automatically conceptual. The statements must require genuine reasoning and avoid testing obscure wording.
- Do not label an item “unfamiliar transfer” merely because its story is unusual. The mathematical structure must require transfer rather than disguise a routine template.

## 4. Problems per topic
- A foundational lesson that cannot support hard problems without untaught methods counts this mix across its chapter. Say so in the PR.
- At least **12** retained problems per topic where the topic's declared scope supports that volume. A foundational lesson may contribute to a chapter-level bank; document that decision rather than padding it.
- Across Probability, meet the cognitive-demand mix in §3.1. At topic level, include enough independent multi-step and transfer practice to show the lesson outcome can be used without a template.
- Changing only numbers, names or surface context does not make a new problem. Near-duplicates count as one skill and the weaker version is removed.
- Before adding a problem, compare it with the existing bank for overlap in the actual reasoning move, not just exact wording.
- A problem that fails the quality gate is removed from the core bank; do not retain it merely to meet a count. Record any resulting coverage gap and fill it with a genuinely distinct, higher-quality problem before calling the topic complete.
- Each worked problem has: a stable ID, level, self-contained statement, answer, step-by-step solution, three hints in increasing strength, and one common wrong answer with the reason it is wrong. Each graded quiz item has a stable source ID, a self-contained statement, an independently checked answer, and an explanation that shows the decisive reasoning and diagnoses plausible distractors; use the owning course's existing response/grading schema.
- Use open numerical or reasoning answers. Use multiple choice only where the course format requires it.
- Hard problems may use only what the lesson and prerequisites teach. If one needs a new idea, teach it first or mark the problem optional.

## 5. Check before calling it done
1. **Compute:** verify each numerical answer a second way, with exact code or a simulation.
2. **Report** in the PR: counts per level, what was computed, and what was left out.

Do not ask the user to judge difficulty or correctness. Write "not reviewed by a person" until someone has reviewed it.
