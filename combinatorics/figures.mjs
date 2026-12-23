/** Standard counting diagrams, drawn as inline SVG. */
const B = "#4c8dff", O = "#e8833a";
const fig = (cap, w, h, body) =>
  `<figure style="margin:1rem 0;max-width:420px"><svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${cap}" font-family="sans-serif" font-size="12" fill="currentColor">${body}</svg><figcaption>${cap}</figcaption></figure>`;
const line = (x1, y1, x2, y2, c = "currentColor", w = 1.2, o = 0.7) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" opacity="${o}"/>`;
const txt = (x, y, t, a = "middle") => `<text x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;

// Tree diagram: levels = [[labels...] per node at that level is implied by branching]
function tree(cap, stages) {
  const W = 400, H = 210, xs = stages.map((_, i) => 20 + i * ((W - 190) / Math.max(1, stages.length - 1)));
  let leaves = stages.reduce((n, s) => n * s.length, 1), body = "", id = 0;
  function go(level, parentX, parentY, yTop, yBot) {
    if (level === stages.length) return;
    const k = stages[level].length, h = (yBot - yTop) / k;
    stages[level].forEach((lab, i) => {
      const y = yTop + h * (i + 0.5), x = xs[level] + 40;
      if (level > 0 || true) body += line(parentX, parentY, x - 6, y);
      body += `<circle cx="${x - 6}" cy="${y}" r="3" fill="${B}"/>` + txt(x + 4, y + 4, lab, "start");
      go(level + 1, x + 4 + lab.length * 6.5, y, yTop + h * i, yTop + h * (i + 1));
    });
  }
  go(0, 10, H / 2, 10, H - 10);
  return fig(cap, W, H, body);
}
// Pentagon with all pairs joined: C(5,2) = 10 chords.
function pentagon() {
  const cx = 160, cy = 105, R = 80, P = [..."ABCDE"].map((l, i) => {
    const a = -Math.PI / 2 + i * 2 * Math.PI / 5; return [cx + R * Math.cos(a), cy + R * Math.sin(a), l];
  });
  let b = "";
  for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) b += line(P[i][0], P[i][1], P[j][0], P[j][1], B, 1.6, 0.8);
  for (const [x, y, l] of P) b += `<circle cx="${x}" cy="${y}" r="5" fill="${O}"/>` + txt(x + (x < cx ? -12 : x > cx ? 12 : 0), y + (y < cy ? -9 : 17), l);
  return fig("Choosing 2 of 5 people: each of the 10 lines is one pair, so C(5,2) = 10.", 320, 210, b);
}
function orders() {
  const L = ["ABC", "ACB", "BAC", "BCA", "CAB", "CBA"]; let b = txt(160, 24, "First letter: 3 choices, then 2, then 1");
  L.forEach((w, i) => { const x = 60 + (i % 3) * 100, y = 70 + Math.floor(i / 3) * 50;
    b += `<rect x="${x - 34}" y="${y - 22}" width="68" height="36" rx="8" fill="none" stroke="${B}" stroke-width="1.6"/>` + `<text x="${x}" y="${y + 2}" text-anchor="middle" font-size="18" letter-spacing="3">${w}</text>`; });
  return fig("The 3! = 6 arrangements of A, B, C.", 320, 150, b);
}
function board() {
  const s = 24, ox = 40, oy = 20; let b = "";
  for (let i = 0; i <= 8; i++) b += line(ox, oy + i * s, ox + 8 * s, oy + i * s, "currentColor", 1, 0.3) + line(ox + i * s, oy, ox + i * s, oy + 8 * s, "currentColor", 1, 0.3);
  b += `<rect x="${ox + 2 * s}" y="${oy + 3 * s}" width="${4 * s}" height="${3 * s}" fill="${O}" fill-opacity=".35" stroke="${O}" stroke-width="2.5"/>`;
  return fig("A rectangle on an 8 × 8 board is fixed by 2 of the 9 vertical and 2 of the 9 horizontal lines: C(9,2)² = 1296.", 260, 230, b);
}
function pascal(rows = 7) {
  const W = 320, H = 20 + rows * 26; let b = "", prev = [1];
  for (let n = 0; n < rows; n++) {
    const row = n === 0 ? [1] : [1, ...prev.slice(1).map((v, i) => prev[i] + v), 1];
    row.forEach((v, k) => { b += txt(W / 2 + (k - n / 2) * 42, 24 + n * 26, v); });
    prev = row;
  }
  return fig("Pascal's triangle: each entry is the sum of the two above it (row n lists C(n, k)).", W, H, b);
}
function lattice() {
  const n = 3, s = 48, ox = 60, oy = 30; let b = "";
  for (let i = 0; i <= n; i++) b += line(ox, oy + i * s, ox + n * s, oy + i * s, "currentColor", 1, 0.3) + line(ox + i * s, oy, ox + i * s, oy + n * s, "currentColor", 1, 0.3);
  const path = "RRURUU"; let x = 0, y = 0, d = `M${ox} ${oy + n * s}`;
  for (const c of path) { c === "R" ? x++ : y++; d += `L${ox + x * s} ${oy + (n - y) * s}`; }
  b += `<path d="${d}" fill="none" stroke="${O}" stroke-width="3"/>` + `<circle cx="${ox}" cy="${oy + n * s}" r="5" fill="${B}"/><circle cx="${ox + n * s}" cy="${oy}" r="5" fill="${B}"/>`;
  b += txt(ox - 14, oy + n * s + 4, "A") + txt(ox + n * s + 14, oy + 4, "B");
  return fig("One path from A to B is RRURUU. Choosing which 3 of the 6 steps are R gives C(6,3) = 20 paths.", 320, 210, b);
}
function starsbars() {
  const seq = ["s","s","s","b","s","s","s","s","b","s","b","s","s"];
  const W = 372, H = 112, x0 = 26, dx = 26;
  let body = "", child = 1, count = 0, firstX = x0;
  seq.forEach((t, i) => {
    const x = x0 + i * dx;
    if (t === "s") { body += `<circle cx="${x}" cy="38" r="8" fill="${B}"/>`; count++; }
    else {
      body += line(x, 20, x, 56, O, 3, 1);
      body += txt((firstX + x - dx) / 2, 84, `child ${child}: ${count}`);
      child++; count = 0; firstX = x + dx;
    }
  });
  body += txt((firstX + x0 + (seq.length - 1) * dx) / 2, 84, `child ${child}: ${count}`);
  return fig("10 sweets for 4 children: 10 stars and 3 bars in a row. The bars split the stars into groups of 3, 4, 1 and 2. Choosing which 3 of the 13 places hold the bars gives C(13, 3) = 286.", W, H, body);
}

function venn3() {
  const W = 320, H = 268, cA = [115, 100], cB = [205, 100], cC = [160, 170], R = 70, G = "#4caf7d";
  const circle = (c, col) => `<circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="${col}" fill-opacity="0.22" stroke="${col}" stroke-width="1.6"/>`;
  let body = `<rect x="4" y="4" width="${W - 8}" height="${H - 8}" fill="none" stroke="currentColor" stroke-opacity="0.35"/>`;
  body += circle(cA, B) + circle(cB, O) + circle(cC, G);
  body += txt(62, 20, "multiples of 2") + txt(258, 20, "multiples of 3") + txt(160, 256, "multiples of 5");
  body += txt(84, 92, "27") + txt(238, 92, "14") + txt(160, 222, "7");
  body += txt(160, 72, "13") + txt(120, 152, "7") + txt(200, 152, "3") + txt(160, 120, "3");
  body += txt(36, 246, "none: 26", "start");
  return fig("Numbers 1 to 100 sorted by divisibility by 2, 3 and 5. The seven regions inside the circles hold 27, 14, 7, 13, 7, 3 and 3 numbers, which add to 74. The 26 numbers outside all three circles have none of these factors.", W, H, body);
}

function tilings() {
  const rows = [["s","s","s","s"],["s","s","d"],["s","d","s"],["d","s","s"],["d","d"]];
  const W = 320, H = 190, x0 = 120, cw = 40, ch = 22;
  let body = "";
  rows.forEach((row, i) => {
    const y = 12 + i * 34; let x = x0, label = [];
    row.forEach((p) => {
      const w = p === "d" ? 2 * cw : cw;
      body += `<rect x="${x + 2}" y="${y}" width="${w - 4}" height="${ch}" rx="4" fill="${p === "d" ? O : B}" fill-opacity="0.75"/>`;
      label.push(p === "d" ? 2 : 1); x += w;
    });
    body += txt(x0 - 12, y + 16, label.join("+"), "end");
  });
  return fig("The 5 ways to tile a strip of length 4 with squares (blue, length 1) and dominoes (orange, length 2). Each row is labelled with its piece lengths, for example 1+1+2. Counting by the last piece gives a(4) = a(3) + a(2) = 3 + 2.", W, H, body);
}

function pigeons() {
  const W = 340, H = 150, counts = [1, 2, 1, 1], x0 = 22, bw = 64, gap = 16;
  let body = "";
  counts.forEach((c, i) => {
    const x = x0 + i * (bw + gap), crowded = c > 1;
    body += `<rect x="${x}" y="70" width="${bw}" height="48" rx="8" fill="${crowded ? O : "none"}" fill-opacity="0.18" stroke="${crowded ? O : "currentColor"}" stroke-width="1.6" stroke-opacity="${crowded ? 1 : 0.6}"/>`;
    for (let j = 0; j < c; j++) body += `<circle cx="${x + bw / 2 + (j - (c - 1) / 2) * 22}" cy="94" r="9" fill="${B}"/>`;
    body += txt(x + bw / 2, 136, "hole " + (i + 1));
  });
  body += txt(W / 2, 30, "5 pigeons, 4 holes");
  body += txt(W / 2, 50, "some hole must hold 2 or more");
  return fig("Five pigeons in four holes. Holes 1, 3 and 4 hold one pigeon each and hole 2, drawn with an orange outline and shading, holds two. However the pigeons are placed, at least one hole has two or more.", W, H, body);
}

function dice() {
  const W = 270, H = 262, x0 = 40, y0 = 40, cs = 36;
  let body = txt(x0 + 3 * cs, 16, "second die");
  for (let a = 1; a <= 6; a++) {
    body += txt(x0 + (a - 0.5) * cs, y0 - 8, a) + txt(x0 - 14, y0 + (a - 0.5) * cs + 4, a);
    for (let b = 1; b <= 6; b++) {
      const hit = a + b === 7;
      body += `<rect x="${x0 + (b - 1) * cs}" y="${y0 + (a - 1) * cs}" width="${cs}" height="${cs}" fill="${hit ? O : "none"}" fill-opacity="0.3" stroke="currentColor" stroke-opacity="0.35"/>`;
      body += txt(x0 + (b - 0.5) * cs, y0 + (a - 0.5) * cs + 4, a + b);
    }
  }
  body += txt(14, y0 - 8, "1st");
  return fig("A 6 by 6 table of the totals of two dice, with the first die down the side and the second across the top. The six cells that total 7 lie on one diagonal and are shaded; their number, 6, is the coefficient of x^7 in (x + x^2 + ... + x^6)^2.", W, H, body);
}

export const FIGURES = {
  counting: [tree("Tree diagram: 2 starters, then 3 mains, gives 2 × 3 = 6 meals.", [["soup", "salad"], ["fish", "pasta", "curry"]])],
  permutations: [orders()],
  combinations: [pentagon(), board()],
  binomial: [pascal(), lattice()],
  "stars-bars": [starsbars()],
  inclusion: [venn3()],
  recurrence: [tilings()],
  pigeonhole: [pigeons()],
  generating: [dice()],
};
