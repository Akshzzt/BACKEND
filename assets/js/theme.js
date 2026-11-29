(() => {
  const button = document.getElementById("theme-toggle");
  if (!button) return;

  const root = document.documentElement;
  const icon = button.querySelector(".theme-icon");
  const label = button.querySelector(".theme-label");

  function applyTheme(theme) {
    const isDark = theme === "dark";
    root.dataset.theme = theme;
    icon.textContent = isDark ? "☀" : "☾";
    label.textContent = isDark ? "Light mode" : "Dark mode";
    button.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute("content", isDark ? "#111827" : "#f3f6fb");
  }

  applyTheme(root.dataset.theme || "dark");

  button.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    try {
      localStorage.setItem("backend-portal-theme", nextTheme);
    } catch (_) {
      // Theme still works for this page view if storage is unavailable.
    }
  });
})();
