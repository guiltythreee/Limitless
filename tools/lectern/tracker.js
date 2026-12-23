// Lectern page. All logic lives in books.mjs; this file only draws and saves.
import {
  parseOutline, itemKey, summarize, nextUp, setMany, sectionKeys,
  emptyState, addBook, updateOutline, removeBook, sanitizeState, setReadingPosition
} from './books.mjs';
import { readPdfPages } from './pdf-read.mjs';
import { inspectEpub, EPUB_MIME } from './epub-reader.mjs';
import { openEpubViewer } from './epub-viewer.mjs';
import { openStore } from './store.mjs';
import { openViewer } from './viewer.js';
import { detectBook, detectChapterStarts, outlineFromChapterStarts, outlineText } from './detect.mjs';
import { buildChapterRanges, downloadBlob, loadPdfLib, safePdfFileName, splitPdfToZip } from '../../shared/pdf/chapter-splitter.mjs';
import { buildEpubSpineRanges, inspectEpubSpine, splitEpubToZip } from '../../shared/epub/chapter-splitter.mjs';
import { buildAnnotatedPdf } from './annotated-pdf.mjs';
import { fetchDoiChapterMetadata, mapChapterMetadataToMarkers } from '../../shared/pdf/chapter-metadata.mjs';
import { buildBackup, readBackup, MAX_BACKUP_JSON_BYTES } from './backup.mjs';
import { buildNotesExport, buildHighlightsExport } from './annotation-export.mjs';
import { readAnnotationExport } from './annotation-import.mjs';
import { mergeAnnotations } from './annotations.mjs';
import { readJsonState, writeJsonState, deleteBookWithState } from './tracker-storage.mjs';

const STORAGE_KEY = 'limitless.bookTracker.v1';
const HINTS_KEY = 'limitless.lectern.fingerprints';   // file fingerprint -> book, from an imported backup

const EXAMPLE = `# Introduction to Probability - Ross
// "# " = book, "## " = chapter, "### " = section, lines below = problems
## Chapter 1: Combinatorial Analysis
### Problems
1-20
### Theoretical Exercises
1-15
### Self-Test Problems and Exercises
1-10
## Chapter 2: Axioms of Probability
### Problems
1-30
`;

let storageReadBlocked = false;
let notesReadFailed = false;
let state = load();
let currentId = state.books[0] ? state.books[0].id : null;
let mode = state.books.length ? 'book' : 'add';   // 'book' | 'add' | 'edit' | 'read'
let hideDone = false;
let message = storageReadBlocked
  ? 'Saved Lectern progress could not be read. Existing data is protected; import a valid backup to replace it safely.'
  : '';
let pendingBook = null;    // the selected PDF or EPUB, stored once the book is added
let viewer = null;          // the open reading view, if any
let notes = [];             // the notes of the open book, for the badges on the problem chips
let includeAttachments = false;   // Export option
let notesFor = null;        // which book `notes` belongs to
let splitPlan = null;       // editable chapter boundaries for the local PDF export
let epubSplitPlan = null;   // editable EPUB spine boundaries; no stored book data is changed
let splitBusy = false;


// Book files live in the browser's own storage. If it is blocked, problem tracking still works.
let store = null;
let storeProblem = '';
let storageNotice = '';
openStore()
  .then(async s => {
    store = s;
    const health = await s.getStorageHealth();
    if (health.supported && health.persisted === false) {
      storageNotice = 'Your browser did not grant persistent storage. Books usually remain on this device, but automatic browser cleanup may remove them. Export a Lectern backup regularly.';
    }
    if (health.available !== null && health.available < 100 * 1024 * 1024) {
      storageNotice = 'Device browser storage is running low. Export a Lectern backup and free storage before adding more books.';
    }
  })
  .catch(() => { storeProblem = 'Reading needs browser storage, which is blocked here.'; })
  .then(() => { if (mode === 'book' || storageNotice) render(); });

let pdfjsPromise = null;
function loadPdfjs() {
  pdfjsPromise ||= import('./vendor/pdf.min.mjs').then(pdfjs => {
    pdfjs.GlobalWorkerOptions.workerSrc = new URL('./vendor/pdf.worker.min.mjs', import.meta.url).href;
    return pdfjs;
  });
  return pdfjsPromise;
}

function parseStoredState(raw) {
  const parsed = JSON.parse(raw);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed) || !Array.isArray(parsed.books)) {
    throw new Error('The saved Lectern record has an invalid shape.');
  }
  if (parsed.books.some(book => !book || typeof book.id !== 'string' || typeof book.outline !== 'string')) {
    throw new Error('The saved Lectern book list contains an invalid record.');
  }
  if (parsed.done != null && (typeof parsed.done !== 'object' || Array.isArray(parsed.done))) {
    throw new Error('The saved Lectern progress map has an invalid shape.');
  }
  return sanitizeState(parsed);
}

function load() {
  const result = readJsonState(
    localStorage,
    STORAGE_KEY,
    parseStoredState,
    emptyState,
  );
  storageReadBlocked = result.blocked;
  return result.state;
}

function save(nextState = state, { allowUnreadableReplacement = false } = {}) {
  const result = writeJsonState(localStorage, STORAGE_KEY, nextState, {
    blocked: storageReadBlocked,
    allowUnreadableReplacement,
  });
  if (!result.ok) {
    message = result.reason === 'read-blocked'
      ? 'Saved Lectern progress cannot be read. No changes were written; import a valid backup to replace it safely.'
      : 'Could not save to this browser (storage is blocked or full). Your current work remains on screen.';
    return false;
  }
  storageReadBlocked = false;
  return true;
}

// Small element builder. Text always goes in as text, never as HTML.
function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'class') el.className = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (v === true) el.setAttribute(k, '');
    else if (v !== false && v != null) el.setAttribute(k, v);
  }
  for (const kid of kids.flat()) el.append(kid);
  return el;
}

function bar(done, total) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  const fill = h('span', { class: 'bt-fill' });
  fill.style.width = pct + '%';
  return h('span', { class: 'bt-bar', title: `${pct}%` }, fill);
}

const count = (done, total) => `${done} / ${total}`;

async function refreshNotes() {
  try {
    const saved = store && currentId ? await store.listAnnotations(currentId) : [];
    notes = saved.filter(a => a.kind === 'note' && a.problemKey);
    notesFor = currentId;
    notesReadFailed = false;
  } catch {
    // Preserve cached notes only for the same book; never show another book's notes.
    if (notesFor !== currentId) notes = [];
    notesFor = currentId;
    notesReadFailed = true;
    message = 'Could not load saved notes from this browser. Previously loaded notes for this book remain visible; retry the read before continuing.';
  }
}

function render() {
  if (mode === 'read') return;   // the reading view draws itself
  if (mode === 'book' && currentId && store && notesFor !== currentId) {
    refreshNotes().then(() => { if (mode === 'book') render(); });
  }
  const app = document.getElementById('app');
  app.replaceChildren(
    h('section', { class: 'lc-masthead' },
      h('div', { class: 'lc-mast-copy' },
        h('p', { class: 'lc-eyebrow' }, 'THE LIMITLESS READING ROOM'),
        h('h1', {}, 'Lectern'),
        h('p', { class: 'lc-deck' }, 'A quieter place to read deeply, keep your notes, and make steady progress.'),
        h('div', { class: 'lc-mast-actions' },
          h('button', { class: 'lc-primary', onclick: () => { mode = 'add'; message = ''; render(); document.querySelector('.bt-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }, '+ Add a book'),
          h('span', { class: 'lc-private-note' }, 'Your library stays on this device'))),
      h('div', { class: 'lc-mast-art', 'aria-hidden': 'true' },
        h('div', { class: 'lc-art-glow' }),
        h('div', { class: 'lc-art-arch' }),
        h('div', { class: 'lc-art-book' },
          h('span', {}), h('span', {}), h('span', {})),
        h('span', { class: 'lc-art-star' }, '✦')),
      h('div', { class: 'lc-library-tools' },
        h('label', { class: 'bt-small', title: 'Include files attached to notes in exports (can make files large)' },
          h('input', { type: 'checkbox', checked: includeAttachments, onchange: e => { includeAttachments = e.target.checked; } }), ' Include note attachments'),
        h('button', { onclick: exportData }, 'Export library'),
        h('button', { onclick: () => exportAnnotations('notes') }, 'Export notes'),
        h('button', { onclick: () => exportAnnotations('highlights') }, 'Export highlights'),
        h('label', { class: 'bt-button' }, 'Import notes / highlights',
          h('input', { type: 'file', accept: 'application/json', hidden: true, onchange: importAnnotations })),
        h('label', { class: 'bt-button' }, 'Import backup',
          h('input', { type: 'file', accept: 'application/json', hidden: true, onchange: importData })))),
    state.books.length ? tabs() : '',
    message ? h('p', { class: 'bt-message', role: 'status', 'aria-live': 'polite' }, message) : '',
    storageNotice ? h('p', { class: 'bt-message', role: 'status', 'aria-live': 'polite' }, storageNotice) : '',
    notesReadFailed ? h('button', { onclick: () => { notesReadFailed = false; notesFor = null; message = ''; render(); } }, 'Retry loading notes') : '',
    mode === 'add' ? addForm() : '',
    mode === 'edit' && currentId ? outlineForm(currentId) : '',
    mode === 'book' && currentId ? bookView() : ''
  );
}

function tabs() {
  return h('nav', { class: 'bt-tabs' }, state.books.map(b => {
    const title = parseOutline(b.outline).book.title || b.id;
    return h('button', {
      class: b.id === currentId && mode !== 'add' ? 'is-active' : '',
      onclick: () => { pendingBook = null; currentId = b.id; mode = 'book'; message = ''; render(); },
      disabled: splitBusy
    }, title);
  }));
}

function addForm() {
  const status = h('p', { class: 'bt-hint' },
    'Choose a PDF or EPUB. Your original book is read and stored on this device; it is never uploaded.');
  const area = h('textarea', { class: 'bt-outline', rows: 18, spellcheck: false, placeholder: EXAMPLE, hidden: true });
  const addBtn = h('button', { hidden: true, onclick: () => submitOutline(null, area.value) }, 'Add book');
  const showText = () => { area.hidden = false; addBtn.hidden = false; };

  const onFile = async event => {
    const file = event.target.files[0];
    if (!file) return;
    message = '';
    pendingBook = null;               // never carry an earlier choice into this one
    let format;
    try {
      format = file.type === EPUB_MIME || /\.epub$/i.test(file.name) ? 'epub' : 'pdf';
      const data = await file.arrayBuffer();
      let fingerprint, outline, title;
      if (format === 'epub') {
        status.textContent = 'Reading EPUB navigation and chapter structure…';
        const parsed = await inspectEpub(data, file.name.replace(/\.epub$/i, '').replace(/[_-]+/g, ' ').trim());
        fingerprint = parsed.fingerprint;
        outline = parsed.outline;
        title = parsed.title;
      } else {
        status.textContent = 'Opening the PDF…';
        const pdfjs = await loadPdfjs();
        const parsed = await readPdfPages(data, pdfjs,
          (n, total) => { status.textContent = `Reading page ${n} of ${total}…`; });
        fingerprint = parsed.fingerprint;
        title = parsed.title;
        const name = title || file.name.replace(/\.pdf$/i, '').replace(/[_-]+/g, ' ').trim() || 'Untitled book';
        const detected = detectBook(parsed.pages, name);
        if (detected.stats.problems) {
          outline = outlineText(detected.book);
          status.textContent = `Found ${detected.stats.chapters} chapters, ${detected.stats.sections} sections and ${detected.stats.problems} problems. Check the list below, fix anything that is wrong, then add the book.`;
        } else {
          // Use the same bookmark-first chapter detector as the split workflow.
          // Prose-only and scanned PDFs can still be read even when they contain no exercises.
          const chapters = detectChapterStarts(parsed.pages, parsed.outline);
          outline = outlineFromChapterStarts(chapters, name);
          if (!outline) {
            status.textContent = 'No reliable PDF bookmarks or chapter headings were found. The file may be scanned or use an unfamiliar layout. You can type an outline instead.';
            showText();
            return;
          }
          status.textContent = `Found ${chapters.length} chapter starts. Review the reading outline below, then add the book.`;
        }
      }

      const known = store ? await store.findBookByFingerprint(fingerprint, id => state.books.some(b => b.id === id)) : undefined;
      if (known) {
        currentId = known;
        mode = 'book';
        message = `This ${format.toUpperCase()} is already in Lectern, so I opened that book.`;
        render();
        return;
      }
      const hinted = hintedBook(fingerprint);
      const fileRecord = {
        fingerprint, name: file.name, data,
        type: format === 'epub' ? EPUB_MIME : 'application/pdf', format
      };
      if (hinted) {
        await store.putFile(hinted, fileRecord);
        const next = {
          ...state,
          books: state.books.map(book => book.id === hinted ? { ...book, format } : book)
        };
        if (save(next)) state = next;
        currentId = hinted;
        mode = 'book';
        message = `That ${format.toUpperCase()} matches a book from your backup. Its notes and highlights are back.`;
        render();
        return;
      }
      pendingBook = fileRecord;
      area.value = outline;
      showText();
      if (format === 'epub') {
        const chapters = (outline.match(/^## /gm) || []).length;
        status.textContent = `Found ${chapters} EPUB chapters. Review the chapter list below, then add the book.`;
      }
    } catch (error) {
      status.textContent = format === 'epub'
        ? (error.message || 'That file could not be read as an EPUB.') + (window.__LECTERN_EPUB_DIAGNOSTICS__ ? ' [diagnostic: ' + (error.cause?.stack || error.cause?.message || String(error.cause || 'no parser cause')) + ']' : '')
        : 'That file could not be read as a PDF.';
    }
  };

  return h('section', { class: 'bt-form' },
    h('h2', {}, 'Add a book'),
    status,
    h('div', { class: 'bt-actions' },
      h('label', { class: 'bt-button' }, 'Choose PDF or EPUB',
        h('input', { type: 'file', accept: 'application/pdf,.pdf,application/epub+zip,.epub', hidden: true, onchange: onFile })),
      h('button', { onclick: showText }, 'Type an outline instead'),
      state.books.length ? h('button', { onclick: () => { pendingBook = null; mode = 'book'; message = ''; render(); } }, 'Cancel') : ''),
    area,
    h('div', { class: 'bt-actions' }, addBtn));
}
function outlineForm(editId) {
  const existing = state.books.find(b => b.id === editId);
  const area = h('textarea', { class: 'bt-outline', rows: 18, spellcheck: false });
  area.value = existing ? existing.outline : '';
  return h('section', { class: 'bt-form' },
    h('h2', {}, 'Edit outline'),
    h('p', { class: 'bt-hint' },
      '# book title, ## chapter, ### section, then the problem numbers underneath (1-20, 25, 3a). Your ticks are kept when you change this.'),
    area,
    h('div', { class: 'bt-actions' },
      h('button', { onclick: () => submitOutline(editId, area.value) }, 'Save changes'),
      h('button', { onclick: () => { pendingBook = null; mode = 'book'; message = ''; render(); } }, 'Cancel'),
      h('button', { class: 'bt-danger', onclick: () => deleteBook(editId) }, 'Delete book')));
}

async function submitOutline(editId, text) {
  const result = editId ? updateOutline(state, editId, text) : addBook(state, text, pendingBook?.format);
  if (result.errors.length) { message = result.errors.join(' '); render(); return; }
  if (!save(result.state)) { render(); return; }
  state = result.state;
  if (!editId) currentId = result.id;
  mode = 'book';
  message = '';
  if (!editId && pendingBook) {
    try {
      if (!store) throw new Error('no storage');
      await store.putFile(result.id, pendingBook);
    } catch (error) {
      message = error?.code === 'quota-exceeded'
        ? 'Browser storage is full. The book outline was saved, but its original file was not. Export a backup or free device storage, then add the file again.'
        : 'The book was added, but its original file could not be kept on this device, so it cannot be read here.';
    }
  }
  pendingBook = null;
  render();
}

async function deleteBook(id) {
  if (!confirm('Delete this book and all its progress?')) return;
  const previousState = state;
  const nextState = removeBook(previousState, id);
  const result = await deleteBookWithState({
    store,
    storage: localStorage,
    key: STORAGE_KEY,
    currentState: previousState,
    nextState,
    bookId: id,
    readBlocked: storageReadBlocked,
  });
  if (!result.ok) {
    if (result.reason === 'indexeddb-unavailable') {
      message = storeProblem || 'Browser file storage is unavailable. The book and its progress were left unchanged.';
    } else if (result.reason === 'indexeddb-delete-failed') {
      message = result.rollbackSucceeded
        ? 'Browser storage could not delete this book. The book and its progress were restored unchanged.'
        : 'Browser storage could not delete this book or restore the saved list. Keep this tab open and export your library before closing it.';
    } else if (result.reason === 'read-blocked') {
      message = 'Saved Lectern progress cannot be read, so deletion is paused. Import a valid backup to recover it first.';
    } else {
      message = result.rollbackSucceeded === false
        ? 'The save failed and the previous list could not be restored. Keep this tab open and export your library before closing it.'
        : 'Could not save the book removal. No IndexedDB book data was deleted.';
    }
    render();
    return;
  }
  if (splitPlan?.bookId === id) splitPlan = null;
  state = result.state;
  currentId = state.books[0] ? state.books[0].id : null;
  mode = state.books.length ? 'book' : 'add';
  notesFor = null;
  message = '';
  render();
}

function prepareChapterSplit() {
  const currentBook = state.books.find(book => book.id === currentId);
  if (currentBook?.format === 'epub') {
    message = 'EPUB chapters are navigated in the reader. PDF chapter splitting is available for PDF books.';
    render();
    return;
  }
  if (!currentId || !store || splitBusy) return;
  const id = currentId;
  splitBusy = true;
  message = 'Reading the PDF structure on this device…';
  render();
  (async () => {
    try {
      const file = await store.getFile(id);
      if (!file) throw new Error('The original PDF is not available in this browser.');
      const parsed = await readPdfPages(file.data, await loadPdfjs());
      const entry = state.books.find(b => b.id === id);
      if (!entry) return;
      const { book } = parseOutline(entry.outline);
      const title = book.title || entry.id;
      const markers = detectChapterStarts(parsed.pages, parsed.outline);
      const ranges = buildChapterRanges(markers, parsed.pages.length, title);
      splitPlan = {
        bookId: id,
        bookTitle: title,
        pageCount: parsed.pages.length,
        pageLabels: parsed.pageLabels,
        chapters: ranges.map(range => ({ p: range.startPage, title: range.title }))
      };
      message = markers.length
        ? 'Review the detected chapter starts below. You can correct boundaries before downloading.'
        : 'No reliable chapter headings or PDF bookmarks were found. A whole-book range is ready; add chapter starts manually before downloading.';
    } catch (error) {
      message = error instanceof Error ? error.message : 'Could not inspect this PDF.';
    } finally {
      splitBusy = false;
      render();
    }
  })();
}

async function loadChapterMetadataFromDoi() {
  if (!splitPlan || splitPlan.bookId !== currentId || splitBusy) return;
  const doi = prompt('Enter this book\'s DOI (Crossref or Thoth):');
  if (doi === null || !doi.trim()) return;
  if (!confirm('Replace the current chapter boundaries with publisher DOI metadata? You can still edit them afterward.')) return;

  const plan = splitPlan;
  splitBusy = true;
  message = 'Looking up publisher chapter metadata…';
  render();
  try {
    const metadata = await fetchDoiChapterMetadata(doi);
    const markers = mapChapterMetadataToMarkers(metadata.chapters, plan.pageLabels, plan.pageCount);
    if (currentId !== plan.bookId || splitPlan?.bookId !== plan.bookId) return;
    splitPlan = { ...plan, chapters: markers };
    message = 'Loaded ' + markers.filter(item =>
      !['Front matter', 'End matter', 'Unassigned pages'].includes(item.title)
    ).length + ' chapter ranges from ' + metadata.provider + '. Review the boundaries before downloading.';
  } catch (error) {
    message = error instanceof Error ? error.message : 'Could not load chapter metadata from this DOI.';
  } finally {
    splitBusy = false;
    render();
  }
}

function updateSplitChapter(index, field, value) {
  if (!splitPlan || splitPlan.bookId !== currentId) return;
  const chapters = splitPlan.chapters.map((chapter, itemIndex) => {
    if (itemIndex !== index) return chapter;
    return field === 'p'
      ? { ...chapter, p: Number(value) - 1 }
      : { ...chapter, title: String(value).trim() };
  });
  chapters.sort((a, b) => a.p - b.p);
  splitPlan = { ...splitPlan, chapters };
  render();
}

function addSplitBoundary() {
  if (!splitPlan || splitPlan.bookId !== currentId) return;
  const nextDefault = Math.min(
    splitPlan.pageCount,
    (splitPlan.chapters[splitPlan.chapters.length - 1]?.p ?? -1) + 2,
  );
  const rawPage = prompt('New chapter starts on which PDF page? (1-based)', String(nextDefault));
  if (rawPage === null) return;
  const page = Number(rawPage);
  if (!Number.isInteger(page) || page < 1 || page > splitPlan.pageCount) {
    message = 'Enter a page between 1 and ' + splitPlan.pageCount + '.';
    render();
    return;
  }
  const title = prompt('Chapter title', 'New chapter');
  if (title === null) return;
  splitPlan = {
    ...splitPlan,
    chapters: [...splitPlan.chapters, { p: page - 1, title: title.trim() || 'Chapter' }]
      .sort((a, b) => a.p - b.p)
  };
  message = 'Chapter boundary added. Review the page ranges before downloading.';
  render();
}

function removeSplitBoundary(index) {
  if (!splitPlan || splitPlan.bookId !== currentId || splitPlan.chapters.length <= 1) return;
  splitPlan = { ...splitPlan, chapters: splitPlan.chapters.filter((_, itemIndex) => itemIndex !== index) };
  render();
}

function redetectSplitBoundaries() {
  if (!currentId || !splitPlan || splitBusy) return;
  if (!confirm('Replace the chapter boundaries below with the PDF bookmarks and detected headings?')) return;
  const plan = splitPlan;
  const id = plan.bookId;
  splitBusy = true;
  message = 'Re-detecting PDF chapter boundaries…';
  render();
  (async () => {
    try {
      const file = await store.getFile(id);
      if (!file) throw new Error('The original PDF is not available in this browser.');
      const parsed = await readPdfPages(file.data, await loadPdfjs());
      const markers = detectChapterStarts(parsed.pages, parsed.outline);
      const ranges = buildChapterRanges(markers, parsed.pages.length, plan.bookTitle);
      splitPlan = {
        bookId: id,
        bookTitle: plan.bookTitle,
        pageCount: parsed.pages.length,
        pageLabels: parsed.pageLabels,
        chapters: ranges.map(range => ({ p: range.startPage, title: range.title }))
      };
      message = markers.length ? 'Chapter boundaries were detected again.' : 'No chapter headings were found; the whole book remains one range.';
    } catch (error) {
      message = error instanceof Error ? error.message : 'Could not re-detect chapter boundaries.';
    } finally {
      splitBusy = false;
      render();
    }
  })();
}

async function downloadSplitChapters() {
  if (!splitPlan || splitPlan.bookId !== currentId || splitBusy) return;
  const plan = splitPlan;
  let ranges;
  try {
    ranges = buildChapterRanges(plan.chapters, plan.pageCount, plan.bookTitle);
  } catch (error) {
    message = error instanceof Error ? error.message : 'The chapter boundaries are invalid.';
    render();
    return;
  }
  if (ranges.length === 1 && ranges[0].title === plan.bookTitle &&
      !confirm('No chapter boundaries are set. Download the complete book as one PDF?')) return;

  splitBusy = true;
  message = 'Preparing chapter PDFs on this device…';
  render();
  try {
    const file = await store.getFile(plan.bookId);
    if (!file) throw new Error('The original PDF is not available in this browser.');
    const result = await splitPdfToZip(file.data, plan.chapters, {
      bookTitle: plan.bookTitle,
      onProgress: (complete, total, range) => {
        message = 'Creating ' + range.title + ' (' + complete + '/' + total + ')…';
      }
    });
    downloadBlob(result.blob, safePdfFileName(plan.bookTitle) + '-chapters.zip');
    message = result.count + ' chapter PDFs are ready. The original book, notes and study progress were not changed.';
  } catch (error) {
    message = error instanceof Error ? error.message : 'Could not split this PDF.';
  } finally {
    splitBusy = false;
    render();
  }
}


async function prepareEpubChapterSplit() {
  if (!currentId || !store || splitBusy) return;
  const entry = state.books.find(book => book.id === currentId);
  if (!entry || entry.format !== 'epub') return;
  const id = currentId;
  const fallbackTitle = parseOutline(entry.outline).book.title || 'Untitled book';
  splitBusy = true;
  message = 'Reading EPUB contents and spine…';
  render();
  try {
    const file = await store.getFile(id);
    if (!file) throw new Error('The original EPUB is not available in this browser.');
    const detected = await inspectEpubSpine(file.data, { bookTitle: fallbackTitle });
    if (currentId !== id) return;
    epubSplitPlan = {
      bookId: id,
      bookTitle: detected.title || fallbackTitle,
      spineCount: detected.spineCount,
      chapters: detected.chapters,
      warnings: detected.warnings || [],
    };
    message = 'Found ' + detected.chapters.length + ' EPUB spine boundaries. Review them before exporting.';
  } catch (error) {
    message = error instanceof Error ? error.message : 'Could not inspect EPUB chapter boundaries.';
  } finally {
    splitBusy = false;
    render();
  }
}

function updateEpubSplitChapter(index, field, value) {
  if (!epubSplitPlan || epubSplitPlan.bookId !== currentId) return;
  const chapters = epubSplitPlan.chapters.map((chapter, itemIndex) => {
    if (itemIndex !== index) return chapter;
    return field === 'p'
      ? { ...chapter, p: Number(value) - 1 }
      : { ...chapter, title: String(value).trim() };
  }).sort((a, b) => a.p - b.p);
  epubSplitPlan = { ...epubSplitPlan, chapters };
  render();
}

function addEpubSplitBoundary() {
  if (!epubSplitPlan || epubSplitPlan.bookId !== currentId) return;
  const nextDefault = Math.min(epubSplitPlan.spineCount, (epubSplitPlan.chapters.at(-1)?.p ?? -1) + 2);
  const raw = prompt('New chapter starts at which EPUB spine item? (1-based)', String(nextDefault));
  if (raw === null) return;
  const item = Number(raw);
  if (!Number.isInteger(item) || item < 1 || item > epubSplitPlan.spineCount) {
    message = 'Enter a spine item between 1 and ' + epubSplitPlan.spineCount + '.';
    render();
    return;
  }
  const title = prompt('Chapter title', 'New chapter');
  if (title === null) return;
  epubSplitPlan = {
    ...epubSplitPlan,
    chapters: [...epubSplitPlan.chapters, { p: item - 1, title: title.trim() || 'Chapter' }]
      .sort((a, b) => a.p - b.p),
  };
  render();
}

function removeEpubSplitBoundary(index) {
  if (!epubSplitPlan || epubSplitPlan.bookId !== currentId || epubSplitPlan.chapters.length <= 1) return;
  epubSplitPlan = { ...epubSplitPlan, chapters: epubSplitPlan.chapters.filter((_, i) => i !== index) };
  render();
}

async function downloadEpubChapters() {
  if (!epubSplitPlan || epubSplitPlan.bookId !== currentId || splitBusy) return;
  const plan = epubSplitPlan;
  try { buildEpubSpineRanges(plan.chapters, plan.spineCount, plan.bookTitle); }
  catch (error) {
    message = error instanceof Error ? error.message : 'The EPUB chapter boundaries are invalid.';
    render();
    return;
  }
  splitBusy = true;
  message = 'Preparing chapter EPUBs on this device…';
  render();
  try {
    const file = await store.getFile(plan.bookId);
    if (!file) throw new Error('The original EPUB is not available in this browser.');
    const result = await splitEpubToZip(file.data, plan.chapters, {
      bookTitle: plan.bookTitle,
      onProgress: (complete, total, range) => {
        message = 'Creating ' + range.title + ' (' + complete + '/' + total + ')…';
      },
    });
    downloadBlob(result.blob, safePdfFileName(plan.bookTitle) + '-chapters.zip');
    message = result.count + ' chapter EPUBs are ready. The original book, reading position, notes and highlights were not changed.';
  } catch (error) {
    message = error instanceof Error ? error.message : 'Could not split this EPUB.';
  } finally {
    splitBusy = false;
    render();
  }
}

function epubChapterSplitPanel() {
  if (!epubSplitPlan || epubSplitPlan.bookId !== currentId) return '';
  let ranges = null;
  let rangeError = '';
  try { ranges = buildEpubSpineRanges(epubSplitPlan.chapters, epubSplitPlan.spineCount, epubSplitPlan.bookTitle); }
  catch (error) { rangeError = error instanceof Error ? error.message : 'Invalid EPUB chapter boundaries.'; }
  return h('section', { class: 'bt-split-panel' },
    h('div', { class: 'bt-split-heading' },
      h('div', {}, h('h3', {}, 'Split into chapter EPUBs'),
        h('p', {}, 'Review the contents-based spine boundaries. Each export keeps the EPUB resources and package structure. The original remains in your local library.')),
      h('button', { onclick: () => { epubSplitPlan = null; render(); }, disabled: splitBusy }, 'Close')),
    h('p', { class: 'bt-split-meta' }, epubSplitPlan.spineCount + ' EPUB spine items · ' + epubSplitPlan.chapters.length + ' chapter starts'),
    epubSplitPlan.warnings.map(warning => h('p', { class: 'bt-split-error' }, warning)),
    h('div', { class: 'bt-split-rows' }, epubSplitPlan.chapters.map((chapter, index) =>
      h('div', { class: 'bt-split-row' },
        h('label', {}, h('span', {}, 'Chapter title'),
          h('input', { type: 'text', maxlength: '100', value: chapter.title,
            onchange: event => updateEpubSplitChapter(index, 'title', event.target.value) })),
        h('label', {}, h('span', {}, 'Starts at spine item'),
          h('input', { type: 'number', min: '1', max: String(epubSplitPlan.spineCount), value: String(chapter.p + 1),
            onchange: event => updateEpubSplitChapter(index, 'p', event.target.value) })),
        h('button', { class: 'bt-danger', onclick: () => removeEpubSplitBoundary(index),
          disabled: splitBusy || epubSplitPlan.chapters.length <= 1 }, 'Remove')))),
    rangeError ? h('p', { class: 'bt-split-error' }, rangeError) :
      h('ol', { class: 'bt-split-ranges' }, ranges.map(range =>
        h('li', {}, h('strong', {}, range.title),
          h('span', {}, 'Spine items ' + (range.start + 1) + '–' + (range.end + 1) + ' · ' + range.itemCount + ' documents')))),
    h('div', { class: 'bt-actions' },
      h('button', { onclick: addEpubSplitBoundary, disabled: splitBusy }, 'Add chapter start'),
      h('button', { class: 'lc-primary', onclick: () => void downloadEpubChapters(),
        disabled: splitBusy || Boolean(rangeError) }, splitBusy ? 'Preparing…' : 'Download chapter EPUBs (ZIP)')));
}

function chapterSplitPanel() {
  if (!splitPlan || splitPlan.bookId !== currentId) return '';
  let ranges = null;
  let rangeError = '';
  try {
    ranges = buildChapterRanges(splitPlan.chapters, splitPlan.pageCount, splitPlan.bookTitle);
  } catch (error) {
    rangeError = error instanceof Error ? error.message : 'Invalid chapter ranges.';
  }

  return h('section', { class: 'bt-split-panel' },
    h('div', { class: 'bt-split-heading' },
      h('div', {},
        h('h3', {}, 'Split into chapter PDFs'),
        h('p', {}, 'Review page boundaries before exporting. The original PDF remains in your local library.')),
      h('button', { onclick: () => { splitPlan = null; render(); }, disabled: splitBusy }, 'Close')),
    h('p', { class: 'bt-split-meta' }, splitPlan.pageCount + ' PDF pages · ' + splitPlan.chapters.length + ' chapter starts'),
    h('div', { class: 'bt-split-rows' }, splitPlan.chapters.map((chapter, index) =>
      h('div', { class: 'bt-split-row' },
        h('label', {}, h('span', {}, 'Chapter title'),
          h('input', {
            type: 'text', maxlength: '100', value: chapter.title,
            onchange: event => updateSplitChapter(index, 'title', event.target.value)
          })),
        h('label', {}, h('span', {}, 'Starts on PDF page'),
          h('input', {
            type: 'number', min: '1', max: String(splitPlan.pageCount), value: String(chapter.p + 1),
            onchange: event => updateSplitChapter(index, 'p', event.target.value)
          }),
          splitPlan.pageLabels?.[chapter.p] &&
          splitPlan.pageLabels[chapter.p] !== String(chapter.p + 1)
            ? h('small', { class: 'bt-page-label' }, 'Printed page label: ' + splitPlan.pageLabels[chapter.p])
            : ''),
        h('button', {
          class: 'bt-danger', onclick: () => removeSplitBoundary(index),
          disabled: splitBusy || splitPlan.chapters.length <= 1
        }, 'Remove')))),
    rangeError ? h('p', { class: 'bt-split-error' }, rangeError) :
      h('ol', { class: 'bt-split-ranges' }, ranges.map(range =>
        h('li', {}, h('strong', {}, range.title),
          h('span', {}, 'PDF pages ' + (range.startPage + 1) + '–' + (range.endPage + 1) +
            (splitPlan.pageLabels?.[range.startPage] && splitPlan.pageLabels?.[range.endPage] &&
              (splitPlan.pageLabels[range.startPage] !== String(range.startPage + 1) ||
               splitPlan.pageLabels[range.endPage] !== String(range.endPage + 1))
              ? ' · printed pages ' + splitPlan.pageLabels[range.startPage] + '–' + splitPlan.pageLabels[range.endPage]
              : '') + ' · ' + range.pageCount + ' pages')))),
    h('div', { class: 'bt-actions' },
      h('button', { onclick: addSplitBoundary, disabled: splitBusy }, 'Add chapter start'),
      h('button', { onclick: () => void loadChapterMetadataFromDoi(), disabled: splitBusy }, 'Load chapters from DOI'),
      h('button', { onclick: redetectSplitBoundaries, disabled: splitBusy }, 'Detect again'),
      h('button', {
        class: 'lc-primary', onclick: () => void downloadSplitChapters(), disabled: splitBusy || Boolean(rangeError)
      }, splitBusy ? 'Preparing…' : 'Download chapter PDFs (ZIP)')));
}

function bookView() {
  const entry = state.books.find(b => b.id === currentId);
  if (!entry) return '';
  const { book } = parseOutline(entry.outline);
  const done = state.done[currentId] || {};
  const stats = summarize(book, done);
  const next = nextUp(book, done);
  const readingPosition = state.reading?.[currentId];

  return h('section', { class: 'bt-book' },
    h('div', { class: 'bt-summary' },
      h('h2', {}, book.title),
      h('div', { class: 'bt-total' }, bar(stats.done, stats.total), h('span', {}, count(stats.done, stats.total))),
      h('p', { class: 'bt-next' }, next
        ? `Next: ${next.chapter} › ${next.section} › ${next.label}`
        : 'Everything in this book is done.'),
      readingPosition ? h('p', { class: 'bt-reading-position' }, readingPosition.format === 'epub'
        ? `Last read: ${Math.round((readingPosition.percentage || 0) * 100)}% through the EPUB`
        : `Last read: page ${readingPosition.page}`) : '',
      h('div', { class: 'bt-actions' },
        h('label', {}, h('input', {
          type: 'checkbox', checked: hideDone,
          onchange: e => { hideDone = e.target.checked; render(); }
        }), ' Hide done problems'),
        h('button', { onclick: openReader }, readingPosition ? 'Continue reading' : 'Read'),
        h('button', { onclick: () => { mode = 'edit'; message = ''; render(); } }, 'Edit outline'),
        entry.format === 'epub'
          ? h('button', { onclick: prepareEpubChapterSplit, disabled: !store || splitBusy }, 'Split chapters into EPUBs')
          : h('button', { onclick: prepareChapterSplit, disabled: !store || splitBusy }, 'Split chapters into PDFs'))),
    splitPlan && splitPlan.bookId === currentId ? chapterSplitPanel() : '',
    epubSplitPlan && epubSplitPlan.bookId === currentId ? epubChapterSplitPanel() : '',
    book.chapters.map((chapter, ci) => chapterView(chapter, stats.chapters[ci], done)));
}

function chapterView(chapter, cStats, done) {
  const details = h('details', { class: 'bt-chapter', open: cStats.done < cStats.total },
    h('summary', {}, h('span', { class: 'bt-title' }, chapter.title),
      bar(cStats.done, cStats.total), h('span', { class: 'bt-count' }, count(cStats.done, cStats.total))),
    chapter.sections.map((section, si) => sectionView(chapter, section, cStats.sections[si], done)));
  return details;
}

function sectionView(chapter, section, sStats, done) {
  const keys = sectionKeys(chapter, section);
  const labels = hideDone ? section.problems.filter(p => !done[itemKey(chapter.title, section.title, p)]) : section.problems;
  return h('div', { class: 'bt-section' },
    h('div', { class: 'bt-section-head' },
      h('strong', {}, section.title),
      h('span', { class: 'bt-count' }, count(sStats.done, sStats.total)),
      h('button', { onclick: () => mark(keys, true) }, 'All'),
      h('button', { onclick: () => mark(keys, false) }, 'None')),
    h('div', { class: 'bt-chips' }, labels.map(label => {
      const key = itemKey(chapter.title, section.title, label);
      const isDone = !!done[key];
      const chip = h('button', {
        class: 'bt-chip' + (isDone ? ' is-done' : ''),
        'data-key': key,
        'aria-pressed': String(isDone),
        onclick: () => mark([key], !isDone)
      }, label);
      const linked = notes.filter(n => n.problemKey === key).sort((a, b) => a.page - b.page || a.y - b.y);
      if (!linked.length) return h('span', { class: 'bt-chip-wrap' }, chip);
      const snippets = linked.map(n => `${n.anchor?.type === 'epub-cfi' ? 'section' : 'p'}. ${n.page}: ${(n.text || n.anchor?.quote || '(empty note)').replace(/\s+/g, ' ').slice(0, 80)}`).join('\n');
      return h('span', { class: 'bt-chip-wrap' }, chip,
        h('button', {
          class: 'bt-badge', title: snippets, 'aria-label': `${linked.length} note(s) on problem ${label}`,
          onclick: () => openReader(linked[0].anchor?.type === 'epub-cfi'
            ? { cfi: linked[0].anchor.cfiRange || linked[0].anchor.cfi, href: linked[0].anchor.href, noteId: linked[0].id }
            : { page: linked[0].page, noteId: linked[0].id })
        }, String(linked.length)));
    })));
}

function mark(keys, value) {
  const nextState = { ...state, done: { ...state.done, [currentId]: setMany(state.done[currentId] || {}, keys, value) } };
  if (!save(nextState)) { render(); return; }
  state = nextState;
  render();
}

// ---- reading ----

function problemsOf(bookId) {
  const entry = state.books.find(b => b.id === bookId);
  if (!entry) return [];
  const { book } = parseOutline(entry.outline);
  return book.chapters.flatMap(chapter => chapter.sections.flatMap(section =>
    section.problems.map(label => ({
      key: itemKey(chapter.title, section.title, label),
      label: `${chapter.title} › ${section.title} › ${label}`
    }))));
}

async function openReader(target) {
  if (!target || target instanceof Event) target = null;
  if (!store) { message = storeProblem || 'Reading needs browser storage, which is blocked here.'; render(); return; }
  let stored;
  try {
    stored = await store.getFile(currentId);
  } catch {
    message = 'Could not read this book from browser storage. The file has not been changed; retry after storage is available.';
    render();
    return;
  }
  if (stored) { await showReader(target, stored); return; }

  // A book added from a typed outline has no source file yet: ask for it once.
  const input = h('input', { type: 'file', accept: 'application/pdf,.pdf,application/epub+zip,.epub', hidden: true });
  input.addEventListener('change', async () => {
    const file = input.files[0];
    if (!file) return;
    try {
      const format = file.type === EPUB_MIME || /\.epub$/i.test(file.name) ? 'epub' : 'pdf';
      const data = await file.arrayBuffer();
      const parsed = format === 'epub'
        ? await inspectEpub(data, file.name)
        : await readPdfPages(data, await loadPdfjs());
      const fileRecord = {
        fingerprint: parsed.fingerprint, name: file.name, data,
        type: format === 'epub' ? EPUB_MIME : 'application/pdf', format
      };
      await store.putFile(currentId, fileRecord);
      const next = {
        ...state,
        books: state.books.map(book => book.id === currentId ? { ...book, format } : book)
      };
      if (!save(next)) { render(); return; }
      state = next;
      await showReader(target, fileRecord);
    } catch (error) {
      message = error?.code === 'epub-empty' || error?.code === 'epub-invalid'
        ? (error.message || 'That file could not be read as an EPUB.')
        : 'That file could not be read as a PDF or EPUB.';
      render();
    }
  });
  input.click();
}

async function showReader(target, storedFile) {
  const entry = state.books.find(b => b.id === currentId);
  mode = 'read';
  message = '';
  const host = h('div', {});
  const back = () => { viewer?.destroy(); viewer = null; mode = 'book'; notesFor = null; render(); };
  document.getElementById('app').replaceChildren(
    h('header', { class: 'bt-head' },
      h('h1', { class: 'lc-reader-title' }, entry ? (parseOutline(entry.outline).book.title || 'Lectern') : 'Lectern'),
      h('div', { class: 'bt-actions' }, h('button', { onclick: back }, '← Back to problems'))),
    host);
  try {
    const file = storedFile || await store.getFile(currentId);
    const isEpub = file?.type === EPUB_MIME || file?.format === 'epub' || /\.epub$/i.test(file?.name || '') ||
      (!file?.type && !file?.format && entry?.format === 'epub');
    const savePosition = position => {
      const nextState = setReadingPosition(state, currentId, position);
      if (nextState === state) return true;
      if (!save(nextState)) return false;
      state = nextState;
      return true;
    };
    const viewerOptions = {
      bookId: currentId, file, store,
      getProblems: () => problemsOf(currentId),
      getReadingPosition: () => state.reading?.[currentId],
      saveReadingPosition: savePosition
    };
    if (isEpub) {
      viewer = await openEpubViewer(host, viewerOptions);
      if (target) await viewer.goTo(target);
    } else {
      viewer = await openViewer(host, {
        ...viewerOptions,
        pdfjs: await loadPdfjs(),
        onExportAnnotatedPdf: async ({ sourceBytes, annotations, pageViewports }) => {
          if (!sourceBytes) throw new Error('The original PDF is not available in this browser.');
          const pdfLib = await loadPdfLib();
          const bytes = await buildAnnotatedPdf({ sourceBytes, annotations, pageViewports, pdfLib });
          const title = entry ? (parseOutline(entry.outline).book.title || 'Lectern') : 'Lectern';
          downloadBlob(new Blob([bytes], { type: 'application/pdf' }), safePdfFileName(title, 'Lectern') + ' - annotated.pdf');
        }
      });
      if (target) viewer.goTo(target.page, target.noteId);
    }
  } catch (error) {
    mode = 'book';
    message = error.message || (entry?.format === 'epub' ? 'This EPUB cannot be opened.' : 'This PDF cannot be opened.');
    render();
  }
}


const readHints = () => { try { return JSON.parse(localStorage.getItem(HINTS_KEY)) || {}; } catch { return {}; } };
function hintedBook(fingerprint) {
  const id = readHints()[fingerprint];
  return id && state.books.some(b => b.id === id) ? id : null;
}

function toBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1] || '');
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}
const fromBase64 = (b64, type) => new Blob([Uint8Array.from(atob(b64), c => c.charCodeAt(0))], { type });

async function exportData() {
  if (!store) {
    message = storeProblem || 'Browser storage is unavailable. A complete library backup cannot be created yet.';
    render();
    return;
  }
  const annotations = [];
  const fingerprints = {};
  const attachments = [];
  const files = [];
  let binaryBytes = 0;
  try {
    for (const book of state.books) {
      const list = await store.listAnnotations(book.id);
      annotations.push(...list);
      const file = await store.getFile(book.id);
      if (file) {
        const fileBytes = file.data?.byteLength ?? file.data?.size ?? 0;
        if (fileBytes > 25 * 1024 * 1024) {
          throw Object.assign(new Error('A book file exceeds the 25 MB per-file backup limit.'), { code: 'too-large' });
        }
        binaryBytes += fileBytes;
        if (binaryBytes > 50 * 1024 * 1024) {
          throw Object.assign(new Error('The combined book files and attachments exceed the 50 MB backup limit.'), { code: 'too-large' });
        }
        fingerprints[book.id] = file.fingerprint;
        const type = file.type || (file.format === 'epub' ? EPUB_MIME : 'application/pdf');
        const record = {
          bookId: book.id,
          name: file.name || (type === EPUB_MIME ? 'book.epub' : 'book.pdf'),
          type,
          fingerprint: file.fingerprint || '',
          dataBase64: await toBase64(new Blob([file.data], { type })),
        };
        if (file.format === 'epub' || type === EPUB_MIME) record.format = 'epub';
        files.push(record);
      }
      if (includeAttachments) {
        for (const note of list) {
          for (const attachment of await store.listAttachments(note.id)) {
            if (attachment.blob.size > 25 * 1024 * 1024) {
              throw Object.assign(new Error('An attachment exceeds the 25 MB per-file backup limit.'), { code: 'too-large' });
            }
            binaryBytes += attachment.blob.size;
            if (binaryBytes > 50 * 1024 * 1024) {
              throw Object.assign(new Error('The combined book files and attachments exceed the 50 MB backup limit.'), { code: 'too-large' });
            }
            attachments.push({
              id: attachment.id,
              annotationId: attachment.annotationId,
              name: attachment.name,
              type: attachment.type || '',
              dataBase64: await toBase64(attachment.blob),
            });
          }
        }
      }
    }
  } catch (error) {
    message = error.code === 'too-large'
      ? (error.message || 'The library exceeds the safe backup size. Remove or export fewer large files, then retry.')
      : 'Could not read all saved books and notes. No partial backup was downloaded; retry when browser storage is available.';
    render();
    return;
  }
  try {
    const backup = buildBackup(state, annotations, fingerprints, attachments, files);
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const objectUrl = URL.createObjectURL(blob);
    const link = h('a', { href: objectUrl, download: 'lectern-backup.json' });
    link.hidden = true;
    document.body.append(link);
    link.click();
    link.remove();
    // Keep the object URL alive long enough for the browser to finish the download.
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 60_000);
    message = 'Backup downloaded. It contains your Lectern problem lists, ticks, notes and stored PDF/EPUB files' +
      (includeAttachments ? ' plus the selected note attachments' : '') + '; the backup may be large.';
  } catch (error) {
    message = error.code === 'too-large'
      ? (error.message || 'The library exceeds the safe backup size.')
      : 'Could not create the Lectern backup file. Your saved library has not been changed; retry after checking browser storage.';
  }
  render();
}


async function exportAnnotations(kind) {
  if (!store) {
    message = storeProblem || 'Browser storage is unavailable. Saved annotations cannot be exported yet.';
    render();
    return;
  }
  const annotationKind = kind === 'notes' ? 'note' : 'highlight';
  const annotations = [];
  const attachments = [];
  try {
    for (const book of state.books) {
      const saved = (await store.listAnnotations(book.id)).filter(item => item.kind === annotationKind);
      annotations.push(...saved);
      if (kind === 'notes' && includeAttachments) {
        for (const note of saved) {
          for (const attachment of await store.listAttachments(note.id)) {
            attachments.push({
              id: attachment.id,
              annotationId: attachment.annotationId,
              name: attachment.name,
              type: attachment.type || '',
              dataBase64: await toBase64(attachment.blob),
            });
          }
        }
      }
    }
  } catch {
    message = 'Could not read all saved ' + kind + '. No partial export was downloaded; retry when browser storage is available.';
    render();
    return;
  }

  try {
    const data = kind === 'notes'
      ? buildNotesExport(state.books, annotations, attachments)
      : buildHighlightsExport(state.books, annotations);
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const objectUrl = URL.createObjectURL(blob);
    const link = h('a', { href: objectUrl, download: 'lectern-' + kind + '.json' });
    link.hidden = true;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 60_000);
    message = annotations.length + ' ' + kind + ' exported to lectern-' + kind + '.json' +
      (kind === 'notes' && includeAttachments ? ' with ' + attachments.length + ' attached file(s).' : '.');
  } catch {
    message = 'Could not create the ' + kind + ' export. Your saved library has not been changed; retry after checking browser storage.';
  }
  render();
}

async function importAnnotations(event) {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;
  if (!store) {
    message = storeProblem || 'Browser storage is unavailable. No annotations were imported; retry when storage is available.';
    render();
    return;
  }
  if (file.size > MAX_BACKUP_JSON_BYTES) {
    message = 'That annotation export is larger than Lectern’s safe import limit. No data was changed.';
    render();
    return;
  }

  let imported;
  try {
    const raw = JSON.parse(await file.text());
    imported = readAnnotationExport(raw, state.books, raw?.kind);
    if (!imported.annotations.length) throw new Error('No matching annotations');
  } catch {
    message = 'That file is not a valid notes or highlights export for books in this Lectern library. No data was changed.';
    render();
    return;
  }

  const kindLabel = imported.annotations[0].kind === 'note' ? 'notes' : 'highlights';
  if (!window.confirm('Add or update ' + imported.annotations.length + ' ' + kindLabel + ' in this library? Problem ticks, reading positions and original PDFs will not be changed.')) {
    render();
    return;
  }

  try {
    const result = await store.importAnnotations({
      annotations: imported.annotations,
      attachments: imported.attachments.map(attachment => ({
        id: attachment.id,
        annotationId: attachment.annotationId,
        name: attachment.name,
        type: attachment.type,
        blob: fromBase64(attachment.dataBase64, attachment.type),
      })),
    });
    const skipped = imported.skippedAttachments + result.attachmentsSkipped;
    message = result.annotationsSaved + ' ' + kindLabel + ' added or updated.' +
      (result.attachmentsSaved ? ' ' + result.attachmentsSaved + ' note attachment(s) restored.' : '') +
      (skipped ? ' ' + skipped + ' attachment(s) skipped.' : '') +
      ' Your problem ticks, reading positions and PDFs were not changed.';
  } catch {
    message = 'The import could not be completed because browser storage failed. No imported annotations or attachments were committed; keep the export file and retry.';
  }
  notesFor = null;
  render();
}

async function importData(event) {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;

  let imported;
  let files;
  let attachments;
  try {
    if (file.size > MAX_BACKUP_JSON_BYTES) {
      throw Object.assign(new Error('This backup file exceeds the safe 69 MB import limit.'), { code: 'too-large' });
    }
    imported = readBackup(JSON.parse(await file.text()));
    if (!imported.state.books.length) throw new Error('empty');
    // Decode every binary payload before touching either storage system.
    files = imported.files.map(item => ({
      bookId: item.bookId,
      fingerprint: item.fingerprint,
      name: item.name,
      type: item.type || 'application/pdf',
      format: item.format || (item.type === EPUB_MIME ? 'epub' : 'pdf'),
      data: Uint8Array.from(atob(item.dataBase64), char => char.charCodeAt(0)).buffer,
    }));
    for (const item of files) {
      const book = imported.state.books.find(entry => entry.id === item.bookId);
      if (book && !book.format && item.format === 'epub') book.format = 'epub';
    }
    attachments = imported.attachments.map(attachment => ({
      id: attachment.id,
      annotationId: attachment.annotationId,
      name: attachment.name,
      type: attachment.type,
      blob: fromBase64(attachment.dataBase64, attachment.type),
    }));
  } catch (error) {
    message = error.code === 'too-large'
      ? (error.message || 'This backup exceeds Lectern safe size limits.')
      : 'That file is not a valid Lectern backup.';
    render();
    return;
  }

  if (!store) {
    message = storeProblem || 'Browser storage is unavailable. No part of this backup was imported; retry when storage is available.';
    render();
    return;
  }
  const preserveExistingFiles = !imported.filesIncluded;
  const confirmation = preserveExistingFiles
    ? 'This older backup has no original book files. Importing replaces its problem lists, ticks, notes and attachments, while keeping existing files only for books retained in the backup. Continue?'
    : 'Importing replaces the complete Lectern library on this device, including PDF/EPUB files, notes, attachments and problem progress. Continue?';
  if (state.books.length && !window.confirm(confirmation)) {
    render();
    return;
  }

  // Save the old localStorage value so a failed IndexedDB transaction cannot leave
  // the problem tracker pointing at a library that was not actually restored.
  let previousRaw;
  try {
    previousRaw = localStorage.getItem(STORAGE_KEY);
  } catch {
    message = 'Saved Lectern progress cannot be read, so the backup import is paused.';
    render();
    return;
  }
  const previousReadBlocked = storageReadBlocked;
  if (!save(imported.state, { allowUnreadableReplacement: true })) {
    render();
    return;
  }

  try {
    await store.replaceLibrary({
      files,
      annotations: imported.annotations,
      attachments,
      preserveExistingFiles,
      keepFileBookIds: preserveExistingFiles ? imported.state.books.map(book => book.id) : [],
    });
  } catch {
    try {
      if (previousRaw === null) localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, previousRaw);
      storageReadBlocked = previousReadBlocked;
      message = 'The browser could not restore the complete backup. The previous library was preserved; no book files, notes or attachments were partially replaced.';
    } catch {
      message = 'The browser could not finish restoring the backup or restore the previous problem list. Keep this tab open and retain the backup file before continuing.';
    }
    render();
    return;
  }

  state = imported.state;
  currentId = state.books[0].id;
  mode = 'book';
  message = preserveExistingFiles
    ? 'Older backup restored. Existing book files for retained books were preserved; files for books removed by the backup were discarded.'
    : '';
  notesFor = null;
  try {
    localStorage.setItem(HINTS_KEY, JSON.stringify(Object.fromEntries(
      Object.entries(imported.fingerprints).map(([id, fp]) => [fp, id])
    )));
  } catch {
    // Fingerprint hints are optional; the original PDF can still be re-imported manually.
  }
  render();
}
render();
