# Local C++17 WASM compiler

The learner workspace uses these files through `../codeforces-local-compiler.js`: an explicit one-time download, then on-device runs and stress tests. Deployment fetches the pinned binaries with `prepare-runtime-assets.mjs`. The "isolated prototype" notes below describe the standalone lab page, which is not published.

## Original lab page

**Status: prototype only.** This route is excluded from production static exports. It is not linked from the learner Codeforces workspace, does not register a production execution provider, and is not a substitute for official Codeforces judging.

## Pinned runtime

- Upstream source: [simfeo/CppPlaygroundSelfHosted](https://github.com/simfeo/CppPlaygroundSelfHosted/tree/0f052b37a5735a2f250e4bf0598331125bb50b1f), commit `0f052b37a5735a2f250e4bf0598331125bb50b1f`.
- Compiler/linker: Clang and LLD 23.1.1 (LLVM commit `6dfe1677ab8dffbc6ec13d53a1e0215d75147689`).
- Target sysroot: wasi-sdk 33.0 (SDK commit `c10c0507deb3e5aad506f1f9f32084e49a21834b`); wasi-libc submodule commit `161b3195fc2558d2b1ba3eb9ffae3b2b47407623`.
- Language mode: explicit `-std=gnu++17`, single-threaded WASI.
- Unmodified vendored source files and all license texts are hash-checked; the adapted worker/WASI host record their upstream blob IDs and are checked for required hardening markers. The 3 binary assets are fetched only during CI preparation, verified against their upstream Git blob SHA-1 values, and staged as same-origin assets. The browser makes no request to a third-party host.
- Expected compressed runtime download: approximately **42.5 MiB**. The generated manifest records exact byte counts and SHA-256 values; CI rejects unexpected size drift.

## Isolation and resource limits

- Compilation and execution happen in a dedicated classic Worker.
- The prototype page can terminate the worker on cancellation or timeout; the wrapper creates a fresh worker for the next run.
- The linked guest program is capped at **256 MiB** of WebAssembly memory. The compiler and linker WASM modules are patched in-memory before compilation so their declared linear-memory maximum cannot exceed **1 GiB**; modules with an incompatible memory layout fail closed.
- Each project is limited to **32 user files / 16 C/C++ translation units**, **256 KiB per file**, **1 MiB total UTF-8 source**, **1 MiB standard input**, and safe relative paths. Compilation has a **120 second** watchdog; guest execution has a **10 second** watchdog. Combined stdout/stderr is capped per run (maximum hard cap: **200,000 bytes**) before UTF-8 decoding; exceeding the cap aborts the WASI run and returns an explicit output-limit result. Compiler diagnostics have a separate **1 MiB** byte cap before decoding.
- The WASI filesystem is in-memory. Guest writes are confined to `/work`, capped at **8 MiB per file / 16 MiB total** and **256** created entries. Clang/LLD writes are separately confined to `/work`, `/tmp`, and the private `/opt` shim directory, with a cumulative per-build budget of **64 MiB per file / 128 MiB total / 512** created entries across all compiler and linker processes. The compiler sysroot is read-only. No host filesystem, browser storage, or network imports are exposed to the C++ program.
- Threads are disabled; SharedArrayBuffer and cross-origin isolation are not required.

## Offline asset lifecycle

1. `node codeforces-red/wasm-prototype/prepare-runtime-assets.mjs` downloads the three exact pinned assets, verifies their Git blob identifiers, computes SHA-256, and writes `runtime/asset-manifest.json` plus static-safe chunks.
2. The page registers a service worker scoped only to `/codeforces-red/wasm-prototype/`.
3. The worker assembles and integrity-checks each same-origin asset, caches the chunks, and serves verified bytes offline.
4. Offline readiness is true only when every chunk is present and valid. Cache eviction or quota failure disables offline execution; reconnecting allows repair.
5. Clear cached compiler removes only the prototype compiler cache. It does not touch Codeforces problem downloads or drafts.

The runtime is approximately 42.5 MiB; all three assets are below the static single-file limit, but the chunk manifest remains generic and integrity-checked.

## Compatibility contract

- The target is the complete C++17 standard-library header surface supplied by the pinned wasi-sdk libc++ sysroot, not a hand-picked competitive-programming subset. The virtual `bits/stdc++.h` shim includes the complete C++17 standard header inventory (88 headers, including the C compatibility headers).
- Standard-library implementations are provided by the actual libc++ headers and libraries in the pinned sysroot. The shim only aggregates headers; it does not emulate or replace containers, algorithms, allocators, iterators, streams, strings, numerics, or other library facilities.
- The shared GNU++17 corpus in `../wasm-compat/fixtures.json` is first validated against native `g++ -std=gnu++17`, then against this browser runtime. It includes ordered `std::map`, hashed `std::unordered_map`, associative-container operations, common C++17 library facilities, and an all-header inclusion fixture covering `charconv`, `filesystem`, `execution`, threading headers, deprecated C++17 headers, and the C compatibility headers.
- The runtime remains a WASI target. Header availability does not imply that host-dependent facilities are fully operational: threads and synchronization are disabled, filesystem operations are limited to the in-memory WASI filesystem, and platform APIs absent from WASI remain unavailable. These are target-platform constraints, not missing STL container implementations.
- GNU language extensions such as `__int128` and common compiler builtins have dedicated fixtures. PBDS order-statistics trees (`ordered_set`) work through a local stand-in header in `clang-worker.mjs`; other libstdc++ extensions (rope, PBDS hash tables, `_Find_first`) do not.
- The compatibility corpus is a gate, not proof by declaration: native GNU++17 and browser/WASI execution must both pass before compatibility is claimed. The current expanded fixtures have not yet been run.
- The prototype acceptance suite covers single- and multi-file GNU++17 compilation, stdin/stdout, compile errors, runtime traps, compile/execution watchdogs, cancellation, compiler/guest memory ceilings, output caps, source/project/path limits, stream and positioned filesystem writes (`write`, `pwrite`, `ftruncate`), directory-entry limits and WASI mkdir semantics, read-only sysroot enforcement, offline restart, cache corruption recovery, cache eviction and storage-quota failure.

## Run locally

From the repository root:

```sh
node codeforces-red/wasm-prototype/prepare-runtime-assets.mjs
node codeforces-red/wasm-compat/run-native.mjs
node tooling/web-quality/audit-codeforces-wasm-prototype.mjs
```

Serve the repository root on port 4173 first, for example:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

The browser audit uses Playwright Chromium from `tooling/web-quality`.

## License

See [LICENSE_INVENTORY.json](LICENSE_INVENTORY.json) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Full license texts are in `licenses/`. The runtime asset build verifies pinned license and source-file Git blob identifiers before generating assets.
