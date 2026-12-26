# Quant Authoring Rulebook

**Status:** Mandatory Quant Trading application standard  
**Applies to:** Quant Trading lessons, mathematical applications, interview practice, projects, worked market-data examples and assessments.

This is an application-specific supplement to the [Mathematics Content Standard](MATHEMATICS_CONTENT_STANDARD.md), the [Curriculum Design Standard](CURRICULUM_DESIGN_STANDARD.md), the [Curriculum Quality Parameter Contract](CURRICULUM_QUALITY_PARAMETER_CONTRACT.md) and the [Question Authoring Standard](../QUESTION_AUTHORING_STANDARD.md). The Mathematics Content Standard governs the quality and cognitive-demand mix of mathematical material. This document governs how those foundations are contextualized and applied in Quant Trading. This is a mandatory Quant Trading authoring profile: it supplements and never weakens the Mathematics Content Standard or Question Authoring Standard. If a requirement cannot be met, identify it and the reason in the PR, and mark the affected lesson as partial.

## 1. Purpose and boundaries

Prepare learners to use mathematics rigorously in quantitative research and trading, including the kinds of modelling, probability, combinatorics, estimation, optimization and rapid reasoning associated with Jane Street, Optiver, IMC and SIG interviews.

Do not turn the course into a list of interview puzzles. It must teach durable foundations, then show how those foundations support market and trading decisions.

Keep ownership clear:
- General probability, statistics, linear algebra, calculus, combinatorics, logic and game-theoretic foundations belong to their canonical Mathematics owners.
- Quant Trading owns financial interpretation, market-specific assumptions, trading decisions, projects, market data and interview-oriented applications.
- Reuse and link to real published Mathematics lessons. Do not treat a planned, empty or partial destination as equivalent to a complete course.
- Do not duplicate an entire general Mathematics lesson inside Quant Trading merely to add a market story.

## 2. Before authoring a module

1. Identify the learning outcome, intended learner and prerequisites.
2. Check the canonical Mathematics owner and actual published coverage for every general mathematical prerequisite.
3. State what is uniquely financial or market-specific in this module.
4. Identify the relevant market mechanism, data source, assumptions, constraints and failure modes.
5. Map each outcome to theory, a worked application, independent practice and (where appropriate) a project or checkpoint.
6. Record any missing mathematical foundation as a dependency or curriculum gap; do not hide it inside an unexplained solution.

## 3. Teaching sequence

Begin with a plain-language orientation and a small example that assumes only the stated prerequisites. Build each module around the reasoning the learner must perform:

1. **Context:** describe the trading or research decision and why it matters.
2. **Model:** define the objects, variables, units, data, time horizon and assumptions.
3. **Mathematical foundation:** link to or briefly establish the required result without duplicating the canonical course.
4. **Derivation:** derive the financial or market-specific relationship and explain every consequential step.
5. **Worked application:** use a realistic, reproducible example with explicit inputs and intermediate calculations.
6. **Interpretation:** explain what the result means for the decision and what it does not establish.
7. **Stress and failure cases:** vary assumptions, test boundary cases and identify where the model breaks.
8. **Independent work:** ask the learner to formulate, calculate, compare, diagnose or defend a decision without a worked template.
9. **Project/checkpoint:** where useful, require reproducible analysis, data validation, sensitivity checks and a written conclusion.

An interview-style puzzle may be used as a later application or optional timed exercise. It must not replace the foundational explanation or be a surprise prerequisite for progression.

## 4. Trading-specific quality requirements

When relevant, address:
- Bid/ask, spread, tick size, queue priority, order types and execution uncertainty.
- Inventory, exposure, hedging, adverse selection and risk constraints.
- Conditional probabilities, base rates, Bayesian updates and dependence.
- Auctions, strategic interaction, incentives and information asymmetry.
- Sampling, estimation error, multiple testing, selection bias, leakage and out-of-sample validation.
- Portfolio constraints, covariance assumptions, optimization objectives and sensitivity.
- Stochastic models, discretization, calibration, simulation error and model risk.
- Transaction costs, latency, liquidity, market impact and operational constraints.

These are not a checklist to force into every lesson. Include the factors that materially affect the stated model or decision. Never present a simplified model as a literal description of live markets without stating its limitations.

For data-based work, identify the dataset or provide reproducible synthetic data, define fields and units, explain cleaning/exclusion choices, and separate in-sample evidence from out-of-sample evaluation. Do not use a backtest result as proof of future profitability.

## 5. Problem-bank standard

All Quant mathematical problem banks inherit the six cognitive-demand categories and target distribution in the [Mathematics Content Standard](MATHEMATICS_CONTENT_STANDARD.md). These are targets, not quotas. Delete recall-only, repetitive, direct-substitution, ambiguous, invalid or untaught problems rather than rewriting them cosmetically or retaining them to hit a count.

Prefer tasks that require the learner to:
- formulate the probability or market model before calculating;
- identify hidden assumptions and relevant dependence;
- choose between competing methods or models;
- derive and interpret a result;
- reason about bounds, edge cases and sensitivity;
- explain why an intuitive answer fails;
- evaluate data quality or a trading conclusion;
- combine mathematical foundations with market-specific constraints.

Keep a separate optional interview-practice layer for concise/timed questions. It should test rapid but sound modelling and explanation, not memorized question patterns. Report its relationship to the taught prerequisites.

Use the response format that measures the intended skill. Proofs, derivations, estimation arguments, model critique and open-ended trading decisions should not be forced into MCQs. Follow the owning course schema and the Question Authoring Standard for all graded items.

## 6. Projects and worked data examples

A project must require substantive learner work, not merely reproduce a supplied answer. Include:
- a clear objective and bounded scope;
- source data or a reproducible data-generation method;
- assumptions, definitions and units;
- a baseline method and a reason for selecting it;
- validation, sensitivity or stress checks;
- an interpretation that distinguishes evidence from speculation;
- a clear deliverable and assessment rubric.

A project is not complete because its notebook runs. Check whether the result is mathematically justified, data handling is sound, leakage is controlled and the conclusion follows from the analysis.

## 7. Verification and acceptance

Before a module or problem batch is accepted:
1. Independently verify every mathematical answer and important derivation.
2. Check financial formulas, sign conventions, units, timing assumptions and market mechanics.
3. Check that all prerequisites are taught or linked to an actual available lesson.
4. Check distractors for plausible misconceptions and exactly one defensible key where single-correct MCQ is used.
5. Detect exact and semantic duplicates by the reasoning move, not just the wording.
6. Confirm that the solution explains the model choice and decisive reasoning.
7. Record what was checked, what was removed, what remains uncertain and what requires human subject-matter review.

Use alternative derivations, independent recomputation, exhaustive enumeration or a separately written calculation/simulation as appropriate. A successful build or notebook execution does not establish mathematical correctness.

## 8. Preserve project priorities and architecture

Use the existing Quant Trading source modules, topic IDs, project structures, resource links, registrations and progress contracts. Use the existing Mathematics owner for general foundations. Do not introduce parallel course engines, question schemas, navigation systems or progress stores. Do not remove Quant material while its canonical Mathematics destination is empty, partial or not equivalent.

This rulebook is permanent for future Quant Trading authoring. Any exception must identify its scope, reason, owner and review date.
