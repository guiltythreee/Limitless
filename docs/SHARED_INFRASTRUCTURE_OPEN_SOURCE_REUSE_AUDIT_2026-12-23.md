# Shared infrastructure: open-source reuse audit

**Audit date:** 23 December 2026  
**Repository baseline:** `main` at `63af4b792333b9744e3643d95145289716bdc8b4`  
**Purpose:** identify open-source components that can strengthen shared Limitless infrastructure without introducing duplicate runtimes, storage owners, or broad migrations.

## Executive decision

**Reuse the infrastructure already in main; add no new site-wide framework or dependency in this audit.** Limitless spans static/vanilla pages, React/Next exports, feature-scoped workers, and local-first readers. The existing `tooling/integrations/registry.json` is the canonical open-source integration inventory and is validated by `python tooling/integrations/validate_registry.py`; extend that registry rather than creating a second one. A library should be adopted only for a demonstrated gap in a specific owner, with an exact version, licence record, bundle/deployment review, and owner-specific acceptance tests.

This is a source/reuse audit, not a claim that every candidate has been integrated or runtime-tested in Limitless.

## Existing infrastructure to extend

| Capability | Existing owner | Reuse decision |
|---|---|---|
| PDF reading and editing | PDF.js, shared PDF loader, locally pinned `pdf-lib@1.17.1` asset | Keep; no CDN loader or second PDF library |
| EPUB reading and parsing | Existing Bookkeys parser contract, local EPUB.js and JSZip assets, Lectern CFI layer | Keep and share parser contracts; do not create a second EPUB parser |
| Learning player | `shared/learning-player/` contracts, runtime, state, keyboard handling and `PlayerShell` | Extend through course-owned adapters; do not replace course grading/persistence |
| Offline application availability | Feature-scoped service workers and reviewed asset manifests | Keep workers scoped; no global cache or global worker |
| Browser persistence | Existing IndexedDB/localStorage owners and storage-health contracts | Preserve schemas, transaction boundaries and local-only data rules |
| Browser acceptance | Existing Node tests and Playwright audits/workflows | Extend owning suites; do not add a parallel test runner |
| Static publication | Existing source-SHA freshness gates, isolated staging and Cloudflare release smoke | Keep the protected publication pipeline |

## Open-source candidates

### Adopt/reuse now

1. **PDF.js — Apache-2.0**  
   Repository: https://github.com/mozilla/pdf.js  
   Role: PDF rendering and text/viewport interpretation. It is already part of the reader architecture. Keep it as the reading/rendering owner; do not use it as a replacement for PDF modification.

2. **pdf-lib — MIT**  
   Repository: https://github.com/Hopding/pdf-lib  
   Role: PDF creation/modification, annotation export and page copying. The project already pins `1.17.1`, ships the browser asset locally with its licence, and tests offline export/chapter splitting. Continue using the shared local asset.

3. **EPUB.js — existing locally bundled runtime**  
   Project: https://github.com/futurepress/epub.js  
   Role: EPUB rendering/navigation. Reuse the existing local runtime and Bookkeys parser contract. Keep CFI annotation semantics in Lectern's adapter layer rather than forking the reader engine.

4. **JSZip — existing locally bundled runtime**  
   Project: https://github.com/Stuk/jszip  
   Role: ZIP container handling for EPUB workflows. Reuse the already licensed local runtime where the same module boundary is available; do not add another ZIP library just for consistency.

5. **Playwright — Apache-2.0**  
   Repository: https://github.com/microsoft/playwright  
   Role: real-browser regression, offline/cold-reopen, storage quota, keyboard and deployment smoke acceptance. It is already used by the project. Extend existing audits and workflows.

### Evaluate only when a concrete gap appears

| Candidate | Licence reported by upstream | Potential use | Decision |
|---|---|---|---|
| [Dexie.js](https://github.com/dexie/Dexie.js) | Apache-2.0 | Higher-level IndexedDB API and query ergonomics | Do not migrate existing databases. Consider only for a new isolated store if native IndexedDB complexity is repeatedly causing defects and migration/interoperability costs are justified. |
| [idb](https://github.com/jakearchibald/idb) | ISC | Small promise-based IndexedDB wrapper | Prefer the existing native transaction adapters for current stores. Consider for a new small adapter only if it materially reduces code without changing transaction semantics. |
| [Workbox](https://github.com/GoogleChrome/workbox) | MIT | Service-worker precache/runtime strategies | Defer. Current feature-scoped workers deliberately cache reviewed app assets only. Do not introduce a global worker or broad runtime caching. |
| [fflate](https://github.com/101arrowz/fflate) | MIT | ZIP/DEFLATE operations | No immediate adoption. Current chapter export writes already-compressed PDFs into a simple stored ZIP, and JSZip is already bundled for EPUB. Revisit only if ZIP integrity, compression, or performance requirements outgrow the current code. |
| [Vitest](https://github.com/vitest-dev/vitest) | MIT | Unit/browser test runner | Do not add a second runner where existing Node tests and Playwright workflows cover the owning code. Evaluate only as part of a deliberate test-toolchain consolidation. |

Licence labels above are upstream repository/package metadata as inspected for this audit. Before vendoring or upgrading any dependency, pin the exact release, retain its licence and notices, inspect transitive dependencies, and run the repository's open-source tooling/security validation.

## Explicit non-goals and data boundaries

- Do not move PDFs, EPUBs, annotations, attachments, drafts, progress, account state, or other learner records into Cache Storage or a generic shared datastore.
- Do not add cloud sync implicitly. The explicit Supabase allowlist and feature-owned local-only boundaries remain authoritative.
- Do not create a global service worker, generic offline package database, or second Downloads engine.
- Do not replace the shared learning-player shell, route owners, storage owners, or current static-export pipeline with a new framework.
- Do not alter generated academic exports outside the protected source-SHA freshness workflow.
- Preserve original source PDFs byte-for-byte; generated annotated/exported copies remain separate outputs.
- No forced merges, deployment, release-gate bypass, or unreviewed production change.

## Recommended next engineering slices

1. **Reader runtime registry — implemented in this PR:** added PDF.js 4.10.38, pdf-lib 1.17.1, EPUB.js 0.3.93 and JSZip 3.10.1 to the existing `tooling/integrations/registry.json`, with in-repository version sources, upstream links, licence declarations, ownership boundaries and contract-test references. Updated the validator's explicit integration-ID allowlist and added regression tests for the four version pins. Existing Lectern viewer tests remain the runtime asset-closure authority; this PR does not duplicate them.
2. **Shared browser acceptance contracts — implemented in this PR:** added `shared/browser-acceptance/contracts.mjs` with reusable assertions for offline cache closure, last-known-good cache preservation after a failed versioned update, durable snapshot preservation after a rejected write/restore, and latest-operation-wins async completion. Added Node tests for passing and failing cases, wired the Lectern Playwright offline-app audit through the shared cache-closure assertion, and reused the durable-snapshot assertion in Lectern and Codeforces storage-failure tests. The Lectern and Virtual Contests workflows run/watch the shared suite; the Codeforces practice browser audit also uses the shared cache-closure assertion and its workflow watches the shared path. Product fixtures, storage transactions and service-worker semantics remain feature-owned. Each app-shell release must use a new cache version; activation retires the old cache only after the new worker installs successfully.
3. **Backup/restore compatibility matrix:** document format/version owners and test legacy-to-current round trips, malformed input rejection, partial-write rollback, attachment integrity, and preservation of unrelated records. Keep import transactions in the owning store.
4. **Offline feature capability registry:** describe each feature's app-shell assets, required online services, local data owner, and tested offline interactions. Do not label a feature fully offline if its backend-dependent actions remain online-only.

## Evidence and upstream references

- [Existing open-source integration registry](https://github.com/guiltythreee/Limitless/blob/main/tooling/integrations/registry.json) and [registry validator](https://github.com/guiltythreee/Limitless/blob/main/tooling/integrations/validate_registry.py)
- [Open-source tooling adoption policy](https://github.com/guiltythreee/Limitless/blob/main/docs/OPEN_SOURCE_TOOLING_ADOPTION.md)
- [Limitless project tracker](https://github.com/guiltythreee/Limitless/blob/main/docs/PROJECT_TRACKER.md)
- [Offline downloads platform handoff](https://github.com/guiltythreee/Limitless/blob/main/docs/OFFLINE_DOWNLOADS_PLATFORM_HANDOFF_2026-12-22.md)
- [Resilient experience current-main audit](https://github.com/guiltythreee/Limitless/blob/main/docs/RESILIENT_EXPERIENCE_CURRENT_MAIN_AUDIT_2026-12-17.md)
- [Dexie.js README and package metadata](https://github.com/dexie/Dexie.js)
- [idb repository](https://github.com/jakearchibald/idb)
- [Workbox repository](https://github.com/GoogleChrome/workbox)
- [fflate repository and licence](https://github.com/101arrowz/fflate)
- [Vitest browser/Playwright integration](https://github.com/vitest-dev/vitest/tree/main/packages/browser-playwright)

**Status:** reuse audit plus shared browser-acceptance test infrastructure. The follow-up adds test helpers and CI coverage only; it introduces no application runtime dependency, learner-data migration, storage schema change, deployment configuration change, or generated export.

## Offline application capability inventory

Added `tooling/offline-capabilities/registry.json` as a separate, read-only inventory for offline application behavior. The integration registry remains the source of truth for adopted open-source dependencies; this inventory answers a different question: which application shells are cached, who owns local data, which actions still need a network, and which tests provide evidence.

The five entries cover Lectern, Codeforces practice, Virtual Contests, the Competition workspace and Math Trainer. Each entry points to its feature-owned service worker, any checked-in offline manifest, local-data owner, explicit online-only actions, excluded data and contract tests. Codeforces' shell is declared directly in its service worker rather than a separate JSON manifest, so its registry manifest reference is intentionally null.

Each entry also distinguishes the declared asset source from runtime-discovered dependencies. This matters for Codeforces: its worker has a static shell list, but it also fetches the KaTeX stylesheet and scripts and discovers the font URLs from the stylesheet at install time. A static list alone would understate that cache closure. The registry validator checks each declaration source and tests that this dynamic dependency class remains documented.

The inventory is deliberately not a global cache manifest or a claim that every feature is fully offline. In particular, authentication, Supabase responses, cloud-sync payloads, account refresh and remote content remain network-dependent; user data remains with its existing feature owner. It does not authorize bulk course-content downloads or cross-feature storage.

Validation is performed by `python tooling/offline-capabilities/validate_registry.py` and `python tooling/offline-capabilities/test_registry.py`, now included in the open-source tooling workflow. The validator checks schema, unique IDs, referenced workers/manifests and test-path existence. Browser acceptance remains the authority for whether an advertised offline interaction actually works on a given commit.


## Repeatable adoption workflow for the next offline feature

Use this sequence for every proposed feature. The capability inventory is a record of evidence, not a switch that enables caching.

1. **Define the complete learner task.** Name the interaction that must still work after a cold offline reopen. Separate reading, local practice, local saving and code execution; do not describe the whole feature as offline if only its shell is available.
2. **Classify every asset before touching a worker.** List HTML, JS modules, CSS, fonts, images, dynamically discovered dependencies and third-party assets. Mark each as application/runtime code, academic content, private/account data or remote service response. Only reviewed application/runtime assets may enter an app-shell cache.
3. **Confirm the owner and reuse path.** Identify the existing feature service worker, manifest, cache namespace, IndexedDB/localStorage owner, storage-health adapter and Playwright/Node suites. Reuse those exact boundaries. If the app shell is mixed with academic content, split the source first or defer offline support.
4. **Extend the owning manifest and worker.** Keep same-origin/scope restrictions and explicit allowlists. Include the full runtime dependency closure. Bump the feature cache version when the reviewed asset set changes. Stage a new cache, preserve the last-known-good version on failure, and retire old versions only after successful activation.
5. **Add one descriptive capability entry.** Update `tooling/offline-capabilities/registry.json` with stable ID, owner, worker/manifest source, local-data owner, exact offline actions, network-required actions, excluded data and contract-test paths. This entry is not a global manifest and must not be consumed as a runtime cache list.
6. **Reuse shared acceptance assertions and the owning browser suite.** Assert required asset closure, last-known-good preservation, durable learner-state preservation after rejected writes/restores, and latest-operation-wins behaviour where relevant. Then perform a real cold reopen in a fresh browser context with networking disabled and exercise the promised interaction.
7. **Verify boundaries and release evidence.** Confirm no API/auth/Supabase/cloud-sync response, private learner record, book, PDF/EPUB, lesson, question bank or answer key entered the app cache. Run the owning workflow plus Open-source tooling validation on the exact PR head. Do not claim offline execution or remote backend functionality.

### Minimum evidence required in a PR

- Asset classification and dependency-closure source, including runtime-discovered URLs.
- The feature's existing storage owner and proof that learner data was not moved or copied.
- Exact offline actions and network-required omissions, reflected in the capability registry.
- Cold-offline browser evidence from the actual feature route, not only a mocked Cache API test.
- Failed-update/rollback and storage-failure evidence appropriate to that feature.
- Exact-head workflow links and explicit statement of anything not tested (for example mobile devices or weak-device memory pressure).

**Stop condition:** if the feature cannot separate its app shell from academic content, or cannot demonstrate a complete useful interaction offline, leave it online-only. Do not introduce a new shared runtime, storage layer, worker, or download engine to bypass that limitation.

## Mainline follow-up after backup/restore work

The prior mainline checkpoint was `377c6d7165bcc861df65243180b0f2ae541f0e9a`, after main merged the separately owned Bookkeys source-file ZIP backup (PR #1345) and refreshed backup/restore compatibility matrix (PR #1314). Those changes are confined to Bookkeys backup ownership and its documentation; they do not overlap this audit's 17 shared-infrastructure paths or change the feature-owned worker/cache boundaries recorded here. Main has since advanced to `a3ff9121ccc8c0e536bc2a16f3145bd2d7eb9c79`; this PR has been reconciled against the newer Lectern workflow and the Bookkeys/backup changes, with no overlapping runtime ownership. Exact-head checks are rerunning on this newer base. This is a non-overlap audit, not a claim that the branch was always zero commits behind.
