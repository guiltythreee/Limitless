import assert from "node:assert/strict";
import katex from "katex";
import { LESSONS } from "../app/wo200/learn/lessons.ts";

const topics = [];
for (let k = 1; k <= 7; k++) topics.push((await import(`../app/wo200/learn/data/t${k}.ts`)).default);

const manifestSrc = (await import("node:fs")).readFileSync(new URL("../app/courses/manifests/wo200.ts", import.meta.url), "utf8");
const manifestCounts = [...manifestSrc.matchAll(/id: "(m\d)", unitId: "m\d", num: \d, title: "[^"]+", count: (\d+), hasLesson: (true|false)/g)];
assert.equal(manifestCounts.length, 7);

const texOk = (src, where) => {
  const frags = [...src.matchAll(/\$\$([\s\S]+?)\$\$/g)].map((m) => m[1]);
  const rest = src.replace(/\$\$[\s\S]+?\$\$/g, " ");
  const dollars = rest.split("$").length - 1;
  assert.equal(dollars % 2, 0, `${where}: unbalanced $ delimiters`);
  for (const m of rest.matchAll(/\$([^$\n]+)\$/g)) frags.push(m[1]);
  for (const f of frags) {
    try { katex.renderToString(f, { throwOnError: true, displayMode: false }); }
    catch (e) { assert.fail(`${where}: LaTeX does not parse: ${f.slice(0, 80)} (${e.message})`); }
  }
};

let total = 0, longestCorrect = 0;
for (const [i, t] of topics.entries()) {
  const k = i + 1;
  assert.equal(t.id, `t${k}`); assert.equal(t.module, `m${k}`);
  const m = manifestCounts[i];
  assert.equal(m[1], `m${k}`); assert.equal(Number(m[2]), t.questions.length, `manifest count for m${k}`); assert.equal(m[3], "true");
  const subIds = new Set(t.subs.map((s) => s.id));
  const seq = [];
  const ids = new Set();
  t.questions.forEach((q, n) => {
    const w = `${q.id}`;
    assert.equal(q.id, `t${k}-${String(n + 1).padStart(2, "0")}`, `${w}: ids must be consecutive`);
    assert.ok(!ids.has(q.id), `${w}: duplicate id`); ids.add(q.id);
    assert.ok(subIds.has(q.sub), `${w}: unknown subtopic ${q.sub}`);
    assert.ok([1, 2, 3, 4].includes(q.diff) && [1, 2, 3, 4, 5].includes(q.qsLevel), `${w}: bad level`);
    assert.deepEqual(q.options.map((o) => o.label), ["a", "b", "c", "d"], `${w}: labels`);
    assert.equal(new Set(q.options.map((o) => o.text)).size, 4, `${w}: duplicate option texts`);
    assert.ok(q.options.every((o) => o.text.trim().length > 0), `${w}: empty option`);
    assert.ok("abcd".includes(q.answer), `${w}: answer`);
    const wrong = ["a", "b", "c", "d"].filter((l) => l !== q.answer);
    assert.deepEqual(Object.keys(q.distractors).sort(), wrong, `${w}: distractor notes must cover exactly the three wrong options`);
    assert.deepEqual(Object.keys(q.misconceptions).sort(), wrong, `${w}: misconception tags must match the wrong options`);
    for (const l of wrong) assert.ok(q.distractors[l].length >= 30, `${w}: distractor ${l} note too thin`);
    assert.ok(q.why.length >= 60, `${w}: explanation too thin`);
    assert.ok(q.text.length >= 25, `${w}: question too short`);
    for (const [name, text] of [["text", q.text], ["why", q.why], ["concept", q.concept ?? ""], ...q.options.map((o) => [`option ${o.label}`, o.text]), ...Object.entries(q.distractors).map(([l, d]) => [`note ${l}`, d])]) texOk(text, `${w} ${name}`);
    seq.push(q.answer);
    const lens = q.options.map((o) => o.text.length);
    if (lens[q.answer.charCodeAt(0) - 97] === Math.max(...lens) && lens.filter((x) => x === Math.max(...lens)).length === 1) longestCorrect++;
    total++;
  });
  // answer-position rules
  for (let j = 0; j + 3 < seq.length; j++) assert.ok(!(seq[j] === seq[j + 1] && seq[j] === seq[j + 2] && seq[j] === seq[j + 3]), `t${k}: run of four identical answers`);
  if (seq.length >= 8) for (let j = 0; j + 7 < seq.length; j++) {
    const win = seq.slice(j, j + 8);
    assert.equal(new Set(win).size, 4, `t${k}: window ${j} misses a position`);
    for (const c of "abcd") assert.ok(win.filter((x) => x === c).length <= 4, `t${k}: window ${j} overuses ${c}`);
  }
  const grams = []; for (let j = 0; j + 3 < seq.length; j++) grams.push(seq.slice(j, j + 4).join(""));
  assert.equal(new Set(grams).size, grams.length, `t${k}: repeated four-answer sequence`);
  const counts = "abcd".split("").map((c) => seq.filter((x) => x === c).length);
  assert.ok(Math.max(...counts) - Math.min(...counts) <= 2, `t${k}: answer positions unbalanced ${counts}`);
}
assert.equal(total, 126);
assert.ok(longestCorrect / total <= 0.5, `the correct option is the longest in ${(100 * longestCorrect / total).toFixed(0)}% of questions`);

// Independent spot checks of key numerical answers (recomputed here, not read from the generator).
const q = Object.fromEntries(topics.flatMap((t) => t.questions).map((x) => [x.id, x]));
const correct = (id) => q[id].options.find((o) => o.label === q[id].answer).text;
const near = (id, re) => assert.match(correct(id), re, `${id}: key ${correct(id)} should match ${re}`);
near("t1-04", /R_A=8\$ kN and \$R_B=4/);
near("t1-05", /^80 kN·m$/);
near("t1-10", /R_A=12\$ kN and \$R_B=24/);
near("t1-11", /27\.7 kN·m at \$x=3\.46\$ m/);
near("t2-04", /^138\.9 MPa$/);
near("t2-07", /^63\.57 mm$/);
near("t2-08", /^2\.14 kN\/m$/);
near("t3-04", /^2\.00 MPa$/);
near("t3-05", /^3\.40 MPa$/);
near("t3-11", /^7\.72 kN$/);
near("t4-05", /^2\.50 mm$/);
near("t4-06", /^0\.0020 rad$/);
near("t5-04", /^10\.19 MPa$/);
near("t5-11", /^3,979 N·m$/);
near("t5-12", /^72\.1 mm$/);
near("t6-03", /92\.43 MPa and 7\.57 MPa/);
near("t6-05", /42\.43 MPa and 50 MPa/);
near("t6-06", /^60\.98 MPa$/);
near("t7-03", /^86\.6 mm$/);
near("t7-07", /^6\.25 mm$/);
// A few closed-form recomputations
const I = 120 * 30 ** 3 / 12 + 3600 * (63.5714 - 15) ** 2 + 20 * 170 ** 3 / 12 + 3400 * (115 - 63.5714) ** 2;
assert.ok(Math.abs(8 * (90 * I / 136.4286) / 8000 ** 2 - 2.139) < 0.005, "inverted T UDL");
assert.ok(Math.abs(Math.hypot(30, 30) + 50 - 92.426) < 0.001, "principal stress");

// Lessons
assert.equal(LESSONS.length, 7);
LESSONS.forEach((l, i) => {
  assert.equal(l.id, `m${i + 1}`); assert.equal(l.num, i + 1);
  assert.ok(l.sections.length >= 3 && l.formulas.length >= 4 && l.memorise.length >= 5, `${l.id}: lesson too thin`);
  const all = [l.aim, ...l.sections.map((s) => s.p), ...l.formulas.map((f) => f.note ?? "")].join("\n");
  texOk(all, `${l.id} lesson`);
  for (const f of l.formulas) { try { katex.renderToString(f.expr, { throwOnError: true }); } catch (e) { assert.fail(`${l.id} formula ${f.name}: ${e.message}`); } }
  for (const s of l.sections) {
    const opens = (s.p.match(/^:::(?:definition|theorem|lemma|example|warning|note|assumption|takeaway)/gm) ?? []).length;
    const closes = (s.p.match(/^:::\s*$/gm) ?? []).length;
    assert.equal(opens, closes, `${l.id} "${s.h}": unbalanced ::: containers (${opens} open, ${closes} close)`);
  }
});
console.log(`WO200 question bank: ${total} questions in 7 modules and ${LESSONS.length} lessons validated.`);
