// Lectern overlay: draws and edits the highlights and markers on one page of the reading view.
//
// Everything is positioned in percentages of the page, so zooming or resizing the window
// needs no recalculation: an annotation stays on the same words.
import {
  COLORS, COLOR_HEX, createHighlight, createMarker, createNote, updateAnnotation,
  annotationsForPage, rectsFromSelection, describeProblemLink, MAX_ATTACHMENT_BYTES, openKind
} from './annotations.mjs';
import { loadAttachmentsForViewer } from './viewer-storage.mjs';

function el(tag, className, ...kids) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  for (const kid of kids) node.append(kid);
  return node;
}

const pct = v => `${(v * 100).toFixed(4)}%`;

export function swatch(colorName, onPick) {
  const b = el('button', 'lc-swatch');
  b.type = 'button';
  b.dataset.color = colorName;
  b.title = colorName;
  b.setAttribute('aria-label', `${colorName} highlight`);
  b.style.background = COLOR_HEX[colorName];
  b.addEventListener('mousedown', e => e.preventDefault());   // keep the text selection
  b.addEventListener('click', onPick);
  return b;
}

// ctx: { page, bookId, api }
//   api = { list(), put(annotation), remove(id), tool(), finishTool() }  (put/remove redraw the page)
export function mountOverlay(pageEl, ctx) {
  const layer = pageEl.querySelector('.lc-overlay');
  let popover = null;
  const urls = new Set();      // object URLs for thumbnails; revoked on redraw and close
  const makeUrl = blob => { const u = URL.createObjectURL(blob); urls.add(u); return u; };
  const revokeUrls = () => { for (const u of urls) URL.revokeObjectURL(u); urls.clear(); };

  function closePopover() {
    popover?.remove();
    popover = null;
    document.removeEventListener('mousedown', onOutside, true);
    document.removeEventListener('keydown', onKey, true);
  }
  const onOutside = e => { if (popover && !popover.contains(e.target)) closePopover(); };
  const onKey = e => { if (e.key === 'Escape') closePopover(); };

  function openPopover(annotation) {
    closePopover();
    popover = el('div', 'lc-popover');
    const anchorX = Math.min(annotation.x, 0.65);
    const anchorY = annotation.kind === 'marker' ? annotation.y + 0.01 : annotation.y + annotation.h + 0.005;
    popover.style.left = pct(anchorX);
    popover.style.top = pct(Math.min(anchorY, 0.9));

    if (annotation.kind === 'highlight') {
      const row = el('div', 'lc-swatches');
      for (const name of COLORS) {
        row.append(swatch(name, () => { closePopover(); ctx.api.put(updateAnnotation(annotation, { color: name })); }));
      }
      popover.append(row);
    } else {
      const input = el('input', 'lc-label');
      input.type = 'text';
      input.placeholder = 'Label (optional)';
      input.value = annotation.label;
      input.maxLength = 80;
      const saveLabel = () => {
        if (input.value !== annotation.label) ctx.api.put(updateAnnotation(annotation, { label: input.value.trim() }));
      };
      input.addEventListener('keydown', e => { if (e.key === 'Enter') { saveLabel(); closePopover(); } });
      input.addEventListener('blur', saveLabel);
      popover.append(input);
    }
    const del = el('button', 'lc-popover-delete', 'Delete');
    del.type = 'button';
    del.dataset.action = 'delete';
    del.addEventListener('click', () => { closePopover(); ctx.api.remove(annotation.id); });
    popover.append(del);

    layer.append(popover);
    document.addEventListener('mousedown', onOutside, true);
    document.addEventListener('keydown', onKey, true);
  }

  // ---- note blocks ----
  const latest = id => ctx.api.list().find(a => a.id === id);

  function drawNote(a) {
    const box = el('div', 'lc-note' + (a.collapsed ? ' is-collapsed' : ''));
    box.dataset.id = a.id;
    box.dataset.color = a.color;
    box.style.cssText = `left:${pct(a.x)};top:${pct(a.y)};width:${pct(a.w)};height:${pct(a.h)};--note:${COLOR_HEX[a.color]}`;
    box.title = a.collapsed ? 'Click to open this note' : '';

    const text = el('textarea', 'lc-note-text');
    text.value = a.text;
    text.placeholder = 'Write here…';
    text.setAttribute('aria-label', 'Note text');

    // Always saves on top of the newest copy, so quiet text saves and other edits never undo each other.
    const change = (patch, redraw = true) => {
      const now = latest(a.id);
      if (!now) return;
      return ctx.api.put(updateAnnotation(now, { text: text.value, ...patch }), { redraw });
    };

    let timer = 0;
    text.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => change({}, false), 400); });
    text.addEventListener('blur', () => { clearTimeout(timer); if (latest(a.id) && latest(a.id).text !== text.value) change({}, false); });

    const bar = el('div', 'lc-note-bar');
    bar.title = 'Drag to move';
    const dots = el('span', 'lc-swatches');
    for (const name of COLORS) dots.append(swatch(name, () => change({ color: name })));

    const collapse = el('button', 'lc-note-collapse', '–');
    collapse.type = 'button';
    collapse.title = 'Fold this note into a small tab';
    collapse.addEventListener('click', () => change({ collapsed: true }));
    const del = el('button', 'lc-note-delete', '×');
    del.type = 'button';
    del.title = 'Delete this note';
    del.addEventListener('click', () => {
      if (text.value.trim() && !window.confirm('Delete this note and its text?')) return;
      clearTimeout(timer);
      ctx.api.remove(a.id);
    });

    // Problem link: "No problem", every problem of the book, or a notice if the problem left the outline.
    const problems = ctx.api.problems();
    const keys = new Set(problems.map(p => p.key));
    const link = el('select', 'lc-note-link');
    link.setAttribute('aria-label', 'Linked problem');
    link.append(new Option('No problem', ''));
    const info = describeProblemLink(a, keys);
    if (a.problemKey && !keys.has(a.problemKey)) link.append(new Option(info.label, a.problemKey));
    for (const p of problems) link.append(new Option(p.label, p.key));
    link.value = a.problemKey || '';
    link.addEventListener('change', () => change({ problemKey: link.value || null }, false));


    // ---- attachments ----
    const files = el('div', 'lc-note-files');
    const error = el('div', 'lc-note-error');
    error.setAttribute('role', 'status');
    error.setAttribute('aria-live', 'polite');
    error.hidden = true;
    const input = el('input', 'lc-note-file');
    input.type = 'file';
    input.multiple = true;
    input.hidden = true;
    const attach = el('button', 'lc-note-attach', '📎');
    attach.type = 'button';
    attach.title = 'Attach files (or paste a screenshot into the note)';
    attach.addEventListener('click', () => input.click());

    const enlarge = url => {
      const box = el('div', 'lc-lightbox');
      const img = el('img');
      img.src = url;
      box.append(img);
      box.addEventListener('click', () => box.remove());
      document.body.append(box);
    };

    async function showFiles() {
      const result = await loadAttachmentsForViewer(ctx.api.attachments, a.id);
      if (!box.isConnected) return;
      files.replaceChildren();
      if (result.failed) {
        error.textContent = 'Attachments could not be loaded. They have not been deleted; reopen this note after browser storage is available.';
        error.hidden = false;
        return;
      }
      error.hidden = true;
      for (const f of result.attachments) {
        const row = el('span', 'lc-att');
        row.dataset.id = f.id;
        if (f.type && f.type.startsWith('image/')) {
          const img = el('img', 'lc-att-thumb');
          img.src = makeUrl(f.blob);
          img.alt = f.name;
          img.title = f.name;
          img.addEventListener('click', () => enlarge(img.src));
          row.append(img);
        }
        row.append(el('span', 'lc-att-name', f.name));
        const open = el('button', 'lc-att-btn', 'Open');
        open.type = 'button'; open.dataset.action = 'open';
        open.addEventListener('click', () => {
          if (openKind(f.type) === 'view') {
            const url = URL.createObjectURL(new Blob([f.blob], { type: f.type.toLowerCase() }));
            window.open(url, '_blank', 'noopener');
            setTimeout(() => URL.revokeObjectURL(url), 60000);
          } else {
            const url = URL.createObjectURL(new Blob([f.blob], { type: 'application/octet-stream' }));
            const link = el('a');
            link.href = url;
            link.download = f.name;
            link.click();
            setTimeout(() => URL.revokeObjectURL(url), 60000);
          }
        });
        const rm = el('button', 'lc-att-btn', 'Remove');
        rm.type = 'button'; rm.dataset.action = 'remove';
        rm.addEventListener('click', async () => {
          try { await ctx.api.attachments.remove(f.id); } catch {
            error.textContent = 'Could not remove this attachment from the device.';
            error.hidden = false;
            return;
          }
          const now = latest(a.id);
          if (now) change({ attachmentIds: now.attachmentIds.filter(id => id !== f.id) }, false);
          showFiles();
        });
        row.append(open, rm);
        files.append(row);
      }
    }

    async function addFiles(fileList) {
      error.hidden = true;
      for (const file of fileList) {
        if (file.size > MAX_ATTACHMENT_BYTES) { error.textContent = `${file.name}: Too large (limit 25 MB)`; error.hidden = false; continue; }
        try {
          const id = await ctx.api.attachments.add(a.id, file);
          const now = latest(a.id);
          if (now) await change({ attachmentIds: [...now.attachmentIds, id] }, false);
        } catch (e) {
          error.textContent = `${file.name}: ${e.code === 'too-large' ? 'Too large (limit 25 MB)' : 'Could not save this file'}`;
          error.hidden = false;
        }
      }
      showFiles();
    }
    input.addEventListener('change', () => { addFiles([...input.files]); input.value = ''; });
    text.addEventListener('paste', e => {
      const pasted = [...(e.clipboardData?.files || [])];
      if (!pasted.length) return;
      e.preventDefault();
      addFiles(pasted.map((f, i) => f.name ? f : new File([f], `pasted-${Date.now()}-${i}.png`, { type: f.type })));
    });

    bar.append(dots, attach, collapse, del);

    const grip = el('span', 'lc-note-resize');
    grip.title = 'Drag to resize';

    box.append(bar, link, files, error, text, input, grip);
    showFiles();
    box.addEventListener('click', e => {
      e.stopPropagation();
      if (a.collapsed) change({ collapsed: false });
    });

    // Dragging: the box follows the pointer in page fractions; the final spot is saved once.
    function track(handle, apply) {
      handle.addEventListener('pointerdown', e => {
        if (e.button !== 0 || e.target.closest('button, .lc-swatch') ) return;
        e.preventDefault();
        e.stopPropagation();
        const page = pageEl.getBoundingClientRect();
        const start = { x: e.clientX, y: e.clientY, a: latest(a.id) };
        handle.setPointerCapture(e.pointerId);
        let patch = null;
        const move = ev => {
          patch = apply(start.a, (ev.clientX - start.x) / page.width, (ev.clientY - start.y) / page.height);
          const next = updateAnnotation(start.a, patch);
          box.style.left = pct(next.x); box.style.top = pct(next.y);
          box.style.width = pct(next.w); box.style.height = pct(next.h);
        };
        const up = () => {
          handle.removeEventListener('pointermove', move);
          handle.removeEventListener('pointerup', up);
          handle.removeEventListener('pointercancel', up);
          if (patch) change(patch);
        };
        handle.addEventListener('pointermove', move);
        handle.addEventListener('pointerup', up);
        handle.addEventListener('pointercancel', up);
      });
    }
    track(bar, (n, dx, dy) => ({ x: n.x + dx, y: n.y + dy }));
    track(grip, (n, dx, dy) => ({ w: n.w + dx, h: n.h + dy }));
    return box;
  }

  function render() {
    closePopover();
    revokeUrls();
    layer.replaceChildren();
    for (const a of annotationsForPage(ctx.api.list(), ctx.page)) {
      if (a.kind === 'highlight') {
        for (const r of a.rects) {
          const box = el('div', 'lc-hl');
          box.dataset.id = a.id;
          box.dataset.color = a.color;
          box.style.cssText = `left:${pct(r.x)};top:${pct(r.y)};width:${pct(r.w)};height:${pct(r.h)};background:${COLOR_HEX[a.color]}`;
          layer.append(box);
        }
      } else if (a.kind === 'marker') {
        const pin = el('div', 'lc-marker');
        pin.dataset.id = a.id;
        pin.style.left = pct(a.x);
        pin.style.top = pct(a.y);
        pin.append(el('span', 'lc-pin'));
        if (a.label) pin.append(el('span', 'lc-marker-label', a.label));
        pin.addEventListener('click', e => { e.stopPropagation(); openPopover(a); });
        layer.append(pin);
      } else if (a.kind === 'note') {
        layer.append(drawNote(a));
      }
    }
  }

  // Clicking the page: places a marker when the marker tool is on, otherwise opens the
  // highlight under the click. Highlights are not clickable elements themselves, so that
  // the text under them can still be selected.
  pageEl.addEventListener('click', async e => {
    if (popover?.contains(e.target) || e.target.closest('.lc-note')) return;
    const box = pageEl.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;

    if (ctx.api.tool() === 'marker') {
      ctx.api.finishTool();
      ctx.api.put(createMarker({ bookId: ctx.bookId, page: ctx.page, x, y }));
      return;
    }
    if (ctx.api.tool() === 'note') {
      ctx.api.finishTool();
      const note = updateAnnotation(createNote({ bookId: ctx.bookId, page: ctx.page, x, y }), {});
      await ctx.api.put(note);
      layer.querySelector(`.lc-note[data-id="${note.id}"] .lc-note-text`)?.focus();
      return;
    }
    const selection = window.getSelection();
    if (selection && !selection.isCollapsed) return;       // the click ended a text selection
    const hit = annotationsForPage(ctx.api.list(), ctx.page).find(a =>
      a.kind === 'highlight' && a.rects.some(r => x >= r.x - 0.002 && x <= r.x + r.w + 0.002 && y >= r.y - 0.002 && y <= r.y + r.h + 0.002));
    if (hit) openPopover(hit);
  });

  render();
  return { render, dispose: revokeUrls };
}

// Turns the current text selection into highlights (one per page the selection touches).
// Returns how many were made.
export async function highlightSelection({ pageEls, bookId, color, api }) {
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0 || selection.isCollapsed) return 0;
  const range = selection.getRangeAt(0);
  const clientRects = [...range.getClientRects()].filter(r => r.width > 0 && r.height > 0);
  const whole = selection.toString().replace(/\s+/g, ' ').trim();

  const groups = [];
  for (const pageEl of pageEls) {
    const box = pageEl.getBoundingClientRect();
    if (!box.height) continue;
    const inside = clientRects.filter(r => {
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const lineSized = r.height < box.height * 0.1 && r.width < box.width * 0.98;   // skips whole-layer boxes
      return lineSized && cx >= box.left && cx <= box.right && cy >= box.top && cy <= box.bottom;
    });
    if (inside.length) groups.push({ pageEl, box, inside });
  }

  let created = 0;
  for (const { pageEl, box, inside } of groups) {
    const rects = rectsFromSelection(inside, box);
    if (!rects.length) continue;
    const text = groups.length === 1
      ? whole
      : [...pageEl.querySelectorAll('.textLayer span')].filter(s => range.intersectsNode(s)).map(s => s.textContent).join(' ').replace(/\s+/g, ' ').trim();
    await api.put(createHighlight({ bookId, page: Number(pageEl.dataset.page), rects, text, color }));
    created++;
  }
  if (created) selection.removeAllRanges();
  return created;
}
