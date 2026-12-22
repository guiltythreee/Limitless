# Interdisciplinary Exploration — implementation handoff

**Repository:** \`guiltythreee/Limitless\`  
**Merged:** [PR #1126](https://github.com/guiltythreee/Limitless/pull/1126).  
**Production:** main \`b124b2455084522f260f1c747f23aaaa2d9d12c7\`, Worker version \`cee20987-783a-4140-8555-a24a066f452f\`, verified by [deployment #51032525082](https://github.com/guiltythreee/Limitless/actions/runs/51032525082).  
**Status:** merged, deployed and production-smoke verified.

## Product decision

Interdisciplinary Exploration is a first-class Limitless learning area, not an academic field and not a subcategory of Humanities. It lets a learner begin with a question, concept, place, event, process or entity and follow supported connections across disciplines.

## Current implementation

- The homepage's existing Interdisciplinary Paths section is renamed **Interdisciplinary Exploration**, retaining its stable internal ID and anchor. Its first card opens the dedicated question-led hub at \`/explore/\`.
- Quantitative Finance & Trading remains the active substantive interdisciplinary pathway. Its route, registration and content are unchanged.
- Mathematics, Computer Science and Metallurgy remain in the academic directory and receive explicit Limitless disciplinary-family and ISCED-F 2013 metadata.
- Humanities is moved to the interdisciplinary domain layer. It is not assigned a single academic field. Its existing route and registration remain intact, but its homepage card is hidden. The existing graph model is reused by \`/explore/\`, which publishes one sourced forest question with four connected ideas, three source records and evidence-backed relationships. Other graph records remain draft.
- The navigation projection carries classification and visibility metadata. Generated files remain generated from the canonical taxonomy.
- Mathematics' nine branches and planned subjects remain visible; planned subjects are non-clickable **Coming Soon** cards, preserving the intent of PR #1112.

## Reuse decision

**Decision: Borrow.** Extend the existing \`shared/studies/academic-taxonomy.json\`, \`shared/studies/academic-taxonomy.mjs\`, \`scripts/render-academic-directories.mjs\` and \`humanities/graph/\` architecture. The taxonomy owns placement, routes, search categories and navigation projections; the Humanities graph models concepts, entities, places, questions, disciplines, evidence and typed relationships. A second catalogue or graph would duplicate ownership and risk route/search/progress drift.

## Boundaries

- No routes, registration IDs, lesson IDs, question IDs, learner progress, local storage, IndexedDB, Supabase records or account data were migrated or reset.
- Only the forest question and four evidence-backed concepts are published. Other draft graph records remain draft.
- No new external dependency, paid service or datastore was introduced.
- The internal classification policy is not rendered to learners.

## Validation and production closeout

- [x] \`node scripts/render-academic-navigation.mjs --check\`
- [x] \`node scripts/test-academic-taxonomy.mjs\`
- [x] \`node scripts/render-academic-directories.mjs --check\`
- [x] \`node humanities/graph/knowledge-graph.test.mjs\`
- [x] Exact-head P6, taxonomy, site-navigation, Content Processing and Agent evidence workflows passed on PR #1126.
- [x] Open Source tooling/browser-quality [run #51026992911](https://github.com/guiltythreee/Limitless/actions/runs/51026992911) passed the question, graph connections, source links, search, draft exclusion, deep links and mobile checks.
- [x] Production deployment [run #51032525082](https://github.com/guiltythreee/Limitless/actions/runs/51032525082) verified \`/explore/\` and its seven theme, style, renderer and graph assets on the newly deployed Worker version.
- [x] Production smoke verified 19 routes, the Codeforces execution-provider assets, all five academic exports, 87 MT200 question/solution pairs, Maths Trainer 7/7 browser acceptance and a 364-document search index.

## Coordination

PR #1126 is the canonical merged implementation. Do not merge the preserved feature branch again. The production route/asset smoke was strengthened separately in [PR #1149](https://github.com/guiltythreee/Limitless/pull/1149), so future changes to the exploration hub must keep both the browser interaction contract and the pinned-Worker production route checks passing.
