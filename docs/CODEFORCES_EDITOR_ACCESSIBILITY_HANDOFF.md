# Codeforces editor accessibility handoff

The changes originally proposed in PR #1263 are integrated into PR #1271 alongside the workspace recovery work. Both embedded and standalone entry points now expose:
- The editor's execution/privacy disclosure through aria-describedby.
- A programmatic heading for the editor panel.
- The custom-test explanation through aria-describedby on each field.
- A named results region.

The original PR/branch remains preserved. The accessibility contract test is codeforces-red/practice-accessibility.test.mjs. It has not been run; keyboard and screen-reader review remain part of final Phase 5 acceptance. No storage, execution or compiler behavior is changed by these accessibility relationships.


The static accessibility contract has also been expanded for both entry points to assert polite live announcements for draft-save, execution and custom-test status; assertive announcement for draft conflicts; and accessible names for the close and sample-run controls. The existing Playwright practice audit now exercises Enter-key activation of the close action in both the embedded workspace and the standalone offline workspace. These checks are committed but not yet executed. Manual screen-reader review remains pending.
