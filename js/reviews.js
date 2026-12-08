/**
 * THE GREEN CAKES — LOVE LETTER ARCHIVE (GENUINE CUSTOMER REVIEWS)
 */
(function (global) {
  'use strict';

  const TGC = (global.TGC = global.TGC || {});

  function initReviewsArchive() {
    const grid = document.getElementById('envelopesGrid');
    const readerHost = document.getElementById('openedLetterStage');
    if (!grid || !TGC.REVIEWS) return;

    let activeFilter = 'all';
    let currentIndex = 0;
    let viewMode = 'letter'; // 'letter' | 'postcard'

    function filteredReviews() {
      if (activeFilter === 'all') return TGC.REVIEWS;
      return TGC.REVIEWS.filter(function (r) {
        return r.category === activeFilter;
      });
    }

    function renderEnvelopes() {
      const list = filteredReviews();
      grid.innerHTML = list
        .map(function (rev, idx) {
          const isSelected = idx === currentIndex;
          return (
            '<button type="button" class="envelope-card" data-open-letter="' +
            idx +
            '" style="' +
            (isSelected ? 'border-color:var(--berry);box-shadow:var(--shadow-card);' : '') +
            '">' +
            '  <div class="envelope-flap">' +
            '    <span class="handwritten" style="font-size:1.15rem;">' + rev.marginNote + '</span>' +
            '    <span class="postage-stamp">' + rev.stampText + '</span>' +
            '  </div>' +
            '  <span class="eyebrow">' + rev.badge + '</span>' +
            '  <h3 style="font-size:1.45rem;margin:6px 0;">' + rev.customerName + '</h3>' +
            '  <p style="font-size:0.9rem;color:var(--ink-secondary);margin:0 0 12px;">“' + TGC.escapeHtml(rev.preview) + '”</p>' +
            '  <span style="font-size:0.8rem;font-weight:700;color:var(--berry);">Open Letter 💌 →</span>' +
            '</button>'
          );
        })
        .join('');
    }

    function renderReader(shouldScroll) {
      const list = filteredReviews();
      if (!list.length) return;
      if (currentIndex >= list.length) currentIndex = 0;
      const rev = list[currentIndex];

      const quotesHtml = rev.verbatimQuotes
        .map(function (q) {
          return (
            '<blockquote style="margin:0 0 12px;padding:12px 16px;border-left:3px solid var(--berry);background:var(--bg-ivory);border-radius:0 12px 12px 0;white-space:pre-line;">' +
            '“' + TGC.escapeHtml(q) + '”' +
            '</blockquote>'
          );
        })
        .join('');

      readerHost.hidden = false;
      readerHost.innerHTML =
        '<div class="letter-sheet' + (viewMode === 'postcard' ? ' is-postcard' : '') + '">' +
        '  <div>' +
        '    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:16px;">' +
        '      <span class="pill-tag pill-tag--green">' + rev.badge + ' · ' + rev.dateLabel + '</span>' +
        '      <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        '        <button type="button" class="btn btn--outline btn--sm" data-toggle-view="letter">' + (viewMode === 'letter' ? '● ' : '') + 'Letter View</button>' +
        '        <button type="button" class="btn btn--outline btn--sm" data-toggle-view="postcard">' + (viewMode === 'postcard' ? '● ' : '') + 'Postcard View</button>' +
        '        <button type="button" class="btn btn--outline btn--sm" id="foldLetterBtn">Fold & Close ✕</button>' +
        '      </div>' +
        '    </div>' +
        '    <h2 style="font-size:2.1rem;margin-bottom:4px;">Dear The Green Cakes,</h2>' +
        '    <p class="handwritten" style="margin:0 0 16px;">From ' + rev.customerName + (rev.ratingLabel ? ' · ' + rev.ratingLabel : '') + '</p>' +
        quotesHtml +
        '    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-top:18px;padding-top:14px;border-top:1px dashed var(--border-strong);">' +
        '      <span class="handwritten" style="color:var(--green-pure);">With gratitude, Ritu & Ananya 💚</span>' +
        '      <div style="display:flex;gap:8px;">' +
        '        <button type="button" class="btn btn--outline btn--sm" id="prevLetterBtn">← Previous</button>' +
        '        <button type="button" class="btn btn--primary btn--sm" id="nextLetterBtn">Next Letter →</button>' +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        (viewMode === 'postcard'
          ? '<div style="display:flex;flex-direction:column;gap:12px;">' +
            '  <img src="' + rev.cakeImage + '" alt="Cake order memory" style="width:100%;max-height:260px;object-fit:cover;border-radius:12px;border:3px solid var(--bg-butter);">' +
            '  <button type="button" class="btn btn--outline btn--sm" data-view-screenshot="' + rev.screenshot + '" data-shot-name="' + rev.customerName + '">View Original WhatsApp Screenshot 📱</button>' +
            '</div>'
          : '<div style="margin-top:14px;">' +
            '  <button type="button" class="btn btn--outline btn--sm" data-view-screenshot="' + rev.screenshot + '" data-shot-name="' + rev.customerName + '">View Original WhatsApp Screenshot 📱</button>' +
            '</div>') +
        '</div>';

      if (shouldScroll) {
        readerHost.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }

    grid.addEventListener('click', function (e) {
      const card = e.target.closest('[data-open-letter]');
      if (!card) return;
      currentIndex = parseInt(card.getAttribute('data-open-letter'), 10);
      renderEnvelopes();
      renderReader(true);
    });

    readerHost.addEventListener('click', function (e) {
      const list = filteredReviews();
      if (e.target.id === 'prevLetterBtn') {
        currentIndex = (currentIndex - 1 + list.length) % list.length;
        renderEnvelopes();
        renderReader(false);
        return;
      }
      if (e.target.id === 'nextLetterBtn') {
        currentIndex = (currentIndex + 1) % list.length;
        renderEnvelopes();
        renderReader(false);
        return;
      }
      if (e.target.id === 'foldLetterBtn') {
        readerHost.hidden = true;
        return;
      }
      const viewBtn = e.target.closest('[data-toggle-view]');
      if (viewBtn) {
        viewMode = viewBtn.getAttribute('data-toggle-view');
        renderReader(false);
        return;
      }
      const shotBtn = e.target.closest('[data-view-screenshot]');
      if (shotBtn) {
        const modal = document.getElementById('screenshotModal');
        const img = document.getElementById('screenshotModalImg');
        const cap = document.getElementById('screenshotModalCap');
        if (modal && img) {
          img.src = shotBtn.getAttribute('data-view-screenshot');
          cap.textContent = 'Original WhatsApp feedback screenshot — ' + shotBtn.getAttribute('data-shot-name');
          modal.classList.add('is-open');
        }
      }
    });

    document.querySelectorAll('[data-rev-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('[data-rev-filter]').forEach(function (b) {
          b.classList.remove('is-active');
        });
        btn.classList.add('is-active');
        activeFilter = btn.getAttribute('data-rev-filter');
        currentIndex = 0;
        renderEnvelopes();
        renderReader(false);
      });
    });

    const shotClose = document.getElementById('closeScreenshotModal');
    const shotModal = document.getElementById('screenshotModal');
    if (shotClose && shotModal) {
      shotClose.addEventListener('click', function () {
        shotModal.classList.remove('is-open');
      });
      shotModal.addEventListener('click', function (e) {
        if (e.target === shotModal) shotModal.classList.remove('is-open');
      });
    }

    // Moderated review submission via WhatsApp
    const form = document.getElementById('submitReviewForm');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('revCustName').value.trim();
        const cake = document.getElementById('revCakeOrdered').value.trim();
        const msg = document.getElementById('revCustNote').value.trim();
        if (!name || !msg) {
          TGC.showToast('Please enter your name and love note.');
          return;
        }
        const text =
          'Hello The Green Cakes! 💌\nHere is my review for moderation:\n• Name: ' +
          name +
          '\n• Cake Ordered: ' +
          (cake || 'Not specified') +
          '\n• Review: ' +
          msg;
        window.open(TGC.getWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
        TGC.showToast('Opening WhatsApp! Reviews are verified by our team before publishing.');
      });
    }

    renderEnvelopes();
    renderReader(false);
  }

  document.addEventListener('DOMContentLoaded', initReviewsArchive);
})(window);
