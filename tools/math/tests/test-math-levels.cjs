'use strict';
const assert = require('node:assert/strict');
const L = require('../levels.js');
const tiers = ['a', 'b', 'c', 'd'];
let ts = 0;
const row = (skill, t, r, time) => ({ primarySkillId: skill, t, r, time: time ?? 5, target: 10, independent: true, ts: ++ts });
const many = (n, ...args) => Array.from({ length: n }, () => row(...args));
const level = (rows) => L.evaluate(rows, tiers, 'b').x.tier;

assert.equal(level(many(4, 'x', 'b', 'correct')), 'b', 'four answers are not enough to move up');
assert.equal(level(many(5, 'x', 'b', 'correct')), 'c', 'five quick correct answers move up');
assert.equal(level(many(5, 'x', 'b', 'correct', 30)), 'b', 'slow correct answers do not move up');
assert.equal(level(many(2, 'x', 'b', 'wrong')), 'a', 'two misses move down');
assert.equal(level([...many(5, 'x', 'b', 'correct'), ...many(2, 'x', 'c', 'wrong')]), 'b', 'the level goes back down');
assert.equal(level([...many(5, 'x', 'b', 'correct'), ...many(5, 'x', 'c', 'correct'), ...many(5, 'x', 'd', 'correct')]), 'd', 'stops at the top');
assert.equal(level([row('x', 'b', 'correct'), ...many(5, 'x', 'd', 'wrong')]), 'b', 'answers at other levels are ignored');

const states = L.evaluate([
  ...many(3, 'miss', 'b', 'wrong'), ...many(3, 'slow', 'b', 'correct', 20), ...many(3, 'fine', 'b', 'correct', 2)
], tiers, 'b');
assert.deepEqual(L.weakest(states, 6).map((s) => [s.skillId, s.why]), [['miss', 'missed'], ['slow', 'slow']]);
console.log('Math levels tests passed');
