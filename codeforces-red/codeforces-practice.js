(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const DRAFT_PREFIX = 'limitless.codeforces.practice-draft.v1.';
  const DRAFT_META_PREFIX = 'limitless.codeforces.practice-draft-meta.v1.';
  const draftWriterId = window.crypto?.randomUUID?.() || ('draft-tab-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2));
  let draftRevision = 0;
  let draftSavedSource = '';
  let draftSavedAt = '';
  let draftMirrorAvailable = true;
  let draftGeneration = 0;
  let draftInputGeneration = 0;
  let draftSwitchGeneration = 0;
  let draftLastSaveStatus = 'saved';
  let draftSaveTimer = null;
  let draftSaveChain = Promise.resolve();
  let draftConflict = null;
  let draftChannel = null;
  // This runner checks published samples and learner-authored cases only; Codeforces remains the source of final verdicts.
  let activeProblem = null;
  let workspaceReturnFocus = null;
  let activeStatementController = null;
  let statementNeedsRetry = false;
  let samples = [];
  let customTests = [];
  let running = false;
  let activeExecutionController = null;
  let activeExecutionCard = null;
  let activeExecutionRequiresNetwork = false;
  let executionGeneration = 0;
  function cancelActiveExecution() {
    executionGeneration++;
    if (!activeExecutionController) return;
    activeExecutionController.abort();
    activeExecutionController = null;
    if (activeExecutionCard?.isConnected) {
      activeExecutionCard.className = 'cf-practice-result interrupted';
      activeExecutionCard.textContent = 'Execution cancelled before this test completed.';
    }
    activeExecutionCard = null;
    activeExecutionRequiresNetwork = false;
    running = false;
    $('cf-practice-submit').disabled = false;
  }
  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
  function rememberWorkspaceReturnFocus() {
    const workspace = $('cf-practice-workspace');
    const active = document.activeElement;
    if (active && active !== document.body && !workspace?.contains(active)) workspaceReturnFocus = active;
  }
  function restoreWorkspaceReturnFocus() {
    const target = workspaceReturnFocus;
    workspaceReturnFocus = null;
    if (target?.isConnected && !target.closest('[hidden]')) {
      target.focus();
      return;
    }
    const fallbacks = document.querySelectorAll('#cf-problem-list [data-practice-key], #cf-offline-list [data-offline-open], #workspace-problem-id');
    const fallback = Array.from(fallbacks).find(element => !element.closest('[hidden]'));
    if (fallback) fallback.focus();
  }
  function problemUrl(problem) {
    const id = String(problem.contestId || '');
    const index = String(problem.index || '');
    return Number(id) >= 100000
      ? 'https://codeforces.com/gym/' + encodeURIComponent(id) + '/submit?problemIndex=' + encodeURIComponent(index)
      : 'https://codeforces.com/problemset/submit?contestId=' + encodeURIComponent(id) + '&problemIndex=' + encodeURIComponent(index);
  }
  function key(problem) { return String(problem.contestId || 'gym') + '-' + String(problem.index || ''); }
  function textFromPre(pre) {
    const clone = pre.cloneNode(true);
    clone.querySelectorAll('br').forEach(br => br.replaceWith(document.createTextNode('\n')));
    return clone.textContent.replace(/\u00a0/g, ' ').replace(/\r\n?/g, '\n');
  }
  function renderStatementMath(root) {
    if (!root || typeof window.renderMathInElement !== 'function') return false;
    window.renderMathInElement(root, {
      delimiters: [
        { left: '$$$', right: '$$$', display: false },
        { left: '\\[', right: '\\]', display: true },
        { left: '\\(', right: '\\)', display: false }
      ],
      throwOnError: false,
      strict: 'ignore'
    });
    return true;
  }
  function sanitizeStatement(source) {
    const parsed = new DOMParser().parseFromString(source, 'text/html');
    const original = parsed.querySelector('.problem-statement');
    if (!original) throw new Error('The Codeforces page did not contain a problem statement.');
    const clone = original.cloneNode(true);
    clone.querySelectorAll('script,style,iframe,object,embed,form,input,button,textarea,select,link,meta').forEach(node => node.remove());
    clone.querySelectorAll('*').forEach(node => {
      [...node.attributes].forEach(attribute => {
        const name = attribute.name.toLowerCase();
        if (!['class','href','src','alt','title','colspan','rowspan','width','height'].includes(name)) node.removeAttribute(attribute.name);
      });
      if (node.hasAttribute('href')) {
        try {
          const link = new URL(node.getAttribute('href'), 'https://codeforces.com');
          if (!['https:','http:'].includes(link.protocol)) node.removeAttribute('href');
          else { node.setAttribute('href', link.href); node.setAttribute('target','_blank'); node.setAttribute('rel','noopener noreferrer'); }
        } catch { node.removeAttribute('href'); }
      }
      if (node.hasAttribute('src')) {
        const source = node.getAttribute('src');
        const embeddedImage = node.tagName === 'IMG' && /^data:image\/(?:png|jpeg|gif|webp|svg\+xml);base64,[a-z0-9+/=]+$/i.test(source);
        if (embeddedImage) return;
        try {
          const image = new URL(source, 'https://codeforces.com');
          if (!['https:','http:'].includes(image.protocol)) node.removeAttribute('src');
          else node.setAttribute('src', image.href);
        } catch { node.removeAttribute('src'); }
      }
    });
    const tests = [...clone.querySelectorAll('.sample-test')].flatMap(group => {
      const inputs = [...group.querySelectorAll('.input pre')];
      const outputs = [...group.querySelectorAll('.output pre')];
      return inputs.map((input, index) => outputs[index] ? { input: textFromPre(input), output: textFromPre(outputs[index]) } : null).filter(Boolean);
    });
    clone.querySelectorAll('.sample-test').forEach(node => node.remove());
    return { html: clone.outerHTML, samples: tests };
  }
  function normalizeSampleOutput(value) {
    return String(value == null ? '' : value).replace(/\r\n?/g, '\n').trim().split(/\s+/).filter(Boolean).join(' ');
  }
  function renderComparedOutput(value, index) {
    const diff = window.LimitlessCodeforcesStress?.differenceSegments;
    if (typeof diff !== 'function' || !Number.isSafeInteger(index) || index < 0) return escapeHtml(value);
    const parts = diff(value, index);
    if (parts.atEnd) return escapeHtml(parts.before) + '<mark class="cf-stress-diff-end" aria-label="end of output">∅ end of output</mark>';
    if (!parts.character) return escapeHtml(parts.before);
    return escapeHtml(parts.before) + '<mark>' + escapeHtml(parts.character) + '</mark>' + escapeHtml(parts.after);
  }
  function setStatus(message) { $('cf-practice-run-status').textContent = message; }
  function customTestStorageFailureMessage(error, operation) {
    const name = String(error?.name || '');
    const message = String(error?.message || '');
    const quotaExceeded = name === 'QuotaExceededError' || name === 'NS_ERROR_DOM_QUOTA_REACHED'
      || Number(error?.code) === 22 || Number(error?.code) === 1014
      || /quota|storage full|disk full/i.test(message);
    if (quotaExceeded) {
      return 'Browser storage is full. This custom test ' + (operation === 'save' ? 'was not saved' : 'could not be updated')
        + '; your editor draft and existing saved tests are unchanged. Free browser site-storage space, then retry. Do not clear Limitless site data.';
    }
    return error?.message || 'Custom-test storage is unavailable. Existing saved tests and the editor draft are unchanged.';
  }
  function setCustomStatus(message) { if ($('cf-practice-custom-status')) $('cf-practice-custom-status').textContent = message; }
  function executionProviderFor(testCase, suiteLabel, sourceCode = $('cf-practice-code')?.value || '', providerId = null) {
    const execution = window.LimitlessCodeforcesExecution;
    if (!execution?.selectProvider || !activeProblem) return null;
    return execution.selectProvider({
      problem: activeProblem,
      sourceCode,
      language: 'cpp17',
      compilerOptions: '-std=gnu++17',
      suiteLabel,
      testCase: testCase || null,
      providerId: providerId || undefined
    });
  }
  function providerCanRun(provider) {
    return Boolean(provider && (!provider.requiresNetwork || navigator.onLine));
  }
  function updateExecutionAvailability() {
    const sourceReady = Boolean($('cf-practice-code')?.value?.trim());
    const sampleProvider = samples.length ? executionProviderFor(samples[0], 'Sample') : null;
    const store = window.LimitlessCodeforcesOffline;
    const valid = activeProblem && store?.validateCustomTest
      ? customTests.find(test => !store.validateCustomTest(test, activeProblem))
      : null;
    const customProvider = valid ? executionProviderFor(valid, 'Custom') : null;
    const selectedProvider = sampleProvider || customProvider;
    const runHelp = $('cf-practice-run-help');
    if (runHelp) {
      if (!runHelp.dataset.defaultMessage) runHelp.dataset.defaultMessage = runHelp.textContent;
      runHelp.textContent = selectedProvider?.requiresNetwork === false
        ? "Local execution selected. Your source code and test input stay on this device."
        : window.LimitlessCodeforcesExecution?.getJudge0Availability?.().available
          ? navigator.onLine
            ? "No local compiler is ready. You can choose the online runner; source code and test input will be sent to that service."
            : "The configured online runner needs an internet connection. Download the offline compiler to run tests offline."
          : runHelp.dataset.defaultMessage;
    }
    // Run stays clickable without a compiler, so the click can say what to do.
    const canRunSamples = !running && sourceReady && Boolean(samples.length);
    if ($('cf-practice-run')) $('cf-practice-run').disabled = !canRunSamples;
    if ($('cf-practice-custom-run')) {
      $('cf-practice-custom-run').disabled = running || !sourceReady || !valid;
    }
  }
  function resetCustomTestForm() {
    if ($('cf-practice-custom-edit-id')) $('cf-practice-custom-edit-id').value = '';
    if ($('cf-practice-custom-label')) $('cf-practice-custom-label').value = '';
    if ($('cf-practice-custom-input')) $('cf-practice-custom-input').value = '';
    if ($('cf-practice-custom-expected')) {
      $('cf-practice-custom-expected').value = '';
      $('cf-practice-custom-expected').dataset.preserveEmptyExpected = 'false';
    }
    if ($('cf-practice-custom-save')) $('cf-practice-custom-save').textContent = 'Save custom test';
    if ($('cf-practice-custom-cancel')) $('cf-practice-custom-cancel').hidden = true;
  }
  async function renderCustomTests(problem = activeProblem) {
    const generation = draftGeneration;
    const host = $('cf-practice-custom-list');
    if (!host) return;
    if (!problem) {
      customTests = [];
      host.innerHTML = '<p class="cf-empty">Open a problem to manage its custom tests.</p>';
      if ($('cf-practice-custom-count')) $('cf-practice-custom-count').textContent = '0 saved';
      updateExecutionAvailability();
      return;
    }
    const store = window.LimitlessCodeforcesOffline;
    if (!store?.listCustomTests) {
      host.innerHTML = '<p class="cf-empty">Custom test storage is unavailable in this browser.</p>';
      updateExecutionAvailability();
      return;
    }
    try {
      const records = await store.listCustomTests(problem);
      if (activeProblem !== problem || generation !== draftGeneration) return;
      customTests = Array.isArray(records) ? records : [];
      if ($('cf-practice-custom-count')) $('cf-practice-custom-count').textContent = customTests.length + ' saved';
      host.innerHTML = customTests.length ? customTests.map((test, index) => {
        const id = escapeHtml(test?.id || '');
        const invalidReason = store.validateCustomTest(test, problem);
        if (invalidReason) {
          return '<article class="cf-practice-custom-test invalid" role="listitem"><div><strong>Saved test needs repair</strong><small>' + escapeHtml(invalidReason) + '</small></div><button type="button" data-custom-remove="' + id + '">Remove</button></article>';
        }
        const label = escapeHtml(test.label || ('Custom test ' + (index + 1)));
        const preview = String(test.input).slice(0, 120);
        const comparison = typeof test.expectedOutput === 'string' ? 'Expected output comparison enabled' : 'No expected output comparison';
        return '<article class="cf-practice-custom-test" role="listitem" data-custom-test-id="' + id + '"><div><strong>' + label + '</strong><small>' + escapeHtml(comparison) + '</small><pre>' + escapeHtml(preview) + '</pre></div><div><button type="button" data-custom-edit="' + id + '">Edit</button><button type="button" data-custom-remove="' + id + '">Remove</button></div></article>';
      }).join('') : '<p class="cf-empty">No custom tests saved for this problem yet.</p>';
      updateExecutionAvailability();
    } catch (error) {
      if (activeProblem !== problem || generation !== draftGeneration) return;
      host.innerHTML = '<p class="cf-empty">Custom tests could not be read: ' + escapeHtml(error.message || 'Storage unavailable.') + '</p>';
      updateExecutionAvailability();
    }
  }
  async function saveCustomTestFromForm() {
    if (!activeProblem) return;
    const problemAtStart = activeProblem;
    const generationAtStart = draftGeneration;
    const store = window.LimitlessCodeforcesOffline;
    if (!store?.saveCustomTest) { setCustomStatus('Custom test storage is unavailable.'); return; }
    const id = $('cf-practice-custom-edit-id').value || undefined;
    const existing = id ? customTests.find(test => test.id === id) : null;
    const expectedInput = $('cf-practice-custom-expected');
    const expected = expectedInput.value;
    const preserveEmptyExpected = expectedInput.dataset.preserveEmptyExpected === 'true';
    try {
      await store.saveCustomTest(problemAtStart, {
        id,
        label: $('cf-practice-custom-label').value,
        input: $('cf-practice-custom-input').value,
        expectedOutput: expected.trim() ? expected : (preserveEmptyExpected ? '' : null),
        comparisonMode: existing?.comparisonMode || 'tokens',
      });
      if (activeProblem !== problemAtStart || generationAtStart !== draftGeneration) return;
      resetCustomTestForm();
      await renderCustomTests(problemAtStart);
      if (activeProblem === problemAtStart && generationAtStart === draftGeneration) setCustomStatus('Saved on this device. Custom tests stay separate from the downloaded statement and editor draft.');
    } catch (error) { if (activeProblem === problemAtStart && generationAtStart === draftGeneration) setCustomStatus(customTestStorageFailureMessage(error, 'save')); }
  }
  async function editCustomTest(id) {
    const problemAtStart = activeProblem;
    const generationAtStart = draftGeneration;
    if (!problemAtStart) return;
    const store = window.LimitlessCodeforcesOffline;
    const test = await store?.getCustomTest?.(id);
    if (activeProblem !== problemAtStart || generationAtStart !== draftGeneration) return;
    if (!test) throw new Error('This saved custom test is no longer available.');
    const invalidReason = store.validateCustomTest(test, problemAtStart);
    if (invalidReason) throw new Error('This custom test needs repair: ' + invalidReason);
    $('cf-practice-custom-edit-id').value = test.id;
    $('cf-practice-custom-label').value = test.label || '';
    $('cf-practice-custom-input').value = test.input;
    const expectedInput = $('cf-practice-custom-expected');
    expectedInput.value = typeof test.expectedOutput === 'string' ? test.expectedOutput : '';
    expectedInput.dataset.preserveEmptyExpected = test.expectedOutput === '' ? 'true' : 'false';
    $('cf-practice-custom-save').textContent = 'Update custom test';
    $('cf-practice-custom-cancel').hidden = false;
    $('cf-practice-custom-tests').open = true;
    $('cf-practice-custom-input').focus();
    setCustomStatus('Editing saved custom test.');
  }
  async function removeCustomTest(id) {
    const problemAtStart = activeProblem;
    const generationAtStart = draftGeneration;
    if (!problemAtStart) return;
    const store = window.LimitlessCodeforcesOffline;
    await store.removeCustomTest(id);
    if (activeProblem !== problemAtStart || generationAtStart !== draftGeneration) return;
    if ($('cf-practice-custom-edit-id').value === id) resetCustomTestForm();
    await renderCustomTests(problemAtStart);
    if (activeProblem === problemAtStart && generationAtStart === draftGeneration) setCustomStatus('Removed custom test. The downloaded problem and editor draft are unchanged.');
  }

  function draftStorageKey(problem) { return DRAFT_PREFIX + key(problem); }
  function draftMetaKey(problem) { return DRAFT_META_PREFIX + key(problem); }
  function readDraftMirror(problem) {
    let legacy = '';
    let mirror = null;
    try { legacy = localStorage.getItem(draftStorageKey(problem)) || ''; } catch {}
    try { mirror = JSON.parse(localStorage.getItem(draftMetaKey(problem)) || 'null'); } catch {}
    const sourceCode = typeof mirror?.sourceCode === 'string' ? mirror.sourceCode : legacy;
    const updatedAt = Date.parse(mirror?.updatedAt || '');
    draftMirrorAvailable = typeof mirror?.sourceCode === 'string' || legacy !== '';
    return { legacy, mirror, sourceCode, updatedAt: Number.isFinite(updatedAt) ? updatedAt : 0 };
  }
  function writeDraftMirror(problem, sourceCode, savedAt = '') {
    const savedTime = Date.parse(draftSavedAt);
    const updatedAt = savedAt || new Date(Math.max(Date.now(), Number.isFinite(savedTime) ? savedTime + 1 : Date.now())).toISOString();
    try {
      localStorage.setItem(draftMetaKey(problem), JSON.stringify({ sourceCode, updatedAt, writerId: draftWriterId }));
      try { localStorage.setItem(draftStorageKey(problem), sourceCode); } catch { /* timestamped mirror remains complete */ }
      draftMirrorAvailable = true;
      return true;
    } catch {
      draftMirrorAvailable = false;
      return false;
    }
  }
  function draftStorageFailureMessage(error, recoveryAvailable) {
    const name = String(error?.name || '');
    const message = String(error?.message || '');
    const quotaExceeded = name === 'QuotaExceededError' || name === 'NS_ERROR_DOM_QUOTA_REACHED'
      || Number(error?.code) === 22 || Number(error?.code) === 1014
      || /quota|storage full|disk full/i.test(message);
    if (quotaExceeded) {
      return recoveryAvailable
        ? 'Browser storage is full. Your latest code is preserved in the browser recovery copy; the previous durable revision is unchanged. Free browser site-storage space, then edit or retry to save a durable revision. Do not clear Limitless site data while this draft is unsaved.'
        : 'Browser storage is full and the recovery copy could not be written. Your latest code is only in this open tab; copy it before navigating away. Free browser site-storage space, then retry. Do not clear Limitless site data.';
    }
    return recoveryAvailable
      ? 'The durable draft save failed, but your latest code is preserved in the browser recovery copy. The previous durable revision is unchanged; edit or retry after storage recovers.'
      : 'Draft saving failed and no browser recovery copy is available. Your latest code is only in this open tab; copy it before navigating away.';
  }
  function setDraftStatus(message) {
    const node = $('cf-practice-save-status');
    if (node) node.textContent = message;
  }
  function showDraftConflict(conflict) {
    if (!conflict) return;
    draftConflict = conflict;
    const editor = $('cf-practice-code');
    if (editor) editor.disabled = true;
    const panel = $('cf-practice-draft-conflict');
    const detail = $('cf-practice-draft-conflict-detail');
    if (detail) detail.textContent = 'Another tab saved revision ' + conflict.currentRevision + ' while this tab was editing from revision ' + conflict.baseRevision + '. Both copies are preserved on this device.';
    if (panel) panel.hidden = false;
    if (draftSaveTimer) { clearTimeout(draftSaveTimer); draftSaveTimer = null; }
    setDraftStatus('Draft conflict · choose which copy to keep');
  }
  function hideDraftConflict() {
    draftConflict = null;
    const panel = $('cf-practice-draft-conflict');
    if (panel) panel.hidden = true;
    const editor = $('cf-practice-code');
    if (editor) editor.disabled = false;
  }
  async function renderDraftHistory(problem = activeProblem) {
    const generation = draftGeneration;
    const host = $('cf-practice-draft-history-list');
    if (!host) return;
    if (!problem) { host.innerHTML = '<p class="cf-empty">Open a problem to view saved versions.</p>'; return; }
    const store = window.LimitlessCodeforcesOffline;
    if (!store?.listDraftVersions || !store?.listDraftConflicts) {
      host.innerHTML = '<p class="cf-empty">Draft history is unavailable in this browser.</p>';
      return;
    }
    try {
      const [versions, conflicts] = await Promise.all([
        store.listDraftVersions(problem, 'cpp17'),
        store.listDraftConflicts(problem, 'cpp17')
      ]);
      if (activeProblem !== problem || generation !== draftGeneration) return;
      const conflictItems = conflicts.map(conflict => {
        const date = new Date(conflict.createdAt);
        const stamp = Number.isNaN(date.getTime()) ? 'Saved conflict copy' : date.toLocaleString();
        const label = 'Unresolved conflict · base ' + conflict.baseRevision + ' / saved ' + conflict.currentRevision + ' · ' + stamp;
        return '<article class="cf-practice-draft-version cf-practice-draft-conflict-version" role="listitem"><span>' + escapeHtml(label) + '</span><button type="button" data-draft-conflict-open="' + escapeHtml(conflict.id) + '" aria-label="Review ' + escapeHtml(label) + '">Review</button></article>';
      });
      const versionItems = versions.map(version => {
        const date = new Date(version.updatedAt || version.createdAt);
        const stamp = Number.isNaN(date.getTime()) ? 'Saved version ' + version.revision : date.toLocaleString();
        const label = version.label
          ? escapeHtml(version.label) + ' · ' + stamp
          : 'Automatic checkpoint · revision ' + version.revision + ' · ' + stamp;
        return '<article class="cf-practice-draft-version" role="listitem"><span>' + label + '</span><button type="button" data-draft-restore="' + escapeHtml(version.id) + '" aria-label="Restore ' + label + '">Restore</button></article>';
      });
      const items = conflictItems.concat(versionItems);
      host.innerHTML = items.length ? items.join('') : '<p class="cf-empty">No previous versions yet. Changes are checkpointed automatically; save a named version when you reach a milestone.</p>';
    } catch (error) {
      if (activeProblem !== problem || generation !== draftGeneration) return;
      host.innerHTML = '<p class="cf-empty">Draft history could not be read: ' + escapeHtml(error.message || 'Storage unavailable.') + '</p>';
    }
  }
  async function loadDraft(problem) {
    const generation = ++draftGeneration;
    const inputAtStart = draftInputGeneration;
    draftMirrorAvailable = false;
    draftRevision = 0;
    draftSavedSource = '';
    draftSavedAt = '';
    draftLastSaveStatus = 'saved';
    draftConflict = null;
    // Keep the editor locked until IndexedDB hydration and legacy migration finish; otherwise the first edit can race the migration transaction.
    const editor = $('cf-practice-code');
    const conflictPanel = $('cf-practice-draft-conflict');
    if (conflictPanel) conflictPanel.hidden = true;
    if (editor) editor.disabled = true;
    const store = window.LimitlessCodeforcesOffline;
    const fallback = readDraftMirror(problem);
    setDraftStatus('Loading saved draft…');
    try {
      const current = await store?.getDraft?.(problem, 'cpp17');
      if (activeProblem !== problem || generation !== draftGeneration) return;
      if (draftInputGeneration !== inputAtStart) {
        draftRevision = current?.revision || 0;
        draftSavedSource = current?.sourceCode || '';
        draftSavedAt = current?.updatedAt || '';
        const liveSource = editor.value;
        writeDraftMirror(problem, liveSource);
        if (liveSource !== draftSavedSource && store?.saveDraft) {
          const result = await store.saveDraft(problem, {
            sourceCode: liveSource, baseRevision: draftRevision, writerId: draftWriterId,
            language: 'cpp17', recoveryCopyAvailable: draftMirrorAvailable
          });
          if (activeProblem !== problem || generation !== draftGeneration) return;
          if (result?.status === 'conflict') showDraftConflict(result.conflict);
          else if (result?.status === 'saved') {
            draftRevision = result.record.revision;
            draftSavedSource = liveSource;
            draftSavedAt = result.record.updatedAt || '';
            writeDraftMirror(problem, liveSource, draftSavedAt);
            draftLastSaveStatus = 'saved';
            setDraftStatus('Saved locally · revision ' + draftRevision);
          }
        }
      } else {
        const currentTime = Date.parse(current?.updatedAt || '');
        const hasCurrentTime = Number.isFinite(currentTime);
        if (current && fallback.sourceCode !== current.sourceCode
          && fallback.updatedAt && fallback.updatedAt > (hasCurrentTime ? currentTime : 0)) {
          editor.value = fallback.sourceCode;
          draftRevision = current.revision;
          draftSavedSource = current.sourceCode;
          draftSavedAt = current.updatedAt || '';
          const result = await store.saveDraft(problem, {
            sourceCode: fallback.sourceCode, baseRevision: current.revision, writerId: draftWriterId,
            language: 'cpp17', recoveryCopyAvailable: true
          });
          if (activeProblem !== problem || generation !== draftGeneration) return;
          if (result?.status === 'conflict') showDraftConflict(result.conflict);
          else if (result?.status === 'saved') {
            draftRevision = result.record.revision;
            draftSavedSource = fallback.sourceCode;
            draftSavedAt = result.record.updatedAt || '';
            writeDraftMirror(problem, fallback.sourceCode, draftSavedAt);
            draftLastSaveStatus = 'saved';
            setDraftStatus('Recovered the latest browser copy · revision ' + draftRevision);
          }
        } else if (current && !fallback.updatedAt && fallback.legacy && fallback.legacy !== current.sourceCode) {
          editor.value = fallback.legacy;
          draftRevision = current.revision;
          draftSavedSource = current.sourceCode;
          draftSavedAt = current.updatedAt || '';
          const result = await store.saveDraft(problem, {
            sourceCode: fallback.legacy, baseRevision: Math.max(0, current.revision - 1),
            writerId: draftWriterId, language: 'cpp17', recoveryCopyAvailable: true
          });
          if (activeProblem !== problem || generation !== draftGeneration) return;
          if (result?.status === 'conflict') showDraftConflict(result.conflict);
          else {
            editor.value = current.sourceCode;
            draftRevision = current.revision;
            draftSavedSource = current.sourceCode;
            draftSavedAt = current.updatedAt || '';
          }
        } else if (current) {
          editor.value = current.sourceCode;
          draftRevision = current.revision;
          draftSavedSource = current.sourceCode;
          draftSavedAt = current.updatedAt || '';
          draftLastSaveStatus = 'saved';
          writeDraftMirror(problem, current.sourceCode, draftSavedAt);
          setDraftStatus('Saved locally · revision ' + current.revision);
        } else {
          const recoveredSource = fallback.sourceCode;
          editor.value = recoveredSource;
          draftSavedSource = recoveredSource;
          if (recoveredSource && store?.saveDraft) {
            const result = await store.saveDraft(problem, {
              sourceCode: recoveredSource, baseRevision: 0, writerId: draftWriterId,
              language: 'cpp17', recoveryCopyAvailable: draftMirrorAvailable
            });
            if (activeProblem !== problem || generation !== draftGeneration) return;
            if (result?.status === 'saved') {
              draftRevision = result.record.revision;
              draftSavedSource = recoveredSource;
              draftSavedAt = result.record.updatedAt || '';
              writeDraftMirror(problem, recoveredSource, draftSavedAt);
              draftLastSaveStatus = 'saved';
              setDraftStatus('Recovered previous draft · revision ' + draftRevision);
            } else if (result?.status === 'conflict') showDraftConflict(result.conflict);
            else {
              draftLastSaveStatus = draftMirrorAvailable ? 'fallback' : 'failed';
              setDraftStatus('Draft remains in the browser recovery copy; durable version history is unavailable.');
            }
          } else if (recoveredSource) {
            draftLastSaveStatus = draftMirrorAvailable ? 'fallback' : 'failed';
            setDraftStatus('Draft remains in the browser recovery copy; durable storage is unavailable.');
          } else {
            setDraftStatus('Draft stays on this device');
          }
        }
      }
      const conflicts = await store?.listDraftConflicts?.(problem, 'cpp17') || [];
      if (activeProblem !== problem || generation !== draftGeneration) return;
      if (conflicts.length && !draftConflict) showDraftConflict(conflicts[0]);
      if (!draftConflict && editor) editor.disabled = false;
      await renderDraftHistory(problem);
    } catch (error) {
      if (activeProblem !== problem || generation !== draftGeneration) return;
      const latestFallback = readDraftMirror(problem);
      if (draftInputGeneration === inputAtStart) {
        $('cf-practice-code').value = latestFallback.sourceCode;
        draftSavedSource = latestFallback.sourceCode;
        draftSavedAt = latestFallback.mirror?.updatedAt || '';
      }
      draftLastSaveStatus = latestFallback.sourceCode ? 'fallback' : 'failed';
      setDraftStatus(draftStorageFailureMessage(error, Boolean(latestFallback.sourceCode)));
      try {
        const conflicts = await store?.listDraftConflicts?.(problem, 'cpp17') || [];
        if (activeProblem === problem && generation === draftGeneration && conflicts.length) showDraftConflict(conflicts[0]);
        else if (activeProblem === problem && generation === draftGeneration && !draftConflict && editor) editor.disabled = false;
      } catch {
        if (activeProblem === problem && generation === draftGeneration && !draftConflict && editor) editor.disabled = false;
      }
    }
  }
  function persistDraft(problem, sourceCode, generation) {
    draftSaveChain = draftSaveChain.then(async () => {
      if (generation !== draftGeneration || activeProblem !== problem || draftConflict) return;
      if (sourceCode === draftSavedSource && draftLastSaveStatus === 'saved') return;
      const store = window.LimitlessCodeforcesOffline;
      if (!store?.saveDraft) {
        draftLastSaveStatus = draftMirrorAvailable ? 'fallback' : 'failed';
        setDraftStatus('Draft remains in the browser recovery copy; durable storage is unavailable.');
        return;
      }
      try {
        const result = await store.saveDraft(problem, {
          sourceCode, baseRevision: draftRevision, writerId: draftWriterId,
          language: 'cpp17', recoveryCopyAvailable: draftMirrorAvailable
        });
        if (generation !== draftGeneration || activeProblem !== problem) return;
        if (result?.status === 'conflict') {
          draftLastSaveStatus = 'saved';
          showDraftConflict(result.conflict);
          await renderDraftHistory(problem);
          return;
        }
        if (result?.status !== 'saved') throw new Error('The draft save did not complete.');
        draftRevision = result.record.revision;
        draftSavedSource = sourceCode;
        draftSavedAt = result.record.updatedAt || '';
        writeDraftMirror(problem, sourceCode, draftSavedAt);
        draftLastSaveStatus = 'saved';
        setDraftStatus('Saved locally · revision ' + draftRevision);
        try { draftChannel?.postMessage({ problemId: key(problem), revision: draftRevision, writerId: draftWriterId }); } catch {}
        await renderDraftHistory(problem);
      } catch (error) {
        if (generation !== draftGeneration || activeProblem !== problem) return;
        draftLastSaveStatus = draftMirrorAvailable ? 'fallback' : 'failed';
        setDraftStatus(draftStorageFailureMessage(error, draftMirrorAvailable));
      }
    });
    return draftSaveChain;
  }
  async function flushDraftSave() {
    if (!activeProblem) return true;
    const problem = activeProblem;
    const generation = draftGeneration;
    while (activeProblem === problem && generation === draftGeneration) {
      if (draftSaveTimer) { clearTimeout(draftSaveTimer); draftSaveTimer = null; }
      const inputAtStart = draftInputGeneration;
      const sourceCode = $('cf-practice-code').value;
      if (sourceCode === draftSavedSource && draftLastSaveStatus === 'saved') {
        writeDraftMirror(problem, sourceCode, draftSavedAt);
        if (inputAtStart === draftInputGeneration) break;
        continue;
      }
      writeDraftMirror(problem, sourceCode);
      await persistDraft(problem, sourceCode, generation);
      await draftSaveChain;
      if (inputAtStart === draftInputGeneration) break;
    }
    return activeProblem !== problem || (draftLastSaveStatus !== 'failed' && !draftConflict);
  }
  async function resolveDraftConflict(choice) {
    if (!activeProblem || !draftConflict) return;
    const problem = activeProblem;
    const generation = draftGeneration;
    const conflict = draftConflict;
    const store = window.LimitlessCodeforcesOffline;
    try {
      const current = await store.getDraft(problem, 'cpp17');
      if (activeProblem !== problem || generation !== draftGeneration) return;
      if (choice === 'current') {
        $('cf-practice-code').value = current?.sourceCode || '';
        draftRevision = current?.revision || 0;
        draftSavedSource = current?.sourceCode || '';
        draftSavedAt = current?.updatedAt || '';
        draftLastSaveStatus = 'saved';
        writeDraftMirror(problem, draftSavedSource, draftSavedAt);
      } else {
        const result = await store.saveDraft(problem, {
          sourceCode: conflict.sourceCode, baseRevision: current?.revision || 0,
          writerId: draftWriterId, language: 'cpp17', recoveryCopyAvailable: true
        });
        if (activeProblem !== problem || generation !== draftGeneration) return;
        if (result?.status === 'conflict') { showDraftConflict(result.conflict); return; }
        draftRevision = result.record.revision;
        draftSavedSource = conflict.sourceCode;
        draftSavedAt = result.record.updatedAt || '';
        draftLastSaveStatus = 'saved';
        $('cf-practice-code').value = conflict.sourceCode;
        writeDraftMirror(problem, conflict.sourceCode, draftSavedAt);
      }
      await store.removeDraftConflict(problem, conflict.id, 'cpp17');
      if (activeProblem !== problem || generation !== draftGeneration) return;
      const remaining = await store.listDraftConflicts(problem, 'cpp17');
      if (activeProblem !== problem || generation !== draftGeneration) return;
      if (remaining.length) showDraftConflict(remaining[0]);
      else hideDraftConflict();
      setDraftStatus('Conflict resolved · revision ' + draftRevision);
      await renderDraftHistory(problem);
    } catch (error) {
      if (activeProblem !== problem || generation !== draftGeneration) return;
      draftLastSaveStatus = draftMirrorAvailable ? 'fallback' : 'failed';
      setDraftStatus('Conflict was preserved but could not be resolved. ' + draftStorageFailureMessage(error, draftMirrorAvailable));
    }
  }
  async function restoreDraftVersion(versionId) {
    if (!activeProblem || draftConflict) return;
    const problem = activeProblem;
    const generation = draftGeneration;
    const saved = await flushDraftSave();
    if (!saved || activeProblem !== problem || generation !== draftGeneration || draftConflict) return;
    const store = window.LimitlessCodeforcesOffline;
    try {
      const version = await store.getDraftVersion(problem, versionId, 'cpp17');
      if (activeProblem !== problem || generation !== draftGeneration) return;
      if (!version) throw new Error('This saved version is no longer available.');
      const result = await store.saveDraft(problem, {
        sourceCode: version.sourceCode, baseRevision: draftRevision,
        writerId: draftWriterId, language: 'cpp17', recoveryCopyAvailable: draftMirrorAvailable
      });
      if (activeProblem !== problem || generation !== draftGeneration) return;
      if (result?.status === 'conflict') { showDraftConflict(result.conflict); return; }
      draftRevision = result.record.revision;
      draftSavedSource = version.sourceCode;
      draftSavedAt = result.record.updatedAt || '';
      draftLastSaveStatus = 'saved';
      draftInputGeneration++;
      $('cf-practice-code').value = version.sourceCode;
      writeDraftMirror(problem, version.sourceCode, draftSavedAt);
      setDraftStatus('Restored revision ' + version.revision + ' as current revision ' + draftRevision);
      await renderDraftHistory(problem);
    } catch (error) {
      if (activeProblem !== problem || generation !== draftGeneration) return;
      setDraftStatus('Saved version was not restored. ' + draftStorageFailureMessage(error, draftMirrorAvailable));
    }
  }
  async function saveNamedDraftVersion() {
    if (!activeProblem || draftConflict) return;
    const problem = activeProblem;
    const generation = draftGeneration;
    const labelInput = $('cf-practice-draft-version-name');
    const label = String(labelInput?.value || '').trim();
    if (!label) { setDraftStatus('Name this version before saving it.'); labelInput?.focus(); return; }
    const saved = await flushDraftSave();
    if (!saved || activeProblem !== problem || generation !== draftGeneration || draftConflict) return;
    const store = window.LimitlessCodeforcesOffline;
    try {
      const result = await store.createDraftVersion(problem, {
        sourceCode: $('cf-practice-code').value, label, revision: draftRevision,
        writerId: draftWriterId, language: 'cpp17', recoveryCopyAvailable: draftMirrorAvailable
      });
      if (activeProblem !== problem || generation !== draftGeneration) return;
      if (result?.status !== 'saved') throw new Error('The named version was not saved.');
      labelInput.value = '';
      setDraftStatus('Saved named version · ' + label);
      await renderDraftHistory(problem);
    } catch (error) {
      if (activeProblem !== problem || generation !== draftGeneration) return;
      setDraftStatus('Named version could not be saved. ' + draftStorageFailureMessage(error, draftMirrorAvailable));
    }
  }
  async function openSavedDraftConflict(conflictId) {
    if (!activeProblem) return;
    const problem = activeProblem;
    const generation = draftGeneration;
    try {
      if (!draftConflict) {
        const saved = await flushDraftSave();
        if (!saved || activeProblem !== problem || generation !== draftGeneration) return;
      }
      const conflict = await window.LimitlessCodeforcesOffline?.getDraftConflict?.(problem, conflictId, 'cpp17');
      if (activeProblem === problem && generation === draftGeneration && conflict) showDraftConflict(conflict);
    } catch (error) {
      if (activeProblem !== problem || generation !== draftGeneration) return;
      setDraftStatus('Saved conflict copy could not be opened: ' + (error.message || 'storage unavailable'));
    }
  }
  async function handleRemoteDraftUpdate(message) {
    if (!activeProblem || !message || message.problemId !== key(activeProblem) || message.writerId === draftWriterId || draftConflict) return;
    const problem = activeProblem;
    const generation = draftGeneration;
    try {
      const current = await window.LimitlessCodeforcesOffline?.getDraft?.(problem, 'cpp17');
      if (activeProblem !== problem || generation !== draftGeneration
        || !current || current.revision <= draftRevision) return;
      const editor = $('cf-practice-code');
      if (editor.value === draftSavedSource) {
        editor.value = current.sourceCode;
        draftRevision = current.revision;
        draftSavedSource = current.sourceCode;
        draftSavedAt = current.updatedAt || '';
        draftLastSaveStatus = 'saved';
        writeDraftMirror(problem, current.sourceCode, draftSavedAt);
        setDraftStatus('Updated from another tab · revision ' + draftRevision);
        await renderDraftHistory(problem);
      } else {
        const result = await window.LimitlessCodeforcesOffline.saveDraft(problem, {
          sourceCode: editor.value, baseRevision: draftRevision, writerId: draftWriterId,
          language: 'cpp17', recoveryCopyAvailable: draftMirrorAvailable
        });
        if (activeProblem !== problem || generation !== draftGeneration) return;
        if (result?.status === 'conflict') {
          draftLastSaveStatus = 'saved';
          showDraftConflict(result.conflict);
          await renderDraftHistory(problem);
        } else if (result?.status === 'saved') {
          draftRevision = result.record.revision;
          draftSavedSource = editor.value;
          draftSavedAt = result.record.updatedAt || '';
          draftLastSaveStatus = 'saved';
          writeDraftMirror(problem, editor.value, draftSavedAt);
          setDraftStatus('Saved local copy after another tab update · revision ' + draftRevision);
        }
      }
    } catch (error) {
      if (activeProblem !== problem || generation !== draftGeneration) return;
      draftLastSaveStatus = draftMirrorAvailable ? 'fallback' : 'failed';
      setDraftStatus(draftStorageFailureMessage(error, draftMirrorAvailable));
    }
  }
  function saveDraft() {
    if (!activeProblem) return;
    const problem = activeProblem;
    const sourceCode = $('cf-practice-code').value;
    if (sourceCode === draftSavedSource && draftLastSaveStatus === 'saved' && !draftConflict) return;
    draftInputGeneration++;
    const generation = draftGeneration;
    const mirrored = writeDraftMirror(problem, sourceCode);
    draftLastSaveStatus = mirrored ? 'fallback' : 'pending';
    setDraftStatus(mirrored ? 'Saving draft…' : 'Browser recovery copy unavailable · saving durable version…');
    if (draftSaveTimer) clearTimeout(draftSaveTimer);
    draftSaveTimer = setTimeout(() => {
      draftSaveTimer = null;
      void persistDraft(problem, sourceCode, generation);
    }, 450);
    updateExecutionAvailability();
  }
  async function loadProblem(problem) {
    window.dispatchEvent(new CustomEvent("limitless:codeforces-navigation-started", { detail: { source: "online", problemId: key(problem) } }));
    const switchGeneration = ++draftSwitchGeneration;
    const editor = $('cf-practice-code');
    editor.disabled = true;
    const flushed = await flushDraftSave();
    if (switchGeneration !== draftSwitchGeneration) return false;
    if (!flushed) {
      editor.disabled = Boolean(draftConflict);
      setDraftStatus(draftConflict ? 'Resolve the draft conflict before switching problems.' : 'Draft could not be saved. Keep this problem open and copy your code before leaving.');
      return false;
    }
    activeStatementController?.abort();
    activeStatementController = null;
    statementNeedsRetry = false;
    cancelActiveExecution();
    activeProblem = problem;
    window.dispatchEvent(new CustomEvent("limitless:codeforces-problem-opened", { detail: problem }));
    editor.value = '';
    editor.disabled = false;
    void loadDraft(problem);
    samples = [];
    customTests = [];
    resetCustomTestForm();
    void renderCustomTests(problem);
    updateExecutionAvailability();
    $('cf-practice-workspace').hidden = false;
    $('cf-practice-workspace').scrollIntoView({ behavior: 'smooth', block: 'start' });
    $('cf-practice-title').textContent = problem.name || 'Codeforces problem';
    $('cf-practice-meta').textContent = 'Codeforces ' + key(problem) + (Number.isFinite(problem.rating) ? ' · ' + problem.rating + ' rating' : '') + ' · ' + ((problem.tags || []).join(' · ') || 'No tags');
    $('cf-practice-statement').innerHTML = '<p class="cf-empty">Fetching the official statement…</p>';
    $('cf-practice-sample-list').innerHTML = '<p class="cf-empty">Parsing sample tests…</p>';
    $('cf-practice-sample-count').textContent = 'Loading';
    $('cf-practice-results').innerHTML = '';
    setStatus('Loading problem statement from Codeforces…');
    const statementController = new AbortController();
    activeStatementController = statementController;
    try {
      const response = await fetch('/api/codeforces-problem/' + encodeURIComponent(problem.contestId) + '/' + encodeURIComponent(problem.index), { headers: { Accept: 'text/html' }, cache: 'no-store', signal: statementController.signal });
      if (!response.ok) {
        let message = 'Unable to load the Codeforces statement (HTTP ' + response.status + ').';
        try { const error = await response.json(); if (error.error) message = error.error; } catch {}
        throw new Error(message);
      }
      const parsed = sanitizeStatement(await response.text());
      if (activeProblem !== problem || switchGeneration !== draftSwitchGeneration) return false;
      statementNeedsRetry = false;
      samples = parsed.samples;
      $('cf-practice-statement').innerHTML = parsed.html;
      if (problem.name === 'Codeforces ' + String(problem.contestId) + String(problem.index)) {
        const title = $('cf-practice-statement').querySelector('.problem-statement .header .title')?.textContent?.trim();
        if (title) {
          problem.name = title.replace(/^[A-Z0-9]+\.\s*/, '') || problem.name;
          $('cf-practice-title').textContent = problem.name;
        }
      }
      renderStatementMath($('cf-practice-statement'));
      updateExecutionAvailability();
      $('cf-practice-sample-count').textContent = samples.length + ' sample' + (samples.length === 1 ? '' : 's');
      $('cf-practice-sample-list').innerHTML = samples.length ? samples.map((sample, index) =>
        '<article class="cf-practice-sample"><div class="cf-practice-sample-head"><strong>Sample ' + (index + 1) + '</strong></div><div class="cf-sample-pair"><div><span>Input</span><pre>' + escapeHtml(sample.input) + '</pre></div><div><span>Expected output</span><pre>' + escapeHtml(sample.output) + '</pre></div></div></article>'
      ).join('') : '<p class="cf-empty">No sample tests were published in this statement.</p>';
      if (!navigator.onLine && !providerCanRun(executionProviderFor(samples[0], 'Sample'))) {
        setStatus('Offline. Download the offline compiler first, using the Download compiler button under the editor.');
      } else {
        setStatus(samples.length ? 'Statement loaded · ' + samples.length + ' sample tests ready.' : 'Statement loaded · no sample tests were found.');
      }
      return true;
    } catch (error) {
      // A failed older request must not overwrite the state of a newer problem selection.
      if (activeProblem !== problem || switchGeneration !== draftSwitchGeneration) return false;
      if (statementController.signal.aborted && !navigator.onLine) {
        statementNeedsRetry = true;
        $('cf-practice-statement').innerHTML = '<p class="cf-empty">Connection lost. The statement will retry when you reconnect. A saved offline copy can be opened from the workspace.</p>';
        $('cf-practice-sample-list').innerHTML = '<p class="cf-empty">Samples will reload when the connection returns.</p>';
        $('cf-practice-sample-count').textContent = 'Offline';
        setStatus('Connection lost while loading the statement. Reconnect to retry, or open a saved offline copy.');
        return false;
      }
      $('cf-practice-statement').innerHTML = '<p class="cf-empty">' + escapeHtml(error.message || 'Problem statement unavailable.') + '</p>';
      $('cf-practice-sample-list').innerHTML = '<p class="cf-empty">Sample tests are unavailable until the statement loads.</p>';
      $('cf-practice-sample-count').textContent = 'Unavailable';
      setStatus('Problem could not be loaded. Retry by reopening it from the catalogue.');
      return false;
    } finally {
      if (activeStatementController === statementController) activeStatementController = null;
    }
  }
  async function close() {
    const switchGeneration = ++draftSwitchGeneration;
    const editor = $('cf-practice-code');
    editor.disabled = true;
    const flushed = await flushDraftSave();
    if (switchGeneration !== draftSwitchGeneration) return false;
    if (!flushed) {
      editor.disabled = Boolean(draftConflict);
      setDraftStatus(draftConflict ? 'Resolve the draft conflict before closing this problem.' : 'Draft could not be saved. Keep this problem open and copy your code before leaving.');
      return false;
    }
    activeStatementController?.abort();
    activeStatementController = null;
    statementNeedsRetry = false;
    cancelActiveExecution();
    $('cf-practice-workspace').hidden = true;
    activeProblem = null;
    editor.disabled = false;
    samples = [];
    customTests = [];
    resetCustomTestForm();
    void renderCustomTests(null);
    updateExecutionAvailability();
    restoreWorkspaceReturnFocus();
    window.dispatchEvent(new CustomEvent("limitless:codeforces-problem-closed"));
    return true;
  }
  async function runTestCases(testCases, suiteLabel, providerId = null) {
    if (!activeProblem || running) return false;
    if (!testCases.length) { setStatus('There are no ' + suiteLabel.toLowerCase() + ' tests to run.'); return false; }
    const problemAtStart = activeProblem;
    const generationAtStart = executionGeneration;
    const testsToRun = testCases.slice();
    const source = $('cf-practice-code').value;
    if (!source.trim()) { setStatus('Write a C++ solution before running tests.'); return false; }
    const controller = new AbortController();
    activeExecutionController = controller;
    running = true;
    updateExecutionAvailability();
    $('cf-practice-submit').disabled = true;
    $('cf-practice-results').innerHTML = '';
    let passed = 0;
    let completed = false;
    try {
      for (let index = 0; index < testsToRun.length; index++) {
        if (activeProblem !== problemAtStart || executionGeneration !== generationAtStart) return false;
        const testCase = testsToRun[index];
        const testLabel = testCase.label || (suiteLabel + ' ' + (index + 1));
        const hasExpected = typeof testCase.output === 'string';
        const comparisonMode = testCase.comparisonMode === 'exact' ? 'exact' : 'tokens';
        const normalizeOutput = value => comparisonMode === 'exact'
          ? String(value == null ? '' : value).replace(/\r\n?/g, '\n')
          : normalizeSampleOutput(value);
        const expected = hasExpected ? normalizeOutput(testCase.output) : null;
        activeExecutionRequiresNetwork = false;
        const provider = executionProviderFor(testCase, suiteLabel, source, providerId);
        if (!provider) throw new Error('No compatible execution provider is available. Download the offline compiler or configure an online runner.');
        activeExecutionRequiresNetwork = provider.requiresNetwork === true;
        if (provider.requiresNetwork && !navigator.onLine) {
          throw new Error('The configured online runner needs an internet connection. Download the offline compiler to run tests offline.');
        }
        const card = document.createElement('article');
        card.className = 'cf-practice-result';
        card.innerHTML = '<strong>' + escapeHtml(testLabel) + ' · Running…</strong>';
        $('cf-practice-results').appendChild(card);
        activeExecutionCard = card;
        setStatus('Compiling and running ' + testsToRun.length + ' ' + suiteLabel.toLowerCase() + ' test(s) with ' + (provider.label || provider.id) + '…');
        const result = await provider.execute({
          problem: problemAtStart,
          sourceCode: source,
          language: 'cpp17',
          compilerOptions: '-std=gnu++17',
          suiteLabel,
          testCase,
          stdin: testCase.input,
          expectedOutput: testCase.output,
          signal: controller.signal
        });
        if (activeProblem !== problemAtStart || executionGeneration !== generationAtStart) return false;
        if (!result || typeof result.status !== 'string') throw new Error('The selected execution provider returned an invalid result.');
        const status = result.status || 'Unknown status';
        const actual = normalizeOutput(result.stdout);
        const compileError = result.compileOutput || result.compile_output || '';
        const runtimeError = result.stderr || '';
        const executionDetails = [
          result.exitCode != null ? 'Exit code: ' + escapeHtml(result.exitCode) : '',
          result.time != null ? 'Time: ' + escapeHtml(result.time) + ' s' : '',
          result.memory != null ? 'Memory: ' + escapeHtml(result.memory) + ' KB' : ''
        ].filter(Boolean);
        const matches = !hasExpected || actual === expected;
        const outputDiff = hasExpected && !matches
          ? window.LimitlessCodeforcesStress?.compareOutputs?.(expected, actual, 'exact') || null
          : null;
        const firstDifferenceIndex = outputDiff?.firstDifferenceIndex;
        const accepted = status === 'Accepted' && matches;
        if (accepted) passed++;
        card.className = 'cf-practice-result ' + (accepted ? 'pass' : 'fail');
        card.innerHTML = '<strong>' + (accepted ? '✓ ' : '✕ ') + escapeHtml(testLabel) + ' · ' + escapeHtml(status) + ' · ' + escapeHtml(provider.label || provider.id) + (status === 'Accepted' && hasExpected && !matches ? ' · Output mismatch' : '') + '</strong>' +
          (compileError ? '<pre>' + escapeHtml(compileError) + '</pre>' : '') +
          (runtimeError ? '<pre>' + escapeHtml(runtimeError) + '</pre>' : '') +
          (executionDetails.length ? '<small>' + executionDetails.join(' · ') + '</small>' : '') +
          '<span>Expected</span><pre>' + (outputDiff ? renderComparedOutput(expected, firstDifferenceIndex) : escapeHtml(hasExpected ? expected : 'Not supplied — inspect the received output.')) + '</pre>' +
          '<span>Received</span><pre>' + (outputDiff ? renderComparedOutput(actual, firstDifferenceIndex) : escapeHtml(actual)) + '</pre>' +
          (outputDiff ? '<small>First differing character is highlighted; ∅ marks the end of a shorter output.</small>' : '');
        if (status !== 'Accepted') {
          const remoteAvailable = window.LimitlessCodeforcesExecution?.getJudge0Availability?.().available;
          if (status === 'Compilation Error' && provider.requiresNetwork === false && remoteAvailable && navigator.onLine) {
            const notice = document.createElement('small');
            notice.textContent = 'Online retry sends your source code and test input to the configured execution service.';
            const retry = document.createElement('button');
            retry.type = 'button'; retry.className = 'cf-practice-close'; retry.textContent = 'Retry with online runner';
            retry.setAttribute('aria-label', 'Retry this test suite with the configured online runner. Source code and test input will be sent to that service.');
            retry.addEventListener('click', () => retryWithOnlineRunner(retry, testsToRun, suiteLabel));
            card.appendChild(notice); card.appendChild(retry);
          }
          break;
        }
      }
      if (activeProblem !== problemAtStart || executionGeneration !== generationAtStart) return false;
      if (suiteLabel === 'Sample') {
        setStatus(passed === testsToRun.length ? 'All ' + passed + ' sample tests passed. This is not an online-judge verdict.' : passed + ' of ' + testsToRun.length + ' sample tests passed.');
      } else {
        setStatus(passed === testsToRun.length ? 'All ' + passed + ' custom tests executed. Expected-output checks passed where supplied.' : passed + ' of ' + testsToRun.length + ' custom tests executed successfully.');
      }
      completed = true;
    } catch (error) {
      if (activeProblem === problemAtStart && executionGeneration === generationAtStart) {
        const remoteAvailability = window.LimitlessCodeforcesExecution?.getJudge0Availability?.() || {};
        const remoteAvailable = remoteAvailability.available && navigator.onLine;
        if (!providerId && !remoteAvailable && String(remoteAvailability.reason || '').startsWith('Sign in')) {
          setStatus(remoteAvailability.reason);
        } else if (!providerId && remoteAvailable && String(error.message || '').includes('No compatible execution provider')) {
          setStatus('No local compiler is ready. Choose whether to send this source code and test input to the configured online runner.');
          const card = document.createElement('article');
          card.className = 'cf-practice-result';
          const notice = document.createElement('small');
          notice.textContent = 'Online execution sends your source code and test input to the configured execution service. Do not continue if you do not want to share them with that service.';
          const retry = document.createElement('button');
          retry.type = 'button'; retry.className = 'cf-practice-close'; retry.textContent = 'Run with online runner';
          retry.setAttribute('aria-label', 'Run this test suite with the online runner. This sends your source code and test input to the configured execution service.');
          retry.addEventListener('click', () => retryWithOnlineRunner(retry, testsToRun, suiteLabel));
          card.append(notice, retry);
          $('cf-practice-results').appendChild(card);
        } else {
          setStatus(error.message || 'Test execution failed. Check the connection and retry.');
        }
      }
    } finally {
      if (activeExecutionController === controller) {
        activeExecutionController = null;
        activeExecutionCard = null;
        activeExecutionRequiresNetwork = false;
        running = false;
        updateExecutionAvailability();
        $('cf-practice-submit').disabled = false;
      }
    }
    return completed;
  }
  function retryWithOnlineRunner(button, testsToRun, suiteLabel) {
    const problemAtStart = activeProblem;
    const generationAtStart = executionGeneration;
    button.disabled = true;
    if (suiteLabel === 'Custom') setCustomStatus('Running custom tests with the online runner…');
    void runTestCases(testsToRun, suiteLabel, 'judge0-compatible').then(completed => {
      if (suiteLabel !== 'Custom' || activeProblem !== problemAtStart || executionGeneration !== generationAtStart) return;
      setCustomStatus(completed
        ? 'Custom test run finished. See the execution results above.'
        : 'Custom test execution did not complete. See the status above.');
    }).finally(() => { button.disabled = false; });
  }

  function runSamples() { return runTestCases(samples, 'Sample'); }
  async function runCustomTests() {
    if (!activeProblem || running) return;
    const store = window.LimitlessCodeforcesOffline;
    if (!store?.listCustomTests) { setCustomStatus('Custom test storage is unavailable.'); return; }
    const problemAtStart = activeProblem;
    const generationAtStart = executionGeneration;
    try {
      const records = await store.listCustomTests(problemAtStart);
      // The learner may switch or close/reopen the same problem while IndexedDB
      // is resolving. Never run an old request against a new workspace session.
      if (activeProblem !== problemAtStart || executionGeneration !== generationAtStart) return;
      const valid = records.filter(test => !store.validateCustomTest(test, problemAtStart));
      if (!valid.length) { setCustomStatus('Save a valid custom test before running this suite.'); return; }
      setCustomStatus('Running ' + valid.length + ' custom test(s)…');
      const completed = await runTestCases(valid.map((test, index) => ({
        label: test.label || ('Custom test ' + (index + 1)),
        input: test.input,
        output: test.expectedOutput,
        comparisonMode: test.comparisonMode || 'tokens',
      })), 'Custom');
      if (activeProblem !== problemAtStart || executionGeneration !== generationAtStart) return;
      setCustomStatus(completed ? 'Custom test run finished. See the execution results above.' : 'Custom test execution did not complete. See the status above.');
    } catch (error) {
      if (activeProblem === problemAtStart && executionGeneration === generationAtStart) setCustomStatus(error.message || 'Custom tests could not be loaded.');
    }
  }
  // Asks the optional "Limitless Codeforces Paste" extension to open the submit
  // page with the code filled in. Resolves false if it is absent or silent.
  function pasteWithExtension(url, code) {
    if (document.documentElement.dataset.limitlessPaste !== 'ready') return Promise.resolve(false);
    return new Promise(resolve => {
      const id = String(Date.now()) + Math.random();
      const done = opened => { clearTimeout(timer); window.removeEventListener('message', listen); resolve(opened); };
      const listen = event => {
        if (event.source === window && event.data?.type === 'limitless:codeforces-paste-opened' && event.data.id === id) done(true);
      };
      const timer = setTimeout(() => done(false), 1500);
      window.addEventListener('message', listen);
      window.postMessage({ type: 'limitless:codeforces-paste', id, url, code }, window.location.origin);
    });
  }
  async function submitToCodeforces() {
    if (!activeProblem) return;
    const problemAtStart = activeProblem;
    const generationAtStart = draftGeneration;
    const code = $('cf-practice-code').value;
    if (!code.trim()) { setStatus('Write a solution before opening Codeforces submission.'); return; }
    // Copy first: opening the new tab takes focus away, and browsers can refuse
    // clipboard writes from a page that is no longer focused.
    let copy;
    try { copy = navigator.clipboard.writeText(code); } catch (error) { copy = Promise.reject(error); }
    const destination = problemUrl(problemAtStart);
    if (await pasteWithExtension(destination, code)) {
      if (activeProblem !== problemAtStart || generationAtStart !== draftGeneration) return;
      setStatus('Code pasted in the Codeforces tab. Check the language, pass the human check and press Submit.');
      return;
    }
    window.open(destination, '_blank', 'noopener');
    const problemCode = String(problemAtStart.contestId || '') + String(problemAtStart.index || '');
    // __int128 does not exist in the 32-bit G++17 compiler on Codeforces.
    const compiler = /\b__(u?int128)/.test(code) ? 'GNU G++20 (64 bit), because your code uses __int128' : 'GNU G++17 or G++20 (64 bit)';
    const nextSteps = ' In the Codeforces tab: check the problem is ' + problemCode + ', choose ' + compiler + ', paste, and press Submit. If no tab opened, allow pop-ups and try again.';
    try {
      await copy;
      if (activeProblem !== problemAtStart || generationAtStart !== draftGeneration) return;
      setStatus('Solution copied.' + nextSteps);
    } catch {
      if (activeProblem !== problemAtStart || generationAtStart !== draftGeneration) return;
      setStatus('Could not access the clipboard, so copy your code manually.' + nextSteps);
    }
  }
  const CPP_TEMPLATE = String.raw`#include <bits/stdc++.h>

using namespace std;

template<typename A, typename B> ostream& operator<<(ostream &os, const pair<A, B> &p) { return os << '(' << p.first << ", " << p.second << ')'; }
template<typename T_container, typename T = typename enable_if<!is_same<T_container, string>::value, typename T_container::value_type>::type> ostream& operator<<(ostream &os, const T_container &v) { os << '{'; string sep; for (const T &x : v) os << sep << x, sep = ", "; return os << '}'; }
void dbg_out() { cerr << endl; }
template<typename Head, typename... Tail> void dbg_out(Head H, Tail... T) { cerr << ' ' << H; dbg_out(T...); }
#ifdef LOCAL
#define dbg(...) cerr << "(" << #__VA_ARGS__ << "):", dbg_out(__VA_ARGS__)
#else
#define dbg(...)
#endif

#define ar array
#define ll long long
#define ld long double
#define sza(x) ((int)x.size())
#define all(a) (a).begin(), (a).end()

const int MAX_N = 1e5 + 5;
const ll MOD = 1e9 + 7;
const ll INF = 1e9;
const ld EPS = 1e-9;



void solve() {
    
}

int main() {
    ios_base::sync_with_stdio(0);
    cin.tie(0); cout.tie(0);
    int tc = 1;
    //cin >> tc;
    for (int t = 1; t <= tc; t++) {
        
        solve();
    }
}
`;
  function insertTemplate() {
    const editor = $('cf-practice-code');
    if (!activeProblem || editor.disabled) return;
    if (editor.value.trim() && editor.value !== CPP_TEMPLATE
      && !window.confirm('Replace your current code with the C++ template?')) return;
    editor.value = CPP_TEMPLATE;
    saveDraft();
    editor.focus();
  }
  async function copyTemplate(event) {
    const button = event.currentTarget;
    try {
      await navigator.clipboard.writeText(CPP_TEMPLATE);
      button.textContent = 'Copied';
    } catch {
      button.textContent = 'Copy blocked: use Insert';
    }
    setTimeout(() => { button.textContent = 'Copy template'; }, 2000);
  }
  function init() {
    $('cf-practice-template-insert')?.addEventListener('click', insertTemplate);
    $('cf-practice-template-copy')?.addEventListener('click', copyTemplate);
    $('cf-practice-close').addEventListener('click', close);
    $('cf-practice-code').addEventListener('input', saveDraft);
    $('cf-practice-draft-conflict')?.addEventListener('click', event => {
      const action = event.target.closest('[data-draft-conflict-choice]')?.dataset.draftConflictChoice;
      if (action) void resolveDraftConflict(action);
    });
    $('cf-practice-draft-history-list')?.addEventListener('click', event => {
      const conflictButton = event.target.closest('[data-draft-conflict-open]');
      if (conflictButton) { void openSavedDraftConflict(conflictButton.dataset.draftConflictOpen); return; }
      const button = event.target.closest('[data-draft-restore]');
      if (button) void restoreDraftVersion(button.dataset.draftRestore);
    });
    $('cf-practice-draft-save-version')?.addEventListener('click', () => void saveNamedDraftVersion());
    if ('BroadcastChannel' in window) {
      try { draftChannel = new BroadcastChannel('limitless-codeforces-drafts-v1'); draftChannel.onmessage = event => void handleRemoteDraftUpdate(event.data); } catch {}
    }
    window.addEventListener('pagehide', () => { void flushDraftSave(); });
    window.addEventListener('beforeunload', event => {
      if (activeProblem && (draftLastSaveStatus === 'failed' || (draftLastSaveStatus === 'pending' && !draftMirrorAvailable))) {
        event.preventDefault();
        event.returnValue = '';
      }
    });
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flushDraftSave(); });
    $('cf-practice-run').addEventListener('click', runSamples);
    $('cf-practice-custom-save').addEventListener('click', saveCustomTestFromForm);
    $('cf-practice-custom-expected').addEventListener('input', () => {
      $('cf-practice-custom-expected').dataset.preserveEmptyExpected = 'false';
    });
    $('cf-practice-custom-cancel').addEventListener('click', resetCustomTestForm);
    $('cf-practice-custom-run').addEventListener('click', runCustomTests);
    $('cf-practice-custom-list').addEventListener('click', async event => {
      const edit = event.target.closest('[data-custom-edit]');
      if (edit) {
        const problemAtStart = activeProblem;
        const generationAtStart = draftGeneration;
        try { await editCustomTest(edit.dataset.customEdit); }
        catch (error) { if (activeProblem === problemAtStart && generationAtStart === draftGeneration) setCustomStatus(customTestStorageFailureMessage(error, 'edit')); }
        return;
      }
      const remove = event.target.closest('[data-custom-remove]');
      if (remove) {
        const problemAtStart = activeProblem;
        const generationAtStart = draftGeneration;
        try { await removeCustomTest(remove.dataset.customRemove); }
        catch (error) { if (activeProblem === problemAtStart && generationAtStart === draftGeneration) setCustomStatus(customTestStorageFailureMessage(error, 'remove')); }
      }
    });
    $('cf-practice-submit').addEventListener('click', submitToCodeforces);
    window.addEventListener('online', () => {
      updateExecutionAvailability();
      if (activeProblem) void renderCustomTests(activeProblem);
      if (activeProblem && statementNeedsRetry) {
        const problem = activeProblem;
        statementNeedsRetry = false;
        void loadProblem(problem);
      }
    });
    window.addEventListener('offline', () => {
      const interrupted = Boolean(activeExecutionController && activeExecutionRequiresNetwork);
      if (activeStatementController) {
        statementNeedsRetry = true;
        activeStatementController.abort();
      }
      if (interrupted) {
        cancelActiveExecution();
        setStatus('Connection lost. The active online execution was cancelled; no verdict was recorded. Reconnect and run the test again.');
      } else if (statementNeedsRetry) {
        setStatus('Connection lost while loading the statement. It will retry when you reconnect.');
      } else if (activeProblem && !providerCanRun(executionProviderFor(samples[0], 'Sample'))) {
        setStatus('Offline. Download the offline compiler first, using the Download compiler button under the editor.');
      }
      updateExecutionAvailability();
    });
    window.addEventListener('limitless:execution-providers-changed', updateExecutionAvailability);
    updateExecutionAvailability();
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && !$('cf-practice-workspace').hidden) close(); });
  }
  // Samples first, then the valid saved custom tests, for the test drawer.
  async function listTests() {
    const problem = activeProblem;
    if (!problem) return [];
    const store = window.LimitlessCodeforcesOffline;
    const saved = store?.listCustomTests ? await store.listCustomTests(problem).catch(() => []) : [];
    if (activeProblem !== problem) return [];
    return samples.map((test, index) => ({ id: 'sample-' + index, label: 'Sample ' + (index + 1), custom: false, test }))
      .concat(saved.filter(test => !store.validateCustomTest(test, problem)).map((test, index) => ({
        id: 'custom-' + test.id,
        label: test.label || ('Custom test ' + (index + 1)),
        custom: true,
        test: { input: test.input, output: test.expectedOutput, comparisonMode: test.comparisonMode || 'tokens' }
      })));
  }
  // Runs the chosen tests, or every listed test when no ids are given.
  async function runTests(ids) {
    const chosen = (await listTests()).filter(item => !ids || ids.includes(item.id));
    return runTestCases(chosen.map(item => ({ ...item.test, label: item.label })), chosen.some(item => item.custom) ? 'Custom' : 'Sample');
  }
  window.LimitlessCodeforcesPractice = {
    listTests,
    runTests,
    close() { return close(); },
    open(problem) {
      rememberWorkspaceReturnFocus();
      setDraftStatus('Saving the previous draft before switching…');
      return loadProblem(problem);
    },
    async preparePackage(problem) {
      const loaded = await loadProblem(problem);
      if (!loaded || activeProblem !== problem || !$('cf-practice-statement').innerHTML.trim()) throw new Error('The problem statement could not be loaded for download.');
      return this.currentPackage();
    },
    currentPackage() {
      if (!activeProblem || !$('cf-practice-statement').querySelector('.problem-statement')) throw new Error('Load a problem statement before downloading it.');
      return { version: 1, problem: { contestId: Number(activeProblem.contestId), index: String(activeProblem.index), name: String(activeProblem.name || 'Codeforces problem'), rating: Number.isFinite(activeProblem.rating) ? activeProblem.rating : null, tags: Array.isArray(activeProblem.tags) ? activeProblem.tags : [], type: Number(activeProblem.contestId) >= 100000 ? 'gym' : 'standard' }, statementHtml: $('cf-practice-statement').innerHTML, samples: samples.slice(), downloadedAt: new Date().toISOString(), sourceUrl: 'https://codeforces.com/' + (Number(activeProblem.contestId) >= 100000 ? 'gym/' + activeProblem.contestId + '/problem/' : 'problemset/problem/' + activeProblem.contestId + '/') + encodeURIComponent(activeProblem.index) };
    },
    async openOffline(pack, source = "external") {
      rememberWorkspaceReturnFocus();
      window.dispatchEvent(new CustomEvent("limitless:codeforces-navigation-started", {
        detail: { source, problemId: pack?.problem ? key(pack.problem) : "" }
      }));
      const validatePackage = window.LimitlessCodeforcesOffline?.validatePackage;
      if (typeof validatePackage === 'function') {
        const invalidReason = validatePackage(pack);
        if (invalidReason) throw new Error('This offline problem package is invalid or unsupported. ' + invalidReason);
      } else if (!pack || pack.version !== 1 || !pack.problem || !Array.isArray(pack.samples) || pack.samples.some(sample => !sample || typeof sample.input !== 'string' || typeof sample.output !== 'string') || typeof pack.statementHtml !== 'string') {
        throw new Error('This offline problem package is invalid or unsupported.');
      }
      const sanitized = sanitizeStatement(pack.statementHtml);
      const switchGeneration = ++draftSwitchGeneration;
      const editor = $('cf-practice-code');
      editor.disabled = true;
      const flushed = await flushDraftSave();
      if (switchGeneration !== draftSwitchGeneration) return false;
      if (!flushed) {
        editor.disabled = Boolean(draftConflict);
        setDraftStatus(draftConflict ? 'Resolve the draft conflict before switching problems.' : 'Draft could not be saved. Keep this problem open and copy your code before leaving.');
        return false;
      }
      activeStatementController?.abort();
      activeStatementController = null;
      statementNeedsRetry = false;
      cancelActiveExecution();
      activeProblem = pack.problem;
      window.dispatchEvent(new CustomEvent("limitless:codeforces-problem-opened", { detail: pack.problem }));
      samples = pack.samples.slice();
      $('cf-practice-workspace').hidden = false;
      $('cf-practice-workspace').scrollIntoView({ behavior: 'smooth', block: 'start' });
      $('cf-practice-title').textContent = pack.problem.name || 'Codeforces problem';
      $('cf-practice-meta').textContent = 'Offline copy · ' + key(pack.problem) + (Number.isFinite(pack.problem.rating) ? ' · ' + pack.problem.rating + ' rating' : '');
      $('cf-practice-statement').innerHTML = sanitized.html;
      renderStatementMath($('cf-practice-statement'));
      $('cf-practice-sample-count').textContent = samples.length + ' saved sample' + (samples.length === 1 ? '' : 's');
      $('cf-practice-sample-list').innerHTML = samples.length ? samples.map((sample, index) => '<article class="cf-practice-sample"><div class="cf-practice-sample-head"><strong>Sample ' + (index + 1) + '</strong><span>Expected output</span></div><pre>' + escapeHtml(sample.input) + '</pre><pre>' + escapeHtml(sample.output) + '</pre></article>').join('') : '<p class="cf-empty">No public samples were saved.</p>';
      editor.value = '';
      editor.disabled = false;
      setDraftStatus('Loading saved draft…');
      void loadDraft(pack.problem);
      $('cf-practice-run-status').textContent = 'Offline problem copy loaded. ' + (pack.assetSummary ? (Number(pack.assetSummary.unavailable) ? Number(pack.assetSummary.unavailable) + ' statement image(s) were not stored and may be missing offline. ' : 'Detected statement images were stored. ') : 'Statement image coverage is unknown. ') + 'Running code requires the offline compiler.';
      $('cf-practice-results').innerHTML = '';
      void renderCustomTests(pack.problem);
      updateExecutionAvailability();
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

