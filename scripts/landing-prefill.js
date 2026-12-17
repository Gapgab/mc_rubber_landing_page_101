/**
 * MC Rubber (เอ็ม ซี รับเบอร์) — Landing Page Conversion Controller (landing.html)
 * Powers:
 * 1. URL query parameter prefill from index.html (#prefill-banner)
 * 2. Quick Click-to-Quote product cards ([data-quick-quote])
 * 3. 1-Click Copy LINE ID ([data-copy-line]) + Toast (#toast)
 * 4. Scroll-triggered Sticky Floating CTA Bar (#sticky-cta)
 * 5. Smooth anchor scrolling (accounting for #lp-header)
 * Preserves landing.html's original EmailJS submit handler 100% untouched.
 */
(function () {
  'use strict';

  var DEFAULT_LINE_ID = '@610leywa';

  var PRODUCT_ALIASES = {
    'hose': 'ท่อยาง',
    'ท่อยาง (rubber hose)': 'ท่อยาง',
    'door-seal': 'ซีลยางประตู',
    'ยางซีลประตู (door seal)': 'ซีลยางประตู',
    'ยางซีลประตู': 'ซีลยางประตู',
    'ยางขอบประตู': 'ซีลยางประตู',
    'oring': 'โอริง',
    'โอริง (o-ring)': 'โอริง',
    'rubber-sheet': 'แผ่นยาง',
    'แผ่นยาง (rubber sheet)': 'แผ่นยาง',
    'rubber-parts': 'ลูกยาง',
    'molded-rubber': 'ลูกยาง',
    'ลูกยาง': 'ลูกยาง',
    'fitting': 'ข้อต่อลม & ฟิตติ้ง',
    'ข้อต่อลม (pneumatic fitting)': 'ข้อต่อลม & ฟิตติ้ง',
    'ข้อต่อลม': 'ข้อต่อลม & ฟิตติ้ง',
    'conveyor': 'สายพาน',
    'สายพานลำเลียง (conveyor belt)': 'สายพาน',
    'สายพานลำเลียง': 'สายพาน',
    'other': 'อื่นๆ',
    'อื่นๆ': 'อื่นๆ'
  };

  var prefersReducedMotion = false;
  try {
    prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (_) {
    prefersReducedMotion = false;
  }

  /* ─── UTILITIES ─── */

  var toastTimer = null;
  function showToast(message) {
    var toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 3200);
  }

  function copyTextToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).catch(function () {
        return fallbackCopyText(text);
      });
    }
    return Promise.resolve(fallbackCopyText(text));
  }

  function fallbackCopyText(text) {
    try {
      var textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      textarea.style.top = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch (_) {
      return false;
    }
  }

  function selectMatchingProduct(selectEl, target) {
    if (!selectEl || !target) return '';
    var raw = String(target).trim();
    if (!raw) return '';

    var candidates = [raw];
    var lowerRaw = raw.toLowerCase();
    if (PRODUCT_ALIASES[lowerRaw]) {
      candidates.unshift(PRODUCT_ALIASES[lowerRaw]);
    }

    var options = Array.prototype.slice.call(selectEl.options || []);
    var c, i, opt, val, txt;

    for (c = 0; c < candidates.length; c++) {
      var needle = candidates[c].toLowerCase();
      for (i = 0; i < options.length; i++) {
        opt = options[i];
        val = (opt.value || '').trim().toLowerCase();
        txt = (opt.textContent || '').trim().toLowerCase();
        if ((val && val === needle) || (txt && txt === needle)) {
          selectEl.selectedIndex = i;
          return (opt.textContent || opt.value || '').trim();
        }
      }
    }

    for (c = 0; c < candidates.length; c++) {
      var part = candidates[c].toLowerCase();
      for (i = 0; i < options.length; i++) {
        opt = options[i];
        txt = (opt.textContent || '').trim().toLowerCase();
        if (txt && (txt.indexOf(part) !== -1 || part.indexOf(txt) !== -1)) {
          selectEl.selectedIndex = i;
          return (opt.textContent || opt.value || '').trim();
        }
      }
    }

    return '';
  }

  function smoothScrollToElement(el) {
    if (!el) return;
    var header = document.getElementById('lp-header') || document.querySelector('header, nav');
    var offset = header ? header.offsetHeight + 14 : 74;
    var rect = el.getBoundingClientRect();
    var targetY = Math.max(0, window.pageYOffset + rect.top - offset);
    window.scrollTo({
      top: targetY,
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  }

  /* ─── 1. URL QUERY PREFILL (#prefill-banner) ─── */

  function initUrlPrefill() {
    var form = document.getElementById('quotationForm');
    if (!form) return;

    var params;
    try {
      params = new URLSearchParams(window.location.search || '');
    } catch (_) {
      return;
    }

    var productParam = (params.get('product') || '').trim();
    var materialParam = (params.get('material') || '').trim();
    var quantityParam = (params.get('quantity') || '').trim();
    var customerTypeParam = (params.get('customer_type') || '').trim();
    var noteParam = (params.get('note') || params.get('details') || '').trim();
    var taxParam = (params.get('tax') || '').trim().toLowerCase();
    var wantsTax = taxParam === '1' || taxParam === 'true';

    if (!productParam && !materialParam && !quantityParam && !customerTypeParam && !noteParam && !wantsTax) {
      return;
    }

    var productEl = document.getElementById('q_product');
    var quantityEl = document.getElementById('q_quantity');
    var noteEl = document.getElementById('q_note');
    var nameEl = document.getElementById('q_name');
    var bannerEl = document.getElementById('prefill-banner');
    var summaryEl = document.getElementById('prefill-summary');
    var clearBtn = document.getElementById('prefill-clear-btn');
    var quotationSection = document.getElementById('quotation');

    var matchedProductLabel = '';
    if (productEl && productParam) {
      matchedProductLabel = selectMatchingProduct(productEl, productParam);
      if (matchedProductLabel) {
        try { productEl.dispatchEvent(new Event('change', { bubbles: true })); } catch (_) {}
      }
    }

    if (quantityEl && quantityParam) {
      quantityEl.value = quantityParam;
    }

    var noteLines = [];
    var noteLower = noteParam.toLowerCase();

    if (customerTypeParam && noteLower.indexOf(customerTypeParam.toLowerCase()) === -1) {
      noteLines.push('กลุ่มลูกค้า: ' + customerTypeParam);
    }
    if (materialParam && noteLower.indexOf(materialParam.toLowerCase()) === -1) {
      noteLines.push('วัสดุที่สนใจ: ' + materialParam);
    }
    if (wantsTax && noteParam.indexOf('ใบกำกับภาษี') === -1) {
      noteLines.push('เอกสาร: ต้องการใบเสนอราคาอย่างเป็นทางการ / ใบกำกับภาษี');
    }
    if (noteParam) {
      noteLines.push(noteParam);
    }

    if (noteEl && noteLines.length > 0) {
      noteEl.value = noteLines.join('\n');
    }

    var summaryParts = [];
    if (matchedProductLabel || productParam) {
      summaryParts.push('หมวดสินค้า: ' + (matchedProductLabel || productParam));
    }
    if (quantityParam) {
      summaryParts.push('จำนวน: ' + quantityParam);
    }
    if (materialParam) {
      summaryParts.push('วัสดุ: ' + materialParam);
    }
    if (customerTypeParam) {
      summaryParts.push('กลุ่ม: ' + customerTypeParam);
    }
    if (wantsTax) {
      summaryParts.push('ขอใบกำกับภาษี');
    }

    if (summaryEl) {
      summaryEl.textContent = summaryParts.length
        ? 'นำข้อมูลรายการสินค้ามาเติมให้แล้ว — ' + summaryParts.join(' · ')
        : 'นำรายละเอียดที่เลือกมาเติมในฟอร์มให้แล้ว';
    }

    function hideBanner() {
      if (!bannerEl) return;
      bannerEl.classList.remove('is-visible');
      bannerEl.hidden = true;
    }

    if (bannerEl) {
      bannerEl.hidden = false;
      bannerEl.classList.add('is-visible');
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', function (e) {
        e.preventDefault();
        if (productEl) productEl.selectedIndex = 0;
        if (quantityEl) quantityEl.value = '';
        if (noteEl) noteEl.value = '';
        hideBanner();
        if (window.history && typeof window.history.replaceState === 'function') {
          try {
            window.history.replaceState(null, '', window.location.pathname + '#quotation');
          } catch (_) {}
        }
        showToast('ล้างข้อมูลที่เติมไว้เรียบร้อยแล้ว');
      });
    }

    form.addEventListener('reset', function () {
      hideBanner();
    });

    window.setTimeout(function () {
      if (quotationSection) smoothScrollToElement(quotationSection);
      if (nameEl && !nameEl.value.trim()) {
        try { nameEl.focus({ preventScroll: true }); } catch (_) {}
      }
    }, 80);
  }

  /* ─── 2. QUICK CLICK-TO-QUOTE CARDS ([data-quick-quote]) ─── */

  var highlightTimer = null;

  function initQuickQuoteCards() {
    document.addEventListener('click', function (e) {
      var card = e.target.closest('[data-quick-quote]');
      if (!card) return;
      e.preventDefault();

      var productValue = card.getAttribute('data-quick-quote') || '';
      var productEl = document.getElementById('q_product');
      var nameEl = document.getElementById('q_name');
      var quantityEl = document.getElementById('q_quantity');
      var quotationSection = document.getElementById('quotation');

      var matchedLabel = productValue;
      if (productEl && productValue) {
        var matched = selectMatchingProduct(productEl, productValue);
        if (matched) {
          matchedLabel = matched;
          try { productEl.dispatchEvent(new Event('change', { bubbles: true })); } catch (_) {}
        }
        productEl.classList.remove('is-highlighted');
        // Force reflow so repeat clicks re-trigger highlight animation
        void productEl.offsetWidth;
        productEl.classList.add('is-highlighted');
        if (highlightTimer) window.clearTimeout(highlightTimer);
        highlightTimer = window.setTimeout(function () {
          productEl.classList.remove('is-highlighted');
        }, 2200);
      }

      if (quotationSection) {
        smoothScrollToElement(quotationSection);
      }

      var focusTarget = (nameEl && !nameEl.value.trim()) ? nameEl : (quantityEl || productEl);
      if (focusTarget) {
        window.setTimeout(function () {
          try { focusTarget.focus({ preventScroll: true }); } catch (_) {}
        }, prefersReducedMotion ? 20 : 420);
      }

      showToast('เลือกหมวด "' + matchedLabel + '" ในฟอร์มขอใบเสนอราคาแล้ว');
    });
  }

  /* ─── 3. 1-CLICK COPY LINE ID ([data-copy-line]) ─── */

  function initCopyLineId() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-copy-line]');
      if (!btn) return;
      e.preventDefault();
      var lineId = btn.getAttribute('data-copy-line') || DEFAULT_LINE_ID;
      copyTextToClipboard(lineId).then(function () {
        showToast('คัดลอก LINE ID ' + lineId + ' แล้ว — เปิด LINE ส่งรูปหรือสอบถามได้เลย');
      });
    });
  }

  /* ─── 4. SCROLL-TRIGGERED STICKY FLOATING CTA BAR (#sticky-cta) ─── */

  function initStickyCta() {
    var stickyBar = document.getElementById('sticky-cta');
    if (!stickyBar) return;

    var hero = document.getElementById('top');

    function updateVisibility() {
      var pastHero = false;
      if (hero) {
        var rect = hero.getBoundingClientRect();
        pastHero = rect.bottom <= 80;
      } else {
        pastHero = window.scrollY > 360;
      }
      stickyBar.classList.toggle('is-visible', pastHero);
      stickyBar.setAttribute('aria-hidden', pastHero ? 'false' : 'true');
    }

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility, { passive: true });
  }

  /* ─── 5. SMOOTH SCROLL FOR INTERNAL ANCHORS ─── */

  function initSmoothAnchors() {
    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (!link) return;
      var href = link.getAttribute('href');
      if (!href || href === '#') return;
      var target = document.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      smoothScrollToElement(target);
      if (window.history && typeof window.history.replaceState === 'function') {
        try { window.history.replaceState(null, '', href); } catch (_) {}
      }
    });
  }

  /* ─── BOOTSTRAP ─── */

  function boot() {
    initUrlPrefill();
    initQuickQuoteCards();
    initCopyLineId();
    initStickyCta();
    initSmoothAnchors();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
