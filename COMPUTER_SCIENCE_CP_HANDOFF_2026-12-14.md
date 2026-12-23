# Computer Science and Competitive Programming — implementation handoff

**Updated:** 2026-12-14 17:50 UTC  
**Branch:** `feat/computer-science-icpc-pathways`  
**Base:** `9159757a5e0cac5325fe6942cfa35736ca7bbf18`  
**Related issue:** [#424](https://github.com/guiltythreee/Limitless/issues/424)

## Reuse decision

**Decision: Borrow.** Computer Science uses the canonical taxonomy, registration manifest, registry contract, generated Studies homepage and taxonomy test. Competitive Programming extends the existing `codeforces-red/` workspace and its existing view switcher. No second curriculum registry, CP application or progress engine is introduced.

## Delivered in this branch

- Computer Science is registered as an academic discipline with five branches: Theoretical Computer Science; Algorithms and Data Structures; Programming Languages; Computer Systems; Software Engineering.
- Its route is a curated external-resource entry point, not an empty lesson shell. External resources are linked, not copied. Subject-level Limitless curricula remain explicitly planned.
- Mathematics remains the canonical owner of mathematical foundations. CP/CS links to Mathematics rather than duplicating its lessons.
- ICPC Regional Qualification is a distinct CP workspace with five stages and 25 team-readiness checks: foundations, regional algorithms, advanced breadth, team contest engineering, and timed simulations.
- ICPC team checklist is a namespaced `icpcTeam` subrecord inside the existing cloud-synced `limitless.competition.regional-qualification.v1` record. The existing regional plan and all of its fields remain intact; no competing ICPC storage key is introduced. Road to Red and Learning Centre keys are unchanged.
- **Data durability classification:** Road to Red (`limitless.codeforces-red.training.v1`) and the CP Learning Centre checklist (`limitless.cp.learning-centre.v1`) remain browser-local and are not in the Supabase cloud-sync allowlist. The current Data Durability audit found no export/restore path for these two records; issue #697 tracks adding them to the full backup coverage decision. Do not add cloud sync implicitly.
- Existing Codeforces problem explorer, rating, account, submissions, virtual contests, mistake tags and history are not rewritten.

## Validation

- `scripts/test-academic-taxonomy.mjs`: expanded to validate CS branch classification, planned readiness, route, registration and search category.
- `codeforces-red/icpc-regional.test.mjs`: asserts workspace navigation, shared cloud-synced regional-qualification storage reuse, latest-state merging and unchanged Road to Red/account keys.
- Exact-head GitHub Actions passed on `c0cf07dc73af56587e4efa39883f6da1719abf41` (12 workflows). Cloudflare production deployment and route smoke remain pending merge.

## Next

Run the focused tests and full PR checks; fix any failures; verify the Computer Science route and CP ICPC workspace on the Cloudflare production deployment after merge.
