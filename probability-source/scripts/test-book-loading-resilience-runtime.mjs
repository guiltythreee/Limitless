#!/usr/bin/env node
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";

const dom = new JSDOM("<!doctype html><html><body><div id=root></div></body></html>", {
  url: "http://localhost/probability/",
  pretendToBeVisual: true,
});
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.localStorage = dom.window.localStorage;
globalThis.CustomEvent = dom.window.CustomEvent;
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const originalFetch = globalThis.fetch;
const { act, createElement: h } = await import("react");
const { createRoot } = await import("react-dom/client");
const BookOne = (await import("../app/book-01/BookOne.tsx")).default;
const BookTwo = (await import("../app/book-02/BookTwo.tsx")).default;

const settle = async () => act(async () => {
  await new Promise((resolve) => setTimeout(resolve, 0));
});
const button = (label) => {
  const found = [...document.querySelectorAll("button")].find((item) => item.textContent?.trim() === label);
  assert.ok(found, `Expected a visible "${label}" button.`);
  return found;
};
const response = (body, status = 200, contentType = "text/plain") =>
  new Response(body, { status, headers: { "Content-Type": contentType } });

async function testBookOnePreservesQuestionsAndRetriesSolutions() {
  document.body.innerHTML = '<div id="root"></div>';
  localStorage.clear();
  let questionCalls = 0;
  let solutionCalls = 0;

  globalThis.fetch = async (input) => {
    const url = String(input);
    if (url.endsWith("chapter-1-questions.txt")) {
      questionCalls += 1;
      return response("PROBLEMS\\n1. A fair coin is tossed. Find the probability of heads.\\nTHEORETICAL EXERCISES\\n");
    }
    if (url.endsWith("chapter-1-solutions.txt")) {
      solutionCalls += 1;
      if (solutionCalls === 1) return response("Temporary failure", 503);
      return response("A. Problems\\n1. Fair coin toss\\nP(H) = 1/2.\\nB. Theoretical Exercises\\nC. Self-Test Problems and Exercises\\n");
    }
    throw new Error("Unexpected Book 01 request: " + url);
  };

  const root = createRoot(document.getElementById("root"));
  await act(async () => root.render(h(BookOne)));
  await settle();

  assert.equal(questionCalls, 1);
  assert.equal(solutionCalls, 1);
  assert.match(document.body.textContent, /chapter solution source could not be loaded \\(HTTP 503\\)/i);
  assert.match(document.body.textContent, /A fair coin is tossed/,
    "successfully loaded questions remain available when the solution source fails");
  assert.equal(button("Reveal solution").disabled, true,
    "a failed solution is not represented as an available answer");

  await act(async () => {
    button("Retry").click();
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  await settle();

  assert.equal(questionCalls, 2, "retry refetches the question source");
  assert.equal(solutionCalls, 2, "retry refetches the failed solution source");
  assert.doesNotMatch(document.body.textContent, /chapter solution source could not be loaded/i);
  assert.equal(button("Reveal solution").disabled, false,
    "the recovered solution is attached to the original question");

  await act(async () => button("Reveal solution").click());
  assert.match(document.body.textContent, /P\\(H\\) = 1\\/2\\./);
  await act(async () => root.unmount());
}

async function testBookTwoRetriesAfterReconnect() {
  document.body.innerHTML = '<div id="root"></div>';
  localStorage.clear();
  let chapterCalls = 0;

  globalThis.fetch = async (input) => {
    const url = String(input);
    if (url.endsWith("/book.json")) return response("Catalogue unavailable", 503);
    if (url.endsWith("/chapters/chapter-01.md")) {
      chapterCalls += 1;
      if (chapterCalls === 1) return response("Temporary failure", 503);
      return response("# Chapter 1\\n\\nRecovered chapter text after reconnect.");
    }
    throw new Error("Unexpected Book 02 request: " + url);
  };

  const root = createRoot(document.getElementById("root"));
  await act(async () => root.render(h(BookTwo)));
  await settle();

  assert.equal(chapterCalls, 1);
  assert.match(document.body.textContent, /HTTP 503/);
  assert.ok(button("Retry chapter content"),
    "the failed chapter remains manually retryable while the fallback catalogue is usable");

  await act(async () => {
    window.dispatchEvent(new window.Event("online"));
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  await settle();

  assert.equal(chapterCalls, 2, "reconnection starts a fresh chapter request");
  assert.match(document.body.textContent, /Recovered chapter text after reconnect/);
  assert.doesNotMatch(document.body.textContent, /HTTP 503/);
  await act(async () => root.unmount());
}

try {
  await testBookOnePreservesQuestionsAndRetriesSolutions();
  await testBookTwoRetriesAfterReconnect();
  console.log("Probability Book 01/02 runtime recovery: partial content, manual retry and reconnect passed.");
} finally {
  globalThis.fetch = originalFetch;
  dom.window.close();
}
