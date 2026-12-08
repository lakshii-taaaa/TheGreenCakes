/**
 * THE GREEN CAKES — CONTACT & PICKUP INTERACTIONS
 */
(function (global) {
  'use strict';

  const TGC = (global.TGC = global.TGC || {});

  function initContactPage() {
    const statusBox = document.getElementById('contactOpenSign');
    if (statusBox && TGC.getBakeryOpenStatus) {
      const st = TGC.getBakeryOpenStatus();
      statusBox.classList.add(st.isOpen ? 'is-open' : 'is-closed');
      document.getElementById('contactSignLabel').textContent = st.label;
      document.getElementById('contactSignHours').textContent = TGC.BRAND.hours.display;
    }

    const form = document.getElementById('contactBakeryForm');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('contactName').value.trim();
      const phone = document.getElementById('contactPhone').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const msg = document.getElementById('contactMsg').value.trim();

      if (!name || !phone || !msg) {
        TGC.showToast('Please fill in your Name, Mobile Number, and Message.');
        return;
      }

      const waText =
        'Hello The Green Cakes! 🌸\nInquiry from website Contact page:\n• Name: ' +
        name +
        '\n• Mobile: ' +
        phone +
        (email ? '\n• Email: ' + email : '') +
        '\n• Message: ' +
        msg;

      window.open(TGC.getWhatsAppUrl(waText), '_blank', 'noopener,noreferrer');
      TGC.showToast('Opening WhatsApp with your message for Ananya & Ritu!');
    });

    const mailBtn = document.getElementById('contactEmailFallback');
    if (mailBtn) {
      mailBtn.addEventListener('click', function () {
        const name = document.getElementById('contactName').value.trim();
        const msg = document.getElementById('contactMsg').value.trim();
        const subject = encodeURIComponent('Cake Inquiry from ' + (name || 'Website Visitor'));
        const body = encodeURIComponent(msg || 'Hello The Green Cakes, I would like to inquire about a cake.');
        window.location.href = 'mailto:' + TGC.BRAND.emailPlaceholder + '?subject=' + subject + '&body=' + body;
      });
    }
  }

  document.addEventListener('DOMContentLoaded', initContactPage);
})(window);
