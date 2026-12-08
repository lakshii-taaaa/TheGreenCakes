/**
 * THE GREEN CAKES — WHIMSICAL INTERACTION SYSTEM
 * Desktop custom cursor, spring-like draggable objects, parallax, scroll reveal,
 * 3D Pinterest celebration stickers, corner sugar sprinkles & torn paper scraps
 */
(function (global) {
  'use strict';

  const TGC = (global.TGC = global.TGC || {});

  const CURSOR_ICONS = {
    default: '🍒',
    strawberry: '🍓',
    whisk: '🥣',
    sparkle: '✨',
    cookie: '🍪'
  };

  // Glossy 3D-shaded SVG Celebration Stickers (die-cut Pinterest aesthetic)
  const STICKERS_3D = {
    candle: {
      tip: 'Make a wish! 🕯️',
      msg: '🎂 Make a wish! Every celebration cake is freshly baked 100% eggless!',
      svg: '<svg width="56" height="56" viewBox="0 0 64 64"><defs><linearGradient id="c1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FF8CB6"/><stop offset="100%" stop-color="#D4336A"/></linearGradient><radialGradient id="fl1" cx="50%" cy="40%" r="55%"><stop offset="0%" stop-color="#FFFBE0"/><stop offset="65%" stop-color="#FFC83D"/><stop offset="100%" stop-color="#FF7A00"/></radialGradient></defs><path d="M32 6 C38 14 39 22 32 25 C25 22 26 14 32 6 Z" fill="url(#fl1)"/><rect x="24" y="26" width="16" height="28" rx="6" fill="url(#c1)"/><path d="M24 35 L40 31 M24 44 L40 40" stroke="#FFF8EE" stroke-width="3" stroke-linecap="round"/><ellipse cx="32" cy="54" rx="14" ry="4" fill="#FFE9A8"/></svg>'
    },
    cupcake: {
      tip: '100% Eggless Treat 🧁',
      msg: '🧁 Frosted to order with pure vegetarian cream!',
      svg: '<svg width="58" height="58" viewBox="0 0 64 64"><defs><linearGradient id="cp1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFB4CD"/><stop offset="100%" stop-color="#E02165"/></linearGradient><linearGradient id="wr1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFE9A8"/><stop offset="100%" stop-color="#E0A958"/></linearGradient></defs><path d="M16 34 C14 22 24 14 32 14 C40 14 50 22 48 34 Z" fill="url(#cp1)"/><circle cx="32" cy="12" r="5" fill="#B8163A"/><path d="M18 34 L46 34 L41 54 L23 54 Z" fill="url(#wr1)"/><path d="M26 34 L27 54 M32 34 L32 54 M38 34 L37 54" stroke="#C86D36" stroke-width="2"/><circle cx="25" cy="24" r="2" fill="#FFF"/><circle cx="37" cy="26" r="2" fill="#FFE9A8"/></svg>'
    },
    bow: {
      tip: 'Party Ribbon 🎀',
      msg: '🎀 Tied with satin pink ribbons just like our dessert gift boxes!',
      svg: '<svg width="56" height="56" viewBox="0 0 64 64"><defs><linearGradient id="bw1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FF9DC1"/><stop offset="100%" stop-color="#D4336A"/></linearGradient></defs><path d="M32 28 C20 14 8 18 10 30 C12 40 24 36 32 30 Z" fill="url(#bw1)"/><path d="M32 28 C44 14 56 18 54 30 C52 40 40 36 32 30 Z" fill="url(#bw1)"/><path d="M28 32 L18 52 L26 48 Z M36 32 L46 52 L38 48 Z" fill="#B8163A"/><circle cx="32" cy="29" r="6" fill="#FFDCE8" stroke="#D4336A" stroke-width="2"/></svg>'
    },
    slice: {
      tip: 'Celebration Slice 🍰',
      msg: '🍰 Every slice feels like a little celebration!',
      svg: '<svg width="58" height="58" viewBox="0 0 64 64"><defs><linearGradient id="sl1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFE9A8"/><stop offset="100%" stop-color="#E8B05C"/></linearGradient></defs><path d="M12 30 L52 22 L52 48 L12 48 Z" fill="url(#sl1)"/><path d="M12 30 L52 22 L38 14 Z" fill="#FFFDF9"/><rect x="12" y="36" width="40" height="5" fill="#E02165"/><circle cx="34" cy="18" r="5" fill="#B8163A"/><path d="M34 13 Q38 8 42 10" stroke="#15804B" stroke-width="2" fill="none"/></svg>'
    },
    partyHat: {
      tip: 'Birthday Mood 🥳',
      msg: '🥳 Planning a birthday in Kanpur? Try our Bento Cakes or Custom Studio!',
      svg: '<svg width="56" height="56" viewBox="0 0 64 64"><defs><linearGradient id="ph1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#8AE0AE"/><stop offset="100%" stop-color="#15804B"/></linearGradient></defs><path d="M32 10 L50 50 Q32 56 14 50 Z" fill="url(#ph1)"/><circle cx="32" cy="10" r="6" fill="#FFE9A8"/><circle cx="28" cy="34" r="3" fill="#FF8CB6"/><circle cx="38" cy="40" r="3" fill="#FFE9A8"/><circle cx="33" cy="24" r="2.5" fill="#FFF"/></svg>'
    }
  };

  function initCustomCursor() {
    const canHover =
      window.matchMedia &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;

    document.body.classList.add('has-custom-cursor');
    const cursor = document.createElement('div');
    cursor.className = 'patisserie-cursor';
    cursor.innerHTML =
      '<span class="patisserie-cursor__badge">🍒</span>' +
      '<span class="patisserie-cursor__tip"></span>';
    document.body.appendChild(cursor);

    const badge = cursor.querySelector('.patisserie-cursor__badge');
    const tip = cursor.querySelector('.patisserie-cursor__tip');

    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let cookieTrailUntil = 0;
    let lastCookieDrop = 0;

    TGC.activateCookieTrail = function () {
      cookieTrailUntil = Date.now() + 4500;
    };

    document.addEventListener('mousemove', function (e) {
      targetX = e.clientX;
      targetY = e.clientY;

      const hoverTarget = e.target.closest('a, button, [data-cursor], [data-draggable]');
      if (hoverTarget) {
        cursor.classList.add('is-hovering');
        const mode = hoverTarget.getAttribute('data-cursor') || 'strawberry';
        badge.textContent = CURSOR_ICONS[mode] || '🍓';
        const tipText = hoverTarget.getAttribute('data-tip');
        if (tipText) {
          tip.textContent = tipText;
          cursor.classList.add('has-tip');
        } else {
          cursor.classList.remove('has-tip');
        }
      } else {
        cursor.classList.remove('is-hovering', 'has-tip');
        badge.textContent = Date.now() < cookieTrailUntil ? CURSOR_ICONS.cookie : CURSOR_ICONS.default;
      }

      if (Date.now() < cookieTrailUntil && Date.now() - lastCookieDrop > 140) {
        lastCookieDrop = Date.now();
        spawnSparkle(e.clientX, e.clientY, '🍪');
      }
    });

    document.addEventListener('click', function (e) {
      spawnSparkle(e.clientX, e.clientY, '✨');
    });

    function tick() {
      curX += (targetX - curX) * 0.28;
      curY += (targetY - curY) * 0.28;
      cursor.style.left = curX + 'px';
      cursor.style.top = curY + 'px';
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function spawnSparkle(x, y, glyph) {
    const el = document.createElement('span');
    el.className = 'cursor-sparkle';
    el.textContent = glyph;
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    document.body.appendChild(el);
    setTimeout(function () {
      el.remove();
    }, 700);
  }

  function decorateSectionsWithPinterestPaperAndStickers() {
    const sections = document.querySelectorAll('main section.section, main section.page-hero');
    const stickerKeys = ['candle', 'cupcake', 'bow', 'slice', 'partyHat'];
    const sprinkleColors = ['#E02165', '#15804B', '#F7C948', '#8B5CF6', '#FF8CB6'];

    sections.forEach(function (sec, idx) {
      // Alternate torn paper corners delicately so sections feel scrapbook-layered
      if (idx % 2 === 0) {
        const corner = document.createElement('span');
        corner.className = 'torn-paper-corner ' + (idx % 4 === 0 ? 'torn-paper-corner--tr' : 'torn-paper-corner--bl');
        corner.setAttribute('aria-hidden', 'true');
        sec.appendChild(corner);
      }

      // Add a small cluster of corner sugar sprinkles + twinkling star glint
      const corners = [
        { top: '18px', left: '22px', rot: '-22deg' },
        { top: '34px', left: '44px', rot: '38deg' },
        { bottom: '20px', right: '26px', rot: '18deg' },
        { bottom: '36px', right: '52px', rot: '-35deg' }
      ];
      corners.forEach(function (pos, j) {
        const sp = document.createElement('span');
        sp.className = 'sprinkle-pill';
        sp.setAttribute('aria-hidden', 'true');
        sp.style.background = sprinkleColors[(idx + j) % sprinkleColors.length];
        sp.style.transform = 'rotate(' + pos.rot + ')';
        if (pos.top) sp.style.top = pos.top;
        if (pos.left) sp.style.left = pos.left;
        if (pos.bottom) sp.style.bottom = pos.bottom;
        if (pos.right) sp.style.right = pos.right;
        sec.appendChild(sp);
      });

      const glint = document.createElement('span');
      glint.className = 'sparkle-glint';
      glint.setAttribute('aria-hidden', 'true');
      glint.textContent = '✦';
      glint.style.top = idx % 2 === 0 ? '26px' : 'auto';
      glint.style.bottom = idx % 2 === 1 ? '26px' : 'auto';
      glint.style.right = idx % 2 === 0 ? '30px' : 'auto';
      glint.style.left = idx % 2 === 1 ? '28px' : 'auto';
      sec.appendChild(glint);

      // Add interactive 3D celebration sticker in section corners
      const key = stickerKeys[idx % stickerKeys.length];
      const st = STICKERS_3D[key];
      if (st) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sticker-3d sticker-3d--corner';
        btn.setAttribute('data-cursor', 'sparkle');
        btn.setAttribute('data-tip', st.tip);
        btn.setAttribute('aria-label', st.tip);
        btn.innerHTML = st.svg;
        if (idx % 2 === 0) {
          btn.style.bottom = '16px';
          btn.style.left = '18px';
        } else {
          btn.style.top = '16px';
          btn.style.right = '18px';
        }
        btn.addEventListener('click', function (ev) {
          btn.classList.remove('sticker-bounce');
          void btn.offsetWidth;
          btn.classList.add('sticker-bounce');
          spawnSparkle(ev.clientX, ev.clientY, '🎉');
          TGC.showToast(st.msg);
        });
        sec.appendChild(btn);
      }
    });

    // Hydrate any explicit [data-sticker-3d] slots (e.g. near cake stand or hero)
    document.querySelectorAll('[data-sticker-3d]').forEach(function (slot) {
      const key = slot.getAttribute('data-sticker-3d') || 'cupcake';
      const st = STICKERS_3D[key];
      if (!st) return;
      slot.classList.add('sticker-3d');
      slot.setAttribute('data-tip', st.tip);
      slot.setAttribute('aria-label', st.tip);
      slot.innerHTML = st.svg;
      slot.addEventListener('click', function (ev) {
        slot.classList.remove('sticker-bounce');
        void slot.offsetWidth;
        slot.classList.add('sticker-bounce');
        spawnSparkle(ev.clientX, ev.clientY, '✨');
        TGC.showToast(st.msg);
      });
    });
  }

  function initDraggables() {
    document.querySelectorAll('[data-draggable]').forEach(function (el) {
      let dragging = false;
      let startX = 0;
      let startY = 0;
      let offsetX = 0;
      let offsetY = 0;

      el.addEventListener('pointerdown', function (e) {
        dragging = true;
        startX = e.clientX - offsetX;
        startY = e.clientY - offsetY;
        el.setPointerCapture(e.pointerId);
        el.style.transition = 'none';
        el.style.zIndex = '25';
      });

      el.addEventListener('pointermove', function (e) {
        if (!dragging) return;
        offsetX = e.clientX - startX;
        offsetY = e.clientY - startY;
        el.style.transform = 'translate(' + offsetX + 'px, ' + offsetY + 'px) scale(1.06)';
      });

      function endDrag() {
        if (!dragging) return;
        dragging = false;
        el.style.transition = 'transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)';
        el.style.transform = 'translate(' + offsetX + 'px, ' + offsetY + 'px)';
        el.style.zIndex = '';
      }

      el.addEventListener('pointerup', endDrag);
      el.addEventListener('pointercancel', endDrag);
    });
  }

  function initParallax() {
    const items = document.querySelectorAll('[data-parallax]');
    if (!items.length) return;
    const reduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    document.addEventListener('mousemove', function (e) {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      items.forEach(function (el) {
        const depth = parseFloat(el.getAttribute('data-parallax')) || 18;
        el.style.marginLeft = Math.round(nx * depth) + 'px';
        el.style.marginTop = Math.round(ny * depth) + 'px';
      });
    });
  }

  function initScrollReveals() {
    const nodes = document.querySelectorAll('.reveal');
    if (!nodes.length) return;
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(function (n) {
        n.classList.add('is-visible');
      });
      return;
    }
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    nodes.forEach(function (n) {
      io.observe(n);
    });
  }

  function initEasterEggs() {
    document.querySelectorAll('[data-egg="cherry"]').forEach(function (el) {
      el.addEventListener('click', function () {
        el.classList.remove('sticker-bounce');
        void el.offsetWidth;
        el.classList.add('sticker-bounce');
        TGC.showToast('🍒 Cherry bounce! Secret note: Ask us for a custom meme doodle on any Bento cake!');
      });
    });

    document.querySelectorAll('[data-egg="cookie"]').forEach(function (el) {
      el.addEventListener('click', function () {
        if (TGC.activateCookieTrail) TGC.activateCookieTrail();
        TGC.showToast('🍪 Cookie mode unlocked for 4.5 seconds! Move your cursor around.');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    decorateSectionsWithPinterestPaperAndStickers();
    initCustomCursor();
    initDraggables();
    initParallax();
    initScrollReveals();
    initEasterEggs();
  });
})(window);
