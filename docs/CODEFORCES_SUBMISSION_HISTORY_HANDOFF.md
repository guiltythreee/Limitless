# Codeforces submission-history handoff

## Completed

- [PR #1241](https://github.com/guiltythreee/Limitless/pull/1241) merged as `bb0ea93d00107ed33762c17363948deaf859d1e9`. The catalogue shows up to five recent official verdicts, timestamps and languages per attempted problem from the latest 1,000 synced submissions. Detailed rows are preserved when storage permits, with summary fallback and backward-compatible older snapshots.
- [PR #1245](https://github.com/guiltythreee/Limitless/pull/1245) merged as `a344a053b0110335e65989b5f11d17f7c2c19f5a`. The collapsed analytics panel derives distinct-problem outcomes, rating/topic acceptance, recent verdicts, retry counts, optional mistake categories and self-reported assistance. It reuses shared Studies intelligence and the existing catalogue/local record.

## Validation

Automated submission-state tests, analytics unit contracts and browser fixture audits passed on their merged exact heads. The analytics uses the complete official submission summary for overall denominators and the latest 1,000 detailed rows for topic/verdict evidence. It does not include local or remote practice-test results and does not infer solve duration from timestamps.

Live linked-account synchronization and manual accessibility review remain outstanding. No production deployment was performed for either PR.

## Remaining workspace work

- [PR #1238](https://github.com/guiltythreee/Limitless/pull/1238): durable drafts and recovery, issue #1191. Exact-head browser acceptance and current-main reconciliation remain pending.
- [PR #1246](https://github.com/guiltythreee/Limitless/pull/1246): learner-facing differential stress workbench, issue #1192. Keep merge sequenced after #1238. Production stress remains disabled until the #1057 local compiler provider is integrated and validated.
- Remote stress orchestration is intentionally not included. Judge0 remains excluded from repeated stress loops.

Base main at this handoff: `a344a053b0110335e65989b5f11d17f7c2c19f5a`.