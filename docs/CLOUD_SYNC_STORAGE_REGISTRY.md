# Cloud-sync storage registry

This registry is the source-of-truth inventory for keys accepted by
`supabase/cloud-sync.js`. Unknown localStorage keys are local-only. The sync
adapter stores each accepted key as one opaque string; it does not parse or
merge module payloads.

## Registered keys

| Key / pattern | Owner | Data classification | Notes |
|---|---|---|---|
| `limitless.profile-equipment.v1` | Shared profile / rewards | Profile preference | Equipped title, emblem and effect |
| `limitless-lsr1-project-registry-v1` | Meta / personal projects | User-authored progress | Registered project definitions and completion criteria |
| `limitless.global-level-notifications.v1` | Meta / shared notifications | Progress metadata | Acknowledged level-up notices |
| `limitless.global-activity-goal.v1` | Meta / activity | Preference | Daily activity target |
| `limitless.quant.career-track.v1` | Quant Trading / career track | Learning progress | Learner-declared stage readiness for the HFT Quantitative Trader path; synced as one opaque record |
| `limitless.competition.regional-qualification.v1` | Competition | Learning progress | Regional qualification plan and progress |
| `limitless.competition.linked-accounts.v1` | Competition / account links | External account identifiers | Codeforces handle and numeric CSES profile ID |
| `limitless.competition.codeforces-learning.v1` | Competition / Codeforces | Learning progress | Active selected-handle submission-derived learning records |
| `limitless.competition.codeforces-learning-accounts.v1` | Competition / Codeforces | Learning progress archive | Per-handle archived attempts, seen IDs, cursors and durable revision state; required to restore inactive handles across devices |
| `limitless-competitive-programming-lsr1-v1` | Competitive Programming / rewards | Reward ledger | LSR-1 awards |
| `limitless.competition.codeforces-problemset.v2` | Competitive Programming | Learning progress | Saved problem set |
| `limitless.competition.codeforces-mistake-tags.v1` | Competitive Programming | User-authored learning metadata | Per-problem mistake classifications |
| `limitless.competition.codeforces-notes.v1` | Competitive Programming | User-authored content | Legacy note map retained for migration compatibility |
| `limitless.competition.codeforces-note.v1.<problem-key>` | Competitive Programming | User-authored content | One note per problem; narrow dynamic prefix |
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
| `bookkeys:settings` | Bookkeys | Preference | Reader settings |
| `bookkeys:size` | Bookkeys | Preference | Legacy reader-size setting |
| `bookkeys:game` | Bookkeys | Learning progress | Legacy reader/game state |
| `bookkeys:shelves` | Bookkeys | Library metadata | Shelf definitions, not book files |
| `bookkeys:bgdef1`, `bookkeys:bgdef2` | Bookkeys | Preference metadata | One-time background migration flags |
| `bookkeys-lsr1-v1` | Bookkeys / rewards | Reward ledger | LSR-1 awards |
| `bookkeys:<book-key>` | Bookkeys | Learning progress | Legacy per-book progress record; scoped to the Bookkeys namespace |
| `bookkeys:chap:<book-key>` | Bookkeys | Learning progress | Chapter progress lookup |
| `bookkeys:chap:lib:<library-id>` | Bookkeys | Learning progress | Library-item chapter progress lookup |
| `bookkeys:draft:<book-key>:<page-index>` | Bookkeys | User-authored content | Page drafts |
| `bookkeys:lib:<library-id>` | Bookkeys | Library metadata | Local metadata pointer only |
| `limitless.bookTracker.v1` | Book Tracker | Reading progress | Reading tracker state |

## Explicitly excluded

- `limitless.site.theme` and `limitless.typing.v1.theme*`: visual preferences remain device-local.
- `limitless.learning-feedback.v1`: sound preferences remain device-local; they are not mirrored to Supabase.
- `limitless.math.v1.topic`: sessionStorage, not localStorage.
- Supabase auth keys beginning `sb-`.
- Cloud-sync owner, outbox, guest snapshot, account-scoped guest-import choice marker and sign-out coordination keys beginning `__`.
- Every unknown key, including keys from unrelated same-origin applications.

Bookkeys IndexedDB database `bookkeys-lib` (stores `meta` and `files`) is not
part of this registry. Original book files, EPUB/PDF bytes and artwork remain
browser-local; this adapter only mirrors the listed localStorage records.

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
