# Probability events — Lean 4 + Mathlib pilot

**Status:** bounded author/reviewer verification pilot for Issue [#536](https://github.com/guiltythreee/Limitless/issues/536).

This project formalises a small portion of the existing Probability course. Lean is an optional tool for authors and reviewers; learners do not need Lean, Lake, GitHub or a local development environment to study the course.

## Why this unit

The pilot selects the existing introductory unit on events and set algebra. Its definitions and propositions are self-contained, already taught in the course, and have a clear correspondence to stable lesson IDs:

| Formal declaration | Existing Probability lesson | What is checked |
| --- | --- | --- |
| `Event` | `events-operations` | An event is a set of outcomes. |
| `MutuallyExclusive` | `mutually-exclusive` | Two events cannot occur together. |
| `event_union_comm` | `events-operations`, `set-theory` | Order does not change a union. |
| `event_inter_union_distrib` | `set-theory` | Intersection distributes over union. |
| `event_compl_union` | `set-theory` | De Morgan's law. |
| `event_difference_eq_inter_compl` | `set-theory` | Difference is intersection with complement. |
| `mutually_exclusive_symm` | `mutually-exclusive` | Mutual exclusivity is symmetric. |
| `measure_union_of_mutually_exclusive` | `mutually-exclusive` | Measure additivity for two disjoint measurable events. |

The formal statements are cross-references to the course, not duplicated learner-facing lessons. The course source remains authoritative for explanation, examples, exercises and grading.

## Reproducibility and trust boundary

- Lean toolchain: `leanprover/lean4:v4.37.0`.
- Mathlib: commit `125ee4318129ae029f5e054c0f21b5fd6f34492b`.
- The committed `lake-manifest.json` pins Mathlib and its transitive dependencies.
- CI uses `leanprover/lean-action` at commit `ba3fdfe5c4476c925da13bf11a005ddb47e47aee`, with the Mathlib cache enabled.
- The axiom audit uses `leanprover-community/axiom-audit` tag `v0.1.2`, and verifies that the tag resolves to commit `46024e005996495c65ef609368e11ab39c4222e3`.
- The accepted axiom set is exactly `propext, Classical.choice, Quot.sound`. The project does not use `native_decide`, `sorry`, `admit`, or project-defined axioms.
- The CI regression compiles a temporary intentionally unfinished theorem and proves that the kernel-environment axiom audit rejects its `sorryAx` dependency. The fixture is removed and is never committed as production proof content.

The audit reads the compiled environment. It complements compilation; it is not a source-text grep. The action and audit tool's behaviour, allowlist and native-decision boundary were inspected at the pinned revisions recorded above.

## What this pilot verifies — and what it does not

It verifies that the selected definitions and statements compile in Lean and that the checked proofs do not depend on axioms outside the approved allowlist. The measure-additivity result is supplied by Mathlib's measure theory and used under its stated measurability/disjointness assumptions.

It does **not** certify that:
- the lesson is clear, complete, accessible or pedagogically fair;
- the course's examples, exercise wording, answer keys or grading are correct;
- every textbook section or all Probability content is represented;
- the model assumptions of a real-world probability problem are appropriate;
- an informal lesson statement is equivalent to a formal theorem unless the mapping has been reviewed by a subject expert.

Kernel-checked validity is narrower than curriculum quality. Subject review must confirm that the formal statements express the intended lesson claims and use the same assumptions.

## Maintenance and expansion decision

The initial maintenance surface is one optional Lean project, one eight-declaration module and one isolated workflow; no learner route, progress key, question schema or production export changes. CI duration and authoring/maintenance time have not yet been measured on a completed run, so this pilot does not invent cost figures.

**Expansion recommendation:** do not roll Lean out across the course yet. First review the formal-to-lesson mapping and measurability assumptions, inspect the first exact-head CI run, and record the observed CI/build cost. Expand only if the bounded proof work catches meaningful mathematical defects without imposing disproportionate authoring and maintenance cost.
