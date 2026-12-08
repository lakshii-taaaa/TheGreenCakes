/**
 * THE GREEN CAKES — CUSTOM CAKE DESIGN STUDIO
 * 10-step interactive customizer, live SVG cake preview, inspo photo upload & WhatsApp quotation
 */
(function (global) {
  'use strict';

  const TGC = (global.TGC = global.TGC || {});

  function initCustomStudio() {
    const root = document.getElementById('customStudioApp');
    if (!root || !TGC.CUSTOM_OPTIONS) return;

    const opts = TGC.CUSTOM_OPTIONS;
    const params = new URLSearchParams(window.location.search);
    const inspoId = params.get('inspo');
    const inspoMatch = (TGC.CUSTOM_SHOWCASE || []).find(function (c) {
      return c.id === inspoId;
    });

    const state = {
      cakeType: inspoMatch ? inspoMatch.suggestedType : opts.cakeTypes[0].id,
      size: opts.sizes[1].id,
      flavour: opts.flavours[0],
      frosting: opts.frostings[0],
      decoration: inspoMatch ? inspoMatch.suggestedDecoration : opts.decorations[0],
      occasion: opts.occasions[0],
      message: inspoMatch ? 'Happy Birthday!' : 'Happy Birthday!',
      pickupDate: '',
      inspoFileName: '',
      inspoDataUrl: inspoMatch ? inspoMatch.image : '',
      inspoFromGallery: inspoMatch ? inspoMatch.title : '',
      customerName: '',
      customerPhone: '',
      notes: ''
    };

    const previewSvgHost = document.getElementById('liveCakePreviewSvg');
    const summaryEl = document.getElementById('customQuotationSummary');
    const inspoThumb = document.getElementById('inspoPreviewWrap');

    function renderLiveCakeSvg() {
      const frostingHex = state.frosting.color || '#FFFDF8';
      const isTwoTier = state.cakeType === 'Two-Tier Showstopper' || state.cakeType === 'Two-Tier Celebration';
      const isBento = state.cakeType === 'Bento Mini Box';
      const isHeartOval = state.cakeType === 'Heart or Oval Vintage';

      const pipedText = (state.message || 'The Green Cakes').slice(0, 26);

      let decoMarkup = '';
      if (state.decoration.indexOf('Floral') !== -1 || state.decoration.indexOf('Roses') !== -1) {
        decoMarkup =
          '<circle cx="105" cy="96" r="8" fill="#D4336A"/><circle cx="119" cy="92" r="7" fill="#F2729C"/>' +
          '<circle cx="132" cy="98" r="6" fill="#1E7A4A"/><circle cx="195" cy="96" r="7" fill="#D4336A"/>';
      } else if (state.decoration.indexOf('Lambeth') !== -1) {
        decoMarkup =
          '<path d="M84 128 Q98 140 112 128 Q126 140 140 128 Q154 140 168 128 Q182 140 196 128 Q210 140 220 128" fill="none" stroke="#D4336A" stroke-width="3" stroke-linecap="round"/>';
      } else if (state.decoration.indexOf('Hand-Painted') !== -1) {
        decoMarkup =
          '<path d="M90 135 Q130 118 165 136 T216 124" fill="none" stroke="#28588E" stroke-width="5" opacity="0.65" stroke-linecap="round"/>' +
          '<circle cx="195" cy="112" r="5" fill="#F2B705"/>';
      } else {
        decoMarkup =
          '<text x="104" y="102" font-size="14">🍒</text><text x="188" y="102" font-size="14">✨</text>';
      }

      const bodyShape = isTwoTier
        ? '<rect x="78" y="138" width="144" height="58" rx="14" fill="' + frostingHex + '" stroke="#2A1C16" stroke-width="2.2"/>' +
          '<rect x="102" y="92" width="96" height="48" rx="12" fill="' + frostingHex + '" stroke="#2A1C16" stroke-width="2.2"/>'
        : isBento
        ? '<rect x="72" y="142" width="156" height="56" rx="20" fill="#FFFDF9" stroke="#C9973B" stroke-width="2"/>' +
          '<rect x="92" y="114" width="116" height="64" rx="18" fill="' + frostingHex + '" stroke="#2A1C16" stroke-width="2.2"/>'
        : isHeartOval
        ? '<ellipse cx="150" cy="158" rx="76" ry="34" fill="' + frostingHex + '" stroke="#2A1C16" stroke-width="2.2"/>' +
          '<ellipse cx="150" cy="126" rx="76" ry="30" fill="' + frostingHex + '" stroke="#2A1C16" stroke-width="2.2"/>'
        : '<rect x="80" y="110" width="140" height="84" rx="18" fill="' + frostingHex + '" stroke="#2A1C16" stroke-width="2.2"/>' +
          '<ellipse cx="150" cy="112" rx="70" ry="18" fill="' + frostingHex + '" stroke="#2A1C16" stroke-width="2"/>';

      previewSvgHost.innerHTML =
        '<svg viewBox="0 0 300 240" width="280" height="225" aria-label="Live custom cake preview">' +
        '  <ellipse cx="150" cy="208" rx="108" ry="14" fill="#FFFDF9" stroke="#2A1C16" stroke-width="2"/>' +
        '  <rect x="136" y="212" width="28" height="16" rx="4" fill="#E8DAC8" stroke="#2A1C16" stroke-width="1.8"/>' +
        bodyShape +
        decoMarkup +
        '  <text x="150" y="' + (isTwoTier ? '168' : '150') + '" text-anchor="middle" font-family="Caveat, cursive" font-size="19" font-weight="700" fill="#B4233C">' +
        TGC.escapeHtml(pipedText) +
        '</text>' +
        '</svg>';
    }

    function renderOptionGroups() {
      const typeHost = document.getElementById('stepCakeType');
      typeHost.innerHTML = opts.cakeTypes
        .map(function (t) {
          return (
            '<button type="button" class="option-tile' +
            (state.cakeType === t.id ? ' is-active' : '') +
            '" data-set-type="' +
            t.id +
            '">' +
            '<strong>' + t.label + '</strong>' +
            '<div style="font-size:0.78rem;color:var(--ink-muted);">' + t.hint + '</div>' +
            '</button>'
          );
        })
        .join('');

      const sizeHost = document.getElementById('stepCakeSize');
      sizeHost.innerHTML = opts.sizes
        .map(function (s) {
          return (
            '<button type="button" class="option-tile' +
            (state.size === s.id ? ' is-active' : '') +
            '" data-set-size="' +
            s.id +
            '">' +
            '<strong>' + s.label + '</strong>' +
            '<div style="font-size:0.78rem;color:var(--ink-muted);">' + s.priceNote + '</div>' +
            '</button>'
          );
        })
        .join('');

      const flavHost = document.getElementById('stepCakeFlavour');
      flavHost.innerHTML = opts.flavours
        .map(function (f) {
          return (
            '<button type="button" class="flavour-chip' +
            (state.flavour === f ? ' is-active' : '') +
            '" data-set-flavour="' +
            f +
            '">' +
            f +
            '</button>'
          );
        })
        .join('');

      const frostHost = document.getElementById('stepCakeFrosting');
      frostHost.innerHTML = opts.frostings
        .map(function (fr) {
          return (
            '<button type="button" class="option-tile' +
            (state.frosting.id === fr.id ? ' is-active' : '') +
            '" data-set-frosting="' +
            fr.id +
            '">' +
            '<span class="frosting-swatch" style="background:' + fr.color + ';"></span>' +
            '<strong>' + fr.label + '</strong>' +
            '</button>'
          );
        })
        .join('');

      const decoHost = document.getElementById('stepCakeDeco');
      decoHost.innerHTML = opts.decorations
        .map(function (d) {
          return (
            '<button type="button" class="flavour-chip' +
            (state.decoration === d ? ' is-active' : '') +
            '" data-set-deco="' +
            d +
            '">' +
            d +
            '</button>'
          );
        })
        .join('');

      const occHost = document.getElementById('stepCakeOccasion');
      occHost.innerHTML = opts.occasions
        .map(function (o) {
          return (
            '<button type="button" class="flavour-chip' +
            (state.occasion === o ? ' is-active' : '') +
            '" data-set-occasion="' +
            o +
            '">' +
            o +
            '</button>'
          );
        })
        .join('');
    }

    function renderSummary() {
      const baseNote =
        state.size === 'Bento'
          ? 'Standard Bento starts at ₹250; final custom quote confirmed by our team.'
          : state.size === '½ kg'
          ? 'Standard ½ kg flavours range ₹350 – ₹550; custom design quote confirmed by our team.'
          : 'Custom size & intricate styling quote confirmed by our team.';

      summaryEl.innerHTML =
        '<div style="display:grid;gap:6px;font-size:0.9rem;">' +
        '<div><strong>Type:</strong> ' + TGC.escapeHtml(state.cakeType) + '</div>' +
        '<div><strong>Size:</strong> ' + TGC.escapeHtml(state.size) + '</div>' +
        '<div><strong>Flavour:</strong> ' + TGC.escapeHtml(state.flavour) + '</div>' +
        '<div><strong>Frosting:</strong> ' + TGC.escapeHtml(state.frosting.label) + '</div>' +
        '<div><strong>Decoration:</strong> ' + TGC.escapeHtml(state.decoration) + '</div>' +
        '<div><strong>Occasion:</strong> ' + TGC.escapeHtml(state.occasion) + '</div>' +
        '<div><strong>Cake Message:</strong> “' + TGC.escapeHtml(state.message || 'None') + '”</div>' +
        '<div><strong>Pickup Date:</strong> ' + TGC.escapeHtml(state.pickupDate || 'Not selected yet') + '</div>' +
        (state.inspoFileName || state.inspoFromGallery
          ? '<div><strong>Inspiration:</strong> ' +
            TGC.escapeHtml(state.inspoFileName || state.inspoFromGallery) +
            '</div>'
          : '') +
        '</div>' +
        '<div style="margin-top:12px;padding:12px;border-radius:12px;background:var(--bg-butter);border:1px dashed var(--caramel);font-size:0.86rem;">' +
        '<strong>Your personalised quotation will be confirmed by our team.</strong><br>' +
        '<span style="color:var(--ink-secondary);">' + baseNote + '</span>' +
        '</div>';

      if (state.inspoDataUrl) {
        inspoThumb.hidden = false;
        inspoThumb.innerHTML =
          '<img src="' +
          state.inspoDataUrl +
          '" alt="Uploaded inspiration preview" style="width:96px;height:96px;border-radius:10px;object-fit:cover;border:2px solid var(--berry);">' +
          '<div style="font-size:0.82rem;color:var(--ink-secondary);">' +
          (state.inspoFileName
            ? '<strong>' + TGC.escapeHtml(state.inspoFileName) + '</strong><br>Please attach this photo manually inside the WhatsApp chat after it opens.'
            : 'Inspired by: <strong>' + TGC.escapeHtml(state.inspoFromGallery) + '</strong>') +
          '</div>';
      } else {
        inspoThumb.hidden = true;
      }
    }

    function buildCustomWhatsAppUrl() {
      const lines = [
        'Hello The Green Cakes! ✨🎂',
        'I designed a 100% eggless Custom Cake in your studio:',
        '',
        '• Cake Type: ' + state.cakeType,
        '• Size: ' + state.size,
        '• Flavour: ' + state.flavour,
        '• Frosting: ' + state.frosting.label,
        '• Decoration Style: ' + state.decoration,
        '• Occasion: ' + state.occasion,
        '• Message on Cake: ' + (state.message || 'None'),
        '• Preferred Pickup Date: ' + (state.pickupDate || 'Flexible'),
        '• Inspiration Reference: ' +
          (state.inspoFileName
            ? state.inspoFileName + ' (I will attach this photo next in chat!)'
            : state.inspoFromGallery || 'None'),
        '',
        '*Customer Details:*',
        '• Name: ' + (state.customerName || 'Not provided'),
        '• Mobile: ' + (state.customerPhone || 'Not provided'),
        state.notes ? '• Extra Notes: ' + state.notes : '',
        '',
        'Please share my personalised quotation & availability. Thank you!'
      ].filter(Boolean);
      return TGC.getWhatsAppUrl(lines.join('\n'));
    }

    root.addEventListener('click', function (e) {
      const t = e.target.closest('[data-set-type]');
      if (t) {
        state.cakeType = t.getAttribute('data-set-type');
        refresh();
        return;
      }
      const s = e.target.closest('[data-set-size]');
      if (s) {
        state.size = s.getAttribute('data-set-size');
        refresh();
        return;
      }
      const f = e.target.closest('[data-set-flavour]');
      if (f) {
        state.flavour = f.getAttribute('data-set-flavour');
        refresh();
        return;
      }
      const fr = e.target.closest('[data-set-frosting]');
      if (fr) {
        const id = fr.getAttribute('data-set-frosting');
        state.frosting = opts.frostings.find(function (x) { return x.id === id; }) || opts.frostings[0];
        refresh();
        return;
      }
      const d = e.target.closest('[data-set-deco]');
      if (d) {
        state.decoration = d.getAttribute('data-set-deco');
        refresh();
        return;
      }
      const o = e.target.closest('[data-set-occasion]');
      if (o) {
        state.occasion = o.getAttribute('data-set-occasion');
        refresh();
      }
    });

    const msgInput = document.getElementById('customCakeMessage');
    if (msgInput) {
      msgInput.value = state.message;
      msgInput.addEventListener('input', function () {
        state.message = msgInput.value;
        renderLiveCakeSvg();
        renderSummary();
      });
    }

    const dateInput = document.getElementById('customPickupDate');
    if (dateInput) {
      dateInput.addEventListener('change', function () {
        state.pickupDate = dateInput.value;
        renderSummary();
      });
    }

    const fileInput = document.getElementById('customInspoUpload');
    if (fileInput) {
      fileInput.addEventListener('change', function () {
        const file = fileInput.files && fileInput.files[0];
        if (!file) return;
        state.inspoFileName = file.name;
        const reader = new FileReader();
        reader.onload = function (ev) {
          state.inspoDataUrl = ev.target.result;
          renderSummary();
        };
        reader.readAsDataURL(file);
      });
    }

    ['customCustName', 'customCustPhone', 'customCustNotes'].forEach(function (id) {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', function () {
        if (id === 'customCustName') state.customerName = el.value;
        if (id === 'customCustPhone') state.customerPhone = el.value;
        if (id === 'customCustNotes') state.notes = el.value;
      });
    });

    function openWaDesign() {
      if (!state.customerName.trim() || !state.customerPhone.trim()) {
        TGC.showToast('Please enter your Name & Mobile Number in Step 10 first.');
        const n = document.getElementById('customCustName');
        if (n) n.focus();
        return;
      }
      window.open(buildCustomWhatsAppUrl(), '_blank', 'noopener,noreferrer');
      TGC.showToast(
        state.inspoFileName
          ? 'Opening WhatsApp! Remember to attach your inspiration photo in chat.'
          : 'Opening WhatsApp with your custom cake design!'
      );
    }

    const sendBtn = document.getElementById('sendDesignWaBtn');
    const quoteBtn = document.getElementById('requestQuoteBtn');
    if (sendBtn) sendBtn.addEventListener('click', openWaDesign);
    if (quoteBtn) quoteBtn.addEventListener('click', openWaDesign);

    function refresh() {
      renderOptionGroups();
      renderLiveCakeSvg();
      renderSummary();
    }

    refresh();
  }

  document.addEventListener('DOMContentLoaded', initCustomStudio);
})(window);
