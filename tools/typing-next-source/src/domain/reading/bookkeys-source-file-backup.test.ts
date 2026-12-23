import test from "node:test";
import assert from "node:assert/strict";
import { IDBFactory } from "fake-indexeddb";
import JSZip from "jszip";
import { openBookkeysDatabase } from "../persistence/bookkeys-v1-database";
import type { BookkeysLibraryMetadata } from "../persistence/bookkeys-v1-contracts";
import {
  createBookkeysSourceFileBackup,
  restoreBookkeysSourceFileBackup,
} from "./bookkeys-source-file-backup";

function metadata(id: string, format: "pdf" | "epub" | "text" = "pdf"): BookkeysLibraryMetadata {
  return {
    id, shelf: "main", name: "Book " + id, size: 4, pages: 2, added: 1,
    fp: "fingerprint-" + id, cover: "data:image/png;base64,AAAA",
    ...(format === "pdf" ? {} : { fmt: format }),
  };
}

test("exports source blobs and metadata without local progress or artwork entries", async () => {
  const db = await openBookkeysDatabase(new IDBFactory());
  await db.putBook(metadata("pdf-1"), new Blob(["%PDF"], { type: "application/pdf" }));
  await db.putBook(metadata("epub-1", "epub"), new Blob(["EPUB"], { type: "application/epub+zip" }));
  await db.putArtwork("art:gothic", "data:image/png;base64,BBBB");
  const archive = await createBookkeysSourceFileBackup(db, 1234);
  const zip = await JSZip.loadAsync(archive);
  const manifest = JSON.parse(await zip.file("manifest.json")!.async("string"));
  assert.equal(manifest.app, "bookkeys-source-files");
  assert.equal(manifest.version, 1);
  assert.equal(manifest.exportedAt, 1234);
  assert.equal(manifest.books.length, 2);
  assert.equal(manifest.books[0].metadata.cover, "");
  assert.deepEqual(new Set(manifest.books.map((book: { path: string }) => book.path)), new Set(["files/0000.epub", "files/0001.pdf"]));
  assert.equal(Boolean(zip.file("art:gothic")), false);
  db.close();
});

test("restores missing source files but preserves existing IDs and fingerprints", async () => {
  const source = await openBookkeysDatabase(new IDBFactory());
  await source.putBook(metadata("pdf-1"), new Blob(["%PDF"], { type: "application/pdf" }));
  await source.putBook(metadata("epub-1", "epub"), new Blob(["EPUB"], { type: "application/epub+zip" }));
  const archive = await createBookkeysSourceFileBackup(source, 1234);

  const target = await openBookkeysDatabase(new IDBFactory());
  await target.putBook(metadata("pdf-1"), new Blob(["LOCAL"], { type: "application/pdf" }));
  const result = await restoreBookkeysSourceFileBackup(target, archive);
  assert.deepEqual(result, { imported: 1, skippedExisting: 1, failed: 0 });
  assert.equal(await (await target.getFile("pdf-1"))?.text(), "LOCAL");
  assert.equal(await (await target.getFile("epub-1"))?.text(), "EPUB");
  assert.equal((await target.getMetadata("epub-1"))?.cover, "");
  source.close();
  target.close();
});

test("rejects malformed manifests and unexpected archive entries before restoring", async () => {
  const target = await openBookkeysDatabase(new IDBFactory());
  const malformed = new JSZip();
  malformed.file("manifest.json", JSON.stringify({ app: "bookkeys", version: 1, exportedAt: 1, books: [] }));
  await assert.rejects(
    restoreBookkeysSourceFileBackup(target, await malformed.generateAsync({ type: "blob" })),
    /not a supported Bookkeys source-file backup/,
  );

  const extra = new JSZip();
  extra.file("manifest.json", JSON.stringify({ app: "bookkeys-source-files", version: 1, exportedAt: 1, books: [] }));
  extra.file("unexpected.txt", "not allowed");
  await assert.rejects(
    restoreBookkeysSourceFileBackup(target, await extra.generateAsync({ type: "blob" })),
    /unexpected entries/,
  );
  assert.deepEqual(await target.listMetadata(), []);
  target.close();
});

test("uses legacy text metadata when a source Blob has a generic MIME type", async () => {
  const source = await openBookkeysDatabase(new IDBFactory());
  await source.putBook(
    metadata("generic-text", "text"),
    new Blob(["plain text"], { type: "application/octet-stream" }),
  );
  const archive = await createBookkeysSourceFileBackup(source);
  const zip = await JSZip.loadAsync(archive);
  const manifest = JSON.parse(await zip.file("manifest.json")!.async("string"));
  assert.equal(manifest.books[0].format, "text");
  assert.equal(manifest.books[0].path, "files/0000.txt");

  const target = await openBookkeysDatabase(new IDBFactory());
  const result = await restoreBookkeysSourceFileBackup(target, archive);
  assert.deepEqual(result, { imported: 1, skippedExisting: 0, failed: 0 });
  assert.equal((await target.getMetadata("generic-text"))?.fmt, "text");
  const restored = await target.getFile("generic-text");
  assert.equal(restored?.type, "text/plain");
  assert.equal(await restored?.text(), "plain text");
  source.close();
  target.close();
});

test("rejects export when stored source MIME conflicts with Bookkeys metadata", async () => {
  const db = await openBookkeysDatabase(new IDBFactory());
  await db.putBook(metadata("mismatched-epub", "epub"), new Blob(["%PDF"], { type: "application/pdf" }));
  await assert.rejects(
    createBookkeysSourceFileBackup(db),
    /MIME type does not match its EPUB metadata/,
  );
  db.close();
});

test("rejects a manifest whose declared format conflicts with its metadata before writing", async () => {
  const target = await openBookkeysDatabase(new IDBFactory());
  const zip = new JSZip();
  zip.file("manifest.json", JSON.stringify({
    app: "bookkeys-source-files",
    version: 1,
    exportedAt: 1,
    books: [{
      metadata: metadata("mismatched-epub", "epub"),
      path: "files/0000.pdf",
      size: 4,
      mimeType: "application/pdf",
      format: "pdf",
    }],
  }));
  zip.file("files/0000.pdf", "%PDF");
  await assert.rejects(
    restoreBookkeysSourceFileBackup(target, await zip.generateAsync({ type: "blob" })),
    /format does not match its metadata/,
  );
  assert.deepEqual(await target.listMetadata(), []);
  target.close();
});

test("fails export rather than silently omitting a missing source file", async () => {
  const db = await openBookkeysDatabase(new IDBFactory());
  await db.putBook(metadata("missing"), new Blob(["%PDF"], { type: "application/pdf" }));
  const transaction = db.raw.transaction("files", "readwrite");
  transaction.objectStore("files").delete("missing");
  await new Promise<void>((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error);
  });
  await assert.rejects(createBookkeysSourceFileBackup(db), /missing/);
  db.close();
});
