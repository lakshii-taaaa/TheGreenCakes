/**
 * THE GREEN CAKES: PERSISTENT ORDER BASKET & WHATSAPP FORMATTER
 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'tgc_basket_v1';
  const TGC = (global.TGC = global.TGC || {});

  TGC.formatINR = function (amount) {
    return '₹' + Number(amount || 0).toLocaleString('en-IN');
  };

  function loadBasket() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveBasket(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (_) {
      /* ignore */
    }
  }

  TGC.getBasket = function () {
    return loadBasket();
  };

  TGC.getBasketSummary = function () {
    const items = loadBasket();
    let count = 0;
    let total = 0;
    items.forEach(function (item) {
      count += item.qty;
      total += item.price * item.qty;
    });
    return { items: items, count: count, total: total };
  };

  TGC.addToBasket = function (entry) {
    const product = (TGC.PRODUCTS || []).find(function (p) {
      return p.id === entry.productId;
    });
    if (!product) return;

    const flavour = entry.flavour || product.defaultFlavour || '';
    const notes = (entry.notes || '').trim();
    const qty = Math.max(1, parseInt(entry.qty, 10) || 1);
    const items = loadBasket();

    const existing = items.find(function (item) {
      return (
        item.productId === product.id &&
        item.flavour === flavour &&
        item.notes === notes
      );
    });

    if (existing) {
      existing.qty += qty;
    } else {
      items.push({
        key: product.id + '::' + flavour + '::' + notes,
        productId: product.id,
        name: product.name,
        size: product.size,
        flavour: flavour,
        price: product.price,
        qty: qty,
        notes: notes,
        image: product.image
      });
    }

    saveBasket(items);
    TGC.renderBasketUI();
    TGC.showToast('Added ' + qty + ' × ' + product.name + ' to your bakery basket!');
  };

  TGC.updateBasketQty = function (index, delta) {
    const items = loadBasket();
    if (!items[index]) return;
    items[index].qty += delta;
    if (items[index].qty <= 0) {
      items.splice(index, 1);
    }
    saveBasket(items);
    TGC.renderBasketUI();
  };

  TGC.removeBasketItem = function (index) {
    const items = loadBasket();
    items.splice(index, 1);
    saveBasket(items);
    TGC.renderBasketUI();
  };

  TGC.clearBasket = function () {
    saveBasket([]);
    TGC.renderBasketUI();
  };

  TGC.buildWhatsAppOrderMessage = function (customer) {
    const summary = TGC.getBasketSummary();
    const c = customer || {};
    const lines = [
      'Hello The Green Cakes! 🎂',
      'I would like to place a 100% eggless cake order:',
      ''
    ];

    summary.items.forEach(function (item, idx) {
      const sub = item.price * item.qty;
      lines.push(
        idx +
          1 +
          '. ' +
          item.name +
          ' (' +
          item.size +
          (item.flavour ? ', ' + item.flavour : '') +
          ') × ' +
          item.qty +
          ' = ' +
          TGC.formatINR(sub)
      );
      if (item.notes) {
        lines.push('   Note: ' + item.notes);
      }
    });

    lines.push('');
    lines.push('*Estimated Total:* ' + TGC.formatINR(summary.total));
    lines.push('');
    lines.push('*Customer & Pickup Details:*');
    lines.push('• Name: ' + (c.name || 'Not specified'));
    lines.push('• Mobile: ' + (c.phone || 'Not specified'));
    lines.push('• Pickup Date: ' + (c.date || 'To be confirmed'));
    lines.push('• Pickup Time: ' + (c.time || 'To be confirmed'));
    if (c.instructions) {
      lines.push('• Special Instructions: ' + c.instructions);
    }
    lines.push('• Pickup Location: ' + TGC.BRAND.address);
    lines.push('');
    lines.push('Please confirm availability & final acceptance. Thank you!');
    return lines.join('\n');
  };

  TGC.getWhatsAppUrl = function (messageText) {
    return (
      'https://wa.me/' +
      TGC.BRAND.whatsappNumber +
      '?text=' +
      encodeURIComponent(messageText)
    );
  };

  TGC.showToast = function (msg) {
    let toast = document.getElementById('tgcToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'tgcToast';
      toast.className = 'tgc-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(TGC._toastTimer);
    TGC._toastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 3000);
  };

  TGC.openBasketDrawer = function () {
    const backdrop = document.getElementById('basketBackdrop');
    const drawer = document.getElementById('basketDrawer');
    if (backdrop && drawer) {
      backdrop.hidden = false;
      drawer.hidden = false;
      backdrop.classList.add('is-open');
      drawer.classList.add('is-open');
      TGC.renderBasketUI();
    }
  };

  TGC.closeBasketDrawer = function () {
    const backdrop = document.getElementById('basketBackdrop');
    const drawer = document.getElementById('basketDrawer');
    if (backdrop && drawer) {
      backdrop.classList.remove('is-open');
      drawer.classList.remove('is-open');
      backdrop.hidden = true;
      drawer.hidden = true;
    }
  };

  TGC.renderBasketUI = function () {
    const summary = TGC.getBasketSummary();
    document.querySelectorAll('[data-basket-count]').forEach(function (el) {
      el.textContent = summary.count;
    });
    document.querySelectorAll('[data-basket-total]').forEach(function (el) {
      el.textContent = TGC.formatINR(summary.total);
    });

    const ticket = document.getElementById('floatingOrderTicket');
    if (ticket) {
      const isOrderPage = window.location.pathname.endsWith('order.html');
      if (summary.count > 0 && !isOrderPage) {
        ticket.classList.remove('is-hidden');
      } else {
        ticket.classList.add('is-hidden');
      }
    }

    const body = document.getElementById('basketDrawerBody');
    if (body) {
      if (summary.items.length === 0) {
        body.innerHTML =
          '<div style="text-align:center;padding:36px 12px;">' +
          '<p class="handwritten" style="font-size:1.6rem;margin:0 0 8px;">Your cake box is empty!</p>' +
          '<p style="color:var(--ink-muted);font-size:0.92rem;">Explore our 100% eggless cakes on the Cake Stand or Menu to start an order.</p>' +
          '<a href="menu.html" class="btn btn--primary btn--sm" style="margin-top:12px;">Browse The Menu</a>' +
          '</div>';
      } else {
        body.innerHTML = summary.items
          .map(function (item, idx) {
            return (
              '<div class="basket-item">' +
              '<img src="' +
              item.image +
              '" alt="' +
              item.name +
              '">' +
              '<div>' +
              '<div class="basket-item__title">' +
              item.name +
              '</div>' +
              '<div class="basket-item__meta">' +
              item.size +
              (item.flavour ? ' · ' + item.flavour : '') +
              ' · ' +
              TGC.formatINR(item.price) +
              '</div>' +
              (item.notes
                ? '<div class="basket-item__meta" style="color:var(--berry);">Note: ' +
                  escapeHtml(item.notes) +
                  '</div>'
                : '') +
              '</div>' +
              '<div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">' +
              '<div class="qty-stepper">' +
              '<button type="button" aria-label="Decrease quantity" data-basket-dec="' +
              idx +
              '">−</button>' +
              '<span>' +
              item.qty +
              '</span>' +
              '<button type="button" aria-label="Increase quantity" data-basket-inc="' +
              idx +
              '">+</button>' +
              '</div>' +
              '<strong style="font-size:0.88rem;">' +
              TGC.formatINR(item.price * item.qty) +
              '</strong>' +
              '</div>' +
              '</div>'
            );
          })
          .join('');
      }
    }

    document.dispatchEvent(new CustomEvent('tgc:basket-updated', { detail: summary }));
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  TGC.escapeHtml = escapeHtml;

  document.addEventListener('click', function (e) {
    const inc = e.target.closest('[data-basket-inc]');
    if (inc) {
      TGC.updateBasketQty(parseInt(inc.getAttribute('data-basket-inc'), 10), 1);
      return;
    }
    const dec = e.target.closest('[data-basket-dec]');
    if (dec) {
      TGC.updateBasketQty(parseInt(dec.getAttribute('data-basket-dec'), 10), -1);
      return;
    }
    if (e.target.closest('[data-open-basket]')) {
      e.preventDefault();
      TGC.openBasketDrawer();
    }
    if (e.target.closest('[data-close-basket]') || e.target.id === 'basketBackdrop') {
      TGC.closeBasketDrawer();
    }
  });
})(window);
