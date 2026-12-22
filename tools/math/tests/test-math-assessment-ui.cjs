'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const game = fs.readFileSync(path.join(root, 'game.js'), 'utf8');
const storage = fs.readFileSync(path.join(root, 'storage.js'), 'utf8');

const requiredIds = [
  'btn-assessment', 'assessment-last-result', 'screen-assessment',
  'assessment-question-panel', 'assessment-progress', 'assessment-skill',
  'assessment-question', 'assessment-answer', 'assessment-feedback',
  'assessment-submit', 'assessment-skip', 'assessment-stop',
  'assessment-results', 'assessment-report', 'assessment-confirm',
  'assessment-finish'
];
for (const id of requiredIds) {
  assert.ok(html.includes('id="' + id + '"'), 'assessment UI must provide #' + id);
}
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
assert.equal(new Set(ids).size, ids.length, 'HTML IDs must remain unique after adding the assessment screen');

const scripts = ['skill-taxonomy.js', 'engine.js', 'storage.js', 'assessment.js', 'game.js']
  .map(file => html.indexOf('src="' + file + '"'));
assert.ok(scripts.every(index => index >= 0), 'all assessment dependencies must be loaded');
assert.deepEqual(scripts, scripts.slice().sort((a, b) => a - b),
  'taxonomy, engine and storage must load before assessment and game');

assert.match(game, /var A = window\.MathAssessment;/);
assert.match(game, /'screen-assessment'/);
assert.match(game, /assessment-answer'\)\.setAttribute\('inputmode'/,
  'assessment input must support fraction and negative-answer keyboards');
for (const id of ['btn-assessment', 'assessment-submit', 'assessment-skip',
  'assessment-stop', 'assessment-confirm', 'assessment-finish']) {
  assert.ok(game.includes("$('" + id + "')"), 'game must wire #' + id);
}

const assessmentStart = game.indexOf('FIRST-USE SCREENING AND TARGETED CONFIRMATION');
const assessmentEnd = game.indexOf('function renderHistory()', assessmentStart);
assert.ok(assessmentStart >= 0 && assessmentEnd > assessmentStart, 'assessment flow must remain a distinct section');
const assessmentFlow = game.slice(assessmentStart, assessmentEnd);
assert.doesNotMatch(assessmentFlow, /MathXP\.awardXp|MathRunState\.startRun|KEY_ATT/,
  'assessment responses must not award XP or enter ordinary run-attempt history');
assert.match(assessmentFlow, /S\.save\(KEYS\.assessmentDraft/);
assert.match(game, /assessments: load\(KEYS\.assessments, \[\]\)/,
  'progress export must include completed assessment history');
assert.match(game, /assessmentDraft: S\.load\(KEYS\.assessmentDraft, null\)/,
  'progress export must include an unfinished assessment draft');
assert.match(game, /Array\.isArray\(data\.assessments\)/,
  'progress import must merge assessment history additively');
assert.match(game, /data\.assessmentDraft && typeof data\.assessmentDraft\.id==='string'/,
  'progress import must validate and merge unfinished assessment drafts');
assert.match(storage, /assessments: STORAGE_PREFIX \+ '\.assessments'/);
assert.match(storage, /assessmentDraft: STORAGE_PREFIX \+ '\.assessmentDraft'/);

console.log('PASS: first-use assessment UI IDs, script order, event wiring, isolated attempt/reward path and additive persistence contract');
