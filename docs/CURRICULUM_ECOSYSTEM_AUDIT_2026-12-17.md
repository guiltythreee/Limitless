# Repository-wide curriculum audit — initial inventory

**Date:** 2026-12-17 (IST)  
**Issue:** [#535 — Build a parameter-driven curriculum quality system across all disciplines](https://github.com/guiltythreee/Limitless/issues/535)  
**Base:** `5bffb9ed07d22f859aea284ed0de98b91169c60b`  
**Branch:** `feat/curriculum-quality-contract-mainline-20261217`

## Purpose and boundary

This is a repository-wide programme. Probability is not the sole pilot, the definition of all mathematics, or a prerequisite for other audits. The Curriculum Design Standard is shared, while each discipline retains its own academic scope, authoritative references, lesson model, assessments, source files and validator.

This document records the first inventory and audit method. It does **not** certify any course as complete. A route, registration, topic count, lesson count, green build or structural evidence validator is not proof of subject completeness or learner mastery.

## Reuse decision

**Borrow the existing architecture; do not create a competing curriculum registry.**

- `shared/studies/academic-taxonomy.json` owns academic placement and the existing learner-facing readiness values.
- `shared/studies/registrations.ts` is the canonical list of current Studies registrations.
- Each imported discipline registration and its source modules own real course content, pathways, exercises, assessments and progress capabilities.
- `shared/studies/registry.ts` and `shared/studies/curriculum-integrity.mjs` provide existing shared registration/integrity checks. Extend them only for facts that are genuinely cross-discipline.
- Discipline-specific ledgers, validators, tests and workflows remain authoritative for their own material.
- `docs/CURRICULUM_DESIGN_STANDARD.md` supplies the shared quality criteria; it does not imply identical syllabi or identical ledger schemas.

The existing Probability evidence gate in PR #546 is retained as one example of a discipline-owned deterministic gate. It is not promoted as the template every course must copy.

## Current registered-discipline inventory

The canonical registration list currently imports 11 registrations from `shared/studies/registrations.ts`.

| Registered discipline | Source owner | Taxonomy route/readiness observation | Initial audit disposition |
|---|---|---|---|
| Probability | `probability-source/app/studies/registration.ts`; lesson owner `probability-source/app/content/` | Available route; readiness `published` | Existing 63-lesson source catalogue and coverage ledger. Structural gate exists in PR #546; subject completeness and independent review remain unverified. |
| Statistics | `statistics-source/app/studies/registration.ts`; module owner `statistics-source/app/content/modules/` | Available route; readiness `empty` | Empty curriculum must be assessed as a real registered route with no authored lesson path; do not mistake registration for a course. |
| Logical Reasoning | `logical-reasoning-source/app/studies/registration.ts`; content owner `logical-reasoning-source/app/content/` | Available route; readiness `published` | Existing 30-lesson source catalogue and validator; requires independent scope/quality review. |
| Linear Algebra | `linear-algebra-source/app/studies/registration.ts`; content owner `linear-algebra-source/app/content/` | Available route; readiness `partial` | 21 lessons after the recent expansion; new derivations and full intended scope still need independent review. |
| Metallurgy | `metallurgy-source/app/studies/registration.ts`; content owner `metallurgy-source/` | Available route; taxonomy item has no explicit `curriculumReadiness` field in the inspected snapshot | Multi-course/semester structure; audit course-by-course, not as one undifferentiated syllabus. |
| Quant Trading | `quant-trading/registration.ts`; content owner `quant-trading/` and its imported modules | Available route; taxonomy item has no explicit `curriculumReadiness` field in the inspected snapshot | Multi-module applied programme with lessons, resources, labs and solutions. Preserve finance-specific scope; do not duplicate general Mathematics foundations. |
| Game Theory | `game-theory/registration.ts`; content owner `game-theory/curriculum-data.mjs` and related lesson sources | Available route; readiness `partial` | Two stages and five authored topics/checkpoints per latest handoff; audit actual lessons and boundaries, not earlier empty-state snapshots. |
| Humanities | `humanities/registration.ts`; content owner `humanities/` | Available route; taxonomy item has no explicit `curriculumReadiness` field in the inspected snapshot | Multi-subject/graph-based content; define audit unit per subject and source edition. |
| Calculus | `calculus/registration.ts`; content owner `calculus/lessons.mjs`, extensions and curriculum data | Available route; readiness `partial` | 13 published lessons per latest taxonomy handoff; scope and missing standard topics require audit. |
| Combinatorics | `combinatorics/registration.ts`; content owner `combinatorics/` | Available route; readiness `partial` | Four authored lesson modules; internal topic metadata beyond authored lessons must not be counted as taught. |
| Computer Science | `computer-science/registration.ts`; content owner `computer-science/` | Available route; readiness `partial` | Broad multi-subject programme; audit its actual published modules individually and avoid treating the taxonomy tree as authored coverage. |

**Important:** readiness observations above are the values present in the inspected taxonomy snapshot, not fresh pedagogical judgments. Where the taxonomy has no readiness field, that absence is itself an audit item; do not infer `published` from the route.

## Planned taxonomy entries are a separate inventory

The taxonomy also contains many planned Mathematics and Computer Science subjects that do not have their own current registration/source owner. They are not included in the 11-course registered inventory above. The follow-up inventory must classify each as:
- a deliberate future subject entry;
- an existing subject whose content belongs inside another registered course;
- an overlapping/duplicate taxonomy concept needing an ownership decision; or
- a candidate requiring a separately approved course and source owner.

Do not create placeholder lessons, duplicate Quant Trading material, or change taxonomy placement simply to make the inventory appear complete. Existing handoffs already identify overlaps such as stochastic processes, Monte Carlo methods, statistics/inference, multivariable calculus, optimization, numerical methods and Quant-specific applications.

## Audit method for every real course

Each registered course receives its own row-level evidence and gap register, using the course's actual source owner:

1. **Define the intended boundary.** State learner level, prerequisites, intended outcomes, exclusions and whether the unit is a standalone discipline, a subcourse, a programme or an applied module.
2. **Establish a reference baseline.** Inspect multiple relevant authoritative university syllabi, professional/discipline frameworks and canonical textbooks/reference works. Record exact editions, sections and the concrete scope decisions they inform. Use different baselines where the discipline requires them.
3. **Map canonical coverage.** Record central concepts, methods/theorems, standard examples, illustrations and recognised problem families. Distinguish core, supporting prerequisite, elective, enrichment and not-yet-authored material.
4. **Trace teaching and practice.** Map each essential outcome to real lesson IDs, derivations, examples, exercises, assessment IDs and complete solutions/rubrics. Verify that content is actually taught, not merely named in navigation or metadata.
5. **Check progression.** Inspect prerequisite dependencies, hidden knowledge jumps, cumulative sequencing, mixed/transfer practice and recovery after mistakes.
6. **Review mastery and accessibility.** Assess whether the assessments measure the stated outcomes and whether first-use, keyboard, screen-reader and mathematical/technical representations are accessible where applicable.
7. **Obtain independent review.** A subject-qualified reviewer checks scope, correctness and explanation quality and cold-solves representative Core problems using only taught material and declared prerequisites. Record reviewer, IDs, findings and dispositions. If no suitable reviewer is available, mark the gate blocked/unverified.
8. **Prioritise remediation.** Rank gaps by foundational impact, learner-path breakage, correctness risk and scope importance. Remediate in coordinated discipline-specific batches; do not expand a course merely to inflate breadth.

## Initial cross-course observations

- The registry and taxonomy already provide the correct inventory/ownership boundaries. A new global curriculum registry would duplicate these systems and is rejected.
- Readiness is uneven: current values include published, partial and empty. These are route/catalogue states, not academic certification.
- Several disciplines have existing module-owned validators and coverage ledgers. Their presence does not establish that the declared subject boundary is complete.
- Some programmes are multi-course or applied (Metallurgy, Humanities, Quant Trading, Computer Science). They need nested audit units rather than one flat topic list.
- Empty and partial courses are in scope. The audit must record what exists and what does not, rather than exclude them.
- Cross-discipline prerequisites and overlap require care: Mathematics owns general theory; applied programmes retain their domain-specific modelling, assumptions, applications, labs and implementation.

## Work status

| Work item | Status |
|---|---|
| Read current ChatGPT/repository instructions and Reuse Before Build skill | Complete |
| Inspect canonical taxonomy and registration list | Complete |
| Enumerate the 11 current registrations and source owners | Complete, initial snapshot |
| Amend issue #535 to repository-wide scope | Complete |
| Reframe Probability PR #546 as one discipline-specific evidence gate | Complete |
| Inspect each registered course's complete source, tests, ledger and handoff | Not yet complete |
| Build authoritative section-level scope maps and per-course gap registers | Not yet complete |
| Independent subject review and cold-solving across courses | Not yet complete |
| Prioritised remediation batches | Pending audit findings |

## Next execution order

1. Inspect each registered discipline's latest handoff, source catalogue, coverage ledger, validator/test runner and workflow; verify all paths against current main.
2. Complete reference-based scope and gap mapping for all 11 registered disciplines, in parallel where ownership and sources do not overlap.
3. Consolidate a prioritised cross-course gap matrix without merging the discipline-owned ledgers.
4. Implement the highest-impact foundational gaps in coordinated PRs, with exact-head tests and independent review.
5. Reconcile taxonomy readiness only when the corresponding evidence supports a change.

## Preservation constraints

No lesson/question IDs, route IDs, registrations, grading, localStorage/IndexedDB contracts, learner progress, account records, Supabase rows or schemas were changed by this inventory. Do not read or mutate private learner state as part of curriculum auditing.


## Source-level findings from the first detailed pass

The following findings correct the initial inventory where a top-level registration is not equivalent to a standalone taught course:

| Area | Source evidence inspected | Current interpretation / audit consequence |
|---|---|---|
| Statistics | `statistics-source/app/studies/registration.ts`, `statistics-source/app/content/modules/index.ts`, `statistics-source/app/content/modules/topics/mean.ts` | One registered module (Mean) exists, but its `lessons` array is empty. Treat Statistics as an empty registered workspace, not as a substantive course. Audit whether the intended scope is a full Statistics course or a narrower first module before authoring. |
| Computer Science | `computer-science/registration.ts` | The source comment explicitly defines this as an academic directory, not a published course; its registration curates external resources. Audit resource quality/coverage and taxonomy promises separately from lesson-course completeness. |
| Humanities | `humanities/registration.ts`, `humanities/graph/graph-data.mjs`, `humanities/curriculum-data.mjs` | Current graph nodes are marked `draft`; NCERT mapping is `planned` with no mappings and learning paths are empty. This is a draft knowledge explorer, not an independently taught Humanities curriculum. It needs an explicit decision about whether to audit as a resource/graph directory or develop a subject-by-subject course. |
| Game Theory | `game-theory/registration.ts`, `game-theory/curriculum-data.mjs` | The current canonical data declares three stages and seven topics (3 + 2 + 2), with lesson teaching, worked examples, exercises and checkpoints in the topic records. The older handoff snapshot claiming two stages/five topics is stale. Audit current data, not the stale handoff. The registration itself does not claim learner-progress or assessment capability. |
| Quant Trading | `quant-trading/registration.ts`, `quant-trading/topics.mjs`, `quant-trading/curriculum.mjs` and eight imported course modules | The top-level 48-topic map is not 48 complete courses. Eight separately imported applied modules have substantial lesson/project/checkpoint content; other topics may be outlines or links. Audit each module and topic independently, retain finance-specific applications and do not duplicate general Mathematics material. |
| Metallurgy | `metallurgy-source/app/page.tsx`, `metallurgy-source/app/courses/hub-courses.ts` | The hub currently composes five course manifests (MT200, WO200, MT201, MT202, MT203). Audit each course as a separate unit with its own syllabus, questions, solutions, tools and progress owner. |
| Calculus | `calculus/registration.ts`, `calculus/lessons.mjs` | Registration deliberately exposes only `PUBLISHED_CALCULUS_TOPICS`; internal topic outlines are not counted as published. Keep this distinction in the scope audit. |
| Combinatorics | `combinatorics/registration.ts`, `combinatorics/index.html` | The registration currently exposes a course root rather than per-topic lesson nodes; the learner-facing page and its lesson source must be inspected directly before judging coverage. Existing handoff reports four authored lesson modules, while additional topic metadata remains unpublished. |
| Probability | `probability-source/README.md`, `probability-source/app/content/index.ts`, existing coverage ledger and PR #546 | The 63-lesson catalogue and 35-area ledger are useful structural inputs. They do not establish that Probability's intended standalone subject boundary is complete. PR #546 validates links and required fields, not canonical scope or mathematical quality. |
| Logical Reasoning | `logical-reasoning-source/app/content/index.ts`, `logical-reasoning-source/scripts/validate-curriculum.mjs`, `logical-reasoning-source/README.md` | Ten rank groups and a discipline-owned validator exist. The README incorrectly describes a Probability curriculum and cites Probability's pathways/textbooks; this is a documentation defect and makes the README unsuitable as a scope baseline. It should be corrected in a separate bounded docs change after the actual Logical Reasoning source/ledger is audited. |
| Linear Algebra | `linear-algebra-source/README.md`, existing source catalogue, coverage ledger and validator | The module has a discipline-owned validator/build and 21 lessons per the recent handoff. Recent expansion still needs a section-level canonical scope map and independent derivation/cold-solve review. |

### Important classification correction

The initial list of 11 registrations is a directory of registered learning areas, not 11 equivalent courses. For audit scheduling, split it into:

- **Course-like curriculum owners:** Probability, Logical Reasoning, Linear Algebra, Calculus, Combinatorics, Game Theory, Statistics (empty), plus each Metallurgy course and each authored Quant Trading module.
- **Programme/resource/knowledge directories:** Computer Science and Humanities until their own lesson-based subject boundaries are explicitly defined; Quant Trading's top-level 48-topic index is also a directory above its smaller set of authored modules.

This prevents empty workspaces, draft graph nodes and resource links from being counted as lessons or treated as a finished curriculum. It also prevents a broad programme from being judged using one flat topic count.

### Source documentation issue

The Logical Reasoning README is copied from Probability and names Probability's curriculum, pathway structure, reference textbooks and lesson counts. This is a source-documentation defect, not proof that the Logical Reasoning content itself is wrong. Record it for correction after the Logical Reasoning syllabus baseline has been established; do not reuse those references as its academic scope.


## Evidence limits and confidence

This pass read the canonical taxonomy and registration list plus selected source registrations, catalogue/ledger/validator files, representative course data and existing handoffs. It did not read every lesson, proof, exercise, solution, question key, visual asset or resource in all 11 registrations. It did not yet inspect every discipline workflow or run every discipline validator. Consequently:

- The registration/source-owner inventory is a high-confidence structural snapshot of the inspected mainline files.
- The classifications of Statistics, Computer Science, Humanities, Game Theory, Metallurgy and Quant Trading are grounded in the exact files named above, but are not independent subject reviews.
- The counts and states copied from prior handoffs are historical claims unless the source file was directly inspected in this pass; stale handoff content is explicitly called out where found.
- No course receives a completeness or quality pass from this inventory. A course-level conclusion requires full lesson/assessment inspection, section-level reference mapping and independent subject review.
- External academic reference research has not yet been completed for every discipline. It should be done per audit unit, not by applying one common textbook set to all subjects.


## Target operating model: parameter-driven validation, not recurring manual audits

The purpose of this repository inventory is to establish the inputs for a reusable quality system. It is not intended to create a permanent process in which a person manually re-audits every course and lesson.

### Universal parameters

Every course declares these parameters in its existing source/coverage owner:

1. **Identity and boundary:** subject, level, target learner, prerequisites, intended scope, exclusions and terminal outcomes.
2. **Reference provenance:** applicable frameworks, university syllabi and canonical works, with edition/date and exact sections/knowledge units.
3. **Outcome traceability:** every essential outcome points to actual teaching, worked demonstration, independent practice and assessment evidence.
4. **Prerequisite integrity:** all assumed knowledge is taught or linked to a canonical prerequisite; dependencies are valid and acyclic.
5. **Teaching evidence:** discipline-appropriate definitions, principles/results, explanations/proofs/derivations, methods, examples and limitations.
6. **Practice evidence:** guided and independent work, recognised task/problem families, mixed or transfer practice, and solutions/feedback.
7. **Assessment alignment:** assessment measures the stated outcome at the intended level and has a valid answer, solution or rubric.
8. **Accessibility/representation:** relevant notation, diagrams, alternate representations and interaction accessibility are addressed.
9. **Evidence provenance and freshness:** stable source IDs, source revisions, verification dates, review decisions and explicit exceptions.

### Discipline profiles

A discipline profile supplies its own syllabus boundary, core/elective/enrichment classification, canonical concepts and task families, accepted content archetypes, domain-specific correctness checks and justified exceptions. A proof-based Mathematics course, Metallurgy course, Computer Science module and Humanities subject must not be forced into identical lesson or assessment forms.

### Validation modes

| Mode | Automate | Human involvement |
|---|---|---|
| Deterministic source checks | Required fields, valid IDs, broken references, outcome-evidence links, prerequisite graph, missing assessment evidence, duplicates, stale generated exports and domain tests | None for routine passing changes |
| Content-quality signals | Presence/alignment of explanations, examples, solutions, assessment keys, progression, repeated or unsupported material | Review only flagged/ambiguous/high-risk findings |
| Reference freshness | URL/status changes, edition/revision changes, last-verified thresholds | Approve changed scope/baseline where academic interpretation changes |
| Academic semantic judgement | Candidate gaps, likely misconceptions, scope mismatches and suspicious claims can be flagged | Initial profile/baseline approval, new or materially changed scope, correctness-sensitive claims, failed checks and risk-based samples |

An automated or model-generated pass is a triage signal, not academic certification. The system must expose findings with source IDs, severity, rationale and owner; it must not silently waive failed parameters to obtain a green build.

### Human review budget

Manual review is concentrated on initial discipline-profile and reference-baseline approval, material scope changes, unresolved semantic findings, high-risk correctness claims and a small risk-based sample per release/profile revision. Ordinary lesson edits should validate automatically and trigger review only for changed or flagged evidence. A human should not have to re-read the entire course on every PR.

### Implementation sequence

1. Specify the universal parameters and their evidence contracts, severities, validation modes and exception policy.
2. Define discipline-specific profile extensions without creating a parallel content registry.
3. Separate deterministic CI, semantic risk signals, reference-drift detection and human approval gates.
4. Test the system across unlike disciplines (proof-based Mathematics, engineering/Metallurgy and an applied/resource or Humanities programme), including empty/partial cases.
5. Generate actionable course gap reports and a cross-repository roll-up from existing source owners.
6. Apply the same contract to new courses and incrementally migrate existing courses without changing learner-progress contracts.

**This is the intended operating model for issue #535.** The initial 11-registration inventory identifies where profiles and source evidence live; it is not a request to manually audit all content before the parameter system exists.

## Detailed quality parameters

The high-level operating model is now specified as a reusable, parameter-level contract:

- [Curriculum Quality Parameter Contract](CURRICULUM_QUALITY_PARAMETER_CONTRACT.md) defines course, topic, lesson, illustration, worked-example, practice, assessment and question-quality requirements.
- [Machine-readable parameter catalog](../shared/studies/curriculum-quality-parameters.json) supplies stable parameter IDs, applicability, severity, evidence expectations, validation modes and completion rules.

The contract explicitly checks canonical/standard topic coverage, visual/illustration applicability and evidence, complete worked examples, practice-family progression, outcome-aligned assessment, and question/distractor/option quality. For single-correct MCQs it reuses LQAS-1.0: four options, one defensible key, three plausible misconception-based distractors and option-specific rationales. Other question types retain their own format rules.

The 17-parameter catalog is consumed by the deterministic profile validator and checked in the existing Content Engine CI path. Five source-owned draft profiles exercise unlike unit shapes. This is an implementation pilot, not certification: discipline-specific academic review, reference verification, accessibility review and Core cold-solvability remain human gates.
