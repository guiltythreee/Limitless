"use client";

import { Fragment, type ReactNode } from "react";
import katex from "katex";

type Props = { source: string; className?: string };

const INLINE_PARTS = /(\$\$[\s\S]+?\$\$|\$[^$\n]+\$|\\\([\s\S]+?\\\)|\*\*[^*]+\*\*|\*[^*]+\*)/g;

function inlineParts(value: string): ReactNode[] {
  return value.split(INLINE_PARTS).map((part, index) => {
    const display = part.startsWith("$$") && part.endsWith("$$");
    const bracket = part.startsWith("\\(") && part.endsWith("\\)");
    const math = display || bracket || (part.startsWith("$") && part.endsWith("$"));
    if (math) {
      const expression = display ? part.slice(2, -2) : bracket ? part.slice(2, -2) : part.slice(1, -1);
      const html = katex.renderToString(expression, {
        displayMode: display,
        throwOnError: false,
        strict: "ignore",
        trust: false,
      });
      return <span key={index} className={display ? "wo200-math-display" : "wo200-math-inline"} dangerouslySetInnerHTML={{ __html: html }} />;
    }
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*")) return <em key={index}>{part.slice(1, -1)}</em>;
    return <Fragment key={index}>{part}</Fragment>;
  });
}

export default function MarkdownMath({ source, className }: Props) {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];
  let listKind: "ol" | "ul" | null = null;
  let table: string[][] = [];

  const flushParagraph = () => {
    if (!paragraph.length) return;
    blocks.push(<p key={blocks.length}>{inlineParts(paragraph.join(" "))}</p>);
    paragraph = [];
  };
  const flushList = () => {
    if (!list.length) return;
    const Tag = listKind === "ol" ? "ol" : "ul";
    blocks.push(<Tag key={blocks.length}>{list.map((item, i) => <li key={i}>{inlineParts(item)}</li>)}</Tag>);
    list = [];
    listKind = null;
  };
  const flushTable = () => {
    if (!table.length) return;
    const rows = table.filter((row) => !row.every((cell) => /^:?-{3,}:?$/.test(cell.trim())));
    blocks.push(
      <div className="wo200-table-wrap" key={blocks.length}>
        <table><tbody>{rows.map((row, i) => (
          <tr key={i}>{row.map((cell, j) => i === 0
            ? <th key={j}>{inlineParts(cell.trim())}</th>
            : <td key={j}>{inlineParts(cell.trim())}</td>)}</tr>
        ))}</tbody></table>
      </div>,
    );
    table = [];
  };

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i].trim();
    if (!line) { flushParagraph(); flushList(); flushTable(); continue; }
    if (line.startsWith(":::")) continue;
    if (line === "---") {
      flushParagraph(); flushList(); flushTable();
      blocks.push(<hr key={blocks.length} />);
      continue;
    }
    if (line === "$$") {
      flushParagraph(); flushList(); flushTable();
      const equation: string[] = [];
      i += 1;
      while (i < lines.length && lines[i].trim() !== "$$") { equation.push(lines[i]); i += 1; }
      blocks.push(<div className="wo200-math-block" key={blocks.length}>{inlineParts("$$" + equation.join("\n") + "$$")}</div>);
      continue;
    }
    if (line.startsWith("#")) {
      flushParagraph(); flushList(); flushTable();
      const depth = Math.min(4, (line.match(/^#+/)?.[0].length ?? 2));
      const Tag = ("h" + depth) as "h1" | "h2" | "h3" | "h4";
      blocks.push(<Tag key={blocks.length}>{inlineParts(line.replace(/^#+\s*/, ""))}</Tag>);
      continue;
    }
    if (line.startsWith("|") && line.endsWith("|")) {
      flushParagraph(); flushList();
      table.push(line.slice(1, -1).split("|"));
      continue;
    }
    if (/^(?:[-*•])\s+/.test(line) || /^\d+[.)]\s+/.test(line)) {
      flushParagraph(); flushTable();
      const kind = /^\d+[.)]\s+/.test(line) ? "ol" : "ul";
      if (list.length && listKind !== kind) flushList();
      listKind = kind;
      list.push(line.replace(/^(?:[-*•]|\d+[.)])\s+/, ""));
      continue;
    }
    flushList(); flushTable();
    paragraph.push(line.startsWith(">") ? line.slice(1).trim() : line);
  }
  flushParagraph(); flushList(); flushTable();

  return <div className={["wo200-markdown", className].filter(Boolean).join(" ")}>{blocks}</div>;
}
