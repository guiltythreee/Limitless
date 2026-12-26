# Quant authoring rulebook: exactly what to write

**Applies to:** Quant Trading lessons, market-specific mathematical applications and quantitative-trading interview preparation, including relevant Guesstimation practice. General mathematical foundations in Probability, Statistics, Linear Algebra, Calculus, Combinatorics and Logical Reasoning follow the [Mathematics Content Standard](MATHEMATICS_CONTENT_STANDARD.md); Quant Trading links to those canonical subject owners rather than duplicating their foundations.
These are minimums, added to the [Curriculum Design Standard](CURRICULUM_DESIGN_STANDARD.md).
If you cannot meet a rule, say which one and why in the PR, and call the lesson partial. This rulebook is a mandatory quant-trading authoring profile: it supplements, and never weakens, the Curriculum Design Standard and Question Authoring Standard.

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

## 4. Problems per topic
- A foundational lesson that cannot support hard problems without untaught methods counts this mix across its chapter. Say so in the PR.
- At least **12** problems, including at least **6** interview and **3** hard. Add as many warm-ups as a beginner needs.
- Changing only the numbers does not make a new problem.
- Each problem has: a stable ID, level, self-contained statement, answer, step-by-step solution, three hints in increasing strength, and one common wrong answer with the reason it is wrong.
- Use open numerical or reasoning answers. Use multiple choice only where the course format requires it.
- Hard problems may use only what the lesson and prerequisites teach. If one needs a new idea, teach it first or mark the problem optional.

## 5. Check before calling it done
1. **Compute:** verify each numerical answer a second way, with exact code or a simulation.
2. **Report** in the PR: counts per level, what was computed, and what was left out.

Do not ask the user to judge difficulty or correctness. Write "not reviewed by a person" until someone has reviewed it.


## 6. Quant-trading learning objective and depth

Write for learners preparing for quantitative trading interviews and the mathematical work that underpins them. The goal is not to imitate a firm's puzzle list. Build durable mathematical foundations and the ability to solve unfamiliar problems under uncertainty.

For each lesson or topic, state:
- The mathematical capability the learner should acquire.
- The prerequisites and any prerequisite material that must be taught or linked.
- Why the topic matters to quantitative trading, where a genuine connection exists.
- What a learner should be able to derive, explain, calculate, prove, model or decide independently.

The content must teach concepts from first principles at the declared level. Include precise definitions, notation, assumptions, derivations and proofs where appropriate; explain intuition without using it as a substitute for proof; discuss interpretations, limitations, boundary cases, counterexamples and connections to related ideas. Do not inflate length with repeated paraphrases.

General mathematical theory remains in its canonical mathematics discipline. Quant Trading content should teach the financial/trading application, decision context and relevant synthesis, linking to shared foundations instead of duplicating them.

## 7. Problem-design standard: reasoning before recall

A question is valuable when it measures a meaningful learning objective. Do not count a problem as high quality merely because it is labelled interview/hard, has many steps, uses unfamiliar wording or requires tedious arithmetic.

Prioritize, as appropriate to the topic:
- Conceptual understanding and interpretation.
- Multi-step reasoning and method selection.
- Unfamiliar applications and transfer to changed assumptions or settings.
- Mathematical modelling and decision-making under uncertainty.
- Proofs, derivations, counterexamples and error diagnosis.
- Mixed problems that combine previously taught ideas.
- Routine foundational practice only where it builds fluency needed for later work.

Formula identification, direct substitution and single-step concept recall may be used as scaffolding, but must not dominate a bank intended to assess quantitative-trading readiness. Avoid near-duplicates, cosmetic number changes, contrived trick wording and questions whose difficulty comes mainly from arithmetic length.

For a sufficiently large core bank, use this as a planning diagnostic—not a quota: approximately 10% conceptual, 10% routine foundations, 25% multi-step reasoning, 25% unfamiliar applications, 15% proof/counterexample and 15% mixed advanced work. Adjust the mix to the topic's learning objectives and format. These percentages never justify adding weak items, and a small topic bank need not match them.

The existing minimum of 12 problems and the warm-up/interview/hard examples are coverage prompts, not permission to pad. If fewer than 12 genuinely useful problems are available, report the shortfall and why; do not invent filler. Foundational recall questions may remain when they serve a clear prerequisite or fluency purpose, but identify that purpose and keep them proportionate.

## 8. Worked examples and solutions

Preserve the existing three-example progression (warm-up, interview, hard), but make the examples demonstrate different kinds of thinking where the topic supports them. Across the lesson or chapter, include representative examples of method selection, transfer/application and proof or counterexample when those are relevant to the declared outcomes.

For every nontrivial solution:
- Explain why the chosen model or method applies.
- State assumptions before using them.
- Show the decisive reasoning, not just algebraic manipulation.
- Explain why plausible alternative approaches fail when that teaches something.
- Check the result using an independent argument, limiting/sanity case, invariant, exact computation or simulation as appropriate.
- Interpret the answer in the original problem context.

A proof or symbolic derivation must be checked mathematically; code or simulation can support intuition or numerical verification but cannot establish a general proof. Numerical problems should receive an independent calculation and, when useful, a short script or simulation. Record the verification method and any remaining uncertainty.

## 9. Bank-level review and disposition

Review both individual items and the bank as a whole:
- Does each item test a stated objective and require the intended cognitive work?
- Is the bank balanced across the topic's important methods and canonical problem families?
- Are there recall-heavy clusters, repeated templates, gaps in transfer, or artificial difficulty?
- Can a prepared learner solve each core problem using only taught or explicitly linked prerequisites?
- Are solutions complete, correct and independently checked?
- Are optional insight problems clearly marked as enrichment rather than hidden prerequisites?

Reject or remove items that are incorrect, ambiguous, redundant, unsupported by taught prerequisites, or too shallow to serve a defensible instructional purpose. Revise only when the underlying objective is worthwhile and the defect is repairable. Do not preserve an item solely to protect a question count. Preserve stable IDs and progress contracts for retained items; follow the repository's migration and source-of-truth rules when removing or replacing existing content.

A lesson or bank is not complete merely because it meets a count, has three examples, or passes structural tests. Record remaining subject-matter review, cold-solvability or source-review work honestly. Do not claim human review that did not occur.
