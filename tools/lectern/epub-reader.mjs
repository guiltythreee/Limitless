import { epubHash, epubRead, epubErr, epubFlattenToc, epubSpineIndexFor, epubNavDir, epubHrefKey } from "../../shared/epub/epub-reader.mjs";
import { normalizeEpubText } from "../../shared/epub/normalize.mjs";

export const EPUB_MIME = "application/epub+zip";

function asArrayBuffer(input) {
  if (input instanceof ArrayBuffer) return input;
  if (ArrayBuffer.isView(input)) return input.buffer.slice(input.byteOffset, input.byteOffset + input.byteLength);
  throw new TypeError("EPUB data must be an ArrayBuffer or typed array.");
}

function cleanLine(value, fallback) {
  const line = String(value || fallback || "").replace(/[\r\n]+/g, " ").replace(/\s+/g, " ").trim();
  return line.replace(/^#+\s*/, "").slice(0, 120) || fallback;
}

export function outlineFromEpub(result, fallbackTitle = "Untitled book") {
  if (!result || result.empty) throw Object.assign(new Error("This EPUB contains no readable text."), { code: "epub-empty" });
  const title = cleanLine(result.title, fallbackTitle);
  const chapters = Array.isArray(result.chapters) && result.chapters.length
    ? result.chapters
    : [{ title: "Full book", p: 0 }];
  const seen = new Map();
  const lines = ["# " + title];
  const author = cleanLine(result.author, "");
  if (author) lines.push("// Author: " + author);
  chapters.forEach((chapter, index) => {
    let label = cleanLine(chapter?.title, "Chapter " + (index + 1));
    const count = (seen.get(label) || 0) + 1;
    seen.set(label, count);
    if (count > 1) label = label + " (" + count + ")";
    lines.push("## " + label, "### Reading", "1");
  });
  return lines.join("\n");
}

export async function inspectEpub(input, fallbackTitle = "Untitled book") {
  const data = asArrayBuffer(input);
  if (data.byteLength < 4 || new Uint8Array(data, 0, 2)[0] !== 0x50 || new Uint8Array(data, 0, 2)[1] !== 0x4b) {
    throw Object.assign(new Error("This file is not a valid EPUB archive."), { code: "epub-invalid" });
  }
  let parsed;
  try {
    parsed = await epubRead(data, normalizeEpubText, 900);
  } catch (error) {
    // The shared Bookkeys parser deliberately rejects invalid archives with a small
    // sentinel object. Convert it at the Lectern boundary into a normal Error so
    // callers and tests can rely on a stable, user-safe error contract.
    if (error?.epubInvalid) {
      throw Object.assign(new Error(epubErr(error)), { code: "epub-invalid", cause: error.cause });
    }
    throw error;
  }
  if (parsed?.epubInvalid) throw Object.assign(new Error(epubErr({ epubInvalid: true })), { code: "epub-invalid" });
  if (parsed?.empty) throw Object.assign(new Error(epubErr({ epubEmpty: true })), { code: "epub-empty" });
  return {
    ...parsed,
    fingerprint: "epub:" + epubHash(new Uint8Array(data)),
    format: "epub",
    type: EPUB_MIME,
    outline: outlineFromEpub(parsed, fallbackTitle),
  };
}


function cleanChapterLabel(value, fallback) {
  const label = String(value || "").replace(/[\r\n]+/g, " ").replace(/\s+/g, " ").trim();
  return label.slice(0, 120) || fallback;
}

function epubSpineFallback(item, index) {
  const href = String(item?.href || item?.url || "");
  const name = href.split(/[?#]/, 1)[0].split("/").pop() || "";
  return name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim() || "Part " + (index + 1);
}

// Produce export boundaries in the EPUB's native spine coordinate system. The existing
// shared parser remains the authority for reading-section/chapter detection; this adapter
// maps the EPUB navigation document onto spine itemrefs without changing its parity contract.
export async function inspectEpubSplitPlan(input, fallbackTitle = "Untitled book") {
  const data = asArrayBuffer(input);
  const factory = globalThis.ePub;
  if (typeof factory !== "function") {
    throw Object.assign(new Error("The local EPUB reader engine is unavailable."), { code: "epub-engine-unavailable" });
  }
  const book = factory(undefined, { replacements: "none" });
  try {
    await book.open(data);
    await Promise.race([
      Promise.resolve(book.opened),
      new Promise((_, reject) => globalThis.setTimeout(() => reject(new Error("The EPUB took too long to open.")), 8000))
    ]);
    await Promise.race([
      Promise.resolve(book.loaded?.navigation).catch(() => null),
      new Promise(resolve => globalThis.setTimeout(resolve, 2500))
    ]);

    const spineItems = book.spine?.spineItems || [];
    if (!spineItems.length) throw new Error("This EPUB has no spine documents.");
    const spineUrls = spineItems.map(item => epubHrefKey(String(item?.url || item?.href || "")));
    const navDir = epubNavDir(book);
    const tocTitles = new Map();
    for (const item of epubFlattenToc(book.navigation?.toc || [])) {
      const index = epubSpineIndexFor(item.href, navDir, spineUrls);
      if (index < 0 || tocTitles.has(index)) continue;
      const spineItem = spineItems[index];
      if (!spineItem || spineItem.linear === false ||
          (spineItem.properties && spineItem.properties.indexOf("nav") >= 0)) continue;
      if (item.label) tocTitles.set(index, cleanChapterLabel(item.label, ""));
    }

    const readable = spineItems.map((item, index) => ({ item, index }))
      .filter(({ item }) => item && item.linear !== false &&
        !(item.properties && item.properties.indexOf("nav") >= 0));
    if (!readable.length) throw new Error("This EPUB has no linear reading documents.");

    let chapters;
    if (tocTitles.size) {
      chapters = [...tocTitles.entries()]
        .map(([p, title]) => ({ p, title }))
        .sort((a, b) => a.p - b.p);
      const firstReadable = readable[0].index;
      if (chapters[0].p > firstReadable) chapters.unshift({ p: firstReadable, title: "Front matter" });
    } else {
      chapters = [];
      for (const { item, index } of readable) {
        let heading = "";
        try {
          const contents = await item.load(book.load.bind(book));
          heading = contents?.querySelector?.("h1,h2,h3")?.textContent || "";
          item.unload?.();
        } catch { /* a missing heading does not make a spine document unsplittable */ }
        chapters.push({
          p: index,
          title: cleanChapterLabel(heading, epubSpineFallback(item, index))
        });
      }
    }
    return {
      title: cleanLine(book.packaging?.metadata?.title, fallbackTitle),
      spineCount: spineItems.length,
      firstReadableIndex: readable[0].index,
      linearIndices: readable.map(item => item.index),
      chapters
    };
  } finally {
    try { book.destroy(); } catch { /* a failed cleanup must not hide the useful error */ }
  }
}
