import { buildCrossDisciplineOverview } from "./shared/studies/overview.mjs";
import { readCodeforcesSyncState } from "./competition/codeforces-sync.mjs";
import { buildCompletionOverview } from "./home-learning-completion.mjs";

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

function renderCurriculumCard(item, report) {
  const progress = item.progress;
  const href = item.href ? escapeHtml(item.href) : "";
  const title = href
    ? '<a class="learning-pulse-subject-link" href="' + href + '">' + escapeHtml(item.title) + ' <span aria-hidden="true">↗</span></a>'
    : escapeHtml(item.title);
  let detail = "";
  let metric = "";
  let stateClass = "";

  if (progress.status === "available") {
    const percent = Math.max(0, Math.min(100, progress.percent));
    metric =
      '<div class="learning-pulse-completion-value">' + percent + '%</div>' +
      '<div class="learning-pulse-meter" role="progressbar" aria-label="' +
        escapeHtml(item.title) + ': ' + progress.completed + ' of ' + progress.total +
        ' lessons completed" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + percent + '">' +
        '<span style="width:' + percent + '%"></span></div>';
    detail =
      '<div class="learning-pulse-completion-detail"><strong>' +
        progress.completed + ' / ' + progress.total + ' lessons completed</strong><span>' +
        progress.remaining + ' remaining</span></div>';
    stateClass = "is-tracked";
  } else if (progress.status === "unavailable") {
    metric = '<span class="learning-pulse-tracking-state">Saved progress unavailable</span>';
    detail = '<p class="learning-pulse-untracked-copy">' + escapeHtml(progress.reason || "The saved completion record could not be read.") + '</p>';
    stateClass = "is-unavailable";
  } else if (item.id === "metallurgy") {
    const attempts = report.attempts.filter((attempt) => attempt.disciplineId === "metallurgy");
    const topics = new Set(attempts.map((attempt) => attempt.contentId).filter(Boolean));
    metric = '<span class="learning-pulse-tracking-state">Practice activity only</span>';
    detail = '<p class="learning-pulse-untracked-copy">' +
      plural(attempts.length, "practice attempt") + ' across ' + plural(topics.size, "topic") +
      '. The current course records do not confirm lesson completion.</p>';
    stateClass = "is-activity-only";
  } else {
    metric = '<span class="learning-pulse-tracking-state">Completion not tracked yet</span>';
    detail = '<p class="learning-pulse-untracked-copy">This study area does not currently provide an explicit completion record. No percentage is estimated.</p>';
    stateClass = "is-untracked";
  }

  return (
    '<article class="learning-pulse-completion-card ' + stateClass + '">' +
      '<div class="learning-pulse-completion-top"><h4>' + title + '</h4>' +
        '<span class="learning-pulse-completion-kind">' +
          (progress.status === "available" ? "LESSON COMPLETION" :
           item.id === "metallurgy" ? "ACTIVITY" : "TRACKING STATUS") +
        '</span></div>' +
      '<div class="learning-pulse-completion-metric">' + metric + '</div>' +
      detail +
    '</article>'
  );
}

function renderChecklistCard(checklist) {
  if (!checklist || checklist.status === "untracked") return "";
  const href = checklist.href ? escapeHtml(checklist.href) : "";
  const title = href
    ? '<a class="learning-pulse-subject-link" href="' + href + '">' + escapeHtml(checklist.title) + ' <span aria-hidden="true">↗</span></a>'
    : escapeHtml(checklist.title || "Competitive Programming Learning Centre");

  if (checklist.status !== "available") {
    return (
      '<article class="learning-pulse-checklist-card is-unavailable">' +
        '<div class="learning-pulse-completion-top"><h4>' + title + '</h4>' +
          '<span class="learning-pulse-completion-kind">CHECKLIST</span></div>' +
        '<span class="learning-pulse-tracking-state">Saved checklist unavailable</span>' +
        '<p class="learning-pulse-untracked-copy">' + escapeHtml(checklist.reason || "The saved checklist could not be read.") + '</p>' +
      '</article>'
    );
  }

  return (
    '<article class="learning-pulse-checklist-card">' +
      '<div class="learning-pulse-completion-top"><h4>' + title + '</h4>' +
        '<span class="learning-pulse-completion-kind">CHECKLIST COMPLETION</span></div>' +
      '<div class="learning-pulse-checklist-value">' + checklist.percent + '%</div>' +
      '<div class="learning-pulse-meter" role="progressbar" aria-label="Competitive Programming Learning Centre: ' +
        checklist.completedSteps + ' of ' + checklist.totalSteps + ' checklist steps completed" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' +
        checklist.percent + '"><span style="width:' + checklist.percent + '%"></span></div>' +
      '<div class="learning-pulse-completion-detail"><strong>' +
        checklist.completedSteps + ' / ' + checklist.totalSteps + ' learning steps checked</strong><span>' +
        checklist.completedModules + ' / ' + checklist.totalModules + ' topics fully checked</span></div>' +
      '<p class="learning-pulse-untracked-copy">' +
        checklist.inProgressModules + ' topics partly checked · ' + checklist.remainingModules +
        ' not started. Each topic has three checkpoints: concept, C++ and practice.</p>' +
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

function renderPracticeCard(section, report) {
  let detail;
  if (section.id === "metallurgy") {
    const topics = new Set(report.attempts
      .filter((attempt) => attempt.disciplineId === "metallurgy")
      .map((attempt) => attempt.contentId)
      .filter(Boolean));
    detail = plural(section.attempts, "practice attempt") + " across " +
      plural(topics.size, "topic") + ". This is activity history, not course completion.";
  } else if (section.id === "mathematics") {
    detail = plural(section.attempts, "Math Trainer attempt") + " · " +
      section.secure + " of " + section.concepts + " concepts currently secure or mastered. Mastery is not completion.";
  } else if (section.id === "competitive-programming") {
    detail = plural(section.attempts, "problem or revision attempt") + " · " +
      section.concepts + " concepts observed. This does not measure the learning-centre checklist above.";
  } else {
    detail = plural(section.attempts, "practice attempt") + " recorded separately from lesson completion.";
  }

  return (
    '<article class="learning-pulse-activity-card">' +
      '<div><strong>' + escapeHtml(section.label) + '</strong>' +
        '<span>' + plural(section.attempts, "attempt") + '</span></div>' +
      '<p>' + escapeHtml(detail) + '</p>' +
    '</article>'
  );
}

function render(report, completion, host) {
  const focus = report.focus.slice(0, 3).map((item) => renderFocusItem(item, report)).join("");
  const repeatedMistakes = report.recurringMistakes.filter((item) => item.occurrences > 1);
  const mistakes = repeatedMistakes.slice(0, 4)
    .map((item) => renderMistake(item, report)).join("");
  const totalDisciplines = completion.disciplines.length;
  const curriculumCards = completion.disciplines
    .map((item) => renderCurriculumCard(item, report)).join("");
  const checklistCard = renderChecklistCard(completion.checklist);
  const activityCards = report.sections.map((section) => renderPracticeCard(section, report)).join("");

  host.innerHTML =
    '<div class="learning-pulse-summary">' +
      '<div class="learning-pulse-summary-stat learning-pulse-summary-primary"><strong>' +
        (completion.overallPercent === null ? "—" : completion.overallPercent + "%") +
        '</strong><span>tracked syllabus complete</span></div>' +
      '<div class="learning-pulse-summary-divider" aria-hidden="true"></div>' +
      '<div class="learning-pulse-summary-stat"><strong>' + completion.completedLessons.toLocaleString() +
        ' / ' + completion.totalLessons.toLocaleString() + '</strong><span>lessons marked complete</span></div>' +
      '<div class="learning-pulse-summary-divider" aria-hidden="true"></div>' +
      '<div class="learning-pulse-summary-stat"><strong>' + report.totalAttempts.toLocaleString() +
        '</strong><span>practice attempts recorded</span></div>' +
      '<p>Overall completion is weighted by lesson count across ' + completion.availableCurricula +
        ' readable curricula with explicit completion records. ' + (completion.trackedCurricula - completion.availableCurricula) +
        ' tracked curriculum record(s) are unavailable, across ' + totalDisciplines +
        ' study areas. Practice and mastery are separate.</p>' +
    '</div>' +
    '<div class="learning-pulse-layout">' +
      '<section class="learning-pulse-progress" aria-labelledby="learning-pulse-progress-title">' +
        '<div class="learning-pulse-section-heading"><div><h3 id="learning-pulse-progress-title">Syllabus completion</h3>' +
          '<p>Completed lessons, based on each curriculum’s own saved completion list.</p></div></div>' +
        '<div class="learning-pulse-syllabus-grid">' + curriculumCards + '</div>' +
        (checklistCard ? '<div class="learning-pulse-checklist-wrap">' + checklistCard + '</div>' : '') +
        '<p class="learning-pulse-legend">No percentage is shown for subjects that do not yet save explicit completion. Metallurgy currently reports practice activity only.</p>' +
      '</section>' +
      '<aside class="learning-pulse-focus" aria-labelledby="learning-pulse-focus-title">' +
        '<div class="learning-pulse-section-heading"><div><h3 id="learning-pulse-focus-title">Good topics to practise next</h3>' +
          '<p>Recommendations from your question history, not a completion score.</p></div></div>' +
        (focus || (!report.totalAttempts
          ? '<p class="learning-pulse-reassurance">Practice recommendations will appear after the first recorded attempt.</p>'
          : '<p class="learning-pulse-reassurance">No developing concepts are currently queued. Keep practising to maintain consistency.</p>')) +
      '</aside>' +
    '</div>' +
    '<section class="learning-pulse-activity" aria-labelledby="learning-pulse-activity-title">' +
      '<div class="learning-pulse-section-heading"><div><h3 id="learning-pulse-activity-title">Practice and mastery</h3>' +
        '<p>These show activity and performance. They do not increase syllabus completion.</p></div></div>' +
      '<div class="learning-pulse-activity-grid">' + activityCards + '</div>' +
    '</section>' +
    '<details class="learning-pulse-mistakes">' +
      '<summary><span>Repeated patterns to revisit</span><span>' +
        (repeatedMistakes.length
          ? plural(repeatedMistakes.length, "repeated pattern") + " found"
          : "No repeated patterns yet") +
      '</span></summary>' +
      '<div class="learning-pulse-mistake-list">' +
        (mistakes || '<p class="learning-pulse-reassurance">Only classified mistakes that occur more than once appear here.</p>') +
      '</div>' +
    '</details>' +
    '<p class="learning-pulse-footnote">Read-only tracker. It reads the existing progress records; it does not rewrite them or change module grading.</p>';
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
    const report = buildCrossDisciplineOverview(snapshot);
    const completion = buildCompletionOverview(
      window.LIMITLESS_STUDIES_CATALOG || [],
      window.LIMITLESS_STUDY_PROGRESS_TRACKERS || {},
      window.localStorage,
    );
    render(report, completion, host);
    if (!syncState.attemptsArchiveValid) {
      const warning = document.createElement("p");
      warning.className = "learning-pulse-warning";
      warning.textContent = "Codeforces learning history could not be fully read. Sync is paused to protect the saved archive.";
      host.append(warning);
    }
  } catch {
    host.innerHTML = '<p class="learning-pulse-error">Learning Pulse could not read one of its progress sources. Your individual modules and saved progress are unaffected.</p>';
  }
}
