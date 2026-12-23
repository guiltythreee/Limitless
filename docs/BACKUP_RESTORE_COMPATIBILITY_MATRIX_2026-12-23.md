# Backup and restore compatibility matrix

**Audit date:** 23 December 2026  
**Baseline:** `main` at `f3810204457e05571b9160ec980645c3a16e33af`  
**Scope:** source-level inventory of the existing user-controlled export/import contracts. This document does not introduce a shared backup format or change any storage owner.

## Executive decision

Limitless does not have one universal backup format. Each feature owns its payload, compatibility rules and restore semantics. Keep those owners separate; do not create a global archive that silently sweeps up same-origin storage, authentication data, cloud-sync state or unrelated applications.

The matrix below records the formats and behaviors visible in the inspected mainline implementation at the baseline above. The audit was rechecked against current `main` at `f3810204457e05571b9160ec980645c3a16e33af`. Since the previous audit baseline, mainline changes include the Math Trainer partial-import reporting fix, Lectern PDF chapter-detection improvements, and the separately scoped Bookkeys source-file ZIP backup merged in PR #1345. The Math Trainer fix surfaces per-key write failures without changing the v2 format; the Bookkeys ZIP adds a second, explicit backup path without changing the localStorage JSON contract. Existing tests remain the authority for executable guarantees. Where a behavior is best-effort or not established by the inspected contract, it is called out rather than described as atomic or complete.

## Compatibility matrix

| Owner | Export contract | Accepted versions / legacy behavior | Restore semantics | Binary/source files | Main implementation and test evidence |
|---|---|---|---|---|---|
| **Lectern** | JSON object with `version: 4`, `books`, `done`, `reading`, `annotations`, `fingerprints`, optional `attachments`, and `files`. | `readBackup` accepts v1–v4. Missing version is treated as v1. v1/v2 have no file payload contract; v3 introduced file payloads; v4 includes EPUB format/CFI support. Unsupported future versions reject. | Validates/sanitizes before apply. A legacy backup without file payloads must preserve existing local PDFs for retained books. Current library file/annotation/attachment replacement is performed in one IndexedDB read-write transaction; a transaction failure aborts that replacement. | Includes original PDF/EPUB bytes when the backup has the v3+ file list; optional note attachments. Per-file limit 25 MiB; combined files plus attachments limit 50 MiB. | `tools/lectern/backup.mjs`; `tools/lectern/store.mjs` (`replaceLibrary`); `tools/lectern/tests/test-backup.mjs`; `tools/lectern/tests/test-store.mjs`. |
| **Bookkeys** | JSON object `{ app: "bookkeys", v: 1, exportedAt, keys }` for allowlisted localStorage records, plus a separate ZIP manifest `{ app: "bookkeys-source-files", version: 1, exportedAt, books }` for original source blobs. | JSON parser accepts Bookkeys v1 only. The source-file parser accepts ZIP manifest v1, validates metadata/IDs/paths/sizes and caps archives at 500 books. | JSON UI restore uses **merge** semantics. ZIP restore validates the complete manifest and entry list before writes, skips existing IDs/fingerprints, and restores each book through the existing metadata+file IndexedDB transaction. It reports per-book failures; there is no archive-wide transaction. | The ZIP includes original PDF/EPUB/text blobs (50 MiB per file, 180 MiB total, 200 MiB archive). Custom artwork remains excluded from both backup paths. | `tools/typing-next-source/src/domain/reading/bookkeys-backup.ts`; `bookkeys-source-file-backup.ts` and its tests; `tools/typing-next-source/src/app/BookkeysApp.tsx`; `tools/typing-next-source/e2e/bookkeys.spec.ts`. |
| **Math Trainer** | JSON object with `app: "limitless-math"`, `version: 2`, `exportedAt`, `runs`, `attempts`, `assessments`, `assessmentDraft`, and `meta`. | Import validation requires the app identifier and arrays for runs/attempts. The inspected import path supports the v2 shape; it does not advertise a multi-version migration table. Profile-analysis files are explicitly rejected by the progress importer and belong to a separate upload action. | Merge, not wholesale replacement: runs are deduplicated by ID; attempts by run/index; assessments by ID; the draft is accepted only when its timestamp is newer; metadata is merged. Writes go through the MathStorage adapter. The import path performs multiple key writes rather than one cross-key transaction. | No source files or attachments are part of this progress export. | `tools/math/game.js` (`exportProgress` / `importProgress`); `tools/math/storage.js` (validation and storage-failure adapter). |
| **Competition / Codeforces** | JSON object with `version: 4`, `exportedAt`, primary `data`, and optional module-owned Codeforces learning, account histories, reward ledger, Learning Centre checklist and Road to Red records. | Restore accepts legacy payloads that omit newer optional fields. Version 4 adds the two local-only CP checklists. Missing optional checklist records do not delete the importing device's local checklist. | Validates optional records before writes. Applies primary and present optional records to their existing localStorage keys. On a write failure it attempts best-effort restoration of the pre-import values; localStorage does not provide a multi-key transaction. | No binary files. | `competition/competition-backup.mjs`; `competition/competition-backup.test.mjs`. |

## Important boundaries and limitations

### Local-only data is not cloud backup

- Bookkeys and Lectern source files and state remain device-local and excluded from the Supabase sync allowlist.
- Bookkeys' v1 JSON backup still covers only selected localStorage records; original PDF/EPUB/text blobs now have a separate user-controlled ZIP export/import path. Both remain device-local and excluded from cloud sync.
- Lectern's v4 backup can include stored PDF/EPUB bytes and selected note attachments, but users still need to retain the exported backup outside the browser profile.
- Math Trainer assessment history and draft are included in its progress export/import while remaining local-only.
- Competition v4 includes the CP Learning Centre and Road to Red checklists in its explicit module backup; these records remain local-only until a user imports a backup.

### Restore guarantees differ

- Lectern's files/annotations/attachments replacement uses one IndexedDB transaction. This is the strongest atomicity guarantee in the inspected set, but it should not be generalized to every surrounding metadata write.
- Competition uses best-effort rollback across localStorage keys, not an atomic transaction.
- Bookkeys merge mode writes keys individually. Its lower-level replace mode also relies on best-effort rollback; the current UI path uses merge mode.
- Math Trainer merges into multiple existing keys. Its storage adapter surfaces failures and retains retryable writes, but the import operation is not one all-or-nothing transaction.

### Integrity metadata

The inspected payload contracts validate schemas, identifiers, supported versions and bounded base64 payloads where applicable. They do not establish a common archive-level cryptographic checksum/signature contract. Do not describe these backups as tamper-evident or corruption-proof. Lectern's binary validation checks base64 shape and size; it is not a cryptographic integrity proof of file contents.

### Not included in any universal backup

No inspected feature contract authorizes exporting authentication tokens, Supabase credentials, cloud-sync owner/outbox internals, unrelated origin keys, private server records, or another feature's storage namespace. Unknown localStorage keys remain outside the explicit feature allowlists.

## Follow-up engineering priorities

1. **Keep this matrix current:** update the owning row and tests whenever a feature changes its version, accepted legacy formats, omissions or restore semantics.
2. **Bookkeys source-file recovery is implemented as a separate path:** [PR #1345](https://github.com/guiltythreee/Limitless/pull/1345) merged as `f3810204457e05571b9160ec980645c3a16e33af`. It adds the bounded ZIP path through the existing IndexedDB owner. It remains preview-workspace functionality; production legacy-route parity and cutover are separate gates. Custom artwork remains excluded.
3. **Strengthen Math Trainer import failure reporting:** [PR #1344](https://github.com/guiltythreee/Limitless/pull/1344) is merged as `f3810204457e05571b9160ec980645c3a16e33af`. It checks each progress-area write and reports partial failures without changing merge semantics. Its blocked-storage browser regression passed within a 10/10 Math Trainer suite; no cross-key atomicity is claimed.
4. **Consider archive-level integrity metadata only within each owner:** introduce it additively, retain legacy imports, and test malformed/truncated payloads. A checksum detects accidental corruption but is not authentication or a signature.
5. **Build a shared compatibility test vocabulary, not a shared data store:** reusable assertions may cover legacy acceptance, malformed-input rejection, unrelated-record preservation and failed-restore recovery while each module retains its own schemas and transactions.

## Validation status

This is a source audit, not a claim that every browser download/upload flow has been re-exercised on this commit. The current-main comparison is limited to this documentation file; no runtime files are changed by this PR. The Bookkeys source-file ZIP is now mainline in the isolated preview workspace; this audit does not claim production legacy-route cutover. The cited Node tests and existing browser suites should be run on the implementation PR head before any runtime change is considered complete. No production data, storage keys, schemas, sync allowlists or deployment settings are changed by this document.
