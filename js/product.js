/**
 * THE GREEN CAKES — INDIVIDUAL PRODUCT DETAILS PAGE
 */
(function (global) {
  'use strict';

  const TGC = (global.TGC = global.TGC || {});

  function initProductPage() {
    const host = document.getElementById('productDetailHost');
    if (!host) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || 'bento-cake';
    const product =
      TGC.PRODUCTS.find(function (p) {
        return p.id === id;
      }) || TGC.PRODUCTS[0];

    document.title = product.name + ' (100% Eggless) — The Green Cakes';

    let selectedFlavour = product.defaultFlavour || product.flavours[0] || '';
    let qty = 1;
    let activeImg = product.gallery && product.gallery[0] ? product.gallery[0] : product.image;

    function render() {
      const flavoursHtml =
        product.hasFlavourSelector && product.flavours.length > 1
          ? '<div style="margin-top:16px;">' +
            '<strong style="font-size:0.84rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--ink-muted);">Select Flavour:</strong>' +
            '<div class="flavour-chips">' +
            product.flavours
              .map(function (fl) {
                return (
                  '<button type="button" class="flavour-chip' +
                  (fl === selectedFlavour ? ' is-active' : '') +
                  '" data-prod-flavour="' +
                  fl +
                  '">' +
                  fl +
                  '</button>'
                );
              })
              .join('') +
            '</div></div>'
          : '<div style="margin-top:12px;"><span class="pill-tag">Flavour: ' + selectedFlavour + '</span></div>';

      const thumbsHtml = (product.gallery || [product.image])
        .map(function (img) {
          return (
            '<button type="button" class="' +
            (img === activeImg ? 'is-active' : '') +
            '" data-prod-img="' +
            img +
            '">' +
            '<img src="' + img + '" alt="' + product.name + ' view">' +
            '</button>'
          );
        })
        .join('');

      host.innerHTML =
        '<div class="product-detail-grid">' +
        '  <div>' +
        '    <div class="product-gallery-main"><img src="' + activeImg + '" alt="' + product.name + '"></div>' +
        '    <div class="product-gallery-thumbs">' + thumbsHtml + '</div>' +
        '    <p style="font-size:0.78rem;color:var(--ink-muted);margin-top:8px;">Representative bakery photography from The Green Cakes kitchen. Hand-piped finishes may be customized on request.</p>' +
        '  </div>' +
        '  <div class="cakestand-panel">' +
        '    <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">' +
        '      <span class="pill-tag pill-tag--green"><span class="pure-veg-dot"></span> 100% Eggless / Pure Veg</span>' +
        '      <span class="pill-tag">' + product.size + '</span>' +
        '      <span class="pill-tag">' + product.availability + '</span>' +
        '    </div>' +
        '    <h1 style="font-size:clamp(2rem,4vw,3rem);margin-top:14px;">' + product.name + '</h1>' +
        '    <div class="cakestand-price">' + TGC.formatINR(product.price) + '</div>' +
        '    <p style="color:var(--ink-secondary);">' + product.description + '</p>' +
        '    <p class="handwritten" style="margin:6px 0 0;">“' + product.journalStory + '”</p>' +
        flavoursHtml +
        '    <div class="form-field">' +
        '      <label for="prodCakeMessage">Message on cake or special note (optional)</label>' +
        '      <input type="text" id="prodCakeMessage" placeholder="e.g., Happy Birthday!">' +
        '    </div>' +
        '    <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:18px;">' +
        '      <div class="qty-stepper">' +
        '        <button type="button" id="prodQtyDec" aria-label="Decrease quantity">−</button>' +
        '        <span id="prodQtyVal">' + qty + '</span>' +
        '        <button type="button" id="prodQtyInc" aria-label="Increase quantity">+</button>' +
        '      </div>' +
        '      <button type="button" class="btn btn--primary" id="prodAddBtn">Add to Order · ' + TGC.formatINR(product.price * qty) + '</button>' +
        '      <a href="order.html" class="btn btn--outline">Go to Order Counter</a>' +
        '    </div>' +
        '    <div class="ingredients-drawer" style="margin-top:20px;">' +
        '      <strong>Ingredients:</strong>' +
        '      <ul style="margin:6px 0 10px;padding-left:18px;">' +
        product.ingredients
          .map(function (i) {
            return '<li>' + i + '</li>';
          })
          .join('') +
        '      </ul>' +
        '      <div><strong>Allergen Notice:</strong> ' + product.allergens + '</div>' +
        '    </div>' +
        '  </div>' +
        '</div>';
    }

    host.addEventListener('click', function (e) {
      const imgBtn = e.target.closest('[data-prod-img]');
      if (imgBtn) {
        activeImg = imgBtn.getAttribute('data-prod-img');
        render();
        return;
      }
      const flBtn = e.target.closest('[data-prod-flavour]');
      if (flBtn) {
        selectedFlavour = flBtn.getAttribute('data-prod-flavour');
        render();
        return;
      }
      if (e.target.id === 'prodQtyDec') {
        qty = Math.max(1, qty - 1);
        render();
        return;
      }
      if (e.target.id === 'prodQtyInc') {
        qty = Math.min(20, qty + 1);
        render();
        return;
      }
      if (e.target.id === 'prodAddBtn') {
        const noteEl = document.getElementById('prodCakeMessage');
        TGC.addToBasket({
          productId: product.id,
          flavour: selectedFlavour,
          qty: qty,
          notes: noteEl ? noteEl.value : ''
        });
      }
    });

    const pairingsHost = document.getElementById('productPairings');
    if (pairingsHost) {
      const others = TGC.PRODUCTS.filter(function (p) {
        return p.id !== product.id;
      }).slice(0, 3);
      pairingsHost.innerHTML = others
        .map(function (p) {
          return (
            '<article class="dessert-card">' +
            '  <a href="product.html?id=' + encodeURIComponent(p.id) + '" class="dessert-card__media">' +
            '    <img src="' + p.image + '" alt="' + p.name + '" loading="lazy">' +
            '  </a>' +
            '  <div class="dessert-card__body">' +
            '    <div class="dessert-card__top">' +
            '      <h3 style="font-size:1.25rem;">' + p.name + '</h3>' +
            '      <span class="dessert-card__price">' + TGC.formatINR(p.price) + '</span>' +
            '    </div>' +
            '    <p style="font-size:0.88rem;color:var(--ink-secondary);margin:0;">' + p.size + ' · 100% Eggless</p>' +
            '    <a href="product.html?id=' + encodeURIComponent(p.id) + '" class="btn btn--outline btn--sm" style="margin-top:auto;">View Cake</a>' +
            '  </div>' +
            '</article>'
          );
        })
        .join('');
    }

    render();
  }

  document.addEventListener('DOMContentLoaded', initProductPage);
})(window);
