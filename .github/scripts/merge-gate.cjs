'use strict';

// Advisory summary of every pull_request workflow on one commit. It is NOT a
// required check: it reports, it does not block merging.

// Evidence is already a required check of its own; the others are bookkeeping.
const IGNORED = new Set([
  'Merge gate (advisory)',
  'Agent PR evidence gate',
  'Add issues and pull requests to Engineering Backlog',
]);
const PASSING = new Set(['success', 'skipped', 'neutral']);

function judge(runs) {
  const latest = new Map();
  for (const run of runs) {
    if (run.event !== 'pull_request' || IGNORED.has(run.name)) continue;
    const seen = latest.get(run.workflow_id);
    if (!seen || run.run_number > seen.run_number) latest.set(run.workflow_id, run);
  }
  const current = [...latest.values()];
  const names = (list) => list.map((run) => `${run.name}${run.conclusion ? ` (${run.conclusion})` : ''}`).sort();
  return {
    total: current.length,
    pending: names(current.filter((run) => run.status !== 'completed')),
    failed: names(current.filter((run) => run.status === 'completed' && !PASSING.has(run.conclusion))),
  };
}

async function main() {
  const { GITHUB_REPOSITORY: repo, GITHUB_TOKEN: token, HEAD_SHA: sha } = process.env;
  const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const deadline = Date.now() + 30 * 60 * 1000;
  let quiet = 0;
  let result = { total: 0, pending: [], failed: [] };

  await pause(60 * 1000); // let GitHub create the sibling runs
  while (Date.now() < deadline) {
    const response = await fetch(`https://api.github.com/repos/${repo}/actions/runs?head_sha=${sha}&per_page=100`, {
      headers: { authorization: `Bearer ${token}`, accept: 'application/vnd.github+json' },
    });
    if (response.ok) {
      result = judge((await response.json()).workflow_runs);
      quiet = result.pending.length === 0 ? quiet + 1 : 0;
      if (quiet >= 2) break; // two quiet polls in a row
    } else {
      console.log(`GitHub API returned ${response.status}; retrying.`);
      quiet = 0;
    }
    await pause(30 * 1000);
  }

  console.log(`Checked ${result.total} workflow(s).`);
  for (const name of result.failed) console.log(`::error::Did not pass: ${name}`);
  for (const name of result.pending) console.log(`::error::Still running after 30 minutes: ${name}`);
  if (result.failed.length || quiet < 2) process.exitCode = 1;
  else console.log('All other checks on this commit passed.');
}

module.exports = { judge };
if (require.main === module) main();
