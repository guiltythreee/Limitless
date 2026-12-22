/**
 * Annotated, accessible SVG figures for Calculus.
 * Every figure carries: a title, a text alternative (<desc>), labelled axes with tick values,
 * direct labels on the key objects (so meaning is not carried by colour alone), and a
 * "What to notice" explanation. Curves are distinguished by dash style as well as weight.
 */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fmt = (n) => (Math.round(n * 10) / 10).toString();
let uid = 0;

export function figure({
  title, notice, alt, win: [a, b, c, d], xt = [], yt = [], curves = [], points = [], lines = [],
  bands = [], texts = [], w = 400, h = 270, xlabel = "x", ylabel = "y", raw = "", extra = "",
}) {
  const id = "calcfig" + (++uid);
  const L = 40, R = 16, T = 14, B = 34;
  const X = (x) => L + ((x - a) / (b - a)) * (w - L - R);
  const Y = (y) => T + ((d - y) / (d - c)) * (h - T - B);
  const f1 = (n) => n.toFixed(1);
  let s = "";
  for (const bd of bands) {
    const x0 = X(bd.x0 ?? a), x1 = X(bd.x1 ?? b), y0 = Y(bd.y1 ?? d), y1 = Y(bd.y0 ?? c);
    s += `<rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(x1 - x0)}" height="${f1(y1 - y0)}" fill="currentColor" opacity=".10"/>`;
    if (bd.label) s += `<text x="${f1(X(bd.lx ?? ((bd.x0 ?? a) + (bd.x1 ?? b)) / 2))}" y="${f1(Y(bd.ly ?? bd.y1 ?? d) + 12)}" text-anchor="middle" font-size="10" fill="currentColor">${esc(bd.label)}</text>`;
  }
  // axes (at 0 when visible, otherwise on the window edge) with arrowheads
  const ax = Y(Math.min(Math.max(0, c), d)), ay = X(Math.min(Math.max(0, a), b));
  s += `<g stroke="currentColor" stroke-width="1.2" fill="currentColor"><path d="M${f1(L)} ${f1(ax)}H${f1(w - R + 4)}M${f1(ay)} ${f1(h - B + 6)}V${f1(T - 6)}" fill="none"/>` +
    `<path d="M${f1(w - R + 8)} ${f1(ax)}l-7 -3.5v7z M${f1(ay)} ${f1(T - 10)}l-3.5 7h7z" stroke="none"/></g>`;
  s += `<text x="${f1(w - R - 2)}" y="${f1(ax - 7)}" text-anchor="end" font-size="11" font-style="italic" fill="currentColor">${esc(xlabel)}</text>`;
  s += `<text x="${f1(ay + 8)}" y="${f1(T + 4)}" font-size="11" font-style="italic" fill="currentColor">${esc(ylabel)}</text>`;
  for (const tk of xt) {
    const t = Array.isArray(tk) ? tk[0] : tk, lab = Array.isArray(tk) ? tk[1] : fmt(tk);
    s += `<path d="M${f1(X(t))} ${f1(ax - 3)}v6" stroke="currentColor"/>`;
    if (Math.abs(t) > 1e-9 || ay > L + 14) s += `<text x="${f1(X(t))}" y="${f1(ax + 16)}" text-anchor="middle" font-size="10" fill="currentColor">${esc(lab)}</text>`;
  }
  for (const tk of yt) {
    const t = Array.isArray(tk) ? tk[0] : tk, lab = Array.isArray(tk) ? tk[1] : fmt(tk);
    s += `<path d="M${f1(ay - 3)} ${f1(Y(t))}h6" stroke="currentColor"/>`;
    if (Math.abs(t) > 1e-9) s += `<text x="${f1(ay - 7)}" y="${f1(Y(t) + 3.5)}" text-anchor="end" font-size="10" fill="currentColor">${esc(lab)}</text>`;
  }
  for (const ln of lines) {
    const x1 = ln.x1 ?? ln.x ?? a, x2 = ln.x2 ?? ln.x ?? b, y1 = ln.y1 ?? ln.y ?? c, y2 = ln.y2 ?? ln.y ?? d;
    s += `<path d="M${f1(X(x1))} ${f1(Y(y1))}L${f1(X(x2))} ${f1(Y(y2))}" stroke="currentColor" stroke-width="${ln.width ?? 1.2}" ${ln.dash === false ? "" : 'stroke-dasharray="5 4"'} fill="none"/>`;
    if (ln.label) s += `<text x="${f1(X(ln.label[0]))}" y="${f1(Y(ln.label[1]))}" text-anchor="${ln.label[3] ?? "start"}" font-size="10.5" fill="currentColor">${esc(ln.label[2])}</text>`;
  }
  for (const cv of curves) {
    const lo = Math.max(a, cv.from ?? a), hi = Math.min(b, cv.to ?? b);
    let path = "";
    const N = cv.N ?? 240;
    // `pts` lets a caller sample unevenly (e.g. uniformly in 1/x near an essential singularity).
    // It is a list of x-values, or a list of such lists (each drawn as a separate stroke).
    const uniform = Array.from({ length: N + 1 }, (_, i) => lo + ((hi - lo) * i) / N);
    const segs = cv.pts ? (Array.isArray(cv.pts[0]) ? cv.pts : [cv.pts]) : [uniform];
    for (const samples of segs) {
      let pen = false, last = NaN;
      for (const x of samples) {
        if (x < lo || x > hi) { pen = false; continue; }
        const y = cv.fn(x);
        const bad = !Number.isFinite(y) || y < c - (d - c) * 0.05 || y > d + (d - c) * 0.05;
        if (bad || (!cv.pts && Number.isFinite(last) && Math.abs(y - last) > (d - c) / 2.5)) pen = false;
        if (!bad) { path += (pen ? "L" : "M") + f1(X(x)) + " " + f1(Y(y)); pen = true; }
        last = bad ? NaN : y;
      }
    }
    s += `<path d="${path}" fill="none" stroke="currentColor" stroke-width="${cv.width ?? 2.2}" ${cv.dash ? `stroke-dasharray="${cv.dash}"` : ""}/>`;
    if (cv.label) s += `<text x="${f1(X(cv.label[0]))}" y="${f1(Y(cv.label[1]))}" text-anchor="${cv.label[3] ?? "start"}" font-size="11" font-weight="600" fill="currentColor">${esc(cv.label[2])}</text>`;
  }
  for (const p of points) {
    s += `<circle cx="${f1(X(p.x))}" cy="${f1(Y(p.y))}" r="${p.r ?? 4}" fill="${p.open ? "var(--study-bg, #0b1220)" : "currentColor"}" stroke="currentColor" stroke-width="1.6"/>`;
    if (p.label) s += `<text x="${f1(X(p.x) + (p.dx ?? 7))}" y="${f1(Y(p.y) + (p.dy ?? -7))}" text-anchor="${p.anchor ?? "start"}" font-size="10.5" fill="currentColor">${esc(p.label)}</text>`;
  }
  for (const t of texts) s += `<text x="${f1(X(t.x))}" y="${f1(Y(t.y))}" text-anchor="${t.anchor ?? "start"}" font-size="${t.size ?? 10.5}" ${t.italic ? 'font-style="italic"' : ""} fill="currentColor">${esc(t.text)}</text>`;
  s += raw;
  return `<figure class="calc-fig"><svg viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="${id}t ${id}d"><title id="${id}t">${esc(title)}</title><desc id="${id}d">${esc(alt)}</desc>${s}</svg>` +
    `<figcaption><b>${esc(title)}.</b> ${notice}</figcaption>${extra}</figure>`;
}

/** A table figure for numerical evidence (e.g. values of f(x) as x approaches a). */
export function tableFigure({ title, alt, headers, rows, notice }) {
  const th = headers.map((h) => `<th scope="col">${h}</th>`).join("");
  const tr = rows.map((r) => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map((c) => `<td>${c}</td>`).join("")}</tr>`).join("");
  return `<figure class="calc-fig calc-fig-table"><table tabindex="0" aria-label="${esc(alt)}"><thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table>` +
    `<figcaption><b>${esc(title)}.</b> ${notice}</figcaption></figure>`;
}
