/* ==================================================================
   Math Trainer — Quant Prep screen
   Timed test formats. Saved under its own key; does not change XP, ranks
   or the learner profile.
   ================================================================== */
(function () {
  'use strict';
  var E = window.MathEngine, Q = window.MathQuantEngine, S = window.MathStorage, U = window.MathUI;
  if (!E || !Q || !S || !U) return;
  var $ = function (id) { return document.getElementById(id); };
  var KEY = S.KEYS.quant, MAX_RUNS = 200;
  var run = null, timer = null;

  function saved() {
    var data = S.load(KEY, []);
    return Array.isArray(data) ? data : [];
  }

  function renderCards() {
    var box = $('quant-modes'); U.clear(box);
    var runs = saved();
    Object.keys(Q.MODES).forEach(function (id) {
      var mode = Q.MODES[id];
      var scores = runs.filter(function (x) { return x.mode === id && !x.daily; }).map(function (x) { return x.score; });
      var button = U.h('button', 'chip');
      button.type = 'button';
      button.setAttribute('data-quant', id);
      button.appendChild(U.h('div', 'chip-name', mode.name));
      button.appendChild(U.h('div', 'chip-desc', mode.desc));
      button.appendChild(U.h('div', 'chip-desc', scores.length
        ? 'Best ' + Math.max.apply(null, scores) + ' · last ' + scores[scores.length - 1]
        : 'Not attempted yet'));
      button.addEventListener('click', function () { start(id); });
      box.appendChild(button);
    });
  }

  function start(id, daily) {
    stop();
    var mode = daily ? Object.assign({}, Q.MODES[id], { seconds: daily.seconds, count: daily.count }) : Q.MODES[id];
    run = { daily: daily || null, id: id, mode: mode, rng: E.makeRng((Math.random() * 4294967296) >>> 0),
      asked: 0, right: 0, wrong: 0, skipped: 0, misses: [], end: performance.now() + mode.seconds * 1000, waiting: false };
    window.MathGame.show('screen-quant');
    $('quant-title').textContent = run.mode.name;
    $('quant-results').hidden = true;
    $('quant-arena').hidden = false;
    next();
    timer = setInterval(tick, 100);
    tick();
  }

  function stop() { clearInterval(timer); timer = null; run = null; }

  function tick() {
    if (!run) return;
    var left = (run.end - performance.now()) / 1000;
    if (left <= 0) { finish(true); return; }
    $('quant-clock').textContent = U.fmtClock(left);
    $('quant-clock').classList.toggle('is-low', left <= 10);
  }

  function score() { return run.right - (run.mode.penalty ? run.wrong : 0); }

  function hud() {
    $('quant-progress').textContent = run.mode.count ? run.asked + ' / ' + run.mode.count : String(run.asked);
    $('quant-score').textContent = String(score());
  }

  function next() {
    if (run.mode.count && run.asked >= run.mode.count) { finish(true); return; }
    var q = run.q = run.mode.make(run.rng);
    run.asked++;
    run.waiting = false;
    $('quant-question').textContent = q.text;
    $('quant-feedback').textContent = ' ';
    $('quant-feedback').className = 'feedback';
    $('quant-continue').hidden = true;
    $('quant-skip').hidden = !run.mode.mc;
    $('quant-typed').hidden = !!run.mode.mc;
    var box = $('quant-choices'); U.clear(box); box.hidden = !run.mode.mc;
    if (run.mode.mc) {
      run.options = Q.choices(q, run.rng);
      run.options.forEach(function (option, i) {
        var button = U.h('button', 'button button-secondary quant-choice', (i + 1) + ')  ' + option.text);
        button.type = 'button';
        button.addEventListener('click', function () { choose(i); });
        box.appendChild(button);
      });
      document.activeElement.blur(); /* no focused button: a stray Enter must not skip */
    } else {
      $('quant-answer').value = '';
      $('quant-answer').focus();
    }
    hud();
  }

  function miss(given) {
    run.misses.push({ text: run.q.text, given: given, answer: run.q.answerText, rule: run.q.rule || '' });
  }

  function choose(i) {
    if (!run || run.waiting || !run.options[i]) return;
    var option = run.options[i];
    if (option.correct) { run.right++; next(); return; }
    run.wrong++;
    miss(option.text);
    if (!run.mode.explain) { next(); return; }
    run.waiting = true;
    hud();
    $('quant-feedback').textContent = '✗ Answer: ' + run.q.answerText + '. ' + run.q.rule;
    $('quant-feedback').className = 'feedback is-bad';
    Array.prototype.forEach.call($('quant-choices').children, function (b) { b.disabled = true; });
    $('quant-skip').hidden = true;
    $('quant-continue').hidden = false;
    $('quant-continue').focus();
  }

  /* Typed modes: like Zetamac, you stay on a question until it is right,
     but nothing happens until you press Enter. */
  function submit() {
    if (!run || run.mode.mc) return;
    var box = $('quant-answer');
    if (!box.value.trim()) return;
    if (E.checkAnswer(run.q, box.value, true).status === 'correct') { run.right++; next(); return; }
    box.classList.remove('is-shake'); void box.offsetWidth; box.classList.add('is-shake');
    box.select();
  }

  function finish(completed) {
    if (!run) return;
    clearInterval(timer);
    var done = run, total = score();
    run = null;
    var note = 'Ended early, so this score was not saved.';
    if (completed) {
      var runs = saved();
      runs.push({ id: 'q' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), ts: Date.now(), mode: done.id,
        score: total, right: done.right, wrong: done.wrong, skipped: done.skipped,
        daily: !!done.daily, seconds: done.mode.seconds });
      note = S.save(KEY, runs.slice(-MAX_RUNS)) ? 'Score saved in this browser.' : 'The score could not be saved.';
    }
    if (done.daily) {
      done.daily.onDone({ completed: completed, score: total, right: done.right, wrong: done.wrong, misses: done.misses, note: note });
      return;
    }
    $('quant-arena').hidden = true;
    $('quant-results').hidden = false;
    $('quant-summary').textContent = 'Score ' + total + ' · ' + done.right + ' right' +
      (done.mode.mc ? ', ' + done.wrong + ' wrong, ' + done.skipped + ' skipped' : '') + '. ' + note;
    var list = $('quant-review'); U.clear(list);
    done.misses.forEach(function (m) {
      list.appendChild(U.h('li', 'note', m.text + ' → you chose ' + m.given + ', answer ' + m.answer + '. ' + m.rule));
    });
    $('quant-again').onclick = function () { start(done.id); };
    $('quant-again').focus();
  }

  function leave() {
    stop();
    window.MathGame.show('screen-menu');
    renderCards();
  }

  $('quant-skip').addEventListener('click', function () { if (run && !run.waiting) { run.skipped++; next(); } });
  $('quant-continue').addEventListener('click', function () { if (run && run.waiting) next(); });
  $('quant-submit').addEventListener('click', function () { submit(); if (run) $('quant-answer').focus(); });
  $('quant-end').addEventListener('click', function () { finish(false); });
  $('quant-menu').addEventListener('click', leave);
  $('quant-answer').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); submit(); }
  });
  document.addEventListener('keydown', function (e) {
    if (!run) return;
    if (e.key === 'Escape') { e.preventDefault(); finish(false); }
    else if (run.mode.mc && /^[1-4]$/.test(e.key)) { e.preventDefault(); choose(+e.key - 1); }
  });
  ['nav-home', 'nav-topic'].forEach(function (id) { $(id).addEventListener('click', stop); });
  ['nav-home', 'btn-menu'].forEach(function (id) { $(id).addEventListener('click', renderCards); });

  renderCards();
  window.MathQuant = { start: start, stop: stop, state: function () { return run; }, render: renderCards };
})();
