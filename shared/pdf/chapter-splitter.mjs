const PDF_LIB_URL = new URL("../../tools/lectern/vendor/pdf-lib.min.js", import.meta.url).href;
const PDF_LIB_SCRIPT_ID = "limitless-pdf-lib-1-17-1";
let pdfLibPromise = null;

function asBytes(value) {
  if (value instanceof Uint8Array) return value;
  if (value instanceof ArrayBuffer) return new Uint8Array(value);
  if (ArrayBuffer.isView(value)) return new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
  throw new TypeError("The source PDF must be an ArrayBuffer or Uint8Array.");
}

function cleanTitle(value, fallback) {
  const title = String(value ?? "").replace(/\s+/g, " ").trim();
  return title || fallback;
}

export function safePdfFileName(value, fallback = "chapter") {
  const safe = String(value ?? "")
    .normalize("NFKC")
    .replace(/[\\/:*?"<>|]/g, " ")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .replace(/[. ]+$/g, "")
    .trim()
    .slice(0, 100);
  return safe || fallback;
}

/** Convert 0-based chapter starts into non-overlapping, inclusive page ranges. */
export function buildChapterRanges(chapters, pageCount, bookTitle = "Whole book") {
  const count = Number(pageCount);
  if (!Number.isInteger(count) || count < 1) throw new RangeError("The PDF has no readable pages.");

  const markers = [];
  const seen = new Set();
  for (const [index, chapter] of (Array.isArray(chapters) ? chapters : []).entries()) {
    if (!chapter || typeof chapter !== "object") continue;
    const page = Number(chapter.p);
    if (!Number.isInteger(page) || page < 0 || page >= count) {
      throw new RangeError("Chapter " + (index + 1) + " has an invalid start page.");
    }
    if (seen.has(page)) throw new Error("More than one chapter starts on PDF page " + (page + 1) + ".");
    seen.add(page);
    const title = cleanTitle(chapter.title, "Chapter " + (index + 1));
    const author = cleanTitle(chapter.author, "");
    markers.push({ p: page, title, ...(author ? { author } : {}) });
  }

  if (!markers.length) markers.push({ p: 0, title: cleanTitle(bookTitle, "Whole book") });
  markers.sort((a, b) => a.p - b.p);
  if (markers[0].p > 0) markers.unshift({ p: 0, title: "Front matter" });

  return markers.map((marker, index) => {
    const endPage = index + 1 < markers.length ? markers[index + 1].p - 1 : count - 1;
    if (endPage < marker.p) throw new Error('Chapter "' + marker.title + '" has an empty page range.');
    return {
      title: marker.title,
      startPage: marker.p,
      endPage,
      pageCount: endPage - marker.p + 1,
      ...(marker.author ? { author: marker.author } : {}),
    };
  });
}

export function loadPdfLib() {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return Promise.reject(new Error("PDF splitting is available in the browser."));
  }
  if (window.PDFLib?.PDFDocument) return Promise.resolve(window.PDFLib);
  if (pdfLibPromise) return pdfLibPromise;

  pdfLibPromise = new Promise((resolve, reject) => {
    let script = document.getElementById(PDF_LIB_SCRIPT_ID);
    const fail = () => {
      script?.remove();
      pdfLibPromise = null;
      reject(new Error("The PDF splitting library could not be loaded. Check your internet connection and try again."));
    };
    const ready = () => {
      if (window.PDFLib?.PDFDocument) resolve(window.PDFLib);
      else fail();
    };
    const loaded = () => {
      if (script) script.dataset.loaded = "true";
      ready();
    };

    if (script) {
      if (script.dataset.loaded === "true") {
        ready();
        return;
      }
      script.addEventListener("load", loaded, { once: true });
      script.addEventListener("error", fail, { once: true });
      if (window.PDFLib?.PDFDocument) resolve(window.PDFLib);
      return;
    }

    script = document.createElement("script");
    script.id = PDF_LIB_SCRIPT_ID;
    script.src = PDF_LIB_URL;
    script.async = true;
    script.crossOrigin = "anonymous";
    script.referrerPolicy = "no-referrer";
    script.addEventListener("load", loaded, { once: true });
    script.addEventListener("error", fail, { once: true });
    document.head.append(script);
  });
  return pdfLibPromise;
}

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let value = n;
    for (let bit = 0; bit < 8; bit++) value = value & 1 ? (value >>> 1) ^ 0xedb88320 : value >>> 1;
    table[n] = value >>> 0;
  }
  return table;
})();

function crc32(bytes) {
  let crc = 0xffffffff;
  for (const byte of bytes) crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function write16(view, offset, value) { view.setUint16(offset, value, true); }
function write32(view, offset, value) { view.setUint32(offset, value >>> 0, true); }

function joinBytes(parts, totalLength) {
  const out = new Uint8Array(totalLength);
  let offset = 0;
  for (const part of parts) { out.set(part, offset); offset += part.length; }
  return out;
}

/** Build a ZIP archive using the ZIP "store" method; PDFs are already compressed. */
export function createStoredZip(files) {
  if (!Array.isArray(files) || files.length < 1) throw new Error("There are no chapter PDFs to put in the archive.");
  if (files.length > 65535) throw new RangeError("The ZIP archive contains too many files.");

  const encoder = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let localLength = 0;
  let centralLength = 0;
  const seenNames = new Set();

  for (const file of files) {
    const name = safePdfFileName(file?.name, "chapter.pdf");
    const entryName = name.toLowerCase();
    if (seenNames.has(entryName)) throw new Error("Duplicate archive filename: " + name);
    seenNames.add(entryName);

    const nameBytes = encoder.encode(name);
    const data = asBytes(file.bytes);
    if (nameBytes.length > 65535 || data.length > 0xffffffff) {
      throw new RangeError("A chapter PDF is too large for a standard ZIP archive.");
    }
    const checksum = crc32(data);

    const local = new Uint8Array(30 + nameBytes.length);
    const localView = new DataView(local.buffer);
    write32(localView, 0, 0x04034b50);
    write16(localView, 4, 20);
    write16(localView, 6, 0x0800);
    write16(localView, 8, 0);
    write16(localView, 10, 0);
    write16(localView, 12, 33);
    write32(localView, 14, checksum);
    write32(localView, 18, data.length);
    write32(localView, 22, data.length);
    write16(localView, 26, nameBytes.length);
    write16(localView, 28, 0);
    local.set(nameBytes, 30);

    const central = new Uint8Array(46 + nameBytes.length);
    const centralView = new DataView(central.buffer);
    write32(centralView, 0, 0x02014b50);
    write16(centralView, 4, 20);
    write16(centralView, 6, 20);
    write16(centralView, 8, 0x0800);
    write16(centralView, 10, 0);
    write16(centralView, 12, 0);
    write16(centralView, 14, 33);
    write32(centralView, 16, checksum);
    write32(centralView, 20, data.length);
    write32(centralView, 24, data.length);
    write16(centralView, 28, nameBytes.length);
    write16(centralView, 30, 0);
    write16(centralView, 32, 0);
    write16(centralView, 34, 0);
    write16(centralView, 36, 0);
    write32(centralView, 38, 0);
    write32(centralView, 42, localLength);
    central.set(nameBytes, 46);

    localParts.push(local, data);
    centralParts.push(central);
    localLength += local.length + data.length;
    centralLength += central.length;
    if (localLength > 0xffffffff || centralLength > 0xffffffff) {
      throw new RangeError("The ZIP archive exceeds the 4 GB ZIP32 limit.");
    }
  }

  const end = new Uint8Array(22);
  const endView = new DataView(end.buffer);
  write32(endView, 0, 0x06054b50);
  write16(endView, 4, 0);
  write16(endView, 6, 0);
  write16(endView, 8, files.length);
  write16(endView, 10, files.length);
  write32(endView, 12, centralLength);
  write32(endView, 16, localLength);
  write16(endView, 20, 0);

  const centralBytes = joinBytes(centralParts, centralLength);
  const zipBytes = joinBytes([...localParts, centralBytes, end], localLength + centralLength + end.length);
  return new Blob([zipBytes], { type: "application/zip" });
}

export async function splitPdfToZip(sourceBytes, chapters, options = {}) {
  const pdfLib = options.pdfLib ?? await loadPdfLib();
  if (!pdfLib?.PDFDocument) throw new Error("The PDF splitting library is unavailable.");

  const source = await pdfLib.PDFDocument.load(asBytes(sourceBytes).slice());
  const pageCount = source.getPageCount();
  const ranges = buildChapterRanges(chapters, pageCount, options.bookTitle);
  const sourceTitle = cleanTitle(options.bookTitle, source.getTitle?.() || "Book");
  const author = cleanTitle(options.author, source.getAuthor?.() || "");
  const files = [];

  for (let index = 0; index < ranges.length; index++) {
    const range = ranges[index];
    const output = await pdfLib.PDFDocument.create();
    const pageIndexes = Array.from({ length: range.pageCount }, (_, offset) => range.startPage + offset);
    const copiedPages = await output.copyPages(source, pageIndexes);
    for (const page of copiedPages) output.addPage(page);

    output.setTitle(sourceTitle + " — " + range.title);
    const chapterAuthor = cleanTitle(range.author, author);
    if (chapterAuthor) output.setAuthor(chapterAuthor);
    output.setSubject("Chapter extract from " + sourceTitle);
    output.setCreator("Limitless — local chapter study export");
    output.setProducer("pdf-lib");
    output.setKeywords(["Limitless", "chapter study", range.title]);
    const bytes = await output.save();
    const prefix = String(index + 1).padStart(2, "0");
    files.push({
      name: prefix + "-" + safePdfFileName(range.title, "chapter-" + (index + 1)) + ".pdf",
      bytes,
    });
    options.onProgress?.(index + 1, ranges.length, range);
  }

  return {
    blob: createStoredZip(files),
    count: files.length,
    ranges,
    fileNames: files.map((file) => file.name),
  };
}

export function downloadBlob(blob, fileName) {
  if (typeof document === "undefined" || typeof URL === "undefined") {
    throw new Error("Downloads are available in the browser.");
  }
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = safePdfFileName(fileName, "chapters.zip");
  anchor.hidden = true;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
