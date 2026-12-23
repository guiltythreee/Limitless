# Shared optional-offline capability platform

## Purpose

Provide one extension contract for adding optional offline availability to Limitless features without creating a second content store, service worker, or feature-specific download framework.

## Ownership boundary

- The shared registry owns stable capability descriptors and adapter discovery.
- The shared manager coordinates install, verify, activate, rollback, refresh and removal states.
- A feature adapter owns its resources, storage format, service-worker scope, cache names, IndexedDB transactions, quota policy and user data.
- Existing feature data remains in its existing store. The shared layer does not copy learner records or book/problem content into a new database.
- A capability declares the operations that are actually usable offline (for example `read`, `practice`, `execute`); it must not imply that sync, official judging or remote APIs work offline.

## Adapter contract

A registered descriptor contains:

- `id`: stable lowercase identifier.
- `version`: feature package version.
- `title`: user-facing feature name.
- `optional`: whether installation is user-initiated (defaults to true).
- `capabilities`: explicit offline operations.
- `dependencies`: other registered offline capabilities that must be installed at their declared versions.
- `metadata`: non-authoritative display/integration metadata.

Each adapter implements:

- `getInstalled({ descriptor })` — return the active installation record or `null`.
- `install({ descriptor, previous, signal, onProgress })` — stage a candidate without mutating the active installation.
- `verify({ descriptor, candidate })` — return exactly `true` only when the candidate is complete and integrity-checked.
- `activate({ descriptor, candidate, previous })` — atomically switch to the verified candidate and return its installed record.
- `rollback({ descriptor, previous, candidate, error })` — restore the previous active installation after a failed activation.
- `remove({ descriptor })` — remove only resources owned by this capability.

The shared manager serializes install, refresh and removal operations per capability, passes cancellation signals to adapters, and exposes `not-installed`, `downloading`, `verifying`, `activating`, `available`, `update-available`, `removing` and `error` states. It never deletes an existing version before the replacement is verified.

## Explicit non-goals

This first foundation does not replace existing service workers, merge their cache scopes, standardize all storage engines, automatically download course content, or enable offline execution. It provides a common lifecycle and extension contract. Existing Lectern and Codeforces adapters can be added incrementally after their current ownership and acceptance tests are mapped.

## Reuse decision

**Decision: Borrow existing feature-owned offline implementations and shared browser-acceptance contracts; Build only the missing coordinator/registry.** Codeforces already owns problem packages, drafts and a scoped worker in `codeforces-red/codeforces-offline.js` and `codeforces-red/codeforces-offline-sw.js`. Lectern owns reader assets and local book/annotation stores through its scoped offline shell and existing IndexedDB modules. PR #1280 separately proposes shared browser-acceptance contracts for cache closure, last-known-good cache preservation, durable snapshots and latest-operation-wins behaviour; this PR does not depend on or duplicate those browser-specific assertions. None of those implementations is a cross-feature registration/install lifecycle. The new coordinator deliberately delegates resource and storage details to feature adapters rather than replacing those implementations.

No external dependency is needed: this layer uses standard JavaScript and Node's existing test runner. No new datastore, dependency, service worker, hosted service, or production route is introduced.

## Verified resource-package adapter

`shared/offline/resource-package-adapter.mjs` is the first reusable adapter over feature-owned storage. It implements the capability adapter contract while delegating all persistence and atomic activation to an injected storage driver.

- The feature supplies a trusted, versioned manifest with relative resource paths, URLs, exact byte lengths and SHA-256 digests.
- Downloads are sequential, cancellable and report aggregate progress. Default limits are 64 MiB per resource and 256 MiB per package; features may lower or raise them explicitly.
- The adapter rejects unsafe/duplicate paths, version mismatches, failed HTTP responses, byte-count mismatches and digest mismatches.
- Each resource is hashed before being staged and re-read/re-hashed during the manager's verification phase. Only then can the storage driver atomically activate the candidate.
- Partial staging is discarded on download/verification errors. The storage driver owns quota handling, persistence, atomic swap and restoration of the previous version.
- This adapter does not choose a cache, create a service worker, create a shared database, sign manifests or treat remote endpoints as offline-capable. The application must supply an authenticated/trusted manifest source and a feature-specific storage driver.
- Six tests cover package download/progress, digest failure cleanup, unsafe/duplicate paths, version/size limits, HTTP/size failures, manager integration and cancellation.


### Download boundary hardening

- Resource URLs must be absolute HTTPS URLs and cannot embed credentials.
- Response bodies are consumed as streams where supported. The adapter stops and cancels a stream as soon as it exceeds the manifest-declared resource length or configured per-resource ceiling, instead of buffering an unbounded response before checking it.
- Added tests for oversized streamed responses, stream cancellation and rejected URL forms. Feature-specific manifest authenticity remains the responsibility of the application that supplies `getManifest`; the digest values are only trustworthy when that manifest source is trusted.
