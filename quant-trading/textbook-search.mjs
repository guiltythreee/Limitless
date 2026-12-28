// Plain-text search over the chapters, one result per section, linking to that section's heading.
import { slugify } from "./reader-render.mjs";

const tidy = (text) => text
  .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
  .replace(/<[^>]*>/g, "")
  .replace(/\\\\(?=[A-Za-z{}])/g, "\\")
  .replace(/[*`$]|^[ \t]*[>|#-]+/gm, "")
  .replace(/\s+/g, " ")
  .trim();

export function sectionsOf(source) {
  const sections = [{ title: "Start of the chapter", id: "", lines: [] }];
  const seen = new Map();
  let fenced = false;
  for (const line of source.split("\n")) {
    if (/^[ \t>]*(```|~~~)/.test(line)) fenced = !fenced;
    const heading = !fenced && line.match(/^(#{1,6})[ \t]+(.+?)[ \t]*#*$/);
    if (!heading) { sections.at(-1).lines.push(line); continue; }
    const custom = heading[2].match(/\s*\{#([\w-]+)\}\s*$/);
    const written = custom ? heading[2].slice(0, custom.index) : heading[2];
    const title = written.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\\\\(?=[A-Za-z{}])/g, "\\").replace(/<[^>]*>/g, "").replace(/[*`$]/g, "");
    const base = slugify(title), count = seen.get(base) || 0;
    seen.set(base, count + 1);
    sections.push({ title: title.trim(), id: count ? `${base}-${count}` : base, lines: [] });
  }
  return sections.map(({ title, id, lines }) => ({ title, id, text: tidy(lines.join("\n")) }));
}

export function searchSections(documents, query, limit = 40) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const hits = [];
  if (!words.length) return hits;
  for (const { path, title, sections } of documents) {
    for (const section of sections) {
      const heading = section.title.toLowerCase(), body = section.text.toLowerCase();
      if (!words.every((word) => heading.includes(word) || body.includes(word))) continue;
      const at = Math.max(0, body.indexOf(words[0]) - 60);
      hits.push({
        path, chapter: title, section: section.title, id: section.id,
        snippet: `${at ? "…" : ""}${section.text.slice(at, at + 180)}…`,
        rank: words.every((word) => heading.includes(word)) ? 0 : 1,
      });
    }
  }
  // Sections whose heading matches come first; otherwise keep book order.
  return hits.sort((a, b) => a.rank - b.rank).slice(0, limit);
}
