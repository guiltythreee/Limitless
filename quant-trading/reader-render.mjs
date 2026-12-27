// Turns the vendored GitHub-flavoured Markdown (with $ math) into HTML. Pure: marked and katex are passed in.
export const SOURCE_COMMIT = "2e3d11fb055d67411d49db2c3a5eb2e355d4afdb";
const UPSTREAM = `https://github.com/zcoderz/quant-finance-practice-and-theory/blob/${SOURCE_COMMIT}/`;

export const DOCUMENTS = {
  "chapters/ch14_change_of_measure_girsanov.md": "Chapter 14: change of measure and Girsanov",
  ...Object.fromEntries([..."abcdefg"].map((part) => [`solutions/ch14_solutions_${part}.md`, `Chapter 14 solutions, part ${part.toUpperCase()}`])),
  "chapters/GLOSSARY.md": "Glossary",
  "docs/HOW_TO_STUDY.md": "How to study",
  "docs/LEARNING_PATHS.md": "Learning paths",
  "docs/PACING_GUIDE.md": "Pacing guide",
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
  if (/^[a-z][a-z0-9+.-]*:/i.test(href)) return "#";
  const url = new URL(href, `https://x.invalid/${doc}`);
  const path = url.pathname.slice(1);
  return Object.hasOwn(DOCUMENTS, path) ? `reader.html?doc=${path}${url.hash}` : UPSTREAM + path + url.hash;
}

export function renderDocument(source, doc, { marked, katex }) {
  const math = [], errors = [];
  const keep = (tex, display) => `@@MATH${math.push({ tex, display }) - 1}@@`;
  const protect = (text) => text
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => keep(tex.replace(/^[ \t]*>[ \t]?/gm, ""), true))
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
    heading(text, depth) {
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
        .flatMap((value) => [value, value.slice(0, 50)])
        .filter((alias) => alias && alias !== id && !seen.has(alias))
        .map((alias) => { seen.set(alias, 1); return `<a id="${escapeHtml(alias)}"></a>`; })
        .join("");
      return `${extra}<h${depth} id="${escapeHtml(id)}">${text}</h${depth}>\n`;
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
  return { html, headings, errors, formulas: math.length };
}
