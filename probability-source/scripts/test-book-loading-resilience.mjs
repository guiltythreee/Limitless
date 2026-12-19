import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const bookOne = read("../app/book-01/BookOne.tsx");
const bookTwo = read("../app/book-02/BookTwo.tsx");

assert.ok(bookOne.includes('const [retryCount, setRetryCount] = useState(0);'), "Book 01 keeps a retry generation for the selected chapter");
assert.ok(bookOne.includes("}, [chapter, retryCount]);"), "Book 01 retries the same chapter without requiring a selection change");
assert.ok(bookOne.includes("new AbortController()"), "Book 01 can cancel obsolete requests");
assert.ok(bookOne.includes("window.setTimeout(() => controller.abort(), 15000)"), "Book 01 turns a hung request into a retryable timeout");
assert.ok(bookOne.includes("window.clearTimeout(timeoutId)"), "Book 01 clears its request deadline after completion or cancellation");
assert.ok(bookOne.includes('window.addEventListener("online", retryOnReconnect);'), "Book 01 retries after connectivity returns");
assert.ok(bookOne.includes("if (!error) return;"), "Book 01 only installs reconnect retry while an error is visible");
assert.ok(bookOne.includes('window.removeEventListener("online", retryOnReconnect);'), "Book 01 removes its reconnect listener after recovery");
assert.ok(bookOne.includes("Retry chapter sources"), "Book 01 exposes a manual retry action in its failure state");
assert.ok(bookOne.includes("if (cancelled) return;"), "Book 01 retains cancellation protection for stale chapter requests");
assert.ok(bookOne.includes("Promise.allSettled(["), "Book 01 keeps successful questions visible when its solution source fails");
assert.ok(bookOne.includes('const loadSource = async (url: string, label: "question" | "solution") =>'),
  "Book 01 validates each source response independently");
assert.ok(bookOne.includes('The chapter ${label} source could not be loaded (HTTP ${response.status}).'),
  "Book 01 reports source-specific HTTP failures");
assert.ok(bookOne.includes('loadSource(`${PUBLIC_BASE_PATH}/probability-books/chapter-${chapter}-questions.txt`, "question")'),
  "Book 01 loads its question source independently");
assert.ok(bookOne.includes('loadSource(`${PUBLIC_BASE_PATH}/probability-books/chapter-${chapter}-solutions.txt`, "solution")'),
  "Book 01 loads its solution source independently");
assert.ok(bookOne.includes("Refreshing available chapter content…"), "Book 01 indicates background retry without hiding partial content");

assert.ok(bookTwo.includes('const [retryCount, setRetryCount] = useState(0);'), "Book 02 keeps a retry generation for the selected chapter");
assert.ok(bookTwo.includes("}, [selected, section, retryCount]);"), "Book 02 retries the same chapter and section without changing selection");
assert.ok(bookTwo.includes("new AbortController()"), "Book 02 can cancel obsolete requests");
assert.ok(bookTwo.includes("window.setTimeout(() => controller.abort(), 15000)"), "Book 02 turns a hung request into a retryable timeout");
assert.ok(bookTwo.includes("window.clearTimeout(timeoutId)"), "Book 02 clears its request deadline after completion or cancellation");
assert.ok(bookTwo.includes('window.addEventListener("online", retryOnReconnect);'), "Book 02 retries after connectivity returns");
assert.ok(bookTwo.includes("if (!error) return;"), "Book 02 only installs reconnect retry while an error is visible");
assert.ok(bookTwo.includes('window.removeEventListener("online", retryOnReconnect);'), "Book 02 removes its reconnect listener after recovery");
assert.ok(bookTwo.includes("Retry chapter content"), "Book 02 exposes a manual retry action in its failure state");
assert.ok(bookTwo.includes("if (!cancelled) setContent"), "Book 02 retains cancellation protection for stale chapter requests");

// Retry is request lifecycle only: the existing progress contracts stay intact.
assert.ok(bookOne.includes('const PROGRESS_KEY = "limitless.probability.book-01.interactive.v2";'));
assert.ok(bookTwo.includes('const progressKey = "limitless.probability.book-02.reader.v1";'));
console.log("Probability Book 01/02 loading resilience: all assertions passed.");
