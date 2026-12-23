import { epubHash, epubRead, epubErr } from "../../shared/epub/epub-reader.mjs";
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
