# Codeforces workspace and offline navigation

## User paths

- Open Virtual Contests from CP Home for the separate contest page. Select an official round to load its problem list and duration, then start, resume or review a timed practice session. The official archive remains available.
- Open Coding Workspace from the problem explorer, or use Workspace on a problem to open it in a separate tab while keeping the inline Solve here option. Enter a Codeforces ID such as 1900A to open the same practice editor, tests and submission workflow.
- Downloads offers a Codeforces ID list and a Math Trainer offline pack. Saved problems reopen in the workspace. The browser stores these packages locally without exporting learner data as files.

## Reuse decision

Borrow the existing Codeforces practice, offline package store, official round catalogue, shared Codeforces API client and Math Trainer offline worker. The contest controller retains support for published fixed sets and falls back to official round metadata on demand when contests.json is unavailable. It retains the existing timer and solve tracking. No additional execution service or storage database is introduced.

## Limits

Only Codeforces problem packages and the Math Trainer pack are offered in Downloads. Other academic sections require their own offline integration before they can be offered here. Browser storage may be cleared or evicted. Codeforces statement fetching and official round metadata require an internet connection when no saved copy exists. Code execution and official submissions retain their existing online requirements. Timed practice records self-reported solves and does not create an official Codeforces virtual participation.

## Validation

Focused Node tests passed 15/15, covering ID parsing, bounded batch inputs, round metadata, page entry points, offline page routing, the existing practice contract, analytics contracts Downloads worker behavior and storage recovery contracts. JavaScript syntax checks passed. Browser and deployed-site acceptance remain pending independent verification.
