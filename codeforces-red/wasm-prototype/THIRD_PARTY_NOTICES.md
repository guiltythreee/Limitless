# Third-party notices

This isolated prototype reuses small portions of the following MIT-licensed projects:

- `devtoolry/clang-in-browser@72242786a4623fcef4896abcb8f5fcba872f2307` — worker architecture, WASI host and C++ exception stub. The pinned repository's `LICENSE` grants MIT rights; the adapted source files are `src/clang-worker.mjs`, `src/wasi-host.mjs` and `assets/eh.cpp`: https://github.com/devtoolry/clang-in-browser/tree/72242786a4623fcef4896abcb8f5fcba872f2307
- `devtoolry/tiny-wasi-host` — the WASI host's original standalone project. Its `LICENSE` grants MIT rights: https://github.com/devtoolry/tiny-wasi-host

The pinned `@yowasp/clang@22.0.0-git20542-10` npm package metadata declares ISC, while the archived YoWASP/clang source repository declares Apache-2.0. The bundle contains LLVM components under Apache-2.0 WITH LLVM-exception. This metadata/source-license discrepancy and the full sysroot notices remain unresolved; production redistribution is blocked until the exact npm tarball's license files and all bundled notices are audited. Package metadata: https://www.npmjs.com/package/@yowasp/clang. Source repository: https://github.com/YoWASP/clang.

The CI asset-preparation step verifies the pinned tarball's SHA-512 integrity before extracting runtime files. That integrity check establishes artifact identity, not license clearance.
