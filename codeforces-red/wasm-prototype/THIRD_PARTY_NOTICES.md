# Third-party notices

This isolated prototype reuses small portions of the following MIT-licensed projects:

- `devtoolry/clang-in-browser` — worker architecture and C++ exception stub: https://github.com/devtoolry/clang-in-browser
- `devtoolry/tiny-wasi-host` — WASI preview1 host implementation: https://github.com/devtoolry/tiny-wasi-host

The compiler toolchain is loaded from `@yowasp/clang@22.0.0-git20542-10`, distributed under ISC and containing LLVM components under Apache-2.0 WITH LLVM-exception. See the package's full license and third-party notices before any production redistribution:
https://www.npmjs.com/package/@yowasp/clang

These notices are not a substitute for a complete license audit of the pinned npm tarball and WASI sysroot.
