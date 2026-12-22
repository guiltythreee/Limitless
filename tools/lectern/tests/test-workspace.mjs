import assert from 'node:assert/strict';
import { workspaceItems, workspaceItemLabel, workspaceEmptyMessage } from '../workspace.mjs';

const annotations = [
  { id: 'late-note', kind: 'note', page: 4, created: 3, text: 'Later note' },
  { id: 'highlight', kind: 'highlight', page: 2, created: 2, text: 'Important passage' },
  { id: 'early-note', kind: 'note', page: 1, created: 1, text: 'First note' },
  { id: 'empty-note', kind: 'note', page: 1, created: 2, text: '  ' },
  { id: 'empty-highlight', kind: 'highlight', page: 3, created: 4, text: '  ' },
  { id: 'marker', kind: 'marker', page: 1, created: 0, text: 'Page marker' },
];

assert.deepEqual(workspaceItems(annotations, 'notes').map(item => item.id),
  ['early-note', 'empty-note', 'late-note'], 'Notes mode lists only notes in page order');
assert.deepEqual(workspaceItems(annotations, 'highlights').map(item => item.id),
  ['highlight', 'empty-highlight'], 'Highlights mode lists all highlights, including empty-text highlights');
assert.deepEqual(workspaceItems(annotations, 'read'), [], 'Reading mode has no annotation list');
assert.deepEqual(workspaceItems(null, 'notes'), [], 'missing annotations produce an empty list');
assert.equal(workspaceItemLabel(annotations[3]), 'Untitled note');
assert.equal(workspaceItemLabel(annotations[1]), 'Important passage');
assert.equal(workspaceItemLabel(annotations[4]), 'Highlighted passage');

console.log('lectern-workspace: all tests passed');

assert.equal(workspaceEmptyMessage('notes', [], true),
  'Saved annotations could not be loaded. This read did not delete or overwrite them; reopen the book after browser storage is available.',
  'a failed storage read must not be described as an empty note list');
assert.equal(workspaceEmptyMessage('notes', [{ id: 'new-note' }], true),
  'Saved annotations could not be loaded. This read did not delete or overwrite them; reopen the book after browser storage is available.',
  'a partial in-memory list after a failed read must not be presented as complete');
assert.equal(workspaceEmptyMessage('notes', []),
  'No notes yet. Choose a page and use Add note.');
assert.equal(workspaceEmptyMessage('highlights', []),
  'No highlights yet. Select text and choose a colour.');
assert.equal(workspaceEmptyMessage('notes', [{ id: 'note-1' }]), null,
  'non-empty workspaces must not display an empty-state message');

