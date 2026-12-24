import { mkdirSync } from "node:fs";
import path from "node:path";

/**
 * Optional visual evidence for the existing Playwright acceptance suites.
 * No screenshots are produced in normal local runs unless the caller opts in
 * with STUDY_WORKSPACE_SCREENSHOT_DIR.
 */
export function createStudyWorkspaceScreenshotter(scope) {
  const directory = process.env.STUDY_WORKSPACE_SCREENSHOT_DIR;
  if (!directory) return async () => undefined;
  mkdirSync(directory, { recursive: true });

  return async (page, name, { fullPage = false } = {}) => {
    const safeName = String(name).replace(/[^a-z0-9-]+/gi, "-").toLowerCase();
    await page.screenshot({
      path: path.join(directory, scope + "-" + safeName + ".png"),
      fullPage,
      animations: "disabled",
    });
  };
}

/** Apply the same persisted theme contract used by the study app headers. */
export async function setStudyWorkspaceScreenshotTheme(page, theme) {
  if (!process.env.STUDY_WORKSPACE_SCREENSHOT_DIR) return;
  if (theme !== "dark" && theme !== "light") throw new TypeError("Unknown study theme: " + theme);
  await page.evaluate((nextTheme) => {
    document.documentElement.dataset.theme = nextTheme;
    try {
      localStorage.setItem("limitless.site.theme", nextTheme);
    } catch {
      // The screenshot still exercises CSS theme rules in storage-restricted contexts.
    }
    document.dispatchEvent(new CustomEvent("limitless:themechange", {
      detail: { theme: nextTheme },
    }));
  }, theme);
  await page.waitForTimeout(80);
}
