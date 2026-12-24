# Academic classification and interdisciplinary placement policy

**Audience:** Limitless contributors and coding agents. This is an internal placement policy, not learner-facing copy.

## Purpose

Keep two complementary systems distinct:

1. **Academic disciplines** classify established bodies of knowledge for systematic study.
2. **Interdisciplinary Exploration** supports learning that begins with a real-world question, concept, place, event, process or entity and follows meaningful connections across fields.

Interdisciplinary learning is not an extra academic field. Do not force a genuinely cross-disciplinary project into Arts & Humanities, Social Sciences, Engineering or another single category merely to fit a directory.

## Reference classification

Use UNESCO Institute for Statistics' **ISCED Fields of Education and Training 2013 (ISCED-F 2013)** as the external reference for academic field placement. It defines broad, narrow and detailed fields. Limitless' learner-facing disciplinary families (for example, Formal Sciences or Engineering & Technology) are a separate navigation aid.

Reference: [UNESCO Institute for Statistics — ISCED-F 2013](https://uis.unesco.org/en/topic/international-standard-classification-education-isced).

## Placement rules for new content

1. Classify by the main academic content and learning outcomes, not by the job, industry, tool or example used in a course.
2. Give an academic discipline one primary field mapping. Add secondary cross-disciplinary relationships only when the actual teaching materially covers them; do not duplicate the course in multiple fields.
3. Choose the narrowest ISCED-F level the complete published curriculum supports. If only the broad field is defensible, record only the broad code. Never guess a detailed code from a title.
4. Put reusable foundations in their canonical academic discipline. Applied examples and domain-specific methods may remain in the relevant pathway and link back to the canonical foundation.
5. Put a programme whose intended learning is genuinely distributed across fields in Interdisciplinary Exploration, not under one academic discipline. A pathway may have a primary practical context while explicitly linking to its contributing disciplines.
6. Keep domain adapters (such as Humanities' connected knowledge model) separate from academic classification. A domain adapter can span several fields without becoming a new academic field.
7. Expose only fields and exploration entries backed by substantive, published Limitless content. A route, registration, draft graph fixture, roadmap or placeholder page is not proof of a usable learning experience.
8. Do not surface draft/reviewed knowledge-graph records as published facts. Publish a concept only with reviewed source references; publish a relationship only with evidence supporting that relationship.
9. Preserve stable IDs, routes, registrations, lesson ownership and learner progress. Classification changes must not silently migrate or duplicate learner state.

## Current placement baseline

| Limitless discipline | Limitless family | ISCED-F 2013 mapping |
|---|---|---|
| Mathematics | Formal Sciences | 05 Natural sciences, mathematics and statistics → 054 Mathematics and statistics |
| Computer Science | Computing & Information | 06 Information and Communication Technologies → 061 Information and Communication Technologies |
| Metallurgy | Engineering & Technology | 07 Engineering, manufacturing and construction (broad-field mapping only until a narrower curriculum-level mapping is justified) |

These are discipline-level placements. Review each future course independently if its actual learning outcomes differ materially from its parent discipline.

## Interdisciplinary Exploration

The canonical directory remains in `shared/studies/academic-taxonomy.json` under the stable ID `interdisciplinary-paths`; its learner-facing title is **Interdisciplinary Exploration**. Quantitative Finance & Trading remains an active interdisciplinary pathway with its existing route, registration and content owner.

Humanities is a cross-disciplinary domain adapter, not a single academic discipline. The reusable graph currently powers the first published Interdisciplinary Exploration: a question-led forest example with five published ideas, three source records and evidence-backed relationships. Other graph records remain draft and must not be surfaced until researched and reviewed. The Humanities directory card stays unlisted; learners enter through the dedicated `explore/` hub rather than a single academic subject.

## Ownership

- `shared/studies/academic-taxonomy.json` owns academic/interdisciplinary placement and learner-facing visibility.
- `shared/studies/academic-taxonomy.mjs` derives the navigation projection; `academic-navigation.json` is generated and must not be hand-edited.
- `scripts/render-academic-directories.mjs` owns generated homepage and Mathematics directory markup.
- Discipline registrations and source modules own lessons, exercises, assessment, capabilities and learner progress.
- `humanities/graph/` owns the Humanities graph and its evidence/publication controls.
- Global site navigation remains owned by `shared/site-nav.mjs`.

Before adding a discipline or exploration adapter, read this policy, inspect the current taxonomy and registrations, review the actual published content, record a Take/Borrow/Build decision, and add deterministic placement/route/visibility tests. Keep internal classification metadata out of learner-facing copy.


## Owner-approved Games & Strategy learning directory — 23 December 2026

Games & Strategy is a cross-domain learning directory, not a new academic classification family. It groups learning domains whose primary learner activity is strategic games and decision-making.

- **Game Theory** is a learning domain under Games & Strategy. Its stable `game-theory` ID, `/game-theory/` route, registration, authored topics and progress identity are preserved. It is no longer a Mathematics → Applied Mathematics subject.
- **Chess** is a sibling learning domain under Games & Strategy. Its source workspace contains a verified three-puzzle mate-in-one session; the public `/chess/` route remains planned and unpublished.
- General mathematical foundations remain owned by Mathematics. Quantitative Finance & Trading remains under Interdisciplinary Paths. Do not duplicate mathematics content into Games & Strategy or move Quant Trading into this directory.
- The directory uses the existing academic taxonomy, registration manifest, generated navigation/search and Studies catalogue. It is not a parallel registry or a claim that Chess is an academic discipline.

This placement is an explicit owner-approved taxonomy decision, recorded in issue #858 and implemented in the Chess replacement PR branch. It does not alter ISCED-F mappings for the academic disciplines.
