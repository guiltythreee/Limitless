import { buildCrossDisciplineOverview } from "./shared/studies/overview.mjs";
import { readCodeforcesSyncState } from "./competition/codeforces-sync.mjs";

const STORAGE = {
  competition: "limitless.competition.regional-qualification.v1",
  codeforces: "limitless.competition.codeforces-learning.v1",
  mathAttempts: "limitless.math.v1.attempts",
  mathRuns: "limitless.math.v1.runs",
  probability: "hc3-progress-v3",
  mt201: "mm-mt201-v1",
  mt202: "mm-mt202-v1",
  mt203: "mm-mt203-v1",
  classifications: "limitless.study.mistake-classifications.v1",
};

const MODULE_LINKS = {
  "competitive-programming": "competition/",
  mathematics: "tools/math/index.html",
  probability: "probability/studies/",
  metallurgy: "metallurgy/",
};

const MISTAKE_LABELS = {
  conceptual: "Conceptual understanding",
  observation: "Observation",
  mathematical: "Mathematical reasoning",
  implementation: "Implementation",
  "time-management": "Time management",
  recall: "Recall",
  "formula-selection": "Formula selection",
  units: "Units",
  procedure: "Procedure",
};

function readStored(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
}

function plural(value, singular, pluralForm = singular + "s") {
  return value + " " + (value === 1 ? singular : pluralForm);
}

function renderSubject(section) {
  const percent = section.concepts
    ? Math.round((section.secure / section.concepts) * 100)
    : 0;
  const remaining = Math.max(0, section.concepts - section.secure - section.developing);
  const activity = section.concepts
    ? plural(section.developing, "developing concept") + " · " +
      plural(remaining, "concept building evidence")
    : section.attempts
      ? "Practice is recorded; concept-level progress is not available yet."
      : "No practice recorded yet.";
  const detail = section.concepts
    ? section.secure + " of " + section.concepts + " concepts secure or mastered"
    : "No concepts assessed yet";
  const href = MODULE_LINKS[section.id];
  const name = escapeHtml(section.label);
  const title = href
    ? '<a class="learning-pulse-subject-link" href="' + href + '">' + name + ' <span aria-hidden="true">↗</span></a>'
    : name;

  return (
    '<article class="learning-pulse-subject">' +
      '<div class="learning-pulse-subject-top">' +
        '<h4>' + title + '</h4>' +
        '<span class="learning-pulse-attempt-count">' + plural(section.attempts, "practice attempt") + '</span>' +
      '</div>' +
      '<div class="learning-pulse-meter-row">' +
        '<div class="learning-pulse-meter" role="progressbar" aria-label="' +
          name + ': concepts secure or mastered" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' +
          percent + '">' +
          '<span style="width:' + percent + '%"></span>' +
        '</div>' +
        '<strong>' + (section.concepts ? percent + "%" : "—") + '</strong>' +
      '</div>' +
      '<div class="learning-pulse-subject-detail"><strong>' + detail + '</strong><span>' +
        escapeHtml(activity) + '</span></div>' +
    '</article>'
  );
}

function focusExplanation(item) {
  if (item.status === "insufficient-data") {
    return "Only " + plural(item.attempts, "attempt") +
      " recorded. Try a few more questions to build a reliable baseline.";
  }
  return Math.round(item.accuracy * 100) + "% observed accuracy across " +
    plural(item.attempts, "attempt") +
    ". Review the idea, then practise it again without hints.";
}

function renderFocusItem(item, report) {
  const section = report.sections.find((entry) => entry.id === item.disciplineId);
  const discipline = section?.label || item.disciplineId;
  const heading = escapeHtml(discipline + " · " + item.label);
  const href = MODULE_LINKS[item.disciplineId];
  const title = href
    ? '<a class="learning-pulse-focus-title" href="' + href + '">' + heading + ' <span aria-hidden="true">↗</span></a>'
    : '<span class="learning-pulse-focus-title">' + heading + '</span>';
  const status = item.status === "insufficient-data" ? "Build a baseline" : "Needs steadier practice";

  return (
    '<article class="learning-pulse-focus-card">' +
      '<div class="learning-pulse-focus-top"><span>' + escapeHtml(status) + '</span>' +
        '<span>' + plural(item.attempts, "attempt") + '</span></div>' +
      title +
      '<p>' + escapeHtml(focusExplanation(item)) + '</p>' +
    '</article>'
  );
}

function renderMistake(item, report) {
  const section = report.sections.find((entry) => entry.id === item.disciplineId);
  const discipline = section?.label || item.disciplineId;
  const category = MISTAKE_LABELS[item.category] || item.category;

  return (
    '<div class="learning-pulse-mistake">' +
      '<strong>' + escapeHtml(discipline + " · " + item.conceptLabel) + '</strong>' +
      '<span>' + escapeHtml(category) + ' · ' + plural(item.occurrences, "recorded instance") + '</span>' +
    '</div>'
  );
}

function renderEmpty(host) {
  host.innerHTML =
    '<div class="learning-pulse-empty">' +
      '<span class="learning-pulse-empty-kicker">YOUR FIRST STEP</span>' +
      '<h3>Your learning picture starts with practice.</h3>' +
      '<p>Complete a few questions in any module. Learning Pulse will then show what is secure, what is improving, and what to revisit.</p>' +
      '<div class="learning-pulse-start-links">' +
        '<a href="competition/">Competitive Programming <span aria-hidden="true">↗</span></a>' +
        '<a href="tools/math/index.html">Math Trainer <span aria-hidden="true">↗</span></a>' +
        '<a href="probability/studies/">Probability <span aria-hidden="true">↗</span></a>' +
        '<a href="metallurgy/">Metallurgy <span aria-hidden="true">↗</span></a>' +
      '</div>' +
    '</div>';
}

function render(report, host) {
  if (!report.totalAttempts) {
    renderEmpty(host);
    return;
  }

  const focus = report.focus.slice(0, 3).map((item) => renderFocusItem(item, report)).join("");
  const mistakes = report.recurringMistakes.slice(0, 4)
    .map((item) => renderMistake(item, report)).join("");
  const secureConcepts = report.sections.reduce((sum, section) => sum + section.secure, 0);
  const totalConcepts = report.trackedConcepts;

  host.innerHTML =
    '<div class="learning-pulse-summary">' +
      '<div class="learning-pulse-summary-stat"><strong>' + report.totalAttempts.toLocaleString() +
        '</strong><span>practice attempts</span></div>' +
      '<div class="learning-pulse-summary-divider" aria-hidden="true"></div>' +
      '<div class="learning-pulse-summary-stat"><strong>' + totalConcepts.toLocaleString() +
        '</strong><span>concepts tracked</span></div>' +
      '<p>Progress is based on saved practice, not time spent browsing. A concept becomes secure after enough accurate practice.</p>' +
    '</div>' +
    '<div class="learning-pulse-layout">' +
      '<section class="learning-pulse-progress" aria-labelledby="learning-pulse-progress-title">' +
        '<div class="learning-pulse-section-heading"><div><h3 id="learning-pulse-progress-title">Progress by subject</h3>' +
          '<p>How much of each subject is consistently secure.</p></div></div>' +
        '<div class="learning-pulse-subject-list">' + report.sections.map(renderSubject).join("") + '</div>' +
        '<p class="learning-pulse-legend"><span class="learning-pulse-legend-dot"></span> Secure or mastered ' +
          '<span class="learning-pulse-legend-note">The bar shows the share of tracked concepts at this level.</span></p>' +
      '</section>' +
      '<aside class="learning-pulse-focus" aria-labelledby="learning-pulse-focus-title">' +
        '<div class="learning-pulse-section-heading"><div><h3 id="learning-pulse-focus-title">Good topics to practise next</h3>' +
          '<p>Small, targeted actions that can improve your next session.</p></div></div>' +
        (focus || '<p class="learning-pulse-reassurance">All tracked concepts are currently secure. Keep practising to maintain that consistency.</p>') +
      '</aside>' +
    '</div>' +
    '<details class="learning-pulse-mistakes">' +
      '<summary><span>Repeated patterns to revisit</span><span>' +
        (report.recurringMistakes.length
          ? plural(report.recurringMistakes.length, "pattern") + " found"
          : "No classified patterns yet") +
      '</span></summary>' +
      '<div class="learning-pulse-mistake-list">' +
        (mistakes || '<p class="learning-pulse-reassurance">When a mistake is classified in a module, recurring patterns will appear here.</p>') +
      '</div>' +
    '</details>' +
    '<p class="learning-pulse-footnote">Read-only overview. Each module keeps its own saved progress, grading and revision rules.</p>';
}

/** Render a read-only overview from existing same-origin progress stores. */
export function renderLearningIntelligence() {
  const host = document.getElementById("learning-intelligence-content");
  if (!host) return;
  const snapshot = {
    competition: readStored(STORAGE.competition, {}),
    codeforces: Object.assign({}, readStored(STORAGE.codeforces, {})),
    mathAttempts: readStored(STORAGE.mathAttempts, []),
    mathRuns: readStored(STORAGE.mathRuns, []),
    probability: readStored(STORAGE.probability, {}),
    metallurgy: {
      mt201: readStored(STORAGE.mt201, {}),
      mt202: readStored(STORAGE.mt202, {}),
      mt203: readStored(STORAGE.mt203, {}),
    },
    classifications: readStored(STORAGE.classifications, {}),
  };
  try {
    const syncState = readCodeforcesSyncState(window.localStorage);
    snapshot.codeforces.attempts = syncState.attempts;
    render(buildCrossDisciplineOverview(snapshot), host);
    if (!syncState.attemptsArchiveValid) {
      const warning = document.createElement("p");
      warning.className = "learning-pulse-warning";
      warning.textContent = "Codeforces learning history could not be fully read. Sync is paused to protect the saved archive.";
      host.append(warning);
    }
  } catch {
    host.innerHTML = '<p class="learning-pulse-error">The learning overview is temporarily unavailable. Your individual modules and saved progress are unaffected.</p>';
  }
}
