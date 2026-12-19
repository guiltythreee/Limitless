# Curriculum quality contract pilot — 17 December 2026

**Issue:** [#535 — Build a parameter-driven curriculum quality system across all disciplines](https://github.com/guiltythreee/Limitless/issues/535)  
**Implementation PR:** [#570 — merged](https://github.com/guiltythreee/Limitless/pull/570)  
**Final main:** `f196daf07f5b73028de0eb6e86f885eca18cd75a`

## User outcome

Maintainers can inspect one deterministic report showing which existing discipline-owned curriculum profiles have valid identity/scope metadata, references, outcome evidence, prerequisites and human-review status. The report is an internal CI artifact and workflow summary, not a learner-facing dashboard. Profile/catalog/validator source files are internal registration metadata and are explicitly excluded from learner content search by a content-engine regression check.

## Reuse decision

**Decision: Borrow.** Extend the existing `StudyDisciplineRegistration` contract with an optional profile property; attach profiles to their owning source registrations; invoke the validator from the existing `scripts/validate-content-registrations.mjs` pipeline and `.github/workflows/test-content-engine.yml`. Keep `academic-taxonomy.json` as the placement/readiness owner, `registrations.ts` as the aggregation point, and each discipline's existing content/assessment/progress data as its authority. No competing registry, learner store, renderer or question schema is introduced.

The current local extension points were inspected: `StudyDisciplineRegistration`, `STUDY_REGISTRATIONS`, the registration validator and existing integrity fixtures. External candidates were not necessary because the existing local architecture already supplies the owning source registrations and CI execution boundary.

## Pilot diversity

- **Logical Reasoning (course):** maps 14 source coverage areas to registered lesson IDs. Its own validator remains responsible for lesson bodies, worked examples and embedded quiz structure. Existing reference strings do not yet include exact editions/sections; scope classification, independent cold-solving and accessibility review remain pending.
- **Quant Trading (applied programme):** maps programme outcomes to its existing topic IDs. It declares native practice and assessment not applicable while those capabilities remain outside the current programme-owned source; curated cross-discipline resources remain pointers, not duplicated lessons.
- **MT202 Physical Metallurgy (engineering/applied module):** maps eight lesson-bearing chapters to registered lesson IDs and uses the authored chapter aims as initial outcome statements. Chapter question banks and detailed solutions remain in their existing JSON, validated by the Metallurgy course validator. Canonical engineering syllabus/reference mapping and independent technical review remain pending. Chapter 09 remains a revision pool without a theory lesson.
- **Computer Science (resource directory):** declares course teaching/practice/assessment not applicable with reasons and lists five existing resource IDs. Verified attribution/edition/use metadata and accessibility review remain gaps; it is not represented as a complete Limitless course.
- **Statistics (empty workspace):** records the existing empty state and the registered Mean module whose lessons array is empty. The report marks the workspace not-ready rather than implying published course completeness.

## Contract semantics and limits

Seventeen detailed catalog parameters map into nine discipline-profile declarations: identity/boundary, reference provenance, outcome coverage, prerequisite integrity, teaching completeness, practice completeness, assessment alignment, accessibility/representation and evidence provenance/freshness. CI validates unique parameter IDs, complete definitions and explicit known group mappings. Each profile declares required, recommended or not-applicable; every exception needs a reason. Domain requirements can request deterministic, semantic-signal, reference-drift or human-approval evidence.

Draft profiles surface incomplete academic review as warnings. Invalid/unresolved content IDs remain hard errors. Approved profiles require exact source revision and human review provenance. A deterministic pass never sets `certified=true`. Empty workspaces remain not-ready. Resource directories are not forced to invent course outcomes or assessments.

This first deterministic metadata validator does not perform semantic analysis or network reference-drift checks. Those modes are declared for future targeted jobs and are not claimed as complete. Existing content IDs remain the evidence resolution boundary: in Logical Reasoning, examples and quiz items are nested inside lesson records; in MT202, chapter question banks and solutions remain in separate JSON. The pilot does not invent a second question-ID registry.

## Preservation

No routes, lesson/question IDs, grading, storage keys, progress data, localStorage/IndexedDB, Supabase rows, taxonomy readiness, generated exports or Cloudflare configuration are changed. The report reads source metadata only and never invokes `readProgress`.

## Validation

Five draft profiles are attached to their source registrations: Logical Reasoning (course), Quant Trading (applied programme), MT202 (applied module), Computer Science (resource directory) and Statistics (empty workspace). PR #570 merged as `6bcfa0bc3e2c7b7db9f894a66ddfa65d6915d6c0`. Exact-head validation passed: 21 checks passed, 9 conditional checks skipped, 0 failed or pending. The Content Engine report contains 5 profiles, 0 hard errors, 73 review findings, 4 needs-review profiles, 1 not-ready workspace, 0 ready-for-owner-decision profiles, 0 certified profiles and 6 unprofiled registrations. Artifact: `curriculum-integrity-report.json` from run #50046292227.

## Next

Use the warning report to guide subject-owner approval of the scope/reference baselines; do not mark a profile approved until a qualified reviewer has checked the corresponding discipline evidence and Core solvability.


## Interim publication state before final export merges — 17 December 2026 (historical; superseded below)

- Current main is `e4e0b24e4ab0a8cea46787dcc407b02d83011c80` after PR #570 and PR #573 merged.
- Cloudflare deployment runs #50046730219 and #50046851898 failed safely at the source/export freshness gate because the Probability `.source-commit` marker was stale. No production deployment completed; production remains at the previous successful deployment.
- Five export-only PRs were generated from successful current-main source publishers: #575 Linear Algebra, #576 Statistics, #577 Probability, #578 Logical Reasoning and #579 Metallurgy. Their source build/publisher workflows passed, and their Content Engine checks and latest Agent PR evidence passed.
- The trusted auto-merge policy skips these PRs for manual review because generated export directories are not mapped to the exact-path validator allowlist. The explicit body marker alone does not override this exclusion. Do not weaken the policy or modify source markers manually.
- Once the owner approves and the five export PRs are merged, re-check the Cloudflare deployment triggered by the final export merge. Confirm source freshness, Worker/static assets, all five discipline routes, Bookkeys iframe and production search index.
- PR #570's deterministic contract work is complete, but issue #535 remains open for human subject review. The five profiles are drafts; 73 findings remain review evidence, not automatic certification.


## Interim post-merge continuation — 17 December 2026 (historical; superseded below)

- Probability's source-owned evidence gate merged in PR #580 as `4313b69cd1f01080754e1a60c229293c60820096`. Its exact-head checks passed on `03b48f9c7355cfae38f9279d4e39a443e959941c`: Probability validation/evidence tests, TypeScript, static build/export, Content Engine, shared study engine, navigation, tooling/security and Agent PR evidence.
- Logical Reasoning's copied README correction merged in PR #558 as `5957ba1170f780864dbdcef1ec311db50764b793`; no learner-facing code changed.
- Current main at this handoff refresh is `5957ba1170f780864dbdcef1ec311db50764b793`.
- These merges do not close #535. The 12-point acceptance gate remains incomplete; subject-owner scope/reference approval, independent Probability review, Core cold-solving, answer/solution verification and accessibility/first-use review are outstanding.
- Cloudflare production publication is not claimed. The latest deploy freshness checks #50047469275 and #50047766219 failed safely; generated export PRs #577–#579 remain open.


## Final export and production state — 17 December 2026

- Final documentation reconciliation: PR #585 updates the repository tracker and this handoff after the production deployment.

- All five generated export PRs are merged: #575 Linear Algebra, #576 Statistics, #577 Probability, #578 Logical Reasoning and #579 Metallurgy. The five source markers are now fresh on main.
- Current main is `f3ecc484a260b915ae580deba3c8766a168b6d2c`.
- Cloudflare production deployment [run #50049246080](https://github.com/guiltythreee/Limitless/actions/runs/50049246080) succeeded on this commit. The workflow verified all five source/export freshness markers, built and staged Bookkeys, built the content registry/search index, validated published routes and Studies/navigation, deployed the Worker/static assets, and verified production routes/assets, the Bookkeys iframe and production search index.
- The final curriculum integrity artifact from Content Engine run #50046292227 records 5 profiles, 0 hard errors, 73 review findings, 4 needs-review profiles, 1 not-ready workspace, 0 ready-for-owner-decision profiles, 0 certified profiles and 6 unprofiled registrations. These findings remain human-review requirements; they do not certify any course.
- Issue #535 remains open for independent subject review, authoritative references, accessibility and Core cold-solvability. Keep all five profiles in draft state until their subject owners complete those gates.
- [PR #582](https://github.com/guiltythreee/Limitless/pull/582) is the next quality-contract layer: topic/concept evidence, visual evidence, worked examples, practice progression and option-specific question rationale/tags. Agent PR evidence passed; its Content Engine check was cancelled after main advanced. Update it to current main and rerun exact-head CI before merge.
- [PR #583](https://github.com/guiltythreee/Limitless/pull/583) is the separate Maths Trainer adaptive-evidence foundation. Do not duplicate it while planning the next stage.


## Post-PR #582 evidence and publication state — 17 December 2026

- PR #582 merged as `f196daf07f5b73028de0eb6e86f885eca18cd75a`. Its exact-head validation passed on `53a9a1f77b7d9cdd10f8a13f5b0ea9af887c8169`: Content Processing Engine, shared question-quality engine, Metallurgy regression, shared Studies, Probability/Statistics/Linear Algebra/Logical Reasoning builds, Bookkeys, P6 contract types, navigation and Agent evidence.
- The Content Engine report from run #50049605347 records 5 profiles, 0 hard errors, 76 profile review findings, 4 needs-review profiles, 1 not-ready workspace, 0 ready-for-owner-decision profiles and 0 certified profiles. Three topic-evidence gaps are reported for Logical Reasoning, MT202 and Quant Trading; six registrations remain unprofiled.
- The new contract checks require topic scope mapping, concept evidence, illustration decisions/assets, complete worked examples and configurable practice progression. The question-quality engine preserves option-specific rationales and misconception tags and emits an advisory-only length-giveaway warning. It does not establish plausibility or correctness.
- PR #587 is the draft dependency graph/invalidation layer. It consumes the existing profile/content IDs and adds reverse dependency traversal and graph-diff invalidation; exact-head CI and report review remain pending.
- All five new export publisher workflows after PR #582 completed successfully and created PRs #588–#592. They are not yet merged. The latest successful Cloudflare deployment remains run #50049246080 on deployed commit `f3ecc484a260b915ae580deba3c8766a168b6d2c`; no deployment after PR #582 is claimed.
- Issue #535 remains open. Independent subject review, reference verification, actual asset-file existence, accessibility, worked-solution verification and Core cold-solvability remain outstanding.


---

## Pre-parameter lesson-archetype foundation — 17 December 2026

**Main baseline at implementation:** `4b37f15ba6ed80b5e5107040f455a3180a647f23`.  
**Implementation PR:** [#594 — discipline-neutral lesson archetype validation](https://github.com/guiltythreee/Limitless/pull/594).  
**Initial source head tested:** `0bc8c5ae729ea4639a146c76ada9b765f588e48c`.

### What this adds before course-specific parameter authoring

- A reusable, in-memory lesson-evidence adapter contract in `shared/studies/curriculum-quality-lesson-archetypes.mjs`.
- Five archetypes with distinct component expectations and human review prompts: theory/exposition; proof/derivation; numerical/computational method; experimental/laboratory; historical/source interpretation.
- Structural checks for required components, conditional applicability decisions, reasoned not-applicable exceptions, existing discipline/content IDs, stable source locators, outcome IDs and independent-review metadata.
- Synthetic valid, incomplete, unresolved, ambiguous/review and deliberately defective fixtures. The existing `curriculum-integrity.test.mjs` runs them in the Content Processing Engine workflow.

### Exact-head validation

The source head `0bc8c5ae729ea4639a146c76ada9b765f588e48c` passed:

- Content Processing Engine [#50052496715](https://github.com/guiltythreee/Limitless/actions/runs/50052496715). Its log explicitly records: “Curriculum lesson archetype evidence fixtures passed” and “Curriculum integrity audit fixtures passed.”
- Metallurgy Regression Tests [#50052496524](https://github.com/guiltythreee/Limitless/actions/runs/50052496524).
- Shared Studies engine [#50052496572](https://github.com/guiltythreee/Limitless/actions/runs/50052496572).
- P6 Learning Player Contract Types [#50052496564](https://github.com/guiltythreee/Limitless/actions/runs/50052496564).
- Agent PR evidence [#50052597207](https://github.com/guiltythreee/Limitless/actions/runs/50052597207).

### Explicit limitations

This is not yet wired into live course profiles or the generated quality report. No course-specific topic/lesson parameter values, reference baselines, or approved discipline profiles were authored or changed. The five archetype fixtures are synthetic; no existing lesson has been retrospectively declared compliant. Structural validity never sets `certified=true`; source accuracy, proof correctness, visual effectiveness, experimental validity, historical interpretation and learner solvability remain subject-review matters.

### Next safe step

After the current-main dependency/evidence graph and question-bank diagnostics workstreams are reconciled, integrate this adapter into the shared profile/report contract without changing any course's parameter values. Then prove the adapter on one discipline-owned lesson source using synthetic or explicitly draft evidence. Only after that should subject owners approve course-specific scope, references and parameters. Keep #535 open and its completion gates unchecked.

**Tracker coordination:** PR #583 currently changes `docs/PROJECT_TRACKER.md`; this handoff records the work now, while the overlapping tracker refresh should be reconciled after #583 merges.


## Lesson-archetype foundation — final exact-head verification

**Implementation PR:** [#594 — discipline-neutral lesson archetype validation](https://github.com/guiltythreee/Limitless/pull/594)  
**Exact tested head:** `7a5de5c9ceadce66dd44ec89e4e46c4961c769fd`  
**Base:** `4b37f15ba6ed80b5e5107040f455a3180a647f23`.

The generic lesson adapter now includes five distinct archetypes, a self-validating archetype catalogue, required/conditional component checks, explicit non-applicability reasons, stable registered content/source references, repository-relative path validation, source path/locator consistency, and a review boundary that never sets academic certification. The synthetic suite includes valid fixtures and deliberately defective, incomplete, unresolved and ambiguous cases for each relevant rule.

**Exact-head workflow evidence on `7a5de5c9ceadce66dd44ec89e4e46c4961c769fd`:**

- Content Processing Engine [#50054080289](https://github.com/guiltythreee/Limitless/actions/runs/50054080289) passed. Its log records both the lesson-archetype fixture suite and the existing curriculum-integrity suite as passed. The source-only audit recorded 5 profiles, 0 hard errors, 76 review findings; that is a metadata/structural report, not course certification.
- Metallurgy Regression Tests [#50054080353](https://github.com/guiltythreee/Limitless/actions/runs/50054080353) passed.
- Shared Studies engine [#50054080413](https://github.com/guiltythreee/Limitless/actions/runs/50054080413) passed.
- P6 Learning Player Contract Types [#50054080701](https://github.com/guiltythreee/Limitless/actions/runs/50054080701) passed.
- Agent PR evidence [#50054080551](https://github.com/guiltythreee/Limitless/actions/runs/50054080551) passed.
- Probability build [#50054080398](https://github.com/guiltythreee/Limitless/actions/runs/50054080398), Linear Algebra build [#50054080302](https://github.com/guiltythreee/Limitless/actions/runs/50054080302), Logical Reasoning build [#50054080296](https://github.com/guiltythreee/Limitless/actions/runs/50054080296), Statistics build [#50054081094](https://github.com/guiltythreee/Limitless/actions/runs/50054081094), and Bookkeys regression [#50054080263](https://github.com/guiltythreee/Limitless/actions/runs/50054080263) passed.

**Still deliberately not done:** no course-specific profile values, authoritative course reference baselines, canonical syllabus mapping, topic parameter selections, live lesson-to-archetype migrations, human academic approvals or course certifications were created. The lesson validator is generic infrastructure only; live profile/report integration is deferred until the current-main dependency graph and bank-diagnostics workstreams are reconciled. Issue #535 remains open and its 12 completion gates remain unchecked.


---

## Current-main continuation — authoring gate and exact-head verification (17 December 2026)

**Current main at this checkpoint:** `baaa239d581236cf61ea979649c7cd6022bd6e1d`.

The pre-course generic foundation has now advanced through merged PRs #593, #594, #595 and #613:

- #593 provides bank-level question diagnostics and opt-in LQAS.
- #594 provides five lesson archetypes and structural/review-boundary fixtures.
- #595 provides the source-evidence dependency graph and downstream invalidation.
- #613 verifies repository-local illustration assets and runs exact base-to-head change-impact analysis.

PR #613 exact-head Content Processing Engine run [#50060598837](https://github.com/guiltythreee/Limitless/actions/runs/50060598837) and Agent PR evidence [#50060692325](https://github.com/guiltythreee/Limitless/actions/runs/50060692325) passed on `3c254dd1d6bc37c743acc3fdd35decbb3de3bec7`. Its report records 5 draft profiles, 0 hard errors, 76 review findings, 0 certified profiles, 402 dependency nodes, 447 edges, 0 unresolved references, 0 cycles and 0 structural issues. No live profile declares a local illustration path (0 checked). The infrastructure-only PR mapped no course-source paths and invalidated all 402 nodes because shared contract files changed. Learner-progress inspection is prohibited and was not performed.

The shared question-quality suite covers all 12 declared normalized formats with one positive and one deliberately defective fixture per format, verifies integration through the shared runner, and explicitly rejects unknown/null formats. The existing `test:quality` command runs the suite.

A maintainer-facing controlled authoring gate is now documented in [CURRICULUM_PROFILE_AUTHORING_GATE.md](CURRICULUM_PROFILE_AUTHORING_GATE.md). It distinguishes draft authoring from approval/certification; specifies source ownership, real-ID traceability, format adapters, exact-head CI, change-impact inspection and preservation requirements; and records the reference-drift limitation and branch-protection verification boundary.

## Live remote reference monitoring — 17 December 2026

**Implementation branch:** `feat/curriculum-reference-live-monitor-current-main`  
**Base:** `99f4a3233639e99b34279d71b9ffc724384405a0`  
**Status:** implementation and deterministic fixtures validated on code head `225cebeb37ac58a68130c1a02c48e4561871cab4`; PR remains draft for review/coordination.

The monitor extends the discipline-owned `curriculumQualityProfiles[].references` metadata and the existing shared evidence dependency graph. It does not add a global reference registry. It requires verified source metadata, a current verification date, a named issuing authority, recent human authority approval, a pinned SHA-256 baseline and the exact supported byte-hash scope. It compares HTTP entity-body bytes returned with `Accept-Encoding: identity`; this detects byte-level drift, not semantic academic changes.

Security boundaries:
- Exact host allowlist supplied through repository Actions variable `CURRICULUM_REFERENCE_ALLOWED_HOSTS`; empty means no network requests.
- HTTPS port 443 only; reject credentials, fragments, literal IP URLs and unsupported URLs.
- Resolve and pin public IPv4 in the request's socket lookup; reject private/special-use or mixed/IPv6 DNS results.
- Never follow redirects; reject non-identity encodings; cap DNS/request time at 10 seconds and response size at 8 MiB by default / 20 MiB hard maximum.
- Workflow is read-only, creates no issues/commits/PRs and does not inspect learner progress or mutate baselines, review metadata, readiness or certification.

The weekly workflow writes a JSON report artifact and Step Summary. It does not run external polling until the allowlist is configured. The workflow discovered 14 references, all in `logical-reasoning.course`; each is a book bibliography entry with no `sourceUrl`. All 14 failed eligibility because source URL, issuing authority, verification status/date, authority approval, SHA-256 baseline and supported hash scope are missing. The exact host allowlist was unset, so no external requests were made. Subject owners must decide whether these bibliographic references should be linked to stable publisher/catalog metadata pages; do not point the monitor at copyrighted book files or invent hashes.

PR #655 remains open and overlaps the reference-provenance fields added to the evidence dependency graph; it does not add the new TypeScript reference fields. This branch adds the typed contract and live polling. The graph metadata patch is aligned with #655 to avoid duplicate/conflicting changes. Coordinate merge order and retain the deterministic drift helper from #655; reconcile the combined diff before merging either PR. Issue #535 remains open; no course is certified.

**Validation:** exact-head monitor workflow #50102849257, Content Processing Engine #50102849456, shared study engine #50102849277, P6 types/build #50102849279, Metallurgy #50102849386, Bookkeys #50102849326, Probability #50102849561, Statistics #50102849356, Linear Algebra #50102849324, Logical Reasoning #50102849377 and site navigation #50102849365 passed. The Agent PR evidence gate is skipped because PR #702 remains draft. No production deployment or merge occurred.

**Next action:** coordinate PR #655's dependency-graph provenance additions with this PR's typed contract and live monitor, then obtain human review. Do not merge without explicit owner authorization.

### Outstanding

- Reference-drift automation is not implemented. Reachability must not be treated as authority or content identity; manual revalidation remains required until explicit revision/hash semantics and a bounded checker are implemented.
- Five current profiles remain drafts. Topic/concept/example/practice evidence and local visual paths are not comprehensively populated from source owners.
- Repository rulesets returned an empty list; classic branch protection could not be read because the integration received HTTP 403. A repository administrator must verify Settings → Rules and configure required exact checks. No hard merge enforcement is claimed.
- Independent subject-owner review, source/edition approval, answer/solution verification, accessibility review and Core cold-solvability remain human acceptance gates.

No course is certified and issue #535 remains open. The next implementation step is a narrowly scoped reference-freshness design/validator, followed by controlled discipline-owned evidence population. Do not expand course profiles by inventing evidence or approving unreviewed scope.


---
