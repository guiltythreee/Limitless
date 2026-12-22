# Codeforces editor accessibility handoff

## Scope

The existing Codeforces workspace retains its editor, custom-test storage and online execution controls. This change associates the editor and custom-test fields with their existing explanations and gives the results area an accessible name.

## Validation

Run `node --test codeforces-red/practice-accessibility.test.mjs`. The two checks cover markup references and existing control identifiers. Browser interaction was not verified for this change.

## Remaining work

The requested browser-local C++ compiler integration, execution orchestration and full acceptance testing remain unimplemented in this change. A qualified specialist must own the execution infrastructure and independently validate it before any production release. No local compilation or offline execution is claimed.

Base: `d0ec17ad15afb74327b088175d12b98e89cc6e39`. Branch: `feat/codeforces-editor-accessibility`. No production deployment was performed.
