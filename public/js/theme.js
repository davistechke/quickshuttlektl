// Light/dark theme switcher. Applied immediately (before paint) via the inline
// snippet in <head>, then this file wires up any .theme-toggle buttons on the page.
(function () {
  var THEME_KEY = 'qs_theme';

  window.getTheme = function () {
    return localStorage.getItem(THEME_KEY) || 'light';
  };

  window.applyTheme = function (theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  };

  window.setTheme = function (theme) {
    localStorage.setItem(THEME_KEY, theme);
    window.applyTheme(theme);
    document.querySelectorAll('.theme-toggle .thumb').forEach(function (el) {
      el.textContent = theme === 'dark' ? '\u2600' : '\u263D';
    });
  };

  window.toggleTheme = function () {
    window.setTheme(window.getTheme() === 'dark' ? 'light' : 'dark');
  };

  // Markup for a toggle switch. `withLabel` shows a text label next to it (sidebar);
  // omit it for compact spots like the public nav.
  window.themeToggleHtml = function (withLabel) {
    var theme = window.getTheme();
    var icon = theme === 'dark' ? '\u2600' : '\u263D';
    return (
      '<button type="button" class="theme-toggle" onclick="toggleTheme()" aria-label="Toggle dark mode">' +
        (withLabel ? '<span class="label">' + (theme === 'dark' ? 'Dark mode' : 'Light mode') + '</span>' : '') +
        '<span class="track"><span class="thumb">' + icon + '</span></span>' +
      '</button>'
    );
  };

  // Re-apply on load in case the inline head snippet was skipped for any reason.
  window.applyTheme(window.getTheme());
})();
