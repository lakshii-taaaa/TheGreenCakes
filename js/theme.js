/**
 * THE GREEN CAKES — LIGHT & MIDNIGHT CHOCOLATE THEME MANAGER
 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'tgc_theme_v1';
  const TGC = (global.TGC = global.TGC || {});

  function getSavedTheme() {
    try {
      return localStorage.getItem(STORAGE_KEY) || 'light';
    } catch (_) {
      return 'light';
    }
  }

  function applyTheme(theme) {
    const resolved = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', resolved);
    try {
      localStorage.setItem(STORAGE_KEY, resolved);
    } catch (_) {
      /* ignore storage restrictions */
    }
    const toggleBtn = document.getElementById('themeToggleBtn');
    if (toggleBtn) {
      toggleBtn.setAttribute(
        'aria-label',
        resolved === 'dark' ? 'Switch to Daytime Patisserie theme' : 'Switch to Midnight Chocolate theme'
      );
      toggleBtn.innerHTML = resolved === 'dark' ? '☀️' : '🍫';
      toggleBtn.title = resolved === 'dark' ? 'Daytime Patisserie' : 'Midnight Chocolate Mode';
    }
  }

  TGC.initTheme = function () {
    applyTheme(getSavedTheme());
  };

  TGC.toggleTheme = function () {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  };

  // Apply immediately on load to prevent flash
  applyTheme(getSavedTheme());
})(window);
