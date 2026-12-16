# Mathematics curriculum expansion — handoff

**Date:** 2026-12-16  
**Repository:** `guiltythreee/Limitless`  
**Base main:** `672651d432343b3cb4d468446cdcb728c54b4b35`  
**Implementation checkpoint:** `5083ba04a7164bdd0e67fd72a84694ec1b4e9a4f`  
**Branch:** `feat/math-curriculum-expansion-20261216`  
**Pull request:** [#534 — Expand Combinatorics and Linear Algebra curricula](https://github.com/guiltythreee/Limitless/pull/534)  
**Pre-integration backup:** `backup/math-curriculum-pre-integration-20261216` (points to the exact base main commit).

## Scope delivered

### Combinatorics

- Added the discipline-owned course route, registration and four substantive lesson modules: counting principles, permutations, combinations and binomial methods.
- Added diagrams and worked examples; the follow-up patch fills 16 standard worked-example gaps across the four published lesson modules.
- Added three-question checks per lesson.
- Added internal topic/stage metadata for Stars and Bars, inclusion–exclusion, recurrence, pigeonhole and generating functions. These remain unpublished because their lesson bodies do not exist yet.
- Connected Combinatorics to the existing academic taxonomy, generated navigation, Studies registrations, catalogue, Mathematics directory, global site navigation, content-engine and site-search workflow path filters.
- Kept the two existing Labs entries in the current site-nav registry; the patch's older context was adapted rather than replacing the newer page list.

### Linear Algebra

- Added 15 lessons across Sequences 07–03, three per sequence:
  - 07: subspaces, linear independence, basis and dimension.
  - 06: four fundamental subspaces, rank–nullity and linear maps.
  - 05: orthogonality, projections and least squares.
  - 04: determinants, cofactors/Cramer's rule, Gram–Schmidt and QR.
  - 03: eigenvalues/eigenvectors, diagonalisation, matrix powers and Markov chains.
- Updated the existing coverage ledger, lesson ordering and both pathways.
- Preserved the six existing lessons in Sequences 09 and 08 and their stable IDs. The source catalogue now contains 21 lessons.

## Reuse decision

**Borrow the existing architecture.** Combinatorics uses the existing academic taxonomy, navigation projection, Studies registration contract, catalogue generator, site-nav synchronizer and content/search engine. Linear Algebra extends `linear-algebra-source/app/content/` and its existing Next.js/static-export workflow. No new curriculum engine, navigation owner, registration system, progress store or build system was added.

## Explicit exclusions and preservation

- The uploaded ODE patch was not applied: Differential Equations are already in the published Calculus source and navigation.
- The older full Linear Algebra scaffold patch was not applied: the Linear Algebra app, its source modules, reward/learning-player contracts and static-export pipeline already exist on main.
- No user data, learner progress, localStorage, IndexedDB, Bookkeys files, Supabase records, account state or database schema was read, migrated or rewritten.
- No existing Linear Algebra lesson IDs or course routes were removed.

## Latest validation — 16 December 2026

**Validated source head:** `f866ef899ef99c56bdabbb3d6171dc2637c13ab9`  
**Pull request:** [#534](https://github.com/guiltythreee/Limitless/pull/534)  
**Base main:** `672651d432343b3cb4d468446cdcb728c54b4b35`.

### Source and integration checks

All listed runs are attached to the validated source head `f866ef899ef99c56bdabbb3d6171dc2637c13ab9`:

- [Build Linear Algebra #49834399107](https://github.com/guiltythreee/Limitless/actions/runs/49834399107) — passed reward integration, learning adapter/intelligence/landing tests, curriculum route and question-quality validation, TypeScript, static build and static-export verification. Upload of the validated export succeeded. The separate protected-main publisher job was skipped on the PR event as designed.
- [Content Processing Engine #49834399232](https://github.com/guiltythreee/Limitless/actions/runs/49834399232) — passed.
- [Shared study engine #49834398835](https://github.com/guiltythreee/Limitless/actions/runs/49834398835) — passed.
- [Site navigation #49834398952](https://github.com/guiltythreee/Limitless/actions/runs/49834398952) and [site search #49834398974](https://github.com/guiltythreee/Limitless/actions/runs/49834398974) — passed.
- [P6 contracts #49834399131](https://github.com/guiltythreee/Limitless/actions/runs/49834399131), [Bookkeys #49834398891](https://github.com/guiltythreee/Limitless/actions/runs/49834398891), [Metallurgy #49834399036](https://github.com/guiltythreee/Limitless/actions/runs/49834399036), [Probability #49834399063](https://github.com/guiltythreee/Limitless/actions/runs/49834399063), [Statistics #49834398871](https://github.com/guiltythreee/Limitless/actions/runs/49834398871), [Logical Reasoning #49834398845](https://github.com/guiltythreee/Limitless/actions/runs/49834398845), and [Open-source tooling #49834398860](https://github.com/guiltythreee/Limitless/actions/runs/49834398860) — all passed.
- [Agent PR evidence #49834398916](https://github.com/guiltythreee/Limitless/actions/runs/49834398916) and [backlog intake #49834398898](https://github.com/guiltythreee/Limitless/actions/runs/49834398898) — passed.

### Content review correction

Manual review found that the eigenvector identity for (A^{-1}v) in Sequence 03 needed the explicit condition that (A) is invertible (equivalently, (lambda 
e 0)). The lesson body and formula now state that condition. The corrected source is included in head `f866ef899ef99c56bdabbb3d6171dc2637c13ab9`, and its Linear Algebra validation/build passed.

Spot checks of the new Combinatorics worked examples and quiz answer indices found no arithmetic or answer-index errors in the inspected material. The Linear Algebra curriculum/question-quality validator passed for the full 21-record catalogue. A complete human review of every new Linear Algebra derivation and direct first-use visual/keyboard review remain outstanding.

### Release state

- **Source checks:** green on the validated implementation head above.
- **Linear Algebra static export:** source build/export and artifact upload passed; the protected-main publication job was skipped on the PR event. Refresh the generated output through the existing publisher after merge.
- **Cloudflare:** not yet deployed or production-verified. Current production output does not yet contain these lessons.
- **Data:** no learner progress, accounts, localStorage, IndexedDB, Bookkeys files, Supabase records or database schemas were migrated or rewritten.
- **Merge:** not performed. PR #534 remains open pending the remaining human lesson/first-use review and an explicit merge decision.

## Next action

Complete the full manual review of the new Linear Algebra lesson derivations and direct first-use review. If accepted, merge PR #534, refresh the Linear Algebra static export through the existing publisher, then verify the affected Cloudflare production routes.
