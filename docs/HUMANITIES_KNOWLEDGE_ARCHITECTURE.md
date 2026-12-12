# Humanities — Interconnected Knowledge Architecture

**Purpose:** Build Humanities as the first application of a reusable Limitless knowledge system.  
**Initial source base:** NCERT-informed History, Geography, Political Science and Economics, Classes 6–12.  
**Product principle:** Follow a thread. Discover a world.

## 1. Product definition

Humanities is not four subject silos with cross-links. It is one connected model in which concepts, natural and human entities, places, periods, events, institutions, processes, technologies, questions and disciplines have stable identities and explicit relationships.

A learner may begin with a subject, concept, natural entity, region, historical period, event, technology or real-world question. Every starting point resolves to canonical records in the same network. Learners can branch into other disciplines and return to their origin without losing context.

NCERT is a source and curriculum-mapping layer, not the information architecture. Limitless should reorganise source material into original short chapters and lessons rather than mirror textbook chapters. Connections can extend into ecology, botany, geology, anthropology, sociology, architecture, medicine, engineering, law and technology where supported by evidence.

## 2. Core architecture decision

**Canonical concepts are the primary organising units; subjects and curricula are views over those concepts.**

A concept such as forests may appear in Geography, History, Economics, Political Science, Ecology, Forestry and Anthropology without being duplicated. Curriculum chapters reference concepts and lessons. Graph edges explain relationships. Curated learning paths select pedagogically useful sequences through the graph.

Keep separate:
- Knowledge graph: canonical records and typed relationships.
- Curriculum: why and when a learner studies selected concepts.
- Content: explanations, examples, maps, diagrams and references.
- Assessment: questions and feedback mapped to concepts/objectives.
- Presentation: lesson, concept, search and graph views.
- Learner state: progress, attempts, bookmarks and navigation history.

A concept ID must not depend on its title, route, subject label or textbook chapter.

## 3. System layers

1. Presentation: Explore landing, concept page, lesson reader, graph explorer, search and learning paths.
2. Entry resolver: resolves subject, concept, entity, place, period, event, question or discipline to canonical IDs.
3. Curriculum service: courses, units, chapters, lessons, prerequisites, syllabus mappings and curated paths.
4. Graph service: node lookup, aliases, incoming/outgoing edges, bounded traversal, filters and explanations.
5. Content service: lesson bodies, source notes, maps, diagrams, media and vocabulary.
6. Assessment service: question selection, scoring, explanations and attempts.
7. Indexing pipeline: deterministic adjacency, route and search indexes generated from validated sources.
8. Validation/governance: schemas, reference integrity, evidence, duplicate detection and editorial state.
9. Persistence: version-controlled canonical content; user state follows existing Limitless conventions.

The graph is shared infrastructure; Humanities is its first domain adapter. Do not force every existing discipline into Humanities-specific semantics.

## 4. Knowledge graph model

### Node types

Controlled vocabulary: concept, natural_entity, place, historical_event, historical_period, person_or_group, institution, process, technology, discipline, question and source.

### IDs and node records

IDs are immutable and globally unique within the knowledge domain. Suggested prefixes: concept:, entity:, place:, event:, period:, group:, institution:, process:, technology:, discipline:, question: and source:. Renaming a node must not break links or progress.

A node contains ID, controlled type, title, summary, description/lesson references, aliases, tags, disciplines, entry-point classifications, optional temporal/geographic scope, source references, editorial status and version. Draft nodes must be visibly marked and never presented as verified facts.

### Relationship records

Relationships are first-class records, not bare related-ID arrays. Each contains edge ID, from/to IDs, controlled predicate, directionality, forward/inverse display labels where meaningful, learner-facing explanation, evidence references, geographic/temporal scope, qualifiers, editorial status and optional confidence.

Reverse navigation must preserve meaning. Never reverse a verb mechanically. A reverse of “is located in” may need “contains” or “is part of the range of”, not the same phrase with endpoints swapped.

### Relationship taxonomy

| Class | Predicates | Meaning |
|---|---|---|
| Causal | causes, contributes_to, reduces, increases | Defensible cause/effect; requires strong evidence and scope. |
| Influence | influences, shapes, constrains, enables | Often multi-factorial; do not imply a sole cause. |
| Spatial | located_in, distributed_in, flows_through, borders | Geographic relation at an appropriate scale. |
| Functional | used_for, provides, supports, depends_on | Function/dependency, not necessarily historical causation. |
| Historical | preceded, followed, emerged_during, affected_by | Chronology and historical scope. |
| Institutional | governed_by, regulated_by, owned_by, administered_by | Authority/ownership, potentially time-bound. |
| Epistemic | studied_by, measured_by, classified_as | How knowledge is produced or organised. |
| Thematic | related_to, contrasts_with, analogous_to | Association or comparison; not causal. |

### Evidence and provenance

Evidence attaches to the specific claim or edge it supports. A lesson bibliography does not automatically substantiate every edge in that lesson. Store source type, author/organisation, title, edition/publication date, stable URL or identifier, relevant page/section and a note explaining what the source supports.

Prefer primary sources, official datasets, peer-reviewed research, recognised reference works and authoritative educational materials according to the claim. Distinguish direct evidence from secondary interpretation and editorial synthesis. Record uncertainty, scope, population, period and geography. Published factual edges require reviewed evidence. Automated extraction may propose edges but cannot approve them.

### Integrity rules

- IDs unique; every edge endpoint resolves.
- Types and predicates belong to controlled vocabularies.
- Published factual relationships have reviewed evidence.
- Duplicate edges are reconciled; valid cycles are allowed.
- Disconnected nodes are reported, not automatically rejected.
- Historical relationships carry temporal scope when they change over time.
- Geographic claims specify scale and region where needed.

## 5. Curriculum architecture

Curriculum is an overlay, not the graph. Model: curriculum framework/version; course/subject; unit; authored chapter; short lesson; curated learning path; prerequisite; external syllabus mapping.

A curriculum mapping records board/source, class, subject, textbook edition/year, chapter/section, page range and learning outcome, linked to canonical concept and lesson IDs. One textbook chapter can map to many concepts; one concept can map to many classes and subjects.

Limitless chapters combine source material into an original teaching structure; do not reproduce substantial textbook prose. A learning path is a curated pedagogical selection, not an arbitrary shortest path. Explain each transition. Keep free exploration separate from guided sequence.

## 6. Content architecture

Suggested logical structure (adapt physical paths to repository conventions):

    humanities/
      index.html
      humanities.css
      humanities.js
      registration.ts
      curriculum-data.mjs
      content/overview.md
      content/lessons/
      content/quizzes/
      graph/graph-data.mjs
      graph/knowledge-graph.mjs
      graph/knowledge-graph.test.mjs
      graph/search-adapter.mjs
      graph/search-adapter.test.mjs
      graph/README.md
      media/maps/
      media/diagrams/
      media/images/
    docs/HUMANITIES_KNOWLEDGE_ARCHITECTURE.md
    docs/HUMANITIES_IMPLEMENTATION_HANDOFF.md

Canonical sources are reviewed in Git. Generated adjacency, search and route indexes are build artefacts, never hand-edited. Use structured, schema-validated files. Do not add a separate database until query patterns or scale justify it.

A lesson contains metadata, intended level, duration, objectives, short explanations, examples/cases, canonical concept references, relationship explanations, sources, quiz references and optional further exploration. Reuse canonical IDs and shared blocks rather than duplicating explanations.

## 7. Multiple entry points and navigation

Entry modes: subject/discipline; concept; natural or human entity; geographical place; historical period/event; real-world question; existing relationship or graph branch. All query the same canonical records.

Required views:
- Explore landing: multiple entry modes, featured questions, places, periods, concepts, entities and curated paths.
- Concept/entity/place page: definition, scope, evidence and neighbours.
- Lesson reader: short chapters with contextual concept links.
- Knowledge explorer: bounded graph neighbourhood, filters and list alternative.
- Learning path: sequence, prerequisites, progress and optional branches.
- Search: titles, aliases, summaries, lesson text, places, events, people, questions and curriculum references.

Graph explorer starts with a small neighbourhood; expands deliberately; filters by relationship, discipline, place and period; explains selected edges; distinguishes direct neighbours from multi-hop suggestions; preserves origin/breadcrumbs; supports keyboard and touch. A graph-only UI is never the sole navigation mechanism.

Search answers “where can I start?” Graph traversal answers “what is meaningfully connected to this?” Both derive from canonical content. The Humanities graph search adapter validates the graph and publishes only nodes with status published into the global search index; draft and reviewed records remain excluded. Published concepts deep-link to their selected node in the Humanities explorer. Search results resolve to a Humanities URL fragment so the selected concept can open directly.

## 8. Lessons and assessment

A short lesson has an opening question, core explanation, concrete case, concept anchors, selected cross-disciplinary connections, check for understanding, optional further exploration and sources.

Question types: recall, comprehension, application, connection reasoning, evidence evaluation, chronology and spatial reasoning. Each maps to concepts/objectives and has a keyed answer, explanation, difficulty and review state. Assess individual concepts and relationships.

Preserve origin, breadcrumbs, filters, saved concepts and path progress when branching between lesson and graph. Start personalisation with transparent recommendations based on completed lessons, saved items and quiz performance.

## 9. Technical strategy

Use the existing Limitless stack, app-owned Studies registrations, content registry, search pipeline, Supabase conventions and Cloudflare Worker deployment. Humanities supplies its own registration adapter; generated catalogue data is not hand-edited.

Initial choices: version-controlled sources; pure framework-neutral graph functions; generated adjacency for bounded traversal; existing site-wide search registry; existing Supabase patterns for user-specific state only; Cloudflare as production target.

Do not introduce Neo4j or a separate service initially. A generated adjacency map supports one-hop and bounded multi-hop exploration. Preserve domain contracts so storage can change without rewriting UI.

Core operations: getNode(id), resolveAlias(term), searchNodes(query), getConnections(id, direction, filters), traverse(startId, constraints), explainRelationship(edgeId). UI components must not implement graph semantics independently.

## 10. Content pipeline and governance

Lifecycle: draft → structurally valid → editorial review → evidence review → approved → published → periodic review → superseded/archived.

Pipeline: discover changed sources; parse; validate schema/vocabulary; validate references; validate graph semantics, duplicates and evidence; generate adjacency/route/search indexes deterministically; run graph/curriculum/search/navigation/UI tests; publish only after critical checks pass.

Human review covers subject accuracy, relationship semantics, evidence, pedagogy and originality. Reports should flag orphan nodes, unsupported edges, unreviewed relationships, duplicate aliases, unmapped curriculum items, lessons without assessments and stale sources.

## 11. First vertical slice

Use a well-documented regional natural entity—potentially a Himalayan tree—as demonstrator. Do not publish speculative facts to fill the graph. Research and source the selected species’ distribution, ecology, uses, material properties, local practices, economic role, governance and historical context.

Potential dimensions: natural science (classification, habitat, climate, soils, associated species); geography (region, elevation, slope, watersheds); daily life (housing, fuel, craft and documented practice); economy (markets, labour, transport, value chains); technology/architecture (material properties, construction); governance (tenure, access, rights, regulation); history (traditional use, policy, infrastructure demand, land-use change); education/research (botany, forestry, ecology, wood science, conservation).

Demonstrate at least four entry routes (entity, historical policy, architecture question, geographical region) converging on shared nodes. Every published edge needs explanation and source. The initial fixture is deliberately draft: a UI/schema prototype, not factual curriculum.

## 12. Non-functional requirements

Performance: bounded queries, generated indexes, progressive expansion, lazy-loaded visualisation and version-aware caching.

Accessibility: keyboard-operable graph and list alternative, semantic controls, visible focus, no colour-only semantics, reduced-motion support, alt text and mobile touch targets.

Privacy: public educational records are separate from private learner state. Protect progress with existing authentication/row-level policies. Never index private user data.

Reliability: critical schema/reference failures block publication; preserve a known-good release; validate actual Cloudflare production routes after deployment.

Maintainability: stable IDs, explicit ownership, versioned sources, automated tests and durable handoff.

## 13. Testing and acceptance

Test schemas/vocabulary; unique IDs/endpoints; duplicates/evidence; incoming/outgoing traversal, inverse labels, filters, depth and cycles; curriculum references; search aliases; graph keyboard/mobile/list behaviour; quiz scoring; regression across Studies, homepage, search, Bookkeys and navigation; Cloudflare routes/assets after approved deployment.

Acceptance: multiple distinct entry points resolve to shared canonical records; valid reverse traversal works; published edges explain and cite evidence; learners move between graph and lessons and return to origin; content updates search/graph indexes automatically; no existing module, progress data or storage format regresses.

## 14. Roadmap

M0 repository discovery. M1 graph schema, IDs, predicates, provenance and validator. M2 Humanities source adapter and search/adjacency indexes. M3 sourced vertical slice and multiple entry routes. M4 concept pages, lesson reader, graph explorer and paths. M5 NCERT Classes 6–12 mapping and original chapters. M6 expand regions, periods, institutions and questions. M7 evaluate reusable graph services for other Limitless disciplines.

## 15. Risks

Graph sprawl: curate predicates, require explanations and rank local neighbours. False causality: typed predicates, qualifiers, evidence and subject review. Duplicates: canonical IDs, aliases and detection. Weak provenance: claim-level sources. Curriculum lock-in: map syllabi to concepts. UI overload: bounded neighbourhoods/list alternative. Maintenance: review states and source dates. Search divergence: generate from canonical records. Premature infrastructure: start with files and indexes.

## 16. Repository and safety boundaries

Keep the work in guiltythreee/Limitless; a separate repository is unnecessary now. Register through shared/studies/registrations.ts and humanities/registration.ts. Add the source to content-engine.config.json. Register the static route in the site-navigation generator and homepage. Never hand-edit generated indexes/catalogues. Keep learner progress out of public graph generation. Do not modify existing course progress formats, Supabase schemas, reward logic or unrelated modules.

Work on a feature branch, run focused and full regression checks, create a reviewable PR, and do not merge/deploy without approval.

## 17. Open decisions

Resolve through repository inspection: static lesson renderer versus shared Studies component; graph-neighbour ranking; citation display; subject-review ownership; initial NCERT editions; and the scale threshold for a database-backed adapter.

Build reusable graph/content infrastructure, then prove the learner experience with one sourced vertical slice.
