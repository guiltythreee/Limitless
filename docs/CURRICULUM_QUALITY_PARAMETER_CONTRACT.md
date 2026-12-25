# Curriculum Quality Parameter Contract

**Contract version:** 1.0.0  
**Status:** Internal specification for issue #535; not a certification of any existing course.  
**Applies to:** Every course, pathway, topic, lesson, worked example, illustration, practice set and assessment owned by Limitless.

## 1. Purpose and architecture boundary

This contract makes the existing [Curriculum Design Standard](CURRICULUM_DESIGN_STANDARD.md) operational as a reusable set of quality parameters. It is paired with [Limitless Question Authoring & Quality Standard LQAS-1.0](../QUESTION_AUTHORING_STANDARD.md).

The contract standardises **what evidence a complete course must provide**, not the syllabus, teaching method, lesson format or storage schema used by each discipline.

Existing ownership remains authoritative:

- `shared/studies/academic-taxonomy.json`: academic placement and learner-facing readiness.
- `shared/studies/registrations.ts`: canonical registered-disciplines inventory.
- Discipline-owned source modules and coverage ledgers: course scope, topics, lessons, illustrations, examples, practice and assessments.
- Existing discipline question schemas and adapters: native question records, answer keys, grading and rendering.
- `metallurgy-source/question-quality/`: the shared normalized question-quality engine and its discipline/format profiles.
- `shared/studies/curriculum-integrity.mjs`: cross-section source integrity; extend it only for genuinely cross-discipline invariants.

The parameter catalog at `shared/studies/curriculum-quality-parameters.json` is a **definition of requirements**, not a new course registry or a place to copy lesson/question data. Adapters must read existing owners and emit validation findings; they must not become a second source of truth. No learner-progress, question, grading or renderer schema is introduced here.

## 2. Quality result model

Every applicable parameter resolves to one of these states:

| State | Meaning |
|---|---|
| `pass` | Required evidence exists, resolves and has passed the applicable checks/review. |
| `fail` | A required, objectively testable condition is missing or invalid. |
| `needs-review` | The evidence exists but semantic correctness, suitability or ambiguity needs a qualified reviewer. |
| `not-applicable` | The discipline profile explicitly marks the parameter inapplicable and records why. |

Missing evidence is never `not-applicable`. A course cannot be represented as complete for its declared core scope while a blocking parameter is failed, unresolved or awaiting required approval. Route availability, lesson count, question count, word count and a green build do not prove academic completeness.

Validation is deliberately split into three layers:

1. **Deterministic:** IDs and references resolve; evidence links exist; required fields and declared formats are valid; prerequisite graphs are acyclic; option counts/keys and answer structures conform to the applicable profile.
2. **Automated signals:** duplicate/near-duplicate candidates, unexplained topic gaps, suspicious option clues, weak progression, unsupported statements and stale references are flagged for triage. These are signals, not academic verdicts.
3. **Human approval:** canonical scope, correctness, illustration effectiveness, distractor plausibility, difficulty fairness and cold-solvability are reviewed by a qualified person. Human approval is required at initial profile/reference-baseline approval, for material scope or high-risk changes, unresolved findings and risk-based samples—not for rereading every unchanged lesson on every PR.

## 3. Universal parameter groups

| Parameter | Applies to | Minimum evidence for a pass | Validation |
|---|---|---|---|
| Course boundary and outcomes | Course/pathway | Intended learner and level; prerequisites; scope and exclusions; observable terminal outcomes. | Deterministic presence + human approval of scope. |
| Reference baseline | Course/topic | Applicable frameworks, university syllabi and canonical references with edition/date and inspected sections or knowledge units; reasons for core/elective/enrichment/exclusion decisions. | Link/revision checks + human baseline approval. |
| Standard topic coverage | Topic/subtopic | Recognised concepts, definitions, terminology, notation, assumptions, central results/methods and canonical problem families mapped to actual teaching and practice evidence. | ID/traceability checks + semantic gap signals + subject review. |
| Prerequisite integrity | Topic/lesson/problem | Prerequisites resolve to taught or explicitly linked material; order is valid; no hidden knowledge jumps or dependency cycles. | Deterministic graph and reference checks + cold-solvability sampling. |
| Theory and explanation | Lesson/concept | Appropriate intuition, precise statement/definition, reasoning or proof/derivation where required, interpretation, conditions/limitations and connections. | Structural signals + subject review. |
| Illustration coverage | Topic/concept | A profile decision for whether a visual representation is required, recommended or not applicable; resolvable figure/diagram/graph/table/trace/experiment evidence when required; meaningful caption, labels, units and text alternative. | Asset/ID/accessibility checks + human effectiveness review. |
| Worked-example coverage | Core concept/method | At least one complete representative worked example per core concept, with method choice, meaningful steps, interpretation and result check. Add variations/applications where relevant. | ID and component checks + subject review. |
| Practice-family coverage | Outcome/topic | Applicable standard task families mapped to practice IDs, with guided-to-independent, routine, variation, mixed and transfer work where relevant. | Deterministic coverage/progression checks + semantic review. |
| Assessment alignment | Outcome/course | Each essential outcome is assessed using a format that actually measures the intended skill; answer key, full solution or rubric is available. | Mapping and structure checks + human alignment review. |
| Question traceability and fit | Question | Stable existing ID, source/topic/subtopic locator, learning objective, supported format and defensible difficulty metadata. | Deterministic checks. |
| Question and option quality | Question | Clear, self-contained stem; correct answer; format-specific options/response structure; plausible distractors where applicable; no material ambiguity or clues. | Shared engine + heuristics + human review. |
| Explanation and feedback | Question/problem | Correct reasoning and, where applicable, option-specific distractor rationales, units, assumptions, hints and full solution/rubric. | Presence/link checks + correctness review. |
| Bank-level quality | Assessment bank | Topic and skill coverage, appropriate format/difficulty mix, duplicate review and answer-position diagnostics where applicable. | Deterministic statistics + review of flagged items. |
| Mastery and transfer | Course/pathway | Independent evidence for essential outcomes, mixed/transfer practice and a recovery path after errors. | Existing progression checks + subject/pedagogical review. |
| Accessibility and representation | Lesson/assessment | Relevant notation, legible labels, colour-independent meaning, text alternatives and suitable response/access paths. | Automated accessibility checks where possible + human review. |
| Provenance, review and exceptions | All levels | Source revision, evidence IDs, validation state, reviewer/disposition and any approved exception with rationale, owner and review/expiry date. | Deterministic metadata checks + approval controls. |

The machine-readable definitions, validation modes, severities and evidence expectations are in `shared/studies/curriculum-quality-parameters.json`.

## 4. Standard topic completeness

A topic is not complete because its heading or lesson exists. Each discipline profile must first identify its **canonical topic archetypes** and the elements expected for each archetype.

For each in-scope topic, the existing coverage ledger must identify:

- Its stable topic ID, parent unit and subtopics.
- Scope class: **core**, **elective/recommended**, **enrichment**, or **explicitly out of scope** with a reason for material exclusions.
- Applicable reference sections and the standard material those sources establish.
- The concepts and subtopics a competent course at the declared level normally includes.
- Required definitions, terminology, notation, assumptions, principles, laws/theorems/models/methods, and standard derivations/proofs/algorithms/mechanisms/experiments as appropriate.
- Canonical examples, applications, representations and ordinary problem families.
- Common misconceptions, boundary cases, counterexamples and limitations.
- Links to actual theory, illustration, worked-example, practice, solution and assessment IDs.
- An observable independent outcome and the evidence that demonstrates it.

Record how widely taught an item is and why it is essential or specialist for the declared course. A specialist topic may be core in a dedicated course. Use the existing scope classes and ledger notes. The [curriculum standard](CURRICULUM_DESIGN_STANDARD.md#35-distinguish-must-do-material-from-specialist-material) gives illustrative decisions across disciplines.

The intended reader is intellectually mature and expects first-principles reasoning. Record course-specific prerequisites and the foundations that must be taught. Assess the reasoning in the discipline's own form, including source criticism, interpretation and argument where appropriate.

Examples of profile-specific archetypes:

- **Proof-based Mathematics:** definitions, theorem statement and assumptions, derivation/proof, examples/counterexamples, proof exercises and standard computational applications.
- **Engineering/Metallurgy:** material/process/property relationships, mechanisms, diagrams or microstructures, experimental evidence, standard calculations with units and engineering applications.
- **Computer Science:** algorithmic idea, pseudocode/implementation, invariants, complexity, test cases and edge cases.
- **Humanities:** primary/secondary source context, close interpretation, evidence, competing arguments, historiography or methodological limitations where relevant.

These examples are not a universal checklist. Profiles specify which elements apply to their topic types. A missing canonical core item is a gap; it must be taught, linked to its canonical owner, or explicitly kept outside the declared course scope. Do not silently omit it.

## 5. Illustration and visual coverage

Illustrations are teaching evidence, not decoration. The course profile must classify the visual need for each core concept or outcome:

- **Required:** the learning objective or standard representation depends on visual/spatial/process/data interpretation. The actual visual must be linked.
- **Recommended:** a visual materially improves understanding; include it unless a documented teaching reason supports another representation.
- **Not applicable:** no visual adds meaningful value for this concept; record a concise reason.

There is **no universal image count or illustration percentage**. The discipline profile and the nature of the concept determine applicability. However, a concept must not be marked complete when a required diagram, graph, table, construction, trace, schematic, micrograph, map or experimental representation is absent.

For every required visual, evidence should resolve to the actual asset/content ID and include:

- Its teaching purpose and the concept/outcome it supports.
- A descriptive title/caption and an explanation of what the learner should notice.
- Correct labels, legends, units, scale, axes, assumptions and source/attribution where relevant.
- A meaningful text alternative; colour must not be the only carrier of meaning.
- A readable, accessible presentation and an equivalent representation when needed to preserve the same learning objective.

Human review checks whether the visual is accurate, legible and pedagogically useful. Automated checks can verify that a referenced asset exists and that required metadata is present; they cannot certify that the diagram teaches well.

## 6. Worked examples and practice

Every core concept must link to at least one **fully worked representative example**. A complete example explains why the method applies, how the problem is set up, the important decisions and intermediate steps, interpretation, units/conditions where relevant, and how the result is checked.

Across a topic, add a direct standard example, a common variation or method-selection example, and an interpretation/boundary/application example when those forms are relevant. A list of final answers or unexplained calculations does not count as a fully worked example.

Practice must cover the skill families relevant to the declared outcomes: recognition/interpretation, routine use, representation translation, modelling/formulation, proof/derivation/construction, standard application, transfer, error diagnosis, data/graph/experiment interpretation and multi-step synthesis.

The core path should progress from orientation and guided practice to independent routine work, variation, mixed practice and fair transfer. Challenge/brainstorming problems remain visibly labelled enrichment and do not silently gate core progression.

## 7. Question, options and distractor quality

Use the existing `QUESTION_AUTHORING_STANDARD.md` (LQAS-1.0), existing course question formats and the shared `metallurgy-source/question-quality/` engine. Discipline adapters normalise native records for validation; they do not replace course storage schemas.

### Single-correct multiple-choice questions

LQAS-1.0 requires **exactly four options** for a single-correct MCQ: one defensible key and three plausible distractors. Each distractor must reflect a credible misconception, invalid assumption, common calculation error, incomplete model or data misinterpretation—not an absurd or unrelated choice.

Options must be mutually exclusive, parallel in grammar and comparable in specificity. The key must not be revealed by length, precision, qualifiers, grammar, repeated stem wording, formatting or answer-position patterns. Avoid “all of the above” and “none of the above” unless genuinely necessary and justified.

Each incorrect option must have an explanation tied to that option's stable identifier/meaning, identifying why it is wrong and the misconception it represents. The correct-answer explanation must teach the governing concept and show the reasoning. Option rationales must remain attached if options are reordered.

### Other assessment formats

Do not force all questions into four-option MCQs. Use each course's supported format and a validator/profile for that format:

- Multiple-correct items state that more than one option may be selected and explain the complete correct set and each option.
- Assertion–reason items validate both propositions and the stated relationship.
- Matching and sequence items check unambiguous pairings/order and avoid accidental elimination.
- Numerical items state assumptions, data, standard units, precision/rounding/tolerance and show an independently checked calculation.
- True/false items use precise propositions without hidden qualifications.
- Graph/data-reading items include legible axes, units, scales, labels and sufficient data.
- Proof, derivation, short-answer, coding and construction tasks use suitable model answers or rubrics rather than artificial MCQ options.

### Bank-level controls

LQAS-1.0 uses five cognitive difficulty levels. Its default L1–L5 distribution (15/25/30/20/10%) is a **planning target for a sufficiently large bank, not a quota**. Do not fabricate or distort questions to hit percentages. Score question quality using its 100-point rubric; 80+ is the normal approval band, 70–79 requires revision, below 70 is rejected, and hard failures override any score. Hard failures include scientific/mathematical errors, no unique defensible key, missing essential data/assumptions, incorrect units/results, unresolved source contradictions and unsupported out-of-scope content.

For Mathematics banks, also classify each retained question by its primary cognitive demand using the [Mathematics Content Standard](MATHEMATICS_CONTENT_STANDARD.md): conceptual understanding 10%, routine foundations 10%, multi-step reasoning 25%, unfamiliar applications 25%, proofs/counterexamples 15%, mixed advanced 15%. These are quality targets, not quotas. This six-category distribution is independent of LQAS difficulty (L1–L5); report both separately. Never retain or create a weak item to satisfy either distribution. Delete items that fail the Mathematics standard and record any resulting outcome gap.

Check bank coverage, duplicate/near-duplicate candidates, difficulty mix, answer-key distribution and conspicuous answer sequences. Use course-appropriate format-specific safeguards. These diagnostics flag items for review; they do not establish plausibility, correctness or difficulty by themselves.

The normalized question-quality engine's bank report makes those signals inspectable: it summarizes source-subtopic and objective-ID traceability, format and cognitive-skill mix, scale-aware difficulty counts, explanation/feedback coverage, option rationale and misconception-tag coverage, duplicate IDs and exact duplicate stems, single-choice key validity, correct-option positions and repeated position patterns. An exact text match is a duplicate candidate, not a semantic similarity result.

A discipline profile may declare target format/cognitive-skill/difficulty distributions, minimum format coverage and a tolerance for deviations. These comparisons are warnings for subject-owner review, not hard quotas. No difficulty target should compare levels from different scales. Banks that lack outcome or skill metadata receive explicit coverage findings; those fields must not be inferred or filled with invented labels.

## 8. Discipline profile model

Each existing discipline owner must define a small profile (or expose an equivalent adapter projection) containing:

- The course boundary, intended learner/level and approved reference baseline.
- Canonical topic archetypes, core/elective/enrichment boundaries and required topic elements.
- Prerequisite rules and the existing source IDs/ledger fields that represent them.
- Illustration applicability rules by topic archetype.
- Supported assessment formats and format-specific rules.
- Required worked-example, practice-family and mastery evidence.
- Domain-specific correctness checks and review roles.
- Any exception to a default parameter, with explicit rationale and approval.

The profile belongs beside the discipline's existing source/coverage ledger. It must not create a parallel global course registry. A discipline can legitimately use different lesson archetypes or teaching methods from another discipline while still satisfying the same universal outcomes/evidence contract.

## 9. Findings, exceptions and completion

Every finding should identify the parameter ID, discipline/course/topic/question ID, source location, severity, reason, missing or conflicting evidence, responsible owner and suggested next action.

- **Blocker:** required core evidence is missing/invalid; the affected declared scope cannot be called complete.
- **Major:** material quality or traceability concern; needs resolution or explicit review before readiness is claimed.
- **Review:** semantic or pedagogical judgement is required; automated checks must not silently pass it.
- **Not applicable:** only allowed where the discipline profile and a reason explicitly justify it.

An exception must carry a rationale, affected parameter/scope, approver, owner and review/expiry date. Expired exceptions reopen the finding. Do not reduce severity, suppress a finding or mark a parameter not applicable merely to obtain a green build.

## 10. Rollout and current limits

The catalog and this contract define the parameter set. They do **not** mean that all existing courses are currently compliant, and they do not yet certify each course through a common adapter. The next implementation stages are to validate the catalog in CI, define adapter/profile projections for unlike disciplines, pilot deterministic evidence checks, emit actionable gap reports and add reference-drift checks.

The initial pilots should include proof-based Mathematics, engineering/Metallurgy, and a resource/applied or Humanities-style area. Empty and draft workspaces must remain honestly empty/draft; they must not pass merely because they have registrations or topic headings.

Routine changes should validate only changed evidence and affected dependencies. Human review remains focused on baseline approvals, substantive scope/correctness changes, unresolved semantic findings and risk-based sampling. Preserve all existing content IDs, question IDs, routes, grading, learner progress, storage, account records and course ownership.


## Implementation binding — 17 December 2026

The machine-readable catalog maps each detailed parameter to one of the nine profile applicability groups. The mapping and parameter definitions are validated in the existing Content Engine registration workflow. Profiles remain attached to their owning registrations; the audit reads static source metadata only. A deterministic pass is not academic certification, and the initial profiles remain drafts pending subject-owner and independent review.
