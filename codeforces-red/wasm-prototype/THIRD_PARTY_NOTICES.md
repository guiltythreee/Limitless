# Third-party notices

This isolated prototype reuses small portions of the following MIT-licensed projects:

- `devtoolry/clang-in-browser@72242786a4623fcef4896abcb8f5fcba872f2307` — worker architecture, WASI host and C++ exception stub. Adapted files: `src/clang-worker.mjs`, `src/wasi-host.mjs` and `assets/eh.cpp`.
- `devtoolry/tiny-wasi-host@b31a831b1271940d58f25a7b5ea8cb639c5bfca7` — original standalone WASI host. Both projects use the MIT text in [licenses/devtoolry-MIT.txt](licenses/devtoolry-MIT.txt).

## Compiler package and embedded JavaScript

- `@yowasp/clang@22.0.0-git20542-10` is pinned by npm integrity and SHA-256. Its package metadata declares **ISC**, while its README and source-root `LICENSE.txt` claim **Apache-2.0**. Both texts are retained in this directory. This upstream packaging discrepancy remains unresolved; this inventory does not make a legal determination.
- The generated `gen/bundle.js` embeds `@yowasp/runtime@11.0.67` (ISC) and its `nanotar@0.2.1` dependency (MIT). Their full texts are in [licenses/runtime-ISC.txt](licenses/runtime-ISC.txt) and [licenses/nanotar-MIT.txt](licenses/nanotar-MIT.txt).

## Compiler and WASI components

- LLVM/Clang/LLD source revision `97196c8eeb1d495fa43bb8af2fb26af5ef5b89fb`: Apache-2.0 WITH LLVM-exception.
- WASI libc source revision `ac020b86fd44bafe60aa4fa12f407d16e3731329`: Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT; the bundled musl-fts component is BSD-3-Clause.
- WASI SDK 24.0 source revision `d2bea01edcc46f731156a817f710cdd9fc9c1c19` and compiler-rt: Apache-2.0 WITH LLVM-exception.
- The common WASI libc notices from revision `b9ef79d7dbd47c6c5bafdae760823467c2f60b70` are retained in the pinned upstream inventory as byte-identical to the corresponding notices for the compiler's WASI libc revision.

The complete license texts and notices are vendored under [licenses/](licenses/). The pinned `llvm-resources.tar` does not contain standalone notice files; CI verifies the separate, hash-pinned notices against the upstream WASM-OJ inventory. [LICENSE_INVENTORY.json](LICENSE_INVENTORY.json) records source revisions, package hashes and license-file hashes. The asset-preparation CI verifies those hashes, checks the exact npm tarball SHA-256, inventories license-like files inside `llvm-resources.tar`, and emits `runtime/license-audit.json` as a workflow artifact.

**Production redistribution remains blocked pending resolution of the ISC-versus-Apache package metadata discrepancy and owner/legal review.** The compiler assets are fetched only by the isolated prototype workflow; they are not committed to production static assets.
