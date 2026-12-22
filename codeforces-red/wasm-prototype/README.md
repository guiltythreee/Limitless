# Browser-local C++17 compiler prototype

This is an isolated proof of concept. It is deliberately not linked from the production Codeforces workspace and must not be treated as a user-facing compiler until the gates in issue #1057 pass.

## Prototype

- Clang/LLD compiled to WebAssembly: `@yowasp/clang@22.0.0-git20542-10`.
- Compiler and program run in a dedicated Web Worker.
- Program execution uses a minimal WASI preview1 host with stdin/stdout/stderr, clocks and randomness only. No filesystem or network imports are provided.
- Compile flags: `-std=gnu++17 -O2 -Wall`.
- `<bits/stdc++.h>` is supplied as a compatibility header over the libc++ headers available in the WASI sysroot.
- The worker enforces an output cap and a 256 MiB WASM linear-memory ceiling; the page watchdog terminates an infinite-loop worker.
- The same compatibility manifest used by the native GNU++17 reference runner is executed in the browser: 13 portable cases, one explicitly remote-only GNU PBDS case, and five harness cases (19 checks total), including a generated 100,000-value input and runtime-trap handling.

## Current limitations

- The pinned npm tarball is 27,112,311 bytes (~25.9 MiB). CI verifies its SHA-512 integrity, extracts the six runtime assets, and splits files larger than 20 MiB into chunks below Cloudflare's 25 MiB static-file limit. The browser loads the compiler from Limitless's same-origin static assets; the prototype-scoped service worker verifies per-chunk SHA-256 digests before reassembly and caching. The browser's Cache API used 105,570,777 bytes (~100.7 MiB) in the latest completed browser audit. A full corpus run and offline reload/compile smoke passed on the earlier 11-check version; the expanded 19-check version is being validated now. Persistent storage was not granted in headless CI, so eviction behavior and persistent-storage permission on real devices remain unverified.
- The runtime is staged from the pinned npm tarball into same-origin static assets. The two files exceeding Cloudflare's 25 MiB per-file limit are split into 20 MiB chunks and reassembled by the prototype's service worker. The compiler cache remains separate from the shell cache, and the production Codeforces service worker is unchanged. The measured cache footprint is about 100.7 MiB.
- The prototype page has an explicit **Clear cached compiler** action. It deletes only the separate compiler cache; downloaded Codeforces problem packages and learner drafts are unaffected. The browser audit verifies this cleanup path.
- The YoWASP source repository is archived. The exact pinned source revision's root license and README say Apache-2.0, while its generated npm package manifest says ISC. This conflict is documented in the upstream build inputs and npm listing; license clearance for redistributing the JavaScript bundle remains blocked pending independent resolution. No prototype runtime assets are committed to the production tree.
- WASI libc++ is not GNU libstdc++; the PBDS case is expected to fail locally and must remain remote-only.
- The exception stub aborts on a thrown exception; it does not implement C++ exception unwinding or catch semantics.
- No filesystem, network, threads, interactive stdin, multi-translation-unit linking, or exact Codeforces GCC parity.
- This page is a test harness only; no production editor, drafts, custom-test store, offline package or user progress is touched.

## Running

Serve the repository root over HTTP and open `/codeforces-red/wasm-prototype/`. Press the corpus button. First-run compiler download can take time.

The automated Playwright audit is `tooling/web-quality/audit-codeforces-wasm-prototype.mjs` and runs only on this isolated prototype branch.
