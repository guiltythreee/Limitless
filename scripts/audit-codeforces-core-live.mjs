import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const sourcePath = resolve(root, 'codeforces-red/codeforces-problems.js');
const fixturePath = resolve(root, 'codeforces-red/catalogue-selection.test.mjs');
const source = readFileSync(sourcePath, 'utf8');
const fixtureSource = readFileSync(fixturePath, 'utf8');

function extractBetween(text, from, to, label) {
  const start = text.indexOf(from);
  const end = text.indexOf(to, start);
  assert.ok(start >= 0 && end > start, 'Could not locate ' + label + ' in its owning source.');
  return text.slice(start, end);
}

const seedMatch = source.match(/const CORE_PROBLEM_KEYS = new Set\(\[([\s\S]*?)\]\);/);
assert.ok(seedMatch, 'The Codeforces source must declare one explicit Core seed.');
const seedKeys = [...seedMatch[1].matchAll(/'(\d+-[A-Z]\d*)'/g)].map(match => match[1]);
assert.ok(seedKeys.length > 0, 'The Core seed must not be empty.');
assert.equal(new Set(seedKeys).size, seedKeys.length, 'The Core seed must not contain duplicate identities.');

const fixtureMatch = fixtureSource.match(/const auditedCore = \[([\s\S]*?)\n  \];/);
assert.ok(fixtureMatch, 'The deterministic selector fixture must declare auditedCore.');
const fixtureRows = [...fixtureMatch[1].matchAll(/\[(\d+),\s*"([A-Z]\d*)",\s*(\d+)\]/g)]
  .map(match => ({ key: match[1] + '-' + match[2], rating: Number(match[3]) }));
const fixtureByKey = new Map(fixtureRows.map(row => [row.key, row.rating]));
assert.equal(fixtureByKey.size, fixtureRows.length, 'The rating fixture must not contain duplicate identities.');
assert.equal(fixtureRows.length, seedKeys.length, 'Every Core seed key must have exactly one fixture rating.');
assert.deepEqual(
  [...fixtureByKey.keys()].sort(),
  [...seedKeys].sort(),
  'The rating fixture must cover the Core seed exactly once.'
);

// Reuse the production selector itself; this audit does not implement a second ranking model.
const selectorCode = [
  extractBetween(source, '  const MAX_PER_RATING', '  const $ = id', 'selector constants'),
  extractBetween(source, '  const CATEGORIES', '  function readSaved', 'category definitions'),
  extractBetween(source, '  function categoriesFor', '  function esc(', 'category helpers'),
  extractBetween(source, '  function curateProblemset', '  async function loadProblemset', 'production curation function')
].join('\n') + '\nreturn {curateProblemset};';
const { curateProblemset } = new Function(selectorCode)();

async function fetchProblemset() {
  const url = 'https://codeforces.com/api/problemset.problems';
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: { accept: 'application/json', 'user-agent': 'Limitless-Codeforces-Core-Audit/1.0' },
        signal: AbortSignal.timeout(30000)
      });
      if (!response.ok) throw new Error('Codeforces API returned HTTP ' + response.status + '.');
      const payload = await response.json();
      if (payload.status !== 'OK' || !payload.result?.problems || !payload.result?.problemStatistics) {
        throw new Error(payload.comment || 'Codeforces API returned an incomplete problemset payload.');
      }
      return payload.result;
    } catch (error) {
      lastError = error;
      if (attempt < 3) await new Promise(resolveDelay => setTimeout(resolveDelay, attempt * 1500));
    }
  }
  throw new Error('Unable to retrieve the authoritative Codeforces problemset after 3 attempts: '
    + (lastError?.message || lastError));
}

const liveProblemset = await fetchProblemset();
const liveByKey = new Map();
for (const problem of liveProblemset.problems) {
  const key = problem.contestId + '-' + problem.index;
  assert.ok(!liveByKey.has(key), 'The live Codeforces response contains duplicate identity ' + key + '.');
  liveByKey.set(key, problem);
}

const curated = curateProblemset(liveProblemset, new Set());
const curatedByKey = new Map(curated.map(problem => [problem.contestId + '-' + problem.index, problem]));
assert.equal(curatedByKey.size, curated.length,
  'The production selector must not return duplicate problem identities.');
const errors = [];
for (const key of seedKeys) {
  const fixtureRating = fixtureByKey.get(key);
  const live = liveByKey.get(key);
  if (!live) {
    errors.push(key + ': missing from the live Codeforces problemset (fixture r' + fixtureRating + ').');
    continue;
  }
  if (!Number.isInteger(live.rating)) {
    errors.push(key + ': live Codeforces rating is absent or invalid (fixture r' + fixtureRating + ').');
    continue;
  }
  if (live.rating !== fixtureRating) {
    errors.push(key + ': fixture r' + fixtureRating + ', official live rating r' + live.rating + '.');
  }
  const selected = curatedByKey.get(key);
  if (!selected || selected.catalogueTier !== 'core') {
    errors.push(key + ': present in the API but not retained in the production selector Core tier.');
  } else if (selected.rating !== live.rating) {
    errors.push(key + ': selector rating r' + selected.rating + ' differs from API rating r' + live.rating + '.');
  }
}

if (errors.length) {
  console.error('Codeforces Core rating-integrity audit failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exitCode = 1;
} else {
  console.log('Codeforces Core rating-integrity audit passed: ' + seedKeys.length
    + ' unique pins match official live ratings and remain in the production Core tier.');
}
