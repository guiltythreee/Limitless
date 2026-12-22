import assert from "node:assert/strict";
import { loadAnnotationsForViewer, loadAttachmentsForViewer } from "../viewer-storage.mjs";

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

console.log("viewer storage: annotation and attachment read failures are reported without hiding saved data");

const attachments = [{ id: "attachment-1", annotationId: "note-1", name: "diagram.png" }];
const attachmentsLoaded = await loadAttachmentsForViewer({
  async listAttachments(noteId) {
    assert.equal(noteId, "note-1");
    return attachments;
  },
}, "note-1");
assert.deepEqual(attachmentsLoaded, { attachments, failed: false });

const attachmentsFailed = await loadAttachmentsForViewer({
  async listAttachments() {
    throw new Error("IndexedDB unavailable");
  },
}, "note-1");
assert.deepEqual(attachmentsFailed, { attachments: [], failed: true });
