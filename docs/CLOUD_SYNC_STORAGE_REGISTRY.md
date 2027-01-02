# Cloud-sync storage registry

This registry is the source-of-truth inventory for keys accepted by
`supabase/cloud-sync.js`. Unknown localStorage keys are local-only. The sync
adapter stores each accepted key as one opaque string; it does not parse or
merge module payloads. The same exact-key allowlist and the single documented dynamic Codeforces-note prefix are enforced again inside the authenticated database RPC; the browser allowlist is not treated as a security boundary.

## Registered keys

| Key / pattern | Owner | Data classification | Notes |
|---|---|---|---|
| `limitless.profile-equipment.v1` | Shared profile / rewards | Profile preference | Equipped title, emblem and effect |
| `limitless-lsr1-project-registry-v1` | Meta / personal projects | User-authored progress | Registered project definitions and completion criteria |
| `limitless.global-level-notifications.v1` | Meta / shared notifications | Progress metadata | Acknowledged level-up notices |
| `limitless.global-activity-goal.v1` | Meta / activity | Preference | Daily activity target |
| `limitless.quant.career-track.v1` | Quant Trading / career track | Learning progress | Learner-declared stage readiness for the HFT Quantitative Trader path; synced as one opaque record |
| `limitless.quant.jane-street.v1` | Quant Trading / Jane Street plan | Learning progress | Finished plan steps and daily ticks; synced as one opaque record |
| `limitless.competition.regional-qualification.v1` | Competition | Learning progress | Regional qualification plan and progress |
| `limitless.competition.linked-accounts.v1` | Competition / account links | External account identifiers | Codeforces handle and numeric CSES profile ID |
| `limitless.competition.codeforces-learning.v1` | Competition / Codeforces | Learning progress | Active selected-handle submission-derived learning records |
| `limitless.competition.codeforces-learning-accounts.v1` | Competition / Codeforces | Learning progress archive | Per-handle archived attempts, seen IDs, cursors and durable revision state; required to restore inactive handles across devices |
| `limitless-competitive-programming-lsr1-v1` | Competitive Programming / rewards | Reward ledger | LSR-1 awards |
| `limitless.competition.codeforces-problemset.v2` | Competitive Programming | Learning progress | Bookmarked and revisit problem keys in one existing synced problemset record |
| `limitless.competition.codeforces-mistake-tags.v1` | Competitive Programming | User-authored learning metadata | Per-problem mistake classifications |
| `limitless.competition.codeforces-notes.v1` | Competitive Programming | User-authored content | Legacy note map retained for migration compatibility |
| `limitless.competition.codeforces-note.v1.<problem-key>` | Competitive Programming | User-authored content | One note per problem; narrow dynamic prefix with a required non-empty problem-key suffix |
| `limitless.competition.codeforces-shelf-snapshot.v1` | Competitive Programming | Learning progress | Cached solved-problem shelf data |
| `limitless.competition.codeforces-replacement-snapshot.v1` | Competitive Programming | Learning progress | Cached solved/wrong badge data for the linked handle |
| `limitless.codeforces.virtual-contests.v1` | Competitive Programming | Learning progress | Virtual contest records |
| `limitless.math.v1.runs` | Math Trainer | Learning progress | Completed runs |
| `limitless.math.v1.attempts` | Math Trainer | Learning progress | Problem attempts |
| `limitless.math.v1.prefs` | Math Trainer | Preference | Trainer preferences |
| `limitless.math.v1.meta` | Math Trainer | Progress metadata | Legacy XP/streak metadata |
| `limitless.math.v1.profile` | Math Trainer | Learning profile | Skill profile |
| `limitless-math-lsr1-v1` | Math Trainer / rewards | Reward ledger | LSR-1 awards |
| `hc3-progress-v1`, `hc3-progress-v2` | Probability | Legacy learning progress | Read-only migration roots; retained and synced for recovery |
| `hc3-progress-v3` | Probability | Learning progress | Current canonical progress, attempts and reward ledger |
| `limitless.reward.probability-activated-at.v1` | Probability / rewards | Progress metadata | Reward activation timestamp |
| `mm-mt200-v1` | Metallurgy / MT200 | Learning progress | Course progress |
| `mm-mt200-practice-v1` | Metallurgy / MT200 | Learning progress | Practice answers |
| `mm-mt201-v1` | Metallurgy / MT201 | Learning progress | Course progress and reward ledger |
| `mm-mt202-v1` | Metallurgy / MT202 | Learning progress | Course progress and reward ledger |
| `mm-mt203-v1` | Metallurgy / MT203 | Learning progress | Course progress and reward ledger |
| `mm-degree-planner-v1` | Metallurgy / Degree Planner | User-authored academic plan | CGPA baseline, target, planned courses, grade-point scenarios and study-hour allocation |
| `mm-mt201-drafts-v1` | Metallurgy / MT201 | User-authored content | Question drafts |
| `mm-mt202-drafts-v1` | Metallurgy / MT202 | User-authored content | Question drafts |
| `mm-mt203-drafts-v1` | Metallurgy / MT203 | User-authored content | Question drafts |
| `mm-theme-v1` | Metallurgy | Preference | Metallurgy theme choice |
| `limitless.study.mistake-classifications.v1` | Shared studies / Metallurgy | User-authored learning metadata | Mistake classifications |

## Explicitly excluded

- Every Bookkeys key: the full `bookkeys:*` namespace, `bookkeys-lsr1-*` reward ledgers, and all current/future book positions, chapter maps, drafts, shelves, settings and reward fingerprints remain device-local.
- all Lectern `limitless.bookTracker.*` and `limitless.lectern.*` keys: imported book catalogue, reading ticks and PDF fingerprints remain device-local.
- `limitless.site.theme` and `limitless.typing.v1.theme*`: visual preferences remain device-local.
- `limitless.math.v1.topic`: sessionStorage, not localStorage.
- Supabase auth keys beginning `sb-`.
- Cloud-sync owner, outbox, guest snapshot, account-scoped guest-import choice marker and sign-out coordination keys beginning `__`.
- Math Trainer first-use assessment history and unfinished draft: `limitless.math.v1.assessments` and `limitless.math.v1.assessmentDraft`. These remain local-only by design and are included in the Math Trainer progress export/import.
- Competitive Programming Learning Centre checklist: `limitless.cp.learning-centre.v1`. This remains local-only.
- Codeforces Road to Red checklist: `limitless.codeforces-red.training.v1`. This remains local-only.
- Every unknown key, including keys from unrelated same-origin applications.

## Known local-only backup coverage

- Math Trainer assessment history/draft: local-only and covered by its module progress export/import contract.
- CP Learning Centre and Road to Red checklist progress: local-only; no module export/restore path was found in the current page/controller audit. Track these in Data Durability Phase 2 before claiming they are recoverable across browser/device loss.
- Bookkeys/ Lectern file stores: remain local-only. Their existing backups do not upload original PDF/EPUB files; browser eviction/site-data clearing remains a separate risk.

Bookkeys IndexedDB database `bookkeys-lib` (stores `meta` and `files`) is
not part of this registry. Original book files, EPUB/PDF bytes and artwork
remain browser-local. **No Bookkeys localStorage record is cloud-synced**:
this includes book-identifying metadata, page/chapter fingerprints, drafts,
positions, annotations, shelves, settings and reward records. The Lectern
Book Tracker and its PDF fingerprints are also local-only.

Earlier adapter versions could sync Bookkeys and Lectern localStorage keys. The current adapter now excludes the entire Bookkeys and Lectern namespaces from uploads, outbox replay, guest import-to-cloud and remote hydration. Existing legacy rows in `user_progress` are deliberately left untouched and preserved. This release does not inspect, classify, delete or rewrite those rows; any future cleanup requires a separate reviewed data-retention decision. Both the fresh-install `supabase/schema.sql` and the ordered upgrade migrations install a `BEFORE INSERT OR UPDATE` trigger that skips inserts into these namespaces, blocks updates to existing rows in them, and prevents renaming those rows into approved sync keys—even on privileged non-CAS database paths. The trigger is not a DELETE guard or a data-cleanup operation; legacy rows remain preserved unless a separately reviewed retention operation changes them.

This PR activates the shared Supabase runtime on every Metallurgy route
by loading the Supabase client, configuration, client wrapper, cloud-sync
adapter and auth module in that order. The dedicated wiring test checks
presence, order and uniqueness. Only keys in the explicit registry are
mirrored; unknown same-origin keys remain local-only.

## Import semantics

Guest import is a user-selected, per-key replacement operation. For each
registered key present in the guest snapshot, that exact stored value (or
tombstone) replaces the matching account record. Account-only keys are left
untouched. No generic JSON merge is performed. The guest snapshot remains
recoverable until all selected writes have reached Supabase or the user
explicitly chooses to keep the account copy.

When adding a new key, update this document and the `SYNC_KEYS` registry, then
add a regression assertion for the owning module. New keys are local-only until
reviewed here.
