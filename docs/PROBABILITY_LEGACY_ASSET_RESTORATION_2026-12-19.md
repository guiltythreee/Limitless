# Probability Legacy Asset Restoration — 19 December 2026

## Purpose

Preserve the exact Next.js assets referenced by Probability Book 01 and Book 02 HTML from the immediately previous export. Generated export PR #870 replaced the previous `_next/static` directory and removed files that already-open pages may still request.

## Restored assets

All five files below were copied byte-for-byte from export parent commit `bbcd5996cd9781f22695779d11f8ac20925ebf36`. The Git blob SHAs were checked before restoration.

| Path | Previous Git blob SHA |
|---|---|
| `probability/_next/static/RVDBhc8OVagy8FXsJiMHW/_buildManifest.js` | `94ca9144a90a44423af7e2220ff909365ae4d5c3` |
| `probability/_next/static/RVDBhc8OVagy8FXsJiMHW/_clientMiddlewareManifest.js` | `a8acaffa33a1fe475700d809ebf9b700e2a5b36f` |
| `probability/_next/static/RVDBhc8OVagy8FXsJiMHW/_ssgManifest.js` | `5b3ff592fd46c8736892a12864fdf3fed8775202` |
| `probability/_next/static/chunks/2lwywzvzh897x.js` | `1d77e32b1e5ecb63cc69106e434d32d314f5cd6f` |
| `probability/_next/static/chunks/1wi426lu3h1wi.js` | `000dba97db829cf7b8627e0532564d379c294455` |

The previous Book 01 HTML references `2lwywzvzh897x.js`; the previous Book 02 HTML references `1wi426lu3h1wi.js`. The three build-ID manifest files belong to the same previous build ID.

## Scope and safety

- Current book HTML, route data and `.source-commit` remain unchanged.
- No application source, dependencies, Worker code, cache headers, routes, learner progress or storage are changed.
- Ownership boundary: the current publisher remains authoritative for HTML, route data and `.source-commit`; this restoration adds only the five prior `_next/static` blobs. Future asset retention belongs to the shared publisher helper in PR #872.
- This is a temporary compatibility restoration, not a rollback of the Probability application.
- The durable publisher fix is in [PR #872](https://github.com/guiltythreee/Limitless/pull/872): future exports will union prior `_next/static` assets instead of deleting them.

## Deployment and residual risk

PR #870 deployed Worker version `006b7329-02e6-443d-8934-8dcbe85fc6a9` successfully (run [#50462461533](https://github.com/guiltythreee/Limitless/actions/runs/50462461533)). This restoration PR does not deploy directly; merging it triggers the normal validated deployment workflow.

This protects old HTML requesting old assets from the current version. New HTML reaching an older Worker version during propagation, and rollback after new HTML has shipped, still require a two-phase compatibility bridge. No such production rollout is included here.
