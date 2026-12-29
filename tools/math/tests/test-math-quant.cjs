'use strict';
const assert = require('node:assert');
const E = require('../engine.js');
const Q = require('../quant-engine.js');

const rng = E.makeRng(12345);
const value = text => Function('"use strict";return (' + text.replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/') + ')')();
const close = (a, b) => Math.abs(a - b) < 1e-9;

// Arithmetic, benchmark and missing-number answers satisfy the printed question.
for (let i = 0; i < 6000; i++) {
  for (const make of [Q.arithmetic, Q.benchmark, Q.missing]) {
    const q = make(rng);
    const answer = q.answer.n / q.answer.d;
    if (q.text.includes('?')) {
      const [left, right] = q.text.split('=');
      assert(close(value(left.replace('?', '(' + answer + ')')), value(right)), q.text + ' -> ' + answer);
    } else assert(close(value(q.text), answer), q.text + ' -> ' + answer);
    assert.strictEqual(E.checkAnswer(q, q.answerText, true).status, 'correct', q.text);
  }
}

// Every sequence family obeys its own rule, including the hidden next term.
const diffs = t => t.slice(1).map((x, i) => x - t[i]);
const same = a => a.every(x => close(x, a[0]));
const holds = {
  arithmetic: t => same(diffs(t)),
  geometric: t => same(t.slice(1).map((x, i) => x / t[i])),
  secondDifference: t => same(diffs(diffs(t))),
  powers: t => same(diffs(diffs(t))) || same(diffs(diffs(diffs(t)))),
  fibonacciLike: t => t.slice(2).every((x, i) => x === t[i] + t[i + 1]),
  interleaved: t => [0, 1].every(p => same(diffs(t.filter((_, i) => i % 2 === p)))),
  alternatingOps: t => same(t.filter((_, i) => i % 2).map((x, i) => x / t[2 * i])) &&
    same(t.slice(2).filter((_, i) => i % 2 === 0).map((x, i) => x - t[2 * i + 1])),
  growingFactor: t => t.slice(1).every((x, i) => x === t[i] * (i + 2)),
  primes: t => {
    const primes = [];
    for (let n = 2; primes.length < 30; n++) if (primes.every(p => n % p)) primes.push(n);
    return primes.some((_, s) => same(t.map((x, i) => x - primes[s + i])));
  }
};
assert.deepStrictEqual(Object.keys(holds).sort(), Object.keys(Q.SEQUENCES).sort());
for (const family of Object.keys(holds)) {
  for (let i = 0; i < 500; i++) {
    const q = Q.sequence(rng, family);
    assert(holds[family](q.terms.concat(q.units)), family + ': ' + q.text + ' -> ' + q.units);
    assert(q.rule);
  }
}

// Four distinct choices, one correct, and its sorted position is spread out.
const places = [0, 0, 0, 0];
let big = 0;
for (let i = 0; i < 8000; i++) {
  const q = i % 2 ? Q.arithmetic(rng) : Q.sequence(rng);
  const options = Q.choices(q, rng);
  assert.strictEqual(options.length, 4, q.text);
  assert.strictEqual(new Set(options.map(o => o.value.n + '/' + o.value.d)).size, 4, q.text);
  assert.strictEqual(options.filter(o => o.correct).length, 1);
  if (q.units >= 100) {
    big++;
    const sorted = options.slice().sort((a, b) => a.value.n / a.value.d - b.value.n / b.value.d);
    places[sorted.findIndex(o => o.correct)]++;
  }
}
for (const count of places) assert(Math.abs(count / big - 0.25) < 0.04, 'answer position is predictable: ' + places);

console.log('Quant prep generator tests passed.');
