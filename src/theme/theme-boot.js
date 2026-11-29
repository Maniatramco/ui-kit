/* Load first in <head>, blocking, so the right theme is on <html> before any CSS paints.
   Copy this file into the app's public folder. Keep the key in step with THEME_STORAGE_KEY in theme.tsx. */
(function () {
  var preference = "system";
  try {
    preference = window.localStorage.getItem("ui-kit-theme") || "system";
  } catch (e) {}
  var dark =
    preference === "dark" ||
    (preference !== "light" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  var root = document.documentElement;
  root.setAttribute("data-theme", dark ? "dark" : "light");
  if (dark) root.classList.add("dark");
})();
