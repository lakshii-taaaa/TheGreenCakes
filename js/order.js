/**
 * THE GREEN CAKES — ORDER COUNTER, WHATSAPP CHECKOUT & THE LITTLE RECEIPT PRINTER
 */
(function (global) {
  'use strict';

  const TGC = (global.TGC = global.TGC || {});

  function playPrinterTick(enabled) {
    if (!enabled) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(640, ctx.currentTime);
      gain.gain.setValueAtTime(0.02, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.04);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.045);
    } catch (_) {
      /* ignore audio restrictions */
    }
  }

  function initOrderPage() {
    const itemsHost = document.getElementById('orderItemsHost');
    if (!itemsHost) return;

    const totalEl = document.getElementById('orderGrandTotal');
    const waBtn = document.getElementById('sendOrderWhatsAppBtn');
    const thankCard = document.getElementById('orderThankYouCard');
    const printSweetBtn = document.getElementById('printSweetReceiptBtn');
    const soundToggle = document.getElementById('printerSoundToggle');
    const printerHead = document.getElementById('printerHead');
    const printerLed = document.getElementById('printerLed');
    const receiptPaper = document.getElementById('receiptPrintable');
    const receiptLinesHost = document.getElementById('receiptLinesHost');

    let currentOrderRef = 'TGC-' + String(Date.now()).slice(-6);

    function getCustomerForm() {
      return {
        name: (document.getElementById('custName').value || '').trim(),
        phone: (document.getElementById('custPhone').value || '').trim(),
        date: (document.getElementById('custPickupDate').value || '').trim(),
        time: (document.getElementById('custPickupTime').value || '').trim(),
        instructions: (document.getElementById('custInstructions').value || '').trim()
      };
    }

    function renderOrderItems() {
      const summary = TGC.getBasketSummary();
      if (totalEl) totalEl.textContent = TGC.formatINR(summary.total);

      if (summary.items.length === 0) {
        itemsHost.innerHTML =
          '<div style="text-align:center;padding:30px 16px;background:var(--bg-ivory);border-radius:14px;border:1px dashed var(--border-strong);">' +
          '  <p class="handwritten" style="font-size:1.6rem;margin:0 0 8px;">Your cake basket is empty!</p>' +
          '  <p style="color:var(--ink-muted);font-size:0.9rem;">Add any 100% eggless cake from our Menu or Cake Stand to generate your WhatsApp order and Sweet Receipt.</p>' +
          '  <a href="menu.html" class="btn btn--primary btn--sm" style="margin-top:8px;">Browse The Menu →</a>' +
          '</div>';
      } else {
        itemsHost.innerHTML = summary.items
          .map(function (item, idx) {
            return (
              '<div class="basket-item">' +
              '  <img src="' + item.image + '" alt="' + item.name + '">' +
              '  <div>' +
              '    <div class="basket-item__title">' + item.name + '</div>' +
              '    <div class="basket-item__meta">' + item.size + (item.flavour ? ' · ' + item.flavour : '') + ' · Unit: ' + TGC.formatINR(item.price) + '</div>' +
              (item.notes ? '<div class="basket-item__meta" style="color:var(--berry);">Note: ' + TGC.escapeHtml(item.notes) + '</div>' : '') +
              '  </div>' +
              '  <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">' +
              '    <div class="qty-stepper">' +
              '      <button type="button" data-basket-dec="' + idx + '" aria-label="Decrease quantity">−</button>' +
              '      <span>' + item.qty + '</span>' +
              '      <button type="button" data-basket-inc="' + idx + '" aria-label="Increase quantity">+</button>' +
              '    </div>' +
              '    <strong>' + TGC.formatINR(item.price * item.qty) + '</strong>' +
              '  </div>' +
              '</div>'
            );
          })
          .join('');
      }
    }

    function printAnimatedReceipt() {
      const summary = TGC.getBasketSummary();
      if (!summary.items.length) {
        TGC.showToast('Add at least one cake before printing your receipt!');
        return;
      }

      const cust = getCustomerForm();
      const nowStr = new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short'
      });

      document.getElementById('recRef').textContent = currentOrderRef;
      document.getElementById('recDate').textContent = nowStr;
      document.getElementById('recCustomer').textContent = cust.name || 'Guest Customer';
      document.getElementById('recPickup').textContent =
        (cust.date || 'TBD') + (cust.time ? ' @ ' + cust.time : '');
      document.getElementById('recTotal').textContent = TGC.formatINR(summary.total);

      receiptLinesHost.innerHTML = '';
      receiptPaper.classList.remove('is-printed');
      printerLed.classList.add('is-on');
      printerHead.classList.add('is-printing');

      setTimeout(function () {
        receiptPaper.classList.add('is-printed');
      }, 60);

      const soundOn = soundToggle && soundToggle.checked;

      summary.items.forEach(function (item, i) {
        setTimeout(function () {
          const row = document.createElement('div');
          row.className = 'receipt-line';
          row.innerHTML =
            '<span>' +
            item.qty +
            'x ' +
            TGC.escapeHtml(item.name) +
            ' (' +
            TGC.escapeHtml(item.size) +
            (item.flavour ? ', ' + TGC.escapeHtml(item.flavour) : '') +
            ')</span>' +
            '<span>' +
            TGC.formatINR(item.price * item.qty) +
            '</span>';
          receiptLinesHost.appendChild(row);
          playPrinterTick(soundOn);
        }, 240 * (i + 1));
      });

      setTimeout(function () {
        printerHead.classList.remove('is-printing');
      }, 240 * (summary.items.length + 1) + 300);
    }

    function downloadReceiptPdf() {
      const summary = TGC.getBasketSummary();
      if (!summary.items.length) {
        TGC.showToast('Your basket is empty.');
        return;
      }
      if (!receiptPaper.classList.contains('is-printed')) {
        printAnimatedReceipt();
      }

      const cust = getCustomerForm();
      if (window.jspdf && window.jspdf.jsPDF) {
        const doc = new window.jspdf.jsPDF({ unit: 'mm', format: [90, 175] });
        let y = 12;
        doc.setFont('courier', 'bold');
        doc.setFontSize(12);
        doc.text('THE GREEN CAKES', 45, y, { align: 'center' });
        y += 5;
        doc.setFont('courier', 'normal');
        doc.setFontSize(8);
        doc.text('100% Eggless Cloud Patisserie · Kanpur', 45, y, { align: 'center' });
        y += 4;
        doc.text('29/46 Sirki Mohal, near Kamla Tower', 45, y, { align: 'center' });
        y += 5;
        doc.text('------------------------------------------', 45, y, { align: 'center' });
        y += 5;
        doc.text('ESTIMATED ORDER REQUEST (NOT PAID INVOICE)', 45, y, { align: 'center' });
        y += 5;
        doc.text('Ref: ' + currentOrderRef, 8, y);
        y += 4;
        doc.text('Customer: ' + (cust.name || 'Guest'), 8, y);
        y += 4;
        doc.text('Pickup: ' + (cust.date || 'TBD') + ' ' + (cust.time || ''), 8, y);
        y += 5;
        doc.text('------------------------------------------', 45, y, { align: 'center' });
        y += 5;

        summary.items.forEach(function (item) {
          const label =
            item.qty + 'x ' + item.name + ' (' + item.size + (item.flavour ? ', ' + item.flavour : '') + ')';
          const lines = doc.splitTextToSize(label, 52);
          doc.text(lines, 8, y);
          doc.text('Rs.' + (item.price * item.qty), 82, y, { align: 'right' });
          y += lines.length * 4 + 2;
        });

        doc.text('------------------------------------------', 45, y, { align: 'center' });
        y += 5;
        doc.setFont('courier', 'bold');
        doc.setFontSize(10);
        doc.text('ESTIMATED TOTAL: Rs.' + summary.total, 8, y);
        y += 7;
        doc.setFont('courier', 'normal');
        doc.setFontSize(7.5);
        const closing = doc.splitTextToSize(
          'Thank you for making our little bakery part of your special day. Order confirmed after WhatsApp acknowledgement.',
          74
        );
        doc.text(closing, 45, y, { align: 'center' });
        doc.save('The-Green-Cakes-Receipt-' + currentOrderRef + '.pdf');
        TGC.showToast('Downloaded Sweet Receipt PDF!');
      } else {
        TGC.showToast('Opening print dialog — choose "Save as PDF"!');
        window.print();
      }
    }

    waBtn.addEventListener('click', function () {
      const summary = TGC.getBasketSummary();
      if (!summary.items.length) {
        TGC.showToast('Please add at least one cake to your basket first!');
        return;
      }
      const cust = getCustomerForm();
      if (!cust.name || !cust.phone) {
        TGC.showToast('Please enter your Name and Mobile Number first.');
        document.getElementById('custName').focus();
        return;
      }
      const msg = TGC.buildWhatsAppOrderMessage(cust);
      window.open(TGC.getWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
      if (thankCard) thankCard.hidden = false;
      printAnimatedReceipt();
    });

    printSweetBtn.addEventListener('click', printAnimatedReceipt);
    document.getElementById('downloadPdfBtn').addEventListener('click', downloadReceiptPdf);
    document.getElementById('browserPrintBtn').addEventListener('click', function () {
      if (!receiptPaper.classList.contains('is-printed')) printAnimatedReceipt();
      setTimeout(function () {
        window.print();
      }, 350);
    });
    document.getElementById('copySummaryBtn').addEventListener('click', function () {
      const summary = TGC.getBasketSummary();
      if (!summary.items.length) {
        TGC.showToast('Basket is empty.');
        return;
      }
      const text = TGC.buildWhatsAppOrderMessage(getCustomerForm());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          TGC.showToast('Order summary copied to clipboard!');
        });
      }
    });
    document.getElementById('clearBasketBtn').addEventListener('click', function () {
      TGC.clearBasket();
      receiptPaper.classList.remove('is-printed');
      if (thankCard) thankCard.hidden = true;
    });

    document.addEventListener('tgc:basket-updated', renderOrderItems);
    renderOrderItems();
  }

  document.addEventListener('DOMContentLoaded', initOrderPage);
})(window);
