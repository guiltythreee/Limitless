import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";

const openMore = (page: import("@playwright/test").Page) =>
  page.locator("#more-menu > summary").click();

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
  await openMore(sourcePage);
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

test("Maths Trainer offers one training button and keeps everything else under More", async ({ page }) => {
  test.setTimeout(300_000);
  await page.setViewportSize({ width: 390, height: 844 });
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  const response = await page.goto("/tools/math/", { waitUntil: "domcontentloaded" });
  expect(response?.status()).toBe(200);

  const start = page.getByRole("button", { name: "Start today's training" });
  await expect(start).toBeVisible();
  await expect(page.getByRole("tab")).toHaveCount(0);
  await expect(page.locator("#practice-options")).toBeHidden();
  await openMore(page);
  await expect(page.locator("#practice-options")).toBeVisible();
  await expect(page.getByRole("button", { name: "Export progress" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);

  await start.click();
  await expect(page.locator("#screen-play")).toBeVisible();
  const playRun = async (wrongFirst: boolean, slowSecond = false) => {
    for (let step = 0; step < 120 && !(await page.locator("#screen-daily").isVisible()); step += 1) {
      if (await page.locator("#teaching-next").isVisible()) { await page.locator("#teaching-next").click(); continue; }
      const answer = await page.evaluate(() => (window as any).MathGame.state().q.answerText);
      const slow = slowSecond && await page.evaluate(() => {
        const state = (window as any).MathGame.state(), slots = state.adaptivePlan.slots;
        return state.attempts.length > 0 && slots[state.attempts.length]?.skillId === slots[1].skillId;
      });
      if (slow) await page.waitForTimeout(25_000);
      await page.locator("#answer").fill(wrongFirst && step === 0 ? "123456" : answer);
      await page.locator("#answer").press("Enter");
      await page.waitForTimeout(900);
    }
  };
  await playRun(true, true);
  await expect(page.locator("#daily-headline")).toContainText("59 of 60 correct");
  const perSkill = await page.evaluate(() => {
    const counts: Record<string, number> = {};
    for (const slot of (window as any).MathGame.state().adaptivePlan.slots) counts[slot.skillId] = (counts[slot.skillId] || 0) + 1;
    return Object.values(counts);
  });
  console.log("questions per skill", JSON.stringify(perSkill));
  expect(Math.min(...perSkill)).toBeGreaterThanOrEqual(2);
  await expect(page.locator("#daily-detail")).toContainText("(missed, level");
  await expect(page.locator("#daily-detail")).toContainText("(slow, level");
  // Lessons come first: they work through the answer that was wrong, one step at a time.
  await page.getByRole("button", { name: "Start lessons" }).click();
  await expect(page.locator("#daily-title")).toContainText("Lesson 1 of 2");
  await expect(page.locator("#daily-detail")).toContainText("You answered 123456.");
  await expect(page.locator(".lesson-steps li").last()).toContainText(/The (answer|total|difference|product|quotient|result) is/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  await page.screenshot({ path: "/tmp/lesson.png", fullPage: true });
  await page.getByRole("button", { name: "Next lesson" }).click();
  await page.getByRole("button", { name: "Start targeted practice" }).click();
  await playRun(false);
  await expect(page.locator("#daily-headline")).toContainText("30 of 30 correct");
  await page.getByRole("button", { name: "Start speed round" }).click();
  await page.evaluate(() => { (window as any).MathQuant.state().end = performance.now(); });
  await expect(page.locator("#daily-title")).toHaveText("Training done");
  await page.getByRole("button", { name: "Done" }).click();
  await expect(page.locator("#daily-status")).toContainText("Sessions finished: 1");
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
    button: (() => { const button = document.getElementById("btn-daily") as HTMLButtonElement | null; return button ? { disabled: button.disabled, text: button.textContent, hidden: !button.checkVisibility() } : null; })(),
    scriptResources: performance.getEntriesByType("resource").map(entry => entry.name).filter(name => /(?:assessment|game|engine|math-coach|exercise-planner|math-rewards)/i.test(name)),
  }));
  console.log("Offline Math Trainer runtime diagnostics:", JSON.stringify({ offlineRuntime, pageErrors, consoleErrors, failedRequests }));
  expect(offlineRuntime.rewards).toBe("object");
  expect(failedRequests.some(url => url.includes("/shared/rewards.mjs") || url.includes("/shared/studies/intelligence.mjs"))).toBe(false);
  await page.getByRole("button", { name: "Start today's training" }).click();
  await expect(page.locator("#screen-play")).toBeVisible();
  await expect(page.locator("#question")).not.toBeEmpty();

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
