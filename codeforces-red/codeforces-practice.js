(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const DRAFT_PREFIX = 'limitless.codeforces.practice-draft.v1.';
  // This runner checks published samples and learner-authored cases only; Codeforces remains the source of final verdicts.
  let activeProblem = null;
  let samples = [];
  let customTests = [];
  let running = false;
  let activeExecutionController = null;
  let executionGeneration = 0;
  function cancelActiveExecution() {
    executionGeneration++;
    if (!activeExecutionController) return;
    activeExecutionController.abort();
    activeExecutionController = null;
    running = false;
    $('cf-practice-submit').disabled = false;
  }
  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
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
        { left: '$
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
  function setStatus(message) { $('cf-practice-run-status').textContent = message; }
  function setCustomStatus(message) { if ($('cf-practice-custom-status')) $('cf-practice-custom-status').textContent = message; }
  function executionProviderFor(testCase, suiteLabel, sourceCode = $('cf-practice-code')?.value || '') {
    const execution = window.LimitlessCodeforcesExecution;
    if (!execution?.selectProvider || !activeProblem) return null;
    return execution.selectProvider({
      problem: activeProblem,
      sourceCode,
      language: 'cpp17',
      compilerOptions: '-std=gnu++17',
      suiteLabel,
      testCase: testCase || null
    });
  }
  function providerCanRun(provider) {
    return Boolean(provider && (!provider.requiresNetwork || navigator.onLine));
  }
  function updateExecutionAvailability() {
    const sourceReady = Boolean($('cf-practice-code')?.value?.trim());
    const sampleProvider = samples.length ? executionProviderFor(samples[0], 'Sample') : null;
    const canRunSamples = !running && sourceReady && providerCanRun(sampleProvider);
    if ($('cf-practice-run')) $('cf-practice-run').disabled = !canRunSamples;
    if ($('cf-practice-custom-run')) {
      const store = window.LimitlessCodeforcesOffline;
      const valid = activeProblem && store?.validateCustomTest
        ? customTests.find(test => !store.validateCustomTest(test, activeProblem))
        : null;
      const customProvider = valid ? executionProviderFor(valid, 'Custom') : null;
      $('cf-practice-custom-run').disabled = running || !sourceReady || !valid || !providerCanRun(customProvider);
    }
  }
  function resetCustomTestForm() {
    if ($('cf-practice-custom-edit-id')) $('cf-practice-custom-edit-id').value = '';
    if ($('cf-practice-custom-label')) $('cf-practice-custom-label').value = '';
    if ($('cf-practice-custom-input')) $('cf-practice-custom-input').value = '';
    if ($('cf-practice-custom-expected')) $('cf-practice-custom-expected').value = '';
    if ($('cf-practice-custom-save')) $('cf-practice-custom-save').textContent = 'Save custom test';
    if ($('cf-practice-custom-cancel')) $('cf-practice-custom-cancel').hidden = true;
  }
  async function renderCustomTests(problem = activeProblem) {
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
      if (activeProblem !== problem) return;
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
      host.innerHTML = '<p class="cf-empty">Custom tests could not be read: ' + escapeHtml(error.message || 'Storage unavailable.') + '</p>';
      updateExecutionAvailability();
    }
  }
  async function saveCustomTestFromForm() {
    if (!activeProblem) return;
    const store = window.LimitlessCodeforcesOffline;
    if (!store?.saveCustomTest) { setCustomStatus('Custom test storage is unavailable.'); return; }
    const id = $('cf-practice-custom-edit-id').value || undefined;
    const expected = $('cf-practice-custom-expected').value;
    try {
      await store.saveCustomTest(activeProblem, {
        id,
        label: $('cf-practice-custom-label').value,
        input: $('cf-practice-custom-input').value,
        expectedOutput: expected.trim() ? expected : null,
      });
      resetCustomTestForm();
      await renderCustomTests(activeProblem);
      setCustomStatus('Saved on this device. Custom tests stay separate from the downloaded statement and editor draft.');
    } catch (error) { setCustomStatus(error.message || 'Custom test could not be saved.'); }
  }
  async function editCustomTest(id) {
    const store = window.LimitlessCodeforcesOffline;
    const test = await store?.getCustomTest?.(id);
    if (!test) throw new Error('This saved custom test is no longer available.');
    const invalidReason = store.validateCustomTest(test, activeProblem);
    if (invalidReason) throw new Error('This custom test needs repair: ' + invalidReason);
    $('cf-practice-custom-edit-id').value = test.id;
    $('cf-practice-custom-label').value = test.label || '';
    $('cf-practice-custom-input').value = test.input;
    $('cf-practice-custom-expected').value = test.expectedOutput || '';
    $('cf-practice-custom-save').textContent = 'Update custom test';
    $('cf-practice-custom-cancel').hidden = false;
    $('cf-practice-custom-tests').open = true;
    $('cf-practice-custom-input').focus();
    setCustomStatus('Editing saved custom test.');
  }
  async function removeCustomTest(id) {
    const store = window.LimitlessCodeforcesOffline;
    await store.removeCustomTest(id);
    if ($('cf-practice-custom-edit-id').value === id) resetCustomTestForm();
    await renderCustomTests(activeProblem);
    setCustomStatus('Removed custom test. The downloaded problem and editor draft are unchanged.');
  }

  function saveDraft() {
    if (!activeProblem) return;
    try {
      localStorage.setItem(DRAFT_PREFIX + key(activeProblem), $('cf-practice-code').value);
      $('cf-practice-save-status').textContent = 'Draft saved locally';
    } catch {
      $('cf-practice-save-status').textContent = 'Draft could not be saved in this browser';
    }
    updateExecutionAvailability();
  }
  async function loadProblem(problem) {
    cancelActiveExecution();
    activeProblem = problem;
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
    try {
      const response = await fetch('/api/codeforces-problem/' + encodeURIComponent(problem.contestId) + '/' + encodeURIComponent(problem.index), { headers: { Accept: 'text/html' }, cache: 'no-store' });
      if (!response.ok) {
        let message = 'Unable to load the Codeforces statement (HTTP ' + response.status + ').';
        try { const error = await response.json(); if (error.error) message = error.error; } catch {}
        throw new Error(message);
      }
      const parsed = sanitizeStatement(await response.text());
      if (activeProblem !== problem) return;
      samples = parsed.samples;
      $('cf-practice-statement').innerHTML = parsed.html;
      renderStatementMath($('cf-practice-statement'));
      updateExecutionAvailability();
      $('cf-practice-sample-count').textContent = samples.length + ' sample' + (samples.length === 1 ? '' : 's');
      $('cf-practice-sample-list').innerHTML = samples.length ? samples.map((sample, index) =>
        '<article class="cf-practice-sample"><div class="cf-practice-sample-head"><strong>Sample ' + (index + 1) + '</strong><span>Expected output</span></div><pre>' + escapeHtml(sample.input) + '</pre><pre>' + escapeHtml(sample.output) + '</pre></article>'
      ).join('') : '<p class="cf-empty">No sample tests were published in this statement.</p>';
      setStatus(samples.length ? 'Statement loaded · ' + samples.length + ' sample tests ready.' : 'Statement loaded · no sample tests were found.');
      return true;
    } catch (error) {
      // A failed older request must not overwrite the state of a newer problem selection.
      if (activeProblem !== problem) return;
      $('cf-practice-statement').innerHTML = '<p class="cf-empty">' + escapeHtml(error.message || 'Problem statement unavailable.') + '</p>';
      $('cf-practice-sample-list').innerHTML = '<p class="cf-empty">Sample tests are unavailable until the statement loads.</p>';
      $('cf-practice-sample-count').textContent = 'Unavailable';
      setStatus('Problem could not be loaded. Retry by reopening it from the catalogue.');
      return false;
    }
  }
  function close() {
    cancelActiveExecution();
    $('cf-practice-workspace').hidden = true;
    activeProblem = null;
    samples = [];
    customTests = [];
    resetCustomTestForm();
    void renderCustomTests(null);
    updateExecutionAvailability();
  }
  async function runTestCases(testCases, suiteLabel) {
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
        const expected = hasExpected ? normalizeSampleOutput(testCase.output) : null;
        const provider = executionProviderFor(testCase, suiteLabel, source);
        if (!provider) throw new Error('No compatible C++17 execution provider is available for this test.');
        if (provider.requiresNetwork && !navigator.onLine) {
          throw new Error('No compatible local compiler is available offline. Connect to the internet to use Judge0 CE.');
        }
        const card = document.createElement('article');
        card.className = 'cf-practice-result';
        card.innerHTML = '<strong>' + escapeHtml(testLabel) + ' · Running…</strong>';
        $('cf-practice-results').appendChild(card);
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
        const actual = normalizeSampleOutput(result.stdout);
        const compileError = result.compileOutput || result.compile_output || '';
        const runtimeError = result.stderr || '';
        const matches = !hasExpected || actual === expected;
        const accepted = status === 'Accepted' && matches;
        if (accepted) passed++;
        card.className = 'cf-practice-result ' + (accepted ? 'pass' : 'fail');
        card.innerHTML = '<strong>' + (accepted ? '✓ ' : '✕ ') + escapeHtml(testLabel) + ' · ' + escapeHtml(status) + ' · ' + escapeHtml(provider.label || provider.id) + (status === 'Accepted' && hasExpected && !matches ? ' · Output mismatch' : '') + '</strong>' +
          (compileError ? '<pre>' + escapeHtml(compileError) + '</pre>' : '') +
          (runtimeError ? '<pre>' + escapeHtml(runtimeError) + '</pre>' : '') +
          '<span>Expected</span><pre>' + escapeHtml(hasExpected ? expected : 'Not supplied — inspect the received output.') + '</pre>' +
          '<span>Received</span><pre>' + escapeHtml(actual) + '</pre>';
        if (status !== 'Accepted') break;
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
        setStatus(error.message || 'Test execution failed. Check the connection and retry.');
      }
    } finally {
      if (activeExecutionController === controller) {
        activeExecutionController = null;
        running = false;
        updateExecutionAvailability();
        $('cf-practice-submit').disabled = false;
      }
    }
    return completed;
  }
  function runSamples() { return runTestCases(samples, 'Sample'); }
  async function runCustomTests() {
    if (!activeProblem || running) return;
    const store = window.LimitlessCodeforcesOffline;
    if (!store?.listCustomTests) { setCustomStatus('Custom test storage is unavailable.'); return; }
    const problemAtStart = activeProblem;
    try {
      const records = await store.listCustomTests(problemAtStart);
      // The learner may switch problems while IndexedDB is resolving. Never run
      // one problem's saved tests against the newly selected problem.
      if (activeProblem !== problemAtStart) return;
      const valid = records.filter(test => !store.validateCustomTest(test, problemAtStart));
      if (!valid.length) { setCustomStatus('Save a valid custom test before running this suite.'); return; }
      setCustomStatus('Running ' + valid.length + ' custom test(s)…');
      const completed = await runTestCases(valid.map((test, index) => ({
        label: test.label || ('Custom test ' + (index + 1)),
        input: test.input,
        output: test.expectedOutput,
      })), 'Custom');
      if (activeProblem !== problemAtStart) return;
      setCustomStatus(completed ? 'Custom test run finished. See the execution results above.' : 'Custom test execution did not complete. See the status above.');
    } catch (error) {
      if (activeProblem === problemAtStart) setCustomStatus(error.message || 'Custom tests could not be loaded.');
    }
  }
  async function submitToCodeforces() {
    if (!activeProblem) return;
    const code = $('cf-practice-code').value;
    if (!code.trim()) { setStatus('Write a solution before opening Codeforces submission.'); return; }
    const destination = problemUrl(activeProblem);
    window.open(destination, '_blank', 'noopener');
    try {
      await navigator.clipboard.writeText(code);
      setStatus('Solution copied. Complete the submission in the Codeforces form that opened in a new tab. If it did not open, allow pop-ups and try again.');
    } catch {
      setStatus('Could not access the clipboard. Copy the code manually, then open Codeforces to submit.');
    }
  }
  function init() {
    $('cf-practice-close').addEventListener('click', close);
    $('cf-practice-code').addEventListener('input', saveDraft);
    $('cf-practice-run').addEventListener('click', runSamples);
    $('cf-practice-custom-save').addEventListener('click', saveCustomTestFromForm);
    $('cf-practice-custom-cancel').addEventListener('click', resetCustomTestForm);
    $('cf-practice-custom-run').addEventListener('click', runCustomTests);
    $('cf-practice-custom-list').addEventListener('click', async event => {
      const edit = event.target.closest('[data-custom-edit]');
      if (edit) {
        try { await editCustomTest(edit.dataset.customEdit); }
        catch (error) { setCustomStatus(error.message || 'Could not edit this custom test.'); }
        return;
      }
      const remove = event.target.closest('[data-custom-remove]');
      if (remove) {
        try { await removeCustomTest(remove.dataset.customRemove); }
        catch (error) { setCustomStatus(error.message || 'Could not remove this custom test.'); }
      }
    });
    $('cf-practice-submit').addEventListener('click', submitToCodeforces);
    window.addEventListener('online', () => { updateExecutionAvailability(); if (activeProblem) void renderCustomTests(activeProblem); });
    window.addEventListener('offline', updateExecutionAvailability);
    window.addEventListener('limitless:execution-providers-changed', updateExecutionAvailability);
    updateExecutionAvailability();
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && !$('cf-practice-workspace').hidden) close(); });
  }
  window.LimitlessCodeforcesPractice = {
    open(problem) {
      try { $('cf-practice-code').value = localStorage.getItem(DRAFT_PREFIX + key(problem)) || ''; }
      catch { $('cf-practice-code').value = ''; }
      $('cf-practice-save-status').textContent = 'Draft stays in this browser';
      loadProblem(problem);
    },
    async preparePackage(problem) {
      const loaded = await loadProblem(problem);
      if (!loaded || activeProblem !== problem || !$('cf-practice-statement').innerHTML.trim()) throw new Error('The problem statement could not be loaded for download.');
      return this.currentPackage();
    },
    executionEndpoint(token) {
      const execution = window.LimitlessCodeforcesExecution;
      if (!execution?.getJudge0Endpoint) throw new Error('The code-execution provider interface is unavailable.');
      return execution.getJudge0Endpoint(token);
    },
    currentPackage() {
      if (!activeProblem || !$('cf-practice-statement').querySelector('.problem-statement')) throw new Error('Load a problem statement before downloading it.');
      return { version: 1, problem: { contestId: Number(activeProblem.contestId), index: String(activeProblem.index), name: String(activeProblem.name || 'Codeforces problem'), rating: Number.isFinite(activeProblem.rating) ? activeProblem.rating : null, tags: Array.isArray(activeProblem.tags) ? activeProblem.tags : [], type: Number(activeProblem.contestId) >= 100000 ? 'gym' : 'standard' }, statementHtml: $('cf-practice-statement').innerHTML, samples: samples.slice(), downloadedAt: new Date().toISOString(), sourceUrl: 'https://codeforces.com/' + (Number(activeProblem.contestId) >= 100000 ? 'gym/' + activeProblem.contestId + '/problem/' : 'problemset/problem/' + activeProblem.contestId + '/') + encodeURIComponent(activeProblem.index) };
    },
    openOffline(pack) {
      const validatePackage = window.LimitlessCodeforcesOffline?.validatePackage;
      if (typeof validatePackage === 'function') {
        const invalidReason = validatePackage(pack);
        if (invalidReason) throw new Error('This offline problem package is invalid or unsupported. ' + invalidReason);
      } else if (!pack || pack.version !== 1 || !pack.problem || !Array.isArray(pack.samples) || pack.samples.some(sample => !sample || typeof sample.input !== 'string' || typeof sample.output !== 'string') || typeof pack.statementHtml !== 'string') {
        throw new Error('This offline problem package is invalid or unsupported.');
      }
      const sanitized = sanitizeStatement(pack.statementHtml);
      cancelActiveExecution();
      activeProblem = pack.problem;
      samples = pack.samples.slice();
      $('cf-practice-workspace').hidden = false;
      $('cf-practice-workspace').scrollIntoView({ behavior: 'smooth', block: 'start' });
      $('cf-practice-title').textContent = pack.problem.name || 'Codeforces problem';
      $('cf-practice-meta').textContent = 'Offline copy · ' + key(pack.problem) + (Number.isFinite(pack.problem.rating) ? ' · ' + pack.problem.rating + ' rating' : '');
      $('cf-practice-statement').innerHTML = sanitized.html;
      renderStatementMath($('cf-practice-statement'));
      $('cf-practice-sample-count').textContent = samples.length + ' saved sample' + (samples.length === 1 ? '' : 's');
      $('cf-practice-sample-list').innerHTML = samples.length ? samples.map((sample, index) => '<article class="cf-practice-sample"><div class="cf-practice-sample-head"><strong>Sample ' + (index + 1) + '</strong><span>Expected output</span></div><pre>' + escapeHtml(sample.input) + '</pre><pre>' + escapeHtml(sample.output) + '</pre></article>').join('') : '<p class="cf-empty">No public samples were saved.</p>';
      try { $('cf-practice-code').value = localStorage.getItem(DRAFT_PREFIX + key(pack.problem)) || ''; } catch { $('cf-practice-code').value = ''; }
      $('cf-practice-save-status').textContent = 'Draft stays on this device';
      $('cf-practice-run-status').textContent = 'Offline problem copy loaded. ' + (pack.assetSummary ? (Number(pack.assetSummary.unavailable) ? Number(pack.assetSummary.unavailable) + ' statement image(s) were not stored and may be missing offline. ' : 'Detected statement images were stored. ') : 'Statement image coverage is unknown. ') + 'Running code still requires an execution runtime and an internet connection.';
      $('cf-practice-results').innerHTML = '';
      void renderCustomTests(pack.problem);
      updateExecutionAvailability();
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();, right: '$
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
  function setStatus(message) { $('cf-practice-run-status').textContent = message; }
  function setCustomStatus(message) { if ($('cf-practice-custom-status')) $('cf-practice-custom-status').textContent = message; }
  function executionProviderFor(testCase, suiteLabel, sourceCode = $('cf-practice-code')?.value || '') {
    const execution = window.LimitlessCodeforcesExecution;
    if (!execution?.selectProvider || !activeProblem) return null;
    return execution.selectProvider({
      problem: activeProblem,
      sourceCode,
      language: 'cpp17',
      compilerOptions: '-std=gnu++17',
      suiteLabel,
      testCase: testCase || null
    });
  }
  function providerCanRun(provider) {
    return Boolean(provider && (!provider.requiresNetwork || navigator.onLine));
  }
  function updateExecutionAvailability() {
    const sourceReady = Boolean($('cf-practice-code')?.value?.trim());
    const sampleProvider = samples.length ? executionProviderFor(samples[0], 'Sample') : null;
    const canRunSamples = !running && sourceReady && providerCanRun(sampleProvider);
    if ($('cf-practice-run')) $('cf-practice-run').disabled = !canRunSamples;
    if ($('cf-practice-custom-run')) {
      const store = window.LimitlessCodeforcesOffline;
      const valid = activeProblem && store?.validateCustomTest
        ? customTests.find(test => !store.validateCustomTest(test, activeProblem))
        : null;
      const customProvider = valid ? executionProviderFor(valid, 'Custom') : null;
      $('cf-practice-custom-run').disabled = running || !sourceReady || !valid || !providerCanRun(customProvider);
    }
  }
  function resetCustomTestForm() {
    if ($('cf-practice-custom-edit-id')) $('cf-practice-custom-edit-id').value = '';
    if ($('cf-practice-custom-label')) $('cf-practice-custom-label').value = '';
    if ($('cf-practice-custom-input')) $('cf-practice-custom-input').value = '';
    if ($('cf-practice-custom-expected')) $('cf-practice-custom-expected').value = '';
    if ($('cf-practice-custom-save')) $('cf-practice-custom-save').textContent = 'Save custom test';
    if ($('cf-practice-custom-cancel')) $('cf-practice-custom-cancel').hidden = true;
  }
  async function renderCustomTests(problem = activeProblem) {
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
      if (activeProblem !== problem) return;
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
      host.innerHTML = '<p class="cf-empty">Custom tests could not be read: ' + escapeHtml(error.message || 'Storage unavailable.') + '</p>';
      updateExecutionAvailability();
    }
  }
  async function saveCustomTestFromForm() {
    if (!activeProblem) return;
    const store = window.LimitlessCodeforcesOffline;
    if (!store?.saveCustomTest) { setCustomStatus('Custom test storage is unavailable.'); return; }
    const id = $('cf-practice-custom-edit-id').value || undefined;
    const expected = $('cf-practice-custom-expected').value;
    try {
      await store.saveCustomTest(activeProblem, {
        id,
        label: $('cf-practice-custom-label').value,
        input: $('cf-practice-custom-input').value,
        expectedOutput: expected.trim() ? expected : null,
      });
      resetCustomTestForm();
      await renderCustomTests(activeProblem);
      setCustomStatus('Saved on this device. Custom tests stay separate from the downloaded statement and editor draft.');
    } catch (error) { setCustomStatus(error.message || 'Custom test could not be saved.'); }
  }
  async function editCustomTest(id) {
    const store = window.LimitlessCodeforcesOffline;
    const test = await store?.getCustomTest?.(id);
    if (!test) throw new Error('This saved custom test is no longer available.');
    const invalidReason = store.validateCustomTest(test, activeProblem);
    if (invalidReason) throw new Error('This custom test needs repair: ' + invalidReason);
    $('cf-practice-custom-edit-id').value = test.id;
    $('cf-practice-custom-label').value = test.label || '';
    $('cf-practice-custom-input').value = test.input;
    $('cf-practice-custom-expected').value = test.expectedOutput || '';
    $('cf-practice-custom-save').textContent = 'Update custom test';
    $('cf-practice-custom-cancel').hidden = false;
    $('cf-practice-custom-tests').open = true;
    $('cf-practice-custom-input').focus();
    setCustomStatus('Editing saved custom test.');
  }
  async function removeCustomTest(id) {
    const store = window.LimitlessCodeforcesOffline;
    await store.removeCustomTest(id);
    if ($('cf-practice-custom-edit-id').value === id) resetCustomTestForm();
    await renderCustomTests(activeProblem);
    setCustomStatus('Removed custom test. The downloaded problem and editor draft are unchanged.');
  }

  function saveDraft() {
    if (!activeProblem) return;
    try {
      localStorage.setItem(DRAFT_PREFIX + key(activeProblem), $('cf-practice-code').value);
      $('cf-practice-save-status').textContent = 'Draft saved locally';
    } catch {
      $('cf-practice-save-status').textContent = 'Draft could not be saved in this browser';
    }
    updateExecutionAvailability();
  }
  async function loadProblem(problem) {
    cancelActiveExecution();
    activeProblem = problem;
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
    try {
      const response = await fetch('/api/codeforces-problem/' + encodeURIComponent(problem.contestId) + '/' + encodeURIComponent(problem.index), { headers: { Accept: 'text/html' }, cache: 'no-store' });
      if (!response.ok) {
        let message = 'Unable to load the Codeforces statement (HTTP ' + response.status + ').';
        try { const error = await response.json(); if (error.error) message = error.error; } catch {}
        throw new Error(message);
      }
      const parsed = sanitizeStatement(await response.text());
      if (activeProblem !== problem) return;
      samples = parsed.samples;
      $('cf-practice-statement').innerHTML = parsed.html;
      updateExecutionAvailability();
      $('cf-practice-sample-count').textContent = samples.length + ' sample' + (samples.length === 1 ? '' : 's');
      $('cf-practice-sample-list').innerHTML = samples.length ? samples.map((sample, index) =>
        '<article class="cf-practice-sample"><div class="cf-practice-sample-head"><strong>Sample ' + (index + 1) + '</strong><span>Expected output</span></div><pre>' + escapeHtml(sample.input) + '</pre><pre>' + escapeHtml(sample.output) + '</pre></article>'
      ).join('') : '<p class="cf-empty">No sample tests were published in this statement.</p>';
      setStatus(samples.length ? 'Statement loaded · ' + samples.length + ' sample tests ready.' : 'Statement loaded · no sample tests were found.');
      return true;
    } catch (error) {
      // A failed older request must not overwrite the state of a newer problem selection.
      if (activeProblem !== problem) return;
      $('cf-practice-statement').innerHTML = '<p class="cf-empty">' + escapeHtml(error.message || 'Problem statement unavailable.') + '</p>';
      $('cf-practice-sample-list').innerHTML = '<p class="cf-empty">Sample tests are unavailable until the statement loads.</p>';
      $('cf-practice-sample-count').textContent = 'Unavailable';
      setStatus('Problem could not be loaded. Retry by reopening it from the catalogue.');
      return false;
    }
  }
  function close() {
    cancelActiveExecution();
    $('cf-practice-workspace').hidden = true;
    activeProblem = null;
    samples = [];
    customTests = [];
    resetCustomTestForm();
    void renderCustomTests(null);
    updateExecutionAvailability();
  }
  async function runTestCases(testCases, suiteLabel) {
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
        const expected = hasExpected ? normalizeSampleOutput(testCase.output) : null;
        const provider = executionProviderFor(testCase, suiteLabel, source);
        if (!provider) throw new Error('No compatible C++17 execution provider is available for this test.');
        if (provider.requiresNetwork && !navigator.onLine) {
          throw new Error('No compatible local compiler is available offline. Connect to the internet to use Judge0 CE.');
        }
        const card = document.createElement('article');
        card.className = 'cf-practice-result';
        card.innerHTML = '<strong>' + escapeHtml(testLabel) + ' · Running…</strong>';
        $('cf-practice-results').appendChild(card);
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
        const actual = normalizeSampleOutput(result.stdout);
        const compileError = result.compileOutput || result.compile_output || '';
        const runtimeError = result.stderr || '';
        const matches = !hasExpected || actual === expected;
        const accepted = status === 'Accepted' && matches;
        if (accepted) passed++;
        card.className = 'cf-practice-result ' + (accepted ? 'pass' : 'fail');
        card.innerHTML = '<strong>' + (accepted ? '✓ ' : '✕ ') + escapeHtml(testLabel) + ' · ' + escapeHtml(status) + ' · ' + escapeHtml(provider.label || provider.id) + (status === 'Accepted' && hasExpected && !matches ? ' · Output mismatch' : '') + '</strong>' +
          (compileError ? '<pre>' + escapeHtml(compileError) + '</pre>' : '') +
          (runtimeError ? '<pre>' + escapeHtml(runtimeError) + '</pre>' : '') +
          '<span>Expected</span><pre>' + escapeHtml(hasExpected ? expected : 'Not supplied — inspect the received output.') + '</pre>' +
          '<span>Received</span><pre>' + escapeHtml(actual) + '</pre>';
        if (status !== 'Accepted') break;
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
        setStatus(error.message || 'Test execution failed. Check the connection and retry.');
      }
    } finally {
      if (activeExecutionController === controller) {
        activeExecutionController = null;
        running = false;
        updateExecutionAvailability();
        $('cf-practice-submit').disabled = false;
      }
    }
    return completed;
  }
  function runSamples() { return runTestCases(samples, 'Sample'); }
  async function runCustomTests() {
    if (!activeProblem || running) return;
    const store = window.LimitlessCodeforcesOffline;
    if (!store?.listCustomTests) { setCustomStatus('Custom test storage is unavailable.'); return; }
    const problemAtStart = activeProblem;
    try {
      const records = await store.listCustomTests(problemAtStart);
      // The learner may switch problems while IndexedDB is resolving. Never run
      // one problem's saved tests against the newly selected problem.
      if (activeProblem !== problemAtStart) return;
      const valid = records.filter(test => !store.validateCustomTest(test, problemAtStart));
      if (!valid.length) { setCustomStatus('Save a valid custom test before running this suite.'); return; }
      setCustomStatus('Running ' + valid.length + ' custom test(s)…');
      const completed = await runTestCases(valid.map((test, index) => ({
        label: test.label || ('Custom test ' + (index + 1)),
        input: test.input,
        output: test.expectedOutput,
      })), 'Custom');
      if (activeProblem !== problemAtStart) return;
      setCustomStatus(completed ? 'Custom test run finished. See the execution results above.' : 'Custom test execution did not complete. See the status above.');
    } catch (error) {
      if (activeProblem === problemAtStart) setCustomStatus(error.message || 'Custom tests could not be loaded.');
    }
  }
  async function submitToCodeforces() {
    if (!activeProblem) return;
    const code = $('cf-practice-code').value;
    if (!code.trim()) { setStatus('Write a solution before opening Codeforces submission.'); return; }
    const destination = problemUrl(activeProblem);
    window.open(destination, '_blank', 'noopener');
    try {
      await navigator.clipboard.writeText(code);
      setStatus('Solution copied. Complete the submission in the Codeforces form that opened in a new tab. If it did not open, allow pop-ups and try again.');
    } catch {
      setStatus('Could not access the clipboard. Copy the code manually, then open Codeforces to submit.');
    }
  }
  function init() {
    $('cf-practice-close').addEventListener('click', close);
    $('cf-practice-code').addEventListener('input', saveDraft);
    $('cf-practice-run').addEventListener('click', runSamples);
    $('cf-practice-custom-save').addEventListener('click', saveCustomTestFromForm);
    $('cf-practice-custom-cancel').addEventListener('click', resetCustomTestForm);
    $('cf-practice-custom-run').addEventListener('click', runCustomTests);
    $('cf-practice-custom-list').addEventListener('click', async event => {
      const edit = event.target.closest('[data-custom-edit]');
      if (edit) {
        try { await editCustomTest(edit.dataset.customEdit); }
        catch (error) { setCustomStatus(error.message || 'Could not edit this custom test.'); }
        return;
      }
      const remove = event.target.closest('[data-custom-remove]');
      if (remove) {
        try { await removeCustomTest(remove.dataset.customRemove); }
        catch (error) { setCustomStatus(error.message || 'Could not remove this custom test.'); }
      }
    });
    $('cf-practice-submit').addEventListener('click', submitToCodeforces);
    window.addEventListener('online', () => { updateExecutionAvailability(); if (activeProblem) void renderCustomTests(activeProblem); });
    window.addEventListener('offline', updateExecutionAvailability);
    window.addEventListener('limitless:execution-providers-changed', updateExecutionAvailability);
    updateExecutionAvailability();
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && !$('cf-practice-workspace').hidden) close(); });
  }
  window.LimitlessCodeforcesPractice = {
    open(problem) {
      try { $('cf-practice-code').value = localStorage.getItem(DRAFT_PREFIX + key(problem)) || ''; }
      catch { $('cf-practice-code').value = ''; }
      $('cf-practice-save-status').textContent = 'Draft stays in this browser';
      loadProblem(problem);
    },
    async preparePackage(problem) {
      const loaded = await loadProblem(problem);
      if (!loaded || activeProblem !== problem || !$('cf-practice-statement').innerHTML.trim()) throw new Error('The problem statement could not be loaded for download.');
      return this.currentPackage();
    },
    executionEndpoint(token) {
      const execution = window.LimitlessCodeforcesExecution;
      if (!execution?.getJudge0Endpoint) throw new Error('The code-execution provider interface is unavailable.');
      return execution.getJudge0Endpoint(token);
    },
    currentPackage() {
      if (!activeProblem || !$('cf-practice-statement').querySelector('.problem-statement')) throw new Error('Load a problem statement before downloading it.');
      return { version: 1, problem: { contestId: Number(activeProblem.contestId), index: String(activeProblem.index), name: String(activeProblem.name || 'Codeforces problem'), rating: Number.isFinite(activeProblem.rating) ? activeProblem.rating : null, tags: Array.isArray(activeProblem.tags) ? activeProblem.tags : [], type: Number(activeProblem.contestId) >= 100000 ? 'gym' : 'standard' }, statementHtml: $('cf-practice-statement').innerHTML, samples: samples.slice(), downloadedAt: new Date().toISOString(), sourceUrl: 'https://codeforces.com/' + (Number(activeProblem.contestId) >= 100000 ? 'gym/' + activeProblem.contestId + '/problem/' : 'problemset/problem/' + activeProblem.contestId + '/') + encodeURIComponent(activeProblem.index) };
    },
    openOffline(pack) {
      const validatePackage = window.LimitlessCodeforcesOffline?.validatePackage;
      if (typeof validatePackage === 'function') {
        const invalidReason = validatePackage(pack);
        if (invalidReason) throw new Error('This offline problem package is invalid or unsupported. ' + invalidReason);
      } else if (!pack || pack.version !== 1 || !pack.problem || !Array.isArray(pack.samples) || pack.samples.some(sample => !sample || typeof sample.input !== 'string' || typeof sample.output !== 'string') || typeof pack.statementHtml !== 'string') {
        throw new Error('This offline problem package is invalid or unsupported.');
      }
      const sanitized = sanitizeStatement(pack.statementHtml);
      cancelActiveExecution();
      activeProblem = pack.problem;
      samples = pack.samples.slice();
      $('cf-practice-workspace').hidden = false;
      $('cf-practice-workspace').scrollIntoView({ behavior: 'smooth', block: 'start' });
      $('cf-practice-title').textContent = pack.problem.name || 'Codeforces problem';
      $('cf-practice-meta').textContent = 'Offline copy · ' + key(pack.problem) + (Number.isFinite(pack.problem.rating) ? ' · ' + pack.problem.rating + ' rating' : '');
      $('cf-practice-statement').innerHTML = sanitized.html;
      $('cf-practice-sample-count').textContent = samples.length + ' saved sample' + (samples.length === 1 ? '' : 's');
      $('cf-practice-sample-list').innerHTML = samples.length ? samples.map((sample, index) => '<article class="cf-practice-sample"><div class="cf-practice-sample-head"><strong>Sample ' + (index + 1) + '</strong><span>Expected output</span></div><pre>' + escapeHtml(sample.input) + '</pre><pre>' + escapeHtml(sample.output) + '</pre></article>').join('') : '<p class="cf-empty">No public samples were saved.</p>';
      try { $('cf-practice-code').value = localStorage.getItem(DRAFT_PREFIX + key(pack.problem)) || ''; } catch { $('cf-practice-code').value = ''; }
      $('cf-practice-save-status').textContent = 'Draft stays on this device';
      $('cf-practice-run-status').textContent = 'Offline problem copy loaded. ' + (pack.assetSummary ? (Number(pack.assetSummary.unavailable) ? Number(pack.assetSummary.unavailable) + ' statement image(s) were not stored and may be missing offline. ' : 'Detected statement images were stored. ') : 'Statement image coverage is unknown. ') + 'Running code still requires an execution runtime and an internet connection.';
      $('cf-practice-results').innerHTML = '';
      void renderCustomTests(pack.problem);
      updateExecutionAvailability();
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();, display: false },
        { left: '\\\\[', right: '\\\\]', display: true },
        { left: '\\\\(', right: '\\\\)', display: false }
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
  function setStatus(message) { $('cf-practice-run-status').textContent = message; }
  function setCustomStatus(message) { if ($('cf-practice-custom-status')) $('cf-practice-custom-status').textContent = message; }
  function executionProviderFor(testCase, suiteLabel, sourceCode = $('cf-practice-code')?.value || '') {
    const execution = window.LimitlessCodeforcesExecution;
    if (!execution?.selectProvider || !activeProblem) return null;
    return execution.selectProvider({
      problem: activeProblem,
      sourceCode,
      language: 'cpp17',
      compilerOptions: '-std=gnu++17',
      suiteLabel,
      testCase: testCase || null
    });
  }
  function providerCanRun(provider) {
    return Boolean(provider && (!provider.requiresNetwork || navigator.onLine));
  }
  function updateExecutionAvailability() {
    const sourceReady = Boolean($('cf-practice-code')?.value?.trim());
    const sampleProvider = samples.length ? executionProviderFor(samples[0], 'Sample') : null;
    const canRunSamples = !running && sourceReady && providerCanRun(sampleProvider);
    if ($('cf-practice-run')) $('cf-practice-run').disabled = !canRunSamples;
    if ($('cf-practice-custom-run')) {
      const store = window.LimitlessCodeforcesOffline;
      const valid = activeProblem && store?.validateCustomTest
        ? customTests.find(test => !store.validateCustomTest(test, activeProblem))
        : null;
      const customProvider = valid ? executionProviderFor(valid, 'Custom') : null;
      $('cf-practice-custom-run').disabled = running || !sourceReady || !valid || !providerCanRun(customProvider);
    }
  }
  function resetCustomTestForm() {
    if ($('cf-practice-custom-edit-id')) $('cf-practice-custom-edit-id').value = '';
    if ($('cf-practice-custom-label')) $('cf-practice-custom-label').value = '';
    if ($('cf-practice-custom-input')) $('cf-practice-custom-input').value = '';
    if ($('cf-practice-custom-expected')) $('cf-practice-custom-expected').value = '';
    if ($('cf-practice-custom-save')) $('cf-practice-custom-save').textContent = 'Save custom test';
    if ($('cf-practice-custom-cancel')) $('cf-practice-custom-cancel').hidden = true;
  }
  async function renderCustomTests(problem = activeProblem) {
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
      if (activeProblem !== problem) return;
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
      host.innerHTML = '<p class="cf-empty">Custom tests could not be read: ' + escapeHtml(error.message || 'Storage unavailable.') + '</p>';
      updateExecutionAvailability();
    }
  }
  async function saveCustomTestFromForm() {
    if (!activeProblem) return;
    const store = window.LimitlessCodeforcesOffline;
    if (!store?.saveCustomTest) { setCustomStatus('Custom test storage is unavailable.'); return; }
    const id = $('cf-practice-custom-edit-id').value || undefined;
    const expected = $('cf-practice-custom-expected').value;
    try {
      await store.saveCustomTest(activeProblem, {
        id,
        label: $('cf-practice-custom-label').value,
        input: $('cf-practice-custom-input').value,
        expectedOutput: expected.trim() ? expected : null,
      });
      resetCustomTestForm();
      await renderCustomTests(activeProblem);
      setCustomStatus('Saved on this device. Custom tests stay separate from the downloaded statement and editor draft.');
    } catch (error) { setCustomStatus(error.message || 'Custom test could not be saved.'); }
  }
  async function editCustomTest(id) {
    const store = window.LimitlessCodeforcesOffline;
    const test = await store?.getCustomTest?.(id);
    if (!test) throw new Error('This saved custom test is no longer available.');
    const invalidReason = store.validateCustomTest(test, activeProblem);
    if (invalidReason) throw new Error('This custom test needs repair: ' + invalidReason);
    $('cf-practice-custom-edit-id').value = test.id;
    $('cf-practice-custom-label').value = test.label || '';
    $('cf-practice-custom-input').value = test.input;
    $('cf-practice-custom-expected').value = test.expectedOutput || '';
    $('cf-practice-custom-save').textContent = 'Update custom test';
    $('cf-practice-custom-cancel').hidden = false;
    $('cf-practice-custom-tests').open = true;
    $('cf-practice-custom-input').focus();
    setCustomStatus('Editing saved custom test.');
  }
  async function removeCustomTest(id) {
    const store = window.LimitlessCodeforcesOffline;
    await store.removeCustomTest(id);
    if ($('cf-practice-custom-edit-id').value === id) resetCustomTestForm();
    await renderCustomTests(activeProblem);
    setCustomStatus('Removed custom test. The downloaded problem and editor draft are unchanged.');
  }

  function saveDraft() {
    if (!activeProblem) return;
    try {
      localStorage.setItem(DRAFT_PREFIX + key(activeProblem), $('cf-practice-code').value);
      $('cf-practice-save-status').textContent = 'Draft saved locally';
    } catch {
      $('cf-practice-save-status').textContent = 'Draft could not be saved in this browser';
    }
    updateExecutionAvailability();
  }
  async function loadProblem(problem) {
    cancelActiveExecution();
    activeProblem = problem;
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
    try {
      const response = await fetch('/api/codeforces-problem/' + encodeURIComponent(problem.contestId) + '/' + encodeURIComponent(problem.index), { headers: { Accept: 'text/html' }, cache: 'no-store' });
      if (!response.ok) {
        let message = 'Unable to load the Codeforces statement (HTTP ' + response.status + ').';
        try { const error = await response.json(); if (error.error) message = error.error; } catch {}
        throw new Error(message);
      }
      const parsed = sanitizeStatement(await response.text());
      if (activeProblem !== problem) return;
      samples = parsed.samples;
      $('cf-practice-statement').innerHTML = parsed.html;
      updateExecutionAvailability();
      $('cf-practice-sample-count').textContent = samples.length + ' sample' + (samples.length === 1 ? '' : 's');
      $('cf-practice-sample-list').innerHTML = samples.length ? samples.map((sample, index) =>
        '<article class="cf-practice-sample"><div class="cf-practice-sample-head"><strong>Sample ' + (index + 1) + '</strong><span>Expected output</span></div><pre>' + escapeHtml(sample.input) + '</pre><pre>' + escapeHtml(sample.output) + '</pre></article>'
      ).join('') : '<p class="cf-empty">No sample tests were published in this statement.</p>';
      setStatus(samples.length ? 'Statement loaded · ' + samples.length + ' sample tests ready.' : 'Statement loaded · no sample tests were found.');
      return true;
    } catch (error) {
      // A failed older request must not overwrite the state of a newer problem selection.
      if (activeProblem !== problem) return;
      $('cf-practice-statement').innerHTML = '<p class="cf-empty">' + escapeHtml(error.message || 'Problem statement unavailable.') + '</p>';
      $('cf-practice-sample-list').innerHTML = '<p class="cf-empty">Sample tests are unavailable until the statement loads.</p>';
      $('cf-practice-sample-count').textContent = 'Unavailable';
      setStatus('Problem could not be loaded. Retry by reopening it from the catalogue.');
      return false;
    }
  }
  function close() {
    cancelActiveExecution();
    $('cf-practice-workspace').hidden = true;
    activeProblem = null;
    samples = [];
    customTests = [];
    resetCustomTestForm();
    void renderCustomTests(null);
    updateExecutionAvailability();
  }
  async function runTestCases(testCases, suiteLabel) {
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
        const expected = hasExpected ? normalizeSampleOutput(testCase.output) : null;
        const provider = executionProviderFor(testCase, suiteLabel, source);
        if (!provider) throw new Error('No compatible C++17 execution provider is available for this test.');
        if (provider.requiresNetwork && !navigator.onLine) {
          throw new Error('No compatible local compiler is available offline. Connect to the internet to use Judge0 CE.');
        }
        const card = document.createElement('article');
        card.className = 'cf-practice-result';
        card.innerHTML = '<strong>' + escapeHtml(testLabel) + ' · Running…</strong>';
        $('cf-practice-results').appendChild(card);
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
        const actual = normalizeSampleOutput(result.stdout);
        const compileError = result.compileOutput || result.compile_output || '';
        const runtimeError = result.stderr || '';
        const matches = !hasExpected || actual === expected;
        const accepted = status === 'Accepted' && matches;
        if (accepted) passed++;
        card.className = 'cf-practice-result ' + (accepted ? 'pass' : 'fail');
        card.innerHTML = '<strong>' + (accepted ? '✓ ' : '✕ ') + escapeHtml(testLabel) + ' · ' + escapeHtml(status) + ' · ' + escapeHtml(provider.label || provider.id) + (status === 'Accepted' && hasExpected && !matches ? ' · Output mismatch' : '') + '</strong>' +
          (compileError ? '<pre>' + escapeHtml(compileError) + '</pre>' : '') +
          (runtimeError ? '<pre>' + escapeHtml(runtimeError) + '</pre>' : '') +
          '<span>Expected</span><pre>' + escapeHtml(hasExpected ? expected : 'Not supplied — inspect the received output.') + '</pre>' +
          '<span>Received</span><pre>' + escapeHtml(actual) + '</pre>';
        if (status !== 'Accepted') break;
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
        setStatus(error.message || 'Test execution failed. Check the connection and retry.');
      }
    } finally {
      if (activeExecutionController === controller) {
        activeExecutionController = null;
        running = false;
        updateExecutionAvailability();
        $('cf-practice-submit').disabled = false;
      }
    }
    return completed;
  }
  function runSamples() { return runTestCases(samples, 'Sample'); }
  async function runCustomTests() {
    if (!activeProblem || running) return;
    const store = window.LimitlessCodeforcesOffline;
    if (!store?.listCustomTests) { setCustomStatus('Custom test storage is unavailable.'); return; }
    const problemAtStart = activeProblem;
    try {
      const records = await store.listCustomTests(problemAtStart);
      // The learner may switch problems while IndexedDB is resolving. Never run
      // one problem's saved tests against the newly selected problem.
      if (activeProblem !== problemAtStart) return;
      const valid = records.filter(test => !store.validateCustomTest(test, problemAtStart));
      if (!valid.length) { setCustomStatus('Save a valid custom test before running this suite.'); return; }
      setCustomStatus('Running ' + valid.length + ' custom test(s)…');
      const completed = await runTestCases(valid.map((test, index) => ({
        label: test.label || ('Custom test ' + (index + 1)),
        input: test.input,
        output: test.expectedOutput,
      })), 'Custom');
      if (activeProblem !== problemAtStart) return;
      setCustomStatus(completed ? 'Custom test run finished. See the execution results above.' : 'Custom test execution did not complete. See the status above.');
    } catch (error) {
      if (activeProblem === problemAtStart) setCustomStatus(error.message || 'Custom tests could not be loaded.');
    }
  }
  async function submitToCodeforces() {
    if (!activeProblem) return;
    const code = $('cf-practice-code').value;
    if (!code.trim()) { setStatus('Write a solution before opening Codeforces submission.'); return; }
    const destination = problemUrl(activeProblem);
    window.open(destination, '_blank', 'noopener');
    try {
      await navigator.clipboard.writeText(code);
      setStatus('Solution copied. Complete the submission in the Codeforces form that opened in a new tab. If it did not open, allow pop-ups and try again.');
    } catch {
      setStatus('Could not access the clipboard. Copy the code manually, then open Codeforces to submit.');
    }
  }
  function init() {
    $('cf-practice-close').addEventListener('click', close);
    $('cf-practice-code').addEventListener('input', saveDraft);
    $('cf-practice-run').addEventListener('click', runSamples);
    $('cf-practice-custom-save').addEventListener('click', saveCustomTestFromForm);
    $('cf-practice-custom-cancel').addEventListener('click', resetCustomTestForm);
    $('cf-practice-custom-run').addEventListener('click', runCustomTests);
    $('cf-practice-custom-list').addEventListener('click', async event => {
      const edit = event.target.closest('[data-custom-edit]');
      if (edit) {
        try { await editCustomTest(edit.dataset.customEdit); }
        catch (error) { setCustomStatus(error.message || 'Could not edit this custom test.'); }
        return;
      }
      const remove = event.target.closest('[data-custom-remove]');
      if (remove) {
        try { await removeCustomTest(remove.dataset.customRemove); }
        catch (error) { setCustomStatus(error.message || 'Could not remove this custom test.'); }
      }
    });
    $('cf-practice-submit').addEventListener('click', submitToCodeforces);
    window.addEventListener('online', () => { updateExecutionAvailability(); if (activeProblem) void renderCustomTests(activeProblem); });
    window.addEventListener('offline', updateExecutionAvailability);
    window.addEventListener('limitless:execution-providers-changed', updateExecutionAvailability);
    updateExecutionAvailability();
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && !$('cf-practice-workspace').hidden) close(); });
  }
  window.LimitlessCodeforcesPractice = {
    open(problem) {
      try { $('cf-practice-code').value = localStorage.getItem(DRAFT_PREFIX + key(problem)) || ''; }
      catch { $('cf-practice-code').value = ''; }
      $('cf-practice-save-status').textContent = 'Draft stays in this browser';
      loadProblem(problem);
    },
    async preparePackage(problem) {
      const loaded = await loadProblem(problem);
      if (!loaded || activeProblem !== problem || !$('cf-practice-statement').innerHTML.trim()) throw new Error('The problem statement could not be loaded for download.');
      return this.currentPackage();
    },
    executionEndpoint(token) {
      const execution = window.LimitlessCodeforcesExecution;
      if (!execution?.getJudge0Endpoint) throw new Error('The code-execution provider interface is unavailable.');
      return execution.getJudge0Endpoint(token);
    },
    currentPackage() {
      if (!activeProblem || !$('cf-practice-statement').querySelector('.problem-statement')) throw new Error('Load a problem statement before downloading it.');
      return { version: 1, problem: { contestId: Number(activeProblem.contestId), index: String(activeProblem.index), name: String(activeProblem.name || 'Codeforces problem'), rating: Number.isFinite(activeProblem.rating) ? activeProblem.rating : null, tags: Array.isArray(activeProblem.tags) ? activeProblem.tags : [], type: Number(activeProblem.contestId) >= 100000 ? 'gym' : 'standard' }, statementHtml: $('cf-practice-statement').innerHTML, samples: samples.slice(), downloadedAt: new Date().toISOString(), sourceUrl: 'https://codeforces.com/' + (Number(activeProblem.contestId) >= 100000 ? 'gym/' + activeProblem.contestId + '/problem/' : 'problemset/problem/' + activeProblem.contestId + '/') + encodeURIComponent(activeProblem.index) };
    },
    openOffline(pack) {
      const validatePackage = window.LimitlessCodeforcesOffline?.validatePackage;
      if (typeof validatePackage === 'function') {
        const invalidReason = validatePackage(pack);
        if (invalidReason) throw new Error('This offline problem package is invalid or unsupported. ' + invalidReason);
      } else if (!pack || pack.version !== 1 || !pack.problem || !Array.isArray(pack.samples) || pack.samples.some(sample => !sample || typeof sample.input !== 'string' || typeof sample.output !== 'string') || typeof pack.statementHtml !== 'string') {
        throw new Error('This offline problem package is invalid or unsupported.');
      }
      const sanitized = sanitizeStatement(pack.statementHtml);
      cancelActiveExecution();
      activeProblem = pack.problem;
      samples = pack.samples.slice();
      $('cf-practice-workspace').hidden = false;
      $('cf-practice-workspace').scrollIntoView({ behavior: 'smooth', block: 'start' });
      $('cf-practice-title').textContent = pack.problem.name || 'Codeforces problem';
      $('cf-practice-meta').textContent = 'Offline copy · ' + key(pack.problem) + (Number.isFinite(pack.problem.rating) ? ' · ' + pack.problem.rating + ' rating' : '');
      $('cf-practice-statement').innerHTML = sanitized.html;
      $('cf-practice-sample-count').textContent = samples.length + ' saved sample' + (samples.length === 1 ? '' : 's');
      $('cf-practice-sample-list').innerHTML = samples.length ? samples.map((sample, index) => '<article class="cf-practice-sample"><div class="cf-practice-sample-head"><strong>Sample ' + (index + 1) + '</strong><span>Expected output</span></div><pre>' + escapeHtml(sample.input) + '</pre><pre>' + escapeHtml(sample.output) + '</pre></article>').join('') : '<p class="cf-empty">No public samples were saved.</p>';
      try { $('cf-practice-code').value = localStorage.getItem(DRAFT_PREFIX + key(pack.problem)) || ''; } catch { $('cf-practice-code').value = ''; }
      $('cf-practice-save-status').textContent = 'Draft stays on this device';
      $('cf-practice-run-status').textContent = 'Offline problem copy loaded. ' + (pack.assetSummary ? (Number(pack.assetSummary.unavailable) ? Number(pack.assetSummary.unavailable) + ' statement image(s) were not stored and may be missing offline. ' : 'Detected statement images were stored. ') : 'Statement image coverage is unknown. ') + 'Running code still requires an execution runtime and an internet connection.';
      $('cf-practice-results').innerHTML = '';
      void renderCustomTests(pack.problem);
      updateExecutionAvailability();
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();