(function () {
  'use strict';
  var links = Array.prototype.slice.call(document.querySelectorAll('[data-screen-link]'));
  var screens = Array.prototype.slice.call(document.querySelectorAll('[data-screen]'));
  var fullRoadmap = document.getElementById('full-roadmap-details');
  var roadmapFilter = document.getElementById('roadmap-subject-filter');
  var roadmapFilterNote = document.getElementById('roadmap-filter-note');
  var roadmapSubjectIds = roadmapFilter
    ? Array.prototype.map.call(roadmapFilter.options, function (option) { return option.value; }).filter(function (value) { return value !== 'all'; })
    : [];
  var applyingRoadmapRoute = false;

  // The five subject cards share one 16-week syllabus. The subject query selects
  // a track within that syllabus; it does not navigate to a separate CP route.
  function parseRoadmapRoute(hash) {
    if (hash === '#roadmap') return { subject: 'all', valid: true };
    var match = /^#roadmap\?(.*)$/.exec(String(hash || ''));
    if (!match) return null;
    var params = new URLSearchParams(match[1]);
    var subject = params.get('subject');
    return { subject: subject, valid: roadmapSubjectIds.indexOf(subject) !== -1 };
  }

  function roadmapHashFor(subject) {
    return subject && subject !== 'all'
      ? '#roadmap?subject=' + encodeURIComponent(subject)
      : '#roadmap';
  }

  function applyRoadmapRoute(route) {
    if (!route) return;
    if (fullRoadmap) fullRoadmap.open = true;
    if (!roadmapFilter) return;
    applyingRoadmapRoute = true;
    roadmapFilter.value = route.valid ? route.subject : 'all';
    roadmapFilter.dispatchEvent(new Event('change', { bubbles: true }));
    applyingRoadmapRoute = false;
    if (!route.valid && roadmapFilterNote) {
      roadmapFilterNote.textContent = route.subject
        ? 'That subject roadmap could not be found. Choose a subject from the selector above.'
        : 'This roadmap link is missing a valid subject. Choose a subject from the selector above.';
    }
  }

  function screenForHash(hash) {
    var routeHash = String(hash || '').split('?')[0];
    return (routeHash === '#daily-plan' || routeHash === '#roadmap') ? 'learning' :
      (routeHash === '#codeforces-problems' || routeHash === '#problem-review' || routeHash === '#learning-system' || routeHash === '#mock-tests') ? 'practice' :
      (routeHash === '#resources' || routeHash === '#linked-accounts') ? 'resources' :
      routeHash === '#settings' ? 'settings' : 'overview';
  }

  function activate(name, updateHash) {
    var settings = document.getElementById('settings');
    if (settings) settings.open = name === 'settings';
    screens.forEach(function (node) {
      node.hidden = node.getAttribute('data-screen') !== name;
    });
    links.forEach(function (link) {
      var active = link.getAttribute('data-screen-link') === name;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    if (updateHash) {
      // The Learning path navigation item must not discard a visible roadmap
      // selection. Preserve the filtered or all-subject deep link while the
      // syllabus disclosure is open; otherwise use the ordinary screen anchor.
      if (name === 'learning' && fullRoadmap && fullRoadmap.open) {
        var selectedSubject = roadmapFilter ? roadmapFilter.value : 'all';
        window.history.replaceState({ roadmapSubject: selectedSubject }, '', roadmapHashFor(selectedSubject));
      } else {
        var target = links.find(function (link) { return link.getAttribute('data-screen-link') === name; });
        if (target) window.history.replaceState(null, '', target.getAttribute('href'));
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function restoreLocation() {
    var route = parseRoadmapRoute(location.hash);
    if (route) {
      applyRoadmapRoute(route);
    } else {
      // Returning to the ordinary Learning path or another screen restores its
      // default state instead of carrying a stale subject filter across routes.
      if (roadmapFilter) {
        applyingRoadmapRoute = true;
        roadmapFilter.value = 'all';
        roadmapFilter.dispatchEvent(new Event('change', { bubbles: true }));
        applyingRoadmapRoute = false;
      }
      if (fullRoadmap) fullRoadmap.open = false;
    }
    activate(screenForHash(location.hash), false);
  }

  links.forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      activate(link.getAttribute('data-screen-link'), true);
    });
  });
  document.addEventListener('click', function (event) {
    var start = event.target.closest ? event.target.closest('[data-start-learning]') : null;
    if (!start) return;
    activate('learning', true);
  });

  // Filter changes become navigable URLs. Route hydration is guarded so a direct
  // load or history restore never creates a second history entry.
  if (roadmapFilter) {
    roadmapFilter.addEventListener('change', function () {
      if (applyingRoadmapRoute) return;
      var subject = roadmapFilter.value;
      if (subject !== 'all' && roadmapSubjectIds.indexOf(subject) === -1) return;
      var nextHash = roadmapHashFor(subject);
      if (location.hash !== nextHash) window.history.pushState({ roadmapSubject: subject }, '', nextHash);
    });
  }

  document.querySelectorAll('[data-subject-roadmap]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      var subject = link.getAttribute('data-subject-roadmap');
      if (roadmapSubjectIds.indexOf(subject) !== -1 && roadmapFilter) {
        if (fullRoadmap) fullRoadmap.open = true;
        roadmapFilter.value = subject;
        roadmapFilter.dispatchEvent(new Event('change', { bubbles: true }));
      } else {
        applyRoadmapRoute({ subject: subject, valid: false });
      }
      activate('learning', false);
    });
  });

  var initial = screenForHash(location.hash);
  var initialRoute = parseRoadmapRoute(location.hash);
  if (initialRoute) applyRoadmapRoute(initialRoute);
  activate(initial, false);
  window.addEventListener('popstate', restoreLocation);
  window.addEventListener('hashchange', restoreLocation);

  var overviewGrid = document.querySelector('.overview-grid');
  var hero = document.querySelector('.competition-heading');
  if (overviewGrid && hero) hero.appendChild(overviewGrid);

  var campaignMeta = document.querySelector('.campaign-meta');
  var settingsContent = document.querySelector('.settings-card-content');
  if (campaignMeta && settingsContent) settingsContent.insertBefore(campaignMeta, settingsContent.firstChild);

  function addEntryDrawer(section, form, label, historySelector) {
    if (!section || !form) return;
    var heading = section.querySelector('.section-heading-row');
    if (!heading) return;
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'action-button';
    button.textContent = label;
    heading.appendChild(button);
    var drawer = document.createElement('details');
    drawer.className = 'entry-drawer';
    var summary = document.createElement('summary');
    summary.textContent = label;
    drawer.appendChild(summary);
    drawer.appendChild(form);
    section.insertBefore(drawer, section.querySelector(historySelector));
    button.addEventListener('click', function () {
      drawer.open = !drawer.open;
      if (drawer.open) drawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }
  function compactForm(form, visibleIds, summaryText) {
    if (!form) return;
    var fields = Array.prototype.slice.call(form.querySelectorAll(':scope > label'));
    var more = document.createElement('details');
    more.className = 'form-more-details';
    var summary = document.createElement('summary');
    summary.textContent = summaryText;
    more.appendChild(summary);
    fields.forEach(function (field) {
      var control = field.querySelector('input,select,textarea');
      if (control && visibleIds.indexOf(control.id) !== -1) return;
      if (control && control.id === 'problem-observation') control.required = false;
      more.appendChild(field);
    });
    var submit = form.querySelector('button[type="submit"]');
    form.insertBefore(more, submit);
  }
  var problemForm = document.getElementById('problem-form');
  var mockForm = document.getElementById('mock-form');
  addEntryDrawer(document.getElementById('problem-review'), problemForm, 'Log problem', '#problem-history');
  addEntryDrawer(document.getElementById('mock-tests'), mockForm, 'Add test', '#mock-history');
  compactForm(problemForm, ['problem-name', 'problem-datetime', 'problem-first-submitted-at', 'problem-solved-at', 'problem-attempts', 'problem-outcome', 'problem-time'], 'More details');
  compactForm(mockForm, ['mock-date', 'mock-one-score', 'mock-one-max', 'mock-two-score', 'mock-two-max', 'mock-note'], 'More details');

  document.querySelectorAll('#linked-accounts .linked-account-card > label').forEach(function (label) {
    var details = document.createElement('details');
    details.className = 'account-edit-details';
    var summary = document.createElement('summary');
    summary.textContent = 'Change account';
    details.appendChild(summary);
    label.parentNode.insertBefore(details, label);
    details.appendChild(label);
  });

  var activity = document.createElement('section');
  activity.className = 'recent-activity';
  activity.setAttribute('data-screen', 'overview');
  activity.hidden = initial !== 'overview';
  screens.push(activity);
  activity.innerHTML = '<div class="card-label">RECENT ACTIVITY</div><h2>Recent activity</h2><div id="overview-activity"></div>';
  var subjects = document.getElementById('subjects');
  if (subjects) subjects.parentNode.insertBefore(activity, subjects.nextSibling);

  function refreshActivity() {
    var target = document.getElementById('overview-activity');
    if (!target) return;
    var entries = Array.prototype.slice.call(document.querySelectorAll('#problem-history .problem-entry')).slice(0, 3);
    target.innerHTML = entries.length ? entries.map(function (entry) {
      var head = entry.querySelector('.problem-entry-head');
      var name = head && head.querySelector('strong');
      var subject = head && head.querySelector('span');
      var date = head && head.querySelector('small');
      return '<div class="activity-row"><strong>' + escapeHTML(name ? name.textContent : 'Problem review') +
        '</strong><span>' + escapeHTML(subject ? subject.textContent : '') +
        (date ? ' · ' + escapeHTML(date.textContent) : '') + '</span></div>';
    }).join('') : '<div class="activity-empty"><span class="activity-empty-icon" aria-hidden="true">◷</span><div><strong>Your activity timeline starts here</strong><p>Log a problem or complete a roadmap checkpoint to build a record of your preparation.</p></div><button type="button" class="activity-empty-action" data-activity-problems>Log your first problem →</button></div>';
  }
  refreshActivity();
  var activityTarget = document.getElementById('overview-activity');
  if (activityTarget) activityTarget.addEventListener('click', function(event){
    var action = event.target.closest('[data-activity-problems]');
    if (!action) return;
    activate('practice', true);
    var logButton = document.querySelector('#problem-review .section-heading-row .action-button');
    if (logButton) logButton.click();
  });
  var history = document.getElementById('problem-history');
  if (history) {
    var historyObserver = new MutationObserver(refreshActivity);
    historyObserver.observe(history, { childList: true, subtree: true });
  }
})();