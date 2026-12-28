'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const game = fs.readFileSync(path.join(root, 'game.js'), 'utf8');

const adaptive = html.indexOf('id="adaptive-plan-panel"');
const assessment = html.indexOf('class="panel assessment-entry"');
const coach = html.indexOf('id="coach-panel"');
const options = html.indexOf('id="practice-options"');
const panel = name => html.indexOf('id="tab-' + name + '"');
assert.ok(panel('practice') >= 0 && panel('quant') > panel('practice') && panel('learn') > panel('quant') && panel('progress') > panel('learn'),
  'tabs must run Practice, Quant Tests, Learn, Progress');
assert.ok(adaptive > panel('practice') && options > adaptive && options < panel('quant'),
  'the first tab must lead with adaptive practice, then optional settings');
assert.ok(assessment > panel('learn') && assessment < panel('progress') && coach > panel('progress'),
  'assessment belongs under Learn and coaching under Progress');
assert.match(html, /id="tab-btn-practice"[^>]*aria-selected="true"/, 'Practice must open first');

assert.match(html, /<details class="panel practice-options" id="practice-options">/,
  'mode, tier, scoring and timer controls must be collapsed by default');
assert.match(html, /<details class="coach-disclosure" id="coach-learning-disclosure">/,
  'learning insights must be optional');
assert.match(html, /button-secondary small" id="btn-assessment"/,
  'the starting-point check must remain optional and secondary to practice');
assert.match(html, /button-secondary small" id="btn-coach-drill"/,
  'the coach action must remain secondary to the adaptive practice action');
assert.match(html, /<details class="coach-disclosure" id="coach-profile-tools">/,
  'profile import and export must be optional');
assert.match(html, /id="retention-review-panel" hidden/,
  'the retention panel must not appear when no check is due');

assert.match(game, /Your coach will suggest a focus after a few practice questions/,
  'the empty coach state must explain what unlocks personalised guidance');
assert.match(game, /See skill breakdown/,
  'the detailed coach diagnosis must be progressively disclosed');
assert.match(game, /See performance by tier/,
  'the tier-specific diagnosis must be secondary');
assert.match(game, /panel\.hidden=true;/,
  'a retention panel with no due questions must be hidden');
assert.match(game, /panel\.hidden=false;/,
  'a due retention panel must become visible');

const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
assert.equal(new Set(ids).size, ids.length, 'menu restructuring must preserve unique element IDs');

console.log('PASS: Maths Trainer practice-first menu and progressive disclosure contracts');
