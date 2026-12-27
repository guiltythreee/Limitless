// Lectern reading view: draws the pages of a stored PDF (canvas + selectable text layer).
// Every page has an empty overlay layer on top, where highlights, markers and notes will be drawn.
//
// Only pages near the screen are drawn, and pages that scroll far away are cleared again,
// so a 500-page book does not fill the device's memory.
import { fitScale, clampZoom, pageAtScroll } from './viewer-math.mjs';
import { readPdfOutline } from './pdf-read.mjs';
import { COLORS, newId } from './annotations.mjs';
import { mountOverlay, highlightSelection, swatch } from './overlay.js';
import { loadAnnotationsForViewer } from './viewer-storage.mjs';
import { workspaceItems, workspaceItemLabel, workspaceMessage } from './workspace.mjs';
import { findActiveContentsEntry } from './contents-active.mjs';

const ZOOM_STEP = 1.25;
const PAGE_PADDING = 24;     // space left and right of a page, in px
const DRAW_MARGIN = '800px 0px';

function fail(code, message) {
  return Object.assign(new Error(message), { code });
}

function el(tag, className, ...kids) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  for (const kid of kids) node.append(kid);
  return node;
}

function button(label, title, onclick) {
  const b = el('button', 'lc-btn', label);
  b.type = 'button';
  b.title = title;
  b.addEventListener('click', onclick);
  return b;
}

// opts: { bookId, store, pdfjs, getProblems }  (getProblems is used by the note blocks later)
export async function openViewer(host, { bookId, store, pdfjs, getProblems, getReadingPosition, saveReadingPosition, onExportAnnotatedPdf }) {
  const file = await store.getFile(bookId);
  if (!file) throw fail('no-file', 'This book has no PDF stored in Lectern yet.');

  let doc;
  let first;
  try {
    doc = await pdfjs.getDocument({
      data: new Uint8Array(file.data).slice(),
      isEvalSupported: false,
      useWorkerFetch: false,
      disableAutoFetch: true,
      stopAtErrors: false
    }).promise;
    first = await doc.getPage(1);     // a PDF whose first page is damaged (or with no pages) is "cannot open" too
  } catch {
    try { doc?.destroy(); } catch { /* best effort */ }
    throw fail('cannot-open', 'This PDF cannot be opened');
  }

  let zoom = 1;
  let layoutId = 0;                    // changes whenever page sizes change
  const total = doc.numPages;
  const contents = await readPdfOutline(doc);
  let contentsEntryControls = [];
  let contentsCurrentLabel = null;

  let savedPosition = null;
  try {
    const candidate = getReadingPosition?.();
    if (candidate && Number.isInteger(candidate.page) && candidate.page >= 1 && Number.isFinite(candidate.fraction)) {
      savedPosition = { page: Math.min(candidate.page, total), fraction: Math.max(0, Math.min(1, candidate.fraction)) };
    }
  } catch { /* a missing or unreadable saved position must not block reading */ }
  const firstView = first.getViewport({ scale: 1 });
  const sizes = new Array(total).fill(null);   // page size at scale 1, filled in as pages are met
  sizes[0] = { w: firstView.width, h: firstView.height };

  // ---- structure ----
  const pageInput = el('input', 'lc-page-input');
  pageInput.type = 'number';
  pageInput.min = '1';
  pageInput.max = String(total);
  pageInput.value = '1';
  pageInput.setAttribute('aria-label', 'Page number');
  const zoomLabel = el('span', 'lc-zoom-label', '100%');
  const previousPageButton = button('‹', 'Previous page', () => goTo(currentPlace().n - 1));
  previousPageButton.classList.add('lc-page-step');
  previousPageButton.setAttribute('aria-label', 'Previous page');
  const nextPageButton = button('›', 'Next page', () => goTo(currentPlace().n + 1));
  nextPageButton.classList.add('lc-page-step');
  nextPageButton.setAttribute('aria-label', 'Next page');
  const pageNavigation = el('div', 'lc-page-nav', previousPageButton, pageInput, el('span', 'lc-total', `/ ${total}`), nextPageButton);

  const hint = el('span', 'lc-hint');
  hint.hidden = true;
  let hintTimer = 0;
  hint.setAttribute('role', 'status');
  hint.setAttribute('aria-live', 'polite');
  const showHint = (text, duration = 3500) => {
    hint.textContent = text;
    hint.hidden = false;
    clearTimeout(hintTimer);
    if (duration > 0) hintTimer = setTimeout(() => { hint.hidden = true; }, duration);
  };

  const markerButton = button('Marker', 'Click, then click the page to drop a marker', () => setTool(tool === 'marker' ? null : 'marker'));
  markerButton.dataset.tool = 'marker';
  markerButton.setAttribute('aria-pressed', 'false');

  const noteButton = button('Note', 'Click, then click the page to place a note', () => setTool(tool === 'note' ? null : 'note'));
  noteButton.dataset.tool = 'note';
  noteButton.setAttribute('aria-pressed', 'false');

  const swatches = el('span', 'lc-swatches');
  for (const name of COLORS) swatches.append(swatch(name, () => onHighlight(name)));

  const modeButtons = el('nav', 'lc-modebar');
  modeButtons.setAttribute('aria-label', 'Reader workspace');
  const readModeButton = button('Read', 'Read the PDF', () => setMode('read'));
  const highlightModeButton = button('Highlights', 'Review and create saved highlights', () => setMode('highlights'));
  const notesModeButton = button('Notes', 'Review and create saved notes', () => setMode('notes'));
  const contentsModeButton = button('Contents', 'Navigate the PDF bookmarks', () => setMode('contents'));
  modeButtons.append(readModeButton, highlightModeButton, notesModeButton, contentsModeButton);

  const exportPdfButton = button('Export annotated PDF', 'Download a separate PDF copy with saved highlights and notes', async () => {
    if (typeof onExportAnnotatedPdf !== 'function' || exportPdfButton.disabled) return;
    exportPdfButton.disabled = true;
    showHint('Preparing your annotated PDF copy…', 0);
    try {
      const pageViewports = [];
      for (let number = 1; number <= total; number++) {
        const page = await doc.getPage(number);
        const viewport = page.getViewport({ scale: 1 });
        pageViewports.push({ width: viewport.width, height: viewport.height, transform: [...viewport.transform] });
      }
      await onExportAnnotatedPdf({ sourceBytes: file.data, annotations: [...annotations], pageViewports });
      showHint('Annotated PDF downloaded. Your original PDF remains unchanged.');
    } catch (error) {
      showHint(error instanceof Error ? error.message : 'Could not create the annotated PDF. Your original remains unchanged.', 0);
    } finally {
      exportPdfButton.disabled = false;
    }
  });

  const toolbar = el('div', 'lc-toolbar',
    pageNavigation, exportPdfButton,
    button('−', 'Zoom out', () => setZoom(zoom / ZOOM_STEP)),
    zoomLabel,
    button('+', 'Zoom in', () => setZoom(zoom * ZOOM_STEP)),
    button('Fit', 'Fit to width', () => setZoom(1)),
    el('span', 'lc-sep'),
    swatches, markerButton, noteButton, hint);
  const workspace = el('section', 'lc-workspace');
  workspace.hidden = true;
  workspace.setAttribute('aria-live', 'polite');

  const scroller = el('div', 'lc-scroll');
  scroller.tabIndex = 0;
  const pageEls = [];
  for (let n = 1; n <= total; n++) {
    const overlay = el('div', 'lc-overlay');
    const page = el('div', 'lc-page', overlay);
    page.dataset.page = String(n);
    pageEls.push(page);
    scroller.append(page);
  }
  const reader = el('div', 'lc-reader', modeButtons, toolbar, workspace, scroller);
  host.replaceChildren(reader);

  // ---- highlights and markers ----
  const annotationLoad = await loadAnnotationsForViewer(store, bookId);
  let annotations = annotationLoad.annotations;
  if (annotationLoad.failed) {
    showHint('Saved notes and highlights could not be loaded. Your book is still readable; reopen it after browser storage is available.', 0);
  }
  let tool = null;
  const overlays = [];

  const redraw = page => overlays[page - 1]?.render();
  let activeMode = 'read';
  const api = {
    list: () => annotations,
    tool: () => tool,
    finishTool: () => setTool(null),
    attachments: {
      list: noteId => store.listAttachments(noteId),
      async add(noteId, file) {
        const id = newId();
        await store.putAttachment({ id, annotationId: noteId, name: file.name || 'pasted image', type: file.type || '', blob: file });
        return id;
      },
      remove: id => store.deleteAttachment(id)
    },
    problems: () => { try { return getProblems ? getProblems() : []; } catch { return []; } },
    // The in-memory list is updated first so a later call always sees the latest text.
    // { redraw: false } is for typing: redrawing the page would interrupt the writer.
    async put(annotation, { redraw: again = true } = {}) {
      annotations = [...annotations.filter(a => a.id !== annotation.id), annotation];
      try {
        await store.putAnnotation(annotation);
      } catch {
        showHint('Could not save this on the device. Your latest changes may be lost if you close this book; copy important text before leaving.', 0);
      }
      if (again) redraw(annotation.page);
      renderWorkspace();
    },
    async remove(id) {
      const gone = annotations.find(a => a.id === id);
      try { await store.deleteAnnotation(id); } catch { showHint('Could not remove this from the device.'); return; }
      annotations = annotations.filter(a => a.id !== id);
      if (gone) redraw(gone.page);
      renderWorkspace();
    }
  };

  function updateContentsActive(place) {
    if (!contentsEntryControls.length || !contentsCurrentLabel) return;
    const { active, ambiguous } = findActiveContentsEntry(contentsEntryControls, place.n, place.frac);
    for (const candidate of contentsEntryControls) {
      if (candidate === active) candidate.entry.setAttribute('aria-current', 'location');
      else candidate.entry.removeAttribute('aria-current');
    }
    contentsCurrentLabel.textContent = ambiguous
      ? 'Current section: Multiple sibling bookmarks have indistinguishable positions on this page'
      : active
        ? `Current section: ${active.item.title} · Page ${active.item.p + 1}`
        : 'Current section: Before the first bookmark';
  }

  function renderWorkspace() {
    if (workspace.hidden) return;
    workspace.replaceChildren();
    if (activeMode === 'contents') {
      workspace.append(
        el('h2', '', 'Contents'),
        el('p', 'lc-workspace-help', 'Use the publisher bookmarks to move directly to a chapter.')
      );
      if (!contents.length) {
        workspace.append(el('p', 'lc-workspace-empty', 'This PDF does not contain navigable bookmarks. You can still move through it using the page control.'));
        return;
      }
      contentsCurrentLabel = el('p', 'lc-contents-current', 'Current section: —');
      const list = el('div', 'lc-workspace-list');
      contentsEntryControls = [];
      const appendEntries = (items, depth = 0) => {
        for (const item of items) {
          const entry = button(`Page ${item.p + 1} · ${item.title}`, `Go to page ${item.p + 1}: ${item.title}`, () => { void goToOutline(item); });
          entry.classList.add('lc-workspace-item', 'lc-contents-item');
          entry.style.setProperty('--lc-outline-depth', String(depth));
          entry.dataset.page = String(item.p + 1);
          entry.setAttribute('aria-label', `${item.title}, page ${item.p + 1}`);
          list.append(entry);
          contentsEntryControls.push({ item, entry, depth });
          if (Array.isArray(item.children) && item.children.length) appendEntries(item.children, depth + 1);
        }
      };
      appendEntries(contents);
      workspace.append(contentsCurrentLabel, list);
      updateContentsActive(currentPlace());
      return;
    }
    const items = workspaceItems(annotations, activeMode);
    const heading = el('h2', '', activeMode === 'notes' ? 'Saved notes' : 'Saved highlights');
    const description = el('p', 'lc-workspace-help',
      activeMode === 'notes'
        ? 'Notes stay attached to their original PDF pages. Select one to return to it.'
        : 'Highlights remain saved on the original pages. Select one to return to its passage.');
    workspace.append(heading, description);
    const emptyMessage = workspaceMessage(activeMode, items, annotationLoad.failed);
    if (emptyMessage) workspace.append(el('p', 'lc-workspace-empty', emptyMessage));
    if (!items.length) return;
    const list = el('div', 'lc-workspace-list');
    for (const item of items) {
      const label = workspaceItemLabel(item);
      const entry = button(`Page ${item.page}`, `Go to page ${item.page}: ${label.slice(0, 180)}`, () => goTo(item.page, item.kind === 'note' ? item.id : null));
      entry.classList.add('lc-workspace-item');
      entry.setAttribute('aria-label', `Page ${item.page}. ${label}`);
      entry.title = label;
      const pageLabel = el('span', 'lc-workspace-page', `Page ${item.page}`);
      const preview = el('span', 'lc-workspace-preview', label);
      entry.replaceChildren(pageLabel, preview);
      list.append(entry);
    }
    workspace.append(list);
  }

  function setMode(next) {
    activeMode = ['read', 'highlights', 'notes', 'contents'].includes(next) ? next : 'read';
    for (const [name, control] of [['read', readModeButton], ['highlights', highlightModeButton], ['notes', notesModeButton], ['contents', contentsModeButton]]) {
      control.setAttribute('aria-pressed', String(activeMode === name));
    }
    swatches.hidden = activeMode !== 'highlights';
    markerButton.hidden = activeMode !== 'highlights';
    noteButton.hidden = activeMode !== 'notes';
    workspace.hidden = activeMode === 'read';
    reader.classList.toggle('has-workspace', activeMode !== 'read');
    if ((tool === 'marker' && activeMode !== 'highlights') ||
        (tool === 'note' && activeMode !== 'notes')) setTool(null);
    renderWorkspace();
  }

  function setTool(next) {
    tool = next;
    markerButton.setAttribute('aria-pressed', String(tool === 'marker'));
    noteButton.setAttribute('aria-pressed', String(tool === 'note'));
    scroller.classList.toggle('is-marking', tool !== null);
  }

  async function onHighlight(color) {
    const made = await highlightSelection({ pageEls, bookId, color, api });
    if (!made) showHint('Select some text first, then pick a colour.');
  }

  pageEls.forEach((pageEl, i) => overlays.push(mountOverlay(pageEl, { page: i + 1, bookId, api })));
  setMode('read');

  // ---- layout and drawing ----
  const availableWidth = () => Math.max(120, scroller.clientWidth - PAGE_PADDING * 2);
  const scaleFor = n => fitScale((sizes[n - 1] || sizes[0]).w, availableWidth(), zoom);

  function sizePage(n) {
    const base = sizes[n - 1] || sizes[0];
    const scale = scaleFor(n);
    const pageEl = pageEls[n - 1];
    pageEl.style.width = `${base.w * scale}px`;
    pageEl.style.height = `${base.h * scale}px`;
    pageEl.style.setProperty('--scale-factor', String(scale));
  }

  const tokens = new Array(total).fill(0);         // newest draw request per page
  const drawnAt = new Array(total).fill(-1);       // layoutId each page was drawn for
  const visible = new Set();

  function clearPage(n) {
    tokens[n - 1]++;
    drawnAt[n - 1] = -1;
    for (const child of [...pageEls[n - 1].children]) {
      if (!child.classList.contains('lc-overlay')) child.remove();
    }
  }

  async function drawPage(n) {
    if (drawnAt[n - 1] === layoutId) return;
    const token = ++tokens[n - 1];
    drawnAt[n - 1] = layoutId;
    try {
      const page = await doc.getPage(n);
      if (token !== tokens[n - 1]) return;
      const base = page.getViewport({ scale: 1 });
      sizes[n - 1] = { w: base.width, h: base.height };
      sizePage(n);
      const scale = scaleFor(n);
      const viewport = page.getViewport({ scale });
      const ratio = window.devicePixelRatio || 1;

      const canvas = document.createElement('canvas');
      canvas.className = 'lc-canvas';
      canvas.width = Math.floor(viewport.width * ratio);
      canvas.height = Math.floor(viewport.height * ratio);
      canvas.style.width = `${viewport.width}px`;
      canvas.style.height = `${viewport.height}px`;
      await page.render({
        canvasContext: canvas.getContext('2d'),
        viewport,
        transform: ratio === 1 ? null : [ratio, 0, 0, ratio, 0, 0]
      }).promise;
      if (token !== tokens[n - 1]) return;

      const textLayer = el('div', 'textLayer');
      const pageEl = pageEls[n - 1];
      pageEl.prepend(textLayer);
      pageEl.prepend(canvas);
      await new pdfjs.TextLayer({ textContentSource: page.streamTextContent(), container: textLayer, viewport }).render();
    } catch {
      if (token === tokens[n - 1]) drawnAt[n - 1] = -1;   // try again next time it is needed
    }
  }

  function relayout() {
    layoutId++;
    for (let n = 1; n <= total; n++) { sizePage(n); if (!visible.has(n)) clearPage(n); }
    for (const n of visible) { clearPage(n); drawPage(n); }
  }

  // The page (and how far down it) is at the top of the screen, so zooming keeps your place.
  function currentPlace() {
    return pageAtScroll(pageEls.map(p => ({ top: p.offsetTop, height: p.offsetHeight })), scroller.scrollTop);
  }

  function setZoom(next) {
    const place = currentPlace();
    zoom = clampZoom(next);
    zoomLabel.textContent = `${Math.round(zoom * 100)}%`;
    relayout();
    const pageEl = pageEls[place.n - 1];
    scroller.scrollTop = pageEl.offsetTop + place.frac * pageEl.offsetHeight;
  }

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const n = Number(entry.target.dataset.page);
      if (entry.isIntersecting) { visible.add(n); drawPage(n); }
      else { visible.delete(n); clearPage(n); }
    }
  }, { root: scroller, rootMargin: DRAW_MARGIN });

  // ---- page number box ----
  let frame = 0;
  let saveTimer = 0;
  let restoring = false;
  const persistPlace = () => {
    if (typeof saveReadingPosition !== 'function') return;
    const place = currentPlace();
    const position = { page: place.n, fraction: Math.max(0, Math.min(1, place.frac)) };
    try {
      Promise.resolve(saveReadingPosition(position)).then(ok => {
        if (ok === false) showHint('Could not save your reading place on this device.');
      }).catch(() => showHint('Could not save your reading place on this device.'));
    } catch { showHint('Could not save your reading place on this device.'); }
  };
  scroller.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const target = event.target;
    if (target instanceof HTMLElement && target.closest('button, input, textarea, select, [contenteditable="true"]')) return;
    let destination = null;
    if (event.key === 'PageDown') destination = currentPlace().n + 1;
    else if (event.key === 'PageUp') destination = currentPlace().n - 1;
    else if (event.key === 'Home') destination = 1;
    else if (event.key === 'End') destination = total;
    if (destination === null) return;
    event.preventDefault();
    goTo(destination);
  });

  const onScroll = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const place = currentPlace();
      if (document.activeElement !== pageInput) pageInput.value = String(place.n);
      syncPageNavigation(place.n);
      updateContentsActive(place);
      if (!restoring && typeof saveReadingPosition === 'function') {
        clearTimeout(saveTimer);
        saveTimer = setTimeout(persistPlace, 450);
      }
    });
  };
  const syncPageNavigation = page => {
    previousPageButton.disabled = page <= 1;
    nextPageButton.disabled = page >= total;
  };
  const goTo = (n, noteId, fraction = 0) => {
    const page = Math.min(Math.max(Math.round(Number(n)) || 1, 1), total);
    pageInput.value = String(page);
    syncPageNavigation(page);
    const pageFraction = Math.max(0, Math.min(1, Number(fraction) || 0));
    updateContentsActive({ n: page, frac: pageFraction });
    scroller.scrollTop = pageEls[page - 1].offsetTop + pageFraction * pageEls[page - 1].offsetHeight;
    const note = noteId && pageEls[page - 1].querySelector(`.lc-note[data-id="${CSS.escape(noteId)}"]`);
    if (note) {
      scroller.scrollTop = Math.max(0, pageEls[page - 1].offsetTop + note.offsetTop - 60);
      note.classList.add('is-flash');
      setTimeout(() => note.classList.remove('is-flash'), 1800);
    }
  };

  // PDF outline destinations use PDF user-space coordinates (origin at the
  // lower-left). Convert XYZ destinations through PDF.js's viewport so crop
  // boxes and page rotation are respected instead of treating PDF points as
  // CSS pixels. Other destination modes still navigate to their page start.
  async function goToOutline(item) {
    const pageNumber = item.p + 1;
    const destination = item.destination;
    const mode = destination?.mode;
    const args = destination?.args || [];
    const supported = ['XYZ', 'Fit', 'FitB', 'FitH', 'FitBH', 'FitV', 'FitBV', 'FitR'];
    if (!supported.includes(mode)) {
      goTo(pageNumber);
      return;
    }

    try {
      const page = await doc.getPage(pageNumber);
      const base = page.getViewport({ scale: 1 });
      sizes[pageNumber - 1] = { w: base.width, h: base.height };
      sizePage(pageNumber);
      const pageView = Array.isArray(page.view) ? page.view : [0, 0, base.width, base.height];
      const [a, b, c, d, requestedScale] = mode === 'XYZ'
        ? [args[0], args[1], null, null, args[2]]
        : [args[0], args[1], args[2], args[3], null];

      let x = pageView[0];
      let y = pageView[3];
      let fitRectangle = null;
      let targetZoom = null;
      if (mode === 'XYZ') {
        if (Number.isFinite(a)) x = a;
        if (Number.isFinite(b)) y = b;
        if (Number.isFinite(requestedScale) && requestedScale > 0) {
          targetZoom = requestedScale / (availableWidth() / base.width);
        }
      } else if (mode === 'FitH' || mode === 'FitBH') {
        if (Number.isFinite(a)) y = a;
        targetZoom = 1;
      } else if (mode === 'FitV' || mode === 'FitBV') {
        if (Number.isFinite(a)) x = a;
        targetZoom = (scroller.clientHeight || base.height) / base.height /
          (availableWidth() / base.width);
      } else if (mode === 'Fit' || mode === 'FitB') {
        targetZoom = Math.min(
          1,
          (scroller.clientHeight || base.height) / base.height /
            (availableWidth() / base.width)
        );
      } else if (mode === 'FitR') {
        const left = a, bottom = b, right = c, top = d;
        if (![left, bottom, right, top].every(Number.isFinite) || right <= left || top <= bottom) {
          goTo(pageNumber);
          showHint('This PDF bookmark contains an invalid destination rectangle.');
          return;
        }
        if (typeof base.convertToViewportPoint !== 'function') {
          goTo(pageNumber);
          showHint('This PDF bookmark has coordinates that cannot be positioned by this viewer.');
          return;
        }
        const first = base.convertToViewportPoint(left, top);
        const second = base.convertToViewportPoint(right, bottom);
        fitRectangle = { left, bottom, right, top };
        const rectWidth = Math.abs(second[0] - first[0]);
        const rectHeight = Math.abs(second[1] - first[1]);
        if (!(rectWidth > 0) || !(rectHeight > 0)) {
          goTo(pageNumber);
          return;
        }
        const fit = Math.min(availableWidth() / rectWidth, (scroller.clientHeight || rectHeight) / rectHeight);
        targetZoom = fit / (availableWidth() / base.width);
      }

      if (Number.isFinite(targetZoom)) setZoom(targetZoom);
      const viewport = page.getViewport({ scale: scaleFor(pageNumber) });
      if (typeof viewport.convertToViewportPoint !== 'function') {
        goTo(pageNumber);
        showHint('This PDF bookmark has coordinates that cannot be positioned by this viewer.');
        return;
      }
      let point;
      if (fitRectangle) {
        const first = viewport.convertToViewportPoint(fitRectangle.left, fitRectangle.top);
        const second = viewport.convertToViewportPoint(fitRectangle.right, fitRectangle.bottom);
        point = [Math.min(first[0], second[0]), Math.min(first[1], second[1])];
      } else {
        point = viewport.convertToViewportPoint(x, y);
      }
      goTo(pageNumber);
      scroller.scrollTop = Math.max(0, pageEls[pageNumber - 1].offsetTop + point[1]);
      scroller.scrollLeft = Math.max(0, pageEls[pageNumber - 1].offsetLeft + point[0] - PAGE_PADDING);
    } catch {
      goTo(pageNumber);
      showHint('Could not position this PDF bookmark precisely; opened its page instead.');
    }
  }
  pageInput.addEventListener('change', () => goTo(pageInput.value));
  pageInput.addEventListener('keydown', e => { if (e.key === 'Enter') { goTo(pageInput.value); scroller.focus(); } });
  scroller.addEventListener('scroll', onScroll, { passive: true });

  // ---- resizing the window ----
  let lastWidth = scroller.clientWidth;
  let resizeTimer = 0;
  const resizeObserver = new ResizeObserver(() => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (scroller.clientWidth === lastWidth) return;
      lastWidth = scroller.clientWidth;
      const place = currentPlace();
      relayout();
      const pageEl = pageEls[place.n - 1];
      scroller.scrollTop = pageEl.offsetTop + place.frac * pageEl.offsetHeight;
    }, 150);
  });

  for (let n = 1; n <= total; n++) sizePage(n);
  syncPageNavigation(1);
  pageEls.forEach(p => observer.observe(p));
  resizeObserver.observe(scroller);
  if (savedPosition) {
    restoring = true;
    goTo(savedPosition.page, null, savedPosition.fraction);
    requestAnimationFrame(() => { restoring = false; });
  }

  return {
    goTo,
    destroy() {
      observer.disconnect();
      resizeObserver.disconnect();
      clearTimeout(resizeTimer);
      clearTimeout(hintTimer);
      clearTimeout(saveTimer);
      persistPlace();
      overlays.forEach(o => o.dispose());
      if (frame) cancelAnimationFrame(frame);
      tokens.fill(Infinity);
      try { doc.destroy(); } catch { /* best effort */ }
      host.replaceChildren();
    }
  };
}
