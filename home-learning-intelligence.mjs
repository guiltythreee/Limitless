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

function renderCurriculumCard(item) {
  const progress = item.progress;
  const href = item.href ? escapeHtml(item.href) : "";
  const title = href
    ? '<a class="learning-pulse-subject-link" href="' + href + '">' + escapeHtml(item.title) + ' <span aria-hidden="true">↗</span></a>'
    : escapeHtml(item.title);

  if (progress.status !== "available") {
    return (
      '<article class="learning-pulse-completion-card is-unavailable">' +
        '<div class="learning-pulse-completion-top"><div class="learning-pulse-completion-identity"><h4>' + title + '</h4>' +
          '<span class="learning-pulse-completion-kind">TRACKED COURSE</span></div></div>' +
        '<span class="learning-pulse-tracking-state">Saved progress unavailable</span>' +
        '<p class="learning-pulse-untracked-copy">' + escapeHtml(progress.reason || "The saved lesson list could not be read. This course is excluded from the overall percentage.") + '</p>' +
      '</article>'
    );
  }

  const percent = Math.max(0, Math.min(100, progress.percent));
  return (
    '<article class="learning-pulse-completion-card">' +
      '<div class="learning-pulse-completion-top">' +
        '<div class="learning-pulse-completion-identity"><h4>' + title + '</h4>' +
          '<span class="learning-pulse-completion-kind">TRACKED COURSE</span></div>' +
        '<strong class="learning-pulse-completion-value">' + percent + '%</strong>' +
      '</div>' +
      '<div class="learning-pulse-meter" role="progressbar" aria-label="' +
        escapeHtml(item.title) + ': ' + progress.completed + ' of ' + progress.total +
        ' lessons completed" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + percent + '">' +
        '<span style="width:' + percent + '%"></span></div>' +
      '<div class="learning-pulse-completion-detail"><strong>' +
        progress.completed + ' of ' + progress.total + ' lessons completed</strong><span>' +
        progress.remaining + ' remaining</span></div>' +
    '</article>'
  );
}

function renderUntrackedArea(items) {
  if (!items.length) return "";
  const rows = items.map((item) => {
    const href = item.href ? escapeHtml(item.href) : "";
    const title = href
      ? '<a class="learning-pulse-subject-link" href="' + href + '">' + escapeHtml(item.title) + ' <span aria-hidden="true">↗</span></a>'
      : escapeHtml(item.title);
    const explanation = item.id === "metallurgy"
      ? "Practice activity is recorded, but lesson completion is not confirmed."
      : "Lesson completion is not currently recorded for this study area.";
    return (
      '<li><div><strong>' + title + '</strong><span>' + explanation + '</span></div>' +
        '<span class="learning-pulse-untracked-tag">Not counted</span></li>'
    );
  }).join("");

  return (
    '<details class="learning-pulse-untracked">' +
      '<summary><span>Other study areas</span><span>' + items.length + ' without a lesson percentage</span></summary>' +
      '<p>These areas are not included in the overall syllabus figure because they do not provide a canonical lesson-completion list yet.</p>' +
      '<ul>' + rows + '</ul>' +
    '</details>'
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
        '<div class="learning-pulse-completion-identity"><h4>' + title + '</h4>' +
          '<span class="learning-pulse-completion-kind">SEPARATE CHECKLIST</span></div>' +
        '<span class="learning-pulse-tracking-state">Saved checklist unavailable</span>' +
        '<p class="learning-pulse-untracked-copy">' + escapeHtml(checklist.reason || "The saved checklist could not be read.") + '</p>' +
      '</article>'
    );
  }

  return (
    '<article class="learning-pulse-checklist-card">' +
      '<div class="learning-pulse-checklist-top"><div class="learning-pulse-completion-identity"><h4>' + title + '</h4>' +
        '<span class="learning-pulse-completion-kind">CHECKLIST · NOT SYLLABUS</span></div>' +
        '<strong class="learning-pulse-checklist-value">' + checklist.percent + '%</strong></div>' +
      '<p class="learning-pulse-checklist-note">Checklist steps checked off. This is separate from course lesson completion.</p>' +
      '<div class="learning-pulse-meter" role="progressbar" aria-label="Competitive Programming Learning Centre: ' +
        checklist.completedSteps + ' of ' + checklist.totalSteps + ' checklist steps completed" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' +
        checklist.percent + '"><span style="width:' + checklist.percent + '%"></span></div>' +
      '<div class="learning-pulse-completion-detail"><strong>' +
        checklist.completedSteps + ' of ' + checklist.totalSteps + ' steps checked</strong><span>' +
        checklist.completedModules + ' of ' + checklist.totalModules + ' topics fully checked</span></div>' +
      '<p class="learning-pulse-untracked-copy">' +
        checklist.inProgressModules + ' topics partly checked · ' + checklist.remainingModules +
        ' not started. Each topic has concept, C++ and practice checkpoints.</p>' +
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
  const href = MODULE_LINKS[section.id];
  const label = href
    ? '<a class="learning-pulse-subject-link" href="' + href + '">' + escapeHtml(section.label) + ' <span aria-hidden="true">↗</span></a>'
    : escapeHtml(section.label);
  let detail;

  if (!section.attempts) {
    detail = "No practice attempts recorded yet.";
  } else if (section.id === "metallurgy") {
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
      section.concepts + " concepts observed. This does not measure the Learning Centre checklist.";
  } else {
    detail = plural(section.attempts, "practice attempt") + " recorded separately from lesson completion.";
  }

  return (
    '<article class="learning-pulse-activity-card">' +
      '<div><strong>' + label + '</strong>' +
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
  const trackedCourses = completion.disciplines.filter((item) => item.progress.status !== "untracked");
  const untrackedCourses = completion.disciplines.filter((item) => item.progress.status === "untracked");
  const curriculumCards = trackedCourses.map((item) => renderCurriculumCard(item)).join("");
  const untrackedArea = renderUntrackedArea(untrackedCourses);
  const checklistCard = renderChecklistCard(completion.checklist);
  const activityCards = report.sections.map((section) => renderPracticeCard(section, report)).join("");
  const remainingLessons = Math.max(0, completion.totalLessons - completion.completedLessons);
  const remainingLabel = completion.totalLessons > 0 ? remainingLessons.toLocaleString() : "—";
  const trackedCourseLabel = completion.trackedCurricula > 0
    ? completion.availableCurricula + " of " + completion.trackedCurricula + " tracked courses readable"
    : "No tracked course syllabi yet";
  const unreadableCurricula = Math.max(0, completion.trackedCurricula - completion.availableCurricula);
  const scopeCopy = completion.trackedCurricula === 0
    ? "No course currently provides a saved lesson-completion list, so an overall percentage is not shown."
    : "Calculated across " + completion.availableCurricula + " of " + completion.trackedCurricula +
      " tracked course syllabi with readable saved progress." +
      (unreadableCurricula ? " " + unreadableCurricula + " saved course record(s) could not be read and are excluded." : "");
  const overallProgress = completion.overallPercent === null
    ? '<div class="learning-pulse-summary-unavailable">No readable lesson-completion data yet.</div>'
    : '<div class="learning-pulse-summary-primary"><strong>' + completion.overallPercent +
      '%</strong><span>of tracked lessons completed</span></div>' +
      '<div class="learning-pulse-meter learning-pulse-summary-meter" role="progressbar" aria-label="Overall syllabus completion: ' +
      completion.completedLessons + ' of ' + completion.totalLessons + ' lessons completed" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' +
      completion.overallPercent + '"><span style="width:' + completion.overallPercent + '%"></span></div>' +
      '<div class="learning-pulse-summary-counts"><strong>' + completion.completedLessons.toLocaleString() +
      ' of ' + completion.totalLessons.toLocaleString() + ' lessons completed</strong><span>' +
      remainingLessons.toLocaleString() + ' remaining</span></div>';

  host.innerHTML =
    '<div class="learning-pulse-summary learning-pulse-quickview">' +
      '<div class="learning-pulse-summary-main">' +
        '<div class="learning-pulse-summary-heading"><span>OVERALL SYLLABUS COMPLETION</span>' +
          '<span>' + trackedCourseLabel + '</span></div>' +
        (completion.overallPercent === null
          ? '<div class="learning-pulse-summary-unavailable">No saved lesson progress yet.</div>'
          : '<div class="learning-pulse-summary-primary"><strong>' + completion.overallPercent +
            '%</strong><span>' + completion.completedLessons.toLocaleString() + ' of ' +
            completion.totalLessons.toLocaleString() + ' lessons</span></div>' +
            '<div class="learning-pulse-meter learning-pulse-summary-meter" role="progressbar" aria-label="Overall syllabus completion: ' +
            completion.completedLessons + ' of ' + completion.totalLessons + ' lessons completed" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' +
            completion.overallPercent + '"><span style="width:' + completion.overallPercent + '%"></span></div>') +
        '<p class="learning-pulse-quickview-meta">' +
          (completion.totalLessons > 0 ? remainingLabel + ' tracked lessons remaining' : 'No tracked lesson denominator') +
          ' · ' + report.totalAttempts.toLocaleString() + ' practice attempts</p>' +
        '<p class="learning-pulse-quickview-scope">' + escapeHtml(scopeCopy) + '</p>' +
      '</div>' +
    '</div>' +
    '<details class="learning-pulse-details">' +
      '<summary><span>View learning details</span><span>Courses · next practice · activity</span></summary>' +
      '<div class="learning-pulse-details-content">' +
        '<div class="learning-pulse-layout">' +
          '<section class="learning-pulse-progress" aria-labelledby="learning-pulse-progress-title">' +
            '<div class="learning-pulse-section-heading"><div><h3 id="learning-pulse-progress-title">Course completion</h3>' +
              '<p>Each percentage comes from lessons you have explicitly marked complete.</p></div></div>' +
            '<div class="learning-pulse-syllabus-list">' +
              (curriculumCards || '<p class="learning-pulse-reassurance">No tracked course completion is available yet.</p>') +
            '</div>' +
            (checklistCard ? '<div class="learning-pulse-checklist-wrap">' + checklistCard + '</div>' : '') +
            untrackedArea +
          '</section>' +
          '<aside class="learning-pulse-focus" aria-labelledby="learning-pulse-focus-title">' +
            '<div class="learning-pulse-section-heading"><div><h3 id="learning-pulse-focus-title">What to practise next</h3>' +
              '<p>Suggestions come from your question history, not from syllabus completion.</p></div></div>' +
            (focus || (!report.totalAttempts
              ? '<p class="learning-pulse-reassurance">Record a few practice attempts in <a href="competition/">Competitive Programming</a>, <a href="tools/math/index.html">Math Trainer</a> or <a href="probability/studies/">Probability</a> to see focused recommendations here.</p>'
              : '<p class="learning-pulse-reassurance">No developing topics are currently prioritised. Keep practising to maintain consistency.</p>')) +
          '</aside>' +
        '</div>' +
        '<section class="learning-pulse-activity" aria-labelledby="learning-pulse-activity-title">' +
          '<div class="learning-pulse-section-heading"><div><h3 id="learning-pulse-activity-title">Practice activity and mastery</h3>' +
            '<p>These figures describe recorded attempts and performance. They do not change course completion.</p></div></div>' +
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
        '<p class="learning-pulse-footnote">Read-only overview. It reads existing progress records and never rewrites saved study data.</p>' +
      '</div>' +
    '</details>';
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
