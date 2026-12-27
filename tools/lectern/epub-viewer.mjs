import { COLOR_HEX, createEpubHighlight, createEpubMarker, createEpubNote, updateAnnotation } from './annotations.mjs';

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key === 'class') node.className = value;
    else if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else if (value === true) node.setAttribute(key, '');
    else if (value !== false && value != null) node.setAttribute(key, value);
  }
  for (const child of children.flat()) {
    if (child == null || child === false) continue;
    node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return node;
}

function flattenToc(items, depth = 0, out = []) {
  for (const item of items || []) {
    if (!item) continue;
    if (item.href) out.push({ href: String(item.href), label: String(item.label || item.href).replace(/\s+/g, ' ').trim(), depth });
    flattenToc(item.subitems, depth + 1, out);
  }
  return out;
}

function normalizedHref(value) {
  if (!value) return '';
  let href = String(value).split(/[?#]/, 1)[0].replace(/\\/g, '/');
  try { href = decodeURIComponent(href); } catch {}
  return href.replace(/^\/+/, '').replace(/\/+/g, '/').toLowerCase();
}

function hrefMatches(left, right) {
  const a = normalizedHref(left);
  const b = normalizedHref(right);
  return Boolean(a && b && (a === b || a.endsWith('/' + b) || b.endsWith('/' + a)));
}

function currentLocation(rendition) {
  try { return rendition.currentLocation()?.start || null; }
  catch { return null; }
}

function fragmentForHref(value) {
  if (!value) return '';
  const hash = String(value).indexOf('#');
  if (hash < 0) return '';
  let fragment = String(value).slice(hash + 1).split('?')[0];
  try { fragment = decodeURIComponent(fragment); } catch {}
  return fragment;
}

function tocItemForLocation(toc, start, spine, rendition) {
  if (!start) return null;
  const spineHref = Number.isInteger(start.index)
    ? spine?.spineItems?.[start.index]?.href || ''
    : '';
  const matchesLocation = item =>
    hrefMatches(item.href, start.href) || hrefMatches(item.href, spineHref);

  const currentFragment = fragmentForHref(start.href);
  if (currentFragment) {
    const exact = toc.find(item =>
      matchesLocation(item) && fragmentForHref(item.href) === currentFragment
    );
    if (exact) return exact;
  }

  // epub.js usually reports the spine document href rather than the fragment
  // that began the visible range. Resolve its CFI against the visible view and
  // choose the latest TOC fragment anchor at or before that reading position.
  let range = null;
  try {
    if (start.cfi && typeof rendition?.getRange === 'function') {
      range = rendition.getRange(start.cfi);
    }
  } catch {}
  const container = range?.startContainer;
  const doc = container?.ownerDocument || (container?.nodeType === 9 ? container : null);
  if (container && doc) {
    let active = null;
    for (const item of toc) {
      if (!matchesLocation(item)) continue;
      const fragment = fragmentForHref(item.href);
      if (!fragment) continue;
      const target = doc.getElementById(fragment);
      if (!target) continue;
      const precedesLocation = target === container ||
        target.contains(container) ||
        Boolean(target.compareDocumentPosition(container) & 4);
      if (!precedesLocation) continue;
      if (!active || (active.target !== target &&
          (active.target.compareDocumentPosition(target) & 4))) {
        active = { item, target };
      }
    }
    if (active) return active.item;
  }

  // Prefer a chapter-level entry when the current location has no resolvable
  // subsection anchor; never let an unrelated nested entry win by list order.
  return toc.find(item => matchesLocation(item) && !fragmentForHref(item.href)) ||
    toc.find(matchesLocation) || null;
}

function progressForLocation(start, spine, fallbackHref = '') {
  const reported = Number(start?.percentage);
  const spineItems = spine?.spineItems || [];
  const linearItems = spineItems.filter(item => item.linear !== false && item.linear !== 'no' && !item.properties?.includes('nav'));

  // An explicit chapter-navigation request is more authoritative than epub.js's
  // relocation percentage, which can briefly describe the previous visible view
  // while the continuous manager is still settling on the requested section.
  if (fallbackHref && linearItems.length) {
    const requestedIndex = linearItems.findIndex(item => hrefMatches(item.href, fallbackHref));
    if (requestedIndex >= 0) return requestedIndex / linearItems.length;
  }

  if (Number.isFinite(reported) && reported > 0) return Math.max(0, Math.min(1, reported));
  const currentHref = Number.isInteger(start?.index) ? spineItems[start.index]?.href : start?.href;
  const currentIndex = linearItems.findIndex(item => hrefMatches(item.href, currentHref) || hrefMatches(item.href, start?.href));
  if (currentIndex < 0 || !linearItems.length) return Number.isFinite(reported) ? Math.max(0, Math.min(1, reported)) : 0;
  return Math.max(0, Math.min(1, currentIndex / linearItems.length));
}

function setReadingProgress(progress, percentage) {
  const bounded = Math.max(0, Math.min(1, Number(percentage) || 0));
  const percentLabel = Math.round(bounded * 100);
  progress.value = percentLabel;
  progress.setAttribute('aria-valuenow', String(percentLabel));
  progress.setAttribute('aria-valuetext', percentLabel + '% read');
  const label = progress.parentElement?.querySelector('.lc-epub-progress-label');
  if (label) label.textContent = percentLabel + '%';
}

const EPUB_READING_PREFERENCES_KEY = 'lectern:epub-reading-preferences:v1';
const EPUB_READING_PREFERENCE_DEFAULTS = Object.freeze({
  fontSize: '100%',
  font: 'publisher',
  lineHeight: 'publisher'
});
const EPUB_READING_PREFERENCE_VALUES = Object.freeze({
  fontSize: new Set(['90%', '100%', '110%', '120%', '140%', '160%']),
  font: new Set(['publisher', 'Georgia, serif', 'Arial, sans-serif']),
  lineHeight: new Set(['publisher', '1.55', '1.75'])
});

function loadEpubReadingPreferences() {
  try {
    const stored = JSON.parse(window.localStorage.getItem(EPUB_READING_PREFERENCES_KEY) || '{}');
    return Object.fromEntries(Object.entries(EPUB_READING_PREFERENCE_DEFAULTS).map(([key, fallback]) => [
      key,
      EPUB_READING_PREFERENCE_VALUES[key].has(stored?.[key]) ? stored[key] : fallback
    ]));
  } catch {
    return { ...EPUB_READING_PREFERENCE_DEFAULTS };
  }
}

function saveEpubReadingPreferences(preferences) {
  try {
    window.localStorage.setItem(EPUB_READING_PREFERENCES_KEY, JSON.stringify(preferences));
  } catch {
    // Reader preferences are an enhancement; storage restrictions must not block reading.
  }
}

function highlightStyle(annotation) {
  return {
    fill: COLOR_HEX[annotation.color] || COLOR_HEX.yellow,
    'fill-opacity': '0.38',
    'mix-blend-mode': 'multiply'
  };
}

export async function openEpubViewer(host, {
  bookId, file, store, getProblems = () => [], getReadingPosition = () => null,
  saveReadingPosition = () => true
} = {}) {
  if (typeof window.ePub !== 'function') throw new Error('The local EPUB reader engine is unavailable.');
  if (!file?.data) throw new Error('The original EPUB is not available in this browser.');

  const book = window.ePub(undefined, { replacements: 'blobUrl' });
  let rendition = null;
  let destroyed = false;
  let annotations = [];
  let selected = null;
  let workspaceKind = 'notes';
  let noteEditor = null;

  try {
    await book.open(file.data);
    await Promise.race([
      Promise.resolve(book.opened),
      new Promise((_, reject) => window.setTimeout(() => reject(new Error('The EPUB took too long to open.')), 10000))
    ]);
    await Promise.race([
      Promise.resolve(book.loaded?.navigation),
      new Promise(resolve => window.setTimeout(resolve, 2500))
    ]);
    annotations = await store.listAnnotations(bookId);
    const toc = flattenToc(book.navigation?.toc || []);
    if (!toc.length) {
      for (const item of book.spine?.spineItems || []) {
        if (item.linear === false || item.properties?.includes('nav')) continue;
        const href = String(item.href || item.url || '');
        if (!href) continue;
        toc.push({ href, label: href.split('/').pop().split('#')[0].replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '), depth: 0 });
      }
    }
    const reader = el('div', { class: 'lc-epub-page', role: 'region', 'aria-label': 'EPUB reading area' });
    const workspace = el('aside', { class: 'lc-epub-workspace', 'aria-label': 'Book notes and highlights' });
    const selectionActions = el('div', { class: 'lc-epub-selection', hidden: true });
    const status = el('p', { class: 'lc-epub-status', role: 'status', 'aria-live': 'polite' });
    const title = el('div', { class: 'lc-epub-chapter-title' }, 'Loading book…');
    const progress = el('progress', {
      class: 'lc-epub-reading-progress',
      max: 100,
      value: 0,
      role: 'progressbar',
      'aria-label': 'Book reading progress',
      'aria-valuetext': '0% read'
    });
    const progressLabel = el('span', { class: 'lc-epub-progress-label' }, '0%');
    const progressRow = el('div', { class: 'lc-epub-progress-row' }, progress, progressLabel);

    let requestedTocHref = '';
    const chapterSelect = el('select', { class: 'lc-epub-chapters', 'aria-label': 'Go to chapter' });
    chapterSelect.append(el('option', { value: '' }, 'Contents'));
    toc.forEach(item => chapterSelect.append(el('option', { value: item.href }, `${'— '.repeat(item.depth)}${item.label}`)));
    async function navigateToTocItem(href) {
      const item = toc.find(entry => entry.href === href);
      if (!item) return;
      requestedTocHref = item.href;
      chapterSelect.value = item.href;
      await rendition.display(item.href);
      // Continuous epub.js views can be present in the document before their
      // section becomes the visible reading position. Scroll the manager's
      // actual container to the selected view after it has been rendered.
      const targetView = rendition.views().find(view => hrefMatches(view.section?.href, item.href));
      if (targetView && rendition.manager?.scrollTo) {
        const offset = targetView.offset();
        rendition.manager.scrollTo(offset.left, offset.top, true);
      }
      // Keep the chapter label and whole-book progress tied to the completed
      // navigation request, then let relocations refine them.
      title.textContent = item.label;
      chapterSelect.value = item.href;
      const locationProgress = progressForLocation(currentLocation(rendition), book.spine, item.href);
      const tocIndex = toc.findIndex(entry => entry.href === item.href);
      const tocProgress = tocIndex >= 0 && toc.length > 1 ? tocIndex / toc.length : 0;
      setReadingProgress(progress, Math.max(locationProgress, tocProgress));
      if (workspaceKind === 'contents') await renderWorkspace();
    }

    chapterSelect.addEventListener('change', () => {
      if (chapterSelect.value) void navigateToTocItem(chapterSelect.value);
    });

    const readingPreferences = loadEpubReadingPreferences();
    const textSizeSelect = el('select', {
      'aria-label': 'Text size',
      onchange: event => {
        readingPreferences.fontSize = event.target.value;
        rendition.themes.fontSize(readingPreferences.fontSize);
        saveEpubReadingPreferences(readingPreferences);
      }
    }, ...['90%', '100%', '110%', '120%', '140%', '160%'].map(size =>
      el('option', { value: size, selected: size === readingPreferences.fontSize }, size)));
    const fontSelect = el('select', {
      class: 'lc-epub-reading-setting',
      'aria-label': 'Reading font',
      onchange: event => {
        readingPreferences.font = event.target.value;
        if (readingPreferences.font === 'publisher') rendition.themes.removeOverride('font-family');
        else rendition.themes.font(readingPreferences.font);
        saveEpubReadingPreferences(readingPreferences);
      }
    },
      el('option', { value: 'publisher', selected: readingPreferences.font === 'publisher' }, 'Publisher'),
      el('option', { value: 'Georgia, serif', selected: readingPreferences.font === 'Georgia, serif' }, 'Serif'),
      el('option', { value: 'Arial, sans-serif', selected: readingPreferences.font === 'Arial, sans-serif' }, 'Sans serif'));
    const lineSpacingSelect = el('select', {
      class: 'lc-epub-reading-setting',
      'aria-label': 'Line spacing',
      onchange: event => {
        readingPreferences.lineHeight = event.target.value;
        if (readingPreferences.lineHeight === 'publisher') rendition.themes.removeOverride('line-height');
        else rendition.themes.override('line-height', readingPreferences.lineHeight, true);
        saveEpubReadingPreferences(readingPreferences);
      }
    },
      el('option', { value: 'publisher', selected: readingPreferences.lineHeight === 'publisher' }, 'Publisher'),
      el('option', { value: '1.55', selected: readingPreferences.lineHeight === '1.55' }, 'Comfortable'),
      el('option', { value: '1.75', selected: readingPreferences.lineHeight === '1.75' }, 'Relaxed'));
    const toolbar = el('div', { class: 'lc-epub-toolbar' },
      el('button', { type: 'button', class: 'lc-epub-button', onclick: () => void rendition.prev() }, 'Previous'),
      chapterSelect,
      el('button', { type: 'button', class: 'lc-epub-button', onclick: () => void rendition.next() }, 'Next'),
      el('label', { class: 'lc-epub-setting-label' }, 'Text size', textSizeSelect),
      el('label', { class: 'lc-epub-setting-label' }, 'Font', fontSelect),
      el('label', { class: 'lc-epub-setting-label' }, 'Line spacing', lineSpacingSelect),
      el('button', { type: 'button', class: 'lc-epub-button', onclick: () => void addMarker() }, 'Add marker'));
    const tabs = el('div', { class: 'lc-epub-tabs' },
      el('button', { type: 'button', class: 'lc-epub-tab is-active', onclick: () => showWorkspace('read') }, 'Read'),
      el('button', { type: 'button', class: 'lc-epub-tab', onclick: () => showWorkspace('contents') }, 'Contents'),
      el('button', { type: 'button', class: 'lc-epub-tab', onclick: () => showWorkspace('highlights') }, 'Highlights'),
      el('button', { type: 'button', class: 'lc-epub-tab', onclick: () => showWorkspace('notes') }, 'Notes'),
      el('button', { type: 'button', class: 'lc-epub-tab', onclick: () => showWorkspace('markers') }, 'Markers'));
    const layout = el('div', { class: 'lc-epub-layout' }, reader, workspace);
    host.replaceChildren(toolbar, title, progressRow, selectionActions, status, tabs, layout);

    rendition = book.renderTo(reader, {
      width: '100%',
      height: '100%',
      flow: 'scrolled-doc',
      manager: 'continuous',
      spread: 'none'
    });
    rendition.themes.fontSize(readingPreferences.fontSize);
    if (readingPreferences.font !== 'publisher') rendition.themes.font(readingPreferences.font);
    if (readingPreferences.lineHeight !== 'publisher') {
      rendition.themes.override('line-height', readingPreferences.lineHeight, true);
    }

    function showWorkspace(kind) {
      workspaceKind = kind;
      tabs.querySelectorAll('button').forEach(button => {
        button.classList.toggle('is-active', button.textContent.toLowerCase() === kind || (kind === 'read' && button.textContent === 'Read'));
      });
      workspace.hidden = kind === 'read';
      layout.classList.toggle('is-read', kind === 'read');
      selectionActions.hidden = true;
      if (kind !== 'read') void renderWorkspace();
    }

    function addSelectionButton(label, action) {
      return el('button', { type: 'button', class: 'lc-epub-button', onclick: action }, label);
    }

    function applyHighlight(annotation) {
      const cfi = annotation.anchor?.cfiRange;
      if (!cfi || annotation.kind !== 'highlight') return;
      try {
        rendition.annotations.highlight(cfi, { id: annotation.id }, () => {}, 'lc-epub-highlight', highlightStyle(annotation));
      } catch {
        status.textContent = 'A saved highlight could not be placed. Its note record remains available in the workspace.';
      }
    }

    function locationForSelection() {
      const location = currentLocation(rendition);
      return {
        spineIndex: Number.isInteger(location?.index) ? location.index : 0,
        href: location?.href || selected?.href || ''
      };
    }

    async function addHighlight(color) {
      if (!selected?.cfiRange) return;
      const location = locationForSelection();
      const annotation = createEpubHighlight({
        bookId, cfiRange: selected.cfiRange, href: location.href,
        spineIndex: location.spineIndex, text: selected.text, color
      });
      await store.putAnnotation(annotation);
      annotations.push(annotation);
      applyHighlight(annotation);
      selectionActions.hidden = true;
      selected = null;
      status.textContent = 'Highlight saved.';
      if (workspaceKind === 'highlights') await renderWorkspace();
    }

    async function addNote() {
      if (!selected?.cfiRange) return;
      const location = locationForSelection();
      const annotation = createEpubNote({
        bookId, cfiRange: selected.cfiRange, href: location.href,
        spineIndex: location.spineIndex, quote: selected.text
      });
      await store.putAnnotation(annotation);
      annotations.push(annotation);
      selected = null;
      selectionActions.hidden = true;
      status.textContent = 'Note anchor saved. Add your note in the Notes workspace.';
      showWorkspace('notes');
      await openNote(annotation);
    }

    async function addMarker() {
      const location = currentLocation(rendition);
      if (!location?.cfi) {
        status.textContent = 'The current reading position is not ready yet.';
        return;
      }
      const label = window.prompt('Marker label (optional):', 'Review later');
      if (label === null) return;
      const annotation = createEpubMarker({
        bookId, cfi: location.cfi, href: location.href || '',
        spineIndex: Number.isInteger(location.index) ? location.index : 0, label: label.trim()
      });
      await store.putAnnotation(annotation);
      annotations.push(annotation);
      status.textContent = 'Reading marker saved.';
      if (workspaceKind !== 'read') await renderWorkspace();
    }

    function goToAnnotation(annotation) {
      const anchor = annotation.anchor || {};
      const target = anchor.cfiRange || anchor.cfi || anchor.href;
      if (target) void rendition.display(target);
    }

    async function removeAnnotation(annotation) {
      if (annotation.kind === 'highlight' && annotation.anchor?.cfiRange) {
        try { rendition.annotations.remove(annotation.anchor.cfiRange, 'highlight'); } catch {}
      }
      await store.deleteAnnotation(annotation.id);
      annotations = annotations.filter(item => item.id !== annotation.id);
      if (noteEditor === annotation.id) noteEditor = null;
      await renderWorkspace();
      status.textContent = 'Annotation deleted.';
    }

    async function downloadAttachment(attachment) {
      const url = URL.createObjectURL(attachment.blob);
      const link = el('a', { href: url, download: attachment.name || 'attachment' });
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 60000);
    }

    async function openNote(annotation) {
      noteEditor = annotation.id;
      const body = el('textarea', { class: 'lc-epub-note-body', rows: 5, placeholder: 'Write your note…' });
      body.value = annotation.text || '';
      const problem = el('select', { class: 'lc-epub-problem-link', 'aria-label': 'Link note to a problem' },
        el('option', { value: '' }, 'No linked problem'));
      for (const item of getProblems()) problem.append(el('option', { value: item.key }, item.label));
      problem.value = annotation.problemKey || '';
      const attachmentList = el('div', { class: 'lc-epub-attachments' });
      const refreshAttachments = async () => {
        attachmentList.replaceChildren();
        for (const attachment of await store.listAttachments(annotation.id)) {
          attachmentList.append(el('div', { class: 'lc-epub-attachment' },
            el('span', {}, attachment.name),
            el('button', { type: 'button', onclick: () => void downloadAttachment(attachment) }, 'Download'),
            el('button', { type: 'button', onclick: async () => {
              await store.deleteAttachment(attachment.id);
              const current = annotations.find(item => item.id === annotation.id);
              if (current) {
                const next = updateAnnotation(current, { attachmentIds: current.attachmentIds.filter(id => id !== attachment.id) });
                await store.putAnnotation(next);
                annotations = annotations.map(item => item.id === next.id ? next : item);
              }
              await refreshAttachments();
            } }, 'Remove')));
        }
      };
      const upload = el('input', { type: 'file', class: 'lc-epub-attachment-input', 'aria-label': 'Attach a file to this note' });
      upload.addEventListener('change', async () => {
        const file = upload.files?.[0];
        if (!file) return;
        try {
          const id = 'att-' + (globalThis.crypto?.randomUUID?.() || Date.now().toString(36));
          await store.putAttachment({ id, annotationId: annotation.id, name: file.name, type: file.type || 'application/octet-stream', blob: file });
          const current = annotations.find(item => item.id === annotation.id);
          const next = updateAnnotation(current, { attachmentIds: [...current.attachmentIds, id] });
          await store.putAnnotation(next);
          annotations = annotations.map(item => item.id === next.id ? next : item);
          await refreshAttachments();
          status.textContent = 'Attachment saved with this note.';
        } catch (error) {
          status.textContent = error?.code === 'too-large' ? error.message : 'The attachment could not be saved.';
        }
        upload.value = '';
      });
      const save = async () => {
        const current = annotations.find(item => item.id === annotation.id);
        if (!current) return;
        const next = updateAnnotation(current, { text: body.value, problemKey: problem.value || null });
        await store.putAnnotation(next);
        annotations = annotations.map(item => item.id === next.id ? next : item);
        status.textContent = 'Note saved.';
        await renderWorkspace();
      };
      const quote = annotation.anchor?.quote
        ? el('blockquote', { class: 'lc-epub-note-quote' }, annotation.anchor.quote)
        : '';
      const editor = el('section', { class: 'lc-epub-note-editor' },
        quote,
        body,
        problem,
        upload,
        attachmentList,
        el('div', { class: 'lc-epub-note-actions' },
          el('button', { type: 'button', class: 'lc-epub-button', onclick: () => void save() }, 'Save note'),
          el('button', { type: 'button', class: 'lc-epub-button', onclick: () => void removeAnnotation(annotation) }, 'Delete note')));
      workspace.replaceChildren(editor);
      await refreshAttachments();
    }

    async function renderWorkspace() {
      if (workspaceKind === 'read') { workspace.replaceChildren(); return; }
      if (workspaceKind === 'contents') {
        const heading = el('h2', { class: 'lc-epub-contents-heading' }, 'Book contents');
        const list = el('nav', { class: 'lc-epub-contents-list', 'aria-label': 'Book contents' });
        if (!toc.length) {
          list.append(el('p', { class: 'lc-epub-empty' }, 'This book does not provide a table of contents.'));
        } else {
          const activeItem = toc.find(entry => entry.href === requestedTocHref) ||
            tocItemForLocation(toc, currentLocation(rendition), book.spine, rendition) ||
            toc.find(entry => entry.href === chapterSelect.value) || null;
          for (const item of toc) {
            const active = activeItem?.href === item.href;
            list.append(el('button', {
              type: 'button',
              class: 'lc-epub-contents-item' + (active ? ' is-current' : ''),
              style: '--toc-depth: ' + Math.min(item.depth, 8),
              ...(active ? { 'aria-current': 'location' } : {}),
              onclick: async () => {
                await navigateToTocItem(item.href);
                status.textContent = 'Opened ' + item.label + '.';
              }
            }, item.label));
          }
        }
        workspace.replaceChildren(heading, list);
        return;
      }
      const kind = workspaceKind === 'highlights' ? 'highlight' : workspaceKind === 'markers' ? 'marker' : 'note';
      const items = annotations.filter(item => item.kind === kind).sort((a, b) => a.page - b.page || a.created - b.created);
      const list = el('div', { class: 'lc-epub-annotation-list' });
      for (const annotation of items) {
        const description = annotation.kind === 'highlight'
          ? (annotation.anchor?.quote || annotation.text || 'Highlighted passage')
          : annotation.kind === 'marker'
            ? (annotation.label || 'Reading marker')
            : (annotation.text || annotation.anchor?.quote || 'Untitled note');
        list.append(el('article', { class: 'lc-epub-annotation' },
          el('button', { type: 'button', class: 'lc-epub-annotation-open', onclick: () => {
            goToAnnotation(annotation);
            if (annotation.kind === 'note') void openNote(annotation);
          } }, description),
          el('span', { class: 'lc-epub-annotation-meta' }, `Section ${annotation.page}`),
          el('button', { type: 'button', class: 'lc-epub-annotation-delete', onclick: () => void removeAnnotation(annotation) }, 'Delete')));
      }
      if (!items.length) list.append(el('p', { class: 'lc-epub-empty' }, 'No saved items in this workspace yet.'));
      workspace.replaceChildren(list);
    }

    selectionActions.append(
      el('span', { class: 'lc-epub-selection-label' }, 'Selected text'),
      addSelectionButton('Highlight yellow', () => void addHighlight('yellow')),
      addSelectionButton('Highlight green', () => void addHighlight('green')),
      addSelectionButton('Highlight blue', () => void addHighlight('blue')),
      addSelectionButton('Add note', () => void addNote()));

    rendition.on('selected', (cfiRange, contents) => {
      let text = '';
      try { text = contents.window.getSelection()?.toString().replace(/\s+/g, ' ').trim() || ''; } catch {}
      if (!cfiRange || !text) return;
      const location = currentLocation(rendition);
      selected = { cfiRange, text: text.slice(0, 1000), href: location?.href || '' };
      selectionActions.hidden = false;
    });

    rendition.on('relocated', location => {
      const start = location?.start;
      if (!start?.cfi) return;
      const locationMatch = tocItemForLocation(toc, start, book.spine, rendition);
      const requestedMatch = toc.find(item => item.href === requestedTocHref) || null;
      const matching = requestedMatch || locationMatch ||
        toc.find(item => item.href === chapterSelect.value) || null;
      if (requestedMatch && locationMatch?.href === requestedMatch.href) requestedTocHref = '';
      title.textContent = matching?.label || (start.href ? start.href.split('/').pop().split('#')[0] : 'Reading');
      if (matching) chapterSelect.value = matching.href;
      if (workspaceKind === 'contents') void renderWorkspace();
      const percentage = progressForLocation(start, book.spine, requestedTocHref || chapterSelect.value);
      setReadingProgress(progress, percentage);
      const position = {
        format: 'epub',
        cfi: start.cfi,
        href: start.href || '',
        spineIndex: Number.isInteger(start.index) ? start.index : 0,
        percentage
      };
      if (!saveReadingPosition(position)) status.textContent = 'Reading position could not be saved. Export a backup before closing this tab.';
    });

    await rendition.display(getReadingPosition()?.cfi || getReadingPosition()?.href || undefined);
    for (const annotation of annotations) applyHighlight(annotation);
    showWorkspace('read');
    return {
      async goTo(target) {
        if (!target) return;
        const value = typeof target === 'string' ? target : target.cfi || target.href;
        if (value) await rendition.display(value);
        if (target?.noteId) {
          const note = annotations.find(item => item.id === target.noteId);
          if (note) { showWorkspace('notes'); await openNote(note); }
        }
      },
      destroy() {
        if (destroyed) return;
        destroyed = true;
        try { rendition?.destroy(); } catch {}
        try { book.destroy(); } catch {}
        host.replaceChildren();
      }
    };
  } catch (error) {
    try { rendition?.destroy(); } catch {}
    try { book.destroy(); } catch {}
    throw error;
  }
}
