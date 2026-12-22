(function (root) {
  "use strict";

  const $ = id => root.document.getElementById(id);
  let analyticsModulePromise = null;
  let renderToken = 0;

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, character => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
    })[character]);
  }

  function percent(value) {
    return value == null ? "—" : (value * 100).toFixed(1) + "%";
  }

  function problemUrl(problem) {
    const contestId = Number(problem?.contestId);
    const index = encodeURIComponent(problem?.index || "");
    if (!Number.isSafeInteger(contestId) || contestId <= 0 || !index) return "https://codeforces.com/problemset";
    return contestId >= 100000
      ? "https://codeforces.com/gym/" + contestId + "/problem/" + index
      : "https://codeforces.com/problemset/problem/" + contestId + "/" + index;
  }

  function renderRows(rows, labelKey, valueHtml) {
    return rows.length ? "<ul class=\"cf-analytics-list\">" + rows.map(row =>
      "<li><span>" + escapeHtml(row[labelKey]) + "</span><strong>" + valueHtml(row) + "</strong></li>"
    ).join("") + "</ul>" : "<p class=\"cf-analytics-empty\">No records in this category yet.</p>";
  }

  function renderAnalytics(data, snapshot) {
    const complete = data.historyComplete;
    const overall = data.overall;
    const kpis = [
      ["Attempted problems", overall.attemptedProblems.toLocaleString()],
      ["Officially solved", overall.solvedProblems.toLocaleString()],
      ["Problem solve rate", percent(overall.problemSolveRate)],
      ["Non-accepted verdicts", overall.failedSubmissions.toLocaleString()],
    ];
    const ratingRows = data.ratingBuckets.map(row => ({
      label: row.label,
      value: row.solved + "/" + row.attempted + " · " + percent(row.solved / row.attempted)
    }));
    const topicRows = data.topicBuckets.map(row => ({
      label: row.tag,
      value: row.solved + "/" + row.attempted + " · " + percent(row.solved / row.attempted)
    }));
    const retryRows = data.retryProblems.map(row => ({
      label: (row.problem?.name || row.key) + " · " + (row.problem?.catalogueTier || "outside catalogue"),
      value: row.count + " non-accepted"
    }));
    const verdictRows = data.verdictDistribution.map(row => ({
      label: row.label,
      value: row.count.toLocaleString()
    }));
    const mistakeRows = data.mistakeCounts.map(row => ({
      label: row.label,
      value: row.count + " problem(s)"
    }));
    const assistanceRows = data.assistanceCounts.map(row => ({
      label: row.label,
      value: row.count + " problem(s)"
    }));
    const recommendationRows = data.recommendations.map(row => {
      const problem = row.problem;
      const tier = String(problem.catalogueTier || "curated");
      return "<li class=\"cf-analytics-recommendation\"><div><a href=\"" + escapeHtml(problemUrl(problem))
        + "\" target=\"_blank\" rel=\"noopener noreferrer\">" + escapeHtml(problem.name || row.key)
        + "</a><small>" + escapeHtml(tier.charAt(0).toUpperCase() + tier.slice(1))
        + " · " + escapeHtml(Number.isFinite(problem.rating) ? problem.rating : "Unrated")
        + " · " + escapeHtml(row.reason) + "</small></div></li>";
    }).join("");

    const coverage = "Source: official Codeforces submission history only. " + (snapshot.badgeNote || (complete
      ? "Complete official submission history is available."
      : "A complete official submission history is not available."));
    const historyLabel = snapshot.badgeState === "stale"
      ? "Saved complete snapshot · may be out of date"
      : snapshot.badgeState === "fresh" ? "Fresh official history" : "History incomplete";
    const detailedCoverage = data.recentSubmissionCount == null
      ? "Detailed recent submissions are not available in this browser snapshot."
      : "Verdict distribution and topic evidence use " + data.recentSubmissionCount.toLocaleString()
        + " recent official submissions (maximum 1,000).";

    const weakTopics = data.developingConcepts.length
      ? "<ul class=\"cf-analytics-list\">" + data.developingConcepts.map(item =>
        "<li><span>" + escapeHtml(item.label) + "<small>" + item.failedDistinctQuestions
        + " failed problems across " + item.distinctQuestions + " distinct problems</small></span><strong>"
        + percent(item.accuracy) + " accuracy</strong></li>"
      ).join("") + "</ul>"
      : "<p class=\"cf-analytics-empty\">No topic meets the evidence threshold yet. Recommendations require at least three distinct problems and failures on at least two of them.</p>";

    return "<div class=\"cf-analytics-status\"><span>" + escapeHtml(historyLabel) + "</span><p>" + escapeHtml(coverage) + "</p></div>"
      + "<div class=\"cf-analytics-kpis\">" + kpis.map(([label, value]) =>
        "<div><span>" + escapeHtml(label) + "</span><strong>" + escapeHtml(value) + "</strong></div>"
      ).join("") + "</div>"
      + (!complete ? "<p class=\"cf-analytics-warning\">The available snapshot is incomplete. Counts are known values only; acceptance rates and rating/topic breakdowns are withheld until a complete sync succeeds.</p>" : "")
      + "<p class=\"cf-analytics-method\">Overall denominator: unique problems with at least one official submission. Numerator: unique problems with at least one official Accepted verdict. Local and remote practice-test results are not included.</p>"
      + "<div class=\"cf-analytics-grid\">"
      + "<section><h4>Acceptance by rating bracket</h4><p>Distinct attempted problems in the current curated catalogue only.</p>"
      + (complete ? renderRows(ratingRows, "label", row => escapeHtml(row.value)) : "<p class=\"cf-analytics-empty\">Requires complete official history.</p>") + "</section>"
      + "<section><h4>Acceptance by topic</h4><p>Current curated catalogue; a multi-tag problem appears once in each of its tags.</p>"
      + (complete ? renderRows(topicRows, "label", row => escapeHtml(row.value)) : "<p class=\"cf-analytics-empty\">Requires complete official history.</p>") + "</section>"
      + "<section><h4>Retry history</h4><p>Highest counts of non-accepted official verdicts; not a count of unique problems.</p>"
      + renderRows(retryRows, "label", row => escapeHtml(row.value)) + "</section>"
      + "<section><h4>Verdict distribution</h4><p>" + escapeHtml(detailedCoverage) + "</p>"
      + renderRows(verdictRows, "label", row => escapeHtml(row.value)) + "</section>"
      + "<section><h4>Classified mistakes</h4><p>Explicit learner tags, counted once per problem.</p>"
      + renderRows(mistakeRows, "label", row => escapeHtml(row.value)) + "</section>"
      + "<section><h4>Assistance attribution</h4><p>Optional, self-reported per-problem labels. Unrecorded assistance is unknown, not independent.</p>"
      + renderRows(assistanceRows, "label", row => escapeHtml(row.value)) + "<small>" + data.recordedAssistanceCount.toLocaleString() + " problem(s) with an explicit assistance selection.</small></section>"
      + "</div>"
      + "<section class=\"cf-analytics-next\"><h4>Topics to practise next</h4>" + weakTopics
      + (recommendationRows ? "<h5>Unattempted catalogue problems</h5><ol>" + recommendationRows + "</ol>" : "<p class=\"cf-analytics-empty\">" + escapeHtml(data.recommendationNote) + "</p>")
      + "<p>Recommendations filter the existing catalogue in its Core → Popular → Recent → Niche order and keep its current rating curation.</p></section>"
      + "<p class=\"cf-analytics-solve-time\">Solve duration is not reported: official submission timestamps do not record when solving began, and Codeforces execution time is not solve time.</p>";
  }

  async function refresh() {
    const panel = $("cf-learning-analytics");
    const host = $("cf-learning-analytics-content");
    if (!panel || !host || !panel.open) return;
    const api = root.LimitlessCodeforcesProblems;
    if (!api?.getAnalyticsSnapshot) {
      host.innerHTML = "<p class=\"cf-analytics-empty\">Official submission analytics are still loading.</p>";
      return;
    }
    const snapshot = api.getAnalyticsSnapshot();
    const token = ++renderToken;
    if (!snapshot.loaded) {
      host.innerHTML = "<p class=\"cf-analytics-empty\">Waiting for the Codeforces catalogue and official submission sync.</p>";
      return;
    }
    if (!analyticsModulePromise) analyticsModulePromise = import("./codeforces-analytics.mjs");
    host.innerHTML = "<p class=\"cf-analytics-empty\">Calculating read-only analytics from official submission history…</p>";
    try {
      const module = await analyticsModulePromise;
      if (token !== renderToken || !panel.open) return;
      const data = module.buildCodeforcesAnalytics({
        problems: snapshot.problems,
        submitted: snapshot.submitted,
        solved: snapshot.solved,
        wrong: snapshot.wrong,
        recent: snapshot.recent,
        historyComplete: snapshot.historyComplete,
        mistakeTags: snapshot.mistakeTags,
      });
      host.innerHTML = renderAnalytics(data, snapshot);
    } catch (error) {
      if (token !== renderToken) return;
      host.innerHTML = "<p class=\"cf-analytics-error\">Analytics could not be calculated: "
        + escapeHtml(error.message || "learning intelligence unavailable") + "</p>";
    }
  }

  function init() {
    const panel = $("cf-learning-analytics");
    if (!panel) return;
    panel.addEventListener("toggle", () => { if (panel.open) void refresh(); });
    root.addEventListener("limitless:codeforces-analytics-source-updated", () => { if (panel.open) void refresh(); });
    root.addEventListener("limitless:cloud-sync-hydrated", () => { if (panel.open) void refresh(); });
  }

  root.LimitlessCodeforcesAnalytics = Object.freeze({ refresh });
  if (root.document.readyState === "loading") root.document.addEventListener("DOMContentLoaded", init);
  else init();
})(window);
