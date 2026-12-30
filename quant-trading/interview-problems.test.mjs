import assert from "node:assert/strict";
import { PROBLEMS, isCorrect, parseAnswer, pickSet } from "./interview-problems.mjs";

const faces = [1, 2, 3, 4, 5, 6];
const mean = (list) => list.reduce((a, b) => a + b, 0) / list.length;
const pairs = faces.flatMap((a) => faces.map((b) => [a, b]));
let seed = 7;
const rnd = () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };
const simulate = (trial, n = 400000) => { let t = 0; for (let i = 0; i < n; i += 1) t += trial(); return t / n; };
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i -= 1) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const stop = (r, b) => (r + b === 0 ? 0 : Math.max(0, (r ? (r / (r + b)) * (1 + stop(r - 1, b)) : 0) + (b ? (b / (r + b)) * (-1 + stop(r, b - 1)) : 0)));
const run = (length) => { let streak = 0, n = 0; while (streak < length) { n += 1; streak = rnd() < 0.5 ? streak + 1 : 0; } return n; };
const walk = (start, goal, win) => { let x = start; while (x > 0 && x < goal) x += rnd() < win ? 1 : -1; return x === goal ? 1 : 0; };
let paid = 0; for (let i = 0; i < 200; i += 1) paid = mean(faces.map((f) => Math.max(f, paid - 1)));
const rate = (numerator, denominator) => numerator / denominator;
const deals = []; for (let a = 0; a < 52; a += 1) for (let b = a + 1; b < 52; b += 1) deals.push([a < 4, b < 4]);
const sixes = pairs.filter((x) => x.includes(6));
const bayes = (prior) => rate(prior * 0.6, prior * 0.6 + (1 - prior) * 0.4);

const check = {
  "max-two": mean(pairs.map((x) => Math.max(...x))),
  "reroll-once": mean(faces.map((f) => Math.max(f, 3.5))),
  "paid-reroll": paid,
  "stop-cards": stop(3, 3),
  "card-sides": rate(2, [1, 1, 1].length),
  "double-head": rate(1, 1 + 999 * 0.5 ** 10),
  aces: rate(deals.filter((d) => d[0] && d[1]).length, deals.filter((d) => d[0] || d[1]).length),
  "even-rolls": (() => { let n = 0, total = 0; while (total < 100000) { let k = 0, ok = true, f; do { f = 1 + Math.floor(rnd() * 6); k += 1; if (f % 2) ok = false; } while (ok && f !== 6); if (ok) { n += k; total += 1; } } return n / total; })(),
  "six-sum": rate(sixes.filter((x) => x[0] + x[1] >= 10).length, sixes.length),
  "monty-random": (() => { let win = 0, seen = 0; for (let i = 0; i < 300000; i += 1) { const prize = Math.floor(rnd() * 3), open = 1 + Math.floor(rnd() * 2); if (open === prize) continue; seen += 1; if (prize === 3 - open) win += 1; } return win / seen; })(),
  hh: simulate(() => run(2)),
  hhh: simulate(() => run(3)),
  "hh-th": simulate(() => { let a = rnd() < 0.5, b = rnd() < 0.5; while (!b) { a = b; b = rnd() < 0.5; } return a ? 1 : 0; }),
  ruin: simulate(() => walk(3, 10, 0.5), 100000),
  "ruin-biased": simulate(() => walk(2, 4, 0.6)),
  coupon: simulate(() => { const s = new Set(); let n = 0; while (s.size < 6) { s.add(Math.floor(rnd() * 6)); n += 1; } return n; }),
  "first-ace": simulate(() => shuffle([...Array(52).keys()]).findIndex((c) => c < 4) + 1, 100000),
  "second-ace": rate(4, 52),
  airplane: simulate(() => { const free = new Set([...Array(20).keys()]); for (let i = 0; i < 19; i += 1) { let seat = i; if (i === 0 || !free.has(i)) { const list = [...free]; seat = list[Math.floor(rnd() * list.length)]; } free.delete(seat); } return free.has(19) ? 1 : 0; }),
  ants: rate([0, 1, 2, 3, 4, 5, 6, 7].filter((m) => m === 0 || m === 7).length, 8),
  triangle: simulate(() => { const [a, b] = [rnd(), rnd()].sort(); return Math.max(a, b - a, 1 - b) < 0.5 ? 1 : 0; }),
  "max-uniform": simulate(() => Math.max(rnd(), rnd(), rnd())),
  gap: simulate(() => Math.abs(rnd() - rnd())),
  kelly: (() => { let best = 0, f = 0; for (let x = 0; x < 0.99; x += 0.001) { const g = 0.6 * Math.log(1 + x) + 0.4 * Math.log(1 - x); if (g > best) { best = g; f = x; } } return f; })(),
  product: mean(pairs.map(([a, b]) => a * b)),
  "three-dice": mean(pairs.map(([a, b]) => 6 + a + b)),
  "informed-ask": 100 * bayes(0.5),
  "second-buy": 100 * bayes(bayes(0.5)),
  "winners-curse": (() => { let best = 0, bid = 0; for (let b = 0; b <= 100; b += 1) { let profit = 0; for (let v = 0.005; v <= b; v += 0.01) profit += 1.5 * v - b; if (profit > best) { best = profit; bid = b; } } return bid; })(),
  "poisson-none": (() => { const n = 100000; return (1 - 2 / n) ** n; })(),
  "heads-variance": mean([...Array(1024).keys()].map((m) => ([...m.toString(2)].filter((c) => c === "1").length - 5) ** 2)),
  "die-then-coins": simulate(() => { const n = 1 + Math.floor(rnd() * 6); let h = 0; for (let i = 0; i < n; i += 1) if (rnd() < 0.5) h += 1; return h; }),
  "weather-chain": (() => { let s = 0; for (let i = 0; i < 200; i += 1) s = 0.9 * s + 0.5 * (1 - s); return s; })(),
  "cube-ant": simulate(() => { let at = 0, n = 0; while (at !== 7) { at ^= 1 << Math.floor(rnd() * 3); n += 1; } return n; }),
  "sum-under-half": simulate(() => (rnd() + rnd() < 0.5 ? 1 : 0)),
  "quote-profit": 8 - mean(pairs.map(([a, b]) => a + b)),
  "best-spread": (() => { let best = 0, at = 0; for (let x = 0; x <= 10; x += 0.01) if (x * (1 - x / 10) > best) { best = x * (1 - x / 10); at = x; } return at; })(),
  "long-risk": Math.sqrt(mean([20 ** 2, (-20) ** 2])),
  reservation: 100 - 3 * 0.5,
  "kelly-odds": (() => { let best = 0, at = 0; for (let f = 0; f < 0.99; f += 0.001) { const g = 0.5 * Math.log(1 + 2 * f) + 0.5 * Math.log(1 - f); if (g > best) { best = g; at = f; } } return at; })(),
  "mixed-coin": (() => { let best = -9, at = 0; for (let x = 0; x <= 1; x += 0.001) { const worst = Math.min(3 * x - 2 * (1 - x), -2 * x + (1 - x)); if (worst > best) { best = worst; at = x; } } return at; })(),
  "first-price": (() => { let best = 0, at = 0; for (let b = 0; b <= 0.5; b += 0.001) if ((0.8 - b) * 2 * b > best) { best = (0.8 - b) * 2 * b; at = b; } return at; })(),
  "spread-die": Math.sqrt(mean(faces.map((f) => (f - 3.5) ** 2))),
};

assert.equal(new Set(PROBLEMS.map((x) => x.id)).size, PROBLEMS.length);
for (const problem of PROBLEMS) {
  assert.ok(problem.id in check, `unchecked answer: ${problem.id}`);
  const tolerance = Math.max(0.02, problem.answer * 0.01);
  assert.ok(Math.abs(check[problem.id] - problem.answer) <= tolerance, `${problem.id}: stated ${problem.answer}, computed ${check[problem.id]}`);
  for (const key of ["q", "shown", "hint", "solution", "follow", "followAnswer"]) assert.ok(problem[key], `${problem.id} ${key}`);
}
assert.equal(parseAnswer("1/4"), 0.25);
assert.equal(parseAnswer(" 25% "), 0.25);
assert.equal(parseAnswer("abc"), null);
assert.equal(isCorrect(PROBLEMS[0], 4.47), true);
assert.equal(isCorrect(PROBLEMS[0], 4.4), false);
const set = pickSet({ gap: "missed" }, () => 0.5);
assert.equal(set.length, 5);
assert.equal(set[0].id, "gap", "missed problems come back first");
assert.equal(new Set(set.map((x) => x.topic)).size, 5);
console.log(`Interview problems: ${PROBLEMS.length} answers recomputed.`);
