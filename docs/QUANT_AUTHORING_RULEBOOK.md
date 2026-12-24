# Quant authoring rulebook: exactly what to write

**Applies to:** lessons and problems in quant trading, interview preparation, probability, statistics, linear algebra, calculus, logical reasoning and guesstimation.
These are minimums, added to the [Curriculum Design Standard](CURRICULUM_DESIGN_STANDARD.md).
If you cannot meet a rule, say which one and why in the PR, and call the lesson partial.

## 1. Before writing
1. Name the topic and its prerequisites.
2. Choose at least two references that cover it, and record chapter or section numbers. Start with Xinfeng Zhou, *A Practical Guide to Quantitative Finance Interviews*, and Frederick Mosteller, *Fifty Challenging Problems in Probability*, where they cover the topic. Add a standard university textbook.
3. List the methods and classic problem families those sections use. Each one must appear in your lesson or problems, or be listed as left out with a reason.
4. Use references to set scope and difficulty. Write original text and problems. Never cite a section you have not read; if you cannot access it, say so.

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
- At least **12** problems: at most **3** warm-up, at least **6** interview, at least **3** hard.
- Changing only the numbers does not make a new problem.
- Each problem has: a stable ID, level, self-contained statement, answer, step-by-step solution, three hints in increasing strength, and one common wrong answer with the reason it is wrong.
- Use open numerical or reasoning answers. Use multiple choice only where the course format requires it.
- Hard problems may use only what the lesson and prerequisites teach. If one needs a new idea, teach it first or mark the problem optional.

## 5. Check before calling it done
1. **Compute:** verify each numerical answer a second way, with exact code or a simulation.
2. **Published source:** for each interview and hard problem, find a published source that agrees with the answer and record it. If none exists, write "answer not confirmed by a published source". Do not ask the user to judge difficulty or correctness.
3. **Blind solve:** give a separate agent only the lesson and the problem statements. If its answer differs, or it needs something untaught, fix the problem or lesson. If no separate agent is available, write "blind solve not done".
4. **Level check:** have the blind solver assign a level. Resolve every disagreement against section 3.
5. **Report** in the PR: references read, counts per level, what was computed, blind-solve results, and what was left out.

A blind solve by an AI is not expert review. Write "not reviewed by a person" until someone has reviewed it.
