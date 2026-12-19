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

  function internalLink(path, label, className) {
    let parsed;
    try { parsed = new URL(path, window.location.origin); } catch { return el("span", className, label); }
    if (parsed.origin !== window.location.origin) return el("span", className, label);
    const item = el("a", className, label);
    item.href = parsed.toString();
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

  function readinessLabel(value) {
    return value === "published" ? "Published" : value === "partial" ? "Partial" : value === "empty" ? "Empty" : value === "planned" ? "Planned" : "Not declared";
  }
  function readinessClass(value) {
    return value === "published" ? "success" : value === "partial" ? "pending" : value === "empty" ? "failure" : "unknown";
  }
  function curriculumContentLink(route, label) {
    if (!route || route === "/") return null;
    let parsed;
    try { parsed = new URL(route, window.location.origin); } catch { return null; }
    if (parsed.origin === window.location.origin) return internalLink(parsed.toString(), label, "dev-tree-link");
    if (parsed.protocol !== "https:") return null;
    const item = el("a", "dev-tree-link", label);
    item.href = parsed.toString();
    item.target = "_blank";
    item.rel = "noopener noreferrer";
    return item;
  }

  function renderQualityProfile(profile) {
    const details = el("details", "dev-quality-details");
    const state = profile.profileStatus === "approved" ? "Profile approved" : "Draft profile";
    details.append(el("summary", "", "Curriculum evidence · " + state));
    const body = el("div", "dev-quality-body");
    if (profile.title) body.append(el("p", "dev-quality-facts", "Source profile: " + profile.title));
    body.append(el("p", "dev-quality-facts",
      (profile.topicsWithConceptsCount ?? 0) + "/" + (profile.topicCount ?? 0) + " topics with concept records · "
      + (profile.conceptCount ?? 0) + " concepts · "
      + (profile.workedExampleCount ?? 0) + " worked-example links · "
      + (profile.practiceFamilyCount ?? 0) + " practice families · "
      + (profile.illustrationAssetCount ?? 0) + " visual assets"));
    const evidence = profile.outcomeEvidence || {};
    body.append(el("p", "dev-quality-facts",
      "Outcomes with evidence links — theory: " + (evidence.teaching ?? 0) + "/" + (profile.outcomeCount ?? 0)
      + " · examples: " + (evidence.demonstration ?? 0) + "/" + (profile.outcomeCount ?? 0)
      + " · practice: " + (evidence.practice ?? 0) + "/" + (profile.outcomeCount ?? 0)
      + " · assessment: " + (evidence.assessment ?? 0) + "/" + (profile.outcomeCount ?? 0)));
    const lessonEvidence = profile.lessonEvidence || {};
    body.append(el("p", "dev-quality-facts",
      "Lesson records with mapped links — theory: " + (lessonEvidence.teaching ?? 0) + "/" + (profile.lessonCount ?? 0)
      + " · examples: " + (lessonEvidence.demonstration ?? 0) + "/" + (profile.lessonCount ?? 0)
      + " · practice: " + (lessonEvidence.practice ?? 0) + "/" + (profile.lessonCount ?? 0)
      + " · assessment: " + (lessonEvidence.assessment ?? 0) + "/" + (profile.lessonCount ?? 0)));
    body.append(el("p", "dev-quality-facts",
      "References verified: " + (profile.verifiedReferenceCount ?? 0) + "/" + (profile.referenceCount ?? 0)
      + " · pending: " + (profile.pendingReferenceCount ?? 0)
      + " · source revision: " + (profile.sourceRevision || "not recorded")));
    body.append(el("p", "dev-quality-facts",
      "Review gates — scope: " + (profile.scopeReviewStatus || "pending")
      + " · prerequisites: " + (profile.prerequisiteReviewStatus || "pending")
      + " · accessibility: " + (profile.accessibilityReviewStatus || "pending")
      + " · independent sample: " + (profile.independentSampleStatus || "pending")));
    body.append(el("p", "dev-quality-disclaimer",
      "Structural source links only. These counts do not establish correctness, teaching depth, learner mastery or academic certification."));
    details.append(body);
    return details;
  }

  function renderQualityEvidence(item) {
    const evidence = item.qualityEvidence;
    if (!evidence) return null;
    if (item.kind === "topic") {
      if (!evidence.mapped) return el("p", "dev-quality-empty", "No topic-level evidence mapping in the registered profile.");
      return el("p", "dev-quality-facts",
        "Mapped topic evidence: " + (evidence.conceptCount ?? 0) + " concepts · "
        + (evidence.canonicalElementCount ?? 0) + " canonical elements · "
        + (evidence.workedExampleCount ?? 0) + " worked examples · "
        + (evidence.practiceFamilyCount ?? 0) + " practice families · "
        + (evidence.illustrationAssetCount ?? 0) + " visual assets");
    }
    if (item.kind === "lesson") {
      if (!evidence.mapped) return el("p", "dev-quality-empty", "No lesson-outcome evidence mapped in the registered profile.");
      const labels = [
        ["teaching", "theory"],
        ["demonstration", "examples"],
        ["practice", "practice"],
        ["assessment", "assessment"],
      ];
      const linked = labels.filter(([key]) => evidence[key]).map(([, label]) => label);
      const missing = labels.filter(([key]) => !evidence[key]).map(([, label]) => label);
      return el("p", "dev-quality-facts",
        "Mapped lesson evidence — " + (linked.length ? linked.join(" · ") : "no links")
        + (missing.length ? " · not mapped: " + missing.join(", ") : ""));
    }
    return null;
  }

  function renderCurriculumContentNode(item, depth = 0) {
    const details = el("details", "dev-tree-unit");
    details.dataset.depth = String(depth);
    details.dataset.contentId = item.id || "";
    details.dataset.contentKind = item.kind || "content";
    const summary = el("summary", "dev-tree-unit-summary");
    summary.append(el("span", "dev-tree-unit-title", item.title || item.id));
    const kindLabel = ({
      course: "Course", topic: "Topic", lesson: "Lesson",
      "practice-set": "Practice", assessment: "Assessment", resource: "Resource",
    })[item.kind] || "Content";
    summary.append(el("span", "dev-tree-kind", kindLabel));
    if (item.children && item.children.length) {
      summary.append(el("span", "dev-tree-kind", item.children.length + " child entries"));
    }
    details.append(summary);

    const body = el("div", "dev-tree-unit-body");
    if (item.description) body.append(el("p", "dev-tree-description", item.description));
    const routeLabel = item.kind === "resource" ? "Open resource ↗" : item.kind === "lesson" ? "Open lesson ↗" : "Open source ↗";
    const route = curriculumContentLink(item.route, routeLabel);
    if (route) body.append(route);
    if (item.structureWarning) body.append(el("p", "dev-tree-empty", item.structureWarning));
    if (item.qualityProfile) body.append(renderQualityProfile(item.qualityProfile));
    else if (item.kind === "course") {
      const message = item.qualityEvidenceAvailable === false
        ? "Curriculum evidence catalogue unavailable; profile status not loaded."
        : "No curriculum quality profile is registered; content evidence is not assessed.";
      body.append(el("p", "dev-quality-empty", message));
    }
    const qualityEvidence = renderQualityEvidence(item);
    if (qualityEvidence) body.append(qualityEvidence);
    if (item.capabilities && item.capabilities.length) {
      body.append(el("p", "dev-tree-facts", "Available capabilities: " + item.capabilities.join(" · ")));
    }
    if (item.children && item.children.length) {
      const children = el("div", "dev-tree-content-children");
      for (const child of item.children) children.append(renderCurriculumContentNode(child, depth + 1));
      body.append(children);
    } else if (item.kind === "course" || item.kind === "topic") {
      body.append(el("p", "dev-tree-empty", "No child topic or lesson entries are currently declared in this source registration."));
    }
    details.append(body);
    return details;
  }

  function renderCurriculumNode(node, depth = 0) {
    const details = el("details", "dev-tree-node");
    details.dataset.depth = String(depth);
    const summary = el("summary", "dev-tree-summary");
    const title = el("span", "dev-tree-title", node.title || node.id);
    const meta = el("span", "dev-tree-meta");
    const kindLabel = ({ directory: "Directory", "academic-discipline": "Discipline", branch: "Branch", subject: "Subject", "learning-tool": "Tool" })[node.kind] || node.kind || "Topic";
    meta.append(el("span", "dev-tree-kind", kindLabel));
    if (node.readiness) meta.append(el("span", "dev-tree-readiness dev-readiness-" + readinessClass(node.readiness), readinessLabel(node.readiness)));
    else if (node.status === "planned") meta.append(el("span", "dev-tree-readiness dev-readiness-planned", "Planned"));
    else if (node.registered) meta.append(el("span", "dev-tree-readiness dev-readiness-registered", "Registered"));
    summary.append(title, meta);
    details.append(summary);

    const body = el("div", "dev-tree-body");
    if (node.description) body.append(el("p", "dev-tree-description", node.description));
    if (node.route) body.append(internalLink(node.route, "Open section ↗", "dev-tree-link"));
    if (Array.isArray(node.qualityProfiles) && node.qualityProfiles.length) {
      const heading = el("h4", "dev-tree-subheading", "Curriculum evidence profiles");
      body.append(heading);
      for (const profile of node.qualityProfiles) body.append(renderQualityProfile(profile));
    } else if (node.qualityProfileCount > 0) {
      body.append(el("p", "dev-quality-empty", node.qualityProfileCount + " quality profile(s) are attached to registered course entries below."));
    } else if (node.registered && node.qualityProfileCount === 0) {
      body.append(el("p", "dev-quality-empty", "No curriculum quality profile is registered; content evidence is not assessed."));
    }
    if (node.courseUnits && node.courseUnits.length) {
      const heading = el("h4", "dev-tree-subheading", "Registered course content");
      body.append(heading);
      const units = el("div", "dev-tree-units");
      for (const item of node.courseUnits) units.append(renderCurriculumContentNode(item, depth + 1));
      body.append(units);
    }
    if (node.qualityProfiles && node.qualityProfiles.length) {
      body.append(el("h4", "dev-tree-subheading", "Curriculum quality profiles"));
      for (const profile of node.qualityProfiles) body.append(renderQualityProfile(profile));
    }
    if (node.lessonDenominator !== null && node.lessonDenominator !== undefined) {
      body.append(el("p", "dev-tree-facts", node.lessonDenominator + " lessons in the registered completion denominator. Learner progress is not read here."));
    } else if (node.registered) {
      body.append(el("p", "dev-tree-facts", "Registered source; no shared lesson-completion denominator is declared."));
    }
    if (node.capabilities && node.capabilities.length) {
      body.append(el("p", "dev-tree-facts", "Available capabilities: " + node.capabilities.join(" · ")));
    }
    if (node.children && node.children.length) {
      const children = el("div", "dev-tree-children");
      for (const child of node.children) children.append(renderCurriculumNode(child, depth + 1));
      body.append(children);
    } else if (!(node.courseUnits && node.courseUnits.length)) {
      body.append(el("p", "dev-tree-empty", node.registered
        ? "No child topic or lesson nodes are currently exposed by this discipline's shared registration."
        : "No child sections are currently declared in the academic taxonomy."));
    }
    details.append(body);
    return details;
  }

  function renderCourses(overview) {
    const host = $("course-list"); host.replaceChildren();
    if (!overview || !overview.curriculumTree) {
      host.append(el("p", "dev-muted", "The canonical academic taxonomy is unavailable. No topic structure is being inferred."));
      $("metric-courses").textContent = "—";
      $("metric-lessons").textContent = "—";
      $("metric-planned").textContent = "—";
      $("learning-track-list").replaceChildren(el("p", "dev-muted", "No separate learning tracks returned."));
      return;
    }
    $("metric-courses").textContent = String(overview.registeredCount);
    $("metric-lessons").textContent = overview.trackedLessonDenominators + "/" + overview.registeredCount;
    $("metric-planned").textContent = String(overview.plannedSubjectCount);
    for (const directory of overview.curriculumTree.directories || []) host.append(renderCurriculumNode(directory));
    if (overview.curriculumTree.tools && overview.curriculumTree.tools.length) {
      const tools = el("details", "dev-tree-node dev-tree-tools");
      const summary = el("summary", "dev-tree-summary");
      summary.append(el("span", "dev-tree-title", "Learning tools"));
      summary.append(el("span", "dev-tree-kind", "Tools"));
      tools.append(summary);
      const body = el("div", "dev-tree-body");
      for (const tool of overview.curriculumTree.tools) body.append(renderCurriculumNode(tool, 1));
      tools.append(body); host.append(tools);
    }
    $("course-progress-note").textContent = overview.semantics || "The tree is assembled from the academic taxonomy and registered course metadata. It does not read learner progress.";
    const trackHost = $("learning-track-list"); trackHost.replaceChildren();
    if (!overview.additionalPrograms || !overview.additionalPrograms.length) {
      trackHost.append(el("p", "dev-muted", "No separate learning tracks were returned."));
    } else {
      for (const program of overview.additionalPrograms) {
        const card = el("article", "dev-course-card dev-learning-track-card");
        const top = el("div", "dev-course-top");
        top.append(internalLink(program.href || "/", program.title, "dev-course-title"));
        top.append(el("span", "dev-state dev-state-unknown", "Learning track"));
        card.append(top);
        const facts = el("div", "dev-course-facts");
        facts.append(el("span", "", program.moduleCount === null ? "Module count unavailable" : program.moduleCount + " modules"));
        facts.append(el("span", "", (program.checkpoints || []).length + " checkpoints per module"));
        card.append(facts);
        if (program.checkpoints && program.checkpoints.length) card.append(el("p", "dev-item-meta", "Checkpoints: " + program.checkpoints.join(" · ")));
        trackHost.append(card);
      }
    }
  }
  function integrationStatusClass(statusValue) {
    return statusValue === "Healthy" ? "success" : statusValue === "Degraded" ? "failure" : statusValue === "Needs attention" ? "pending" : "unknown";
  }
  function renderIntegrations(data) {
    const host = $("integration-list"); host.replaceChildren();
    const overview = data && data.integrations;
    if (!overview || !Array.isArray(overview.integrations)) {
      host.append(el("p", "dev-muted", "Integration registry or latest health evidence is unavailable."));
      $("metric-integrations").textContent = "—";
      $("integration-run-meta").textContent = "No current health run available.";
      return;
    }
    $("metric-integrations").textContent = overview.counts.healthy + "/" + overview.counts.total;
    const run = overview.run;
    $("integration-run-meta").textContent = run
      ? "Latest main-branch run · " + run.event + " · " + date(run.updatedAt) + " · " + (run.headSha || "").slice(0, 12)
      : "No main-branch integration health run was returned.";
    if (run && run.url) $("integration-run-meta").append(link(run.url, "Open run ↗", "dev-inline-link"));
    for (const integration of overview.integrations) {
      const card = el("article", "dev-integration-card");
      const top = el("div", "dev-course-top");
      top.append(el("strong", "dev-course-title", integration.name));
      top.append(el("span", "dev-state dev-state-" + integrationStatusClass(integration.health.status), integration.health.status));
      card.append(top);
      const components = el("p", "dev-item-meta dev-integration-components");
      components.textContent = integration.components.map((component) => component.name + (component.version ? " " + component.version : "")).join(" · ") || integration.category;
      card.append(components);
      const detail = el("p", "dev-muted dev-integration-rationale", integration.health.rationale);
      card.append(detail);
      const points = el("p", "dev-item-meta", (integration.executionModes || []).join(" · ") + " · " + integration.contractTests.length + " contract test references");
      card.append(points);
      const disclosure = el("details", "dev-integration-details");
      const summaryLine = el("summary", "", "Integration details");
      disclosure.append(summaryLine);
      if (integration.integrationPoints.length) {
        disclosure.append(el("p", "dev-item-meta", integration.integrationPoints.join(" ")));
      }
      if (integration.ownerPaths.length) disclosure.append(el("p", "dev-item-meta", "Owner paths: " + integration.ownerPaths.join(", ")));
      if (integration.contractTests.length) disclosure.append(el("p", "dev-item-meta", "Contract tests: " + integration.contractTests.join(" · ")));
      if (integration.humanAcceptance.length) disclosure.append(el("p", "dev-item-meta", "Human gate: " + integration.humanAcceptance.join(" ")));
      if (integration.securityBoundary) disclosure.append(el("p", "dev-item-meta", "Boundary: " + integration.securityBoundary));
      if (integration.health.jobs.length) {
        const jobs = el("ul", "dev-integration-jobs");
        for (const job of integration.health.jobs) jobs.append(el("li", "", job.name + ": " + (job.conclusion || job.status)));
        disclosure.append(jobs);
      }
      card.append(disclosure);
      host.append(card);
    }
  }


  function renderPlatformSystems(items) {
    const host = $("platform-system-list"); host.replaceChildren();
    if (!Array.isArray(items) || !items.length) {
      host.append(el("p", "dev-muted", "No production subsystem checks were returned."));
      return;
    }
    for (const system of items) {
      const card = el("article", "dev-platform-card");
      const top = el("div", "dev-course-top");
      top.append(el("strong", "dev-course-title", system.name));
      const kind = system.status === "Verified" ? "success" : system.status === "Degraded" ? "failure" : "unknown";
      top.append(el("span", "dev-state dev-state-" + kind, system.status));
      card.append(top);
      const evidence = el("ul", "dev-platform-evidence");
      for (const step of system.evidence || []) {
        evidence.append(el("li", "", step.name + " · " + (step.conclusion || step.status)));
      }
      card.append(evidence);
      if (system.runUrl) card.append(link(system.runUrl, "Production run ↗", "dev-inline-link"));
      host.append(card);
    }
  }

  function render(data) {
    $("metric-prs").textContent = String(data.pullRequests.length);
    $("metric-issues").textContent = String(data.issues.length);
    $("metric-review").textContent = String(renderReview(data.pullRequests));
    $("metric-prs-note").textContent = "Exact-head checks loaded for up to 15 PRs";
    renderCourses(data.courses); renderIntegrations(data); renderPlatformSystems(data.platformSystems);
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
  $("expand-curriculum").addEventListener("click", () => {
    $("course-list").querySelectorAll("details.dev-tree-node, details.dev-tree-unit").forEach((node) => { node.open = true; });
  });
  $("collapse-curriculum").addEventListener("click", () => {
    $("course-list").querySelectorAll("details").forEach((node) => { node.open = false; });
  });
  refreshButton.addEventListener("click", refresh);
  if (client && client.auth && client.auth.onAuthStateChange) client.auth.onAuthStateChange(() => refresh());
  refresh();
})();