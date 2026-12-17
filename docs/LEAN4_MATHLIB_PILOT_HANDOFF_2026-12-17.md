# Lean 4 + Mathlib pilot — Linear Algebra rank–nullity

**Date:** 2026-12-17 (IST)  
**Issue:** [#536 Pilot Lean 4 + Mathlib for formal verification of a Mathematics unit](https://github.com/guiltythreee/Limitless/issues/536)  
**Base main:** `af0e84fcef23d6de93d49a78bc76b67fb2d779da`  
**Implementation branch:** `feat/lean4-mathlib-linear-algebra-pilot-20261217`  
**Pilot owner:** `formal/linear-algebra-rank-nullity/`  
**Owning course lesson:** Linear Algebra lesson ID `rank-nullity`

## Reuse decision

**Decision: Borrow.** The existing Linear Algebra course already teaches rank–nullity in `linear-algebra-source/app/content/rank06.ts`, and Mathlib already supplies the finite-dimensional linear-map and matrix-rank results needed for a faithful formal statement. The pilot uses Mathlib's `Matrix.finrank_range_mulVecLin` and `LinearMap.finrank_range_add_finrank_ker`, rather than rebuilding vector-space or matrix theory.

The official `leanprover/lean-action` is pinned to commit `ba3fdfe5c4476c925da13bf11a005ddb47e47aee` (v1.7.1). Its action implementation enables build and axiom audit; the audit script itself pins `axiom-audit` v0.1.2 to commit `46024e005996495c65ef609368e11ab39c4222e3`. Both inspected repositories declare Apache-2.0 licensing. Mathlib is pinned to commit `b19a33db3379b26e9dd8e640ee93c4f0548fca0a` (v4.37.0), with the matching Lean toolchain `leanprover/lean4:v4.37.0`.

No external source code is copied into Limitless. The workflow consumes the upstream action and imports Mathlib.

## Formal scope and mapping

| Formal declaration | Existing course evidence | What is proved |
|---|---|---|
| `LimitlessLinearAlgebra.rank_nullity_matrix` | Lesson `rank-nullity`; objective/formula “rank A + dim N(A) = n” | For any finite-indexed matrix over `ℚ`, matrix rank plus the finite dimension of the kernel of its multiplication map equals the number of columns. |
| `LimitlessLinearAlgebra.seven_columns_rank_three_have_nullity_four` | Lesson `rank-nullity`; worked example **Counting dimensions** | A (4\times7) matrix whose rank is 3 has a 4-dimensional null space. |

The numeric corollary formalises the exact inference made by the existing worked example. It assumes the matrix rank is 3; it does not claim to calculate or certify that premise for a particular matrix.

## Trust boundary and negative tests

The workflow invokes the action's axiom audit with the explicit allowlist `propext,Classical.choice,Quot.sound` and root namespace `LimitlessLinearAlgebra`. The selected auditor works from compiled Lean environments and checks transitive axiom dependencies. Per its own documentation, it checks which axioms declarations use; it does not itself prove theorem validity. Validity is established by the Lean build/kernel type-check before the audit.

The workflow includes two isolated negative fixtures that exist only in the GitHub runner's temporary checkout:
1. A theorem using `sorry` must compile far enough for the audit to reject `sorryAx`.
2. A theorem that depends on a home-rolled axiom must be rejected as outside the allowlist.

The regular source tree contains neither fixture. CI must demonstrate both expected failures; the negative-test gate is not accepted merely because the workflow YAML exists.

## What remains outside this pilot

- The theorem is formalised over `ℚ`, for finite-indexed matrices. This pilot does not claim a course-wide formalisation over every field or module.
- It does not formalise the augmented-rank solvability criterion, the four-subspace decomposition, every quiz or answer key, or the proof of the rank assumption in the numeric example.
- Kernel-checked validity does not establish that the lesson is clear, complete, accessible, fair or independently learnable. Human subject review and cold-solving remain necessary.
- Lean is an author/reviewer tool. Learners do not need Lean to open lessons, attempt practice, earn progress or use the normal Linear Algebra application.

## Validation record

**Initial implementation commit:** `10867abbf42db8bb014f63652461686b444c9cdd`.  
**PR-head CI:** pending at handoff creation; record the exact PR head and workflow runs here after they complete.  
**Authoring/build/maintenance cost:** not yet measured; use the exact CI timings and follow-up maintenance observations rather than estimating from the action definition.  
**Deployment:** no production route, static export or Cloudflare change is expected; this is an internal CI-only formal project.  
**Data preservation:** no user data, accounts, progress, browser storage, Supabase records, routes or course schemas were read or changed.

## Recommendation gate

Do not expand Lean to other Mathematics topics until this pilot has:
- a passing exact-head clean build and axiom audit;
- passing negative checks for both unfinished proofs and unapproved axioms;
- a reviewer confirming that the formal statement matches the course's intended assumptions and notation;
- a measured build/maintenance cost and a decision on whether the value justifies another narrowly scoped unit.
