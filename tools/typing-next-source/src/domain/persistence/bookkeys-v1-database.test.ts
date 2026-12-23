import test from "node:test";
import assert from "node:assert/strict";
import { IDBFactory } from "fake-indexeddb";
import { openBookkeysDatabase, type IndexedDbFactory } from "./bookkeys-v1-database";
import {
  BOOKKEYS_DATABASE,
  BOOKKEYS_DATABASE_VERSION,
  type BookkeysLibraryMetadata,
} from "./bookkeys-v1-contracts";

function metadata(id: string): BookkeysLibraryMetadata {
  return {
    id,
    shelf: "default",
    name: "Test book",
    size: 4,
    pages: 1,
    added: 1,
    fp: "fingerprint",
    cover: "",
    fmt: "epub",
    retainedExtension: { legacy: true },
  };
}

test("opens the existing database name and v1 schema", async () => {
  const factory = new IDBFactory();
  const db = await openBookkeysDatabase(factory);
  assert.equal(db.raw.name, BOOKKEYS_DATABASE);
  assert.equal(db.raw.version, BOOKKEYS_DATABASE_VERSION);
  assert.deepEqual([...db.raw.objectStoreNames].sort(), ["files", "meta"]);
  db.close();
});

test("closes a database handle if a blocked open succeeds after rejection", async () => {
  let closed = false;
  const request = {} as IDBOpenDBRequest;
  const database = {
    close() { closed = true; },
  } as IDBDatabase;
  const factory = {
    open() {
      queueMicrotask(() => {
        request.onblocked?.call(request, new Event("blocked") as IDBVersionChangeEvent);
        Object.defineProperty(request, "result", { configurable: true, value: database });
        request.onsuccess?.call(request, new Event("success"));
      });
      return request;
    },
  } as IndexedDbFactory;

  await assert.rejects(
    openBookkeysDatabase(factory),
    /Bookkeys library upgrade is blocked/,
  );
  assert.equal(closed, true);
});

test("stores and retrieves metadata and original file bytes", async () => {
  const db = await openBookkeysDatabase(new IDBFactory());
  const source = new Blob(["book"], { type: "application/pdf" });
  await db.putBook(metadata("book-1"), source);

  const savedMetadata = await db.getMetadata("book-1");
  const savedFile = await db.getFile("book-1");
  assert.equal(savedMetadata?.name, "Test book");
  assert.deepEqual(savedMetadata?.retainedExtension, { legacy: true });
  assert.equal(await savedFile?.text(), "book");
  assert.equal(savedFile?.type, "application/pdf");
  db.close();
});

test("lists library metadata without reading or changing original files", async () => {
  const db = await openBookkeysDatabase(new IDBFactory());
  await db.putBook(metadata("book-b"), new Blob(["b"]));
  await db.putBook(metadata("book-a"), new Blob(["a"]));
  const listed = await db.listMetadata();
  assert.deepEqual(listed.map((item) => item.id).sort(), ["book-a", "book-b"]);
  assert.equal(await db.getFile("book-a").then((file) => file?.text()), "a");
  db.close();
});

test("deletes metadata and file together", async () => {
  const db = await openBookkeysDatabase(new IDBFactory());
  await db.putBook(metadata("book-2"), new Blob(["data"]));
  await db.deleteBook("book-2");
  assert.equal(await db.getMetadata("book-2"), undefined);
  assert.equal(await db.getFile("book-2"), undefined);
  db.close();
});

test("preserves custom artwork entries in the original files store", async () => {
  const db = await openBookkeysDatabase(new IDBFactory());
  const art = "data:image/png;base64,AAAA";
  await db.putArtwork("art:gothic", art);
  assert.equal(await db.getArtwork("art:gothic"), art);
  assert.equal(await db.getArtwork("art:missing"), undefined);
  await db.deleteArtwork("art:gothic");
  assert.equal(await db.getArtwork("art:gothic"), undefined);
  db.close();
});


test("opens a populated legacy v1 database without changing existing records", async () => {
  const factory = new IDBFactory();
  const legacy = factory.open(BOOKKEYS_DATABASE, BOOKKEYS_DATABASE_VERSION);
  const legacyDb = await new Promise<IDBDatabase>((resolve, reject) => {
    legacy.onupgradeneeded = () => {
      const db = legacy.result;
      db.createObjectStore("meta", { keyPath: "id" });
      db.createObjectStore("files");
    };
    legacy.onsuccess = () => resolve(legacy.result);
    legacy.onerror = () => reject(legacy.error);
  });

  const seed = legacyDb.transaction(["meta", "files"], "readwrite");
  seed.objectStore("meta").put({
    ...metadata("legacy-book"),
    legacyReaderFlag: "keep-me",
    customNestedData: { revision: 7 },
  });
  seed.objectStore("files").put(new Blob(["legacy bytes"], { type: "application/epub+zip" }), "legacy-book");
  seed.objectStore("files").put("data:image/png;base64,BBBB", "art:garden");
  await new Promise<void>((resolve, reject) => {
    seed.oncomplete = () => resolve();
    seed.onerror = () => reject(seed.error);
    seed.onabort = () => reject(seed.error);
  });
  legacyDb.close();

  const db = await openBookkeysDatabase(factory);
  assert.equal(db.raw.version, BOOKKEYS_DATABASE_VERSION);
  assert.deepEqual([...db.raw.objectStoreNames].sort(), ["files", "meta"]);

  const retainedMetadata = await db.getMetadata("legacy-book");
  assert.equal(retainedMetadata?.legacyReaderFlag, "keep-me");
  assert.deepEqual(retainedMetadata?.customNestedData, { revision: 7 });
  assert.equal(await (await db.getFile("legacy-book"))?.text(), "legacy bytes");
  assert.equal(await db.getArtwork("art:garden"), "data:image/png;base64,BBBB");

  await db.putBook(metadata("new-book"), new Blob(["new bytes"]));
  assert.equal(await (await db.getFile("legacy-book"))?.text(), "legacy bytes");
  assert.equal(await (await db.getFile("new-book"))?.text(), "new bytes");
  db.close();
});
