# Codeforces WASM compiler compatibility corpus

This is a starter differential corpus for the proposed browser-local C++ toolchain. The cases are stored as source/input/expected-output records in `fixtures.json` so both the local WASM provider and the existing remote Judge0 provider can run the same inputs.

- `portableRequired`: common C++17 patterns that a useful local practice compiler should support.
- `remoteOnly`: GNU-specific features that must remain on the remote provider unless local support is demonstrated.
- `harness`: compile failure, infinite-loop termination and output-flood cases for validating worker isolation.

Run the native GNU++17 reference sanity check with:

```sh
node codeforces-red/wasm-compat/run-native.mjs
```

This confirms the fixtures and expected outputs against the GNU++17 reference compiler available in CI/development. The existing `.github/workflows/open-source-tooling.yml` browser-quality job runs this command for Codeforces changes. It does **not** validate the WASM compiler. The next prototype step must run these same fixtures through the pinned WASM engine and compare supported outputs with Judge0.

A local sample pass is never an official Codeforces verdict. Unsupported compiler features must be reported distinctly from wrong answers; never silently transmit source to the remote provider after a local failure.
