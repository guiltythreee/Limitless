// Browser-local EPUB chapter packaging. The source archive is never modified.
// Each output keeps the original package resources and links, but its OPF spine and
// navigation expose only the reviewed contiguous spine range for that chapter.
const EPUB_NS = "http://www.idpf.org/2007/ops";
const CONTAINER_PATH = "META-INF/container.xml";

function bytesOf(input) {
  if (input instanceof Uint8Array) return input;
  if (input instanceof ArrayBuffer) return new Uint8Array(input);
  if (ArrayBuffer.isView(input)) return new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
  throw new TypeError("EPUB data must be an ArrayBuffer or typed array.");
}

function localName(node) {
  return String(node?.localName || node?.nodeName || "").split(":").pop().toLowerCase();
}

function directChildren(node, name) {
  return Array.from(node?.children || []).filter(child => localName(child) === name);
}

function descendants(node, name) {
  const target = String(name || "").toLowerCase();
  return Array.from(node?.getElementsByTagName?.("*") || []).filter(child => localName(child) === target);
}

function parseXml(text, Parser, label) {
  const document = new Parser().parseFromString(text, "application/xml");
  if (!document?.documentElement || localName(document.documentElement) === "parsererror" ||
      descendants(document, "parsererror").length) {
    throw new Error("The EPUB " + label + " is not valid XML.");
  }
  return document;
}

function normalizeArchivePath(baseFile, href) {
  const raw = String(href || "").split("#", 1)[0].split("?", 1)[0];
  if (!raw) return "";
  let decoded = raw;
  try { decoded = decodeURIComponent(raw); } catch { /* preserve literal archive path */ }
  const base = decoded.startsWith("/") ? [] : String(baseFile || "").split("/").slice(0, -1).filter(Boolean);
  for (const segment of decoded.replace(/^\/+/, "").split("/")) {
    if (!segment || segment === ".") continue;
    if (segment === "..") {
      if (!base.length) throw new Error("The EPUB contains a package path outside its archive.");
      base.pop();
    } else base.push(segment);
  }
  return base.join("/");
}

function resolveSelectedArchiveReference(baseFile, href, selectedPaths) {
  const raw = String(href || "");
  let target;
  try { target = normalizeArchivePath(baseFile, raw); }
  catch { return null; }
  if (selectedPaths.has(target)) return { path: target, href: raw };

  // Some real-world EPUB navigation documents contain package-root-relative paths
  // even though EPUB hrefs are relative to the navigation document. Match only an
  // unambiguous archive basename, then repair the href in the exported package.
  const tail = target.split("/").pop();
  const matches = [...selectedPaths].filter(candidate => candidate.split("/").pop() === tail);
  if (matches.length !== 1) return null;

  const suffixAt = raw.search(/[?#]/);
  const suffix = suffixAt < 0 ? "" : raw.slice(suffixAt);
  const from = String(baseFile || "").split("/").slice(0, -1).filter(Boolean);
  const to = matches[0].split("/").filter(Boolean);
  let common = 0;
  while (common < from.length && common < to.length && from[common] === to[common]) common++;
  const relative = [
    ...Array(from.length - common).fill(".."),
    ...to.slice(common),
  ].join("/");
  return { path: matches[0], href: relative + suffix };
}

function manifestItems(manifest) {
  return descendants(manifest, "item");
}

function pruneNavList(list, navPath, selectedPaths) {
  let retained = 0;
  for (const li of directChildren(list, "li")) {
    const nestedLists = directChildren(li, "ol");
    for (const anchor of Array.from(li.querySelectorAll?.("a[href]") || [])) {
      const owningList = anchor.closest?.("ol");
      if (owningList && owningList !== list) continue;
      const originalHref = anchor.getAttribute("href");
      const match = resolveSelectedArchiveReference(navPath, originalHref, selectedPaths);
      if (!match) anchor.remove();
      else {
        if (match.href !== originalHref) anchor.setAttribute("href", match.href);
        retained++;
      }
    }
    let nestedRetained = 0;
    for (const nested of nestedLists) nestedRetained += pruneNavList(nested, navPath, selectedPaths);
    const hasAnchor = Array.from(li.querySelectorAll?.("a[href]") || []).some(anchor =>
      Boolean(resolveSelectedArchiveReference(navPath, anchor.getAttribute("href"), selectedPaths)));
    if (!hasAnchor && nestedRetained === 0) li.remove();
  }
  return retained;
}

function pruneNcxPoints(navPoint, ncxPath, selectedPaths) {
  let retained = false;
  const content = directChildren(navPoint, "content")[0];
  if (content) {
    const originalHref = content.getAttribute("src");
    const match = resolveSelectedArchiveReference(ncxPath, originalHref, selectedPaths);
    retained = Boolean(match);
    if (match && match.href !== originalHref) content.setAttribute("src", match.href);
  }
  for (const child of directChildren(navPoint, "navpoint")) {
    if (pruneNcxPoints(child, ncxPath, selectedPaths)) retained = true;
  }
  if (!retained) navPoint.remove();
  return retained;
}

function isExternalReference(value) {
  const href = String(value || "").trim();
  return !href || href.startsWith("#") || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href);
}

function cssReferences(source) {
  const refs = [];
  const css = String(source || "");
  for (const match of css.matchAll(/url\(\s*(?:(["'])(.*?)\1|([^)]*?))\s*\)/gi)) {
    const value = String(match[2] ?? match[3] ?? "").trim();
    if (value && !isExternalReference(value)) refs.push(value);
  }
  for (const match of css.matchAll(/@import\s+(?:url\(\s*)?["']([^"']+)["']\s*\)?/gi)) {
    const value = String(match[1] || "").trim();
    if (value && !isExternalReference(value)) refs.push(value);
  }
  return refs;
}

function xmlReferences(document) {
  const refs = [];
  for (const element of Array.from(document.getElementsByTagName("*"))) {
    if (localName(element) === "style") refs.push(...cssReferences(element.textContent));
    for (const attribute of Array.from(element.attributes || [])) {
      const name = String(attribute.name || attribute.localName || "").toLowerCase();
      if (name === "xml:base") return null;
      if (name === "style") {
        refs.push(...cssReferences(attribute.value));
      } else if (name === "srcset") {
        for (const candidate of String(attribute.value || "").split(",")) {
          const value = candidate.trim().split(/\s+/, 1)[0];
          if (value && !isExternalReference(value)) refs.push(value);
        }
      } else if (["href", "xlink:href", "src", "poster", "data", "uri"].includes(name)) {
        const value = String(attribute.value || "").trim();
        if (value && !isExternalReference(value)) refs.push(value);
      }
    }
  }
  return refs;
}

async function collectPackageDependencies(zip, opfPath, items, initialPaths, Parser) {
  const mediaTypes = new Map();
  try {
    for (const item of items) {
      const href = item.getAttribute("href");
      if (!href || isExternalReference(href)) continue;
      const path = normalizeArchivePath(opfPath, href);
      mediaTypes.set(path, String(item.getAttribute("media-type") || "").toLowerCase());
    }
  } catch {
    return null;
  }

  const required = new Set();
  const queue = [...initialPaths];
  while (queue.length) {
    const path = queue.shift();
    if (!path || required.has(path)) continue;
    required.add(path);
    const entry = zip.file(path);
    if (!entry) continue;
    const mediaType = mediaTypes.get(path) || "";
    let refs = [];
    try {
      if (mediaType === "text/css" || /\.css$/i.test(path)) {
        refs = cssReferences(await entry.async("string"));
      } else if (mediaType.includes("javascript") || /\.m?js$/i.test(path)) {
        // Script-relative imports are not part of EPUB's resource graph; retain the
        // complete source package rather than risk dropping a runtime dependency.
        return null;
      } else if (mediaType.includes("xml") || /\.(?:xhtml?|svg|xml|ncx)$/i.test(path)) {
        const document = parseXml(await entry.async("string"), Parser, "content resource");
        refs = xmlReferences(document);
        if (!refs) return null;
      }
    } catch {
      // If a content document cannot be parsed, retain the original package rather
      // than silently dropping a referenced stylesheet, image, font or linked page.
      return null;
    }
    for (const reference of refs) {
      if (isExternalReference(reference)) continue;
      let target;
      try { target = normalizeArchivePath(path, reference); }
      catch { return null; }
      if (target && zip.file(target) && !required.has(target)) queue.push(target);
    }
  }
  return required;
}

function packageDependencyRoots(zip, opfPath, items, packageXml, spine, selectedPaths) {
  const roots = new Set([...selectedPaths, opfPath, CONTAINER_PATH]);
  const ncxId = spine.getAttribute("toc");
  const coverIds = new Set();
  for (const meta of descendants(packageXml, "meta")) {
    if (String(meta.getAttribute("name") || "").toLowerCase() === "cover") {
      const id = meta.getAttribute("content");
      if (id) coverIds.add(id);
    }
  }
  for (const item of items) {
    const properties = String(item.getAttribute("properties") || "").split(/\s+/);
    const mediaType = String(item.getAttribute("media-type") || "").toLowerCase();
    const id = item.getAttribute("id");
    const href = item.getAttribute("href");
    if (!href || isExternalReference(href)) continue;
    if (properties.includes("nav") || properties.includes("cover-image") ||
        id === ncxId || coverIds.has(id) || mediaType === "application/x-dtbncx+xml") {
      roots.add(normalizeArchivePath(opfPath, href));
    }
  }
  for (const reference of descendants(packageXml, "reference")) {
    const href = reference.getAttribute("href");
    if (href && !isExternalReference(href)) roots.add(normalizeArchivePath(opfPath, href));
  }
  for (const name of Object.keys(zip.files)) {
    if (name.startsWith("META-INF/")) roots.add(name);
  }
  return roots;
}

function createChapterIdentifier() {
  const cryptoApi = globalThis.crypto;
  if (typeof cryptoApi?.randomUUID === "function") return "urn:uuid:" + cryptoApi.randomUUID();
  if (typeof cryptoApi?.getRandomValues === "function") {
    const bytes = cryptoApi.getRandomValues(new Uint8Array(16));
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = [...bytes].map(value => value.toString(16).padStart(2, "0")).join("");
    return "urn:uuid:" + hex.slice(0, 8) + "-" + hex.slice(8, 12) + "-" +
      hex.slice(12, 16) + "-" + hex.slice(16, 20) + "-" + hex.slice(20);
  }
  return "https://limitless.invalid/epub-chapter/" + Date.now() + "-" + Math.random().toString(36).slice(2);
}

function updateChapterMetadata(packageXml, bookTitle, range) {
  const packageRoot = packageXml.documentElement;
  const metadata = descendants(packageXml, "metadata")[0];
  if (!metadata) return;
  const identifierId = packageRoot?.getAttribute("unique-identifier");
  const identifiers = descendants(metadata, "identifier");
  const identifier = identifiers.find(node => node.getAttribute("id") === identifierId) || identifiers[0];
  if (identifier) identifier.textContent = createChapterIdentifier();
  const title = descendants(metadata, "title")[0];
  if (title) title.textContent = String(bookTitle || "Book") + " — " + range.title;
}

function pruneUnneededPackageFiles(zip, opfPath, items, requiredPaths) {
  for (const item of items) {
    const href = item.getAttribute("href");
    if (!href || isExternalReference(href)) continue;
    const path = normalizeArchivePath(opfPath, href);
    if (!requiredPaths.has(path)) item.remove();
  }
  const keep = new Set([...requiredPaths, opfPath, CONTAINER_PATH, "mimetype"]);
  for (const name of Object.keys(zip.files)) {
    const entry = zip.files[name];
    if (entry.dir || name.startsWith("META-INF/") || keep.has(name)) continue;
    zip.remove(name);
  }
}

async function pruneNavigation(zip, opfPath, items, spine, selectedPaths, Parser, Serializer) {
  const navItem = items.find(item => String(item.getAttribute("properties") || "").split(/\s+/).includes("nav"));
  if (navItem) {
    const navPath = normalizeArchivePath(opfPath, navItem.getAttribute("href"));
    const entry = zip.file(navPath);
    if (entry) {
      const document = parseXml(await entry.async("string"), Parser, "navigation document");
      const navs = descendants(document, "nav").filter(nav => {
        const type = nav.getAttributeNS?.(EPUB_NS, "type") || nav.getAttribute("epub:type") || "";
        return String(type).split(/\s+/).includes("toc");
      });
      let changed = false;
      for (const nav of navs) {
        const list = descendants(nav, "ol")[0];
        if (list) {
          const before = new Serializer().serializeToString(nav);
          pruneNavList(list, navPath, selectedPaths);
          changed ||= new Serializer().serializeToString(nav) !== before;
        }
      }
      if (changed) zip.file(navPath, new Serializer().serializeToString(document));
    }
  }

  const ncxId = spine.getAttribute("toc");
  const ncxItem = items.find(item => item.getAttribute("id") === ncxId) ||
    items.find(item => String(item.getAttribute("media-type") || "").toLowerCase() === "application/x-dtbncx+xml");
  if (!ncxItem) return;
  const ncxPath = normalizeArchivePath(opfPath, ncxItem.getAttribute("href"));
  const entry = zip.file(ncxPath);
  if (!entry) return;
  const document = parseXml(await entry.async("string"), Parser, "NCX navigation document");
  const navMap = descendants(document, "navmap")[0];
  if (!navMap) return;
  const before = descendants(navMap, "navpoint").length;
  for (const point of directChildren(navMap, "navpoint")) pruneNcxPoints(point, ncxPath, selectedPaths);
  if (descendants(navMap, "navpoint").length !== before) {
    zip.file(ncxPath, new Serializer().serializeToString(document));
  }
}

export function safeEpubFileName(value) {
  return String(value || "chapter")
    .normalize("NFC")
    .replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-")
    .replace(/\s+/g, " ")
    .replace(/[. ]+$/g, "")
    .slice(0, 100) || "chapter";
}

export function buildEpubChapterRanges(chapters, spineCount, fallbackTitle = "Book", firstReadableIndex = 0, linearIndices = null) {
  if (!Number.isInteger(spineCount) || spineCount < 1) {
    throw new Error("This EPUB has no readable spine documents.");
  }
  if (!Number.isInteger(firstReadableIndex) || firstReadableIndex < 0 || firstReadableIndex >= spineCount) {
    throw new Error("This EPUB has no linear reading start.");
  }
  const linear = Array.isArray(linearIndices) ? new Set(linearIndices) : null;
  if (linear && !linear.has(firstReadableIndex)) throw new Error("The EPUB linear reading start is invalid.");
  const source = Array.isArray(chapters) ? chapters : [];
  const normalized = source.map((chapter, index) => ({
    p: chapter?.p,
    title: String(chapter?.title || ("Chapter " + (index + 1))).replace(/\s+/g, " ").trim().slice(0, 120) || ("Chapter " + (index + 1)),
  })).sort((a, b) => a.p - b.p);
  const seen = new Set();
  for (const chapter of normalized) {
    if (!Number.isInteger(chapter.p) || chapter.p < 0 || chapter.p >= spineCount) {
      throw new Error("Every EPUB chapter must start at a valid spine document.");
    }
    if (seen.has(chapter.p)) throw new Error("Two EPUB chapters cannot start at the same spine document.");
    seen.add(chapter.p);
  }
  if (!normalized.length) normalized.push({ p: firstReadableIndex, title: String(fallbackTitle || "Book").replace(/\s+/g, " ").trim().slice(0, 120) || "Book" });
  for (const chapter of normalized) {
    if (chapter.p < firstReadableIndex || (linear && !linear.has(chapter.p))) {
      throw new Error("EPUB chapter starts must use linear reading documents.");
    }
  }
  if (normalized[0].p > firstReadableIndex) normalized.unshift({ p: firstReadableIndex, title: "Front matter" });
  return normalized.map((chapter, index) => ({
    title: chapter.title,
    startIndex: chapter.p,
    endIndex: normalized[index + 1]?.p ?? spineCount,
    spineCount: (normalized[index + 1]?.p ?? spineCount) - chapter.p,
  }));
}

export async function splitEpubToZip(input, chapters, {
  bookTitle = "Book",
  JSZip = globalThis.JSZip,
  DOMParser = globalThis.DOMParser,
  XMLSerializer = globalThis.XMLSerializer,
  onProgress = () => {},
  firstReadableIndex = 0,
  linearIndices = null,
} = {}) {
  if (!JSZip?.loadAsync || typeof DOMParser !== "function" || typeof XMLSerializer !== "function") {
    throw new Error("The local EPUB packaging tools are unavailable.");
  }
  const sourceBytes = bytesOf(input);
  const source = await JSZip.loadAsync(sourceBytes);
  const mimetype = source.file("mimetype");
  const container = source.file(CONTAINER_PATH);
  if (!mimetype || (await mimetype.async("string")).trim() !== "application/epub+zip" || !container) {
    throw new Error("This file is not a valid EPUB package.");
  }
  const containerXml = parseXml(await container.async("string"), DOMParser, "container file");
  const rootfile = descendants(containerXml, "rootfile")[0];
  const opfPath = String(rootfile?.getAttribute("full-path") || "");
  if (!opfPath || !source.file(opfPath)) throw new Error("The EPUB package document is missing.");
  const opfXml = parseXml(await source.file(opfPath).async("string"), DOMParser, "package document");
  const spine = descendants(opfXml, "spine")[0];
  const manifest = descendants(opfXml, "manifest")[0];
  if (!spine || !manifest) throw new Error("The EPUB package has no manifest or spine.");
  const spineRefs = directChildren(spine, "itemref");
  const items = manifestItems(manifest);
  if (!spineRefs.length || !items.length) throw new Error("The EPUB package has no readable spine items.");
  const ranges = buildEpubChapterRanges(chapters, spineRefs.length, bookTitle, firstReadableIndex, linearIndices);
  const outer = new JSZip();

  for (let index = 0; index < ranges.length; index++) {
    const range = ranges[index];
    const zip = await JSZip.loadAsync(sourceBytes);
    const packageEntry = zip.file(opfPath);
    const packageXml = parseXml(await packageEntry.async("string"), DOMParser, "package document");
    const packageSpine = descendants(packageXml, "spine")[0];
    const packageManifest = descendants(packageXml, "manifest")[0];
    const packageRefs = directChildren(packageSpine, "itemref");
    const packageItems = manifestItems(packageManifest);
    if (packageRefs.length !== spineRefs.length) throw new Error("The EPUB spine changed while it was being split.");

    const selectedPaths = new Set();
    for (let position = range.startIndex; position < range.endIndex; position++) {
      const idref = packageRefs[position].getAttribute("idref");
      const item = packageItems.find(candidate => candidate.getAttribute("id") === idref);
      if (!item) throw new Error("The EPUB spine refers to a missing manifest item.");
      selectedPaths.add(normalizeArchivePath(opfPath, item.getAttribute("href")));
    }
    for (let position = packageRefs.length - 1; position >= 0; position--) {
      if (position < range.startIndex || position >= range.endIndex) packageRefs[position].remove();
    }
    await pruneNavigation(zip, opfPath, packageItems, packageSpine, selectedPaths, DOMParser, XMLSerializer);
    let requiredPaths = null;
    try {
      const roots = packageDependencyRoots(zip, opfPath, packageItems, packageXml, packageSpine, selectedPaths);
      requiredPaths = await collectPackageDependencies(zip, opfPath, packageItems, roots, DOMParser);
    } catch {
      // Unsupported or malformed package metadata falls back to retaining the full
      // source archive rather than risking broken chapter links or media.
      requiredPaths = null;
    }
    if (requiredPaths) pruneUnneededPackageFiles(zip, opfPath, packageItems, requiredPaths);
    updateChapterMetadata(packageXml, bookTitle, range);
    zip.file(opfPath, new XMLSerializer().serializeToString(packageXml));
    // EPUB requires the mimetype entry to be the first, uncompressed ZIP entry.
    zip.file("mimetype", "application/epub+zip", { compression: "STORE" });
    const chapterBytes = await zip.generateAsync({ type: "uint8array", compression: "DEFLATE" });
    const filename = String(index + 1).padStart(2, "0") + "-" + safeEpubFileName(range.title) + ".epub";
    outer.file(filename, chapterBytes, { binary: true, compression: "DEFLATE" });
    onProgress(index + 1, ranges.length, range);
  }

  const blob = await outer.generateAsync({ type: "blob", mimeType: "application/zip", compression: "DEFLATE" });
  return { blob, count: ranges.length, ranges };
}
