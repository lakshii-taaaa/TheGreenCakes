/**
 * THE GREEN CAKES: SHARED FLOATING HEADER, DRAWER, ORDER TICKET, JOURNAL & FOOTER
 */
(function (global) {
  'use strict';

  const TGC = (global.TGC = global.TGC || {});

  const NAV_ITEMS = [
    { href: 'index.html', label: 'Home' },
    { href: 'about.html', label: 'About' },
    { href: 'menu.html', label: 'The Menu' },
    { href: 'custom-cake.html', label: 'Custom Cakes' },
    { href: 'reviews.html', label: 'Love Notes' },
    { href: 'contact.html', label: 'Contact' }
  ];

  function currentPageName() {
    const parts = window.location.pathname.split('/');
    const file = parts[parts.length - 1] || 'index.html';
    return file === '' ? 'index.html' : file;
  }

  TGC.getBakeryOpenStatus = function () {
    const hrs = TGC.BRAND.hours;
    const now = new Date();
    // Convert to IST (+05:30)
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const ist = new Date(utc + 5.5 * 3600000);
    const mins = ist.getHours() * 60 + ist.getMinutes();
    const openMins = hrs.openHour * 60 + hrs.openMinute;
    const closeMins = hrs.closeHour * 60 + hrs.closeMinute;
    const isOpen = mins >= openMins && mins < closeMins;
    return {
      isOpen: isOpen,
      label: isOpen ? 'OPEN NOW' : 'CLOSED',
      sub: isOpen
        ? 'Taking fresh eggless orders in Kanpur'
        : 'Opens at 10:00 AM IST · Message anytime on WhatsApp'
    };
  };

  function injectHeaderAndDrawers() {
    const active = currentPageName();
    const header = document.createElement('header');
    header.className = 'site-header';
    header.id = 'siteHeader';

    // Bread + Chocolate Ganache & Sprinkles Scroll Progress Bar
    const breadBar = document.createElement('div');
    breadBar.className = 'bread-scroll-bar';
    breadBar.setAttribute('aria-hidden', 'true');
    breadBar.innerHTML =
      '<div class="bread-scroll-track">' +
      '  <div class="ganache-fill" id="ganacheScrollFill">' +
      '    <span class="ganache-sprinkles"></span>' +
      '    <span class="ganache-drip-tip"></span>' +
      '  </div>' +
      '</div>';
    document.body.prepend(breadBar);

    const navHtml = NAV_ITEMS.map(function (item) {
      const isCurrent = active === item.href ? ' aria-current="page"' : '';
      return '<li><a href="' + item.href + '"' + isCurrent + '>' + item.label + '</a></li>';
    }).join('');

    header.innerHTML =
      '<nav class="site-nav" aria-label="Primary Navigation">' +
      '  <a href="index.html" class="brand-mark" data-cursor="sparkle" data-tip="The Green Cakes">' +
      '    <img src="' + TGC.BRAND.logo + '" alt="The Green Cakes official seal" class="brand-mark__seal" id="navLogoTrigger">' +
      '    <span class="brand-mark__text">' +
      '      <span class="brand-mark__name">The Green Cakes</span>' +
      '      <span class="brand-mark__sub">100% Eggless · Kanpur</span>' +
      '    </span>' +
      '  </a>' +
      '  <ul class="nav-links">' + navHtml + '</ul>' +
      '  <div class="nav-actions">' +
      '    <button type="button" class="icon-btn" id="themeToggleBtn" aria-label="Toggle chocolate dark mode">🍫</button>' +
      '    <button type="button" class="basket-pill" data-open-basket aria-label="Open order basket">' +
      '      <span>🧺</span>' +
      '      <span class="basket-pill__count" data-basket-count>0</span>' +
      '    </button>' +
      '    <a href="https://wa.me/' + TGC.BRAND.whatsappNumber + '" target="_blank" rel="noopener noreferrer" class="nav-wa-btn" data-cursor="whisk" data-tip="Order on WhatsApp">' +
      '      <span>💬</span><span class="nav-wa-label">WhatsApp</span>' +
      '    </a>' +
      '    <button type="button" class="icon-btn nav-toggle" id="mobileMenuOpen" aria-label="Open menu">☰</button>' +
      '  </div>' +
      '</nav>';

    document.body.prepend(header);

    // Mobile Menu Drawer (hidden by default until toggle is clicked)
    const mobileMenu = document.createElement('div');
    mobileMenu.className = 'mobile-menu';
    mobileMenu.id = 'mobileMenu';
    mobileMenu.hidden = true;
    mobileMenu.setAttribute('aria-hidden', 'true');
    const mobileLinks = NAV_ITEMS.concat([{ href: 'order.html', label: 'Order Counter & Receipt' }])
      .map(function (item) {
        const isCurrent = active === item.href ? ' aria-current="page"' : '';
        return '<li><a href="' + item.href + '"' + isCurrent + '>' + item.label + '</a></li>';
      })
      .join('');
    mobileMenu.innerHTML =
      '<button type="button" class="icon-btn mobile-menu__close" id="mobileMenuClose" aria-label="Close menu">✕</button>' +
      '<ul class="mobile-menu__links">' + mobileLinks + '</ul>' +
      '<div style="display:flex;flex-direction:column;gap:10px;">' +
      '  <a href="order.html" class="btn btn--primary">Review Order Basket (<span data-basket-count>0</span>)</a>' +
      '  <a href="https://wa.me/' + TGC.BRAND.whatsappNumber + '" target="_blank" rel="noopener noreferrer" class="btn btn--green">Order via WhatsApp · ' + TGC.BRAND.phoneDisplay + '</a>' +
      '</div>';
    document.body.appendChild(mobileMenu);

    // Basket Slide-over Drawer (hidden by default until basket toggle is clicked)
    const backdrop = document.createElement('div');
    backdrop.className = 'basket-backdrop';
    backdrop.id = 'basketBackdrop';
    backdrop.hidden = true;
    document.body.appendChild(backdrop);

    const drawer = document.createElement('aside');
    drawer.className = 'basket-drawer';
    drawer.id = 'basketDrawer';
    drawer.hidden = true;
    drawer.setAttribute('aria-label', 'Order Basket');
    drawer.innerHTML =
      '<div class="basket-drawer__head">' +
      '  <div>' +
      '    <span class="eyebrow"><span class="pure-veg-dot"></span> 100% Eggless Basket</span>' +
      '    <h2 style="font-size:1.55rem;margin-top:4px;">Your Bakery Box</h2>' +
      '  </div>' +
      '  <button type="button" class="icon-btn" data-close-basket aria-label="Close basket">✕</button>' +
      '</div>' +
      '<div class="basket-drawer__body" id="basketDrawerBody"></div>' +
      '<div class="basket-drawer__foot">' +
      '  <div style="display:flex;justify-content:space-between;align-items:center;">' +
      '    <span>Estimated Total</span>' +
      '    <strong style="font-family:var(--font-display);font-size:1.5rem;color:var(--berry);" data-basket-total>₹0</strong>' +
      '  </div>' +
      '  <a href="order.html" class="btn btn--primary">Proceed to Order Counter & Receipt →</a>' +
      '  <a href="custom-cake.html" class="btn btn--outline btn--sm">Design a Custom Cake Instead</a>' +
      '</div>';
    document.body.appendChild(drawer);

    // Floating Paper Order Ticket
    const ticket = document.createElement('a');
    ticket.href = 'order.html';
    ticket.id = 'floatingOrderTicket';
    ticket.className = 'order-ticket-float is-hidden';
    ticket.innerHTML =
      '<div>' +
      '  <div class="order-ticket-float__tag">Order Ticket 🧾</div>' +
      '  <div style="font-size:0.82rem;font-weight:700;"><span data-basket-count>0</span> item(s) · <span data-basket-total>₹0</span></div>' +
      '</div>' +
      '<span class="btn btn--primary btn--sm">Checkout</span>';
    document.body.appendChild(ticket);

    // Recipe Journal Modal shell
    const journalModal = document.createElement('div');
    journalModal.className = 'tgc-modal';
    journalModal.id = 'recipeJournalModal';
    journalModal.setAttribute('aria-hidden', 'true');
    journalModal.innerHTML =
      '<div class="tgc-modal__dialog">' +
      '  <button type="button" class="icon-btn tgc-modal__close" data-close-journal aria-label="Close Recipe Journal">✕</button>' +
      '  <span class="eyebrow"><span class="pure-veg-dot"></span> Mrs. Ritu Tiwari’s Kitchen Notes</span>' +
      '  <h2 style="font-size:2rem;margin:6px 0 14px;">The Recipe Journal</h2>' +
      '  <div id="recipeJournalContent"></div>' +
      '</div>';
    document.body.appendChild(journalModal);

    // Wire events
    document.getElementById('themeToggleBtn').addEventListener('click', function () {
      TGC.toggleTheme();
    });

    document.getElementById('mobileMenuOpen').addEventListener('click', function () {
      mobileMenu.hidden = false;
      mobileMenu.classList.add('is-open');
      mobileMenu.setAttribute('aria-hidden', 'false');
    });
    document.getElementById('mobileMenuClose').addEventListener('click', function () {
      mobileMenu.classList.remove('is-open');
      mobileMenu.hidden = true;
      mobileMenu.setAttribute('aria-hidden', 'true');
    });
    mobileMenu.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        mobileMenu.classList.remove('is-open');
        mobileMenu.hidden = true;
        mobileMenu.setAttribute('aria-hidden', 'true');
      }
    });

    document.getElementById('navLogoTrigger').addEventListener('click', function (e) {
      if (active === 'index.html') {
        e.preventDefault();
        TGC.showToast('🎂 Surprise! Every slice at The Green Cakes is 100% Eggless & baked to order!');
      }
    });

    let maxHorizontalRatio = 0;
    function updateGanacheProgress() {
      const fill = document.getElementById('ganacheScrollFill');
      if (!fill) return;
      const doc = document.documentElement;
      const maxY = Math.max(1, doc.scrollHeight - window.innerHeight);
      const vRatio = Math.min(1, Math.max(0, window.scrollY / maxY));
      const pct = Math.max(4, Math.round(Math.max(vRatio, maxHorizontalRatio * 0.35) * 100));
      fill.style.width = pct + '%';
    }

    document.querySelectorAll('.h-scroll-reel, .selector-tray, .timeline-track').forEach(function (scroller) {
      scroller.addEventListener(
        'scroll',
        function () {
          const maxX = Math.max(1, scroller.scrollWidth - scroller.clientWidth);
          maxHorizontalRatio = Math.min(1, Math.max(0, scroller.scrollLeft / maxX));
          updateGanacheProgress();
        },
        { passive: true }
      );
    });

    window.addEventListener(
      'scroll',
      function () {
        header.classList.toggle('is-scrolled', window.scrollY > 30);
        updateGanacheProgress();
      },
      { passive: true }
    );
    updateGanacheProgress();
  }

  function injectFooter() {
    if (document.querySelector('.site-footer')) return;
    const footer = document.createElement('footer');
    footer.className = 'site-footer';
    footer.innerHTML =
      '<div class="container">' +
      '  <div class="footer-grid">' +
      '    <div>' +
      '      <div class="brand-mark">' +
      '        <img src="' + TGC.BRAND.logo + '" alt="The Green Cakes logo" class="brand-mark__seal">' +
      '        <div class="brand-mark__text">' +
      '          <span class="brand-mark__name">The Green Cakes</span>' +
      '          <span class="brand-mark__sub">Est. 2023 · Kanpur</span>' +
      '        </div>' +
      '      </div>' +
      '      <p style="margin:14px 0 12px;color:var(--ink-secondary);font-size:0.92rem;max-width:34ch;">100% Eggless. 100% Pure. 100% Made With Love. A mother-daughter cloud bakery crafting fresh cakes in Kanpur.</p>' +
      '      <span class="pill-tag pill-tag--green"><span class="pure-veg-dot"></span> 100% Pure Vegetarian & Eggless</span>' +
      '    </div>' +
      '    <div>' +
      '      <span class="eyebrow">Patisserie</span>' +
      '      <ul class="footer-links">' +
      '        <li><a href="index.html">Home & Cake Stand</a></li>' +
      '        <li><a href="menu.html">The Eggless Menu</a></li>' +
      '        <li><a href="custom-cake.html">Custom Cake Studio</a></li>' +
      '        <li><a href="order.html">Order Counter & Receipt</a></li>' +
      '      </ul>' +
      '    </div>' +
      '    <div>' +
      '      <span class="eyebrow">Stories & Love</span>' +
      '      <ul class="footer-links">' +
      '        <li><a href="about.html">Founders’ Scrapbook</a></li>' +
      '        <li><a href="reviews.html">Customer Love Letters</a></li>' +
      '        <li><a href="contact.html">Pickup & Find Us</a></li>' +
      '        <li><a href="#" data-open-journal>Open Recipe Journal</a></li>' +
      '      </ul>' +
      '    </div>' +
      '    <div>' +
      '      <span class="eyebrow">Pickup & Orders</span>' +
      '      <p style="margin:12px 0 6px;font-size:0.92rem;color:var(--ink-secondary);">📍 ' + TGC.BRAND.address + '</p>' +
      '      <p style="margin:0 0 6px;font-size:0.92rem;">📞 <a href="tel:+91' + TGC.BRAND.phoneDisplay + '" style="text-decoration:underline;">' + TGC.BRAND.phoneDisplay + '</a></p>' +
      '      <p style="margin:0 0 12px;font-size:0.92rem;">📸 <a href="' + TGC.BRAND.instagramUrl + '" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;">' + TGC.BRAND.instagramHandle + '</a></p>' +
      '      <a href="https://wa.me/' + TGC.BRAND.whatsappNumber + '" target="_blank" rel="noopener noreferrer" class="btn btn--green btn--sm">Chat on WhatsApp</a>' +
      '    </div>' +
      '  </div>' +
      '  <div class="footer-bottom">' +
      '    <span>Copyright © 2026 Lakshita Gupta</span>' +
      '    <span>Every cake has a story. We just help you tell yours.</span>' +
      '  </div>' +
      '</div>';
    document.body.appendChild(footer);
  }

  TGC.openRecipeJournal = function () {
    const modal = document.getElementById('recipeJournalModal');
    const content = document.getElementById('recipeJournalContent');
    if (!modal || !content) return;
    content.innerHTML =
      '<div style="display:grid;gap:14px;">' +
      (TGC.PRODUCTS || [])
        .map(function (p) {
          return (
            '<div style="display:grid;grid-template-columns:84px 1fr;gap:14px;padding:14px;border-radius:14px;background:var(--bg-ivory);border:1px dashed var(--border-strong);align-items:center;">' +
            '<img src="' + p.image + '" alt="' + p.name + '" style="width:84px;height:84px;border-radius:10px;object-fit:cover;">' +
            '<div>' +
            '<div style="display:flex;justify-content:space-between;gap:8px;align-items:baseline;">' +
            '<strong style="font-family:var(--font-display);font-size:1.15rem;">' + p.name + '</strong>' +
            '<span style="color:var(--berry);font-weight:700;">' + TGC.formatINR(p.price) + ' · ' + p.size + '</span>' +
            '</div>' +
            '<p class="handwritten" style="margin:4px 0;font-size:1.15rem;color:var(--ink-secondary);">“' + p.journalStory + '”</p>' +
            '<div style="font-size:0.8rem;color:var(--ink-muted);">Key ingredients: ' + p.ingredients.join(' · ') + '</div>' +
            '</div>' +
            '</div>'
          );
        })
        .join('') +
      '</div>';
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  };

  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-open-journal]')) {
      e.preventDefault();
      TGC.openRecipeJournal();
    }
    if (e.target.closest('[data-close-journal]') || e.target.id === 'recipeJournalModal') {
      const modal = document.getElementById('recipeJournalModal');
      if (modal) {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
      }
    }
  });

  document.addEventListener('DOMContentLoaded', function () {
    injectHeaderAndDrawers();
    injectFooter();
    TGC.initTheme();
    TGC.renderBasketUI();
  });
})(window);
