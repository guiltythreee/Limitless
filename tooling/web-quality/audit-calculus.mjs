import { chromium } from "playwright";
import axe from "axe-core";
import fs from "node:fs/promises";
import path from "node:path";

const base = process.env.LIMITLESS_AUDIT_BASE_URL || "http://127.0.0.1:4173";
const target = new URL("/calculus/", base).toString();
const viewports = [
  { name: "desktop", width: 1365, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];
const themes = ["light", "dark"];
const screenshotDir = process.env.CALCULUS_AUDIT_SCREENSHOTS_DIR || "/tmp/calculus-visual-audit";
await fs.mkdir(screenshotDir, { recursive: true });
const browser = await chromium.launch({ headless: true });

function fail(message) {
  throw new Error("[Calculus browser acceptance] " + message);
}

async function openReader(viewport, colorScheme) {
  const page = await browser.newPage({
    viewport: { width: viewport.width, height: viewport.height },
    colorScheme,
  });
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.addInitScript((theme) => {
    window.localStorage.setItem("limitless.site.theme", theme);
  }, colorScheme);

  const response = await page.goto(target, { waitUntil: "load", timeout: 90000 });
  if (!response?.ok()) fail(`route failed for ${viewport.name}/${colorScheme}: HTTP ${response?.status() ?? "no response"}`);

  await page.locator("#calculus-browse > summary").click();
  await page.waitForSelector("#calculus-topic-nav button", { timeout: 15000 });
  await page.waitForFunction(() => typeof window.renderMathInElement === "function", null, { timeout: 45000 });
  await page.waitForFunction(
    () => document.querySelector("#calculus-lesson-content .katex") !== null,
    null,
    { timeout: 30000 },
  );

  if (pageErrors.length) fail(`uncaught page errors on ${viewport.name}/${colorScheme}: ${pageErrors.join("; ")}`);
  return page;
}

async function assertNoHorizontalOverflow(page, label) {
  const metrics = await page.evaluate(() => {
    const viewport = window.innerWidth;
    const offenders = [...document.querySelectorAll("body *")]
      .map((element) => {
        const rect = element.getBoundingClientRect();
        const style = getComputedStyle(element);
        return {
          tag: element.tagName.toLowerCase(),
          id: element.id || "",
          className: typeof element.className === "string" ? element.className : "",
          right: Math.round(rect.right),
          left: Math.round(rect.left),
          width: Math.round(rect.width),
          scrollWidth: element.scrollWidth,
          overflowX: style.overflowX,
          minWidth: style.minWidth,
          whiteSpace: style.whiteSpace,
          display: style.display,
          ancestors: (() => {
            const chain = [];
            let parent = element.parentElement;
            while (parent && chain.length < 5) {
              const box = parent.getBoundingClientRect();
              chain.push({
                tag: parent.tagName.toLowerCase(),
                id: parent.id || "",
                className: typeof parent.className === "string" ? parent.className : "",
                left: Math.round(box.left),
                right: Math.round(box.right),
                width: Math.round(box.width),
                scrollWidth: parent.scrollWidth,
              });
              parent = parent.parentElement;
            }
            return chain;
          })(),
        };
      })
      .filter((item) => item.right > viewport + 1 || item.left < -1 || (item.scrollWidth > item.width + 2 && !["auto", "scroll"].includes(item.overflowX)))
      .sort((a, b) => b.right - a.right)
      .slice(0, 15);
    return {
      viewport,
      document: document.documentElement.scrollWidth,
      body: document.body.scrollWidth,
      offenders,
    };
  });
  if (metrics.document > metrics.viewport + 1 || metrics.body > metrics.viewport + 1) {
    fail(`horizontal overflow on ${label}: viewport=${metrics.viewport}, document=${metrics.document}, body=${metrics.body}, offenders=${JSON.stringify(metrics.offenders)}`);
  }
}

async function auditAccessibility(page, label) {
  await page.addScriptTag({ content: axe.source });
  const violations = await page.evaluate(async () => {
    const result = await axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
    });
    return result.violations.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      description: violation.help,
      nodes: violation.nodes.slice(0, 3).map((node) => node.target.join(", ")),
    }));
  });
  if (violations.length) fail(`WCAG 2.1 A/AA violations on ${label}: ${JSON.stringify(violations)}`);
}

async function captureLimitsVisual(page, viewport, colorScheme) {
  const button = page.locator('#calculus-topic-nav button[data-topic="limits"]');
  await button.click();
  await page.waitForFunction(() =>
    document.querySelectorAll('#calculus-illustrations figure').length === 12 &&
    document.querySelectorAll('#calculus-practice > li').length === 20,
    null, { timeout: 15000 },
  );
  await assertNoHorizontalOverflow(page, `Limits visual review ${viewport.name}/${colorScheme}`);
  const file = path.join(screenshotDir, viewport.name + '-' + colorScheme + '-limits.png');
  await page.screenshot({ path: file, fullPage: true, animations: 'disabled' });
  console.log(`CAPTURED Calculus Limits visual review: ${file}`);
}

async function auditAllTopics(page) {
  const buttons = page.locator("#calculus-topic-nav button");
  const count = await buttons.count();
  if (count !== 13) fail(`expected 13 published topic controls, found ${count}`);

  for (let index = 0; index < count; index += 1) {
    const button = buttons.nth(index);
    const title = (await button.textContent())?.trim() || "";
    const topicId = await button.getAttribute("data-topic");
    if (!topicId || !title) fail(`topic control ${index + 1} has no stable ID or label`);

    const browseOpen = await page.locator("#calculus-browse").evaluate((element) => element.open);
    if (!browseOpen) await page.locator("#calculus-browse > summary").click();
    await button.click();
    await page.waitForFunction(
      (expected) => document.querySelector("#calculus-lesson-title")?.textContent?.trim() === expected,
      title,
      { timeout: 10000 },
    );

    const state = await page.evaluate(() => ({
      lessonText: document.querySelector("#calculus-lesson-content")?.textContent?.trim() || "",
      lessonMath: document.querySelectorAll("#calculus-lesson-content .katex").length,
      depthHidden: document.querySelector("#calculus-depth-section")?.hidden ?? true,
      depthText: document.querySelector("#calculus-depth")?.textContent?.trim() || "",
      depthMath: document.querySelectorAll("#calculus-depth .katex").length,
      practiceCount: document.querySelectorAll("#calculus-practice > li").length,
      quizCount: document.querySelectorAll("#calculus-quiz .calculus-quiz-card").length,
      selectedCount: [...document.querySelectorAll("#calculus-topic-nav button[aria-pressed='true']")].length,
      hash: location.hash,
    }));

    if (state.lessonText.length < 80 || state.lessonMath < 1) fail(`${topicId} core lesson did not render substantive text and KaTeX`);
    if (state.depthHidden || state.depthText.length < 80 || state.depthMath < 1) fail(`${topicId} optional depth section did not render substantive text and KaTeX`);
    if (state.practiceCount < 10) fail(`${topicId} exposes only ${state.practiceCount} practice problems`);
    if (state.quizCount < 1) fail(`${topicId} has no working understanding check`);
    if (state.selectedCount !== 1 || state.hash !== `#topic-${topicId}`) fail(`${topicId} selection state or deep-link hash is inconsistent`);

    const firstAnswer = page.locator("#calculus-practice li details").first();
    await firstAnswer.locator("summary").click();
    const answerState = await firstAnswer.evaluate((details) => ({
      open: details.open,
      text: details.querySelector("div")?.textContent?.trim() || "",
    }));
    if (!answerState.open || answerState.text.length < 10) fail(`${topicId} first practice answer did not disclose useful content`);

    const firstChoice = page.locator("#calculus-quiz .calculus-answer").first();
    await firstChoice.click();
    const feedback = page.locator("#calculus-quiz .calculus-feedback").first();
    if (!(await feedback.textContent())?.trim()) fail(`${topicId} quiz did not return feedback`);
    if (await feedback.getAttribute("aria-live") !== "polite") fail(`${topicId} quiz feedback is not announced politely to assistive technology`);

    await assertNoHorizontalOverflow(page, `mobile topic ${topicId}`);
  }

  // Each topic selection closes the browse disclosure and moves focus to the lesson heading.
  // Reopen it before testing keyboard activation so the target is visible and focusable.
  const browse = page.locator("#calculus-browse");
  if (!(await browse.evaluate((element) => element.open))) {
    await browse.locator(":scope > summary").click();
  }
  const second = buttons.nth(1);
  await second.focus();
  await page.keyboard.press("Enter");
  if (await second.getAttribute("aria-pressed") !== "true") fail("topic navigation does not activate with the keyboard");
}

try {
  for (const viewport of viewports) {
    for (const colorScheme of themes) {
      const page = await openReader(viewport, colorScheme);
      const heading = await page.locator("main h1").textContent();
      if (heading?.trim() !== "Calculus") fail(`unexpected page heading on ${viewport.name}/${colorScheme}`);
      await assertNoHorizontalOverflow(page, `${viewport.name}/${colorScheme} initial view`);
      await auditAccessibility(page, `${viewport.name}/${colorScheme}`);
      await captureLimitsVisual(page, viewport, colorScheme);
      if (viewport.name === "desktop" && colorScheme === "light") {
        await auditAllTopics(page);
      }
      await page.close();
      console.log(`PASS Calculus ${viewport.name}/${colorScheme}: route, math rendering, responsive width and WCAG 2.1 A/AA checks`);
    }
  }
} finally {
  await browser.close();
}
