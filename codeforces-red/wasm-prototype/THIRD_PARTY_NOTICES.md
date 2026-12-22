# Third-party notices — isolated Codeforces WASM prototype

This prototype vendors the runtime source files listed in `LICENSE_INVENTORY.json` from **simfeo/CppPlaygroundSelfHosted** at commit `0f052b37a5735a2f250e4bf0598331125bb50b1f`. Those source files are licensed under MIT; the complete upstream text is in [licenses/Simfeo-MIT.txt](licenses/Simfeo-MIT.txt).

The prebuilt compiler and sysroot assets are built by that pinned upstream revision from the following toolchain components:

- **LLVM / Clang / LLD 23.1.1** — Apache License 2.0 with LLVM exceptions. Full text: [licenses/LLVM-LICENSE.TXT](licenses/LLVM-LICENSE.TXT).
- **wasi-sdk 33.0** — Apache License 2.0 with LLVM exceptions. Full text: [licenses/WASI-APACHE2-LLVM-EXCEPTION.txt](licenses/WASI-APACHE2-LLVM-EXCEPTION.txt).
- **wasi-libc** at submodule commit `161b3195fc2558d2b1ba3eb9ffae3b2b47407623` — see [licenses/WASI-LIBC-LICENSE.txt](licenses/WASI-LIBC-LICENSE.txt), [licenses/WASI-LIBC-LICENSE-APACHE.txt](licenses/WASI-LIBC-LICENSE-APACHE.txt), and [licenses/WASI-LIBC-LICENSE-MIT.txt](licenses/WASI-LIBC-LICENSE-MIT.txt).
  - musl — MIT; [licenses/MUSL-COPYRIGHT.txt](licenses/MUSL-COPYRIGHT.txt).
  - musl-fts — BSD 3-Clause; [licenses/MUSL-FTS-COPYING.txt](licenses/MUSL-FTS-COPYING.txt) and [licenses/MUSL-FTS-NOTICE.md](licenses/MUSL-FTS-NOTICE.md).
  - cloudlibc — BSD 2-Clause; [licenses/CLOUDLIBC-LICENSE.txt](licenses/CLOUDLIBC-LICENSE.txt).
  - dlmalloc — CC0 1.0; [licenses/DLMALLOC-CC0-NOTICE.txt](licenses/DLMALLOC-CC0-NOTICE.txt).
  - emmalloc — MIT and University of Illinois/NCSA; [licenses/EMSCRIPTEN-MIT-NCSA-LICENSE.txt](licenses/EMSCRIPTEN-MIT-NCSA-LICENSE.txt).

The wasi-sdk tag `wasi-sdk-33` points to the wasi-libc submodule commit recorded above. The LLVM and wasi-sdk versions and all upstream Git blob identifiers are pinned in `LICENSE_INVENTORY.json`. The build script verifies the copied license texts and unchanged vendored source files against their Git blob SHA-1 identifiers before staging compiler assets.

This prototype does **not** copy Ace, Tree-sitter, `memfs.c`, or `stb_sprintf.h`; those components are not part of this runtime bundle. The runtime uses the Simfeo JavaScript in-memory filesystem implementation.

No third-party compiler CDN is used by the browser. CI fetches the three pinned binary assets at build time, verifies their upstream Git blob identifiers, computes SHA-256 digests, and stages them as same-origin Limitless static assets. The isolated service worker verifies and caches those assets for offline use.
