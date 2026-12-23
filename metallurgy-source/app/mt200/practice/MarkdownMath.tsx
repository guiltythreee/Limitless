"use client";

import { mdToHtml } from "../../lib/md";

type Props = { source: string; className?: string };

/**
 * MT200 paper and marking-scheme reader.
 *
 * Uses the same Markdown → HTML and KaTeX pipeline as Limitless course lessons,
 * wrapped in the existing .prose textbook reading layout.
 */
export default function MarkdownMath({ source, className }: Props) {
  const html = mdToHtml(source);
  return (
    <article
      className={["prose", "mt200-markdown", className].filter(Boolean).join(" ")}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
