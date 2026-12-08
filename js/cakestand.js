/**
 * THE GREEN CAKES — SIGNATURE INTERACTIVE CAKE STAND
 * Updates cake photo, name, description, price, ingredients, allergens,
 * flavour selector, quantity, and Add to Order in sync. Supports touch swipe.
 */
(function (global) {
  'use strict';

  const TGC = (global.TGC = global.TGC || {});

  function initCakeStand() {
    const root = document.getElementById('interactiveCakeStand');
    if (!root || !TGC.PRODUCTS || !TGC.PRODUCTS.length) return;

    let activeIndex = 0;
    let selectedFlavour = TGC.PRODUCTS[0].defaultFlavour || '';
    let qty = 1;
    let ingredientsOpen = false;

    const leftPanel = document.getElementById('standLeftPanel');
    const rightPanel = document.getElementById('standRightPanel');
    const cakeWrap = document.getElementById('standCakeWrap');
    const cakeImg = document.getElementById('standCakeImg');
    const stickerTop = document.getElementById('standStickerTop');
    const stickerLeft = document.getElementById('standStickerLeft');

    const catEl = document.getElementById('standCategory');
    const nameEl = document.getElementById('standName');
    const descEl = document.getElementById('standDesc');
    const priceEl = document.getElementById('standPrice');
    const ingListEl = document.getElementById('standIngredientsList');
    const allergenEl = document.getElementById('standAllergens');
    const ingDrawer = document.getElementById('standIngredientsDrawer');
    const ingToggle = document.getElementById('standIngredientsToggle');

    const sizeEl = document.getElementById('standSize');
    const availEl = document.getElementById('standAvail');
    const flavourWrap = document.getElementById('standFlavourWrap');
    const flavourChips = document.getElementById('standFlavourChips');
    const qtyVal = document.getElementById('standQtyVal');
    const qtyDec = document.getElementById('standQtyDec');
    const qtyInc = document.getElementById('standQtyInc');
    const noteInput = document.getElementById('standCakeNote');
    const addBtn = document.getElementById('standAddBtn');
    const viewBtn = document.getElementById('standViewLink');
    const tray = document.getElementById('standSelectorTray');

    function renderTray() {
      tray.innerHTML = TGC.PRODUCTS.map(function (p, idx) {
        const activeClass = idx === activeIndex ? ' is-active' : '';
        return (
          '<button type="button" class="selector-thumb' +
          activeClass +
          '" data-stand-idx="' +
          idx +
          '" aria-pressed="' +
          (idx === activeIndex) +
          '">' +
          '<img src="' +
          p.image +
          '" alt="' +
          p.name +
          '" loading="lazy">' +
          '<div class="selector-thumb__name">' +
          p.name +
          '</div>' +
          '<div class="selector-thumb__price">' +
          TGC.formatINR(p.price) +
          ' · ' +
          p.size +
          '</div>' +
          '</button>'
        );
      }).join('');
    }

    function renderFlavours(product) {
      if (product.hasFlavourSelector && product.flavours.length > 1) {
        flavourWrap.style.display = 'block';
        if (product.flavours.indexOf(selectedFlavour) === -1) {
          selectedFlavour = product.defaultFlavour || product.flavours[0];
        }
        flavourChips.innerHTML = product.flavours
          .map(function (fl) {
            const cls = fl === selectedFlavour ? ' is-active' : '';
            return (
              '<button type="button" class="flavour-chip' +
              cls +
              '" data-stand-flavour="' +
              fl +
              '">' +
              fl +
              '</button>'
            );
          })
          .join('');
      } else {
        flavourWrap.style.display = 'block';
        selectedFlavour = product.defaultFlavour || product.flavours[0] || '';
        flavourChips.innerHTML =
          '<span class="pill-tag">' + (selectedFlavour || product.name) + '</span>';
      }
    }

    function updateStand(skipAnim) {
      const p = TGC.PRODUCTS[activeIndex];
      if (!p) return;

      if (!skipAnim) {
        cakeWrap.classList.add('is-switching');
        leftPanel.classList.add('is-switching');
        rightPanel.classList.add('is-switching');
      }

      setTimeout(
        function () {
          cakeImg.src = p.image;
          cakeImg.alt = p.name + ' — 100% eggless cake by The Green Cakes';
          catEl.textContent = p.categoryLabel + ' · 100% Eggless';
          nameEl.textContent = p.name;
          descEl.textContent = p.description;
          priceEl.textContent = TGC.formatINR(p.price);
          sizeEl.textContent = p.size;
          availEl.textContent = p.availability;
          stickerTop.textContent = p.sticker;
          stickerLeft.textContent = '100% Eggless 🟩';
          viewBtn.href = 'product.html?id=' + encodeURIComponent(p.id);

          ingListEl.innerHTML = p.ingredients
            .map(function (item) {
              return '<li>' + item + '</li>';
            })
            .join('');
          allergenEl.textContent = p.allergens;

          renderFlavours(p);
          renderTray();

          cakeWrap.classList.remove('is-switching');
          leftPanel.classList.remove('is-switching');
          rightPanel.classList.remove('is-switching');
        },
        skipAnim ? 0 : 190
      );
    }

    tray.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-stand-idx]');
      if (!btn) return;
      const idx = parseInt(btn.getAttribute('data-stand-idx'), 10);
      if (idx !== activeIndex) {
        activeIndex = idx;
        qty = 1;
        qtyVal.textContent = '1';
        updateStand(false);
      }
    });

    flavourChips.addEventListener('click', function (e) {
      const chip = e.target.closest('[data-stand-flavour]');
      if (!chip) return;
      selectedFlavour = chip.getAttribute('data-stand-flavour');
      renderFlavours(TGC.PRODUCTS[activeIndex]);
    });

    ingToggle.addEventListener('click', function () {
      ingredientsOpen = !ingredientsOpen;
      ingDrawer.hidden = !ingredientsOpen;
      ingToggle.textContent = ingredientsOpen
        ? 'Hide Ingredients & Allergens ▲'
        : 'View Ingredients & Allergens ▼';
    });

    qtyDec.addEventListener('click', function () {
      qty = Math.max(1, qty - 1);
      qtyVal.textContent = String(qty);
    });
    qtyInc.addEventListener('click', function () {
      qty = Math.min(20, qty + 1);
      qtyVal.textContent = String(qty);
    });

    addBtn.addEventListener('click', function () {
      const p = TGC.PRODUCTS[activeIndex];
      TGC.addToBasket({
        productId: p.id,
        flavour: selectedFlavour,
        qty: qty,
        notes: noteInput ? noteInput.value : ''
      });
    });

    // Swipe support on the cake pedestal for mobile
    let touchStartX = 0;
    cakeWrap.addEventListener(
      'touchstart',
      function (e) {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    cakeWrap.addEventListener(
      'touchend',
      function (e) {
        const diff = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(diff) > 40) {
          activeIndex =
            diff < 0
              ? (activeIndex + 1) % TGC.PRODUCTS.length
              : (activeIndex - 1 + TGC.PRODUCTS.length) % TGC.PRODUCTS.length;
          qty = 1;
          qtyVal.textContent = '1';
          updateStand(false);
        }
      },
      { passive: true }
    );

    const prevBtn = document.getElementById('standPrevBtn');
    const nextBtn = document.getElementById('standNextBtn');
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        activeIndex = (activeIndex - 1 + TGC.PRODUCTS.length) % TGC.PRODUCTS.length;
        updateStand(false);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        activeIndex = (activeIndex + 1) % TGC.PRODUCTS.length;
        updateStand(false);
      });
    }

    updateStand(true);
  }

  document.addEventListener('DOMContentLoaded', initCakeStand);
})(window);
