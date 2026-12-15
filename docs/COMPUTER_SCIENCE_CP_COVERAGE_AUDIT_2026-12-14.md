# Computer Science and Competitive Programming coverage audit

**Audit date:** 2026-12-14  
**Baseline:** `1c8f5348e6612a8caf1febc540953f8e20b21ae4`  
**Boundary:** Mathematics is already arranged and is not changed. This document records the source audit and the follow-on implementation; new lessons are embedded in existing CP/ICPC surfaces without adding module IDs or changing learner-progress denominators.

## Reuse decision

**Borrow the existing architecture; build only demonstrated teaching gaps.**

- Academic classification belongs in `shared/studies/academic-taxonomy.json`; registrations in `shared/studies/registrations.ts`; generation in `scripts/render-academic-directories.mjs`; integrity in `scripts/test-academic-taxonomy.mjs`. Do not create a second catalogue.
- Competitive Programming remains in `codeforces-red/`. Keep its six rating bands, five Learning Centre stages, topic modules, problem explorer, virtual contests, rating/submission sync, mistake taxonomy and account history.
- Existing CP progress keys remain `limitless.cp.learning-centre.v1` and `limitless.codeforces-red.training.v1`. The ICPC checklist is stored as the `icpcTeam` subrecord inside Competition's existing `limitless.competition.regional-qualification.v1` record. Do not add a competing ICPC key or migrate/reset any existing record.
- External sources are link-only candidates in this audit. No external text/code is copied and no uninspected license is represented as approved.

## 1. Computer Science academic structure

Mathematics remains the canonical owner of mathematical foundations. Computer Science owns computational theory, programming, systems and software engineering.

| Branch | Subjects | Ownership boundary |
|---|---|---|
| Theoretical Computer Science | Algorithms and complexity; automata and formal languages; computability; logic in computation | Mathematical logic, combinatorics and graph theory remain linked from Mathematics where those are canonical courses |
| Algorithms and Data Structures | Algorithm design and analysis; fundamental/advanced data structures; graph algorithms; string algorithms; randomized algorithms | Competitive Programming consumes these as applied contest techniques |
| Programming Languages | Programming paradigms; C/C++; language semantics; compilers and interpreters | CP retains only contest-specific implementation guidance |
| Computer Systems | Computer architecture; operating systems; memory and systems programming; parallel/distributed systems; networks | Preserve existing domain-specific systems courses |
| Software Engineering | Software design; testing and verification; version control; software architecture; reliability | Limitless's internal engineering docs are not learner-facing CS lessons |

Computer Science is registered through the existing taxonomy/registration architecture and has a curated entry route with an honest readiness state. Do not create a second catalogue or mark planned branches as published.

## 2. Existing Competitive Programming inventory

Verified source files:
- `codeforces-red/codeforces-red.js`: six rating stages — Foundations (<1200), Specialist (1200–1399), Core algorithms (1400–1599), Advanced reasoning (1600–1899), Mastery (1900–2399), Grandmaster (2400+). Preserve the 2400 red threshold.
- `codeforces-red/cp-learning-centre.js`: 30 modules in five stages. Each has a concise concept summary, C++ implementation guidance and practice links/checks. These are topic modules, not 30 complete authored lessons.
- `codeforces-red/index.html`: existing Training Plan, Learning Centre, problem explorer and virtual contest surfaces.
- Account history, rating/submission sync, revisions, mistake tags and contest flows are existing protected capabilities.

### All 30 existing Learning Centre modules

| Stage | Existing modules |
|---|---|
| Foundations | `complexity`, `io-functions`, `arrays-vectors`, `sorting`, `brute-force`, `prefix-sums`, `two-pointers`, `greedy`, `elementary-math` |
| Specialist | `binary-search`, `stl-containers`, `dsu`, `hashing`, `kmp`, `combinatorics` |
| Core algorithms | `bfs-dfs`, `shortest-paths`, `dp`, `fenwick-segtree`, `constructive` |
| Advanced reasoning | `bitmask-dp`, `trees-lca` (summary mentions LCA/rerooting/tree DP), `scc-bridges`, `offline-lazy` (lazy propagation/Mo/sweep line), `advanced-strings` (trie/Z/Aho–Corasick concepts), `game-theory` |
| Mastery | `flows-matching`, `fft-ntt`, `geometry`, `advanced-ds` (persistent structures/rollback DSU/sqrt decomposition) |

The Road to Red rating roadmap already mentions additional techniques including digit DP, divide-and-conquer DP optimisation, convex-hull trick, rerooting, suffix arrays/automata and persistent structures. Missing from the Learning Centre does not necessarily mean absent from the overall CP roadmap.

## 3. Topic coverage and recommended treatment

| Topic | Current coverage | Decision |
|---|---|---|
| C++ contest implementation | Existing module | Link LearnCpp/cppreference; do not duplicate a full C++ course |
| Complexity and constraints | Existing module summary | Keep complexity and constraint checks in this canonical module; the expanded problem-modelling lesson uses constraints to reject infeasible models without adding another module. |
| Brute force and simulation | Existing module | Expanded with a full debugging, stress-testing and differential-testing lesson, including oracle construction, generators, shrinking and sanitizers. |
| Sorting, prefix sums, two pointers, binary search | Existing modules | External chapter + problem practice; no duplicate lesson |
| Greedy | Existing module | Expanded with a correctness lesson covering loop invariants, induction, exchange arguments, contradiction and counterexamples. |
| DSU, Fenwick, segment trees | Existing modules | External reference sufficient for standard techniques |
| BFS/DFS, shortest paths, SCC, bridges | Existing modules | External reference sufficient; add only proven implementation gaps |
| Dynamic programming | Existing summary | Retain the existing state/transition introduction and link the proof lesson; no duplicate standalone DP course is added in this pass. |
| Constructive algorithms | Existing summary | Retain the module and link the general correctness/invariant lesson; add a separate construction lesson only if a later coverage review proves a distinct gap. |
| LCA/rerooting | Existing summary + roadmap | Link standard material; add dedicated modules for centroid decomposition, HLD and virtual trees |
| Lazy propagation, Mo, sweep line | Existing summary | External reference; no full duplicate lesson |
| KMP, Z, trie, Aho–Corasick | Existing modules/summary | External reference sufficient |
| Suffix array, suffix automaton, palindromic tree | Roadmap/absent as dedicated modules | Add indexed modules + exact references; no original lesson initially |
| Flows and matching | Existing summary | External reference sufficient for standard methods; index min-cost flow/advanced matching |
| FFT/NTT | Existing summary | External reference sufficient |
| Computational geometry | Existing summary | Link convex hull/intersection; index rotating calipers, Minkowski sums and half-plane intersection |
| Advanced data structures | Existing summary | Index persistent trees, rollback DSU, Link-Cut Trees, Segment Tree Beats and Li Chao trees |
| Number theory | Elementary maths + combinatorics modules | Mathematics owns theory; CP links canonical resources; index CRT, Möbius inversion, Pollard Rho and discrete logarithms |
| Probability/randomised algorithms | No dedicated CP module | Link Mathematics Probability; add contest-specific randomised algorithms only if problem coverage justifies it |
| Proof and reasoning methodology | Previously scattered guidance | Full lesson added inside the existing Greedy module: invariants, induction, exchange arguments, contradiction and counterexamples. |
| Problem recognition/model selection | Previously no coherent lesson | Full lesson added inside the existing Complexity module: formalise the task, derive bounds and choose a model from operations and constraints. |
| Debugging and stress testing | Brute-force module mentioned an oracle but had no workflow | Full lesson added inside the existing Brute Force module: reproducible failures, brute-force oracle, seeded generators, shrinking and sanitizers. |
| Contest strategy/upsolving | Weekly routine + contest tools | Full expandable lesson added to the existing Road to Red Training Plan: triage, attention checkpoints, proof-before-submit and systematic upsolving. |
| ICPC team problem-solving | ICPC view now exists; team workflow was not taught | Full lesson added to the ICPC view: analyst/verifier/driver roles, handoffs, shared queue, code ownership and penalty-aware submissions. |
| Full ICPC readiness | Virtual contests existed without a team simulation method | Full lesson added to the ICPC view: full-duration mocks, measurable evidence, structured retrospectives and a reusable review sheet. |

### Six confirmed teaching gaps and placement

The first ten-item candidate list was narrowed after checking existing modules and contest workflows. Six gaps justified original teaching content; they are now placed inside their existing owners rather than creating another CP curriculum registry:

1. **Problem modelling and algorithm selection** — expanded lesson inside the existing `complexity` module.
2. **Correctness proofs and invariants** — expanded lesson inside the existing `greedy` module, including exchange arguments and counterexamples.
3. **Debugging, stress testing and differential testing** — expanded lesson inside the existing `brute-force` module.
4. **Contest strategy and upsolving** — expandable lesson in the existing Road to Red Training Plan.
5. **ICPC team problem-solving** — lesson in the ICPC Regional Qualification view.
6. **Full-team simulations and readiness** — lesson in the ICPC Regional Qualification view.

The other first-pass candidates (standalone complexity, constructive and DP lessons) were not split into duplicate modules in this pass: their topic modules already exist, and the six confirmed gaps cover the missing transferable methods. Revisit only if a later learner-outcome review demonstrates a distinct gap.

## 4. Advanced CP module backlog (index first)

- Trees: rerooting (already summary-level), centroid decomposition, HLD, virtual trees.
- Data structures: persistent segment trees/rollback DSU (already summary-level), Link-Cut Trees, Segment Tree Beats, Li Chao trees.
- DP: digit DP and divide-and-conquer optimisation (rating roadmap), SOS DP (bitmask module), Knuth optimisation, slope trick.
- Number theory: CRT, Möbius inversion, Pollard Rho, discrete logarithms.
- Strings: suffix arrays, suffix automata, Aho–Corasick (summary-level), palindromic trees.
- Graphs: 2-SAT, min-cost max-flow, advanced matching.
- Algebra: FFT/NTT (existing), generating functions.
- Geometry: rotating calipers, Minkowski sums, half-plane intersection.

## 5. External source map (link-only; not a license approval)

| Resource | Best use |
|---|---|
| [CP-Algorithms](https://cp-algorithms.com/) | Algorithm explanations, proofs and implementations |
| [USACO Guide](https://usaco.guide/) | Structured topic progression and curated problems |
| [CSES Problem Set](https://cses.fi/problemset/) | Canonical algorithm practice |
| [ICPC University curriculum](https://u.icpc.global/curriculum/) | Regional/championship/world-finals topic breadth |
| [KACTL](https://github.com/kth-competitive-programming/kactl) | Advanced reference implementations; inspect exact revision/license before copying |
| [LearnCpp](https://www.learncpp.com/) / [cppreference](https://en.cppreference.com/) | C++ language and STL |

For Computer Science, discovery candidates include university courseware, [Teach Yourself Computer Science](https://teachyourselfcs.com/), [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/), [Crafting Interpreters](https://craftinginterpreters.com/) and LearnCpp. These are not yet adopted as canonical. Before adoption, pin edition/revision and inspect coverage, prerequisites, license/terms and relevant chapters.

## 6. ICPC qualification pathway

Keep Codeforces Road to Red as the existing rating track. ICPC Regional Qualification now exists as a second goal over the shared topic modules:

1. Foundations and implementation.
2. Core regional algorithms and data structures.
3. Advanced regional breadth.
4. Team contest engineering and three-person coordination.
5. Timed regional simulations, upsolving and readiness evaluation.

The ICPC view links the official curriculum, CP-Algorithms, USACO Guide, CSES and Mathematics foundations. It includes dedicated team-workflow and simulation lessons; the five-stage checklist remains the readiness tracker.

Do not duplicate the existing 30 modules or replace the Codeforces ladder. ICPC checks live in the `icpcTeam` subrecord of the existing Competition regional-qualification record; preserve the parent plan and merge each edit into the latest record. Never introduce a second ICPC storage key.

## 7. Implementation record and remaining validation

1. **Computer Science taxonomy and generated directory:** already present on current main; no parallel catalogue was created.
2. **ICPC Regional Qualification:** PR [#435](https://github.com/guiltythreee/Limitless/pull/435) added the separate goal inside the existing CP workspace, sharing topic modules and contest tools.
3. **ICPC persistence repair:** PR [#444](https://github.com/guiltythreee/Limitless/pull/444) fixed the checklist handlers to use the existing read-latest/merge/write updater and added a runtime regression harness. The first review exposed an over-escaped key validator; the final exact-head test passed.
4. **Six original lessons:** PR [#445](https://github.com/guiltythreee/Limitless/pull/445) places all six inside the existing CP/ICPC owners, keeps the 30 module IDs and progress denominator stable, and indexes the new teaching text through the existing content engine.
5. **Advanced techniques:** remain link-first; add standalone modules only after confirming a real coverage gap.

The earlier 2026-12-14 post-deploy verification was incomplete because the Bookkeys iframe assertion failed before the final search check. That gap has been superseded: PRs [#460](https://github.com/guiltythreee/Limitless/pull/460) and [#463](https://github.com/guiltythreee/Limitless/pull/463) added and corrected the production CP/ICPC smoke, and Cloudflare run [#49473570679](https://github.com/guiltythreee/Limitless/actions/runs/49473570679) verified 295 search documents, all six CP/ICPC lessons, `/codeforces-red/`, the ICPC controller and the existing `icpcTeam` persistence record. Issue [#424](https://github.com/guiltythreee/Limitless/issues/424) is closed as completed. The latest full deployment [#49474619133](https://github.com/guiltythreee/Limitless/actions/runs/49474619133) also passed after the Metallurgy Career Pathways cross-link export. Preserve every existing route, registration ID, Codeforces workflow, localStorage/Supabase record and learner progress key.

## Post-merge validation and remaining acceptance

- [x] Taxonomy generation and `scripts/test-academic-taxonomy.mjs` passed on the integrated mainline.
- [x] CP focused tests, ICPC workspace/controller regression and existing-record persistence checks passed.
- [x] Production search index contains all six added lessons; the live `/codeforces-red/` route and controller passed the post-deploy smoke.
- [x] Exact-head CI and Cloudflare production route smoke passed; issue #424 is closed.
- [ ] Authenticated production account switching, guest import/keep and second-device acceptance remain under issue #290.
- [ ] Historical branch-to-PR semantic classification remains under issue #414.
- No learner-data migration is in scope.


## Ownership clarification

Computer Science is the academic discipline and owns the conceptual curriculum. Competitive Programming is the applied practice workspace and owns contest-specific progression, problem selection, rating goals and contest tooling. Road to Red and ICPC Regional Qualification are two distinct goals within that workspace; they share topic modules but must not share or overwrite goal-specific completion state. Mathematics remains the canonical source for mathematical theory, with CP linking to it for contest applications.
