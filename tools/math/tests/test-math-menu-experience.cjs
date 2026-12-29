'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const game = fs.readFileSync(path.join(root, 'game.js'), 'utf8');

const daily = html.indexOf('id="btn-daily"');
const more = html.indexOf('id="more-menu"');
const retired = html.indexOf('id="retired-ui" hidden');
assert.ok(daily > 0 && more > daily && retired > more, 'one training button, then More, then the hidden retired controls');
for (const id of ['practice-options', 'quant-panel', 'btn-tricks', 'btn-export']) {
  const at = html.indexOf('id="' + id + '"');
  assert.ok(at > more && at < retired, id + ' belongs under More');
}
for (const id of ['adaptive-plan-panel', 'btn-assessment', 'coach-panel', 'retention-review-panel', 'offline-pack-panel']) {
  assert.ok(html.indexOf('id="' + id + '"') > retired, id + ' must not be shown on the menu');
}
assert.doesNotMatch(html, /role="tab"/, 'the menu has no tabs');
assert.match(html, /<details class="panel more-menu" id="more-menu">/, 'More must start closed');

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

console.log('PASS: Maths Trainer one-button menu contracts');
