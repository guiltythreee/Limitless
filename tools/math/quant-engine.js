/* ==================================================================
   Math Trainer — Quant Prep question generators (pure, no DOM, no storage)

   Numbers are whole "units" plus a scale (units / scale), so decimals and
   fractions never pick up floating-point error. Answers use the same
   {n, d} shape as engine.js, so MathEngine.checkAnswer can mark them.
   ================================================================== */
(function (root, factory) {
  'use strict';
  var engine = root.MathEngine || (typeof module !== 'undefined' && module.exports ? require('./engine.js') : null);
  var api = factory(engine);
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.MathQuantEngine = api;
})(typeof window !== 'undefined' ? window : globalThis, function (E) {
  'use strict';

  var MINUS = '−', TIMES = '×', DIVIDE = '÷';

  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function rat(n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(n, d) || 1; return { n: n / g + 0, d: d / g }; }
  function show(n) { return n < 0 ? MINUS + Math.abs(n) : String(n); }
  function question(text, units, scale, extra) {
    var answer = rat(units, scale);
    var q = { text: text, units: units, scale: scale, answer: answer, answerText: E.ratToText(answer) };
    for (var k in extra) q[k] = extra[k];
    return q;
  }

  /* ---------- number sequences ---------- */
  var SEQUENCES = {
    arithmetic: function (r) {
      var a = r.int(-20, 60), d = r.int(3, 25) * (r.chance(0.3) ? -1 : 1), t = [];
      for (var i = 0; i < 6; i++) t.push(a + d * i);
      return { terms: t, rule: (d > 0 ? 'Add ' + d : 'Subtract ' + -d) + ' each time.' };
    },
    geometric: function (r) {
      var k = r.pick([2, 3, 4, -2, -3]), a = r.int(1, 7), t = [a];
      for (var i = 1; i < 6; i++) t.push(t[i - 1] * k);
      return { terms: t, rule: 'Multiply by ' + show(k) + ' each time.' };
    },
    secondDifference: function (r) {
      var v = r.int(1, 30), gap = r.int(2, 12), step = r.int(2, 7), t = [v];
      for (var i = 1; i < 6; i++) { v += gap; gap += step; t.push(v); }
      return { terms: t, rule: 'The differences themselves grow by ' + step + ' each time.' };
    },
    powers: function (r) {
      var p = r.chance(0.65) ? 2 : 3, start = r.int(1, p === 2 ? 9 : 4), c = r.int(-5, 9), t = [];
      for (var i = 0; i < 6; i++) t.push(Math.pow(start + i, p) + c);
      return { terms: t, rule: (p === 2 ? 'Squares' : 'Cubes') + ' of ' + start + ', ' + (start + 1) + ', ' + (start + 2) + ' …' +
        (c ? (c > 0 ? ' plus ' + c : ' minus ' + -c) : '') + '.' };
    },
    fibonacciLike: function (r) {
      var t = [r.int(1, 9), r.int(2, 12)];
      for (var i = 2; i < 7; i++) t.push(t[i - 1] + t[i - 2]);
      return { terms: t, rule: 'Each term is the sum of the two before it.' };
    },
    interleaved: function (r) {
      var a = r.int(2, 30), da = r.int(2, 9), b = r.int(40, 90), db = -r.int(2, 9), t = [];
      for (var i = 0; i < 4; i++) t.push(a + da * i, b + db * i);
      return { terms: t, rule: 'Two sequences take turns: one adds ' + da + ', the other subtracts ' + -db + '.' };
    },
    alternatingOps: function (r) {
      var v = r.int(2, 9), k = r.pick([2, 3]), c = r.int(1, 9), t = [v];
      for (var i = 1; i < 7; i++) { v = i % 2 ? v * k : v + c; t.push(v); }
      return { terms: t, rule: 'Take turns: multiply by ' + k + ', then add ' + c + '.' };
    },
    growingFactor: function (r) {
      var v = r.int(1, 6), t = [v];
      for (var i = 2; i < 7; i++) { v *= i; t.push(v); }
      return { terms: t, rule: 'Multiply by 2, then 3, then 4, and so on.' };
    },
    primes: function (r) {
      var primes = [];
      for (var n = 2; primes.length < 25; n++) if (primes.every(function (p) { return n % p; })) primes.push(n);
      var start = r.int(0, 12), c = r.int(0, 6), t = primes.slice(start, start + 6).map(function (p) { return p + c; });
      return { terms: t, rule: 'Consecutive primes' + (c ? ', each plus ' + c : '') + '.' };
    }
  };

  function sequence(r, family) {
    var name = family || r.pick(Object.keys(SEQUENCES));
    var s = SEQUENCES[name](r), answer = s.terms.pop();
    return question(s.terms.map(show).join(', ') + ', ?', answer, 1, { family: name, terms: s.terms, rule: s.rule });
  }

  /* ---------- missing number ---------- */
  function missing(r) {
    var kind = r.pick(['add', 'sub', 'mul', 'div']), a, b;
    if (kind === 'add') { a = r.int(12, 499); b = r.int(12, 499); return question('? + ' + b + ' = ' + (a + b), a, 1, {}); }
    if (kind === 'sub') { a = r.int(100, 999); b = r.int(12, a - 10); return question(a + ' ' + MINUS + ' ? = ' + (a - b), b, 1, {}); }
    a = r.int(3, 40); b = r.int(3, 19);
    if (kind === 'mul') return question('? ' + TIMES + ' ' + b + ' = ' + (a * b), a, 1, {});
    return question('? ' + DIVIDE + ' ' + b + ' = ' + a, a * b, 1, {});
  }

  /* ---------- 2-minute benchmark: Zetamac's default ranges ---------- */
  function benchmark(r) {
    var kind = r.pick(['add', 'sub', 'mul', 'div']), a, b;
    if (kind === 'add' || kind === 'sub') {
      a = r.int(2, 100); b = r.int(2, 100);
      return kind === 'add' ? question(a + ' + ' + b, a + b, 1, {}) : question((a + b) + ' ' + MINUS + ' ' + a, b, 1, {});
    }
    a = r.int(2, 12); b = r.int(2, 100);
    return kind === 'mul' ? question(a + ' ' + TIMES + ' ' + b, a * b, 1, {}) : question((a * b) + ' ' + DIVIDE + ' ' + a, b, 1, {});
  }

  /* ---------- 80 in 8: four operations, decimals, fractions, four choices ---------- */
  function dec(units, scale) { return E.ratToText(rat(units, scale)); }

  function arithmetic(r) {
    var kind = r.pick(['add', 'sub', 'mul', 'mul', 'div', 'decAdd', 'decMul', 'decDiv', 'frac', 'missing']), a, b, c, d;
    if (kind === 'add') { a = r.int(27, 989); b = r.int(27, 989); return question(a + ' + ' + b, a + b, 1, {}); }
    if (kind === 'sub') { a = r.int(100, 999); b = r.int(27, a - 9); return question(a + ' ' + MINUS + ' ' + b, a - b, 1, {}); }
    if (kind === 'mul') { a = r.int(12, 99); b = r.int(3, 49); return question(a + ' ' + TIMES + ' ' + b, a * b, 1, {}); }
    if (kind === 'div') { a = r.int(6, 49); b = r.int(3, 19); return question((a * b) + ' ' + DIVIDE + ' ' + b, a, 1, {}); }
    if (kind === 'decAdd') { a = r.int(11, 999); b = r.int(11, 999); return question(dec(a, 10) + ' + ' + dec(b, 100), a * 10 + b, 100, {}); }
    if (kind === 'decMul') { a = r.int(12, 99); b = r.int(3, 25); return question(dec(a, 10) + ' ' + TIMES + ' ' + dec(b, 10), a * b, 100, {}); }
    if (kind === 'decDiv') { a = r.int(3, 40); b = r.pick([2, 4, 5, 8, 15, 25]); return question(dec(a * b, 100) + ' ' + DIVIDE + ' ' + dec(b, 100), a, 1, {}); }
    if (kind === 'frac') {
      b = r.int(2, 9); d = r.int(2, 9); if (b === d) d = b + 1;
      a = r.int(1, b - 1); c = r.int(1, d - 1);
      return question(a + '/' + b + ' + ' + c + '/' + d, a * d + c * b, b * d, { fraction: true });
    }
    return missing(r);
  }

  /* Wrong choices sit near the answer. The answer's place when the four are
     sorted is random, so "pick the middle one" is not a strategy. */
  function choices(q, r) {
    var u = q.units;
    var offsets = [1, 2, 3, 9, 10, 11, 20];
    if (Math.abs(u) >= 300) offsets.push(90, 100);
    var room = u > 0 ? offsets.filter(function (o) { return u - o > 0; }) : offsets;
    var below = Math.min(r.int(0, 3), room.length);
    var picked = [u];
    function take(pool, sign, count) {
      var left = pool.slice();
      for (var i = 0; i < count && left.length; i++) picked.push(u + sign * left.splice(r.int(0, left.length - 1), 1)[0]);
    }
    take(room, -1, below);
    take(offsets, 1, 3 - below);
    var out = picked.map(function (v) {
      var x = rat(v, q.scale);
      return { value: x, text: q.fraction && x.d !== 1 ? x.n + '/' + x.d : E.ratToText(x), correct: v === u };
    });
    for (var i = out.length - 1; i > 0; i--) { var j = r.int(0, i), t = out[i]; out[i] = out[j]; out[j] = t; }
    return out;
  }

  var MODES = {
    benchmark: { name: '2-minute benchmark', desc: 'Zetamac’s default ranges. One point per correct answer.', seconds: 120, make: benchmark },
    eighty: { name: '80 in 8, multiple choice', desc: '80 questions, 8 minutes, four choices. Right +1, wrong −1, skip 0.', seconds: 480, count: 80, make: arithmetic, mc: true, penalty: true },
    sequences: { name: 'Number sequences', desc: '26 patterns in 25 minutes. Right +1, wrong −1. A miss shows the rule.', seconds: 1500, count: 26, make: sequence, mc: true, penalty: true, explain: true },
    missing: { name: 'Missing number', desc: 'Find the blank, for two minutes. One point each.', seconds: 120, make: missing }
  };

  return { MODES: MODES, SEQUENCES: SEQUENCES, sequence: sequence, missing: missing, benchmark: benchmark, arithmetic: arithmetic, choices: choices };
});
