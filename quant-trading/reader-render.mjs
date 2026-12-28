// Turns the vendored GitHub-flavoured Markdown (with $ math) into HTML. Pure: marked and katex are passed in.
import { CHAPTERS, GUIDES } from "./library-manifest.mjs";

export const SOURCE_COMMIT = "2e3d11fb055d67411d49db2c3a5eb2e355d4afdb";
const UPSTREAM = `https://github.com/zcoderz/quant-finance-practice-and-theory/blob/${SOURCE_COMMIT}/`;

const partOf = (path) => path.match(/_([a-g])\.md$/)?.[1].toUpperCase();
export const solutionLabel = (path, index) => `Solutions ${partOf(path) || index + 1}`;
export const DOCUMENTS = {
  ...Object.fromEntries(CHAPTERS.flatMap((chapter) => [
    [chapter.path, chapter.title],
    ...chapter.solutions.map((path, index) => [path, `${chapter.title.split(":")[0]}: ${solutionLabel(path, index)}`]),
  ])),
  ...GUIDES,
};

const escapeHtml = (text) => String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

export const slugify = (text) => text.trim().toLowerCase().replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, "").replace(/ /g, "-");

// Only harmless structural tags from the source survive; anything else is shown as text.
function safeHtml(raw) {
  return raw.replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]*>?/g, (tag) => {
    const anchor = tag.match(/^<a\s+(?:id|name)\s*=\s*"([^"<>]+)"\s*\/?>$/i);
    if (anchor) return `<a id="${anchor[1]}">`;
    if (/^<\/?(a|details|summary|br|sub|sup|b|i|em|strong|p|div|kbd)\s*\/?>$/i.test(tag)) return tag;
    return escapeHtml(tag);
  });
}

export function resolveLink(href, doc) {
  if (!href || href.startsWith("#")) return href || "#";
  if (/^(https?:|mailto:)/i.test(href)) return href;
  // The book's own outline page is replaced by the reader's chapter list.
  if (/(^|\/)CHAPTER_OUTLINE\.md(#|$)/.test(href)) return "reader.html";
  if (/^[a-z][a-z0-9+.-]*:/i.test(href)) return "#";
  const url = new URL(href, `https://x.invalid/${doc}`);
  const path = url.pathname.slice(1);
  return Object.hasOwn(DOCUMENTS, path) ? `reader.html?doc=${path}${url.hash}` : UPSTREAM + path + url.hash;
}

const plainWords = (text) => text.toLowerCase().replace(/&[a-z#0-9]+;/g, "").replace(/\(\d+ pages?\)|\{#[^}]*\}/g, "").replace(/[^\p{L}\p{N}]/gu, "");
const sectionNumber = (text) => text.match(/^[^\p{L}\p{N}§]*(?:section\s+|§\s*)?(\d+(?:\.\d+)+)/iu)?.[1];

// Many contents links in the book do not spell a heading the way the heading does. Point them at the
// heading with the same section number or the same words; a link that matches nothing becomes plain text.
function repairAnchors(html, headings) {
  const ids = new Set([...html.matchAll(/\sid="([^"]*)"/g)].map((match) => match[1]));
  return html.replace(/<a href="#([^"]*)">([\s\S]*?)<\/a>/g, (whole, raw, label) => {
    let target = raw;
    try { target = decodeURIComponent(raw); } catch { /* keep the source spelling */ }
    if (!target || ids.has(target)) return whole;
    const text = label.replace(/<[^>]+>/g, "");
    const number = sectionNumber(text) || target.match(/^section-((?:\d+-)+)(?=\D|$)/)?.[1].replace(/-$/, "").replace(/-/g, ".");
    const found = (number && headings.find((item) => sectionNumber(item.text) === number))
      || headings.find((item) => plainWords(item.text) === plainWords(text));
    return found ? `<a href="#${escapeHtml(found.id)}">${label}</a>` : label;
  });
}

export function renderDocument(source, doc, { marked, katex }) {
  const math = [], errors = [];
  const keep = (tex, display) => `@@MATH${math.push({ tex, display }) - 1}@@`;
  const protect = (text) => text
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => keep(tex.replace(/^[ \t]*>[ \t]?/gm, "")
      // Same doubling in display math, only where "\\" cannot mean a new row.
      .replace(/\\\\(?=%)/g, "\\").replace(/(\\(?:left|right|[bB]igg?[lrm]?))\\\\(?=[{}|])/g, "$1\\"), true))
    // The source doubles backslashes in inline math so that GitHub leaves one behind.
    .replace(/(?<![\\$])\$(?![\s$])((?:\\.|[^$\\\n])+?)(?<!\s)\$(?!\d)/g, (_, tex) => keep(tex.replace(/\\\\(?=[A-Za-z{}|,;!%_#])/g, "\\"), false));
  const prepared = source
    .split(/(^[ \t>]*(?:```|~~~)[\s\S]*?^[ \t>]*(?:```|~~~)[ \t]*$|`[^`\n]+`)/m)
    .map((part, index) => {
      if (index % 2 === 0) return protect(part);
      const fenced = part.match(/^```math\n([\s\S]*?)\n```$/);
      return fenced ? keep(fenced[1], true) : part;
    })
    .join("");

  const headings = [], seen = new Map();
  const renderer = {
    heading(source, depth) {
      const custom = source.match(/\s*\{#([\w-]+)\}\s*$/);
      const text = custom ? source.slice(0, custom.index) : source;
      const plain = text.replace(/@@MATH(\d+)@@/g, (_, n) => math[n].tex).replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;|&#39;/g, "");
      const base = slugify(plain), count = seen.get(base) || 0;
      seen.set(base, count + 1);
      const id = count ? `${base}-${count}` : base;
      headings.push({ depth, id, text: plain });
      // The book's own contents links turn "14.1" into "14-1", which GitHub's rule does not; accept both.
      // GitHub keeps a leading "-" where a heading starts with an emoji, and writes "14.1" as "141";
      // the book's own contents links use other spellings, so accept those too.
      const extra = [plain, plain.replace(/(\d)\.(?=\d)/g, "$1-")]
        .flatMap((value) => [slugify(value), slugify(value).replace(/^-+/, "")])
        .flatMap((value) => [value, value.replace(/-{2,}/g, "-")])
        .flatMap((value) => [value, value.slice(0, 50), value.slice(0, 60)])
        .filter((alias) => alias && alias !== id && !seen.has(alias))
        .map((alias) => { seen.set(alias, 1); return `<a id="${escapeHtml(alias)}"></a>`; })
        .join("");
      const named = custom && !seen.has(custom[1]) ? `<a id="${escapeHtml(custom[1])}"></a>` : "";
      if (named) seen.set(custom[1], 1);
      return `${named}${extra}<h${depth} id="${escapeHtml(id)}">${text}</h${depth}>\n`;
    },
    html: (raw) => safeHtml(raw),
    link(href, title, text) { return `<a href="${escapeHtml(resolveLink(href, doc))}">${text}</a>`; },
    image(href, title, text) { return escapeHtml(text); },
    table(header, body) { return `<div class="reader-scroll"><table><thead>${header}</thead><tbody>${body}</tbody></table></div>\n`; },
  };
  marked.use({ renderer });
  const html = marked.parse(prepared, { gfm: true }).replace(/@@MATH(\d+)@@/g, (_, n) => {
    const { tex, display } = math[n];
    try { return katex.renderToString(tex, { displayMode: display, throwOnError: true, strict: false }); }
    catch (error) { errors.push({ tex, message: error.message }); return katex.renderToString(tex, { displayMode: display, throwOnError: false, strict: false }); }
  });
  return { html: repairAnchors(html, headings), headings, errors, formulas: math.length };
}
