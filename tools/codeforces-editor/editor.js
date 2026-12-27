// CodeMirror over the practice textarea. The textarea stays the source of truth:
// codeforces-practice.js keeps reading, writing and disabling it, and this mirrors it.
// Build: npm ci && npm run build (writes codeforces-red/codeforces-editor.js).
import { Compartment, EditorState } from '@codemirror/state';
import { EditorView, drawSelection, highlightActiveLine, highlightActiveLineGutter, keymap, lineNumbers, placeholder } from '@codemirror/view';
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import { bracketMatching, indentOnInput, indentUnit, syntaxHighlighting } from '@codemirror/language';
import { closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete';
import { highlightSelectionMatches, search, searchKeymap } from '@codemirror/search';
import { cpp } from '@codemirror/lang-cpp';
import { oneDarkHighlightStyle } from '@codemirror/theme-one-dark';

(function () {
  const area = document.getElementById('cf-practice-code');
  if (!area) return;
  const native = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value');
  const host = document.createElement('div');
  host.id = 'cf-code-editor';
  const access = new Compartment();
  const accessFor = () => [EditorState.readOnly.of(area.disabled), EditorView.editable.of(!area.disabled)];
  let view;

  const newState = () => EditorState.create({
    doc: native.get.call(area),
    extensions: [
      lineNumbers(), highlightActiveLineGutter(), highlightActiveLine(), drawSelection(), history(),
      indentUnit.of('    '), EditorState.tabSize.of(4), indentOnInput(), bracketMatching(), closeBrackets(),
      search({ top: true }), highlightSelectionMatches(), cpp(), syntaxHighlighting(oneDarkHighlightStyle),
      placeholder(area.placeholder || ''),
      keymap.of([...closeBracketsKeymap, ...defaultKeymap, ...historyKeymap, ...searchKeymap, indentWithTab]),
      EditorView.contentAttributes.of({ 'aria-label': area.getAttribute('aria-label') || 'C++ solution editor', 'aria-describedby': area.getAttribute('aria-describedby') || '' }),
      EditorView.theme({}, { dark: true }),
      access.of(accessFor()),
      EditorView.updateListener.of(update => {
        if (!update.docChanged) return;
        native.set.call(area, update.state.doc.toString());
        area.dispatchEvent(new Event('input', { bubbles: true }));
      })
    ]
  });

  view = new EditorView({ state: newState(), parent: host });
  area.after(host);
  area.hidden = true;

  // Loading a draft, a template or another problem starts a fresh state, so undo
  // can never carry one problem's code into another.
  Object.defineProperty(area, 'value', {
    configurable: true,
    get() { return native.get.call(area); },
    set(next) {
      native.set.call(area, next);
      if (native.get.call(area) !== view.state.doc.toString()) view.setState(newState());
    }
  });
  area.focus = () => view.focus();
  new MutationObserver(() => view.dispatch({ effects: access.reconfigure(accessFor()) }))
    .observe(area, { attributes: true, attributeFilter: ['disabled'] });
  // Escape that closes the search box must not also close the whole practice panel.
  host.addEventListener('keydown', event => { if (event.key === 'Escape' && event.defaultPrevented) event.stopPropagation(); });
})();
