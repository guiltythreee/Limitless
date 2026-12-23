import JSZip from "jszip";
import type { BookkeysLibraryMetadata } from "../persistence/bookkeys-v1-contracts";
import type { BookkeysDatabase } from "../persistence/bookkeys-v1-database";

const MAX_ARCHIVE_BYTES = 200 * 1024 * 1024;
const MAX_FILE_BYTES = 50 * 1024 * 1024;
const MAX_TOTAL_BYTES = 180 * 1024 * 1024;
const MAX_BOOKS = 500;

type SourceFormat = "pdf" | "epub" | "text";

interface SourceFileRecord {
  readonly metadata: BookkeysLibraryMetadata;
  readonly path: string;
  readonly size: number;
  readonly mimeType: string;
  readonly format: SourceFormat;
}

interface SourceFileManifestV1 {
  readonly app: "bookkeys-source-files";
  readonly version: 1;
  readonly exportedAt: number;
  readonly books: readonly SourceFileRecord[];
}

export interface SourceFileRestoreResult {
  readonly imported: number;
  readonly skippedExisting: number;
  readonly failed: number;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function sourceFormat(metadata: BookkeysLibraryMetadata, blob: Blob): SourceFormat {
  const mimeType = blob.type.trim().toLowerCase();
  const genericMime = !mimeType || mimeType === "application/octet-stream" || mimeType === "binary/octet-stream";
  if (metadata.fmt === "epub") {
    if (!genericMime && mimeType !== "application/epub+zip") {
      throw new Error("The source file MIME type does not match its EPUB metadata.");
    }
    return "epub";
  }
  if (metadata.fmt === "text") {
    if (!genericMime && !mimeType.startsWith("text/")) {
      throw new Error("The source file MIME type does not match its text metadata.");
    }
    return "text";
  }
  if (mimeType === "application/epub+zip") return "epub";
  if (mimeType.startsWith("text/")) return "text";
  if (!genericMime && mimeType !== "application/pdf") {
    throw new Error("The source file MIME type is not a supported Bookkeys format.");
  }
  return "pdf";
}

function extension(format: SourceFormat): string {
  return format === "epub" ? "epub" : format === "text" ? "txt" : "pdf";
}

function canonicalMime(format: SourceFormat): string {
  return format === "epub" ? "application/epub+zip" : format === "text" ? "text/plain" : "application/pdf";
}

function validMetadata(value: unknown): value is BookkeysLibraryMetadata {
  if (!isRecord(value)) return false;
  return typeof value.id === "string" && value.id.length > 0 && value.id.length <= 200 &&
    typeof value.name === "string" && value.name.length > 0 && value.name.length <= 500 &&
    typeof value.shelf === "string" && typeof value.fp === "string" &&
    typeof value.cover === "string" &&
    Number.isSafeInteger(value.size) && Number(value.size) >= 0 &&
    Number.isSafeInteger(value.pages) && Number(value.pages) >= 0 &&
    typeof value.added === "number" && Number.isFinite(value.added) &&
    (value.fmt === undefined || value.fmt === "epub" || value.fmt === "text");
}

function manifestFrom(value: unknown): SourceFileManifestV1 {
  if (!isRecord(value) || value.app !== "bookkeys-source-files" || value.version !== 1 ||
      typeof value.exportedAt !== "number" || !Number.isFinite(value.exportedAt) ||
      !Array.isArray(value.books) || value.books.length > MAX_BOOKS) {
    throw new Error("This is not a supported Bookkeys source-file backup.");
  }
  const ids = new Set<string>();
  const paths = new Set<string>();
  let total = 0;
  const books: SourceFileRecord[] = [];
  for (const item of value.books) {
    if (!isRecord(item) || !validMetadata(item.metadata) ||
        typeof item.path !== "string" || !/^files\/[0-9]{4}[.](pdf|epub|txt)$/.test(item.path) ||
        typeof item.size !== "number" || !Number.isSafeInteger(item.size) ||
        item.size <= 0 || item.size > MAX_FILE_BYTES ||
        typeof item.mimeType !== "string" ||
        (item.format !== "pdf" && item.format !== "epub" && item.format !== "text")) {
      throw new Error("The Bookkeys source-file backup contains an invalid book entry.");
    }
    const metadata = item.metadata;
    if (metadata.fmt !== undefined && metadata.fmt !== item.format) {
      throw new Error("The Bookkeys source-file backup format does not match its metadata.");
    }
    if (ids.has(metadata.id) || paths.has(item.path) ||
        item.path.split("/").some((part) => part === "..") ||
        item.size !== metadata.size || item.path !== "files/" + String(books.length).padStart(4, "0") + "." + extension(item.format)) {
      throw new Error("The Bookkeys source-file backup contains duplicate or inconsistent entries.");
    }
    ids.add(metadata.id);
    paths.add(item.path);
    total += item.size;
    if (total > MAX_TOTAL_BYTES) throw new Error("The Bookkeys source-file backup is too large to restore safely.");
    books.push({
      metadata: { ...metadata, cover: "" },
      path: item.path,
      size: item.size,
      mimeType: canonicalMime(item.format),
      format: item.format,
    });
  }
  return {
    app: "bookkeys-source-files",
    version: 1,
    exportedAt: value.exportedAt,
    books,
  };
}

/** Export only original PDF/EPUB/text source blobs and their library metadata.
 * Progress, settings, localStorage keys and custom artwork remain in their own owners.
 */
export async function createBookkeysSourceFileBackup(
  database: BookkeysDatabase,
  now = Date.now(),
): Promise<Blob> {
  const entries = await database.listMetadata();
  if (entries.length > MAX_BOOKS) throw new Error("The Bookkeys library has too many books for one source-file backup.");
  const zip = new JSZip();
  const books: SourceFileRecord[] = [];
  let total = 0;
  for (const metadata of entries) {
    const blob = await database.getFile(metadata.id);
    if (!blob) throw new Error("The original source file for " + metadata.name + " is missing. No backup was exported.");
    if (blob.size <= 0 || blob.size > MAX_FILE_BYTES) {
      throw new Error("The source file for " + metadata.name + " exceeds the 50 MB per-file backup limit.");
    }
    total += blob.size;
    if (total > MAX_TOTAL_BYTES) throw new Error("The Bookkeys library exceeds the 180 MB source-file backup limit.");
    const format = sourceFormat(metadata, blob);
    const path = "files/" + String(books.length).padStart(4, "0") + "." + extension(format);
    const cleanMetadata = { ...metadata, size: blob.size, cover: "" };
    zip.file(path, blob);
    books.push({
      metadata: cleanMetadata,
      path,
      size: blob.size,
      mimeType: canonicalMime(format),
      format,
    });
  }
  const manifest: SourceFileManifestV1 = {
    app: "bookkeys-source-files",
    version: 1,
    exportedAt: Math.round(now),
    books,
  };
  zip.file("manifest.json", JSON.stringify(manifest));
  const archive = await zip.generateAsync({
    type: "blob",
    compression: "DEFLATE",
    compressionOptions: { level: 5 },
  });
  if (archive.size > MAX_ARCHIVE_BYTES) throw new Error("The compressed source-file backup exceeds the 200 MB archive limit.");
  return archive;
}

/** Validate the complete manifest before writes, then restore each book through
 * the existing metadata+file IndexedDB transaction. Existing IDs/fingerprints win.
 */
export async function restoreBookkeysSourceFileBackup(
  database: BookkeysDatabase,
  archive: Blob,
): Promise<SourceFileRestoreResult> {
  if (archive.size <= 0 || archive.size > MAX_ARCHIVE_BYTES) {
    throw new Error("The Bookkeys source-file archive must be between 1 byte and 200 MB.");
  }
  const zip = await JSZip.loadAsync(archive);
  const manifestEntry = zip.file("manifest.json");
  if (!manifestEntry) throw new Error("The Bookkeys source-file archive has no manifest.");
  let raw: unknown;
  try { raw = JSON.parse(await manifestEntry.async("string")); }
  catch { throw new Error("The Bookkeys source-file manifest is not valid JSON."); }
  const manifest = manifestFrom(raw);
  const expectedPaths = new Set(["manifest.json", ...manifest.books.map((book) => book.path)]);
  const actualPaths = Object.values(zip.files).filter((entry) => !entry.dir).map((entry) => entry.name);
  if (actualPaths.length !== expectedPaths.size || actualPaths.some((path) => !expectedPaths.has(path))) {
    throw new Error("The Bookkeys source-file archive contains unexpected entries.");
  }
  for (const record of manifest.books) {
    const entry = zip.file(record.path) as (JSZip.JSZipObject & { _data?: { uncompressedSize?: number } }) | null;
    if (!entry || entry._data?.uncompressedSize !== record.size) {
      throw new Error("A source file is missing or its declared size does not match the manifest.");
    }
  }

  const existing = await database.listMetadata();
  const existingIds = new Set(existing.map((item) => item.id));
  const existingFingerprints = new Set(existing.map((item) =>
    item.fp + ":" + (item.fmt === "epub" ? "epub" : item.fmt === "text" ? "text" : "pdf"),
  ));
  let imported = 0;
  let skippedExisting = 0;
  let failed = 0;
  for (const record of manifest.books) {
    const fingerprint = record.metadata.fp + ":" + record.format;
    if (existingIds.has(record.metadata.id) || existingFingerprints.has(fingerprint)) {
      skippedExisting += 1;
      continue;
    }
    try {
      const entry = zip.file(record.path);
      if (!entry) { failed += 1; continue; }
      const blob = await entry.async("blob");
      if (blob.size !== record.size) { failed += 1; continue; }
      const source = new Blob([blob], { type: record.mimeType });
      const metadata = { ...record.metadata, size: source.size, cover: "" };
      await database.putBook(metadata, source);
      existingIds.add(metadata.id);
      existingFingerprints.add(fingerprint);
      imported += 1;
    } catch {
      failed += 1;
    }
  }
  return { imported, skippedExisting, failed };
}
