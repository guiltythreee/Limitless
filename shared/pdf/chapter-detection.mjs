const clean = value => String(value ?? "").replace(/\s+/g, " ").trim();

const CHAPTER_RE = /^(?:chapter|chap\.?|part|book)\s+([0-9]+|[ivxlcdm]+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\b[\s.:—-]*(.*)$/i;
const APPENDIX_RE = /^(?:appendix|appendices)\s+([a-z]|[0-9]+|[ivxlcdm]+)\b[\s.:—-]*(.*)$/i;
const NUMBERED_HEADING_RE = /^(\d{1,3})\s+(.{2,100})$/;
const ROMAN_VALUES = { i: 1, v: 5, x: 10, l: 50, c: 100, d: 500, m: 1000 };
const WORD_VALUES = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12 };

function chapterNumber(token) {
  const value = clean(token).toLowerCase();
  if (/^\d+$/.test(value)) return Number(value);
  if (WORD_VALUES[value]) return WORD_VALUES[value];
  if (!/^[ivxlcdm]+$/.test(value)) return NaN;
  let total = 0;
  for (let i = 0; i < value.length; i++) {
    const current = ROMAN_VALUES[value[i]];
    const next = ROMAN_VALUES[value[i + 1]] || 0;
    total += current < next ? -current : current;
  }
  return total;
}


const CONTENTS_TITLE_RE = /^(?:table\s+of\s+)?contents(?:\s+and\s+index|\s*[-–—:]?\s*\(?(?:continued|cont\.?)\)?)?$/i;
const TOC_LEADER_RE = /^(.*?)(?:\.{2,}|…+|·{2,})\s*([ivxlcdm]+|\d{1,4})$/i;
const TOC_TRAILING_PAGE_RE = /^((?:(?:chapter|chap\.?|part|book)\s+\S+|appendix\s+[a-z0-9ivxlcdm]+)\s+.+?|\d{1,3}\s+.+?)\s+([ivxlcdm]+|\d{1,4})$/i;

function normalizeChapterLabel(value) {
  return clean(value)
    .replace(/^(?:chapter|chap\.?|part|book)\s+(?:\d+|[ivxlcdm]+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\b[\s.:—-]*/i, "")
    .replace(/^appendix\s+(?:[a-z]|\d+|[ivxlcdm]+)\b[\s.:—-]*/i, "")
    .replace(/^\d{1,3}\s+/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function chapterTitleFromContents(label) {
  const text = clean(label);
  const named = CHAPTER_RE.exec(text);
  if (named) {
    const kind = /^chap/i.test(text) ? "Chapter" : /^part/i.test(text) ? "Part" : "Book";
    return kind + " " + named[1].toUpperCase() + (clean(named[2]) ? ": " + clean(named[2]) : "");
  }
  const appendix = APPENDIX_RE.exec(text);
  if (appendix) return "Appendix " + appendix[1].toUpperCase() + (clean(appendix[2]) ? ": " + clean(appendix[2]) : "");
  const numbered = /^(\d{1,3})\s+(.{2,100})$/.exec(text);
  return numbered ? "Chapter " + numbered[1] + ": " + clean(numbered[2]) : text;
}

function readContentsEntries(pages) {
  const entries = [];
  const contentsPages = new Set();
  const limit = Math.min(pages.length, 35);
  let activeUntil = -1;
  let firstContentsPage = -1;

  for (let pageIndex = 0; pageIndex < limit; pageIndex++) {
    const lines = Array.isArray(pages[pageIndex]?.lines) ? pages[pageIndex].lines : [];
    const texts = lines.map(line => clean(line.text)).filter(Boolean);
    if (texts.some(text => CONTENTS_TITLE_RE.test(text))) {
      if (firstContentsPage < 0) firstContentsPage = pageIndex;
      activeUntil = Math.max(activeUntil, pageIndex + 5);
    }
    if (firstContentsPage < 0 || pageIndex > activeUntil) continue;

    const before = entries.length;
    for (const text of texts) {
      let match = TOC_LEADER_RE.exec(text);
      if (!match) match = TOC_TRAILING_PAGE_RE.exec(text);
      if (!match) continue;
      const label = clean(match[1]);
      if (!/^(?:(?:chapter|chap\.?|part|book)\s+|appendix\s+|\d{1,3}\s+)/i.test(label)) continue;
      const normalized = normalizeChapterLabel(label);
      if (normalized.length < 3) continue;
      entries.push({ label, normalized, page: pageIndex });
    }
    if (entries.length > before) contentsPages.add(pageIndex);
  }

  const seen = new Set();
  return {
    entries: entries.filter(entry => {
      const key = entry.normalized;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }),
    pages: contentsPages,
  };
}

function findContentsChapterStarts(pages) {
  const { entries, pages: contentsPages } = readContentsEntries(pages);
  if (!entries.length) return [];
  const matches = [];

  for (const entry of entries) {
    let foundPage = -1;
    for (let pageIndex = 0; pageIndex < pages.length; pageIndex++) {
      if (contentsPages.has(pageIndex) || pageIndex <= Math.max(...contentsPages)) continue;
      const page = pages[pageIndex] || {};
      const height = Number(page.height) || 800;
      const topLines = (Array.isArray(page.lines) ? page.lines : [])
        .filter(line => Number(line.y) >= height * 0.55)
        .map(line => clean(line.text))
        .filter(Boolean);
      for (let index = 0; index < topLines.length; index++) {
        const candidates = [topLines[index], [topLines[index], topLines[index + 1] || ""].join(" ")];
        if (candidates.some(candidate => {
          const normalized = normalizeChapterLabel(candidate);
          return normalized === entry.normalized ||
            (entry.normalized.length >= 12 && normalized.startsWith(entry.normalized + " "));
        })) {
          foundPage = pageIndex;
          break;
        }
      }
      if (foundPage >= 0) break;
    }
    if (foundPage >= 0) matches.push({ p: foundPage, title: chapterTitleFromContents(entry.label) });
  }

  const unique = new Map();
  for (const item of matches.sort((a, b) => a.p - b.p)) if (!unique.has(item.p)) unique.set(item.p, item);
  const result = [...unique.values()];
  // Only trust the contents list when it maps to a meaningful majority of actual
  // chapter starts. A partial or stale TOC must not hide the heading fallback.
  const required = entries.length === 1 ? 1 : Math.max(2, Math.ceil(entries.length * 0.6));
  return result.length >= required ? result : [];
}

/**
 * Shared chapter-boundary detection for browser PDF readers.
 * PDF bookmarks take precedence; otherwise heading typography and page position
 * are used. Input page lines use PDF.js coordinates (origin at bottom-left).
 * Output page indices are zero-based.
 */
export function detectChapterStarts(pages, outline = []) {
  const pageCount = Array.isArray(pages) ? pages.length : 0;
  if (!pageCount) return [];

  const validOutline = (Array.isArray(outline) ? outline : [])
    .filter(item => item && Number.isInteger(item.p) && item.p >= 0 && item.p < pageCount)
    .map(item => ({ p: item.p, title: clean(item.title) }))
    .filter(item => item.title)
    .sort((a, b) => a.p - b.p);

  if (validOutline.length) {
    const seen = new Set();
    return validOutline.filter(item => {
      if (seen.has(item.p)) return false;
      seen.add(item.p);
      return true;
    });
  }

  const contentsMatches = findContentsChapterStarts(pages);
  const found = [...contentsMatches];
  let lastNumber = 0;
  let hasChapterNumber = false;
  let lastAppendixNumber = 0;
  const seenPages = new Set(contentsMatches.map(item => item.p));
  for (const item of contentsMatches) {
    const named = CHAPTER_RE.exec(clean(item.title));
    const numbered = NUMBERED_HEADING_RE.exec(clean(item.title));
    const number = named ? chapterNumber(named[1]) : numbered ? Number(numbered[1]) : NaN;
    if (Number.isFinite(number)) {
      lastNumber = Math.max(lastNumber, number);
      hasChapterNumber = true;
    }
  }

  for (let pageIndex = 0; pageIndex < pageCount; pageIndex++) {
    if (seenPages.has(pageIndex)) continue;
    const page = pages[pageIndex] || {};
    const lines = Array.isArray(page.lines) ? page.lines : [];
    const height = Number(page.height) || 800;
    if (!lines.length) continue;

    const topLines = lines.filter(line => Number(line.y) >= height * 0.6);
    const sizes = lines.map(line => Number(line.size) || 0).filter(Number.isFinite).sort((a, b) => a - b);
    const middle = Math.floor(sizes.length / 2);
    const medianSize = sizes.length ? (sizes.length % 2 ? sizes[middle] : (sizes[middle - 1] + sizes[middle]) / 2) : 0;
    // Chapter/part headings may occur below the top of a page. Use typography
    // to distinguish them from same-size overview prose that mentions a part.
    const chapterSizeThreshold = medianSize > 0 && lines.length > 1 ? medianSize * 1.1 : 0;
    const chapterHeadings = lines
      .map(line => ({ line, match: CHAPTER_RE.exec(clean(line.text)) }))
      .filter(item => {
        if (!item.match) return false;
        const size = Number(item.line.size) || 0;
        const hasTypography = size >= chapterSizeThreshold;
        const inTopRegion = Number(item.line.y) >= height * 0.6;
        const isPartOrBook = /^(part|book)\b/i.test(clean(item.line.text));
        const rest = clean(item.match[2]);
        const hasHeadingDelimiter = /^[-–—:]/.test(rest);
        // Part/book overview prose often starts with the same label as a real
        // heading. Require a heading-like delimiter or distinct typography.
        if (isPartOrBook && !hasTypography && !hasHeadingDelimiter && rest) return false;
        return inTopRegion || hasTypography;
      });
    const largestChapterHeading = chapterHeadings.length
      ? Math.max(...chapterHeadings.map(item => Number(item.line.size) || 0))
      : 0;
    const appendixHeadings = topLines.map(line => ({ line, match: APPENDIX_RE.exec(clean(line.text)) })).filter(item => item.match);

    let matched = false;
    for (const item of chapterHeadings) {
      const line = item.line;
      if ((Number(line.size) || 0) < largestChapterHeading * 0.9) continue;
      const number = chapterNumber(item.match[1]);
      const rest = clean(item.match[2]);
      const looksLikeContents = /\.{3,}|\s\d{1,4}$/.test(rest);
      if (!Number.isFinite(number) || looksLikeContents ||
          (number <= lastNumber && !(number === 0 && !hasChapterNumber)) || number > lastNumber + 3) continue;

      let title = rest;
      if (!title) {
        const nextLine = lines[lines.indexOf(line) + 1];
        const nextText = clean(nextLine?.text);
        if (nextText && nextText.length <= 80 && !/^\d+$/.test(nextText) && !CHAPTER_RE.test(nextText)) title = nextText;
      }
      const kind = /^part\b/i.test(line.text) ? "Part" : /^book\b/i.test(line.text) ? "Book" : "Chapter";
      const token = clean(item.match[1]).toUpperCase();
      found.push({ p: pageIndex, title: title ? kind + " " + token + ": " + title : kind + " " + token });
      lastNumber = number;
      hasChapterNumber = true;
      matched = true;
      break;
    }
    if (matched) {
      seenPages.add(pageIndex);
      continue;
    }

    for (const item of appendixHeadings) {
      const token = clean(item.match[1]).toLowerCase();
      const number = /^[a-z]$/.test(token) ? token.charCodeAt(0) - 96 : chapterNumber(token);
      if (!Number.isFinite(number) || number <= lastAppendixNumber ||
          (Number(item.line.size) || 0) < (medianSize || 1) * 1.1) continue;
      const title = clean(item.match[2]) || clean(topLines[topLines.indexOf(item.line) + 1]?.text);
      found.push({ p: pageIndex, title: "Appendix " + token.toUpperCase() + (title ? ": " + title : "") });
      lastAppendixNumber = number;
      seenPages.add(pageIndex);
      matched = true;
      break;
    }
    if (matched) continue;

    for (const line of topLines) {
      const match = NUMBERED_HEADING_RE.exec(clean(line.text));
      if (!match || !medianSize || (Number(line.size) || 0) < medianSize * 1.4) continue;
      const number = Number(match[1]);
      const title = clean(match[2]);
      if (number !== lastNumber + 1 || /\s\d{1,4}$/.test(title) || seenPages.has(pageIndex)) continue;
      found.push({ p: pageIndex, title: "Chapter " + number + ": " + title });
      lastNumber = number;
      seenPages.add(pageIndex);
      break;
    }
  }

  const unique = new Map();
  for (const item of found.sort((a, b) => a.p - b.p)) if (!unique.has(item.p)) unique.set(item.p, item);
  return [...unique.values()];
}
