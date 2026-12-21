"use client";

import { useState } from "react";
import { createStatisticsOfflineChapterHtml } from "../lib/offline-export.mjs";

type Section = { id: string; title: string };
type RenderedSection = Section & { html: string };

const ALLOWED_TAGS = new Set([
  "DIV", "P", "H2", "H3", "H4", "STRONG", "EM", "CODE", "PRE", "HR",
  "UL", "OL", "LI", "BLOCKQUOTE", "DETAILS", "SUMMARY", "TABLE",
  "THEAD", "TBODY", "TFOOT", "TR", "TH", "TD", "SUP", "SUB", "SPAN",
]);
const FORBIDDEN_TAGS = new Set([
  "SCRIPT", "STYLE", "IFRAME", "OBJECT", "EMBED", "IMG", "SVG", "AUDIO",
  "VIDEO", "SOURCE", "FORM", "INPUT", "BUTTON", "LINK", "META",
]);

function sanitizeRenderedSection(html: string, sectionId: string): string {
  const parsed = new DOMParser().parseFromString(html, "text/html");
  const source = parsed.querySelector(".statistics-reader");
  if (!source) throw new Error("The " + sectionId + " section did not return its rendered Statistics content.");

  function copy(node: Node): Node | null {
    if (node.nodeType === Node.TEXT_NODE) return document.createTextNode(node.nodeValue || "");
    if (node.nodeType !== Node.ELEMENT_NODE) return null;
    const element = node as Element;
    const tag = element.tagName.toUpperCase();
    if (FORBIDDEN_TAGS.has(tag)) return null;

    if (!ALLOWED_TAGS.has(tag)) {
      const fragment = document.createDocumentFragment();
      for (const child of Array.from(element.childNodes)) {
        const copied = copy(child);
        if (copied) fragment.appendChild(copied);
      }
      return fragment;
    }

    const clean = document.createElement(tag.toLowerCase());
    if (tag === "DIV" && element.classList.contains("statistics-table")) clean.className = "statistics-table";
    if (tag === "TD" || tag === "TH") {
      for (const name of ["colspan", "rowspan", "scope"]) {
        const value = element.getAttribute(name);
        if (value && (name === "scope" ? /^(row|col|rowgroup|colgroup)$/i.test(value) : /^\d{1,2}$/.test(value))) {
          clean.setAttribute(name, value);
        }
      }
    }
    for (const child of Array.from(element.childNodes)) {
      const copied = copy(child);
      if (copied) clean.appendChild(copied);
    }
    return clean;
  }

  const wrapper = document.createElement("div");
  for (const child of Array.from(source.childNodes)) {
    const copied = copy(child);
    if (copied) wrapper.appendChild(copied);
  }
  if (!wrapper.textContent?.trim()) throw new Error("The " + sectionId + " section contains no readable content.");
  return wrapper.innerHTML;
}

function downloadBlob(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/html;charset=utf-8" });
  if (blob.size > 1_500_000) throw new Error("This chapter is larger than the 1.5 MB offline-download limit.");
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.hidden = true;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

export default function OfflineChapterDownload({
  chapterId,
  chapterTitle,
  sections,
}: {
  chapterId: string;
  chapterTitle: string;
  sections: Section[];
}) {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");

  async function downloadChapter() {
    if (busy) return;
    setBusy(true);
    setStatus("Preparing all published chapter sections…");
    try {
      if (!/^[a-z0-9-]{1,64}$/.test(chapterId)) throw new Error("This chapter cannot be downloaded.");
      const origin = window.location.origin;
      const sectionHtml: RenderedSection[] = [];
      for (const section of sections) {
        if (!/^[a-z0-9-]{1,64}$/.test(section.id)) throw new Error("A chapter section has an invalid ID.");
        const url = new URL(encodeURIComponent(section.id) + "/", window.location.href);
        if (url.origin !== origin || !url.pathname.startsWith("/statistics/chapters/" + chapterId + "/")) {
          throw new Error("A chapter section resolved outside the Statistics module.");
        }
        const response = await fetch(url.href, {
          method: "GET",
          credentials: "same-origin",
          cache: "no-store",
          headers: { Accept: "text/html" },
        });
        if (!response.ok) throw new Error("Could not prepare " + section.title + " (HTTP " + response.status + "). Retry while online.");
        const finalUrl = new URL(response.url || url.href);
        if (finalUrl.origin !== origin || !finalUrl.pathname.startsWith("/statistics/chapters/" + chapterId + "/")) {
          throw new Error("A chapter section redirected outside the Statistics module.");
        }
        const contentType = response.headers.get("content-type") || "";
        if (!/text\/html/i.test(contentType)) throw new Error("The " + section.title + " page did not return an HTML document.");
        const html = await response.text();
        sectionHtml.push({
          id: section.id,
          title: section.title,
          html: sanitizeRenderedSection(html, section.id),
        });
      }
      const output = createStatisticsOfflineChapterHtml({
        chapterId,
        chapterTitle,
        createdAt: new Date().toISOString(),
        sections: sectionHtml,
      });
      const safeFilename = chapterTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48) || chapterId;
      downloadBlob("statistics-" + chapterId + "-" + safeFilename + "-offline.html", output);
      setStatus("Chapter downloaded. Open the HTML file directly; it works without a connection.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "The chapter could not be downloaded. Retry while online.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="statistics-offline-download">
      <button type="button" onClick={downloadChapter} disabled={busy} aria-busy={busy}>
        {busy ? "Preparing offline chapter…" : "Download chapter for offline study"}
      </button>
      <p role="status" aria-live="polite" aria-atomic="true">{status}</p>
    </div>
  );
}
