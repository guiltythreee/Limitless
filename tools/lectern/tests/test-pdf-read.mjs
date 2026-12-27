/* PDF reader tests (with a tiny fake pdf.js, no real PDF needed).
   Run from the repository root:
     node tools/lectern/tests/test-pdf-read.mjs
*/
import assert from 'node:assert/strict';
import { readPdfPages, linesFromItems } from '../pdf-read.mjs';
import { findActiveContentsEntry } from '../contents-active.mjs';

const fakePdfjs = (docOverrides = {}) => ({
  getDocument: () => ({
    promise: Promise.resolve({
      numPages: 1,
      getPage: async () => ({
        getViewport: () => ({ width: 600, height: 800 }),
        getTextContent: async () => ({ items: [{ str: 'Hello', transform: [11, 0, 0, 11, 72, 700], width: 30 }] })
      }),
      getMetadata: async () => ({ info: { Title: 'My Book' } }),
      destroy: async () => {},
      ...docOverrides
    })
  })
});

const bytes = new Uint8Array([1, 2, 3, 4, 5]).buffer;

// the PDF's own fingerprint is returned, so the same PDF is recognised again
{
  const result = await readPdfPages(bytes, fakePdfjs({ fingerprints: ['abc123', null] }));
  assert.equal(result.fingerprint, 'abc123');
  assert.equal(result.title, 'My Book');
  assert.equal(result.pages.length, 1);
  assert.equal(result.pages[0].lines[0].text, 'Hello');
  assert.equal(result.pageLabels, null);
}

// PDF outline bookmarks are resolved to zero-based page starts.
{
  const result = await readPdfPages(bytes, fakePdfjs({
    numPages: 3,
    getOutline: async () => [
      { title: 'Chapter One', dest: [{ num: 0, gen: 0 }], items: [] },
      { title: 'Chapter Two', dest: [{ num: 2, gen: 0 }], items: [] }
    ],
    getPageIndex: async ref => ref.num
  }));
  assert.deepEqual(result.outline, [
    { p: 0, title: 'Chapter One' },
    { p: 2, title: 'Chapter Two' }
  ]);
}

// Explicit and named PDF destinations retain their view mode and operands.
{
  const result = await readPdfPages(bytes, fakePdfjs({
    numPages: 3,
    getOutline: async () => [
      { title: 'XYZ section', dest: [{ num: 1, gen: 0 }, 'XYZ', 72, 650, 1.5], items: [] },
      { title: 'FitH section', dest: 'fit-section', items: [] },
      { title: 'Default view', dest: [{ num: 2, gen: 0 }, 'XYZ', null, null, null], items: [] },
      { title: 'Fit page', dest: [{ num: 0, gen: 0 }, 'Fit'], items: [] },
      { title: 'Fit bounding box', dest: [{ num: 0, gen: 0 }, 'FitB'], items: [] },
      { title: 'Fit vertical', dest: [{ num: 1, gen: 0 }, 'FitV', 90], items: [] },
      { title: 'Fit horizontal bounding box', dest: [{ num: 1, gen: 0 }, 'FitBH', 620], items: [] },
      { title: 'Fit vertical bounding box', dest: [{ num: 2, gen: 0 }, 'FitBV', 110], items: [] },
      { title: 'Fit rectangle', dest: [{ num: 2, gen: 0 }, 'FitR', 10, 20, 300, 400], items: [] }
    ],
    getDestination: async name => name === 'fit-section'
      ? [{ num: 1, gen: 0 }, 'FitH', 700]
      : null,
    getPageIndex: async ref => ref.num
  }));
  // The parser orders siblings by resolved page while preserving their
  // original order within a page.
  assert.deepEqual(result.outline, [
    { p: 0, title: 'Fit page', destination: { mode: 'Fit', args: [] } },
    { p: 0, title: 'Fit bounding box', destination: { mode: 'FitB', args: [] } },
    { p: 1, title: 'XYZ section', destination: { mode: 'XYZ', args: [72, 650, 1.5] } },
    { p: 1, title: 'FitH section', destination: { mode: 'FitH', args: [700] } },
    { p: 1, title: 'Fit vertical', destination: { mode: 'FitV', args: [90] } },
    { p: 1, title: 'Fit horizontal bounding box', destination: { mode: 'FitBH', args: [620] } },
    { p: 2, title: 'Default view', destination: { mode: 'XYZ', args: [null, null, null] } },
    { p: 2, title: 'Fit vertical bounding box', destination: { mode: 'FitBV', args: [110] } },
    { p: 2, title: 'Fit rectangle', destination: { mode: 'FitR', args: [10, 20, 300, 400] } }
  ]);
}

// Bookmark vertical positions are converted through the page viewport for active tracking.
{
  const result = await readPdfPages(bytes, fakePdfjs({
    numPages: 1,
    getPage: async () => ({
      view: [0, 0, 600, 800],
      getViewport: ({ scale }) => ({
        width: 600 * scale,
        height: 800 * scale,
        convertToViewportPoint: (x, y) => [x * scale, (800 - y) * scale]
      }),
      getTextContent: async () => ({ items: [] })
    }),
    getOutline: async () => [
      { title: 'Upper section', dest: [{ num: 0, gen: 0 }, 'XYZ', 40, 650, null], items: [] },
      { title: 'Lower section', dest: [{ num: 0, gen: 0 }, 'FitH', 300], items: [] }
    ],
    getPageIndex: async ref => ref.num
  }));
  assert.equal(result.outline[0].position, 0.1875);
  assert.equal(result.outline[1].position, 0.625);
}

// A document-level bookmark and all nested chapter children are preserved.
{
  const result = await readPdfPages(bytes, fakePdfjs({
    numPages: 4,
    getOutline: async () => [{
      title: 'My Book',
      dest: [{ num: 0, gen: 0 }],
      items: [
        { title: 'Chapter One', dest: 'chapter-one', items: [
          { title: 'Section 1.1', dest: [{ num: 1, gen: 0 }], items: [] }
        ] },
        { title: 'Chapter Two', dest: [{ num: 3, gen: 0 }], items: [] }
      ]
    }],
    getDestination: async name => name === 'chapter-one' ? [{ num: 1, gen: 0 }] : null,
    getPageIndex: async ref => ref.num
  }));
  assert.deepEqual(result.outline, [
    { p: 0, title: 'My Book', children: [
      { p: 1, title: 'Chapter One', children: [{ p: 1, title: 'Section 1.1' }] },
      { p: 3, title: 'Chapter Two' }
    ] }
  ]);
}

// A genuine single chapter with multiple subsections must not be mistaken for
// a document wrapper and silently removed from the parsed contents.
{
  const result = await readPdfPages(bytes, fakePdfjs({
    numPages: 4,
    getOutline: async () => [{
      title: 'Chapter One',
      dest: [{ num: 0, gen: 0 }],
      items: [
        { title: 'Section 1.1', dest: [{ num: 1, gen: 0 }], items: [] },
        { title: 'Section 1.2', dest: [{ num: 2, gen: 0 }], items: [] },
        { title: 'Section 1.3', dest: [{ num: 3, gen: 0 }], items: [] }
      ]
    }],
    getPageIndex: async ref => ref.num
  }));
  assert.deepEqual(result.outline, [
    { p: 0, title: 'Chapter One', children: [
      { p: 1, title: 'Section 1.1' },
      { p: 2, title: 'Section 1.2' },
      { p: 3, title: 'Section 1.3' }
    ] }
  ]);
}


 // Multi-chapter outlines retain section hierarchy and resolve each destination.
{
  const result = await readPdfPages(bytes, fakePdfjs({
    numPages: 6,
    getOutline: async () => [
      { title: 'Chapter One', dest: [{ num: 0, gen: 0 }], items: [
        { title: 'Section 1.1', dest: [{ num: 1, gen: 0 }], items: [
          { title: 'Example 1.1.1', dest: [{ num: 2, gen: 0 }], items: [] }
        ] }
      ] },
      { title: 'Chapter Two', dest: [{ num: 3, gen: 0 }], items: [
        { title: 'Section 2.1', dest: [{ num: 4, gen: 0 }], items: [] }
      ] }
    ],
    getPageIndex: async ref => ref.num
  }));
  assert.deepEqual(result.outline, [
    { p: 0, title: 'Chapter One', children: [
      { p: 1, title: 'Section 1.1', children: [{ p: 2, title: 'Example 1.1.1' }] }
    ] },
    { p: 3, title: 'Chapter Two', children: [{ p: 4, title: 'Section 2.1' }] }
  ]);
}

// Distinct sibling bookmarks may share a page; only exact duplicate entries collapse.
{
  const result = await readPdfPages(bytes, fakePdfjs({
    numPages: 3,
    getOutline: async () => [
      { title: 'Preface', dest: [{ num: 0, gen: 0 }], items: [] },
      { title: 'Introduction', dest: [{ num: 0, gen: 0 }], items: [] },
      { title: 'Introduction', dest: [{ num: 0, gen: 0 }], items: [] },
      { title: 'Chapter One', dest: [{ num: 1, gen: 0 }], items: [] }
    ],
    getPageIndex: async ref => ref.num
  }));
  assert.deepEqual(result.outline, [
    { p: 0, title: 'Preface' },
    { p: 0, title: 'Introduction' },
    { p: 1, title: 'Chapter One' }
  ]);
}

// Embedded page labels are returned for publisher DOI page-range mapping.
{
  const result = await readPdfPages(bytes, fakePdfjs({
    getPageLabels: async () => ['i']
  }));
  assert.deepEqual(result.pageLabels, ['i']);
}

// without one, the fingerprint comes from the file's bytes: same bytes -> same value, other bytes -> other value
{
  const a = await readPdfPages(bytes, fakePdfjs());
  const b = await readPdfPages(bytes, fakePdfjs());
  const c = await readPdfPages(new Uint8Array([9, 9, 9]).buffer, fakePdfjs());
  assert.match(a.fingerprint, /^[0-9a-f]{16}$/);
  assert.equal(a.fingerprint, b.fingerprint);
  assert.notEqual(a.fingerprint, c.fingerprint);
}

// text items on one line are joined in reading order
{
  const lines = linesFromItems([
    { str: 'world', transform: [11, 0, 0, 11, 120, 700], width: 30 },
    { str: 'Hello', transform: [11, 0, 0, 11, 72, 700], width: 40 }
  ], 600);
  assert.equal(lines.length, 1);
  assert.equal(lines[0].text, 'Hello world');
}


// Active-section selection uses the latest starting page and deepest applicable level.
{
  const chapter = { item: { p: 0, title: 'Chapter One' }, depth: 0 };
  const section = { item: { p: 1, title: 'Section 1.1' }, depth: 1 };
  const subsection = { item: { p: 1, title: 'Example 1.1.1' }, depth: 2 };
  const nextChapter = { item: { p: 4, title: 'Chapter Two' }, depth: 0 };
  const entries = [chapter, section, subsection, nextChapter];
  assert.deepEqual(findActiveContentsEntry(entries, 1), { active: chapter, ambiguous: false });
  assert.deepEqual(findActiveContentsEntry(entries, 2), { active: subsection, ambiguous: false });
  assert.deepEqual(findActiveContentsEntry(entries, 4), { active: subsection, ambiguous: false });
  assert.deepEqual(findActiveContentsEntry(entries, 5), { active: nextChapter, ambiguous: false });
  assert.deepEqual(findActiveContentsEntry(entries, 1), { active: chapter, ambiguous: false });
  assert.deepEqual(findActiveContentsEntry([{ item: { p: 2, title: 'Later chapter' }, depth: 0 }], 1), { active: null, ambiguous: false });
}

// Equal-page sibling bookmarks at the same depth are ambiguous without a
// within-page destination position; do not falsely mark one as current.
{
  const preface = { item: { p: 0, title: 'Preface' }, depth: 0 };
  const introduction = { item: { p: 0, title: 'Introduction' }, depth: 0 };
  assert.deepEqual(findActiveContentsEntry([preface, introduction], 1), { active: null, ambiguous: true });
}

// Coordinate-bearing siblings on one page become active at their actual reading positions.
{
  const upper = { item: { p: 0, title: 'Upper section', position: 0.1875 }, depth: 0 };
  const lower = { item: { p: 0, title: 'Lower section', position: 0.625 }, depth: 0 };
  assert.deepEqual(findActiveContentsEntry([upper, lower], 1, 0.3), { active: upper, ambiguous: false });
  assert.deepEqual(findActiveContentsEntry([upper, lower], 1, 0.8), { active: lower, ambiguous: false });
}

// A nested bookmark on the same page becomes active only after its start position.
{
  const chapter = { item: { p: 0, title: 'Chapter', position: 0.1 }, depth: 0 };
  const section = { item: { p: 0, title: 'Section', position: 0.6 }, depth: 1 };
  assert.deepEqual(findActiveContentsEntry([chapter, section], 1, 0.3), { active: chapter, ambiguous: false });
  assert.deepEqual(findActiveContentsEntry([chapter, section], 1, 0.8), { active: section, ambiguous: false });
}

// A parent and its child may share a page: the deeper child is the most specific entry.
{
  const wrapper = { item: { p: 0, title: 'Document' }, depth: 0 };
  const genuineChapter = { item: { p: 0, title: 'Chapter One' }, depth: 1 };
  assert.deepEqual(findActiveContentsEntry([wrapper, genuineChapter], 1), { active: genuineChapter, ambiguous: false });
}

console.log('pdf-read: all tests passed');
