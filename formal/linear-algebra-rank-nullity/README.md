# Lean 4 + Mathlib pilot: Linear Algebra rank–nullity

This is an **author/reviewer verification project**, not a learner dependency. The regular Linear Algebra app, its routes, exercises, grading and learner progress do not invoke Lean.

## Existing course material verified

- Owning lesson: `linear-algebra-source/app/content/rank06.ts`, lesson ID `rank-nullity`.
- Worked example: **Counting dimensions**. It states that a (4\times7) matrix of rank (3) has nullity (7-3=4).
- The proof records the finite-dimensional matrix statement over \(\mathbb Q\), then derives the exact numerical consequence from the lesson's rank assumption.

## Formal results

- `LimitlessLinearAlgebra.rank_nullity_matrix`: for every finite-indexed matrix over \(\mathbb Q\), matrix rank plus the dimension of the kernel of its associated multiplication map equals the number of columns.
- `LimitlessLinearAlgebra.seven_columns_rank_three_have_nullity_four`: the lesson's (4\times7), rank-three example has a four-dimensional kernel.

The proof reuses Mathlib's `Matrix.finrank_range_mulVecLin` and `LinearMap.finrank_range_add_finrank_ker`; it does not reimplement the theorem.

## Reproducibility

- Lean toolchain: `leanprover/lean4:v4.37.0`.
- Mathlib: exact Git commit `b19a33db3379b26e9dd8e640ee93c4f0548fca0a` (release `v4.37.0`).
- CI action: `leanprover/lean-action` pinned to commit `ba3fdfe5c4476c925da13bf11a005ddb47e47aee` (release `v1.7.1`).
- The action's axiom-audit implementation pins `leanprover-community/axiom-audit` release `v0.1.2` to commit `46024e005996495c65ef609368e11ab39c4222e3`.
- Allowed foundational axioms are explicitly limited to `propext,Classical.choice,Quot.sound`.

Run from this directory:

```bash
lake exe cache get
lake build
```

The GitHub workflow also runs the axiom audit. It includes negative fixtures that inject (in the runner's temporary checkout only) both a `sorry` proof and a home-rolled axiom; each must make the audit fail. The production repository and this branch do not contain those fixtures.

## What this verifies—and what it does not

Lean's kernel checks the stated formal theorem under the imported definitions and assumptions. The pilot verifies the matrix rank–nullity relation over \(\mathbb Q\), and the conditional arithmetic consequence used in the lesson example.

It does **not** certify the full Linear Algebra course, prove the rank assumption for a particular numeric matrix, formalise the lesson's solvability criterion, validate every exercise or answer key, or establish pedagogical clarity, accessibility or fairness. The theorem is a formal cross-check of one bounded concept, not a replacement for independent mathematics review or cold-solving.

Lean remains optional for learners. The formal project runs only in CI when its own files or workflow change.
