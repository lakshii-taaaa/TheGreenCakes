/**
 * THE GREEN CAKES — OPENING SCREEN: THE SELF-ASSEMBLING CAKE
 * Runs smoothly on first landing per session (or when replayed manually),
 * with reduced-motion fallback, Skip button, and zero artificial lag on return visits.
 */
(function (global) {
  'use strict';

  const TGC = (global.TGC = global.TGC || {});
  const SESSION_KEY = 'tgc_intro_seen_v1';

  const MESSAGES = [
    'Whisking something wonderful...',
    'Adding a little sweetness...',
    'Piping clouds of cream...',
    'Almost ready to serve...',
    'Freshly baked pixels, coming right up.'
  ];

  TGC.playCakeLoader = function (forceReplay) {
    const loader = document.getElementById('cakeLoader');
    if (!loader) return;

    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === '1';
    } catch (_) {
      seen = false;
    }

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if ((seen && !forceReplay) || prefersReduced) {
      loader.classList.add('is-done');
      return;
    }

    loader.classList.remove('is-done');
    const parts = loader.querySelectorAll('.cake-loader__part');
    const stamp = loader.querySelector('.cake-loader__stamp');
    const msgEl = loader.querySelector('.cake-loader__message');
    const fillEl = loader.querySelector('.baking-timer__fill');
    const pctEl = loader.querySelector('[data-loader-pct]');

    parts.forEach(function (el) {
      el.classList.remove('is-in');
    });
    if (stamp) stamp.classList.remove('is-in');

    let finished = false;
    const timers = [];

    function finish() {
      if (finished) return;
      finished = true;
      timers.forEach(clearTimeout);
      if (fillEl) fillEl.style.width = '100%';
      if (pctEl) pctEl.textContent = '100%';
      try {
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch (_) {}
      setTimeout(function () {
        loader.classList.add('is-done');
      }, 260);
    }

    const skipBtn = loader.querySelector('[data-skip-loader]');
    if (skipBtn) {
      skipBtn.onclick = finish;
    }

    // Schedule progressive cake assembly synced with loading progress
    const steps = [
      { delay: 80, partIndex: 0, pct: 18, msg: MESSAGES[0] },
      { delay: 320, partIndex: 1, pct: 34, msg: MESSAGES[1] },
      { delay: 560, partIndex: 2, pct: 52, msg: MESSAGES[2] },
      { delay: 800, partIndex: 3, pct: 68, msg: MESSAGES[2] },
      { delay: 1040, partIndex: 4, pct: 82, msg: MESSAGES[3] },
      { delay: 1280, partIndex: 5, pct: 94, msg: MESSAGES[4] }
    ];

    steps.forEach(function (s) {
      timers.push(
        setTimeout(function () {
          if (parts[s.partIndex]) parts[s.partIndex].classList.add('is-in');
          if (msgEl) msgEl.textContent = s.msg;
          if (fillEl) fillEl.style.width = s.pct + '%';
          if (pctEl) pctEl.textContent = s.pct + '%';
        }, Math.round(s.delay * 0.62))
      );
    });

    timers.push(
      setTimeout(function () {
        if (stamp) stamp.classList.add('is-in');
      }, 940)
    );

    timers.push(setTimeout(finish, 1280));
  };

  document.addEventListener('DOMContentLoaded', function () {
    TGC.playCakeLoader(false);
    document.querySelectorAll('[data-replay-loader]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        TGC.playCakeLoader(true);
      });
    });
  });
})(window);
