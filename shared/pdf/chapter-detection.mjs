const clean = value => String(value ?? "").replace(/\s+/g, " ").trim();

const CHAPTER_RE = /^(?:chapter|chap\.?|part|book)\s+([0-9]+|[ivxlcdm]+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\b[\s.:—-]*(.*)$/i;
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

  const found = [];
  let lastNumber = 0;
  const seenPages = new Set();

  for (let pageIndex = 0; pageIndex < pageCount; pageIndex++) {
    const page = pages[pageIndex] || {};
    const lines = Array.isArray(page.lines) ? page.lines : [];
    const height = Number(page.height) || 800;
    if (!lines.length) continue;

    const topLines = lines.filter(line => Number(line.y) >= height * 0.6);
    const chapterHeadings = topLines
      .map(line => ({ line, match: CHAPTER_RE.exec(clean(line.text)) }))
      .filter(item => item.match);
    const largestChapterHeading = chapterHeadings.length
      ? Math.max(...chapterHeadings.map(item => Number(item.line.size) || 0))
      : 0;

    let matched = false;
    for (const item of chapterHeadings) {
      const line = item.line;
      if ((Number(line.size) || 0) < largestChapterHeading * 0.9) continue;
      const number = chapterNumber(item.match[1]);
      const rest = clean(item.match[2]);
      const looksLikeContents = /\.{3,}|\s\d{1,4}$/.test(rest);
      if (!Number.isFinite(number) || looksLikeContents || number <= lastNumber || number > lastNumber + 3) continue;

      let title = rest;
      if (!title) {
        const nextLine = topLines[topLines.indexOf(line) + 1];
        const nextText = clean(nextLine?.text);
        if (nextText && nextText.length <= 80 && !/^\d+$/.test(nextText) && !CHAPTER_RE.test(nextText)) title = nextText;
      }
      found.push({ p: pageIndex, title: title ? "Chapter " + number + ": " + title : "Chapter " + number });
      lastNumber = number;
      matched = true;
      break;
    }
    if (matched) {
      seenPages.add(pageIndex);
      continue;
    }

    const sizes = lines.map(line => Number(line.size) || 0).filter(Number.isFinite).sort((a, b) => a - b);
    const middle = Math.floor(sizes.length / 2);
    const medianSize = sizes.length ? (sizes.length % 2 ? sizes[middle] : (sizes[middle - 1] + sizes[middle]) / 2) : 0;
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
