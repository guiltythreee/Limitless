# Codeforces editor accessibility handoff

## Scope

Carry forward the unmerged accessibility work from PR #1239 onto the current mainline without importing its stale branch history.

- Associate the solution editor with the existing execution/privacy disclosure.
- Give the editor panel a programmatic heading.
- Associate all custom-test fields with their existing explanation about local storage and remote execution.
- Give the test-results container an accessible region name.
- Add markup-contract tests for unique IDs and the ARIA relationships.

The existing editor, draft database, custom-test store, execution provider and stress workbench remain unchanged.

## Validation

The contract test is added at `codeforces-red/practice-accessibility.test.mjs`. It has not been run in this implementation pass, in accordance with the instruction to defer testing until the implementation batch is complete.

Browser interaction and screen-reader review remain part of the integrated Phase 5 acceptance.

## Boundaries

This change does not enable local compilation, enable the currently gated stress button, change Judge0 behavior, or claim an official verdict. The local compiler remains isolated in PR #1251 and is not registered as a production provider.

Source carried forward from PR #1239:
- Original branch: `feat/codeforces-editor-accessibility`
- Original head: `34d59550235f5e9e12a1513e6176d2d20fd658ee`
- Current-main base used for this reconciliation: `a8b6599ff31af7e4bd385238119dea7ed65f7f5a`

No production deployment is included.
