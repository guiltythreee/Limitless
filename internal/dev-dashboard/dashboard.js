(function () {
  "use strict";
  const client = window.limitlessSupabase;
  const $ = (id) => document.getElementById(id);
  const status = $("dashboard-status"), access = $("access-panel"), content = $("dashboard-content"), refreshButton = $("refresh-dashboard");
  let loading = false;

  function el(tag, className, text) {
    const item = document.createElement(tag);
    if (className) item.className = className;
    if (text != null) item.textContent = String(text);
    return item;
  }
  function link(url, label, className) {
    let parsed;
    try { parsed = new URL(url); } catch { return el("span", className, label); }
    if (parsed.protocol !== "https:" || parsed.hostname !== "github.com") return el("span", className, label);
    const item = el("a", className, label);
    item.href = parsed.toString(); item.target = "_blank"; item.rel = "noopener noreferrer";
    return item;
  }
  function date(value) {
    const parsed = new Date(value || "");
    return Number.isNaN(parsed.getTime()) ? "Date unavailable" : new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }).format(parsed);
  }
  function accessState(title, message, kind) {
    access.replaceChildren(el("h2", "", title), el("p", "", message));
    access.dataset.state = kind || "info"; access.hidden = false; content.hidden = true; status.textContent = title;
  }
  function checkText(checks) {
    if (!checks) return "Not loaded";
    if (checks.state === "success") return "Passed " + checks.success + "/" + checks.total;
    if (checks.state === "failure") return checks.failure + " failing";
    if (checks.state === "pending") return checks.pending + " pending";
    if (checks.state === "unavailable") return "Checks unavailable";
    return "No check runs";
  }
  function renderPulls(items) {
    const host = $("pull-request-list"); host.replaceChildren();
    if (!items.length) { host.append(el("p", "dev-muted", "No open pull requests.")); return; }
    for (const pr of items) {
      const row = el("article", "dev-list-item"), top = el("div", "dev-list-top");
      top.append(link(pr.url, "#" + pr.number + " · " + pr.title, "dev-item-title"));
      top.append(el("span", "dev-state dev-state-" + ((pr.checks && pr.checks.state) || "unknown"), checkText(pr.checks)));
      const meta = el("p", "dev-item-meta", (pr.headRef || "unknown branch") + " → " + (pr.baseRef || "main") + " · " + (pr.headSha ? pr.headSha.slice(0, 12) : "head SHA unavailable") + " · Updated " + date(pr.updatedAt));
      const flags = [];
      if (pr.draft) flags.push("Draft");
      if (["behind", "dirty", "blocked"].includes(pr.mergeableState)) flags.push(pr.mergeableState);
      if (pr.checksNotLoaded) flags.push("Exact-head checks not loaded");
      if (flags.length) meta.append(" · ", el("span", "dev-flag", flags.join(" · ")));
      row.append(top, meta);
      if (pr.checks && pr.checks.items && pr.checks.items.length) {
        const list = el("div", "dev-check-list");
        for (const check of pr.checks.items.slice(0, 4)) {
          const line = el("div", "dev-check-row");
          const kind = check.status === "completed" ? (["success", "neutral", "skipped"].includes(check.conclusion) ? "success" : "failure") : "pending";
          line.append(el("span", "dev-check-dot dev-check-" + kind, "•"));
          line.append(check.url ? link(check.url, check.name, "dev-check-name") : el("span", "dev-check-name", check.name));
          line.append(el("span", "dev-check-state", check.conclusion || check.status || "unknown"));
          list.append(line);
        }
        row.append(list);
      }
      host.append(row);
    }
  }
  function reviewReasons(pr) {
    const reasons = [];
    if (pr.checks && pr.checks.state === "failure") reasons.push("failing checks");
    if (pr.checks && pr.checks.state === "pending") reasons.push("checks still running");
    if ((pr.checks && pr.checks.state === "unavailable") || pr.checksNotLoaded || !pr.checks) reasons.push("check evidence unavailable");
    if (pr.draft) reasons.push("draft PR");
    if (["behind", "dirty", "blocked"].includes(pr.mergeableState)) reasons.push("merge state: " + pr.mergeableState);
    if (pr.requestedReviewers && pr.requestedReviewers.length) reasons.push("review requested from " + pr.requestedReviewers.join(", "));
    return reasons;
  }
  function renderReview(items) {
    const host = $("review-queue"); host.replaceChildren();
    const queue = items.map((pr) => ({ pr, reasons: reviewReasons(pr) })).filter((item) => item.reasons.length);
    if (!queue.length) { host.append(el("p", "dev-muted", "No immediate PR blockers detected in the loaded evidence.")); return 0; }
    for (const item of queue) {
      const row = el("article", "dev-list-item");
      row.append(link(item.pr.url, "#" + item.pr.number + " · " + item.pr.title, "dev-item-title"));
      row.append(el("p", "dev-item-meta dev-attention-reason", item.reasons.join(" · ")));
      host.append(row);
    }
    return queue.length;
  }
  function renderIssues(items) {
    const host = $("issue-list"); host.replaceChildren();
    if (!items.length) { host.append(el("p", "dev-muted", "No open issues.")); return; }
    for (const issue of items.slice(0, 20)) {
      const row = el("article", "dev-list-item");
      row.append(link(issue.url, "#" + issue.number + " · " + issue.title, "dev-item-title"));
      row.append(el("p", "dev-item-meta", "Updated " + date(issue.updatedAt) + (issue.labels.length ? " · " + issue.labels.join(", ") : "")));
      host.append(row);
    }
  }
  function renderMerges(items) {
    const host = $("merge-list"); host.replaceChildren();
    if (!items.length) { host.append(el("p", "dev-muted", "No recent merged pull requests were returned.")); return; }
    for (const pr of items) {
      const row = el("article", "dev-list-item");
      row.append(link(pr.url, "#" + pr.number + " · " + pr.title, "dev-item-title"));
      row.append(el("p", "dev-item-meta", "Merged " + date(pr.mergedAt))); host.append(row);
    }
  }
  function renderDeployment(deployment) {
    const host = $("deployment-card"); host.replaceChildren();
    if (!deployment) { host.append(el("p", "dev-muted", "No deployment workflow run was returned.")); return "Unknown"; }
    const conclusion = deployment.conclusion || deployment.status || "unknown";
    const kind = conclusion === "success" ? "success" : ["failure", "cancelled", "timed_out"].includes(conclusion) ? "failure" : "pending";
    host.append(el("span", "dev-state dev-state-" + kind, conclusion));
    host.append(el("p", "dev-item-meta", deployment.name + " · " + deployment.branch + " · " + date(deployment.updatedAt)));
    if (deployment.headSha) host.append(el("code", "dev-sha", deployment.headSha.slice(0, 12)));
    if (deployment.url) host.append(link(deployment.url, "Open workflow run ↗", "dev-inline-link"));
    return conclusion;
  }
  function render(data) {
    $("metric-prs").textContent = String(data.pullRequests.length);
    $("metric-issues").textContent = String(data.issues.length);
    $("metric-review").textContent = String(renderReview(data.pullRequests));
    $("metric-prs-note").textContent = "Exact-head checks loaded for up to 15 PRs";
    renderPulls(data.pullRequests); renderIssues(data.issues); renderMerges(data.recentMerges);
    const deployment = renderDeployment(data.deployment);
    $("metric-deploy").textContent = deployment;
    $("metric-deploy-note").textContent = data.deployment ? date(data.deployment.updatedAt) : "No run returned";
    const warnings = $("source-warnings"); warnings.replaceChildren();
    if (data.warnings && data.warnings.length) {
      warnings.hidden = false; warnings.append(el("strong", "", "Some sources are incomplete"));
      const list = el("ul", ""); data.warnings.forEach((warning) => list.append(el("li", "", warning))); warnings.append(list);
    } else warnings.hidden = true;
    $("last-updated").textContent = "Dashboard assembled " + date(data.generatedAt) + " · GitHub cache ≤ " + Math.round((data.sourceCacheTtlSeconds || 180) / 60) + " min" + (data.partial ? " · partial data" : "");
    status.textContent = data.partial ? "Loaded with warnings" : "Live source data loaded";
    access.hidden = true; content.hidden = false;
  }
  async function refresh() {
    if (loading) return;
    if (!client || !client.auth || !client.auth.getSession) {
      accessState("Sign-in unavailable", "The Limitless authentication client did not initialize. Return to Home and retry.", "error"); return;
    }
    loading = true; refreshButton.disabled = true; status.textContent = "Verifying access…";
    try {
      const result = await client.auth.getSession();
      if (result.error) throw result.error;
      const session = result.data && result.data.session;
      if (!session || !session.access_token) {
        accessState("Sign in required", "Sign in to your Limitless account from the profile menu, then return here and refresh.", "info"); return;
      }
      const response = await fetch("/api/internal/dev-dashboard/summary", {
        method: "GET", headers: { Authorization: "Bearer " + session.access_token, Accept: "application/json" },
        cache: "no-store", credentials: "same-origin",
      });
      const data = await response.json().catch(() => ({}));
      if (response.status === 401) { accessState("Session expired", data.error || "Sign in again and retry.", "error"); return; }
      if (response.status === 403) { accessState("Access restricted", data.error || "This dashboard is restricted to its owner.", "error"); return; }
      if (!response.ok) { accessState("Dashboard unavailable", data.error || "The dashboard returned HTTP " + response.status + ".", "error"); return; }
      render(data);
    } catch (error) {
      accessState("Could not load dashboard", error && error.message ? error.message : "A temporary error occurred. Retry shortly.", "error");
    } finally { loading = false; refreshButton.disabled = false; }
  }
  refreshButton.addEventListener("click", refresh);
  if (client && client.auth && client.auth.onAuthStateChange) client.auth.onAuthStateChange(() => refresh());
  refresh();
})();