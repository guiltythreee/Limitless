(function () {
  'use strict';

  const KEY = 'limitless.competition.regional-qualification.v1';
  const SLOT = 'icpcTeam';
  const $ = (id) => document.getElementById(id);
  const stages = [
    {
      name: '01 · Foundations and implementation',
      goal: 'Build reliable individual fundamentals before introducing team speed.',
      tasks: [
        'All three teammates can implement common C++ patterns without relying on one person.',
        'Complexity and memory estimates are checked against constraints before coding.',
        'Standard input/output, integer safety, debugging and edge-case testing are routine.',
        'Core discrete mathematics is reviewed through the Mathematics discipline, not duplicated here.',
        'Each teammate has a clear preferred role and knows the team communication protocol.'
      ]
    },
    {
      name: '02 · Core regional algorithms',
      goal: 'Cover the high-frequency algorithmic toolkit as a team.',
      tasks: [
        'Sorting, binary search, prefix sums, two pointers and greedy reasoning are reliable.',
        'Graph traversal, shortest paths, spanning trees, connectivity and topological order are covered.',
        'Dynamic programming: state design, transitions, proof and complexity are practised.',
        'Range queries, DSU, hashing, string algorithms and common data structures are implemented.',
        'Number theory, combinatorics and geometry gaps are mapped to Mathematics and CP references.'
      ]
    },
    {
      name: '03 · Advanced regional breadth',
      goal: 'Prepare for less routine problems and broad contest coverage.',
      tasks: [
        'Advanced tree techniques: LCA, rerooting, HLD and centroid decomposition are studied as needed.',
        'Advanced DP: bitmask, digit DP and optimisation techniques are recognised and practised.',
        'Advanced graph topics: SCC, 2-SAT, flow, matching and min-cost flow are covered.',
        'Advanced strings, FFT/NTT, computational geometry and specialised data structures are indexed.',
        'The team maintains a shared reference of tested implementations with complexity and assumptions.'
      ]
    },
    {
      name: '04 · Team contest engineering',
      goal: 'Make three people, one computer and one codebase work coherently.',
      tasks: [
        'Agree on problem triage and a shared priority queue before the contest.',
        'Use explicit ownership: one person drives the keyboard while others independently analyse.',
        'Communicate problem status, proof, complexity, edge cases and implementation risks concisely.',
        'Maintain a tested template, snippets, compiler settings and a reliable submission checklist.',
        'Practise handoffs, merge discipline, compile-time checks and avoiding conflicting edits.'
      ]
    },
    {
      name: '05 · Timed simulations and readiness',
      goal: 'Validate performance under regional-style time and penalty constraints.',
      tasks: [
        'Complete at least three full-length team simulations under the intended contest rules.',
        'Record solve times, wrong answers, unresolved problems, penalty costs and bottlenecks.',
        'Run a post-contest review: missed observations, knowledge gaps, communication and code defects.',
        'Repeat weak topics and re-solve selected problems independently after the editorial is closed.',
        'Team can explain its problem-selection strategy and demonstrate consistent full-contest execution.'
      ]
    }
  ];

  let state = { checks: {}, ready: [] };

  function readRoot() {
    const raw = localStorage.getItem(KEY);
    const root = JSON.parse(raw || '{}');
    if (!root || typeof root !== 'object' || Array.isArray(root)) {
      throw new Error('Invalid regional qualification record');
    }
    return root;
  }

  function normalize(saved) {
    const checks = saved && saved.checks && typeof saved.checks === 'object' && !Array.isArray(saved.checks)
      ? Object.fromEntries(Object.entries(saved.checks).filter(([key, value]) =>
          /^\\d+:\\d+$/.test(key) && typeof value === 'boolean'))
      : {};
    const ready = saved && Array.isArray(saved.ready)
      ? [...new Set(saved.ready.filter((index) =>
          Number.isInteger(index) && index >= 0 && index < stages.length))]
      : [];
    return { checks, ready };
  }

  function load() {
    try {
      state = normalize(readRoot()[SLOT]);
    } catch (_) {
      state = { checks: {}, ready: [] };
    }
  }

  // Always merge against the latest root record. A stale tab must not overwrite
  // the Competition plan, another device's checks, or unrelated regional data.
  function updateState(change) {
    try {
      const root = readRoot();
      const latest = normalize(root[SLOT]);
      change(latest);
      root[SLOT] = latest;
      localStorage.setItem(KEY, JSON.stringify(root));
      state = latest;
    } catch (_) {
      return;
    }
    render();
  }

  function render() {
    const host = $('icpc-stage-list');
    if (!host) return;

    const total = stages.reduce((sum, stage) => sum + stage.tasks.length, 0);
    const done = stages.reduce((sum, stage, stageIndex) =>
      sum + stage.tasks.filter((_, taskIndex) => state.checks[stageIndex + ':' + taskIndex]).length, 0);

    $('icpc-progress-label').textContent = done + ' / ' + total + ' complete';
    $('icpc-progress-bar').style.width = (done / total * 100) + '%';

    host.innerHTML = stages.map((stage, stageIndex) => {
      const checks = stage.tasks.map((task, taskIndex) => {
        const id = stageIndex + ':' + taskIndex;
        return '<label class="icpc-task"><input type="checkbox" data-icpc-check="' + id + '" ' +
          (state.checks[id] ? 'checked' : '') + '><span>' + task + '</span></label>';
      }).join('');
      const count = stage.tasks.filter((_, taskIndex) => state.checks[stageIndex + ':' + taskIndex]).length;
      const reviewed = state.ready.includes(stageIndex);
      return '<section class="icpc-stage"><header><div><h2>' + stage.name +
        '</h2><p>' + stage.goal + '</p></div><strong>' + count + '/' + stage.tasks.length +
        '</strong></header><div class="icpc-tasks">' + checks + '</div><button type="button" ' +
        'class="icpc-ready" data-icpc-ready="' + stageIndex + '" ' +
        (count === stage.tasks.length || reviewed ? '' : 'disabled') + '>' +
        (reviewed ? 'Stage reviewed ✓' : 'Mark stage reviewed') + '</button></section>';
    }).join('');

    host.querySelectorAll('[data-icpc-check]').forEach((input) => {
      input.addEventListener('change', () => {
        const id = input.dataset.icpcCheck;
        updateState((latest) => { latest.checks[id] = input.checked; });
      });
    });

    host.querySelectorAll('[data-icpc-ready]').forEach((button) => {
      button.addEventListener('click', () => {
        const index = Number(button.dataset.icpcReady);
        updateState((latest) => {
          const complete = stages[index].tasks.every((_, taskIndex) => latest.checks[index + ':' + taskIndex]);
          if (!complete && !latest.ready.includes(index)) return;
          latest.ready = latest.ready.includes(index)
            ? latest.ready.filter((item) => item !== index)
            : [...latest.ready, index];
        });
      });
    });
  }

  function init() {
    if (!$('icpc-stage-list')) return;
    load();
    render();
    window.addEventListener('storage', (event) => {
      if (event.key === KEY) {
        load();
        render();
      }
    });
    document.querySelectorAll('[data-icpc-contests]').forEach((link) => {
      link.addEventListener('click', () => {
        const target = $('cf-vc-section');
        if (target) {
          $('cf-home-view').hidden = false;
          $('cf-icpc-view').hidden = true;
          setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 0);
        }
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
