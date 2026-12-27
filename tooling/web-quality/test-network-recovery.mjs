export async function runNetworkRecoveryChecks({ browser, baseUrl }) {
  const checks = [];
  const viewports = [
    { id: "desktop", width: 1365, height: 900 },
    { id: "mobile", width: 390, height: 844 },
  ];

  async function runCheck(id, viewport, exercise) {
    const result = { id, viewport: viewport.id, status: "passed", failures: [] };
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
      colorScheme: "dark",
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    try {
      await exercise(page, context);
    } catch (error) {
      result.status = "failed";
      result.failures.push(error instanceof Error ? error.message : String(error));
    } finally {
      await context.close();
    }
    checks.push(result);
    console.log(result.status.toUpperCase() + " " + id + " | " + viewport.id +
      " | failures: " + result.failures.length +
      (result.failures.length ? " | " + result.failures.join(" ; ") : ""));
  }

  for (const viewport of viewports) {
    await runCheck("probability-book-01-offline-reconnect", viewport, async (page, context) => {
      const attempts = new Map();
      await page.route("**/probability-books/chapter-1-*.txt", async (route) => {
        const pathname = new URL(route.request().url()).pathname;
        const count = (attempts.get(pathname) ?? 0) + 1;
        attempts.set(pathname, count);
        if (count === 1) {
          await route.fulfill({
            status: 503,
            contentType: "text/plain",
            body: "Synthetic temporary network failure",
          });
          return;
        }
        await route.continue();
      });
      const seededProgress = JSON.stringify({
        completed: ["1"],
        revealed: { "1": true },
      });
      await page.addInitScript((progress) => {
        localStorage.setItem("limitless.probability.book-01.interactive.v2", progress);
      }, seededProgress);

      const response = await page.goto(new URL("/probability/book-01/", baseUrl).toString(), {
        waitUntil: "domcontentloaded",
        timeout: 60000,
      });
      if (!response?.ok()) throw new Error("Book 01 route failed to load: HTTP " + (response?.status() ?? "no response"));

      const alert = page.getByRole("alert").filter({ hasText: /The chapter (question|solution) source/ });
      await alert.waitFor({ state: "visible", timeout: 15000 });
      if (!(await alert.textContent())?.includes("could not be loaded")) {
        throw new Error("The failed chapter sources did not produce an actionable reader warning.");
      }

      await context.setOffline(true);
      await context.setOffline(false);
      await page.waitForFunction(() => {
        const warning = [...document.querySelectorAll('[role="alert"]')].some((element) =>
          /The chapter (question|solution) source/.test(element.textContent || ""),
        );
        const reveal = [...document.querySelectorAll("button")].find((button) => button.textContent?.trim() === "Reveal solution");
        return !warning && reveal instanceof HTMLButtonElement && !reveal.disabled;
      }, null, { timeout: 20000 });

      for (const suffix of ["chapter-1-questions.txt", "chapter-1-solutions.txt"]) {
        const entry = [...attempts.entries()].find(([url]) => url.endsWith(suffix));
        if (!entry || entry[1] < 2) throw new Error("Reconnect did not retry " + suffix);
      }
      const progress = await page.evaluate(() =>
        localStorage.getItem("limitless.probability.book-01.interactive.v2"),
      );
      if (progress !== seededProgress) {
        throw new Error("The existing Book 01 progress record changed during recovery: " + String(progress));
      }
    });

    await runCheck("probability-book-02-offline-reconnect", viewport, async (page, context) => {
      let chapterAttempts = 0;
      let allowChapterRecovery = false;
      await page.route("**/probability-books/book-02/chapters/chapter-01.md", async (route) => {
        chapterAttempts += 1;
        if (!allowChapterRecovery) {
          await route.fulfill({
            status: 503,
            contentType: "text/plain",
            body: "Synthetic temporary network failure",
          });
          return;
        }
        await route.continue();
      });

      const seededProgress = {
        chapter: 1,
        completed: [1],
        section: "textbook",
        solutions: false,
      };
      await page.addInitScript((progress) => {
        localStorage.setItem("limitless.probability.book-02.reader.v1", JSON.stringify(progress));
      }, seededProgress);

      const response = await page.goto(new URL("/probability/book-02/", baseUrl).toString(), {
        waitUntil: "domcontentloaded",
        timeout: 60000,
      });
      if (!response?.ok()) throw new Error("Book 02 route failed to load: HTTP " + (response?.status() ?? "no response"));

      const alert = page.getByRole("alert").filter({ hasText: /Chapter content could not be loaded/ });
      await alert.waitFor({ state: "visible", timeout: 20000 });
      await page.getByRole("button", { name: "Retry chapter content", exact: true }).waitFor({ state: "visible" });

      await context.setOffline(true);
      allowChapterRecovery = true;
      await context.setOffline(false);
      await page.waitForFunction(() => {
        const warning = [...document.querySelectorAll('[role="alert"]')].some((element) =>
          /Chapter content could not be loaded|chapter request timed out/i.test(element.textContent || ""),
        );
        const article = document.querySelector("article");
        return !warning && article instanceof HTMLElement && article.innerText.trim().length > 100;
      }, null, { timeout: 25000 });

      if (chapterAttempts < 2) {
        throw new Error("Reconnect did not retry the failed Book 02 chapter request.");
      }
      const progress = await page.evaluate(() => JSON.parse(
        localStorage.getItem("limitless.probability.book-02.reader.v1") || "{}",
      ));
      if (progress.chapter !== seededProgress.chapter ||
          JSON.stringify(progress.completed) !== JSON.stringify(seededProgress.completed) ||
          progress.section !== seededProgress.section ||
          progress.solutions !== seededProgress.solutions) {
        throw new Error("Book 02 reading progress changed during reconnect recovery: " + JSON.stringify(progress));
      }
    });

    await runCheck("metallurgy-mt201-theory-offline-reconnect", viewport, async (page, context) => {
      let firstLessonAttempts = 0;
      await page.route("**/data/mt201/lessons/ch01.json", async (route) => {
        firstLessonAttempts += 1;
        if (firstLessonAttempts === 1) {
          await route.fulfill({
            status: 503,
            contentType: "application/json",
            body: JSON.stringify({ error: "Synthetic temporary network failure" }),
          });
          return;
        }
        await route.continue();
      });

      const response = await page.goto(new URL("/metallurgy/mt201/", baseUrl).toString(), {
        waitUntil: "domcontentloaded",
        timeout: 60000,
      });
      if (!response?.ok()) throw new Error("MT201 route failed to load: HTTP " + (response?.status() ?? "no response"));

      const theory = page.getByRole("button", { name: "Theory notes", exact: true });
      await theory.waitFor({ state: "visible", timeout: 15000 });
      await theory.click();

      // Next.js keeps an empty route-announcer [role="alert"] in the DOM.
      // Require non-empty alert text so the test waits for the actual lesson error.
      const alert = page.getByRole("alert").filter({ hasText: /\S/ });
      await alert.waitFor({ state: "visible", timeout: 20000 });
      const partialTopics = page.locator(".study-utility-toolbar button");
      await partialTopics.first().waitFor({ state: "visible", timeout: 10000 });
      if (await partialTopics.count() < 1) {
        throw new Error("A failed lesson request hid all successfully loaded theory topics.");
      }

      await context.setOffline(true);
      await context.setOffline(false);
      await page.waitForFunction(() =>
        ![...document.querySelectorAll('[role="alert"]')].some((element) => element.textContent?.trim()),
        null,
        { timeout: 20000 },
      );
      if (firstLessonAttempts < 2) {
        throw new Error("Reconnect did not retry the failed MT201 lesson request.");
      }
      await partialTopics.first().waitFor({ state: "visible", timeout: 10000 });
    });
    await runCheck("metallurgy-mt201-stale-chapter-response", viewport, async (page) => {
      let releaseFirstChapter;
      let firstChapterStartedResolve;
      let firstChapterFinishedResolve;
      const firstChapterStarted = new Promise((resolve) => {
        firstChapterStartedResolve = resolve;
      });
      const firstChapterFinished = new Promise((resolve) => {
        firstChapterFinishedResolve = resolve;
      });
      const firstChapterGate = new Promise((resolve) => {
        releaseFirstChapter = resolve;
      });
      let firstChapterRequests = 0;

      await page.route("**/data/mt201/ch01.json", async (route) => {
        firstChapterRequests += 1;
        firstChapterStartedResolve();
        await firstChapterGate;
        await route.continue();
        firstChapterFinishedResolve();
      });

      const response = await page.goto(new URL("/metallurgy/mt201/", baseUrl).toString(), {
        waitUntil: "domcontentloaded",
        timeout: 60000,
      });
      if (!response?.ok()) throw new Error("MT201 route failed to load: HTTP " + (response?.status() ?? "no response"));

      await page.getByRole("button", { name: /Foundations & System Concepts/ }).click();
      await firstChapterStarted;
      await page.getByRole("button", { name: /Zeroth Law & Temperature/ }).click();
      await page.getByRole("heading", { name: "Zeroth Law & Temperature", exact: true }).waitFor({
        state: "visible",
        timeout: 20000,
      });
      const selectedChapterQuestion = page.getByText(
        "The Zeroth Law of thermodynamics primarily justifies the existence of:",
        { exact: true },
      );
      await selectedChapterQuestion.waitFor({ state: "visible", timeout: 20000 });

      // Let the current chapter finish rendering before releasing the obsolete request.
      // Then wait for the obsolete response itself to complete before checking that it
      // cannot replace the selected chapter's content.
      releaseFirstChapter();
      await firstChapterFinished;

      const activeHeading = await page.locator(".main h2").first().textContent();
      if (activeHeading?.trim() !== "Zeroth Law & Temperature") {
        throw new Error("A late response for the previous chapter replaced the selected chapter: " + String(activeHeading));
      }
      if (firstChapterRequests !== 1) {
        throw new Error("Expected exactly one delayed request for the previous chapter; observed " + firstChapterRequests);
      }
      await selectedChapterQuestion.waitFor({ state: "visible", timeout: 10000 });
      if (await page.getByText("Opening the chamber…", { exact: true }).count()) {
        throw new Error("The selected chapter returned to its loading state after the stale response completed.");
      }
    });

  }

  return checks;
}
