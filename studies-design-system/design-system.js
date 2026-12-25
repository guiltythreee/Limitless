(() => {
  const root = document.documentElement;
  const button = document.getElementById("theme-toggle");
  const key = "limitless.site.theme";
  if (!button) return;

  function applyTheme(value, persist) {
    const theme = value === "light" ? "light" : "dark";
    root.dataset.theme = theme;
    root.dataset.studyTheme = theme;
    button.textContent = theme === "light" ? "Switch to dark" : "Switch to light";
    button.setAttribute("aria-pressed", String(theme === "light"));
    if (persist) {
      try { localStorage.setItem(key, theme); } catch (_) {}
    }
  }

  applyTheme(root.dataset.studyTheme, false);
  button.addEventListener("click", () => {
    const next = root.dataset.studyTheme === "light" ? "dark" : "light";
    applyTheme(next, true);
    document.dispatchEvent(new CustomEvent("limitless:themechange", { detail: { theme: next } }));
  });
  document.addEventListener("limitless:themechange", (event) => {
    applyTheme(event.detail && event.detail.theme, false);
  });
  window.addEventListener("storage", (event) => {
    if (event.key === key && (event.newValue === "light" || event.newValue === "dark")) {
      applyTheme(event.newValue, false);
    }
  });
})();
