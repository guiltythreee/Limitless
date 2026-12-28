import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";

const openTab = (page: import("@playwright/test").Page, name: string) =>
  page.getByRole("tab", { name }).click();

const RUNS_KEY = "limitless.math.v1.runs";
const ATTEMPTS_KEY = "limitless.math.v1.attempts";

const workerVersionId = process.env.LIMITLESS_WORKER_VERSION_ID;
const versionHeaders = workerVersionId
  ? { "Cloudflare-Workers-Version-Overrides": `limitless="${workerVersionId}"` }
  : {};

const retentionReview = {
  version: 1,
  skillId: "math.arithmetic.addition",
  difficultyBand: "tier:adept",
  stage: 1,
  dueAt: 1_767_225_600_000,
  evidenceAt: 1_767_139_200_000,
  reviewedAt: 1_767_225_700_000,
  completed: true,
  distinctQuestions: 3,
  questionFamilies: 2,
};

const sourceRun = {
  id: "math-retention-browser-export-source",
  ts: 1_767_225_600_000,
  mode: "drill",
  tier: "adept",
  retentionReview,
};

const sourceAttempt = {
  run: sourceRun.id,
  i: 1,
  questionId: "fresh-retention-prompt-browser-2",
  questionFamilyId: "family-b",
  primarySkillId: retentionReview.skillId,
  t: "adept",
  r: "correct",
  independent: true,
  hintCount: 0,
  adaptiveStrategy: "retention",
  adaptiveTargetSkillId: retentionReview.skillId,
  adaptiveRetentionStage: retentionReview.stage,
  adaptiveRetentionDueAt: retentionReview.dueAt,
  adaptiveRetentionEvidenceAt: retentionReview.evidenceAt,
  adaptiveReviewId: "math-retention-browser-review-1",
  adaptiveRetentionCompletedAt: retentionReview.reviewedAt,
};

const existingRun = {
  id: "math-retention-browser-destination-existing",
  ts: 1_767_000_000_000,
  mode: "drill",
  tier: "adept",
};

const existingAttempt = {
  run: existingRun.id,
  i: 1,
  questionId: "existing-destination-prompt",
  t: "adept",
  r: "correct",
  independent: true,
};

test("Maths Trainer exports and imports retention metadata through a real browser download/upload without replacing existing progress", async ({ browser }) => {
  const sourceContext = await browser.newContext({ viewport: { width: 1365, height: 900 }, extraHTTPHeaders: versionHeaders });
  const sourcePage = await sourceContext.newPage();
  const sourceErrors: string[] = [];
  sourcePage.on("pageerror", (error) => sourceErrors.push(error.message));
  const sourceResponse = await sourcePage.goto("/tools/math/", { waitUntil: "domcontentloaded" });
  expect(sourceResponse?.status()).toBe(200);
  await expect(sourcePage.getByRole("heading", { name: "Math Trainer" })).toBeVisible();
  // Seed after the app's first boot, then reload so the fixture exercises the same
  // persisted localStorage path that a returning learner uses.
  await sourcePage.evaluate(({ runs, attempts }) => {
    localStorage.setItem("limitless.math.v1.runs", JSON.stringify(runs));
    localStorage.setItem("limitless.math.v1.attempts", JSON.stringify(attempts));
  }, { runs: [sourceRun], attempts: [sourceAttempt] });
  const persistedSource = await sourcePage.evaluate(() => ({
    runs: JSON.parse(localStorage.getItem("limitless.math.v1.runs") || "[]"),
    attempts: JSON.parse(localStorage.getItem("limitless.math.v1.attempts") || "[]"),
  }));
  expect(persistedSource.runs).toContainEqual(sourceRun);
  expect(persistedSource.attempts).toContainEqual(sourceAttempt);
  await expect(sourcePage.locator("#retention-review-panel")).toBeHidden();
  await openTab(sourcePage, "Progress");
  await expect(sourcePage.getByRole("heading", { name: "Your records" })).toBeVisible();

  const exportButton = sourcePage.getByRole("button", { name: "Export progress" });
  await exportButton.scrollIntoViewIfNeeded();
  await exportButton.focus();
  const [download] = await Promise.all([
    sourcePage.waitForEvent("download"),
    sourcePage.keyboard.press("Enter"),
  ]);
  expect(download.suggestedFilename()).toMatch(/^limitless-math-progress-.*\.json$/);
  const downloadPath = await download.path();
  expect(downloadPath).toBeTruthy();
  const backupBytes = await readFile(downloadPath!);
  const backup = JSON.parse(backupBytes.toString("utf8"));
  expect(sourcePage.locator("#io-note")).toContainText("Exported 1 runs.");
  expect(backup.app).toBe("limitless-math");
  expect(backup.runs).toContainEqual(sourceRun);
  expect(backup.attempts).toContainEqual(sourceAttempt);
  expect(backup.runs[0].retentionReview).toEqual(retentionReview);
  expect(backup.attempts[0].adaptiveReviewId).toBe(sourceAttempt.adaptiveReviewId);

  const destinationContext = await browser.newContext({ viewport: { width: 1365, height: 900 }, extraHTTPHeaders: versionHeaders });
  const destinationPage = await destinationContext.newPage();
  const destinationErrors: string[] = [];
  destinationPage.on("pageerror", (error) => destinationErrors.push(error.message));
  const destinationResponse = await destinationPage.goto("/tools/math/", { waitUntil: "domcontentloaded" });
  expect(destinationResponse?.status()).toBe(200);
  await expect(destinationPage.getByRole("heading", { name: "Math Trainer" })).toBeVisible();
  await destinationPage.evaluate(({ runs, attempts }) => {
    localStorage.setItem("limitless.math.v1.runs", JSON.stringify(runs));
    localStorage.setItem("limitless.math.v1.attempts", JSON.stringify(attempts));
  }, { runs: [existingRun], attempts: [existingAttempt] });
  await destinationPage.locator("#file-import").setInputFiles({
    name: download.suggestedFilename(),
    mimeType: "application/json",
    buffer: backupBytes,
  });
  await expect(destinationPage.locator("#io-note")).toContainText("Imported 1 new runs.");

  const imported = await destinationPage.evaluate(({ runsKey, attemptsKey }) => ({
    runs: JSON.parse(localStorage.getItem(runsKey) || "[]"),
    attempts: JSON.parse(localStorage.getItem(attemptsKey) || "[]"),
  }), { runsKey: RUNS_KEY, attemptsKey: ATTEMPTS_KEY });
  expect(imported.runs.map((row: { id: string }) => row.id).sort()).toEqual([
    existingRun.id,
    sourceRun.id,
  ].sort());
  expect(imported.runs.find((row: { id: string }) => row.id === existingRun.id)).toEqual(existingRun);
  expect(imported.runs.find((row: { id: string }) => row.id === sourceRun.id).retentionReview).toEqual(retentionReview);
  expect(imported.attempts).toContainEqual(existingAttempt);
  expect(imported.attempts).toContainEqual(sourceAttempt);

  // Re-importing the same backup must be idempotent and must not duplicate runs or attempts.
  await destinationPage.locator("#file-import").setInputFiles({
    name: download.suggestedFilename(),
    mimeType: "application/json",
    buffer: backupBytes,
  });
  await expect(destinationPage.locator("#io-note")).toContainText("Imported 0 new runs.");
  const repeatedImport = await destinationPage.evaluate(({ runsKey, attemptsKey }) => ({
    runs: JSON.parse(localStorage.getItem(runsKey) || "[]"),
    attempts: JSON.parse(localStorage.getItem(attemptsKey) || "[]"),
  }), { runsKey: RUNS_KEY, attemptsKey: ATTEMPTS_KEY });
  expect(repeatedImport.runs).toHaveLength(2);
  expect(repeatedImport.attempts).toHaveLength(2);

  const beforeReload = await destinationPage.evaluate(({ runsKey, attemptsKey }) => ({
    runs: JSON.parse(localStorage.getItem(runsKey) || "[]"),
    attempts: JSON.parse(localStorage.getItem(attemptsKey) || "[]"),
    cloudStatus: (window as any).LimitlessCloudSync?.getStatus?.() ?? "unavailable",
    hasAccountOwner: Boolean(localStorage.getItem("limitless.cloud-sync.owner")),
    guestSnapshot: Boolean(localStorage.getItem("__limitless.cloud-sync.guest.v1")),
  }), { runsKey: RUNS_KEY, attemptsKey: ATTEMPTS_KEY });
  console.log("Math Trainer before-reload persistence state:", JSON.stringify({
    runIds: beforeReload.runs.map((row: { id: string }) => row.id),
    attemptCount: beforeReload.attempts.length,
    cloudStatus: beforeReload.cloudStatus,
    hasAccountOwner: beforeReload.hasAccountOwner,
    guestSnapshot: beforeReload.guestSnapshot,
  }));

  await destinationPage.reload();
  const afterReload = await destinationPage.evaluate(async ({ runsKey, attemptsKey }) => {
    const win = window as any;
    const sessionResult = await win.limitlessSupabase?.auth?.getSession?.().catch((error: unknown) => ({ error: String(error) }));
    const runs = JSON.parse(localStorage.getItem(runsKey) || "[]");
    const attempts = JSON.parse(localStorage.getItem(attemptsKey) || "[]");
    return {
      runs,
      attempts,
      cloudStatus: win.LimitlessCloudSync?.getStatus?.() ?? "unavailable",
      hasAccountOwner: Boolean(localStorage.getItem("limitless.cloud-sync.owner")),
      guestSnapshot: Boolean(localStorage.getItem("__limitless.cloud-sync.guest.v1")),
      hasAuthSession: Boolean((sessionResult as any)?.data?.session?.user),
      signoutInProgress: Boolean(localStorage.getItem("__limitless.cloud-sync.signout-start")),
      signoutCompleted: Boolean(localStorage.getItem("__limitless.cloud-sync.signout-done")),
    };
  }, { runsKey: RUNS_KEY, attemptsKey: ATTEMPTS_KEY });
  const persistedSourceRun = afterReload.runs.find((row: { id: string }) => row.id === sourceRun.id);
  if (!persistedSourceRun) {
    console.log("Math Trainer after-reload persistence diagnostics:", JSON.stringify({
      runIds: afterReload.runs.map((row: { id: string }) => row.id),
      attemptCount: afterReload.attempts.length,
      cloudStatus: afterReload.cloudStatus,
      hasAccountOwner: afterReload.hasAccountOwner,
      guestSnapshot: afterReload.guestSnapshot,
      hasAuthSession: afterReload.hasAuthSession,
      signoutInProgress: afterReload.signoutInProgress,
      signoutCompleted: afterReload.signoutCompleted,
    }));
  }
  expect(persistedSourceRun, "imported run must remain in local storage after reload").toBeTruthy();
  expect(persistedSourceRun.retentionReview).toEqual(retentionReview);
  expect(afterReload.attempts.find((row: { run: string }) => row.run === sourceRun.id).adaptiveReviewId)
    .toBe(sourceAttempt.adaptiveReviewId);
  expect(sourceErrors).toEqual([]);
  expect(destinationErrors).toEqual([]);

  await sourceContext.close();
  await destinationContext.close();
});

test("Maths Trainer first-use check is keyboard operable and fits a mobile viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  const response = await page.goto("/tools/math/", { waitUntil: "domcontentloaded" });
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { name: "Math Trainer" })).toBeVisible();
  await openTab(page, "Learn");
  await expect(page.getByRole("button", { name: "Check my starting point" })).toBeVisible();

  const initialOverflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(initialOverflow).toBeLessThanOrEqual(1);

  const start = page.getByRole("button", { name: "Check my starting point" });
  await start.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "Maths check-in" })).toBeVisible();
  await expect(page.locator("#assessment-answer")).toBeVisible();
  await expect(page.getByRole("button", { name: "Pause and return later" })).toBeVisible();

  const assessmentOverflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(assessmentOverflow).toBeLessThanOrEqual(1);
  expect(pageErrors).toEqual([]);
});

test("Maths Trainer adaptive practice starts immediately and keeps skill details optional", async ({ page }) => {
  await page.setViewportSize({ width: 1365, height: 900 });
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  const response = await page.goto("/tools/math/", { waitUntil: "domcontentloaded" });
  expect(response?.status()).toBe(200);

  const panel = page.locator("#adaptive-plan-panel");
  await expect(panel).toBeVisible();
  const start = panel.getByRole("button", { name: /^Start 12-question practice$/ });
  await expect(start).toBeVisible();

  const details = panel.locator("details.adaptive-plan-details");
  expect(await details.evaluate((element) => (element as HTMLDetailsElement).open)).toBe(false);
  const initialCopy = await panel.innerText();
  expect(initialCopy).not.toContain("Evidence building");
  expect(initialCopy).not.toContain("Evidence that changes this decision");

  await details.locator("summary").click();
  expect(await details.evaluate((element) => (element as HTMLDetailsElement).open)).toBe(true);
  await expect(panel.locator(".adaptive-plan-item").first()).toBeVisible();
  const expandedCopy = await panel.innerText();
  expect(expandedCopy).not.toContain("Evidence building");
  expect(expandedCopy).not.toContain("Evidence that changes this decision");

  await start.click();
  await expect(page.locator("#screen-play")).toBeVisible();
  await expect(page.locator("#question")).not.toBeEmpty();
  expect(pageErrors).toEqual([]);
});

test("Maths Trainer coach and session settings stay secondary until requested", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  const response = await page.goto("/tools/math/", { waitUntil: "domcontentloaded" });
  expect(response?.status()).toBe(200);

  const adaptive = page.locator("#adaptive-plan-panel");
  const coach = page.locator("#coach-panel");
  const options = page.locator("#practice-options");
  await expect(adaptive.getByRole("button", { name: /^Start 12-question practice$/ })).toBeVisible();
  expect(await options.evaluate((element) => (element as HTMLDetailsElement).open)).toBe(false);
  expect(await page.locator("#coach-profile-tools").evaluate((element) => (element as HTMLDetailsElement).open)).toBe(false);
  expect(await page.locator("#coach-learning-disclosure").evaluate((element) => (element as HTMLDetailsElement).open)).toBe(false);
  await expect(page.locator("#retention-review-panel")).toBeHidden();

  await expect(coach).toBeHidden();

  await options.locator("summary").click();
  expect(await options.evaluate((element) => (element as HTMLDetailsElement).open)).toBe(true);
  await expect(page.getByRole("radiogroup", { name: "Mode" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Start selected session" })).toBeVisible();

  await openTab(page, "Progress");
  await page.locator("#coach-profile-tools summary").click();
  await expect(page.getByRole("button", { name: "Export coach profile" })).toBeVisible();
  await expect(page.locator('label[for="file-profile"]')).toBeVisible();

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
  expect(pageErrors).toEqual([]);
});

test("Maths Trainer reveals skill diagnosis only when a learner opens it", async ({ page }) => {
  await page.setViewportSize({ width: 1365, height: 900 });
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  const response = await page.goto("/tools/math/", { waitUntil: "domcontentloaded" });
  expect(response?.status()).toBe(200);

  const attempts = Array.from({ length: 5 }, (_, index) => ({
    s: "arithmetic",
    r: index < 2 ? "wrong" : "correct",
    q: "997 + " + (index + 1),
    questionId: "coach-evidence-" + index,
    time: 4,
    target: 3,
    effectiveTarget: 3,
    t: "adept",
  }));
  await page.evaluate((rows) => {
    localStorage.setItem("limitless.math.v1.attempts", JSON.stringify(rows));
  }, attempts);
  await page.reload({ waitUntil: "domcontentloaded" });

  await openTab(page, "Progress");
  const detail = page.locator("#coach-evidence-details");
  await expect(detail).toBeVisible();
  expect(await detail.evaluate((element) => (element as HTMLDetailsElement).open)).toBe(false);
  await expect(detail.locator("table").first()).toBeAttached();
  await detail.locator("summary").first().click();
  expect(await detail.evaluate((element) => (element as HTMLDetailsElement).open)).toBe(true);
  await expect(detail.locator("table").first()).toBeVisible();

  const tierDetail = detail.locator(".coach-tier-disclosure");
  if (await tierDetail.count()) {
    expect(await tierDetail.evaluate((element) => (element as HTMLDetailsElement).open)).toBe(false);
  }
  expect(pageErrors).toEqual([]);
});

test("Maths Trainer saves the completed check-in and opens adaptive practice from the outcome", async ({ page }) => {
  await page.setViewportSize({ width: 1365, height: 900 });
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  const response = await page.goto("/tools/math/", { waitUntil: "domcontentloaded" });
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { name: "Math Trainer" })).toBeVisible();

  const existingRun = { id: "assessment-browser-existing-run", ts: 1_767_225_600_000, mode: "drill", tier: "adept" };
  const existingAttempt = {
    run: existingRun.id, i: 1, questionId: "assessment-browser-existing-question",
    t: "adept", r: "correct", independent: true,
  };
  const existingAssessment = {
    id: "assessment-browser-existing-check-in", version: 1, phase: "completed",
    completionStatus: "complete", screeningAttempts: [], confirmationResults: [],
  };
  await page.evaluate(({ run, attempt, assessment }) => {
    localStorage.setItem("limitless.math.v1.runs", JSON.stringify([run]));
    localStorage.setItem("limitless.math.v1.attempts", JSON.stringify([attempt]));
    localStorage.setItem("limitless.math.v1.assessments", JSON.stringify([assessment]));
  }, { run: existingRun, attempt: existingAttempt, assessment: existingAssessment });

  await openTab(page, "Learn");
  await page.getByRole("button", { name: "Check my starting point" }).click();
  await expect(page.getByRole("heading", { name: "Maths check-in" })).toBeVisible();
  for (let index = 0; index < 18; index += 1) {
    await page.getByRole("button", { name: "Skip" }).click();
  }

  await expect(page.locator("#assessment-results")).toBeVisible();
  await expect(page.locator("#assessment-report")).toContainText("0 of 0 answered areas correct");
  await expect(page.locator("#assessment-report")).toContainText("18 areas sampled · 0 incorrect · 18 skipped · 0 not reached");
  await expect(page.locator("#assessment-report")).toContainText("No areas assessed yet");
  const evidence = page.locator("#assessment-report details.assessment-evidence");
  expect(await evidence.evaluate((element) => (element as HTMLDetailsElement).open)).toBe(false);
  await expect(page.getByRole("button", { name: "Save and start adaptive practice" })).toBeVisible();

  await page.getByRole("button", { name: "Save and start adaptive practice" }).click();
  await expect(page.locator("#screen-play")).toBeVisible();
  await expect(page.locator("#question")).not.toBeEmpty();

  const persisted = await page.evaluate(() => ({
    assessments: JSON.parse(localStorage.getItem("limitless.math.v1.assessments") || "[]"),
    assessmentDraft: JSON.parse(localStorage.getItem("limitless.math.v1.assessmentDraft") || "null"),
    runs: JSON.parse(localStorage.getItem("limitless.math.v1.runs") || "[]"),
    attempts: JSON.parse(localStorage.getItem("limitless.math.v1.attempts") || "[]"),
  }));
  expect(persisted.assessments).toHaveLength(2);
  expect(persisted.assessments[0]).toEqual(existingAssessment);
  expect(persisted.assessments[1].screeningAttempts).toHaveLength(18);
  expect(persisted.assessments[1].screeningAttempts.every((row: { result: string }) => row.result === "skipped")).toBe(true);
  expect(persisted.assessments[1].completionStatus).toBe("complete");
  expect(persisted.assessmentDraft).toBeNull();
  expect(persisted.runs).toEqual([existingRun]);
  expect(persisted.attempts).toEqual([existingAttempt]);
  expect(pageErrors).toEqual([]);
});

test("Maths Trainer preserves inconclusive confirmation history across another round and resume", async ({ page }) => {
  await page.setViewportSize({ width: 1365, height: 900 });
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  const response = await page.goto("/tools/math/", { waitUntil: "domcontentloaded" });
  expect(response?.status()).toBe(200);

  const skillId = "math.arithmetic.multiplication";
  const screeningAttempts = [
    { targetSkillId: skillId, result: "wrong", questionFingerprint: "screen-multiply-1",
      questionFamilyId: "math.family.multiplication.facts", independent: true, text: "screening prompt" },
  ];
  const priorResponses = [
    { questionId: "confirm-prior-1", questionFingerprint: "confirm-prior-1",
      questionFamilyId: "math.family.multiplication.facts", primarySkillId: skillId,
      q: "prior prompt 1", result: "wrong", independent: true, hintCount: 0, tier: "adept", ts: 1 },
    { questionId: "confirm-prior-2", questionFingerprint: "confirm-prior-2",
      questionFamilyId: "math.family.multiplication.facts", primarySkillId: skillId,
      q: "prior prompt 2", result: "wrong", independent: true, hintCount: 0, tier: "adept", ts: 2 },
    { questionId: "confirm-prior-3", questionFingerprint: "confirm-prior-3",
      questionFamilyId: "math.family.multiplication.facts", primarySkillId: skillId,
      q: "prior prompt 3", result: "correct", independent: true, hintCount: 0, tier: "adept", ts: 3 },
  ];
  const priorSummary = {
    skillId, status: "insufficient-evidence", reason: "The earlier confirmation did not cover enough families.",
    attempts: 3, distinctQuestions: 3, distinctFamilies: 1, questionFingerprints: priorResponses.map(row => row.questionFingerprint),
    questionFamilyIds: ["math.family.multiplication.facts"], correct: 1, incorrect: 2,
    responses: priorResponses,
    roundHistory: [{ status: "insufficient-evidence", attempts: 3, distinctQuestions: 3,
      distinctFamilies: 1, correct: 1, incorrect: 2 }],
  };
  const draft = {
    id: "assessment-browser-resumable-confirmation", createdAt: 1, updatedAt: 2,
    version: 1, phase: "confirming", completionStatus: "partial",
    screeningAttempts, confirmationResults: [priorSummary],
    activeConfirmation: {
      skillId,
      attempts: [
        { targetSkillId: skillId, result: "skipped", questionFingerprint: "confirm-round-2-skip-1",
          questionFamilyId: "math.family.multiplication.general", independent: true, text: "skipped prompt 1" },
        { targetSkillId: skillId, result: "skipped", questionFingerprint: "confirm-round-2-skip-2",
          questionFamilyId: "math.family.multiplication.near-10", independent: true, text: "skipped prompt 2" },
      ],
    },
  };
  await page.evaluate((value) => {
    localStorage.setItem("limitless.math.v1.assessmentDraft", JSON.stringify(value));
  }, draft);

  await page.reload({ waitUntil: "domcontentloaded" });
  await openTab(page, "Learn");
  const resume = page.getByRole("button", { name: "Resume check-in" });
  await expect(resume).toBeVisible();
  await resume.click();
  await expect(page.locator("#assessment-progress")).toContainText("Targeted confirmation · 3 of 3");
  await expect(page.locator("#assessment-skill")).toBeVisible();

  await page.getByRole("button", { name: "Pause and return later" }).click();
  await openTab(page, "Learn");
  await expect(page.getByRole("button", { name: "Resume check-in" })).toBeVisible();
  await page.reload({ waitUntil: "domcontentloaded" });
  await openTab(page, "Learn");
  await page.getByRole("button", { name: "Resume check-in" }).click();
  await expect(page.locator("#assessment-progress")).toContainText("Targeted confirmation · 3 of 3");

  await page.getByRole("button", { name: "Skip" }).click();
  await expect(page.locator("#assessment-results")).toBeVisible();
  const moreEvidence = page.getByRole("button", { name: /Gather more evidence: Multiplication/ });
  await expect(moreEvidence).toBeVisible();

  const mergedBeforeSave = await page.evaluate(() => {
    const draftValue = JSON.parse(localStorage.getItem("limitless.math.v1.assessmentDraft") || "null");
    return draftValue?.confirmationResults?.[0] ?? null;
  });
  expect(mergedBeforeSave.responses).toHaveLength(3);
  expect(mergedBeforeSave.roundHistory).toHaveLength(2);
  expect(mergedBeforeSave.roundHistory[0].attempts).toBe(3);
  expect(mergedBeforeSave.roundHistory[1].attempts).toBe(0);
  expect(mergedBeforeSave.responses.find((row: { questionFingerprint: string }) =>
    row.questionFingerprint === "confirm-prior-1").result).toBe("wrong");

  await page.getByRole("button", { name: "Save check-in and return" }).click();
  await openTab(page, "Learn");
  await expect(page.getByRole("button", { name: "Resume check-in" })).toBeVisible();
  await page.reload({ waitUntil: "domcontentloaded" });
  await openTab(page, "Learn");
  await page.getByRole("button", { name: "Resume check-in" }).click();
  await expect(page.getByRole("button", { name: /Gather more evidence: Multiplication/ })).toBeVisible();

  const persisted = await page.evaluate(() => {
    const value = JSON.parse(localStorage.getItem("limitless.math.v1.assessmentDraft") || "null");
    return value?.confirmationResults?.[0] ?? null;
  });
  expect(persisted.responses).toHaveLength(3);
  expect(persisted.roundHistory).toHaveLength(2);
  expect(pageErrors).toEqual([]);
});

test("Math Trainer offline app reloads and supports first-use practice without network access", async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 1365, height: 900 } });
  const page = await context.newPage();
  const pageErrors: string[] = [];
  const consoleErrors: string[] = [];
  const failedRequests: string[] = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("console", message => { if (message.type() === "error") consoleErrors.push(message.text()); });
  page.on("requestfailed", request => failedRequests.push(request.url() + " :: " + (request.failure()?.errorText || "failed")));

  const response = await page.goto("/tools/math/", { waitUntil: "domcontentloaded" });
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { name: "Math Trainer" })).toBeVisible();

  await expect(page.locator("#offline-pack-status")).toContainText("Math Trainer app ready", { timeout: 30_000 });
  await expect(page.getByRole("button", { name: /Enable offline app|Download offline pack/ })).toHaveCount(0);

  // Reload once online so this page is controlled by the newly activated worker.
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "Math Trainer" })).toBeVisible();
  const cachedPaths = await page.evaluate(async () => {
    const names = await caches.keys();
    const name = names.find(value => value.startsWith("limitless-math-offline-pack-"));
    if (!name) return [];
    const cache = await caches.open(name);
    return (await cache.keys()).map(request => new URL(request.url).pathname);
  });
  expect(cachedPaths).toContain("/tools/math/index.html");
  expect(cachedPaths).toContain("/tools/math/game.js");
  expect(cachedPaths).toContain("/tools/math/engine.js");
  expect(cachedPaths).toContain("/tools/math/teaching-content.js");
  expect(cachedPaths).toContain("/tools/math/storage.js");
  expect(cachedPaths).toContain("/shared/rewards.mjs");
  expect(cachedPaths).toContain("/shared/studies/intelligence.mjs");
  expect(cachedPaths).not.toContain("/supabase/client.js");
  expect(cachedPaths.some(path => path.includes("/supabase/"))).toBe(false);

  await context.setOffline(true);
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "Math Trainer" })).toBeVisible();
  expect(await page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);

  const offlineAssetFailures = await page.evaluate(async () => {
    const manifest = await (await fetch("./offline-manifest.json")).json();
    const allowedSharedAssets = ["/shared/rewards.mjs", "/shared/studies/intelligence.mjs"];
    if (!manifest.assets.every((asset: string) => asset.startsWith("/tools/math/") || allowedSharedAssets.includes(asset))) {
      return [{ asset: "manifest contains an asset outside the worker scope and shared dependency allowlist", status: 0 }];
    }
    const results = await Promise.all(manifest.assets.map(async (asset: string) => {
      try {
        const response = await fetch(asset, { cache: "reload" });
        return { asset, status: response.status, ok: response.ok };
      } catch {
        return { asset, status: 0, ok: false };
      }
    }));
    return results.filter((result: { ok: boolean }) => !result.ok);
  });
  expect(offlineAssetFailures).toEqual([]);

  // The first-use assessment exercises the question engine and local progress
  // persistence, not merely the cached HTML shell.
  const offlineRuntime = await page.evaluate(() => ({
    game: typeof (window as any).MathGame,
    assessment: typeof (window as any).MathAssessment,
    planner: typeof (window as any).MathExercisePlanner,
    engine: typeof (window as any).MathEngine,
    rewards: typeof (window as any).LimitlessMathRewards,
    button: (() => { const button = document.getElementById("btn-assessment") as HTMLButtonElement | null; return button ? { disabled: button.disabled, text: button.textContent, hidden: !button.checkVisibility() } : null; })(),
    scriptResources: performance.getEntriesByType("resource").map(entry => entry.name).filter(name => /(?:assessment|game|engine|math-coach|exercise-planner|math-rewards)/i.test(name)),
  }));
  console.log("Offline Math Trainer runtime diagnostics:", JSON.stringify({ offlineRuntime, pageErrors, consoleErrors, failedRequests }));
  expect(offlineRuntime.rewards).toBe("object");
  expect(failedRequests.some(url => url.includes("/shared/rewards.mjs") || url.includes("/shared/studies/intelligence.mjs"))).toBe(false);
  await openTab(page, "Progress");
  await expect(page.locator("#math-learning-insights")).toContainText("Concept mastery across your training history", { timeout: 10_000 });
  await openTab(page, "Learn");
  await page.getByRole("button", { name: "Check my starting point" }).click();
  const afterClick = await page.evaluate(() => ({
    screenHidden: document.getElementById("screen-assessment")?.hidden,
    question: document.getElementById("assessment-question")?.textContent,
    state: (window as any).MathGame?.assessmentState?.(),
    assessmentSkills: (window as any).MathAssessment?.SCREENING_SKILLS?.length,
    assessmentQuestionFactory: typeof (window as any).MathEngine?.assessmentQuestion,
  }));
  console.log("Offline Math Trainer after-click diagnostics:", JSON.stringify(afterClick));
  await expect(page.locator("#assessment-question")).toBeVisible();
  await expect(page.locator("#assessment-answer")).toBeVisible();
  await page.locator("#assessment-answer").fill("0");
  await page.getByRole("button", { name: "Submit answer" }).click();
  await expect.poll(async () => page.evaluate(() => {
    const raw = localStorage.getItem("limitless.math.v1.assessmentDraft");
    return raw ? JSON.parse(raw).screeningAttempts.length : 0;
  })).toBe(1);

  await context.setOffline(false);
  await expect(page.locator("#offline-pack-status")).toContainText("Math Trainer app ready", { timeout: 10_000 });
  expect(pageErrors).toEqual([]);
  await context.close();
});


test("Maths Trainer reveals progressive hints and a worked solution without crediting assisted answers as independent", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  const response = await page.goto("/tools/math/", { waitUntil: "domcontentloaded" });
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { name: "Math Trainer" })).toBeVisible();

  await page.evaluate(() => {
    (window as any).MathGame.startRun({
      mode: "drill",
      drill: { skills: ["Addition"], weights: { Addition: 1 }, kind: "accuracy", before: {} },
    });
  });
  await expect(page.locator("#screen-play")).toBeVisible();
  await expect(page.locator("#teaching-tools")).toBeVisible();
  await page.getByRole("button", { name: "Show a hint" }).click();
  await expect(page.locator("#teaching-hints")).toContainText("Hint 1:");
  await page.locator("#answer").fill("0");
  await page.locator("#answer").press("Enter");
  await expect(page.locator("#teaching-solution")).toBeVisible();
  await expect(page.locator("#teaching-solution-steps li").last()).toContainText("The total is");
  const assistedAttempt = await page.evaluate(() => (window as any).MathGame.state().attempts[0]);
  expect(assistedAttempt.independent).toBe(false);
  expect(assistedAttempt.hintCount).toBe(1);
  await page.getByRole("button", { name: "Continue to next question" }).click();
  await expect(page.locator("#answer")).toBeEnabled();
  await expect(page.locator("#teaching-tools")).toBeVisible();
  expect(pageErrors).toEqual([]);
});

test("Maths Trainer reports partial progress imports when one storage area cannot be saved", async ({ page }) => {
  await page.addInitScript(() => {
    const originalSetItem = Storage.prototype.setItem;
    (window as any).__blockMathAttemptWrites = false;
    Storage.prototype.setItem = function (key, value) {
      if (key === "limitless.math.v1.attempts" && (window as any).__blockMathAttemptWrites) {
        throw new DOMException("Storage quota exceeded", "QuotaExceededError");
      }
      return originalSetItem.call(this, key, value);
    };
  });
  const response = await page.goto("/tools/math/", { waitUntil: "domcontentloaded" });
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { name: "Math Trainer" })).toBeVisible();
  // Reject one localStorage owner while leaving the other imported progress areas writable.
  await page.evaluate(() => { (window as any).__blockMathAttemptWrites = true; });
  const backup = {
    app: "limitless-math",
    version: 2,
    exportedAt: new Date().toISOString(),
    runs: [{ id: "partial-import-run", ts: 1_767_225_600_000 }],
    attempts: [{ run: "partial-import-run", i: 1, t: "adept", r: "correct" }],
    assessments: [],
    assessmentDraft: null,
    meta: null,
  };
  await page.locator("#file-import").setInputFiles({
    name: "math-progress-partial.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify(backup)),
  });
  await expect(page.locator("#io-note")).toContainText("Imported 1 new runs.");
  await expect(page.locator("#io-note")).toContainText("Some data could not be saved: attempts.");
  const persisted = await page.evaluate(() => ({
    runs: JSON.parse(localStorage.getItem("limitless.math.v1.runs") || "[]"),
    attempts: JSON.parse(localStorage.getItem("limitless.math.v1.attempts") || "[]"),
  }));
  expect(persisted.runs).toContainEqual(backup.runs[0]);
  expect(persisted.attempts).toEqual([]);
});
