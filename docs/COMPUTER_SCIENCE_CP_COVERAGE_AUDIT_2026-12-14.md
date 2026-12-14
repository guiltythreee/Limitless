# Computer Science and Competitive Programming coverage audit

**Audit date:** 2026-12-14  
**Baseline:** `1c8f5348e6612a8caf1febc540953f8e20b21ae4`  
**Boundary:** Mathematics is already arranged and is not changed. This is a source-backed audit; it does not alter learner-facing content, routes, progress, or CP runtime code.

## Reuse decision

**Borrow the existing architecture; build only demonstrated teaching gaps.**

- Academic classification belongs in `shared/studies/academic-taxonomy.json`; registrations in `shared/studies/registrations.ts`; generation in `scripts/render-academic-directories.mjs`; integrity in `scripts/test-academic-taxonomy.mjs`. Do not create a second catalogue.
- Competitive Programming remains in `codeforces-red/`. Keep its six rating bands, five Learning Centre stages, topic modules, problem explorer, virtual contests, rating/submission sync, mistake taxonomy and account history.
- Current CP progress keys are `limitless.cp.learning-centre.v1` and `limitless.codeforces-red.training.v1`. Any ICPC-only checklist must use its own namespaced key and never migrate/reset either existing record.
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

Register Computer Science through the existing taxonomy/registration architecture. Do not create an empty course shell or mark planned branches as published. Its route should offer a genuinely useful curated entry point and honest readiness state.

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
| Complexity and constraints | Existing summary | **Create lesson:** constraints-to-complexity derivations, feasibility and memory/overflow |
| Brute force and simulation | Existing summary | Extend with oracle-based validation and differential testing |
| Sorting, prefix sums, two pointers, binary search | Existing modules | External chapter + problem practice; no duplicate lesson |
| Greedy | Existing summary | **Create lesson:** exchange arguments, invariants and counterexamples |
| DSU, Fenwick, segment trees | Existing modules | External reference sufficient for standard techniques |
| BFS/DFS, shortest paths, SCC, bridges | Existing modules | External reference sufficient; add only proven implementation gaps |
| Dynamic programming | Existing summary | **Create lesson:** state design, transition derivation, proof, complexity and optimisation choices |
| Constructive algorithms | Existing summary | **Create lesson:** systematic construction, invariants and verification |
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
| Proof and reasoning methodology | Scattered short guidance | **Create lesson:** invariants, induction, exchange arguments, contradiction and correctness |
| Problem recognition/model selection | No coherent module | **Create lesson:** translate statement + constraints into graph/DP/greedy/data-structure models |
| Debugging and stress testing | Brute-force mentions oracle; no workflow | **Create lesson:** generators, differential tests, sanitizers and counterexample minimisation |
| Contest strategy/upsolving | Weekly routine + contest tools | **Create lesson:** ordering, time budget, editorial use, re-derivation and error analysis |
| ICPC team problem-solving | No dedicated team workflow found in inspected UI | **Create lesson:** 3-person roles, communication, shared code, submission ownership and penalty strategy |
| Full ICPC readiness | Virtual contests exist; no team-readiness evaluation | **Create lesson/workflow:** timed team simulations, retrospective and measurable readiness |

### Original Limitless lessons to author first

1. Problem modelling and algorithm selection.
2. Complexity analysis from constraints.
3. Correctness proofs and invariants.
4. Greedy correctness and exchange arguments.
5. Constructive algorithms.
6. Dynamic-programming design and proof.
7. Debugging, stress testing and differential testing.
8. Contest strategy and upsolving.
9. ICPC team problem-solving.
10. ICPC team contest simulation and readiness.

These must be substantial lessons with worked examples, exercises and assessment—not expanded topic descriptions. Before authoring each, compare it with existing internal lessons and exact external chapters.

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

Keep Codeforces Road to Red as the existing rating track. Add ICPC Regional Qualification as a second goal over shared topic IDs:

1. Foundations and implementation.
2. Core regional algorithms and data structures.
3. Advanced regional breadth.
4. Team contest engineering and three-person coordination.
5. Timed regional simulations, upsolving and readiness evaluation.

Do not duplicate the existing 30 modules or replace the Codeforces ladder. Any ICPC-only progress must use a separate namespaced key such as `limitless.cp.icpc-regional.v1`.

## 7. Implementation sequence

1. Add Computer Science to the existing academic taxonomy and generated Studies directory; retain honest readiness and reuse the current registration model.
2. Add an ICPC Regional Qualification track inside the current CP workspace, reusing existing modules/problem/contest tools.
3. Create the ten original lessons only after exact internal/external coverage checks.
4. Index advanced techniques as linked modules first; author only where genuine gaps remain.
5. Extend existing taxonomy/CP tests. Preserve every existing route, registration ID, Codeforces workflow, localStorage/Supabase record and learner progress key.

## Validation required before implementation merge

- Taxonomy generation and `scripts/test-academic-taxonomy.mjs` on exact PR head.
- CP focused tests and browser regression for the ICPC entry path.
- Verify current Road to Red and Learning Centre progress remains readable and unchanged.
- Verify search/navigation categories and static export.
- Exact-head CI and Cloudflare route smoke after merge/deploy.
- No learner-data migration is in scope.


## Ownership clarification

Computer Science is the academic discipline and owns the conceptual curriculum. Competitive Programming is the applied practice workspace and owns contest-specific progression, problem selection, rating goals and contest tooling. Road to Red and ICPC Regional Qualification are two distinct goals within that workspace; they share topic modules but must not share or overwrite goal-specific completion state. Mathematics remains the canonical source for mathematical theory, with CP linking to it for contest applications.
