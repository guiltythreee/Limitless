// Full-screen split view of the practice panel: statement | editor | test drawer.
// It only rearranges the existing panel; codeforces-practice.js still owns behaviour.
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const root = $('cf-practice-workspace');
  const layout = root?.querySelector('.cf-practice-layout');
  const practice = () => window.LimitlessCodeforcesPractice;
  if (!layout || !practice()?.listTests) return;

  const make = (tag, attributes, text) => {
    const node = document.createElement(tag);
    Object.entries(attributes || {}).forEach(([name, value]) => node.setAttribute(name, value));
    if (text) node.textContent = text;
    return node;
  };

  const divider = make('div', { id: 'cf-split-divider', role: 'separator', tabindex: '0', 'aria-orientation': 'vertical', 'aria-label': 'Resize problem and code', 'aria-valuemin': '25', 'aria-valuemax': '70' });
  layout.querySelector('.cf-practice-editor-panel').before(divider);

  const drawer = make('aside', { id: 'cf-test-drawer', 'aria-label': 'Tests' });
  drawer.hidden = true;
  const head = make('div', { class: 'cf-test-head' });
  const closeButton = make('button', { id: 'cf-test-close', type: 'button', class: 'cf-practice-close', 'aria-label': 'Close tests' }, '✕');
  head.append(make('h3', {}, 'Tests'), closeButton);
  const list = make('ul', { id: 'cf-test-list' });
  const runBar = make('div', { class: 'cf-test-run' });
  const runSamples = make('button', { id: 'cf-run-samples', type: 'button', class: 'cf-practice-close' }, 'Run samples');
  const runAll = make('button', { id: 'cf-run-all', type: 'button', class: 'cf-practice-close' }, 'Run all');
  runBar.append(runSamples, runAll);
  const summary = make('p', { id: 'cf-test-summary', role: 'status' });
  drawer.append(head, list, runBar, summary, $('cf-practice-results'));
  const tab = make('button', { id: 'cf-test-tab', type: 'button', class: 'cf-practice-close', 'aria-controls': 'cf-test-drawer', 'aria-expanded': 'false' }, 'Tests');
  layout.append(drawer, tab);

  function showDrawer(open) {
    drawer.hidden = !open;
    tab.setAttribute('aria-expanded', String(open));
  }
  tab.addEventListener('click', () => showDrawer(drawer.hidden));
  closeButton.addEventListener('click', () => { showDrawer(false); tab.focus(); });

  // Any run, from any button, brings the results into view.
  new MutationObserver(() => {
    if ($('cf-practice-results').childElementCount) showDrawer(true);
  }).observe($('cf-practice-results'), { childList: true });

  async function run(ids) {
    showDrawer(true);
    summary.textContent = '';
    const finished = await practice().runTests(ids);
    const cards = [...$('cf-practice-results').children];
    const passed = cards.filter(card => card.classList.contains('pass')).length;
    // Why a run could not start or finish is reported under the editor.
    summary.textContent = finished ? passed + ' of ' + cards.length + ' passed.' : $('cf-practice-run-status').textContent;
  }
  runSamples.addEventListener('click', async () => run((await practice().listTests()).filter(item => !item.custom).map(item => item.id)));
  runAll.addEventListener('click', () => run());

  let listRequest = 0;
  async function renderList() {
    const request = ++listRequest;
    const tests = await practice().listTests();
    if (request !== listRequest) return;
    list.replaceChildren(...tests.map(item => {
      const row = make('li');
      const button = make('button', { type: 'button', class: 'cf-practice-close', 'aria-label': 'Run ' + item.label }, '▶ Run');
      button.addEventListener('click', () => run([item.id]));
      row.append(make('span', {}, item.label), button);
      return row;
    }));
  }
  const listObserver = new MutationObserver(renderList);
  ['cf-practice-sample-list', 'cf-practice-custom-list'].forEach(id => listObserver.observe($(id), { childList: true }));

  const clamp = percent => Math.min(70, Math.max(25, percent));
  function setSplit(percent) {
    const value = Math.round(clamp(percent));
    root.style.setProperty('--cf-split', value + '%');
    divider.setAttribute('aria-valuenow', String(value));
    try { localStorage.setItem('limitless-cf-split', String(value)); } catch { /* width is only a convenience */ }
  }
  let stored = 0;
  try { stored = Number(localStorage.getItem('limitless-cf-split')); } catch { /* storage blocked */ }
  setSplit(stored || 50);
  divider.addEventListener('pointerdown', event => {
    event.preventDefault();
    divider.setPointerCapture(event.pointerId);
    const move = next => {
      const bounds = layout.getBoundingClientRect();
      setSplit((next.clientX - bounds.left) / bounds.width * 100);
    };
    divider.addEventListener('pointermove', move);
    divider.addEventListener('lostpointercapture', () => divider.removeEventListener('pointermove', move), { once: true });
  });
  divider.addEventListener('keydown', event => {
    const step = { ArrowLeft: -2, ArrowRight: 2 }[event.key];
    if (step) { event.preventDefault(); setSplit(Number(divider.getAttribute('aria-valuenow')) + step); }
  });

  // Capture phase: Escape closes the drawer before the panel's own handler closes everything.
  document.addEventListener('keydown', event => {
    if (root.hidden) return;
    if (event.key === 'Escape' && !drawer.hidden) {
      event.stopImmediatePropagation();
      showDrawer(false);
    } else if (event.key === 'Enter' && (event.ctrlKey || event.metaKey) && root.contains(event.target)) {
      event.preventDefault();
      $('cf-practice-run').click();
    }
  }, true);
  window.addEventListener('limitless:codeforces-problem-closed', () => { showDrawer(false); summary.textContent = ''; });
  window.addEventListener('limitless:codeforces-problem-opened', () => { summary.textContent = ''; list.replaceChildren(); });

  // Full screen only for problems the learner opens. A batch download also loads
  // problems into this panel, and must not cover the list and its progress.
  const batch = $('cf-offline-select-page');
  const fill = () => root.classList.toggle('cf-split', !batch?.disabled);
  window.addEventListener('limitless:codeforces-navigation-started', fill);
  if (batch) new MutationObserver(() => { if (batch.disabled) fill(); }).observe(batch, { attributes: true, attributeFilter: ['disabled'] });
  fill();
})();
