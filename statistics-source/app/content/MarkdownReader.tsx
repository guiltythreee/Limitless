import { Fragment, type ReactNode } from "react";

function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*")) return <em key={index}>{part.slice(1, -1)}</em>;
    if (part.startsWith("`") && part.endsWith("`")) return <code key={index}>{part.slice(1, -1)}</code>;
    return <Fragment key={index}>{part}</Fragment>;
  });
}

function cells(line: string) {
  return line.trim().replace(/^\||\|$/g, "").split("|").map(cell => cell.trim());
}

export default function MarkdownReader({ source, revealAnswers = true }: { source: string; revealAnswers?: boolean }) {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  const special = (line: string) => /^(?:#{1,6} |\s*[-*] |\s*\d+\. |>\s?|---+\s*$|\`\`\`)/.test(line);
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    const key = i;
    const heading = /^(#{1,6})\s+(.+)$/.exec(line);
    if (heading) {
      const level = heading[1].length;
      const value = inline(heading[2]);
      blocks.push(level === 1 ? <h2 key={key}>{value}</h2> : level === 2 ? <h3 key={key}>{value}</h3> : <h4 key={key}>{value}</h4>);
      i++; continue;
    }
    if (/^---+\s*$/.test(line)) { blocks.push(<hr key={key} />); i++; continue; }
    if (line.startsWith("```")) {
      const code: string[] = []; i++;
      while (i < lines.length && !lines[i].startsWith("```")) code.push(lines[i++]);
      i++; blocks.push(<pre key={key}>{code.join("\n")}</pre>); continue;
    }
    if (line.includes("|") && i + 1 < lines.length && /^\s*\|?\s*:?-{3,}/.test(lines[i + 1])) {
      const header = cells(line); i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].includes("|") && lines[i].trim()) rows.push(cells(lines[i++]));
      blocks.push(<div key={key} className="statistics-table"><table><thead><tr>{header.map((v, n) => <th key={n}>{inline(v)}</th>)}</tr></thead><tbody>{rows.map((row, n) => <tr key={n}>{row.map((v, j) => <td key={j}>{inline(v)}</td>)}</tr>)}</tbody></table></div>);
      continue;
    }
    const list = /^\s*([-*]|\d+\.)\s+(.+)$/.exec(line);
    if (list) {
      const ordered = /\d/.test(list[1]);
      const items: ReactNode[] = [];
      while (i < lines.length) {
        const item = /^\s*([-*]|\d+\.)\s+(.+)$/.exec(lines[i]);
        if (!item || /\d/.test(item[1]) !== ordered) break;
        items.push(<li key={i}>{inline(item[2])}</li>); i++;
      }
      blocks.push(ordered ? <ol key={key}>{items}</ol> : <ul key={key}>{items}</ul>); continue;
    }
    if (line.startsWith(">")) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].startsWith(">")) quote.push(lines[i++].replace(/^>\s?/, ""));
      blocks.push(<blockquote key={key}>{inline(quote.join(" "))}</blockquote>); continue;
    }
    if (revealAnswers && /^\*\*Answer:\s*.+\*\*/i.test(line.trim())) {
      const answer: string[] = [line]; i++;
      while (i < lines.length && !/^#{1,6} |^---+\s*$/.test(lines[i])) answer.push(lines[i++]);
      blocks.push(<details key={key}><summary>Show answer and explanation</summary><MarkdownReader source={answer.join("\n")} revealAnswers={false} /></details>); continue;
    }
    const paragraph = [line]; i++;
    while (i < lines.length && lines[i].trim() && !special(lines[i]) && !lines[i].includes("|")) paragraph.push(lines[i++]);
    blocks.push(<p key={key}>{inline(paragraph.join(" "))}</p>);
  }
  return <div className="statistics-reader">{blocks}</div>;
}
