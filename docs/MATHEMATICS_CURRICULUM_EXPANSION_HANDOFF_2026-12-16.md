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

**Validated implementation head:** `474cec74833d35d951fbbdb21ceb0f38d3c52c97`  
**Pull request:** [#534](https://github.com/guiltythreee/Limitless/pull/534)  
**Base main remains:** `672651d432343b3cb4d468446cdcb728c54b4b35`.

Exact-head GitHub Actions results:

- [Build Linear Algebra #49823804552](https://github.com/guiltythreee/Limitless/actions/runs/49823804552): passed reward integration, learning adapter/intelligence/landing tests, curriculum route and question-quality validation, TypeScript, static build and static-export verification. The export upload step passed; the protected-main publisher job was skipped because the event is a PR.
- [Content Processing Engine #49823804779](https://github.com/guiltythreee/Limitless/actions/runs/49823804779): passed.
- [Site navigation #49823804517](https://github.com/guiltythreee/Limitless/actions/runs/49823804517) and [site search #49823804507](https://github.com/guiltythreee/Limitless/actions/runs/49823804507): passed.
- [Shared study engine #49823805156](https://github.com/guiltythreee/Limitless/actions/runs/49823805156): passed.
- [P6 learning-player contracts #49823804476](https://github.com/guiltythreee/Limitless/actions/runs/49823804476), [Bookkeys #49823804555](https://github.com/guiltythreee/Limitless/actions/runs/49823804555), [Metallurgy #49823804574](https://github.com/guiltythreee/Limitless/actions/runs/49823804574), [Probability #49823804609](https://github.com/guiltythreee/Limitless/actions/runs/49823804609), [Statistics #49823804466](https://github.com/guiltythreee/Limitless/actions/runs/49823804466), [Logical Reasoning #49823804491](https://github.com/guiltythreee/Limitless/actions/runs/49823804491), and [Open-source tooling #49823804567](https://github.com/guiltythreee/Limitless/actions/runs/49823804567): all passed.
- [Agent PR evidence gate #49823960152](https://github.com/guiltythreee/Limitless/actions/runs/49823960152): passed. An earlier run against the previous PR-body revision failed because it lacked the gate's required section names; the corrected current body passed.
- [Engineering backlog intake #49823960068](https://github.com/guiltythreee/Limitless/actions/runs/49823960068): passed.

The Combinatorics gap-check follow-up is present in the current PR: the board/rectangle diagram and the additional standard examples in all four lessons are included. Spot checks of the new counting, permutation, combination and binomial arithmetic and quiz answer indices found no incorrect results in the inspected material. The Linear Algebra source quality validator passed for all 21 lesson records. A full human review of all new Linear Algebra derivations and the first-use UI remains outstanding.

### Release state

- **Source checks:** green on the validated implementation head above.
- **Linear Algebra static export:** source build/export and upload passed; protected-main publication was skipped on the PR event as intended. Regenerate after merge using the existing publisher.
- **Cloudflare:** not yet deployed or production-verified. The current production export does not yet contain this PR's new lessons.
- **Learner data:** no progress, accounts, local storage, IndexedDB, Supabase rows, Bookkeys data or database schemas were changed.
- **Merge:** not performed. Keep PR #534 open pending the remaining human lesson/first-use review and the explicit merge decision.

## Next action

Complete a full review of the new Linear Algebra derivations and the Combinatorics first-use route. If accepted, merge PR #534, refresh the Linear Algebra static export through the existing publisher, then verify the affected Cloudflare production routes.


### PR evidence gate body reconciliation — 16 December 2026

The PR description uses the exact required headings and the validation section explicitly uses the label `Validation evidence:`. The earlier gate failure on this docs-only revision was caused by the label `Exact-head evidence:`, which the workflow's evidence-text pattern does not recognise. The label was corrected. The next synchronize event is intended to re-evaluate the corrected body; this is a description-format correction, not an application-code change.
