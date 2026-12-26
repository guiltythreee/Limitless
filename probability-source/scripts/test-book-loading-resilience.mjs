#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import "./ts-resolve-hook.mjs";
import { JSDOM } from "jsdom";


const bookOneSource = readFileSync(new URL("../app/book-01/BookOne.tsx", import.meta.url), "utf8");
const bookTwoSource = readFileSync(new URL("../app/book-02/BookTwo.tsx", import.meta.url), "utf8");
assert.ok(bookOneSource.includes('const PROGRESS_KEY = "limitless.probability.book-01.interactive.v2";'), "Book 01 progress storage contract remains unchanged");
assert.ok(bookTwoSource.includes('const progressKey = "limitless.probability.book-02.reader.v1";'), "Book 02 progress storage contract remains unchanged");

const dom = new JSDOM("<!doctype html><html><body><div id=root></div></body></html>", {
  url: "http://localhost/probability/",
  pretendToBeVisual: true,
});
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.localStorage = dom.window.localStorage;
globalThis.CustomEvent = dom.window.CustomEvent;
globalThis.Event = dom.window.Event;
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const originalFetch = globalThis.fetch;
const { act, createElement: h } = await import("react");
const { createRoot } = await import("react-dom/client");
const BookOne = (await import("../app/book-01/BookOne.tsx")).default;
const BookTwo = (await import("../app/book-02/BookTwo.tsx")).default;
const { allQuestions } = await import("../app/lib/questions.ts");
const { recordAttempt, STORAGE_KEY } = await import("../app/lib/store.ts");
const { summarizePracticeProgress } = await import("../app/lib/practice-progress.ts");

const settle = async () => act(async () => {
  await new Promise((resolve) => setTimeout(resolve, 0));
});
const button = (label) => {
  const result = [...document.querySelectorAll("button")].find((item) => item.textContent?.trim() === label);
  assert.ok(result, `Expected a visible "${label}" button.`);
  return result;
};
const response = (body, status = 200) => new Response(body, { status });

async function testBookOneShowsLoadedQuestionsWhileSolutionsArePending() {
  document.body.innerHTML = '<div id="root"></div>';
  localStorage.clear();
  let finishSolution;
  let questionCalls = 0;

  globalThis.fetch = async (input) => {
    const url = String(input);
    if (url.endsWith("chapter-1-questions.txt")) {
      questionCalls += 1;
      return response("PROBLEMS\n1. A fair coin is tossed. Find the probability of heads.\nTHEORETICAL EXERCISES\n");
    }
    if (url.endsWith("chapter-1-solutions.txt")) {
      return new Promise((resolve) => { finishSolution = resolve; });
    }
    throw new Error("Unexpected Book 01 request: " + url);
  };

  const root = createRoot(document.getElementById("root"));
  await act(async () => root.render(h(BookOne)));
  await settle();

  assert.equal(questionCalls, 1);
  assert.match(document.body.textContent, /A fair coin is tossed/,
    "the successful question response is rendered before the solution response completes");
  assert.match(document.body.textContent, /Refreshing available chapter content/,
    "the reader identifies the outstanding source request without hiding loaded questions");
  assert.doesNotMatch(document.body.textContent, /Retry chapter sources/,
    "no failure is reported while the second source is still pending");

  await act(async () => {
    finishSolution(response("Temporary failure", 503));
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  await settle();

  assert.match(document.body.textContent, /chapter solution source could not be loaded \(HTTP 503\)/i,
    "the independently failed solution source becomes a retryable warning");
  assert.match(document.body.textContent, /A fair coin is tossed/,
    "the first source remains visible after the second source fails");
  await act(async () => root.unmount());
}

async function testBookOnePartialContentAndManualRetry() {
  document.body.innerHTML = '<div id="root"></div>';
  localStorage.clear();
  let questionCalls = 0;
  let solutionCalls = 0;

  globalThis.fetch = async (input) => {
    const url = String(input);
    if (url.endsWith("chapter-1-questions.txt")) {
      questionCalls += 1;
      return response(
        "PROBLEMS\n1. A fair coin is tossed. Find the probability of heads.\nTHEORETICAL EXERCISES\n",
      );
    }
    if (url.endsWith("chapter-1-solutions.txt")) {
      solutionCalls += 1;
      if (solutionCalls === 1) return response("Temporary failure", 503);
      return response(
        "A. Problems\n1. Fair coin toss\nP(H) = 1/2.\nB. Theoretical Exercises\nC. Self-Test Problems and Exercises\n",
      );
    }
    throw new Error("Unexpected Book 01 request: " + url);
  };

  const root = createRoot(document.getElementById("root"));
  await act(async () => root.render(h(BookOne)));
  await settle();

  assert.equal(questionCalls, 1);
  assert.equal(solutionCalls, 1);
  assert.match(document.body.textContent, /chapter solution source could not be loaded \(HTTP 503\)/i);
  assert.match(document.body.textContent, /A fair coin is tossed/,
    "the successful question source remains usable when the solution source fails");
  assert.equal(button("Reveal solution").disabled, true,
    "a missing solution is not presented as though it were available");

  await act(async () => {
    button("Retry chapter sources").click();
    await new Promise((resolve) => setTimeout(resolve, 0));
  });

  assert.equal(questionCalls, 2, "retry reloads the question source");
  assert.equal(solutionCalls, 2, "retry reloads the failed solution source");
  assert.doesNotMatch(document.body.textContent, /chapter solution source could not be loaded/i);
  assert.equal(button("Reveal solution").disabled, false,
    "a recovered solution is attached to the existing question");

  await act(async () => button("Reveal solution").click());
  assert.match(document.body.textContent, /P\(H\) = 1\/2\./);
  await act(async () => root.unmount());
}

async function testAllQuestionsPracticeWritesVisibleProgress() {
  localStorage.clear();
  const firstQuestion = allQuestions[0];
  const secondQuestion = allQuestions[1];
  const scopeKeys = allQuestions.map((question) => question.key);

  assert.deepEqual(summarizePracticeProgress(scopeKeys, []), {
    attempted: 0, submissions: 0, total: allQuestions.length,
  });

  const firstAttempt = recordAttempt(firstQuestion.key, [0], 1200);
  assert.ok(firstAttempt, "submitting a question from the canonical All Questions bank records an attempt");
  let saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  assert.equal(saved.attempts?.length, 1, "the submitted answer is persisted in the canonical Probability record");
  assert.equal(saved.attempts[0].q, firstQuestion.key, "the attempt retains its canonical question key");
  assert.deepEqual(summarizePracticeProgress(scopeKeys, saved.attempts), {
    attempted: 1, submissions: 1, total: allQuestions.length,
  });

  recordAttempt(firstQuestion.key, [1], 800);
  saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  assert.deepEqual(summarizePracticeProgress(scopeKeys, saved.attempts), {
    attempted: 1, submissions: 2, total: allQuestions.length,
  }, "a retry increases submissions but does not double-count distinct question progress");

  recordAttempt(secondQuestion.key, [0], 900);
  saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  assert.deepEqual(summarizePracticeProgress(scopeKeys, saved.attempts), {
    attempted: 2, submissions: 3, total: allQuestions.length,
  }, "a second distinct question increments the visible progress numerator");
}
async function testBookTwoReconnectRetry() {
  document.body.innerHTML = '<div id="root"></div>';
  localStorage.clear();
  let chapterCalls = 0;

  globalThis.fetch = async (input) => {
    const url = String(input);
    if (url.endsWith("/book.json")) return response("Catalogue temporarily unavailable", 503);
    if (url.endsWith("/chapters/chapter-01.md")) {
      chapterCalls += 1;
      if (chapterCalls === 1) return response("Chapter temporarily unavailable", 503);
      return response("# Chapter 1\n\nRecovered chapter text after reconnect.");
    }
    throw new Error("Unexpected Book 02 request: " + url);
  };

  const root = createRoot(document.getElementById("root"));
  await act(async () => root.render(h(BookTwo)));
  await settle();

  assert.equal(chapterCalls, 1);
  assert.match(document.body.textContent, /HTTP 503/);
  assert.ok(button("Retry chapter content"),
    "a failed chapter remains retryable while the local fallback catalogue is usable");

  await act(async () => {
    window.dispatchEvent(new window.Event("online"));
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  await settle();

  assert.equal(chapterCalls, 2, "the online event starts a fresh chapter request");
  assert.match(document.body.textContent, /Recovered chapter text after reconnect/);
  assert.doesNotMatch(document.body.textContent, /HTTP 503/);
  await act(async () => root.unmount());
}

try {
  await testBookOneShowsLoadedQuestionsWhileSolutionsArePending();
  await testBookOnePartialContentAndManualRetry();
  await testAllQuestionsPracticeWritesVisibleProgress();
  await testBookTwoReconnectRetry();
  console.log("Probability book loading resilience: partial content, manual retry and reconnect checks passed.");
} finally {
  globalThis.fetch = originalFetch;
  dom.window.close();
}
