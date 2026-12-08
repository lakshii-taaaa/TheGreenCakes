/**
 * THE GREEN CAKES — MENU & DESSERT CATALOGUE INTERACTIVITY
 * Category filtering, live search, Bento flavour picker, and Add to Order
 */
(function (global) {
  'use strict';

  const TGC = (global.TGC = global.TGC || {});

  function initMenuPage() {
    const grid = document.getElementById('menuEditorialGrid');
    const bentoHost = document.getElementById('bentoSpotlightHost');
    if (!grid) return;

    let activeCategory = 'all';
    let searchQuery = '';
    let bentoFlavour = TGC.FLAVOURS[0];
    let bentoQty = 1;
    let bentoPhotoIdx = 0;

    const bentoProduct = TGC.PRODUCTS.find(function (p) {
      return p.id === 'bento-cake';
    });

    function renderBentoSpotlight() {
      if (!bentoHost || !bentoProduct) return;
      const showBento =
        (activeCategory === 'all' || activeCategory === 'bento') &&
        (!searchQuery ||
          bentoProduct.name.toLowerCase().includes(searchQuery) ||
          bentoProduct.description.toLowerCase().includes(searchQuery) ||
          TGC.FLAVOURS.some(function (f) {
            return f.toLowerCase().includes(searchQuery);
          }));

      bentoHost.hidden = !showBento;
      if (!showBento) return;

      const photos = bentoProduct.gallery && bentoProduct.gallery.length ? bentoProduct.gallery : [bentoProduct.image];
      if (bentoPhotoIdx >= photos.length) bentoPhotoIdx = 0;

      bentoHost.innerHTML =
        '<article class="bento-spotlight reveal is-visible">' +
        '  <div class="bento-spotlight__img">' +
        '    <div class="bento-carousel__main">' +
        '      <img src="' + photos[bentoPhotoIdx] + '" alt="Bento Cake example ' + (bentoPhotoIdx + 1) + '">' +
        '      <button type="button" class="bento-carousel__nav bento-carousel__nav--prev" id="bentoPrevImg" aria-label="Previous Bento cake photo">‹</button>' +
        '      <button type="button" class="bento-carousel__nav bento-carousel__nav--next" id="bentoNextImg" aria-label="Next Bento cake photo">›</button>' +
        '    </div>' +
        '    <div class="bento-carousel__thumbs" aria-label="Scrollable Bento cake gallery">' +
        photos
          .map(function (src, idx) {
            return (
              '<button type="button" class="bento-carousel__thumb' +
              (idx === bentoPhotoIdx ? ' is-active' : '') +
              '" data-bento-photo="' +
              idx +
              '" aria-label="View Bento style ' +
              (idx + 1) +
              '">' +
              '<img src="' +
              src +
              '" alt="Bento example ' +
              (idx + 1) +
              '" loading="lazy">' +
              '</button>'
            );
          })
          .join('') +
        '    </div>' +
        '  </div>' +
        '  <div>' +
        '    <span class="pill-tag pill-tag--green"><span class="pure-veg-dot"></span> 100% Eggless Signature · ' + bentoProduct.size + '</span>' +
        '    <div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin-top:12px;">' +
        '      <h2 style="font-size:clamp(1.8rem,3vw,2.5rem);">' + bentoProduct.name + '</h2>' +
        '      <span class="cakestand-price" style="margin:0;">' + TGC.formatINR(bentoProduct.price) + '</span>' +
        '    </div>' +
        '    <p style="color:var(--ink-secondary);margin:10px 0 14px;">' + bentoProduct.description + '</p>' +
        '    <div>' +
        '      <strong style="font-size:0.84rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--ink-muted);">Choose Your Bento Flavour:</strong>' +
        '      <div class="flavour-chips" id="bentoMenuFlavours">' +
        bentoProduct.flavours
          .map(function (fl) {
            return (
              '<button type="button" class="flavour-chip' +
              (fl === bentoFlavour ? ' is-active' : '') +
              '" data-bento-flavour="' +
              fl +
              '">' +
              fl +
              '</button>'
            );
          })
          .join('') +
        '      </div>' +
        '    </div>' +
        '    <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:18px;">' +
        '      <div class="qty-stepper">' +
        '        <button type="button" id="bentoQtyDec" aria-label="Decrease Bento quantity">−</button>' +
        '        <span id="bentoQtyVal">' + bentoQty + '</span>' +
        '        <button type="button" id="bentoQtyInc" aria-label="Increase Bento quantity">+</button>' +
        '      </div>' +
        '      <button type="button" class="btn btn--primary" id="bentoAddBtn">Add Bento (' + bentoFlavour + ') · ' + TGC.formatINR(bentoProduct.price * bentoQty) + '</button>' +
        '      <a href="product.html?id=bento-cake" class="btn btn--outline btn--sm">Full Details</a>' +
        '    </div>' +
        '  </div>' +
        '</article>';
    }

    function renderGrid() {
      const others = TGC.PRODUCTS.filter(function (p) {
        if (p.id === 'bento-cake') return false;
        const matchCat = activeCategory === 'all' || p.category === activeCategory;
        const q = searchQuery;
        const matchQuery =
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.shortNote.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q);
        return matchCat && matchQuery;
      });

      if (others.length === 0 && bentoHost.hidden) {
        grid.innerHTML =
          '<div style="grid-column:1/-1;text-align:center;padding:42px;background:var(--bg-paper);border-radius:var(--radius-lg);border:1px dashed var(--border-strong);">' +
          '<p class="handwritten" style="font-size:1.7rem;margin:0 0 8px;">No cakes matched that search!</p>' +
          '<p style="color:var(--ink-muted);">Try clearing your filter or design a bespoke cake in our Custom Studio.</p>' +
          '<a href="custom-cake.html" class="btn btn--primary btn--sm" style="margin-top:10px;">Open Custom Cake Studio</a>' +
          '</div>';
        return;
      }

      grid.innerHTML = others
        .map(function (p, index) {
          const isWide = index === 0 && activeCategory === 'all' && !searchQuery;
          return (
            '<article class="dessert-card' +
            (isWide ? ' dessert-card--wide' : '') +
            ' reveal is-visible">' +
            '  <a href="product.html?id=' + encodeURIComponent(p.id) + '" class="dessert-card__media">' +
            '    <img src="' + p.image + '" alt="' + p.name + '" loading="lazy">' +
            '    <span class="dessert-card__sticker">' + p.sticker + '</span>' +
            '  </a>' +
            '  <div class="dessert-card__body">' +
            '    <div class="dessert-card__top">' +
            '      <div>' +
            '        <span class="eyebrow"><span class="pure-veg-dot"></span> ' + p.size + ' · 100% Eggless</span>' +
            '        <h3 style="font-size:1.45rem;margin-top:6px;"><a href="product.html?id=' + encodeURIComponent(p.id) + '">' + p.name + '</a></h3>' +
            '      </div>' +
            '      <span class="dessert-card__price">' + TGC.formatINR(p.price) + '</span>' +
            '    </div>' +
            '    <p style="font-size:0.92rem;color:var(--ink-secondary);margin:0;">' + p.shortNote + '</p>' +
            '    <div style="font-size:0.78rem;color:var(--ink-muted);"><strong>Allergens:</strong> ' + p.allergens + '</div>' +
            '    <div class="dessert-card__foot">' +
            '      <button type="button" class="btn btn--primary btn--sm" data-quick-add="' + p.id + '">+ Add · ' + TGC.formatINR(p.price) + '</button>' +
            '      <a href="product.html?id=' + encodeURIComponent(p.id) + '" class="btn btn--outline btn--sm">Details</a>' +
            '    </div>' +
            '  </div>' +
            '</article>'
          );
        })
        .join('');
    }

    // Custom & Seasonal showcase cards in Menu page
    const customGrid = document.getElementById('menuCustomCardsGrid');
    if (customGrid && TGC.CUSTOM_SHOWCASE) {
      customGrid.innerHTML = TGC.CUSTOM_SHOWCASE.slice(0, 6)
        .map(function (c) {
          return (
            '<article class="dessert-card reveal is-visible">' +
            '  <a href="custom-cake.html?inspo=' + encodeURIComponent(c.id) + '" class="dessert-card__media">' +
            '    <img src="' + c.image + '" alt="' + c.title + '" loading="lazy">' +
            '    <span class="dessert-card__sticker">' + c.style + '</span>' +
            '  </a>' +
            '  <div class="dessert-card__body">' +
            '    <div class="dessert-card__top">' +
            '      <div>' +
            '        <span class="eyebrow"><span class="pure-veg-dot"></span> 100% Eggless Custom Creation</span>' +
            '        <h3 style="font-size:1.35rem;margin-top:6px;">' + c.title + '</h3>' +
            '      </div>' +
            '    </div>' +
            '    <p style="font-size:0.9rem;color:var(--ink-secondary);margin:0;">' + c.note + '</p>' +
            '    <div class="dessert-card__foot">' +
            '      <a href="custom-cake.html?inspo=' + encodeURIComponent(c.id) + '" class="btn btn--primary btn--sm">Customise This Cake →</a>' +
            '      <a href="' + TGC.getWhatsAppUrl('Hello The Green Cakes! I would love to order a cake inspired by: ' + c.title + '. Please share pricing and availability.') + '" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--sm">Quote on WhatsApp</a>' +
            '    </div>' +
            '  </div>' +
            '</article>'
          );
        })
        .join('');
    }

    // Custom showcase reel on Menu page
    const customReel = document.getElementById('menuCustomShowcase');
    if (customReel && TGC.CUSTOM_SHOWCASE) {
      customReel.innerHTML = TGC.CUSTOM_SHOWCASE.map(function (c) {
        return (
          '<article class="scrapbook-card">' +
          '  <img src="' + c.image + '" alt="' + c.title + '" loading="lazy">' +
          '  <h3 style="font-size:1.15rem;margin:12px 0 4px;">' + c.title + '</h3>' +
          '  <p style="font-size:0.84rem;color:var(--ink-secondary);margin:0 0 10px;">' + c.note + '</p>' +
          '  <a href="custom-cake.html?inspo=' + encodeURIComponent(c.id) + '" class="btn btn--outline btn--sm" style="width:100%;">Customise Similar →</a>' +
          '</article>'
        );
      }).join('');
    }

    // Filter pills
    document.querySelectorAll('[data-menu-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('[data-menu-filter]').forEach(function (b) {
          b.classList.remove('is-active');
        });
        btn.classList.add('is-active');
        activeCategory = btn.getAttribute('data-menu-filter');
        renderBentoSpotlight();
        renderGrid();
      });
    });

    const searchInput = document.getElementById('menuSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        searchQuery = searchInput.value.trim().toLowerCase();
        renderBentoSpotlight();
        renderGrid();
      });
    }

    document.addEventListener('click', function (e) {
      const photoBtn = e.target.closest('[data-bento-photo]');
      if (photoBtn) {
        bentoPhotoIdx = parseInt(photoBtn.getAttribute('data-bento-photo'), 10);
        renderBentoSpotlight();
        return;
      }
      if (e.target.id === 'bentoPrevImg') {
        const len = (bentoProduct.gallery || [bentoProduct.image]).length;
        bentoPhotoIdx = (bentoPhotoIdx - 1 + len) % len;
        renderBentoSpotlight();
        return;
      }
      if (e.target.id === 'bentoNextImg') {
        const len = (bentoProduct.gallery || [bentoProduct.image]).length;
        bentoPhotoIdx = (bentoPhotoIdx + 1) % len;
        renderBentoSpotlight();
        return;
      }
      const flBtn = e.target.closest('[data-bento-flavour]');
      if (flBtn) {
        bentoFlavour = flBtn.getAttribute('data-bento-flavour');
        renderBentoSpotlight();
        return;
      }
      if (e.target.id === 'bentoQtyDec') {
        bentoQty = Math.max(1, bentoQty - 1);
        renderBentoSpotlight();
        return;
      }
      if (e.target.id === 'bentoQtyInc') {
        bentoQty = Math.min(20, bentoQty + 1);
        renderBentoSpotlight();
        return;
      }
      if (e.target.id === 'bentoAddBtn') {
        TGC.addToBasket({
          productId: 'bento-cake',
          flavour: bentoFlavour,
          qty: bentoQty
        });
        return;
      }
      const addBtn = e.target.closest('[data-quick-add]');
      if (addBtn) {
        TGC.addToBasket({
          productId: addBtn.getAttribute('data-quick-add'),
          qty: 1
        });
      }
    });

    renderBentoSpotlight();
    renderGrid();
  }

  document.addEventListener('DOMContentLoaded', initMenuPage);
})(window);
