# Curriculum quality contract pilot — 17 December 2026

**Issue:** [#535 — Build a parameter-driven curriculum quality system across all disciplines](https://github.com/guiltythreee/Limitless/issues/535)  
**Branch:** `feat/curriculum-quality-contract-mainline-20261217`  
**Base:** `5bffb9ed07d22f859aea284ed0de98b91169c60b`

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

Five draft profiles are attached to their source registrations: Logical Reasoning (course), Quant Trading (applied programme), MT202 (applied module), Computer Science (resource directory) and Statistics (empty workspace). The existing Content Engine registration audit validates the catalog and profile metadata, writes the result into `curriculum-integrity-report.json`, and fails on deterministic profile errors. The same workflow runs positive and negative contract fixtures. Exact-head CI evidence will be added after the workflow run.

## Next

Use the warning report to guide subject-owner approval of the scope/reference baselines; do not mark a profile approved until a qualified reviewer has checked the corresponding discipline evidence and Core solvability.
