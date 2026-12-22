# Linear Algebra — Lean verification pilot

This is an **author/reviewer verification project**, not a learner-facing requirement. Lean is optional: the Linear Algebra course, its routes, lesson IDs, assessment flow and progress contracts do not depend on this directory.

## Scope

The pilot formalises one existing result from Sequence 06:

- Source: `linear-algebra-source/app/content/rank06.ts`
- Lesson ID: `rank-nullity`
- Lesson outcome: state and use rank + nullity = the number of columns.
- Worked example: **Counting dimensions** — a 7-dimensional domain with rank 3 has a 4-dimensional kernel.
- Formal results: `LimitlessLinearAlgebra.rank_nullity` and `LimitlessLinearAlgebra.counting_dimensions_example`.

The general theorem is checked against Mathlib's `LinearMap.finrank_range_add_finrank_ker`. The second theorem checks the lesson's numerical inference. This is intentionally a bounded pilot, not a reimplementation of a matrix library or a claim that every Linear Algebra theorem is formalised.

## Reproducibility pins

- Lean: `leanprover/lean4:v4.37.0` in `lean-toolchain`.
- Mathlib: commit `b19a33db3379b26e9dd8e640ee93c4f0548fca0a` (release tag `v4.37.0`) in `lakefile.lean` and `lake-manifest.json`.
- CI action: `leanprover/lean-action` v1.7.1, pinned to commit `ba3fdfe5c4476c925da13bf11a005ddb47e47aee`.
- The action's axiom-audit helper pins `leanprover-community/axiom-audit` v0.1.2 to commit `46024e005996495c65ef609368e11ab39c4222e3`.

## Checks and trust boundary

CI runs `lake build` and the action's environment-level axiom audit for the `LimitlessLinearAlgebra` namespace. The only allowed axioms are `propext`, `Classical.choice` and `Quot.sound`. The audit rejects unfinished proofs (`sorryAx`), `native_decide`'s `Lean.ofReduceBool`, and unapproved/home-rolled axioms, including transitive dependencies.

The workflow also mutates temporary, runner-local copies of the formal source to introduce (separately) a `sorry` proof and an unapproved axiom. Each negative fixture must make the axiom audit fail. These fixtures are never committed to the source project.

The audit is not a substitute for the Lean kernel: `axiom-audit` inspects compiled declarations after `lake build`; the compiler/kernel is responsible for checking proof terms. The allowlist is explicit and deliberately narrow. Do not expand it to silence an unexplained failure.

## What this does not establish

Formal validity of this theorem does not establish that the lesson is clear, that its prerequisites are sufficient, that the examples are well chosen, that all answer keys are correct, or that the learner can solve the exercises independently. Those remain separate curriculum and human-review responsibilities. The formal proof is an optional author/reviewer assurance tool; learners do not need Lean installed or any Lean knowledge.

## Local use

From this directory, with the pinned Lean toolchain installed:

```sh
lake exe cache get
lake build
```
