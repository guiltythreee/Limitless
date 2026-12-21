(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const DRAFT_PREFIX = 'limitless.codeforces.practice-draft.v1.';
  const DEFAULT_JUDGE0_BASE_URL = 'https://ce.judge0.com';
  const LANGUAGE_ID = 54; // Judge0 CE C++ GCC; compiler_options pins GNU++17 below.
  // This runner checks published samples only; Codeforces remains the source of final verdicts.
  let activeProblem = null;
  let samples = [];
  let running = false;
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
  function judge0SubmissionsUrl(token) {
    const setting = document.querySelector('meta[name="limitless-code-execution-base-url"]');
    const configured = setting && typeof setting.content === 'string' ? setting.content.trim() : '';
    let base;
    try { base = new URL(configured || DEFAULT_JUDGE0_BASE_URL, window.location.origin); }
    catch { throw new Error('The code-execution endpoint is not a valid URL.'); }
    if ((base.protocol !== 'https:' && base.origin !== window.location.origin) || base.username || base.password || base.search || base.hash) {
      throw new Error('The code-execution endpoint must use HTTPS (or this app origin) and cannot contain credentials or query parameters.');
    }
    const path = base.pathname.replace(/\\/+$/, '') + '/submissions' + (token == null ? '' : '/' + encodeURIComponent(String(token)));
    base.pathname = path;
    return base.href;
  }
  function normalizeSampleOutput(value) {
    return String(value == null ? '' : value).replace(/\r\n?/g, '\n').trim().split(/\s+/).filter(Boolean).join(' ');
  }
  function setStatus(message) { $('cf-practice-run-status').textContent = message; }
  function saveDraft() {
    if (!activeProblem) return;
    try {
      localStorage.setItem(DRAFT_PREFIX + key(activeProblem), $('cf-practice-code').value);
      $('cf-practice-save-status').textContent = 'Draft saved locally';
    } catch {
      $('cf-practice-save-status').textContent = 'Draft could not be saved in this browser';
    }
  }
  async function loadProblem(problem) {
    activeProblem = problem;
    samples = [];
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
    $('cf-practice-workspace').hidden = true;
    activeProblem = null;
    samples = [];
  }
  async function runSamples() {
    if (!activeProblem || running) return;
    if (!samples.length) { setStatus('This problem has no parsed sample tests to run.'); return; }
    const problemAtStart = activeProblem;
    const samplesToRun = samples.slice();
    const source = $('cf-practice-code').value;
    if (!source.trim()) { setStatus('Write a C++ solution before running samples.'); return; }
    running = true;
    $('cf-practice-run').disabled = true;
    $('cf-practice-submit').disabled = true;
    $('cf-practice-results').innerHTML = '';
    let passed = 0;
    setStatus('Compiling and running ' + samplesToRun.length + ' sample test(s) with Judge0…');
    try {
      for (let index = 0; index < samplesToRun.length; index++) {
        if (activeProblem !== problemAtStart) return;
        const sample = samplesToRun[index];
        const card = document.createElement('article');
        card.className = 'cf-practice-result';
        card.innerHTML = '<strong>Sample ' + (index + 1) + ' · Running…</strong>';
        $('cf-practice-results').appendChild(card);
        const response = await fetch(judge0SubmissionsUrl() + '?base64_encoded=false&wait=false', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ source_code: source, language_id: LANGUAGE_ID, compiler_options: '-std=gnu++17', stdin: sample.input, cpu_time_limit: 2, cpu_extra_time: 1, memory_limit: 256000 }),
        });
        if (activeProblem !== problemAtStart) return;
        if (!response.ok) throw new Error('Judge0 returned HTTP ' + response.status + '. It may be rate-limited; retry shortly.');
        const created = await response.json();
        if (activeProblem !== problemAtStart) return;
        if (!created.token) throw new Error('Judge0 did not return a submission token.');
        let result = null;
        for (let attempt = 0; attempt < 20; attempt++) {
          await new Promise(resolve => setTimeout(resolve, 800));
          if (activeProblem !== problemAtStart) return;
          const poll = await fetch(judge0SubmissionsUrl(created.token) + '?base64_encoded=false&fields=stdout,stderr,compile_output,status,time,memory,token', { headers: { Accept: 'application/json' } });
          if (activeProblem !== problemAtStart) return;
          if (!poll.ok) throw new Error('Judge0 status request failed (HTTP ' + poll.status + ').');
          result = await poll.json();
          if (activeProblem !== problemAtStart) return;
          if (result.status && result.status.id > 2) break;
        }
        if (!result || !result.status || result.status.id <= 2) throw new Error('Judge0 execution is still queued. Retry the sample in a moment.');
        if (activeProblem !== problemAtStart) return;
        const status = result.status && result.status.description || 'Unknown status';
        const actual = normalizeSampleOutput(result.stdout);
        const expected = normalizeSampleOutput(sample.output);
        const compileError = result.compile_output || '';
        const runtimeError = result.stderr || '';
        const accepted = status === 'Accepted' && actual === expected;
        if (accepted) passed++;
        card.className = 'cf-practice-result ' + (accepted ? 'pass' : 'fail');
        card.innerHTML = '<strong>' + (accepted ? '✓ ' : '✕ ') + 'Sample ' + (index + 1) + ' · ' + escapeHtml(status) + (status === 'Accepted' && !accepted ? ' · Output mismatch' : '') + '</strong>' +
          (compileError ? '<pre>' + escapeHtml(compileError) + '</pre>' : '') +
          (runtimeError ? '<pre>' + escapeHtml(runtimeError) + '</pre>' : '') +
          '<span>Expected</span><pre>' + escapeHtml(expected) + '</pre><span>Received</span><pre>' + escapeHtml(actual) + '</pre>';
        if (status !== 'Accepted') break;
      }
      if (activeProblem !== problemAtStart) return;
      setStatus(passed === samplesToRun.length ? 'All ' + passed + ' sample tests passed. This is not an online-judge verdict.' : passed + ' of ' + samplesToRun.length + ' sample tests passed.');
    } catch (error) {
      if (activeProblem === problemAtStart) setStatus(error.message || 'Sample execution failed. Check the connection and retry.');
    } finally {
      running = false;
      $('cf-practice-run').disabled = false;
      $('cf-practice-submit').disabled = false;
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
    $('cf-practice-submit').addEventListener('click', submitToCodeforces);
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
    executionEndpoint(token) { return judge0SubmissionsUrl(token); },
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
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();