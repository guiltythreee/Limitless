# Curriculum profile authoring gate

**Status:** Controlled draft authoring only. Academic approval and course certification remain blocked until the relevant subject-owner and independent-review evidence is complete.

**Governing issue:** [#535 — Build a parameter-driven curriculum quality system across all disciplines](https://github.com/guiltythreee/Limitless/issues/535)

**Initial implementation baseline:** `main` at `baaa239d581236cf61ea979649c7cd6022bd6e1d` (17 December 2026). The PR was opened against the subsequently advanced `main` at `0a9e8d2f60f79abf930ab7ebdb36602c379e58bb`.

This document is a maintainer gate, not learner-facing content and not a declaration that any course is complete. It defines when a discipline may add or revise a **draft** quality profile, and what remains necessary before a profile can be approved or described as verified.

## 1. Architecture that must be reused

The canonical ownership boundaries remain:

- `shared/studies/academic-taxonomy.json`: academic placement and learner-facing readiness.
- `shared/studies/registrations.ts` and discipline registrations: canonical registration aggregation.
- Each discipline's existing source modules and coverage ledger: authoritative topics, lessons, questions, answers, examples, visuals and assessments.
- `shared/studies/curriculum-quality-contract.mjs`: universal profile and topic-evidence structural audit.
- `shared/studies/curriculum-quality-lesson-archetypes.mjs`: archetype-specific lesson evidence checks.
- `shared/studies/curriculum-quality-dependencies.mjs`: evidence dependency graph and downstream invalidation.
- `shared/studies/curriculum-quality-assets.mjs`: repository-local illustration-file verification.
- `metallurgy-source/question-quality/`: shared normalized question-quality engine and discipline/format adapters.
- `scripts/validate-content-registrations.mjs` and `.github/workflows/test-content-engine.yml`: source-only report and CI owner.

Do not create a second course registry, lesson/question schema, renderer, grading system or learner-progress store. Do not infer evidence from question counts, lesson counts, route presence, resource links or generated exports.

## 2. Verified generic infrastructure

The following merged work is the baseline for this gate:

| PR | Capability | Evidence |
| --- | --- | --- |
| [#570](https://github.com/guiltythreee/Limitless/pull/570) | 17-parameter catalog, profile contract and source-only report | Merged; five profiles remain drafts. |
| [#582](https://github.com/guiltythreee/Limitless/pull/582) | Topic/concept, canonical-element, illustration, worked-example, practice-stage and option-level distractor evidence | Merged; no course is certified by these structural checks. |
| [#593](https://github.com/guiltythreee/Limitless/pull/593) | Question-bank diagnostics and opt-in LQAS profile | Merged; live banks are not automatically enrolled. |
| [#594](https://github.com/guiltythreee/Limitless/pull/594) | Five lesson archetypes with conditional components and negative/review-boundary fixtures | Merged; source adapters still need to map real lessons. |
| [#595](https://github.com/guiltythreee/Limitless/pull/595) | Stable evidence dependency graph, unresolved-target/cycle checks and invalidation | Merged; graph depth depends on real source evidence being populated. |
| [#613](https://github.com/guiltythreee/Limitless/pull/613) | Local visual-file checks and exact base-to-head evidence invalidation | Merged; current draft profiles declare zero local visual files. |

### Exact-head evidence inspected

- PR #594: Content Processing Engine [run #50059044937](https://github.com/guiltythreee/Limitless/actions/runs/50059044937), Agent PR evidence [run #50059090832](https://github.com/guiltythreee/Limitless/actions/runs/50059090832), plus the affected course, shared Studies, P6, Bookkeys, Metallurgy and navigation checks all passed on its final head.
- PR #613: Content Processing Engine [run #50060598837](https://github.com/guiltythreee/Limitless/actions/runs/50060598837) and Agent PR evidence [run #50060692325](https://github.com/guiltythreee/Limitless/actions/runs/50060692325) passed on exact head `3c254dd1d6bc37c743acc3fdd35decbb3de3bec7`.
- PR #613 report: 5 draft profiles, 0 hard errors, 76 review findings, 0 certified profiles; 402 dependency nodes, 447 edges, 0 unresolved references, 0 cycles and 0 structural issues. No profile declared a local illustration path (0 checked). The CI change-impact run reported 0 unmapped source paths and invalidated all 402 nodes because shared contract files changed. The workflow explicitly prohibits learner-progress inspection.

The 12 declared normalized question formats have versioned structural contracts. The existing format-evidence suite includes a positive and deliberately defective fixture for each format, verifies integration through the shared validator, and explicitly rejects unknown/null formats. The existing `test:quality` command runs this suite; no live bank is opted into a stricter profile by registration alone.

## 3. Gate for adding or revising a draft profile

A contributor may submit a draft profile only when all of the following are true:

- [ ] **Source owner identified.** The profile is attached to the existing discipline registration and derives scope/evidence from that discipline's own ledger and source modules.
- [ ] **Reuse decision recorded.** The PR identifies the canonical source files, existing validator/adapters and related PRs; no competing architecture is introduced.
- [ ] **Scope is honestly classified.** Intended learner, level, prerequisites, scope, exclusions and outcomes are recorded. Each in-scope topic is classified as core, elective/recommended, enrichment or planned/out of scope with reasons where appropriate.
- [ ] **Reference provenance is explicit.** Every adopted source records issuing body/author, title, edition/date, exact sections or knowledge units, stable URL/identifier where available, verification status and the date/reviewer of the source check. A link by itself is not evidence that a framework was applied.
- [ ] **Evidence uses real stable IDs.** Outcome, teaching, demonstration, practice and assessment links resolve to existing discipline-owned records. No placeholder IDs or invented examples/assets are allowed.
- [ ] **Topic evidence is populated from source inspection.** Concepts, canonical elements, lesson archetypes, illustration decisions, worked examples and practice families map to real content IDs and source locators. Planned topics remain visibly empty.
- [ ] **Question formats are inventoried.** Every native format is mapped losslessly to a supported normalized format or marked explicitly unsupported with a reason. Format profiles and adapters have positive, negative and ambiguous/unknown-format tests. Existing question IDs, answers and option ordering are preserved.
- [ ] **Human review is accurately pending.** Scope/reference approval, semantic review, accessibility review and independent Core cold-solvability are not marked approved until the named qualified reviewer has actually completed them.
- [ ] **Change impact is inspected.** The PR's exact base-to-head report is reviewed for mapped paths, unmapped source changes, shared-contract invalidation and generated-output exclusions. A change that cannot be mapped remains a review finding; it is never silently ignored.
- [ ] **Exact-head CI passes.** Run the Content Processing Engine and every affected discipline, shared question-quality, shared Studies, P6, Bookkeys, Metallurgy, navigation and Agent evidence check applicable to the changed paths. Record the exact head SHA and run URLs.
- [ ] **Preservation is demonstrated.** The PR states and tests that lesson/question IDs, grading, routes, storage, local progress, account data and Supabase records are not rewritten or inspected by the audit.

A draft may intentionally fail or produce review findings. Do not remove findings or weaken requirements to obtain a green report.

## 4. Reference freshness boundary

**Phase 1 metadata drift guard is implemented in this branch; live remote-content polling is deliberately not implemented.** The new `shared/studies/curriculum-quality-reference-drift.mjs` module evaluates declared provenance metadata and compares successive baselines. It does not fetch URLs, infer an issuing authority, or claim that a remote source is unchanged.

For a reference to be reported as `metadata-current`, its record must include a stable ID/title, issuing authority, HTTPS source URL, edition or revision, inspected sections, a valid verification date within the configured freshness window, `verificationStatus: "verified"`, and explicit human authority-review metadata. If a content hash is supplied, it must be a SHA-256 hex digest and declare the exact bytes/representation it covers. This state means the metadata and recorded review are current; it does **not** certify academic correctness or authority.

The baseline comparator flags additions, removals and changes to source URL, issuing authority, edition, revision, content hash or hash scope as requiring human revalidation. The existing dependency graph already represents each reference as a stable node; changes to its edition/revision/hash metadata are therefore included in graph diffs and invalidate downstream profile evidence.

Until a separately reviewed live checker exists:

1. Treat HTTP success as **reachable only**, never as proof of unchanged content, current edition or authority.
2. Prefer stable identifiers (DOI, ISBN, standards number, official release/tag or archived revision) over mutable landing pages.
3. Never silently replace a baseline hash or compare hashes over different representations (for example, a PDF byte hash against an HTML landing-page hash).
4. A changed hash, edition, revision, source URL or unavailable source creates a revalidation finding. It must not auto-approve a replacement source.
5. Sources without stable machine-checkable revisions remain subject to manual revalidation by the discipline owner at profile revision and scheduled review.
6. Any future network checker must use bounded timeouts, response-size limits, explicit allowlisted hosts/schemes, safe redirect handling, no credentials, no private/local destinations and no mutation of source metadata.

The deterministic fixtures run in the Content Processing Engine workflow. The five live draft profiles have not been populated or upgraded by this infrastructure change.

## 5. Approval and certification gates

A successful structural audit can produce **structurally valid** evidence only. It cannot approve a course.

A profile must remain `draft` until:

- A qualified subject owner has reviewed the declared scope against applicable official/professional frameworks, more than one suitable university syllabus or standard reference where needed, and the relevant discipline's canonical problem/task families.
- Exact editions and sections have been checked; important exclusions and source disagreements are documented.
- Each core outcome is mapped to real teaching, suitable representation, a complete worked example, guided-to-independent practice and an aligned assessment.
- Subject-matter review checks correctness of theorem statements, assumptions, derivations, scientific/engineering claims, answer keys, worked solutions and rubric arithmetic as applicable.
- A reviewer independently cold-solves a risk-based sample of Core tasks without using the supplied solutions. Defects are recorded against exact source IDs.
- Accessibility and first-use review covers notation, visuals, text alternatives, keyboard operation and assistive-technology barriers where relevant.
- The reviewer identity, review date, source revision and unresolved exceptions are recorded in the owning profile/ledger.

**Certification is never set by CI.** A model-generated review may triage or flag risks but cannot approve its own academic output.

## 6. Repository enforcement boundary

The workflows and PR evidence checks run automatically, but they become hard merge gates only when repository rules require them.

At this checkpoint the GitHub integration returned no repository rulesets. The classic branch-protection endpoint returned HTTP 403 for this connection, so classic protection could not be inspected. Do not claim that required checks are configured. A repository administrator must inspect **Settings → Rules → Rulesets** and **Settings → Branches → Branch protection rules**, then require the appropriate exact checks without weakening manual/high-risk exclusions.

## 7. Current decision

- **Generic structural foundation:** implemented and merged through #613.
- **Question-format structural coverage:** 12 formats have versioned contracts and positive/negative/unknown-format fixtures in CI.
- **Controlled draft-profile authoring:** may proceed only under Section 3, with the reference-freshness limitation in Section 4 disclosed.
- **Profile approval/certification:** blocked until Section 5's subject-owner, independent review, accessibility and Core cold-solvability evidence is recorded.
- **Hard merge enforcement:** unverified; administrator action required under Section 6.
- **Reference baseline metadata drift/freshness guard:** implemented in the current PR branch with deterministic fixtures; live remote-content polling remains outstanding and must be separately security-reviewed.

Keep #535 open. Do not change any existing course readiness label or mark any profile certified merely because the generic infrastructure is green.
