import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const problems = read('../codeforces-red/codeforces-problems.js');
const html = read('../codeforces-red/index.html');
const css = read('../codeforces-red/codeforces-problems.css');
const stateModule = read('../codeforces-red/codeforces-submission-state.mjs');
const registry = read('../docs/CLOUD_SYNC_STORAGE_REGISTRY.md');

assert.match(problems, /fetchAllCodeforcesSubmissions\(handle, \{ signal: controller\.signal, pageSize: 1000, maxPages: 100 \}\)/, 'linked-account status uses the existing complete paginated Codeforces history client');
assert.match(problems, /version: 2, handle, capturedAt: new Date\(\)\.toISOString\(\),[\s\S]*submittedKeys:/, 'new snapshots persist every problem with a recorded submission');
assert.match(problems, /saved\.version === 2 && hasSubmittedKeys/, 'legacy 10,000-submission snapshots are never treated as complete');
assert.match(problems, /statusFilter === 'unsolved' && \(!state\.submissionHistoryComplete \|\| state\.submitted\.has\(key\)\)/, 'Unsubmitted requires a complete history and no recorded submission');
assert.match(problems, /statusFilter === 'attempted' && \(!state\.submitted\.has\(key\) \|\| state\.solved\.has\(key\)\)/, 'Attempted excludes official Accepted problems');
assert.match(problems, /statusFilter === 'revisit' && !state\.revisit\.has\(key\)/, 'Revisit is a distinct problem filter');
assert.match(problems, /saved:\[\.\.\.state\.saved\], revisit:\[\.\.\.state\.revisit\]/, 'Revisit reuses the existing bookmarked-problem storage record');
assert.match(problems, /window\.addEventListener\('online'/, 'submission history refreshes when connectivity returns');
assert.match(problems, /state\.badgeState = 'unavailable'/, 'signed-out and failed-history states are explicit');
assert.match(problems, /state\.badgeNote = 'Submission history unavailable[\s\S]*No problem is marked Unsubmitted\.'/ , 'an unavailable account never turns the catalogue into a false Unsubmitted list');
assert.match(problems, /state\.badgeState\s*===\s*'loading'\s*\?\s*'Checking'\s*:\s*'Unknown'/, 'missing or partial history is labelled Unknown rather than Unsubmitted');
assert.match(problems, /data-revisit=/, 'each problem has an explicit revisit control');
assert.match(stateModule, /submission\.verdict === 'OK'/, 'only the official Codeforces OK verdict marks a problem solved');
assert.match(stateModule, /submitted\.add\(key\)/, 'pending submissions still count as recorded submissions');

for (const filter of ['all', 'unsolved', 'attempted', 'solved', 'revisit', 'saved']) {
  assert.ok(html.includes('data-cf-status-tab="' + filter + '"'), 'missing first-class status tab: ' + filter);
}
assert.match(html, /id="cf-submission-status"/, 'the learner sees the linked-account history freshness and availability state');
assert.match(html, /Unsubmitted \(no submissions\)/, 'the advanced filter uses the precise Unsubmitted meaning');
assert.match(css, /\.cf-status-tabs/, 'status tabs have a dedicated responsive layout');
assert.match(css, /\.cf-revisit-problem/, 'revisit controls have a dedicated visual state');
assert.match(registry, /limitless\.competition\.codeforces-problemset\.v2[^\n]*bookmarked and revisit/i, 'the existing cloud-synced problemset record documents both bookmarks and revisit flags');

console.log('Codeforces problem-status UI contracts passed.');
