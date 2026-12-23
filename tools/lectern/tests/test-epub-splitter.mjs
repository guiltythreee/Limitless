import assert from 'node:assert/strict';
import test from 'node:test';
import { buildEpubSpineRanges } from '../../../shared/epub/chapter-splitter.mjs';

test('EPUB chapter boundaries become contiguous zero-based spine ranges', () => {
  assert.deepEqual(
    buildEpubSpineRanges([{ p: 0, title: 'Introduction' }, { p: 2, title: 'Methods' }], 4, 'Book')
      .map(({ start, end, itemCount, title }) => ({ start, end, itemCount, title })),
    [
      { start: 0, end: 1, itemCount: 2, title: 'Introduction' },
      { start: 2, end: 3, itemCount: 2, title: 'Methods' },
    ],
  );
});

test('EPUB spine range planner requires a first-item boundary', () => {
  assert.throws(() => buildEpubSpineRanges([{ p: 1, title: 'Late start' }], 2), /first EPUB chapter must start at the first spine item/);
});

test('EPUB spine range planner rejects duplicate boundaries', () => {
  assert.throws(() => buildEpubSpineRanges([{ p: 0, title: 'One' }, { p: 0, title: 'Duplicate' }], 2), /same EPUB spine item/);
});

test('EPUB spine range planner rejects out-of-range starts', () => {
  assert.throws(() => buildEpubSpineRanges([{ p: 0, title: 'Start' }, { p: 2, title: 'Outside' }], 2), /outside the EPUB spine/);
});

test('EPUB spine range planner rejects missing boundaries and empty spines', () => {
  assert.throws(() => buildEpubSpineRanges([], 2), /at least one chapter boundary/);
  assert.throws(() => buildEpubSpineRanges([{ p: 0, title: 'Start' }], 0), /no spine items/);
});
