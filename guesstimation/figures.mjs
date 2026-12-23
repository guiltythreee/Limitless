/** Guesstimation diagrams, drawn as inline SVG with text labels (meaning is never colour-only). */
const B = "#4c8dff", O = "#e8833a";
const fig = (cap, w, h, body) =>
  `<figure style="margin:1rem 0;max-width:460px"><svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${cap}" font-family="sans-serif" font-size="12" fill="currentColor">${body}</svg><figcaption>${cap}</figcaption></figure>`;
const line = (x1, y1, x2, y2, c = "currentColor", w = 1.2, o = 0.7) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" opacity="${o}"/>`;
const txt = (x, y, t, a = "middle") => `<text x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const box = (x, y, w, h, c = B) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="none" stroke="${c}" stroke-width="1.6"/>`;

// Order-of-magnitude ladder: log scale with labelled anchors.
function ladder() {
  const items = [["1 minute", 60], ["1 day", 8.64e4], ["1 year", 3.15e7], ["Light, Earth to Sun", 500]];
  const lo = 1, hi = 8, X = (v) => 30 + (Math.log10(v) - lo) / (hi - lo) * 360;
  let b = line(30, 70, 390, 70, "currentColor", 1.6, 0.8);
  for (let p = 1; p <= 8; p++) b += line(X(10 ** p), 64, X(10 ** p), 76) + txt(X(10 ** p), 92, "10^" + p);
  items.forEach(([lab, v], i) => {
    const x = X(v), up = i % 2 === 0;
    b += `<circle cx="${x}" cy="70" r="4" fill="${O}"/>` + line(x, 70, x, up ? 40 : 108, O, 1, 0.9) + txt(x, up ? 34 : 122, lab);
  });
  return fig("Seconds on a log scale: each tick is ten times the last. One day is about 10^5 s and one year about 3×10^7 s.", 420, 136, b);
}

// Decomposition tree for the tea example.
function tree() {
  let b = box(140, 8, 140, 34) + txt(210, 30, "Cups per day");
  [[40, "People"], [160, "Fraction who drink"], [300, "Cups each"]].forEach(([x, t], i) => {
    const cx = [70, 210, 350][i];
    b += line(210, 42, cx, 80) + box(x - (i === 1 ? 5 : 0), 80, i === 1 ? 140 : 100, 34, O) + txt(cx, 102, t);
  });
  b += txt(70, 138, "1.4×10^9") + txt(210, 138, "about 0.6") + txt(350, 138, "about 2");
  b += txt(210, 168, "1.4×10^9 × 0.6 × 2 ≈ 1.7×10^9");
  return fig("Decomposition tree: split the unknown into three factors you can estimate, then multiply.", 420, 182, b);
}

// Error factor bands around the true value on a log scale.
function bands() {
  const X = (f) => 210 + Math.log10(f) / Math.log10(10) * 170;
  let b = line(30, 60, 390, 60, "currentColor", 1.6, 0.8);
  [[10, "10×"], [3, "3×"], [1.5, "1.5×"], [1, "true"], [1 / 1.5, "1.5×"], [1 / 3, "3×"], [1 / 10, "10×"]].forEach(([f, lab]) => {
    b += line(X(f), 52, X(f), 68) + txt(X(f), 86, lab);
  });
  b += `<circle cx="${X(1)}" cy="60" r="5" fill="${O}"/>`;
  b += `<rect x="${X(1 / 1.5)}" y="40" width="${X(1.5) - X(1 / 1.5)}" height="8" fill="${B}" opacity="0.8"/>` + txt(X(1), 30, "Excellent (within 1.5×)");
  b += `<rect x="${X(1 / 3)}" y="100" width="${X(3) - X(1 / 3)}" height="8" fill="${B}" opacity="0.45"/>` + txt(X(1), 124, "Good (within 3×)  inside Right order (within 10×)");
  return fig("Error-factor bands around the true value on a log scale: the bands are symmetric in ratio, not in difference.", 420, 138, b);
}

// Funnel: population narrowed to rupees, with the running value at each step.
function funnel() {
  const rows = [["People", "2×10^6", 20], ["Households (÷4)", "5×10^5", 55], ["Buying households (÷10)", "5×10^4", 90], ["Cans a year (×104)", "5.2×10^6", 125], ["Rupees a year (×40)", "2.08×10^8", 160]];
  let b = "";
  rows.forEach(([lab, val, y], i) => {
    const w = 300 - i * 38, x = 60 + (300 - w) / 2;
    b += box(x, y, w, 28, i === rows.length - 1 ? O : B) + txt(210, y + 18, lab + ":  " + val);
    if (i < rows.length - 1) b += line(210, y + 28, 210, y + 35);
  });
  return fig("Market-sizing funnel: each step narrows the count or converts it to the next unit; the last box is the answer in rupees.", 420, 200, b);
}

export const FIGURES = {
  "powers-of-ten": [ladder()],
  "decomposition": [tree()],
  "rates-areas-volumes": [],
  "bounds-and-error": [bands()],
  "market-sizing": [funnel()],
  "estimation-under-uncertainty": []
};
