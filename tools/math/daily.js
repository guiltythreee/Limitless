/* ==================================================================
   Math Trainer — one-button daily training
   Skill check (60) -> targeted practice (30) -> one speed drill (rotates) -> one report.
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
    $('daily-status').textContent = 'About 30 minutes. No setup. Today’s speed round: ' +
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
    session = { drill: todaysDrill(history().length), check: '', targeted: '', misses: [], before: G.skillStates() };
    document.body.classList.add('is-daily');
    G.startSkillCheck(afterCheck);
  }

  function tally(attempts) {
    var right = 0;
    attempts.forEach(function (a) {
      if (a.result === 'correct') right++;
      else session.misses.push({ text: a.text, given: a.result === 'wrong' ? a.given : 'no answer', answer: a.answerText, rule: '' });
    });
    return right + ' of ' + attempts.length;
  }

  function skillNames(slots) {
    return slots.map(function (slot) {
      var skill = window.MathSkillTaxonomy.getSkill(slot.skillId);
      return (skill ? skill.label : slot.skillId) + (slot.why ? ' (' + slot.why + ', level ' + slot.level + ')' : '');
    }).join(', ');
  }

  function afterCheck(attempts, weak) {
    session.check = tally(attempts);
    if (!weak.length) { beforeSpeed('Skill check done', session.check + ' correct'); return; }
    /* at most three lessons, the player's own misses first */
    var lessons = weak.map(function (slot) { return { slot: slot, lesson: G.lessonFor(slot) }; })
      .filter(function (item) { return item.lesson; })
      .sort(function (a, b) { return b.lesson.rank - a.lesson.rank; }).slice(0, 3);
    function practise() {
      document.body.classList.add('is-daily');
      G.startTargeted(weak, function (rows) {
        session.targeted = tally(rows);
        beforeSpeed('Targeted practice done', session.targeted + ' correct');
      });
    }
    screen('Skill check done', session.check + ' correct',
      'Next: ' + (lessons.length ? (lessons.length === 1 ? 'a short lesson' : lessons.length + ' short lessons') + ', then ' : '') +
      '30 questions of targeted practice on ' + skillNames(weak) + '.',
      lessons.length ? 'Start lessons' : 'Start targeted practice',
      lessons.length ? function () { showLesson(lessons, 0, practise); } : practise, true);
  }

  function showLesson(lessons, index, done) {
    var item = lessons[index], lesson = item.lesson, last = index === lessons.length - 1;
    var why = lesson.rank === 2 ? (lesson.given ? 'You answered ' + lesson.given + '.' : 'You did not get this one.')
      : lesson.rank === 1 ? 'Right, but it took ' + lesson.time + 's (target ' + lesson.target + 's).'
      : 'A worked example at your level.';
    screen('Lesson ' + (index + 1) + ' of ' + lessons.length + ': ' + window.MathSkillTaxonomy.getSkill(item.slot.skillId).label,
      lesson.text, why + ' ' + lesson.teaching.concept + '.',
      last ? 'Start targeted practice' : 'Next lesson',
      last ? done : function () { showLesson(lessons, index + 1, done); }, true);
    var steps = U.h('ol', 'lesson-steps');
    lesson.teaching.solution.forEach(function (step) { steps.appendChild(U.h('li', '', step)); });
    $('daily-misses').appendChild(steps);
  }

  function beforeSpeed(title, headline) {
    screen(title, headline,
      'Last step: ' + session.drill.name + '. The clock starts when you press the button.',
      'Start speed round', speed, true);
  }

  function speed() {
    var d = session.drill;
    document.body.classList.add('is-daily');
    Q.start(d.id, { seconds: d.seconds, count: d.count, onDone: report });
  }

  /* "Division 3 → 4" for every skill whose level changed today */
  function levelMoves() {
    var after = G.skillStates();
    return Object.keys(after).filter(function (id) {
      return session.before[id] && session.before[id].level !== after[id].level;
    }).map(function (id) {
      var skill = window.MathSkillTaxonomy.getSkill(id);
      return (skill ? skill.label : id) + ' ' + (session.before[id].level + 1) + ' → ' + (after[id].level + 1);
    }).join(', ');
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
      change + ' Skill check: ' + session.check + '.' + (session.targeted ? ' Targeted practice: ' + session.targeted + '.' : '') +
      (levelMoves() ? ' Levels changed: ' + levelMoves() + '.' : '') +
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
