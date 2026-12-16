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

## Validation and release status

At the time this handoff was written, PR #534 had been opened from implementation head `5083ba04`. The exact-head GitHub Actions run list had not yet appeared in the connector response. Therefore:

- Curriculum checks: pending exact-head CI evidence.
- Combinatorics taxonomy, navigation, content-engine, search and learner-facing boundary checks: pending.
- Linear Algebra curriculum validation, TypeScript, reward/learning-player tests, Next.js build and static-export checks: pending.
- Generated Linear Algebra export freshness: pending.
- Cloudflare deployment and affected production route checks: pending.
- Manual lesson-quality audit (mathematical correctness, worked examples and distractor quality): pending.

Do not merge or label the curricula as production-published until exact-head checks are green, generated output is refreshed through the existing publisher, and Cloudflare production verification passes.

## Next action

Inspect PR #534's exact-head Actions, correct any failures, audit the new mathematical content and learner path, then complete the existing Linear Algebra static-export and Cloudflare release gates.
