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

## Initial PR-head validation checkpoint — 16 December 2026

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

### Final release state — 16 December 2026

- **PR #534:** merged into `main` as squash commit `d3308ee24e3c4cb5dbff40be4e2c9a0753ae0c73`.
- **Final synchronized source head:** `f597c63e5c25228c54280a179b4768ccbf6fbaed`. This head was reconciled on top of current `main` before the exact-head validation. All 14 PR workflow runs passed; 21 checks succeeded, 9 were intentionally skipped, and none failed or remained pending.
- **Generated static exports:** PRs [#537 Logical Reasoning](https://github.com/guiltythreee/Limitless/pull/537), [#538 Statistics](https://github.com/guiltythreee/Limitless/pull/538), [#539 Probability](https://github.com/guiltythreee/Limitless/pull/539), [#540 Linear Algebra](https://github.com/guiltythreee/Limitless/pull/540) and [#541 Metallurgy](https://github.com/guiltythreee/Limitless/pull/541) are merged. All five `.source-commit` markers point to the validated source merge commit above.
- **Cloudflare production:** deployment [run #49846455822](https://github.com/guiltythreee/Limitless/actions/runs/49846455822) completed successfully on 2026-12-16. The run passed export freshness, production Bookkeys build/staging, content registry and route validation, Studies/navigation interoperability, search-index compatibility, Worker/static-asset deployment, deployed Bookkeys route/static-asset checks, Open Source tooling asset checks, the production Bookkeys iframe browser test and production search-index verification.
- **Search:** the deployed production index contains 300 documents; the workflow verified six CP/ICPC lessons are searchable.
- **Curriculum registration:** the generated content registry includes Combinatorics at `/combinatorics/` and Linear Algebra at `/linear-algebra/studies/`. The deployment completed with those generated registrations present.
- **Data preservation:** no learner progress, accounts, localStorage, IndexedDB, Bookkeys files, Supabase records or database schemas were migrated or rewritten.
- **Remaining human review:** a complete human review of every new Linear Algebra derivation and direct first-use visual/keyboard review has not been completed. CI validation and spot checks are not a substitute for that review.

## Next action

Complete the remaining human review of the new Linear Algebra derivations and first-use keyboard/visual behaviour. The generated exports and Cloudflare production deployment are complete; no further publication step is pending.


## Current Calculus status — 20 December 2026

The older Calculus status above predates the 13-topic depth expansion and is historical. PRs #887, #942 and #944 are merged; current main `fcd09fe95506dc5a78255f2c9aaa07555cb6c8fc` has 13 published topics and 13 corresponding depth modules. PR #944 adds Taylor series, partial derivatives, multiple integrals, vector calculus and ODE depth content. Its exact-head automated checks passed, but its PR description explicitly leaves direct task/result testing, responsive/accessibility review and rendered-page verification unchecked.

A focused read of the five new modules and renderer found the sampled formulae/numerical examples consistent. This does not replace the Curriculum Design Standard's required reference-baseline decisions, outcome-to-teaching/practice traceability or independent core-problem solvability review. No Calculus-specific coverage ledger/evidence packet was found in the current source tree. The structural test also lacked an assertion that every published topic had a depth entry and was not wired into the existing Content Processing Engine workflow; branch `fix/calculus-depth-coverage-ci-20261220` addresses those two regression gaps and corrects the stale course hero summary.

Still unverified: real-browser KaTeX rendering, mobile layout, keyboard/screen-reader use, and first-use completion. The connected browser context was unavailable during the audit. Do not add another content layer until these acceptance checks are complete. Keep depth material optional beneath the core lesson.
