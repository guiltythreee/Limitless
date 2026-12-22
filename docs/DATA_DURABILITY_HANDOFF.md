# Data Durability and Offline Readiness Handoff

**Tracking issue:** #697  
**Current implementation PR:** #776  
**Last code-validation commit:** `3bed163c68b6e4660bb1de8f65c2afa64e3dd47d` (the later PR-head commit adds documentation only).

## Latest Lectern backup correction — 22 December 2026

- Bounded complete v3 backups, including original PDF bytes, were introduced by merged [PR #1218](https://github.com/guiltythreee/Limitless/pull/1218).
- Follow-up [PR #1226](https://github.com/guiltythreee/Limitless/pull/1226) fixes legacy restore data loss: v1/v2 backups contain no PDF payloads, so restore now retains device-local PDFs for books present in the imported backup and removes PDFs only for books removed by it.
- v3 imports require an explicit PDF list and reject malformed/corrupt/duplicate/oversized PDF records before changing either localStorage or IndexedDB.
- The fix extends the existing three-store transaction and backup import flow. No new store, schema migration, cloud upload or dependency.
- Exact-head Lectern unit, fake-IndexedDB and offline Chromium tests passed on `a37997191a5faf1e7ba583a4c78b71e6eca78667`: [run #51074193001](https://github.com/guiltythreee/Limitless/actions/runs/51074193001). Static staging, Bookkeys TypeScript and Agent evidence passed in runs [#51074192967](https://github.com/guiltythreee/Limitless/actions/runs/51074192967), [#51074193082](https://github.com/guiltythreee/Limitless/actions/runs/51074193082), and [#51074193127](https://github.com/guiltythreee/Limitless/actions/runs/51074193127).
- No production deployment was triggered by #1226. Keep original source PDFs as an additional recovery copy: browser storage can still be cleared, evicted or lost with the device.

## Non-negotiable data boundaries

- Bookkeys PDF/EPUB source files and contents remain on the learner's device. They are not uploaded to Limitless servers.
- Bookkeys and Lectern state remain local. Legacy cloud-only rows must not overwrite device-local state during hydration.
- Do not delete, rewrite, backfill, or clean up existing Supabase rows as part of this work. No destructive SQL or migration is authorized.
- The production application of the older-client Supabase write guard has not been verified. Do not claim it is active until verified through an authorized deployment path.
- Users should retain their original Bookkeys files as an additional recovery copy because browser storage can still be cleared or evicted. Lectern v3 backups now include the original PDF bytes alongside outlines, ticks, annotations, fingerprints and optional annotation attachments. Legacy v1/v2 backups contain no PDF bytes; restoring them preserves matching local PDFs rather than deleting them.
- CP Learning Centre and Road to Red checklist keys remain local-only; the Competition backup includes them.

## Completed durability work

### Already merged

- PR #713: Bookkeys/Lectern local-only privacy correction; existing Supabase rows left untouched.
- PR #740: Math Trainer failed reads block fallback writes; failed writes are visible and retryable.
- PR #747: Competition backup includes Learning Centre and Road to Red checklists, with validation and rollback-safe restore.
- PR #753: Math Trainer static runtime dependency-closure audit (audit only; not an offline package).
- PR #749 and #754: deterministic Statistics build/export fixes.
- Cloudflare deployment #50122391969 completed successfully for the Statistics export.

### Current PR #776

Extends the tested Math Trainer storage-failure pattern across:

- Probability, Linear Algebra and Logical Reasoning: preserve unreadable records, block unsafe fallback writes, retain the newest failed write for retry, and show a shared storage-health experience.
- Metallurgy MT200/MT201/MT202/MT203 progress and question drafts: the same read-blocking/write-retry behavior; reset operations do not clear associated drafts when the owning progress record cannot be read.
- CP Learning Centre and Road to Red: a small static-page JSON-store guard and banner for the two existing local-only checklist keys.

The implementation preserves existing storage keys, serialized shapes, module ownership, migrations and backup contracts. It introduces no new dependency, datastore, Supabase sync path or cloud upload.

## Validation evidence for PR #776

All listed workflows passed on code head `3bed163c68b6e4660bb1de8f65c2afa64e3dd47d`:

- Build Probability: run 50130972202 (includes `npm run test:rewards`, TypeScript and production build).
- Build Linear Algebra: run 50130972231 (includes reward and app regression tests, TypeScript and production build).
- Build Logical Reasoning: run 50130972908 (includes reward and app regression tests, TypeScript and production build).
- Metallurgy Regression Tests: run 50130972232.
- Metallurgy Learning Regression Tests: run 50130972229.
- Metallurgy Content Regression Tests: run 50130972223.
- Site navigation contract: run 50130972260 (includes the CP storage-core regression via the Competition backup test runner).
- Shared study engine: run 50130972241.
- Content Processing Engine: run 50130972235.
- Statistics build: run 50130972970.
- P6 shared contract checks: run 50130972331.
- Bookkeys regression: run 50130972220.

The Agent PR evidence gate passed on the final evidence text (run 50131982377). The auto-merge controller intentionally held PR #776 under the repository policy for shared contracts, persistence and learner-state changes; this is a policy hold, not a failed check. PR #774 was closed as superseded to avoid duplicate storage implementations. No manual live-browser test or real browser persistent-storage grant has been performed. Post-merge generated-export publication and Cloudflare smoke tests remain required.

## Browser storage limitations

- `navigator.storage.persist()` is best-effort; the browser may decline.
- Persistent storage can reduce automatic eviction, but cannot protect against a user clearing site data, browser-profile loss, device failure, or a damaged browser installation.
- Failed writes held in memory are only recoverable while the current tab remains open. Users should export backups where the module provides them.
- A storage warning must never be silently replaced with empty defaults or interpreted as proof that progress was saved.

## Next implementation phase: Math Trainer offline pack

The dependency-closure audit establishes that the Math Trainer's local scripts, transitive modules, stylesheets and CSS assets are present; the optional Supabase SDK is its only external script dependency and is deferred. This is not yet an offline package.

The next phase should add a user-initiated, versioned static-asset pack with:

1. A generated, auditable manifest of Math Trainer runtime assets and their transitive local dependencies.
2. A service-worker cache that stores only static application assets; exclude Supabase SDK/integration scripts, auth state, localStorage records, private data and user-uploaded files.
3. Staging and completion-marker semantics: an interrupted update must leave the previous complete pack usable.
4. Offline navigation/reload and core practice acceptance tests.
5. Clear online/reconnect behavior and a user-initiated refresh path.
6. No changes to the existing local progress format or account/cloud-sync ownership.

Use the existing Math Trainer storage adapter and regression suite. Reuse the dependency-closure audit and established browser platform APIs before adding a new dependency. Workbox remains a candidate only if the native service-worker implementation proves insufficient.

## Historical: independent semantic review activation attempt — 2026-12-19 (superseded by PR #849)

> The Copilot-based activation described below was retired on 19 December 2026 by PR #849. The workflow and reviewer implementation were removed; this is retained only as an audit trail. PR #828 and later work are validated through deterministic exact-head checks, while high-risk decisions remain subject to human review.

- Trusted-main semantic review workflow PR #799 is now merged on main at `18794300450af576518e69540655ef3f9f7aa722`.
- The workflow is `.github/workflows/independent-semantic-review.yml`; it reads PR contents through GitHub's API, checks out trusted `main` only, and attaches an `Independent semantic review` check-run to the exact PR head. It does not check out or execute PR code.
- PR #828 was opened before that workflow was merged. Its exact-head deterministic validation was green at `37ce5d4cb2e27cbc381c647e6a3eb3a81cac2ef2`, but independent semantic verification had not yet run.
- This handoff update intentionally triggers a fresh `synchronize` event so the trusted-main workflow can review the updated exact head. The check must return schema-valid PASS; any failed, unavailable, incomplete or unknown result blocks merge.
- The original PR head is preserved at `backup/storage-recovery-pr828-pre-independent-review-20261219`. No learner data, storage key, payload, migration, cloud-sync boundary or production deployment is changed by this documentation update.

## Stale-tab protection recovered — 2026-12-19

A final preservation audit against the superseded PR #771 found one behavior that had not survived the PR #828 consolidation: a stale tab could still overwrite a newer record written by another tab. Read-back verification alone proves that a write stuck; it does not prove the tab's starting snapshot is still current.

- Recovered the raw-record baseline guard pattern from PR #771 into `shared/studies/storage-guard.ts`.
- Integrated it into the Probability, Linear Algebra and Logical Reasoning stores without changing their localStorage keys, serialized schemas, reward logic or cloud-sync ownership.
- Every write now compares the current raw record to the last successfully read baseline before calling `setItem`, then verifies the serialized value after the write.
- A failed write remains retryable only while the original raw baseline is unchanged. If the raw record has changed for any reason, the stale write is blocked, the in-memory state remains in the current tab, and a conflict warning tells the learner not to reload until they have preserved those changes.
- Clean tabs refresh their baseline and in-memory state on the browser `storage` event; their next write is then safe.
- If storage access is temporarily unavailable, mutations are held in memory and are retried only after a successful re-read proves the raw record is unchanged. If a record appeared while it was unreadable, the retry becomes a conflict instead of overwriting it. A malformed/unparseable record is a different state: writes remain blocked and the existing bytes are preserved.
- The four workspace storage banners can display the conflict state. No conflict retry button is shown because blindly retrying would overwrite the newer record.

**Exact-head validation:** head `af194c579e0746a9056aad575c456992502d99c5`. Probability build/reward-store tests, Linear Algebra build/reward-store tests, Logical Reasoning build/reward-store tests, Metallurgy regression/content/learning regressions, shared study engine, Content Processing Engine, Site Navigation, P6 contracts, Statistics build, Bookkeys regression and Agent PR evidence all passed. Key runs: Probability `50455828989`, Linear Algebra `50455828935`, Logical Reasoning `50455829002`, shared study engine `50455828941`, Content Processing Engine `50455828948`, Site Navigation `50455828952`, Metallurgy regressions `50455828940`/`50455828927`/`50455828954`, Agent PR evidence `50455829010`.

**Historical review status at this checkpoint:** the Copilot-based reviewer was still blocked before job creation. That reviewer was subsequently retired by PR #849; it is no longer a prerequisite for PR #828 or current work. No Copilot token or entitlement was configured.
