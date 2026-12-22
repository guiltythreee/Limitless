import assert from "node:assert/strict";
import { loadAnnotationsForViewer } from "../viewer-storage.mjs";

const saved = [{ id: "note-1", bookId: "book-1", text: "Keep this note" }];
const loaded = await loadAnnotationsForViewer({
  async listAnnotations(bookId) {
    assert.equal(bookId, "book-1");
    return saved;
  },
}, "book-1");
assert.deepEqual(loaded, { annotations: saved, failed: false });

const failed = await loadAnnotationsForViewer({
  async listAnnotations() {
    throw new Error("IndexedDB unavailable");
  },
}, "book-1");
assert.deepEqual(failed, { annotations: [], failed: true });

console.log("viewer storage: annotation read failure is reported without blocking reading");
