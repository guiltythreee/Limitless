import { epubHrefKey, epubResolveRel } from './epub-reader.mjs';

function cleanTitle(value, fallback) {
  return String(value || '').replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 100) || fallback;
}

export function buildEpubSpineRanges(chapters, spineCount, bookTitle = 'Book') {
  const count = Number(spineCount);
  if (!Number.isInteger(count) || count < 1) throw new RangeError('The EPUB has no spine items.');
  if (!Array.isArray(chapters) || !chapters.length) throw new TypeError('Add at least one chapter boundary.');
  const ordered = chapters.map((chapter, index) => ({
    p: Number(chapter?.p),
    title: cleanTitle(chapter?.title, 'Chapter ' + (index + 1)),
  })).sort((a, b) => a.p - b.p);
  const seen = new Set();
  for (const chapter of ordered) {
    if (!Number.isInteger(chapter.p) || chapter.p < 0 || chapter.p >= count) {
      throw new RangeError('Chapter boundary ' + chapter.p + ' is outside the EPUB spine.');
    }
    if (seen.has(chapter.p)) throw new RangeError('Two chapters cannot start at the same EPUB spine item.');
    seen.add(chapter.p);
  }
  if (ordered[0].p !== 0) throw new RangeError('The first EPUB chapter must start at the first spine item.');
  return ordered.map((chapter, index) => ({
    ...chapter,
    start: chapter.p,
    end: (ordered[index + 1]?.p ?? count) - 1,
    itemCount: (ordered[index + 1]?.p ?? count) - chapter.p,
    bookTitle,
  }));
}

function parseXml(source, Parser, label) {
  const doc = new Parser().parseFromString(source, 'application/xml');
  if (doc.querySelector('parsererror')) throw new Error('The EPUB ' + label + ' XML is invalid.');
  return doc;
}
function serializeXml(doc, Serializer) { return new Serializer().serializeToString(doc); }
function pathForHref(baseDir, href) { return epubHrefKey(epubResolveRel(baseDir, href)); }
function directoryOf(path) {
  const index = String(path || '').lastIndexOf('/');
  return index < 0 ? '' : path.slice(0, index);
}


function readTocEntries(source, Parser, isNcx) {
  if (!source) return [];
  const doc = parseXml(source, Parser, isNcx ? 'NCX navigation' : 'EPUB navigation');
  const entries = [];
  if (isNcx) {
    const map = doc.getElementsByTagNameNS('*', 'navMap')[0];
    const walk = parent => {
      for (const point of Array.from(parent.children)) {
        if (point.localName.toLowerCase() !== 'navpoint') continue;
        const content = Array.from(point.children).find(child => child.localName.toLowerCase() === 'content');
        const labelNode = Array.from(point.children).find(child => child.localName.toLowerCase() === 'navlabel');
        const textNode = labelNode && Array.from(labelNode.children).find(child => child.localName.toLowerCase() === 'text');
        const href = content?.getAttribute('src') || '';
        const label = String(textNode?.textContent || '').replace(/\s+/g, ' ').trim();
        if (href) entries.push({ href, label });
        walk(point);
      }
    };
    if (map) walk(map);
  } else {
    const navs = Array.from(doc.getElementsByTagNameNS('*', 'nav'));
    const toc = navs.find(nav => /(^|\s)toc($|\s)/.test(nav.getAttributeNS('http://www.idpf.org/2007/ops', 'type') || '')) ||
      navs.find(nav => nav.getAttribute('role') === 'doc-toc') || navs[0];
    if (toc) {
      for (const anchor of Array.from(toc.getElementsByTagNameNS('*', 'a'))) {
        const href = anchor.getAttribute('href') || '';
        const label = String(anchor.textContent || '').replace(/\s+/g, ' ').trim();
        if (href) entries.push({ href, label });
      }
    }
  }
  return entries;
}

export async function inspectEpubSpine(sourceBytes, options = {}) {
  const JSZip = options.JSZip || globalThis.JSZip;
  const Parser = options.DOMParser || globalThis.DOMParser;
  if (typeof JSZip !== 'function' || typeof Parser !== 'function') {
    throw new Error('The local EPUB inspection tools are unavailable.');
  }
  const zip = await JSZip.loadAsync(sourceBytes);
  const container = zip.file('META-INF/container.xml');
  if (!container) throw new Error('The EPUB container document is missing.');
  const containerDoc = parseXml(await container.async('string'), Parser, 'container');
  const packagePath = containerDoc.getElementsByTagNameNS('*', 'rootfile')[0]?.getAttribute('full-path');
  if (!packagePath) throw new Error('The EPUB package path is missing.');
  const info = await packageInfo(zip, packagePath, Parser);
  const navSource = info.navPath && zip.file(info.navPath) ? await zip.file(info.navPath).async('string') : '';
  const ncxSource = info.ncxPath && zip.file(info.ncxPath) ? await zip.file(info.ncxPath).async('string') : '';
  const toc = readTocEntries(navSource || ncxSource, Parser, !navSource);
  const chapters = [];
  const seen = new Set();
  const warnings = [];
  const navDir = directoryOf(info.navPath || info.ncxPath);
  for (const entry of toc) {
    const target = pathForHref(navDir, entry.href);
    const index = info.paths.indexOf(target);
    if (index < 0) continue;
    if (seen.has(index)) {
      warnings.push('Several contents entries point inside the same EPUB document. Those entries cannot be exported as separate EPUB files without rewriting the source document.');
      continue;
    }
    seen.add(index);
    chapters.push({ p: index, title: cleanTitle(entry.label, 'Chapter ' + (chapters.length + 1)) });
  }
  chapters.sort((a, b) => a.p - b.p);
  if (!chapters.length) {
    chapters.push({ p: 0, title: cleanTitle(info.title, 'Whole book') });
    warnings.push('No usable EPUB contents entries were found. Add chapter starts manually; the first spine document is the only detected boundary.');
  } else if (chapters[0].p > 0) {
    chapters.unshift({ p: 0, title: 'Front matter' });
  }
  return {
    title: info.title || options.bookTitle || 'Untitled book',
    spineCount: info.itemrefs.length,
    spineItems: info.paths.slice(),
    chapters,
    warnings: Array.from(new Set(warnings)),
  };
}

function filterTocList(list, allowedPaths, navDir) {
  for (const item of Array.from(list.children)) {
    if (item.localName.toLowerCase() !== 'li') continue;
    const nested = Array.from(item.children).find(child => child.localName.toLowerCase() === 'ol');
    if (nested) filterTocList(nested, allowedPaths, navDir);
    const link = Array.from(item.children).find(child => child.localName.toLowerCase() === 'a');
    const href = link?.getAttribute('href') || '';
    const included = href && allowedPaths.has(pathForHref(navDir, href));
    if (!included && !(nested && nested.children.length)) item.remove();
  }
}

function filterNavigation(source, allowedPaths, navPath, Parser, Serializer, isNcx) {
  if (!source) return source;
  const doc = parseXml(source, Parser, isNcx ? 'NCX navigation' : 'EPUB navigation');
  if (isNcx) {
    const map = doc.getElementsByTagNameNS('*', 'navMap')[0];
    if (map) {
      const visit = parent => {
        for (const point of Array.from(parent.children)) {
          if (point.localName.toLowerCase() !== 'navpoint') continue;
          const content = Array.from(point.children).find(child => child.localName.toLowerCase() === 'content');
          const src = content?.getAttribute('src') || '';
          visit(point);
          const hasChildren = Array.from(point.children).some(child => child.localName.toLowerCase() === 'navpoint');
          if ((!src || !allowedPaths.has(pathForHref(directoryOf(navPath), src))) && !hasChildren) point.remove();
        }
      };
      visit(map);
    }
  } else {
    const navs = Array.from(doc.getElementsByTagNameNS('*', 'nav'));
    const toc = navs.find(nav => /(^|\s)toc($|\s)/.test(nav.getAttributeNS('http://www.idpf.org/2007/ops', 'type') || '')) ||
      navs.find(nav => nav.getAttribute('role') === 'doc-toc') || navs[0];
    const list = toc && Array.from(toc.children).find(child => child.localName.toLowerCase() === 'ol');
    if (list) filterTocList(list, allowedPaths, directoryOf(navPath));
  }
  return serializeXml(doc, Serializer);
}

async function packageInfo(zip, packagePath, Parser) {
  const opfFile = zip.file(packagePath);
  if (!opfFile) throw new Error('The EPUB package document is missing.');
  const doc = parseXml(await opfFile.async('string'), Parser, 'package');
  const dir = directoryOf(packagePath);
  const manifest = new Map();
  for (const item of Array.from(doc.getElementsByTagNameNS('*', 'item'))) {
    const id = item.getAttribute('id');
    const href = item.getAttribute('href');
    if (id && href) manifest.set(id, {
      href: pathForHref(dir, href),
      properties: item.getAttribute('properties') || '',
      mediaType: item.getAttribute('media-type') || '',
    });
  }
  const spine = doc.getElementsByTagNameNS('*', 'spine')[0];
  if (!spine) throw new Error('The EPUB package has no spine.');
  const itemrefs = Array.from(spine.children).filter(item => item.localName.toLowerCase() === 'itemref');
  if (!itemrefs.length) throw new Error('The EPUB spine is empty.');
  const paths = itemrefs.map(ref => manifest.get(ref.getAttribute('idref'))?.href || '');
  if (paths.some(path => !path)) throw new Error('The EPUB spine references a missing manifest item.');
  const nav = Array.from(manifest.values()).find(item => item.properties.split(/\s+/).includes('nav'));
  const ncxId = spine.getAttribute('toc');
  const ncx = manifest.get(ncxId) || Array.from(manifest.values()).find(item => item.mediaType === 'application/x-dtbncx+xml');
  const titleNode = doc.getElementsByTagNameNS('http://purl.org/dc/elements/1.1/', 'title')[0] || doc.getElementsByTagNameNS('*', 'title')[0];
  return { doc, spine, itemrefs, paths, manifest, dir, title: titleNode?.textContent?.trim() || '', navPath: nav?.href || '', ncxPath: ncx?.href || '' };
}

/** Create a ZIP of standalone EPUBs. Boundaries are 0-based spine item indices. */
export async function splitEpubToZip(sourceBytes, chapters, options = {}) {
  const JSZip = options.JSZip || globalThis.JSZip;
  const Parser = options.DOMParser || globalThis.DOMParser;
  const Serializer = options.XMLSerializer || globalThis.XMLSerializer;
  if (typeof JSZip !== 'function' || typeof Parser !== 'function' || typeof Serializer !== 'function') {
    throw new Error('The local EPUB splitting tools are unavailable.');
  }
  const source = await JSZip.loadAsync(sourceBytes);
  const container = source.file('META-INF/container.xml');
  if (!container) throw new Error('The EPUB container document is missing.');
  const containerDoc = parseXml(await container.async('string'), Parser, 'container');
  const packagePath = containerDoc.getElementsByTagNameNS('*', 'rootfile')[0]?.getAttribute('full-path');
  if (!packagePath) throw new Error('The EPUB package path is missing.');
  const info = await packageInfo(source, packagePath, Parser);
  const ranges = buildEpubSpineRanges(chapters, info.itemrefs.length, options.bookTitle || 'Book');
  const navSource = info.navPath && source.file(info.navPath) ? await source.file(info.navPath).async('string') : '';
  const ncxSource = info.ncxPath && source.file(info.ncxPath) ? await source.file(info.ncxPath).async('string') : '';
  const archive = new JSZip();

  for (let index = 0; index < ranges.length; index++) {
    const range = ranges[index];
    const opfDoc = parseXml(serializeXml(info.doc, Serializer), Parser, 'package');
    const spine = opfDoc.getElementsByTagNameNS('*', 'spine')[0];
    const itemrefs = Array.from(spine.children).filter(item => item.localName.toLowerCase() === 'itemref');
    itemrefs.forEach((itemref, spineIndex) => { if (spineIndex < range.start || spineIndex > range.end) itemref.remove(); });
    const titleNode = opfDoc.getElementsByTagNameNS('http://purl.org/dc/elements/1.1/', 'title')[0] ||
      opfDoc.getElementsByTagNameNS('*', 'title')[0];
    if (titleNode) titleNode.textContent = (options.bookTitle || range.bookTitle) + ' — ' + range.title;
    const selectedPaths = new Set(info.paths.slice(range.start, range.end + 1));
    const navXml = info.navPath ? filterNavigation(navSource, selectedPaths, info.navPath, Parser, Serializer, false) : '';
    const ncxXml = info.ncxPath ? filterNavigation(ncxSource, selectedPaths, info.ncxPath, Parser, Serializer, true) : '';
    const output = new JSZip();
    const mimetype = source.file('mimetype');
    if (!mimetype) throw new Error('The EPUB mimetype file is missing.');
    output.file('mimetype', await mimetype.async('string'), { compression: 'STORE' });
    for (const [path, entry] of Object.entries(source.files)) {
      if (entry.dir || path === 'mimetype') {
        if (entry.dir) output.folder(path);
        continue;
      }
      let bytes;
      if (path === packagePath) bytes = new TextEncoder().encode(serializeXml(opfDoc, Serializer));
      else if (info.navPath && path === info.navPath && navXml) bytes = new TextEncoder().encode(navXml);
      else if (info.ncxPath && path === info.ncxPath && ncxXml) bytes = new TextEncoder().encode(ncxXml);
      else bytes = await entry.async('uint8array');
      output.file(path, bytes);
    }
    const epub = await output.generateAsync({ type: 'uint8array', mimeType: 'application/epub+zip' });
    const filename = String(index + 1).padStart(2, '0') + '-' +
      cleanTitle(range.title, 'Chapter ' + (index + 1)).replace(/\s+/g, '-') + '.epub';
    archive.file(filename, epub);
    options.onProgress?.(index + 1, ranges.length, range);
  }
  return {
    blob: await archive.generateAsync({ type: 'blob', mimeType: 'application/zip' }),
    count: ranges.length,
    ranges,
  };
}
