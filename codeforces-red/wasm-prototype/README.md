# Browser-local C++17 compiler prototype

This is an isolated proof of concept. It is deliberately not linked from the production Codeforces workspace and must not be treated as a user-facing compiler until the gates in issue #1057 pass.

## Prototype

- Clang/LLD compiled to WebAssembly: `@yowasp/clang@22.0.0-git20542-10`.
- Compiler and program run in a dedicated Web Worker.
- Program execution uses a minimal WASI preview1 host with stdin/stdout/stderr, clocks and randomness only. No filesystem or network imports are provided.
- Compile flags: `-std=gnu++17 -O2 -Wall`.
- `<bits/stdc++.h>` is supplied as a compatibility header over the libc++ headers available in the WASI sysroot.
- The worker enforces an output cap and a 256 MiB WASM linear-memory ceiling; the page watchdog terminates an infinite-loop worker.
- The same compatibility manifest used by the native GNU++17 reference runner is executed in the browser.

## Current limitations

- The compiler distribution is fetched from jsDelivr on first use; the exact v22 per-file sizes are not yet measured, and this prototype does not prove offline reload or service-worker caching.
- The compiler package is not self-hosted. Cloudflare's 25 MiB per-static-file limit and exact per-file package sizes must be resolved before production asset delivery.
- The YoWASP source repository is archived. The pinned npm package and its provenance require an independent maintenance/security review.
- WASI libc++ is not GNU libstdc++; the PBDS case is expected to fail locally and must remain remote-only.
- The exception stub aborts on a thrown exception; it does not implement C++ exception unwinding or catch semantics.
- No filesystem, network, threads, interactive stdin, multi-translation-unit linking, or exact Codeforces GCC parity.
- This page is a test harness only; no production editor, drafts, custom-test store, offline package or user progress is touched.

## Running

Serve the repository root over HTTP and open `/codeforces-red/wasm-prototype/`. Press the corpus button. First-run compiler download can take time.

The automated Playwright audit is `tooling/web-quality/audit-codeforces-wasm-prototype.mjs` and runs only on this isolated prototype branch.
