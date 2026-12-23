# Codeforces Offline C++ Compiler, Problem-Solving and Stress-Testing Audit

**Audit date:** 22 December 2026  
**Repository:** [guiltythreee/Limitless](https://github.com/guiltythreee/Limitless)  
**Primary tracking issue:** [#1057 — Build hybrid C++ execution engine: offline WASM + remote Judge0](https://github.com/guiltythreee/Limitless/issues/1057)  
**Related product issues:** [#1190](https://github.com/guiltythreee/Limitless/issues/1190), [#1191](https://github.com/guiltythreee/Limitless/issues/1191), [#1192](https://github.com/guiltythreee/Limitless/issues/1192), [#1193](https://github.com/guiltythreee/Limitless/issues/1193), [#1194](https://github.com/guiltythreee/Limitless/issues/1194)

> **Purpose:** consolidate the current architecture, existing implementation, compiler candidates, exact blockers, possible solutions, and product capabilities obstructed by those blockers. This is an engineering audit and decision record, not a claim that the complete offline compiler experience has shipped.

---

## 1. Executive conclusion

**An offline C++ compiler in the browser is feasible. GNU++17 is not a fundamental blocker.** The remaining work is to select and harden a viable browser-hosted toolchain, prove compatibility against the actual Codeforces workload, and integrate it behind the execution-provider interface already present in Limitless.

The work is not blocked by the stress-testing algorithm. The deterministic differential stress engine and counterexample persistence are already merged. It is blocked at the point where the product needs to compile and execute arbitrary learner C++ source locally under enforceable resource limits.

There are several separate gates. They should not be conflated:

1. **Compiler-language compatibility:** does the selected toolchain compile the GNU++17 features used by the supported Codeforces corpus?
2. **Compiler-process resource safety:** can compilation itself be stopped and constrained, including memory and diagnostics?
3. **Guest-program resource safety:** can the learner's compiled program be stopped and constrained for time, memory, output and filesystem access?
4. **Offline asset delivery:** are all compiler/runtime assets version-pinned, integrity-checked, cached and recoverable after reload, eviction or quota failure?
5. **Legal redistribution:** are the exact compiler, runtime, sysroot and embedded components licensed and accompanied by the required notices?
6. **Product integration:** does the validated provider register with the existing workspace so the learner can compile, run tests and stress-test without local setup?

A successful one-line GNU++17 compile is useful evidence, but it does not clear the other gates.

**Recommended direction:** continue the isolated Clang/WASI prototype work, using the newest pinned Clang 23 prototype (#1221) as the current candidate to validate. Do not merge or register it in production until the compiler memory, compatibility, licensing, browser-device and offline-cache gates below are closed. Keep the existing provider boundary and stress engine; do not start a new editor, provider registry, storage system or hosted compiler.

---

## 2. Intended learner experience

The target experience is deliberately narrower than a full online judge.

A learner should be able to:

1. Open a Codeforces problem that has already been downloaded or cached.
2. Read the statement and examples while offline.
3. Write or reopen a C++ solution in the existing editor.
4. Compile and run it locally in the browser.
5. Run the sample tests and learner-authored custom tests.
6. Create or select a reference/brute-force solution.
7. Generate deterministic random inputs and run candidate/reference comparisons locally.
8. Inspect the first mismatch, save it as a custom test, and replay it later.
9. Preserve drafts and tests across reloads and offline restarts.
10. Reconnect to the internet only when they choose to submit to Codeforces or use an optional remote provider.

Local execution must be labelled as **local execution**, not as an official Codeforces verdict. Only an official Codeforces submission and verdict can mark a problem officially accepted.

### Explicit non-goals for the first offline release

- Reimplementing the Codeforces judge or hidden tests.
- Claiming that local sample tests prove an official Accepted verdict.
- Requiring a learner to install GCC, Python, Node, shell tools or a compiler on their PC.
- Sending candidate source, reference source or generated stress inputs to a server for repeated testing.
- Requiring Judge0, paid hosting or a new backend service.
- Supporting every GCC extension on day one. GNU PBDS and other unsupported extensions can be clearly classified and left to an optional online provider where available.

---

## 3. Current Limitless architecture and completed work

The architecture should remain provider-independent.

### 3.1 Existing execution-provider boundary

The provider-independent execution routing was merged in [PR #1135](https://github.com/guiltythreee/Limitless/pull/1135). The Codeforces workspace can select registered execution providers through the existing boundary. **Judge0 CE is currently the only registered production provider.** A browser-local WASM provider can be added behind this interface without rewriting the editor.

The intended provider contract is conceptually:

```js
compileAndRun({
  source,
  stdin,
  language,
  standard,
  limits,
  signal
})
```

The exact production contract in the repository is authoritative; this pseudocode is explanatory only.

### 3.2 Stress engine

[PR #1197](https://github.com/guiltythreee/Limitless/pull/1197) introduced the provider-neutral differential stress engine and deterministic structured generators. Its responsibilities include:

- Seeded, reproducible input generation.
- Running candidate and reference solutions against the same generated input.
- Exact or token/whitespace comparison.
- First-mismatch reporting with seed, iteration, input, expected output and actual output.
- Cancellation and bounded iteration, duration, input and output policies.
- Classification of unsupported or failed executions.
- Rejection of remote/network providers for repeated differential stress loops.

The generator library includes bounded templates for arrays, matrices, strings, trees and simple directed/undirected graphs. It does not evaluate arbitrary learner-supplied generator code.

### 3.3 Counterexample persistence

[PR #1210](https://github.com/guiltythreee/Limitless/pull/1210) added persistence for confirmed stress mismatches by reusing the existing per-problem `customTests` IndexedDB store. It preserves the exact failing input, reference output, seed, iteration and comparison semantics. It supports replay through the existing custom-test path.

This persistence API is present, but the complete learner-facing stress workbench is not yet delivered. It remains dormant until a validated local compiler and the stress UI are connected.

### 3.4 Offline problem library and existing workspace

The offline Codeforces problem library is already implemented (PR #1011). The existing editor, problem packages, custom-test storage, service-worker/offline-package architecture and provider routing are the owners to extend. Do not create parallel equivalents.

### 3.5 What is already solved versus what is not

| Capability | Current state | Does GNU++17 block it? |
|---|---|---|
| Browse cached Codeforces problems | Existing offline library | No |
| Read cached statements and formatted math | Implemented offline statement path | No |
| Editor and local drafts | Existing workspace/storage foundations | No |
| Store learner-authored custom tests | Existing IndexedDB store | No |
| Generate bounded structured inputs | Stress engine merged | No |
| Differential comparison/orchestration | Stress engine merged | No |
| Persist/replay confirmed counterexamples | Persistence API merged | No |
| Compile ordinary C++ locally | Prototype work exists | Compatibility and integration still need proof |
| Reliably compile representative GNU++17 | Not yet established for the current candidate | Yes, this is one gate |
| Execute candidate and reference locally | No validated production local provider | Yes, compiler/runtime integration gate |
| Run full offline C++ stress tests | Engine exists, but no validated local provider/UI | Yes, execution gate |
| Learner-facing stress workbench | Not yet complete | Not directly; UI can be built independently |
| Official Codeforces submission/verdict | Online Codeforces flow | No; internet is required |

**Important:** the existence of the stress engine means we do not need to solve stress-testing algorithms again. The missing execution provider is the bridge between the already-built engine and real C++ programs.

---

## 4. What GNU++17 actually means here

GNU++17 is not just “C++17 syntax.” Codeforces commonly compiles with a GNU C++17 environment, which combines the C++17 language and standard library with GNU-specific conveniences and extensions.

A browser toolchain based on Clang and libc++ can support a large practical subset of GNU++17, but it is not automatically equivalent to GCC and libstdc++.

### 4.1 Essential compatibility surface

The initial supported profile should cover:

- `-std=gnu++17`-compatible language features used by the corpus.
- `#include <bits/stdc++.h>` through a local, documented umbrella header.
- Common containers: `vector`, `string`, `array`, `deque`, `list`, `map`, `set`, `unordered_map`, `unordered_set`.
- Adaptors: `queue`, `priority_queue`, `stack`.
- Algorithms and utilities: sorting, binary search, min/max, accumulation, numeric algorithms, gcd/lcm, pairs, tuples and structured bindings.
- Common I/O patterns: `ios::sync_with_stdio(false)`, `cin.tie(nullptr)`, streams and string streams.
- Numeric limits and fixed-width integer types.
- Recursion, lambdas, templates, overload resolution and ordinary exception behavior where supported by the selected WASI runtime.

### 4.2 Features that can remain explicitly unsupported initially

- GNU PBDS / policy-based data structures.
- GCC-only compiler built-ins and implementation-specific extensions not in the tested corpus.
- Native process, filesystem or networking behavior that cannot be represented safely in the browser sandbox.
- Multithreaded execution if the chosen runtime does not safely support it.

Unsupported features must produce a clear diagnostic or capability classification. They must not silently fall back to remote execution or transmit source code without user action.

### 4.3 The compatibility acceptance method

Use the existing shared corpus and run every fixture against:

1. Native GCC using `g++ -std=gnu++17` as the reference.
2. The exact pinned browser compiler candidate.
3. The browser runtime for actual compile and execution.

Classify every result as:
- pass (compile and output match);
- compiler diagnostic / unsupported feature;
- runtime mismatch;
- resource-limit termination;
- harness failure.

Do not call a candidate “GNU++17-compatible” based on a single smoke test. Publish the tested subset and known exclusions.

---

## 5. Candidate and reuse audit

The repository has already investigated multiple candidates. The correct response is to use this evidence, not restart compiler shopping.

### 5.1 Current primary candidate: Simfeo / Clang-WASI prototype — PR #1221

[PR #1221 — Prototype browser-local GNU++17 execution with pinned Clang 23](https://github.com/guiltythreee/Limitless/pull/1221)

This is the newest isolated prototype described in the current open-PR evidence. It reuses the existing #1059 prototype's browser harness, compatibility corpus, offline-cache/corruption/eviction tests and native GCC reference runner, while replacing the older compiler payload and minimal WASI host.

Pinned inputs recorded in the PR:

- Runtime source: `simfeo/CppPlaygroundSelfHosted` at `0f052b37a5735a2f250e4bf0598331125bb50b1f` (MIT).
- Clang/LLD: LLVM 23.1.1 at `6dfe1677ab8dffbc6ec13d53a1e0215d75147689` (Apache-2.0 WITH LLVM-exception).
- wasi-sdk 33.0 at `c10c0507deb3e5aad506f1f9f32084e49a21834b`.
- wasi-libc submodule at `161b3195fc2558d2b1ba3eb9ffae3b2b47407623`.

Prototype properties recorded in the PR:

- Three immutable compiler/sysroot assets; expected combined download about **42.5 MiB**.
- Assets staged from the Limitless origin; no browser-side third-party CDN fetch.
- SHA-256 manifest and source/blob identity checks.
- Dedicated Worker and cancellation by terminating the inner runtime Worker.
- Guest memory maximum: **256 MiB**.
- Combined stdout/stderr: **200,000 bytes** before UTF-8 decoding.
- Compiler diagnostics separately capped at **1 MiB** before decoding.
- Guest writes restricted to `/work`; sysroot read-only; per-file and aggregate write caps and an entry-count cap.
- Single-threaded WASI; no site-wide COOP/COEP requirement.
- GNU++17 mode and local `bits/stdc++.h` shim.
- GNU PBDS explicitly remains unsupported/remote-only.

**Critical unresolved issue:** the upstream compiler WASM module itself declares a **4 GiB maximum**. The 256 MiB guest-program cap does not cap compiler memory. The PR explicitly says low-memory-device validation and a lower-cap compiler rebuild remain gates. This is a compiler-process resource issue, not a guest-program memory issue.

**Validation state:** the PR body records exact-head CI as pending at the captured checkpoint. Its tests are broad, but the PR must be checked at its latest exact head before treating any of those checks as passed. It is draft and intentionally excluded from production static exports. It is not a registered production provider.

**Disposition:** highest-priority candidate to validate. Keep it isolated. Do not merge, deploy or register it until the gates in Section 8 are proven.

### 5.2 Earlier YoWASP/Clang prototype — PR #1059

[PR #1059](https://github.com/guiltythreee/Limitless/pull/1059) is the older Clang/WASM prototype. It has a substantial compatibility corpus and browser test harness, but its branch is stale relative to current main and must not be synchronized wholesale. Existing notes record a package-level ISC-versus-Apache-2.0 discrepancy and real-device persistent-storage/eviction validation gaps.

The newer #1221 prototype reuses its harness and test approach. Treat #1059 as historical implementation/evidence, not as a second competing production path.

### 5.3 cpp·forge / Clang-in-browser

The audited [cpp·forge project](https://github.com/nothing12-glitch/cpp-forge) at `d06d569694fec9360d97eef6f95c1f57b0f27023` is a useful Worker/WASI architecture reference. It compiles and executes inside a dedicated browser Worker and avoids site-wide COOP/COEP.

Its original gaps included:
- ordinary compile/download path lacked a complete outer deadline;
- compiler diagnostics could grow in a pre-cap line buffer;
- no demonstrated per-run compiler/guest memory enforcement;
- toolchain download/cache integrity did not meet the Limitless offline contract;
- default C++20 profile and Clang/libc++ are not proof of GNU++17/GCC parity;
- YoWASP package licensing metadata required clarification.

The newer #1221 prototype borrows the stronger worker/runtime approach while adding explicit limits, asset integrity and offline browser tests. Do not separately build a second cpp·forge integration.

### 5.4 CPPBolt

The earlier [CPPBolt audit PR #1203](https://github.com/guiltythreee/Limitless/pull/1203) found that its then-measured artifact did not compile the required fixture corpus reliably. Later repository inspection shows a more developed C++17 subset, but still identifies missing standard-library surfaces such as `<numeric>`, `<unordered_set>`, `<optional>`, `<variant>` and `<sstream>`, as well as no demonstrated GNU PBDS support. The browser API and memory/output isolation also do not yet satisfy the merged provider safety contract.

**Disposition:** research reference only; not the current production candidate. Do not rely on the old 0/6 or 1/6 numbers as a current full audit without rerunning the exact pinned package. Do not add it as a production dependency based on its feature matrix.

### 5.5 WASM-OJ / forge

[WASM-OJ/forge](https://github.com/wasm-oj/forge) at `64c9665037e001f36e3ead976a658ea4adda8dc7` has strong architecture patterns for resource metering, content-addressed toolchains and license inventory. Its current profile is not a drop-in: it requires COOP/COEP/CORP deployment headers, has a different compiler profile and brings build/runtime compatibility work.

**Disposition:** borrow design patterns selectively; do not replace the current prototype with its full SDK without a demonstrated need.

### 5.6 Reuse decision

| Component | Decision | Reason |
|---|---|---|
| Existing editor and problem workspace | **Take** | Already owns the learner workflow |
| Existing execution-provider boundary | **Take** | Correct integration seam |
| Existing `customTests` IndexedDB store | **Take** | Already owns learner-authored tests and replay |
| Merged stress engine and generators | **Take** | Already implements deterministic differential testing |
| #1059 browser harness and compatibility corpus | **Borrow** | Reuse test infrastructure; do not revive stale branch wholesale |
| Simfeo/Clang-WASI #1221 | **Borrow / validate** | Best current isolated candidate; release gates remain |
| cpp·forge worker/WASI pattern | **Borrow** | Reuse the architecture, not its editor or storage |
| CPPBolt | **Reject for current production path** | Compatibility and isolation gaps remain |
| WASM-OJ/forge | **Borrow selectively** | Useful metering/cache ideas; deployment constraints |
| New hosted compiler service | **Reject** | Not required for offline use and not approved |

---

## 6. Exact problem map: where work is blocked

### Blocker A — Compiler compatibility is not yet proven

**Root cause:** Clang + libc++ + WASI is not GCC + libstdc++. A GNU-style umbrella header can cover common includes, but it does not make GCC-specific extensions or library behavior appear automatically.

**Why it matters:** the compiler may accept simple programs while failing on ordinary Codeforces code using missing headers, library APIs, built-ins or GNU extensions.

**Evidence and current direction:**
- The shared native GNU++17 corpus is the correct reference.
- #1221 configures GNU++17 and a local `bits/stdc++.h` shim.
- PBDS is explicitly not supported by this candidate.
- Exact current-head Chromium corpus results must be checked; PR body alone is not a test result.

**Possible solutions:**
1. **Preferred:** measure the #1221 candidate against the complete native-GCC corpus; implement missing common standard-library surface in the shim/runtime only where legally and technically sound.
2. Expand support by frequency and importance of real Codeforces usage, not by chasing every GCC extension.
3. Mark PBDS and other unsupported extensions explicitly and optionally route a user-selected one-off run to an online provider.
4. If a common essential construct cannot be supported by the current runtime, run a narrowly scoped alternative compiler spike against the same corpus. Do not change candidates based on branding or headline feature lists.

**Exit condition:** every required fixture has a recorded compile/run classification and all Core fixtures pass, with known unsupported cases explicit.

### Blocker B — Compiler memory ceiling is too large

**Root cause:** the current #1221 notes identify a 4 GiB maximum on the compiler WASM module. The guest program's 256 MiB memory cap is separate and does not constrain the compiler's own linear memory.

**Why it matters:** a malicious or pathological source file, template expansion or compilation workload could cause excessive memory use on a learner's device. A dedicated Worker protects UI responsiveness and can be terminated, but Worker isolation is not a memory budget.

**Possible solutions:**
1. Inspect the exact compiler WASM memory section and prove the actual initial/maximum memory values of the pinned binaries.
2. Rebuild the compiler with a materially lower maximum and benchmark the full required fixture corpus on low-memory devices.
3. Keep compilation in a dedicated Worker with an outer deadline and terminate the whole worker on timeout/abort.
4. If a defensible compiler memory cap cannot be established, fail closed for local compilation on that device/runtime; do not claim the provider meets the stress contract.

**Exit condition:** exact compiler binary has a measured and enforced memory maximum appropriate for supported devices; worst-case compile tests terminate safely.

### Blocker C — Runtime resource limits must be enforced at the correct layer

**Root cause:** compile-time resource controls and guest-program controls are different. The guest needs its own memory, time, output and filesystem budgets. The compiler needs separate memory, time and diagnostic budgets.

**Why it matters:** a guest can loop forever, allocate too much memory, emit unlimited output or attempt filesystem operations. A compiler can also hang or emit unbounded diagnostics before guest execution even begins.

**Current #1221 controls recorded:**
- guest linear memory: 256 MiB;
- combined stdout/stderr: 200,000 bytes before decoding;
- compiler diagnostics: 1 MiB before decoding;
- restricted guest filesystem writes;
- Worker cancellation.

**Remaining checks and solutions:**
1. Ensure the deadline starts before asset loading/Worker initialization and covers download, compiler startup, compile and guest execution—not only the guest phase.
2. Enforce output limits before every append, buffer growth, UTF-8 decode and `postMessage`. A final display cap is too late.
3. Test memory exhaustion, output flooding, infinite loops, compile-time pathological inputs, filesystem escapes and cancellation.
4. Ensure stdout and stderr share the intended aggregate budget.
5. Pass the stress engine's per-run limits through the existing provider contract. A provider capability declaration is not proof; test the enforcement.

**Exit condition:** the exact pinned runtime passes adversarial browser tests for time, memory, output, cancellation and filesystem isolation.

### Blocker D — Offline compiler assets must be reliably available

**Root cause:** a compiler is not one small JavaScript file. It includes sizeable WASM binaries, linker and sysroot/runtime assets. The learner must have all required assets cached before going offline.

**Why it matters:** a cached problem statement with a missing compiler asset is not an offline coding environment. Browser eviction, interrupted downloads, corrupted assets and quota failures must be handled without falsely claiming offline readiness.

**Current #1221 approach:**
- approximately 42.5 MiB combined assets;
- staged from the Limitless origin;
- SHA-256 manifest;
- isolated service-worker/cache tests for cold offline restart, corruption repair, eviction recovery and quota failure.

**Additional platform constraint:** the project handoff records a Cloudflare static-asset per-file limit of 25 MiB. A combined 42.5 MiB is not automatically a problem if each individual asset is below the per-file cap; verify each actual staged asset, compressed and uncompressed size, and deployment packaging. Do not split or recompress blindly without checking runtime loading and integrity.

**Possible solutions:**
1. Reuse the existing Central Downloads Manager/offline package architecture and Codeforces service-worker path.
2. Use versioned, immutable, content-hashed compiler assets.
3. Show download progress and an explicit “ready for offline use” state only after all required assets are verified and cached.
4. Support interrupted-download resume/retry, corruption repair, eviction detection and quota failure.
5. Keep compiler cache separate from learner drafts/custom tests, so clearing an expendable compiler cache cannot erase learner data.
6. Do not put compiler binaries into each problem package; they are shared toolchain assets.

**Exit condition:** a fresh browser can download and verify the assets, restart with networking disabled, compile/run, recover from a corrupted or evicted asset and correctly report quota failure.

### Blocker E — Licensing and redistribution must be closed

**Root cause:** the older YoWASP package has conflicting package-level ISC and Apache-2.0 declarations. Component licenses and package metadata are not interchangeable. A wrapper project's license does not automatically license a compiler binary, sysroot or embedded standard-library headers.

**Why it matters:** Limitless must not redistribute compiler assets until the exact package and all bundled components have an auditable license/notice chain.

**Current #1221 improvement:** the Simfeo wrapper/runtime and LLVM toolchain are pinned, and the prototype includes wasi-libc/musl and related notices. It verifies source and asset identities. This is materially better evidence, but the complete license closure still needs independent inspection of the exact shipped assets and generated files.

**Possible solutions:**
1. Audit the exact source revisions, submodules, binary provenance, package manifests and every embedded component notice.
2. Preserve all required license texts and notices in the repository and in the distributed asset package.
3. Verify that the built binaries correspond to the pinned sources and build recipes.
4. Obtain authoritative clarification or legal review where metadata conflicts remain.
5. Prefer a candidate with a complete, internally consistent license chain if two candidates meet the same technical requirements.

**Exit condition:** an independent verifier can trace every redistributed asset to source and applicable license/notice text, with no unresolved material conflict.

### Blocker F — Real-device storage and performance validation

**Root cause:** headless CI can validate browser behavior, but it cannot establish how persistent storage behaves across actual browsers, devices, browser profiles, low-memory conditions and quota pressure.

**Why it matters:** compiler assets are large. A runtime that passes CI but is evicted, repeatedly redownloaded or causes a low-memory device to crash does not provide a dependable offline experience.

**Possible solutions:**
1. Test supported desktop browsers with persistent storage granted and denied.
2. Test cold download, browser restart, offline restart, cache eviction and quota exhaustion.
3. Test on at least one constrained-memory device and record compile time and peak memory.
4. Keep learner drafts/custom tests in their existing durable store and make compiler cache safely re-downloadable.
5. Display clear storage status and recovery actions without implying that browser storage is guaranteed forever.

**Exit condition:** supported-device matrix, storage behavior and recovery paths are documented from real-browser evidence.

### Blocker G — Production integration and user interface are not finished

**Root cause:** the current compiler prototype is isolated. It is not registered as a production execution provider and does not complete the learner-facing Codeforces workflow. The stress engine and counterexample persistence APIs do not themselves create a usable workbench.

**Why it matters:** a passing prototype page does not let learners solve Codeforces problems in the production workspace.

**Possible solutions:**
1. Register the validated local runtime behind the existing execution-provider boundary.
2. Keep the existing editor, problem page, custom-test store and draft persistence.
3. Add a clear local execution selector/status and first-run compiler download flow.
4. Build the candidate/reference/generator stress panel using the merged stress engine.
5. Add a one-click “save mismatch as custom test” action using the merged persistence API.
6. Keep official submission separate from local execution; no local pass should mark the problem solved.
7. Keep any remote provider opt-in and one-off; never silently send code or stress cases remotely.

**Exit condition:** a learner can solve a cached problem, compile and run locally, run candidate/reference stress tests, save/replay a mismatch and preserve all work after an offline restart.

---

## 7. Product features obstructed by each blocker

| Product capability | What is already available | What blocks completion | User-visible consequence |
|---|---|---|---|
| Offline compile | Isolated compiler prototypes | Compatibility, compiler memory, license, cache integration | Learner cannot yet rely on local C++ compilation in the production workspace |
| Run sample tests | Existing problem samples/custom-test model | Validated local provider | Cannot run arbitrary C++ against tests offline |
| Run custom tests | Existing IndexedDB store and test flow | Local compile/run provider integration | Tests can be stored but not reliably executed offline as C++ |
| Candidate/reference testing | Stress engine orchestration | Two locally executable C++ programs | Differential testing cannot yet run end-to-end |
| Random stress testing | Seeded generators and comparison engine | Safe local execution provider | Generator/engine groundwork exists, but no complete C++ stress experience |
| Mismatch capture | Stress engine result structure | End-to-end runtime/UI | Cannot produce real mismatches until programs execute |
| Save/replay counterexample | Persistence API merged | Learner-facing stress UI and provider | API is present but dormant |
| Offline session continuity | Existing local drafts and custom tests | Toolchain cache and integrated runtime | Source/tests can persist, but compiler availability is not guaranteed offline |
| Official Codeforces submission | Existing online flow | Internet/Codeforces service | Offline local success cannot submit or receive official verdict |
| PBDS/GNU extensions | Potential optional remote route | Local compiler does not support PBDS | Some advanced GNU-specific solutions may need online execution |

The most important product insight is that **problem browsing, code editing, draft persistence, custom-test storage, generators, differential orchestration and mismatch persistence are not all waiting on GNU++17**. The compiler/runtime blocks the execution-dependent portion. The UI and integration work can proceed in parallel, provided it is not presented as a finished offline compiler experience.

---

## 8. Prioritized solution plan

### Phase 0 — Freeze the architecture and reuse existing work

**Do now**
- Keep the current provider-independent execution boundary.
- Keep the existing editor and `customTests` IndexedDB store.
- Keep the merged stress engine and generator templates.
- Treat #1221 as the current isolated compiler candidate for validation.
- Keep #1059 as historical/reference work; do not wholesale rebase it.
- Do not add another compiler framework, editor, provider registry, database or hosted service.

**Complete when:** the team is working against one provider contract and one compiler candidate, with the other audits retained as evidence rather than parallel implementations.

### Phase 1 — Prove GNU++17 compatibility

**Priority: highest**
1. Pin the exact #1221 head and exact compiler assets.
2. Run the entire shared corpus against native GCC and the browser compiler.
3. Test common headers and APIs, including the full `bits/stdc++.h` surface required by the corpus.
4. Add missing high-frequency standard-library support only where the current compiler/runtime can support it cleanly.
5. Record PBDS and other GNU-specific exclusions explicitly.

**Complete when:** all required Core fixtures pass compile and run in Chromium with outputs matching native GCC.

### Phase 2 — Prove resource safety

1. Inspect compiler WASM memory declarations.
2. Rebuild or otherwise constrain compiler memory to a realistic supported-device ceiling.
3. Keep the guest memory ceiling separate.
4. Enforce full-operation timeout from before Worker startup/download through compile and run.
5. Enforce output caps before allocation/decoding/postMessage.
6. Exercise pathological compile inputs, infinite loops, memory exhaustion, output flooding, filesystem escape attempts and cancellation.

**Complete when:** the provider satisfies the hard resource contract under adversarial browser tests, not merely by declaring capabilities.

### Phase 3 — Prove offline delivery and legal closure

1. Pin every asset and verify SHA-256.
2. Confirm each static asset fits Cloudflare's per-file limit and the complete deploy package is within deployment limits.
3. Integrate with the existing offline downloads/service-worker architecture.
4. Test first download, interrupted download, cold offline restart, corruption, eviction and quota failure.
5. Complete the exact component-level license and notice audit.

**Complete when:** the runtime is legally redistributable and can be installed once, verified, and used after networking is disabled.

### Phase 4 — Integrate the provider

1. Implement the local provider behind the existing execution-provider boundary.
2. Pass the merged stress engine's time, memory, output and cancellation budgets into the runtime.
3. Ensure local results carry local-provider provenance and never masquerade as Codeforces verdicts.
4. Keep remote fallback explicit and user initiated.
5. Preserve the existing editor, drafts, custom tests and problem package format.

**Complete when:** normal sample/custom-test execution works in the production workspace without a second editor or storage model.

### Phase 5 — Deliver the learner-facing stress workbench

The workbench should make the intended action direct:

- Candidate solution editor (reuse the existing editor).
- Reference solution editor or saved reference.
- Generator template selection and bounded parameters.
- Seed and iteration controls.
- Start/stop controls and visible execution progress.
- First mismatch with exact input, expected output and actual output.
- Replay and save-as-custom-test actions.
- Clear distinction between compile error, runtime error, timeout, resource limit and mismatch.
- Reproducible seed and iteration metadata.

Do not expose the architecture audit as a learner-facing explanation page. Keep technical details in developer documentation; the learner should get a working tool.

**Complete when:** a learner can reproduce a failing case after reload and continue solving offline.

---

## 9. Exact acceptance checklist

### Compiler and compatibility
- [ ] Exact compiler/runtime versions and asset digests pinned.
- [ ] Full required native GNU++17 corpus passes in browser.
- [ ] `bits/stdc++.h` shim covers all required headers.
- [ ] Common containers, algorithms, streams, numeric utilities and templates pass.
- [ ] Unsupported GNU extensions are explicitly classified.
- [ ] Native GCC output and browser output match for all required fixtures.

### Resource safety
- [ ] Compiler memory maximum is verified and suitable for target devices.
- [ ] Guest memory maximum is independently enforced.
- [ ] Outer timeout includes download, initialization, compilation and execution.
- [ ] Worker termination works on timeout and cancellation.
- [ ] Output is capped before every buffer append, decode and message.
- [ ] Filesystem writes are confined and bounded.
- [ ] Stress engine budgets are passed through and enforced.
- [ ] Adversarial cases cannot hang the UI or silently exceed budgets.

### Offline delivery
- [ ] All required assets are same-origin, version-pinned and SHA-256 verified.
- [ ] Each deployed static asset satisfies Cloudflare per-file constraints.
- [ ] First-use download progress and readiness state are visible.
- [ ] Cold offline restart compiles and runs.
- [ ] Interrupted downloads recover.
- [ ] Corrupted and evicted assets are detected and repaired.
- [ ] Quota failure does not falsely report offline readiness.
- [ ] Compiler cache cleanup cannot delete drafts, custom tests or progress.

### Licensing
- [ ] Exact source revisions and submodules recorded.
- [ ] Binary provenance/build recipe recorded.
- [ ] Every embedded component license identified.
- [ ] Required license texts and notices included in distribution.
- [ ] Conflicting package metadata resolved or legally reviewed.
- [ ] Independent verifier signs off on the exact shipped asset set.

### Product integration
- [ ] Local provider registered behind the existing provider boundary.
- [ ] Existing editor and custom-test store reused.
- [ ] Sample and learner-authored tests run locally.
- [ ] Candidate and reference solutions run locally.
- [ ] Stress testing works without a network request.
- [ ] Mismatches save and replay through existing custom tests.
- [ ] Local results are not labelled as official verdicts.
- [ ] Remote execution is opt-in and never a silent stress fallback.
- [ ] Offline problem solving survives reload/restart.

### Release
- [ ] Exact-head P6 and relevant browser workflows pass.
- [ ] Independent verifier inspects implementation, source pins, licenses and test evidence.
- [ ] Real-browser/device storage and performance acceptance is recorded.
- [ ] Production static asset and route smoke passes after an authorized release.
- [ ] No paid infrastructure or new hosted service is provisioned.

---

## 10. Current PR and issue map

| Reference | Purpose | Current interpretation |
|---|---|---|
| [Issue #1057](https://github.com/guiltythreee/Limitless/issues/1057) | Main hybrid execution-engine tracking issue | Canonical architecture/acceptance owner |
| [PR #1059](https://github.com/guiltythreee/Limitless/pull/1059) | Earlier YoWASP/Clang prototype | Historical/stale candidate; do not wholesale synchronize |
| [PR #1135](https://github.com/guiltythreee/Limitless/pull/1135) | Provider-independent execution routing | Merged; production boundary exists |
| [PR #1197](https://github.com/guiltythreee/Limitless/pull/1197) | Differential stress engine and structured generators | Merged |
| [PR #1210](https://github.com/guiltythreee/Limitless/pull/1210) | Counterexample persistence/replay | Merged; API is present, UI/runtime integration remains |
| [PR #1221](https://github.com/guiltythreee/Limitless/pull/1221) | Simfeo / pinned Clang 23 browser-local GNU++17 prototype | Draft; exact-head validation and release gates must be checked |
| [PR #1224](https://github.com/guiltythreee/Limitless/pull/1224) | Compare YoWASP Clang 21 and 22 | Open CI research; recorded matrix results pending at the captured checkpoint |
| [Issue #1190](https://github.com/guiltythreee/Limitless/issues/1190) | Unsubmitted problem queue and submission state | Product workflow |
| [Issue #1191](https://github.com/guiltythreee/Limitless/issues/1191) | Durable drafts and offline synchronization | Product persistence |
| [Issue #1192](https://github.com/guiltythreee/Limitless/issues/1192) | Testing workbench and stress testing | Product stress UI |
| [Issue #1193](https://github.com/guiltythreee/Limitless/issues/1193) | Verdict-aware learning analytics | Depends on trustworthy official verdict state |
| [Issue #1194](https://github.com/guiltythreee/Limitless/issues/1194) | Integrated offline-to-online problem-solving | Parent product experience |

PR statuses and CI are time-sensitive. Recheck the exact head and latest workflow results before acting; this document records the evidence visible during the 22 December 2026 audit and is not a live CI dashboard.

---

## 11. Decisions and constraints that must not be lost

1. **Offline-first execution:** browser WASM is the local execution path; Judge0 is optional online execution only.
2. **No silent network fallback:** never send source code, reference code or stress inputs remotely without explicit learner action.
3. **No remote stress loop:** repeated differential stress runs must use a local provider.
4. **One architecture:** reuse the existing provider boundary, editor, IndexedDB custom tests, offline package/service-worker path and stress engine.
5. **No false verdicts:** local output is not an official Codeforces verdict.
6. **No new paid infrastructure:** no hosted compiler or paid service without explicit approval.
7. **No Copilot dependency:** the repository owner has no Copilot subscription or Copilot-enabled capabilities.
8. **Protect learner data:** compiler cache lifecycle must be separate from drafts, tests, annotations and progress.
9. **No premature production integration:** prototypes remain isolated until compatibility, resource, offline, legal and independent-verification gates pass.
10. **Evidence over claims:** a green structural workflow or one successful sample is not proof of GNU++17 compatibility or sandbox safety.

---

## 12. Recommended immediate next action

Do not start another general compiler search.

**First, inspect the latest exact head and CI of PR #1221.** Then close the single largest technical unknown: the 4 GiB compiler-WASM memory maximum. Determine whether the pinned Clang 23 toolchain can be rebuilt with a realistic cap while still compiling the full native-GCC GNU++17 corpus. In parallel, verify the full component license closure and low-memory browser behavior.

If the compiler cap can be reduced and the corpus passes, continue with the same candidate and wire it into the existing provider boundary. If it cannot, test one narrowly selected alternative against the same corpus and resource contract—not a new open-ended candidate search.

**Bottom line:** the stress engine, generators, counterexample persistence, offline problem library and provider architecture already exist. The central missing piece is a production-safe, redistributable, cached browser-local C++ compiler/runtime. GNU++17 compatibility is one measurable part of that job, not the entire reason the project is unfinished.
