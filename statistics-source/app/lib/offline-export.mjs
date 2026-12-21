const MAX_CHAPTER_BYTES = 1_500_000;
const ID_PATTERN = /^[a-z0-9-]{1,64}$/;

function escapeHtml(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

function assertSafeRenderedHtml(html, sectionId) {
  if (typeof html !== "string" || !html.trim()) {
    throw new Error("Statistics section " + sectionId + " has no rendered content.");
  }
  if (/<\s*(?:script|style|iframe|object|embed|img|svg|audio|video|source|form|input|button)\b/i.test(html)) {
    throw new Error("Statistics section " + sectionId + " contains an unsupported active or external element.");
  }
  if (/\son[a-z][a-z0-9_-]*\s*=|\s(?:src|href)\s*=\s*["'](?:https?:|\/\/|javascript:)/i.test(html)) {
    throw new Error("Statistics section " + sectionId + " contains an unsupported external resource or event handler.");
  }
}

export function createStatisticsOfflineChapterHtml({ chapterId, chapterTitle, createdAt, sections }) {
  if (typeof chapterId !== "string" || !ID_PATTERN.test(chapterId)) {
    throw new Error("A valid Statistics chapter ID is required.");
  }
  if (typeof chapterTitle !== "string" || !chapterTitle.trim() || chapterTitle.length > 180) {
    throw new Error("A valid Statistics chapter title is required.");
  }
  if (!Array.isArray(sections) || sections.length < 1 || sections.length > 5) {
    throw new Error("The Statistics chapter must contain all of its published sections.");
  }
  const seen = new Set();
  let contentChars = 0;
  for (const section of sections) {
    if (!section || typeof section.id !== "string" || !ID_PATTERN.test(section.id) ||
        typeof section.title !== "string" || !section.title.trim() || section.title.length > 120) {
      throw new Error("A Statistics section has invalid identifying information.");
    }
    if (seen.has(section.id)) throw new Error("A Statistics section is duplicated: " + section.id);
    seen.add(section.id);
    assertSafeRenderedHtml(section.html, section.id);
    contentChars += section.html.length;
  }
  if (contentChars > MAX_CHAPTER_BYTES) {
    throw new Error("This chapter exceeds the 1.5 MB standalone-download limit.");
  }
  const timestamp = createdAt || new Date().toISOString();
  if (Number.isNaN(Date.parse(timestamp))) throw new Error("The Statistics download timestamp is invalid.");

  const navigation = sections.map(section =>
    '<a href="#section-' + section.id + '">' + escapeHtml(section.title) + "</a>",
  ).join("\n");
  const sectionMarkup = sections.map(section =>
    '<section class="offline-section" id="section-' + section.id + '"><h2>' +
      escapeHtml(section.title) + "</h2>\n<div class=\"statistics-reader\">" + section.html + "</div>\n</section>",
  ).join("\n");

  const lines = [
    "<!doctype html>",
    '<html lang="en">',
    "<head>",
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    '<meta name="referrer" content="no-referrer">',
    '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'none\'; style-src \'unsafe-inline\'; img-src data:; font-src \'none\'; connect-src \'none\'; object-src \'none\'; base-uri \'none\'; form-action \'none\'; frame-ancestors \'none\'">',
    "<title>" + escapeHtml(chapterTitle) + " · Limitless Statistics offline chapter</title>",
    "<style>",
    ":root{color-scheme:dark;--bg:#10141b;--panel:#19212b;--line:rgba(91,190,207,.22);--text:#e9f0f2;--body:#cbd7dc;--muted:#91a5ae;--accent:#68c6d6;font:16px/1.72 system-ui,-apple-system,'Segoe UI',sans-serif;background:var(--bg);color:var(--text)}",
    "*{box-sizing:border-box}body{margin:0;padding:clamp(16px,4vw,44px);background:radial-gradient(ellipse at 12% 0%,rgba(45,111,129,.2),transparent 38%),linear-gradient(180deg,#10141b,#151d27 62%,#0d1117)}",
    "main{max-width:1040px;margin:0 auto}header{border-bottom:1px solid var(--line);padding-bottom:22px;margin-bottom:26px}",
    ".eyebrow,.meta,.muted{color:var(--muted);font-size:.82rem;letter-spacing:.05em}.eyebrow{text-transform:uppercase;letter-spacing:.16em;color:var(--accent)}",
    "h1,h2,h3,h4{line-height:1.3;color:var(--accent)}h1{font-size:clamp(1.8rem,5vw,2.8rem);margin:.45rem 0}",
    ".offline-nav{display:flex;flex-wrap:wrap;gap:.55rem;margin:18px 0 0}.offline-nav a{border:1px solid var(--line);border-radius:8px;padding:7px 11px;color:var(--accent);text-decoration:none;font-size:.88rem}",
    ".notice{margin-top:16px;padding:12px 14px;border:1px solid var(--line);border-left:3px solid var(--accent);border-radius:8px;color:var(--muted);font-size:.88rem}",
    ".offline-section{margin:28px 0;padding:clamp(17px,3vw,28px);background:rgba(25,33,43,.84);border:1px solid var(--line);border-radius:14px;scroll-margin-top:16px}",
    ".offline-section>h2{margin:0 0 18px;font-size:1.5rem;border-bottom:1px solid var(--line);padding-bottom:12px}",
    ".statistics-reader h2,.statistics-reader h3,.statistics-reader h4{line-height:1.3;margin:1.4em 0 .6em}",
    ".statistics-reader p,.statistics-reader ul,.statistics-reader ol{margin:.7rem 0;color:var(--body)}",
    ".statistics-reader ul,.statistics-reader ol{padding-left:1.6rem}.statistics-reader ul{list-style:disc}.statistics-reader ol{list-style:decimal}",
    ".statistics-reader blockquote,.statistics-reader details{border-left:3px solid var(--accent);padding:.5rem 1rem;margin:1rem 0;background:rgba(10,17,24,.3)}",
    ".statistics-reader summary{cursor:pointer;font-weight:650;color:var(--accent)}.statistics-reader hr{margin:1.5rem 0;opacity:.35}",
    ".statistics-table,.statistics-reader pre{overflow-x:auto}.statistics-table table{border-collapse:collapse;min-width:60%;width:100%}",
    ".statistics-table th,.statistics-table td{padding:.45rem .7rem;border:1px solid #51626d;text-align:left;vertical-align:top}",
    ".statistics-reader code,.statistics-reader pre{font-family:ui-monospace,Consolas,monospace}.statistics-reader pre{padding:12px;background:#0b1118;border-radius:8px;color:var(--body)}",
    "footer{padding-top:20px;border-top:1px solid var(--line);color:var(--muted);font-size:.78rem;text-align:center}",
    "@media(max-width:640px){body{padding:14px}.offline-nav{display:grid;grid-template-columns:1fr 1fr}.offline-section{padding:15px}.statistics-table table{min-width:560px}}",
    "@media print{:root{color-scheme:light;background:#fff;color:#111}body{background:#fff;padding:0}header,.offline-section{break-inside:avoid;background:#fff;border-color:#aaa}.offline-nav a{color:#111;border-color:#aaa}.offline-section{margin:18px 0;padding:12px}.statistics-reader p,.statistics-reader ul,.statistics-reader ol{color:#222}.statistics-reader blockquote,.statistics-reader details{background:#fff;border-color:#777}.statistics-reader summary{color:#111}}",
    "</style>",
    "</head>",
    "<body>",
    "<main>",
    '<header><div class="eyebrow">Limitless · Statistics · Offline chapter</div>',
    "<h1>" + escapeHtml(chapterTitle) + "</h1>",
    '<div class="meta">Chapter ' + escapeHtml(chapterId) + " · Offline copy · Saved " + escapeHtml(timestamp) + "</div>",
    '<nav class="offline-nav" aria-label="Chapter sections">' + navigation + "</nav>",
    '<p class="notice">This file contains the published sections shown below. It does not include learner progress, attempts, bookmarks, account data or prerequisite chapters. Answers remain collapsed until opened.</p></header>',
    sectionMarkup,
    '<footer>Limitless Statistics · Self-contained offline chapter · ' + escapeHtml(chapterId) + "</footer>",
    "</main>",
    "</body>",
    "</html>",
  ];
  const html = lines.join("\n");
  const bytes = new TextEncoder().encode(html).byteLength;
  if (bytes > MAX_CHAPTER_BYTES) {
    throw new Error("The generated Statistics chapter exceeds the 1.5 MB standalone-download limit.");
  }
  return html;
}

export const STATISTICS_OFFLINE_CHAPTER_MAX_BYTES = MAX_CHAPTER_BYTES;
