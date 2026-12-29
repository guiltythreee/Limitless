/* ==================================================================
   Math Trainer — one-button daily training
   Warm-up (adaptive) -> one speed drill (rotates) -> one report.
   The user chooses nothing.
   ================================================================== */
(function () {
  'use strict';
  var S = window.MathStorage, U = window.MathUI, G = window.MathGame, Q = window.MathQuant;
  if (!S || !U || !G || !Q) return;
  var $ = function (id) { return document.getElementById(id); };

  var DRILLS = [
    { id: 'benchmark', name: 'Zetamac sprint', seconds: 120 },
    { id: 'eighty', name: '80-in-8 practice, short round', seconds: 180, count: 30 },
    { id: 'sequences', name: 'Number sequences', seconds: 360, count: 6 },
    { id: 'missing', name: 'Missing number', seconds: 120 }
  ];
  var FULL = { id: 'eighty', name: 'Weekly test: full 80 in 8', seconds: 480, count: 80 };
  var session = null;

  function history() {
    var rows = S.load(S.KEYS.quant, []);
    return (Array.isArray(rows) ? rows : []).filter(function (row) { return row && row.daily; });
  }
  /* every 7th finished session is the full test; the rest rotate */
  function todaysDrill(done) {
    return done % 7 === 6 ? FULL : DRILLS[(done - Math.floor(done / 7)) % DRILLS.length];
  }
  function renderStatus() {
    var rows = history(), last = rows[rows.length - 1];
    $('daily-status').textContent = 'About 10 minutes. No setup. Today’s speed round: ' +
      todaysDrill(rows.length).name + '.' + (last ? ' Sessions finished: ' + rows.length + '.' : '');
  }

  function screen(title, headline, detail, nextLabel, onNext, canStop) {
    document.body.classList.remove('is-daily');
    $('daily-title').textContent = title;
    $('daily-headline').textContent = headline;
    $('daily-detail').textContent = detail;
    U.clear($('daily-misses'));
    $('daily-next').textContent = nextLabel;
    $('daily-next').onclick = onNext;
    $('daily-stop').hidden = !canStop;
    G.show('screen-daily');
    $('daily-next').focus();
  }

  function begin() {
    session = { drill: todaysDrill(history().length), warmRight: 0, warmTotal: 0, misses: [] };
    document.body.classList.add('is-daily');
    G.startWarmup(afterWarmup);
  }

  function afterWarmup(attempts) {
    attempts.forEach(function (a) {
      session.warmTotal++;
      if (a.result === 'correct') session.warmRight++;
      else session.misses.push({ text: a.text, given: a.result === 'wrong' ? a.given : 'no answer', answer: a.answerText, rule: '' });
    });
    screen('Warm-up done', session.warmRight + ' of ' + session.warmTotal + ' correct',
      'Next: ' + session.drill.name + '. The clock starts when you press the button.',
      'Start speed round', speed, true);
  }

  function speed() {
    var d = session.drill;
    document.body.classList.add('is-daily');
    Q.start(d.id, { seconds: d.seconds, count: d.count, onDone: report });
  }

  function report(result) {
    var rows = history(), d = session.drill;
    var same = rows.filter(function (r) { return r.mode === d.id && r.seconds === d.seconds; });
    if (result.completed) same.pop(); /* the run just saved */
    var before = same[same.length - 1];
    var change = !result.completed ? 'Ended early, so this score was not saved.'
      : !before ? 'First time on this drill: this is your starting score.'
      : result.score === before.score ? 'Same as last time.'
      : (result.score > before.score ? 'Up ' : 'Down ') + Math.abs(result.score - before.score) + ' from last time (' + before.score + ').';
    var misses = session.misses.concat(result.misses);
    screen('Training done', d.name + ': score ' + result.score,
      change + ' Warm-up: ' + session.warmRight + ' of ' + session.warmTotal + '.' +
      (misses.length ? ' Look over what you missed:' : ' Nothing missed.'),
      'Done', home, false);
    misses.forEach(function (m) {
      var row = U.h('div', 'mistake');
      row.appendChild(U.h('div', 'm-q', m.text));
      row.appendChild(U.h('div', '', 'You: ' + (m.given || '–')));
      row.appendChild(U.h('div', '', 'Answer: ' + m.answer + (m.rule ? '. ' + m.rule : '')));
      $('daily-misses').appendChild(row);
    });
  }

  function home() {
    session = null;
    document.body.classList.remove('is-daily');
    G.show('screen-menu');
    G.renderMenu();
    Q.render();
    renderStatus();
  }

  $('btn-daily').addEventListener('click', begin);
  $('daily-stop').addEventListener('click', home);
  ['nav-home', 'nav-topic'].forEach(function (id) {
    $(id).addEventListener('click', function () { session = null; document.body.classList.remove('is-daily'); renderStatus(); });
  });
  renderStatus();
})();
