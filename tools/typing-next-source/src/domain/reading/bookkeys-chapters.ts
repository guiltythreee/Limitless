import type { BookkeysChapter } from "../persistence/bookkeys-v1-contracts";
import { normalize } from "../epub/epub-domain";

const OPTIONAL_HEADINGS = [
  "cover", "title page", "half title", "frontispiece", "copyright", "publication", "front matter", "unassigned pages", "end matter",
  "contents", "table of contents", "list of illustrations", "list of figures",
  "list of plates", "list of maps", "list of tables", "epigraph", "dedication",
  "foreword", "preface", "acknowledgements", "acknowledgments", "introduction",
  "prologue", "epilogue", "afterword", "appendix", "appendices", "glossary",
  "bibliography", "references", "sources", "endnotes", "notes", "footnotes",
  "index", "author's note", "authors note", "about the author", "about the authors",
  "about the editors", "about the contributors", "also by", "colophon", "errata",
  "abbreviations", "chronology", "timeline", "cast of characters", "dramatis personae",
  "translator's note", "translator's preface", "editor's note", "editor's preface",
  "publisher's note", "note on the text", "note on the translation", "how to use this book",
] as const;

export const SECTION_OPTIONAL: ReadonlySet<string> = new Set(OPTIONAL_HEADINGS);

export function sectionBody(value: unknown): string {
  let text = normalize(value).toLowerCase();
  text = text.replace(/^(?:(?:chapter|chap\.?|part|book|volume|vol\.?|section|act|scene|canto|letter)\s+)?(?:\d{1,4}|[ivxlcdm]{1,7})(?=\s|$|[.):,-])[\s.):,-]*/i, "");
  text = text.replace(/^(?:the|a|an)\s+/i, "");
  return normalize(text).toLowerCase();
}

function startsWithWholePhrase(text: string, phrase: string): boolean {
  const source = text.replace(/[^a-z0-9']+/g, " ").trim();
  const target = phrase.replace(/[^a-z0-9']+/g, " ").trim();
  return Boolean(target) && (source === target || source.startsWith(target + " "));
}

export function sectionRequired(value: unknown): boolean {
  const title = sectionBody(value);
  if (!title) return true;
  return !OPTIONAL_HEADINGS.some((heading) => startsWithWholePhrase(title, heading));
}

export function defaultReq(chapter: Pick<BookkeysChapter, "p" | "title">): boolean {
  if (chapter.p === 0 && normalize(chapter.title).toLowerCase() === "beginning") return false;
  return sectionRequired(chapter.title);
}

export function withRequirements(
  chapters: readonly (Omit<BookkeysChapter, "req"> & { readonly req?: boolean })[],
): BookkeysChapter[] {
  return chapters.map((chapter) => {
    const author = normalize(chapter.author ?? "");
    return {
      p: chapter.p,
      title: normalize(chapter.title) || ("Part " + (chapter.p + 1)),
      ...(author ? { author } : {}),
      req: typeof chapter.req === "boolean" ? chapter.req : defaultReq(chapter),
    };
  });
}

export function tidyChapters(
  chapters: readonly (Omit<BookkeysChapter, "req"> & { readonly req?: boolean })[],
  total: number,
): BookkeysChapter[] {
  const limit = Math.max(0, Math.floor(total));
  if (!limit) return [];
  const sorted = [...chapters].sort((a, b) => a.p - b.p);
  const out: BookkeysChapter[] = [];
  const seen = new Set<number>();
  for (const chapter of sorted) {
    if (!Number.isInteger(chapter.p) || chapter.p < 0 || chapter.p >= limit || seen.has(chapter.p)) continue;
    seen.add(chapter.p);
    const title = normalize(chapter.title) || ("Part " + (out.length + 1));
    const req = typeof chapter.req === "boolean" ? chapter.req : defaultReq({ p: chapter.p, title });
    const author = normalize(chapter.author ?? "");
    out.push({ p: chapter.p, title, ...(author ? { author } : {}), req });
  }
  if (!seen.has(0)) out.unshift({ p: 0, title: "Beginning", req: false });
  return out;
}

export function evenChapters(total: number): BookkeysChapter[] {
  const count = Math.max(0, Math.floor(total));
  if (!count) return [];
  // Match the legacy reader: aim for sections of about 20 pages, rather than
  // always forcing five parts (which over-splits short books).
  const partCount = Math.max(1, Math.round(count / 20));
  const step = Math.ceil(count / partCount);
  const chapters: BookkeysChapter[] = [];
  for (let p = 0; p < count; p += step) {
    chapters.push({
      p,
      title: chapters.length === 0 ? "Beginning" : ("Part " + (chapters.length + 1)),
      req: true,
    });
  }
  return chapters;
}

export interface RequiredRange {
  readonly start: number;
  readonly end: number;
  readonly title: string;
}

export function requiredRanges(chapters: readonly BookkeysChapter[], total: number): RequiredRange[] {
  const count = Math.max(0, Math.floor(total));
  const ordered = [...chapters].sort((a, b) => a.p - b.p);
  const ranges: RequiredRange[] = [];
  for (let index = 0; index < ordered.length; index += 1) {
    const chapter = ordered[index];
    if (!chapter.req) continue;
    const next = ordered[index + 1];
    const start = Math.max(0, chapter.p);
    const end = Math.min(count - 1, (next?.p ?? count) - 1);
    if (start <= end) ranges.push({ start, end, title: chapter.title });
  }
  return ranges;
}

export function requiredSections(chapters: readonly BookkeysChapter[], total: number): number[] {
  return requiredRanges(chapters, total).flatMap((range) =>
    Array.from({ length: range.end - range.start + 1 }, (_, index) => range.start + index),
  );
}

export function requiredSectionsComplete(
  chapters: readonly BookkeysChapter[],
  total: number,
  typedPages: readonly number[],
  emptyPages: readonly number[] = [],
): boolean {
  const required = requiredSections(chapters, total);
  return required.length > 0 && required.every((page) => typedPages.includes(page) || emptyPages.includes(page));
}
