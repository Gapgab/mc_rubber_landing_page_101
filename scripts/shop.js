/**
 * MC Rubber Shop — Amazon Browse + Shopee Marketplace Storefront Engine (shop.html)
 * Vanilla ES6+, zero external build dependencies, defensive DOM checks.
 */
(function () {
  'use strict';

  var SHOP = window.MCRubberShopData || {};
  var CFG = SHOP.config || {
    lineId: '@610leywa',
    lineUrl: 'https://lin.ee/ODkqSsG',
    phone: '02-9700-613',
    shopeeUrl: 'https://shopee.co.th/gapgab?categoryId=100636&entryPoint=ShopByPDP&itemId=57170034542',
    lazadaUrl: 'https://www.lazada.co.th/shop/nbg-corporate/?spm=a2o4m.pdp_revamp.seller.1.75f82230OE9Nxb&itemId=16340491312&channelSource=pdp'
  };
  var SKUS = Array.isArray(SHOP.skus) ? SHOP.skus : [];
  var CAT_LABELS = SHOP.categoryLabels || {};
  var PILLAR_LABELS = SHOP.pillarLabels || {};
  var PRICE_LABELS = SHOP.priceLabels || {};

  var CART_STORAGE_KEY = 'mc_rubber_shop_cart_v1';

  var prefersReducedMotion = false;
  try {
    prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (_) {
    prefersReducedMotion = false;
  }

  /* ─── STATE ─── */

  var state = {
    search: '',
    sort: 'popular',
    facets: {
      category: [],
      pillar: [],
      material: [],
      standard: [],
      brand: [],
      price: []
    },
    cart: loadCart(),
    pdp: {
      skuId: null,
      variantIdx: 0,
      qty: 1
    }
  };

  /* ─── UTILITIES ─── */

  function escapeHtml(str) {
    if (str == null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatBaht(num) {
    var n = Number(num) || 0;
    return '฿' + n.toLocaleString('th-TH');
  }

  function getSkuById(id) {
    for (var i = 0; i < SKUS.length; i++) {
      if (SKUS[i].id === id) return SKUS[i];
    }
    return null;
  }

  function getDisplayPrice(sku) {
    if (!sku) return 0;
    if (sku.variants && sku.variants.length) {
      return Math.min.apply(null, sku.variants.map(function (v) { return Number(v.price) || 0; }));
    }
    return Number(sku.price) || 0;
  }

  function getPriceBucket(price) {
    if (price < 100) return 'under-100';
    if (price <= 500) return '100-500';
    return 'over-500';
  }

  var toastTimer = null;
  function showToast(message) {
    var toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    if (toastTimer) window.clearTimeout(toastTimer);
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
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (_) {
      return false;
    }
  }

  function smoothScrollTo(el) {
    if (!el) return;
    var header = document.getElementById('shop-header');
    var offset = header ? header.offsetHeight + 14 : 80;
    var rect = el.getBoundingClientRect();
    var targetY = Math.max(0, window.pageYOffset + rect.top - offset);
    window.scrollTo({
      top: targetY,
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  }

  function updateBodyLock() {
    var pdp = document.getElementById('pdp-modal');
    var cart = document.getElementById('cart-drawer');
    var filters = document.getElementById('filter-sidebar');
    var locked = Boolean(
      (pdp && pdp.classList.contains('is-open')) ||
      (cart && cart.classList.contains('is-open')) ||
      (filters && filters.classList.contains('is-open'))
    );
    document.body.classList.toggle('modal-open', locked);
    document.body.style.overflow = locked ? 'hidden' : '';
  }

  /* ─── CART PERSISTENCE ─── */

  function loadCart() {
    try {
      var raw = window.localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(function (item) {
        return item && item.skuId && getSkuById(item.skuId) && item.qty > 0;
      });
    } catch (_) {
      return [];
    }
  }

  function saveCart() {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
    } catch (_) {}
  }

  /* ─── FILTERING & SORTING ENGINE ─── */

  function matchesSearch(sku, query) {
    if (!query) return true;
    var haystack = [
      sku.title,
      sku.sku,
      sku.brand,
      sku.material,
      (sku.standards || []).join(' '),
      (sku.pillars || []).map(function (p) { return PILLAR_LABELS[p] || p; }).join(' '),
      CAT_LABELS[sku.category] || sku.category,
      sku.sizeRange || '',
      sku.keywords || ''
    ].join(' ').toLowerCase();

    var terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    for (var i = 0; i < terms.length; i++) {
      if (haystack.indexOf(terms[i]) === -1) return false;
    }
    return true;
  }

  function matchesFacet(sku, facetKey, selectedValues) {
    if (!selectedValues || !selectedValues.length) return true;
    if (facetKey === 'category') {
      return selectedValues.indexOf(sku.category) !== -1;
    }
    if (facetKey === 'pillar') {
      return (sku.pillars || []).some(function (p) { return selectedValues.indexOf(p) !== -1; });
    }
    if (facetKey === 'material') {
      return selectedValues.indexOf(sku.material) !== -1;
    }
    if (facetKey === 'standard') {
      return (sku.standards || []).some(function (s) { return selectedValues.indexOf(s) !== -1; });
    }
    if (facetKey === 'brand') {
      return selectedValues.indexOf(sku.brand) !== -1;
    }
    if (facetKey === 'price') {
      var bucket = getPriceBucket(getDisplayPrice(sku));
      return selectedValues.indexOf(bucket) !== -1;
    }
    return true;
  }

  function filterSkus(excludeFacetKey) {
    var q = state.search.trim();
    return SKUS.filter(function (sku) {
      if (!matchesSearch(sku, q)) return false;
      var keys = Object.keys(state.facets);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        if (k === excludeFacetKey) continue;
        if (!matchesFacet(sku, k, state.facets[k])) return false;
      }
      return true;
    });
  }

  function sortSkus(list) {
    var arr = list.slice();
    if (state.sort === 'bestseller') {
      arr.sort(function (a, b) { return (b.salesRank || 0) - (a.salesRank || 0); });
    } else if (state.sort === 'price-asc') {
      arr.sort(function (a, b) { return getDisplayPrice(a) - getDisplayPrice(b); });
    } else if (state.sort === 'price-desc') {
      arr.sort(function (a, b) { return getDisplayPrice(b) - getDisplayPrice(a); });
    } else {
      arr.sort(function (a, b) { return (b.popularity || 0) - (a.popularity || 0); });
    }
    return arr;
  }

  /* ─── UI SYNC & RENDERING ─── */

  function syncFilterControls() {
    // Sync checkboxes
    var checkboxes = document.querySelectorAll('input[type="checkbox"][data-facet]');
    Array.prototype.forEach.call(checkboxes, function (cb) {
      var facet = cb.getAttribute('data-facet');
      var val = cb.value;
      var list = state.facets[facet] || [];
      cb.checked = list.indexOf(val) !== -1;
    });

    // Sync category rail tiles
    var activeSingleCat = state.facets.category.length === 1 ? state.facets.category[0] : (state.facets.category.length === 0 ? 'all' : '');
    var tiles = document.querySelectorAll('#category-rail .cat-tile[data-cat-tile]');
    Array.prototype.forEach.call(tiles, function (tile) {
      var key = tile.getAttribute('data-cat-tile');
      var isActive = key === activeSingleCat;
      tile.classList.toggle('is-active', isActive);
      tile.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    // Sync header search category select
    var searchCat = document.getElementById('search-category');
    if (searchCat) {
      searchCat.value = state.facets.category.length === 1 ? state.facets.category[0] : 'all';
    }

    // Sync search clear button
    var clearBtn = document.getElementById('shop-search-clear');
    if (clearBtn) {
      clearBtn.hidden = !state.search.trim();
    }

    // Sync sort buttons
    var sortBtns = document.querySelectorAll('.sort-btn[data-sort]');
    Array.prototype.forEach.call(sortBtns, function (btn) {
      var isActive = btn.getAttribute('data-sort') === state.sort;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  }

  function updateFacetCounts() {
    // Category tile static counts
    var catCounts = { all: SKUS.length };
    SKUS.forEach(function (sku) {
      catCounts[sku.category] = (catCounts[sku.category] || 0) + 1;
    });
    var tileCountEls = document.querySelectorAll('[data-cat-count]');
    Array.prototype.forEach.call(tileCountEls, function (el) {
      var k = el.getAttribute('data-cat-count');
      el.textContent = (catCounts[k] || 0) + ' รายการ';
    });

    // Contextual sidebar facet counts
    var facetCountEls = document.querySelectorAll('[data-facet-count]');
    var cache = {};
    Array.prototype.forEach.call(facetCountEls, function (el) {
      var spec = el.getAttribute('data-facet-count') || '';
      var idx = spec.indexOf(':');
      if (idx === -1) return;
      var facetKey = spec.slice(0, idx);
      var val = spec.slice(idx + 1);
      if (!cache[facetKey]) {
        cache[facetKey] = filterSkus(facetKey);
      }
      var count = cache[facetKey].filter(function (sku) {
        return matchesFacet(sku, facetKey, [val]);
      }).length;
      el.textContent = String(count);
    });
  }

  function renderActiveFilterChips() {
    var bar = document.getElementById('active-filters');
    var mobileBadge = document.getElementById('active-filter-count');
    var chips = [];

    if (state.search.trim()) {
      chips.push({
        type: 'search',
        value: state.search.trim(),
        label: 'คำค้น: "' + state.search.trim() + '"'
      });
    }

    var facetLabels = {
      category: function (v) { return CAT_LABELS[v] || v; },
      pillar: function (v) { return PILLAR_LABELS[v] || v; },
      material: function (v) { return 'วัสดุ: ' + v; },
      standard: function (v) { return 'มาตรฐาน: ' + v; },
      brand: function (v) { return 'แบรนด์: ' + v; },
      price: function (v) { return PRICE_LABELS[v] || v; }
    };

    Object.keys(state.facets).forEach(function (key) {
      (state.facets[key] || []).forEach(function (val) {
        chips.push({
          type: key,
          value: val,
          label: facetLabels[key] ? facetLabels[key](val) : val
        });
      });
    });

    var facetCountOnly = chips.filter(function (c) { return c.type !== 'search'; }).length;
    if (mobileBadge) {
      mobileBadge.textContent = String(facetCountOnly);
      mobileBadge.hidden = facetCountOnly === 0;
    }

    if (!bar) return;
    if (!chips.length) {
      bar.hidden = true;
      bar.innerHTML = '';
      return;
    }

    bar.hidden = false;
    bar.innerHTML =
      chips.map(function (c) {
        return (
          '<button type="button" class="active-chip" data-remove-filter="' + escapeHtml(c.type) + '" data-remove-value="' + escapeHtml(c.value) + '">' +
            '<span>' + escapeHtml(c.label) + '</span>' +
            '<span class="active-chip__x" aria-hidden="true">&times;</span>' +
          '</button>'
        );
      }).join('') +
      '<button type="button" class="active-filters__clear" id="clear-active-filters">ล้างทั้งหมด</button>';
  }

  function renderCatalog() {
    syncFilterControls();
    updateFacetCounts();
    renderActiveFilterChips();

    var filtered = sortSkus(filterSkus(null));
    var grid = document.getElementById('shop-grid');
    var empty = document.getElementById('shop-empty');
    var resultCount = document.getElementById('shop-result-count');

    if (resultCount) {
      resultCount.textContent = 'แสดง ' + filtered.length + ' จาก ' + SKUS.length + ' รายการ';
    }

    if (!grid) return;

    if (!filtered.length) {
      grid.innerHTML = '';
      if (empty) empty.hidden = false;
      return;
    }

    if (empty) empty.hidden = true;

    grid.innerHTML = filtered.map(function (sku) {
      var badgeHtml = sku.badge
        ? '<span class="sku-badge sku-badge--' + escapeHtml(sku.badge.tone || 'hot') + '">' + escapeHtml(sku.badge.text) + '</span>'
        : '';
      var stdText = (sku.standards || []).slice(0, 2).join(' / ');
      var minPrice = getDisplayPrice(sku);

      return (
        '<article class="sku-card" data-sku-id="' + escapeHtml(sku.id) + '">' +
          '<div class="sku-card__media" data-open-pdp="' + escapeHtml(sku.id) + '" role="button" tabindex="0" aria-label="ดูรายละเอียด ' + escapeHtml(sku.title) + '">' +
            badgeHtml +
            '<img src="' + escapeHtml(sku.image) + '" alt="' + escapeHtml(sku.title) + '" width="260" height="260" loading="lazy">' +
          '</div>' +
          '<div class="sku-card__body">' +
            '<div class="sku-card__meta">' +
              '<span class="sku-brand">' + escapeHtml(sku.brand) + '</span>' +
              '<span class="sku-code">' + escapeHtml(sku.sku) + '</span>' +
            '</div>' +
            '<h3 class="sku-card__title" data-open-pdp="' + escapeHtml(sku.id) + '" role="button" tabindex="0">' + escapeHtml(sku.title) + '</h3>' +
            '<div class="sku-card__specs">' +
              '<span class="sku-spec-pill">' + escapeHtml(sku.material) + '</span>' +
              (stdText ? '<span class="sku-spec-pill">' + escapeHtml(stdText) + '</span>' : '') +
              (sku.sizeRange ? '<span class="sku-spec-pill">' + escapeHtml(sku.sizeRange) + '</span>' : '') +
            '</div>' +
            '<div class="sku-card__price-row">' +
              '<div class="sku-price-line">' +
                '<span class="sku-price">' + escapeHtml(formatBaht(minPrice)) + '</span>' +
                '<span class="sku-unit">/ ' + escapeHtml(sku.unit) + '</span>' +
              '</div>' +
              '<span class="sku-price-note">ราคาอ้างอิงเบื้องต้น</span>' +
            '</div>' +
            '<div class="sku-card__actions">' +
              '<button type="button" class="shop-btn shop-btn--primary shop-btn--sm" data-add-cart="' + escapeHtml(sku.id) + '">+ ใส่ตะกร้า</button>' +
              '<button type="button" class="shop-btn shop-btn--outline shop-btn--sm" data-open-pdp="' + escapeHtml(sku.id) + '">ดูสเปก / ขนาด</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  function resetAllFilters() {
    state.search = '';
    Object.keys(state.facets).forEach(function (k) {
      state.facets[k] = [];
    });
    var searchInput = document.getElementById('shop-search-input');
    if (searchInput) searchInput.value = '';
    renderCatalog();
  }

  /* ─── PDP MODAL (#pdp-modal) ─── */

  var lastPdpTrigger = null;

  function renderPdpModal(sku) {
    var content = document.getElementById('pdp-content');
    if (!content || !sku) return;

    var variants = sku.variants && sku.variants.length
      ? sku.variants
      : [{ code: sku.sku, label: sku.sizeRange || 'ขนาดมาตรฐาน', price: sku.price }];
    var vIdx = Math.min(state.pdp.variantIdx, variants.length - 1);
    var activeVar = variants[vIdx];

    var variantBtnsHtml = variants.map(function (v, idx) {
      var selected = idx === vIdx;
      return (
        '<button type="button" class="variant-chip' + (selected ? ' is-selected' : '') + '" ' +
          'data-variant-idx="' + idx + '" aria-pressed="' + (selected ? 'true' : 'false') + '">' +
          escapeHtml(v.label) +
        '</button>'
      );
    }).join('');

    var badgeHtml = sku.badge
      ? '<span class="sku-badge sku-badge--' + escapeHtml(sku.badge.tone || 'hot') + '">' + escapeHtml(sku.badge.text) + '</span>'
      : '';

    var specs = sku.specs || {};
    var pillarNames = (sku.pillars || []).map(function (p) { return PILLAR_LABELS[p] || p; }).join(', ');

    content.innerHTML =
      '<div class="pdp-layout">' +
        '<div class="pdp-gallery">' +
          '<div class="pdp-img-box">' +
            '<img src="' + escapeHtml(sku.image) + '" alt="' + escapeHtml(sku.title) + '">' +
          '</div>' +
          '<div class="pdp-gallery__badges">' +
            badgeHtml +
            '<span class="sku-spec-pill">เช็กสเปก ID/OD ฟรีทาง LINE ' + escapeHtml(CFG.lineId) + '</span>' +
            '<span class="sku-spec-pill">ออกใบเสนอราคา / ใบกำกับภาษีได้</span>' +
          '</div>' +
        '</div>' +
        '<div class="pdp-info">' +
          '<div class="pdp-meta-row">' +
            '<span class="sku-brand">' + escapeHtml(sku.brand) + '</span>' +
            '<span class="sku-code" id="pdp-sku-code">SKU: ' + escapeHtml(activeVar.code || sku.sku) + '</span>' +
            '<span class="sku-spec-pill">' + escapeHtml(CAT_LABELS[sku.category] || sku.category) + '</span>' +
          '</div>' +
          '<h2 class="pdp-title" id="pdp-title">' + escapeHtml(sku.title) + '</h2>' +
          '<div class="pdp-price-box">' +
            '<div class="pdp-price-box__row">' +
              '<strong id="pdp-price">' + escapeHtml(formatBaht(activeVar.price)) + '</strong>' +
              '<span id="pdp-unit">/ ' + escapeHtml(sku.unit) + '</span>' +
            '</div>' +
            '<p class="pdp-stock-note">ราคาอ้างอิงเบื้องต้น — ยืนยันราคาจริงตามขนาดและจำนวนสั่งซื้อ · ' + escapeHtml(sku.stockNote || '') + '</p>' +
          '</div>' +
          '<div>' +
            '<span class="pdp-section-label">เลือกขนาด / รุ่นย่อย</span>' +
            '<div class="pdp-variants" role="group" aria-label="เลือกขนาดสินค้า">' + variantBtnsHtml + '</div>' +
          '</div>' +
          '<div class="pdp-qty-row">' +
            '<label class="pdp-section-label" style="margin-bottom:0;" for="pdp-qty-input">จำนวน (' + escapeHtml(sku.unit) + ')</label>' +
            '<div class="qty-stepper">' +
              '<button type="button" id="pdp-qty-dec" aria-label="ลดจำนวน">−</button>' +
              '<input type="number" id="pdp-qty-input" min="1" max="9999" value="' + state.pdp.qty + '">' +
              '<button type="button" id="pdp-qty-inc" aria-label="เพิ่มจำนวน">+</button>' +
            '</div>' +
          '</div>' +
          '<div class="pdp-actions">' +
            '<button type="button" class="shop-btn shop-btn--primary sbtn" id="pdp-add-cart-btn">+ เพิ่มลงตะกร้า</button>' +
            '<button type="button" class="shop-btn shop-btn--blue sbtn" id="pdp-quote-now-btn">ขอใบเสนอราคาตัวนี้ทันที →</button>' +
          '</div>' +
          '<div class="pdp-market-links">' +
            '<span>สั่งผ่าน Marketplace หรือแชทถามสเปก:</span>' +
            '<a href="' + escapeHtml(CFG.shopeeUrl) + '" target="_blank" rel="noopener">Shopee Official</a>' +
            '<a href="' + escapeHtml(CFG.lazadaUrl) + '" target="_blank" rel="noopener">Lazada Official</a>' +
            '<a href="' + escapeHtml(CFG.lineUrl) + '" target="_blank" rel="noopener">LINE ' + escapeHtml(CFG.lineId) + '</a>' +
          '</div>' +
          '<div>' +
            '<span class="pdp-section-label">ตารางข้อมูลสเปกทางเทคนิค</span>' +
            '<table class="pdp-spec-table"><tbody>' +
              '<tr><th>วัสดุ</th><td>' + escapeHtml(specs.material || sku.material) + '</td></tr>' +
              '<tr><th>มาตรฐานอ้างอิง</th><td>' + escapeHtml(specs.standard || (sku.standards || []).join(', ')) + '</td></tr>' +
              '<tr><th>ช่วงอุณหภูมิอ้างอิง</th><td>' + escapeHtml(specs.tempRange || sku.tempRange || '-') + '</td></tr>' +
              '<tr><th>กลุ่มงานที่รองรับ</th><td>' + escapeHtml(pillarNames || '-') + '</td></tr>' +
              '<tr><th>การใช้งานแนะนำ</th><td>' + escapeHtml(specs.application || '-') + '</td></tr>' +
            '</tbody></table>' +
          '</div>' +
          '<div class="pdp-caution"><strong>ข้อควรตรวจสอบก่อนสั่งซื้อ:</strong> ' + escapeHtml(specs.caution || 'กรุณายืนยันขนาด ID/OD แรงดัน และสารสัมผัสกับทีมงาน MC Rubber ก่อนสั่งซื้อ') + '</div>' +
        '</div>' +
      '</div>';
  }

  function openPdpModal(skuId, triggerEl) {
    var modal = document.getElementById('pdp-modal');
    var sku = getSkuById(skuId);
    if (!modal || !sku) return;

    lastPdpTrigger = triggerEl || document.activeElement;
    state.pdp.skuId = sku.id;
    state.pdp.variantIdx = 0;
    state.pdp.qty = 1;

    renderPdpModal(sku);

    modal.hidden = false;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    updateBodyLock();

    var closeBtn = document.getElementById('pdp-close');
    if (closeBtn) {
      window.setTimeout(function () { closeBtn.focus(); }, 20);
    }
  }

  function closePdpModal() {
    var modal = document.getElementById('pdp-modal');
    if (!modal || (!modal.classList.contains('is-open') && modal.hidden)) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    modal.hidden = true;
    updateBodyLock();
    if (lastPdpTrigger && typeof lastPdpTrigger.focus === 'function') {
      lastPdpTrigger.focus();
    }
    lastPdpTrigger = null;
  }

  /* ─── CART DRAWER (#cart-drawer) ─── */

  function addToCart(skuId, variantIdx, qty) {
    var sku = getSkuById(skuId);
    if (!sku) return;
    var vIdx = typeof variantIdx === 'number' && variantIdx >= 0 ? variantIdx : 0;
    var addQty = Math.max(1, parseInt(qty, 10) || 1);

    var found = null;
    for (var i = 0; i < state.cart.length; i++) {
      if (state.cart[i].skuId === skuId && state.cart[i].variantIdx === vIdx) {
        found = state.cart[i];
        break;
      }
    }
    if (found) {
      found.qty += addQty;
    } else {
      state.cart.push({ skuId: skuId, variantIdx: vIdx, qty: addQty });
    }

    saveCart();
    renderCart();

    var v = sku.variants && sku.variants[vIdx];
    showToast('เพิ่ม "' + sku.title.slice(0, 34) + '..."' + (v ? ' (' + v.label + ')' : '') + ' ลงตะกร้าแล้ว');
  }

  function updateCartItemQty(index, delta) {
    var item = state.cart[index];
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.cart.splice(index, 1);
    }
    saveCart();
    renderCart();
  }

  function removeCartItem(index) {
    if (index < 0 || index >= state.cart.length) return;
    state.cart.splice(index, 1);
    saveCart();
    renderCart();
  }

  function getCartSummaryData() {
    var totalUnits = 0;
    var subtotal = 0;
    var items = [];

    state.cart.forEach(function (entry, idx) {
      var sku = getSkuById(entry.skuId);
      if (!sku) return;
      var variant = (sku.variants && sku.variants[entry.variantIdx]) || {
        code: sku.sku,
        label: sku.sizeRange || 'มาตรฐาน',
        price: sku.price
      };
      var lineTotal = variant.price * entry.qty;
      totalUnits += entry.qty;
      subtotal += lineTotal;
      items.push({
        index: idx,
        sku: sku,
        variant: variant,
        qty: entry.qty,
        lineTotal: lineTotal
      });
    });

    return { items: items, totalUnits: totalUnits, subtotal: subtotal };
  }

  function renderCart() {
    var data = getCartSummaryData();
    var badge = document.getElementById('cart-badge');
    var headerCount = document.getElementById('cart-header-count');
    var itemsEl = document.getElementById('cart-items');
    var subtotalEl = document.getElementById('cart-subtotal');
    var footerEl = document.getElementById('cart-footer');

    if (badge) {
      badge.textContent = String(data.totalUnits);
      badge.classList.toggle('is-nonzero', data.totalUnits > 0);
    }
    if (headerCount) {
      headerCount.textContent = data.items.length + ' รายการ (' + data.totalUnits + ' หน่วย)';
    }
    if (subtotalEl) {
      subtotalEl.textContent = formatBaht(data.subtotal);
    }
    if (footerEl) {
      footerEl.classList.toggle('is-empty', data.items.length === 0);
    }

    if (!itemsEl) return;

    if (!data.items.length) {
      itemsEl.innerHTML =
        '<div class="cart-empty">' +
          '<p class="cart-empty__title">ยังไม่มีสินค้าในตะกร้า</p>' +
          '<p class="cart-empty__desc">เลือกสินค้ายางที่สนใจจากหน้าร้าน แล้วส่งรายการขอใบเสนอราคาหรือส่งทาง LINE ได้ในคลิกเดียว</p>' +
        '</div>';
      return;
    }

    itemsEl.innerHTML = data.items.map(function (it) {
      return (
        '<div class="cart-item">' +
          '<div class="cart-item__img"><img src="' + escapeHtml(it.sku.image) + '" alt="' + escapeHtml(it.sku.title) + '"></div>' +
          '<div class="cart-item__info">' +
            '<div class="cart-item__title">' + escapeHtml(it.sku.title) + '</div>' +
            '<div class="cart-item__variant">' + escapeHtml(it.variant.label) + ' · ' + escapeHtml(it.variant.code) + '</div>' +
            '<div class="cart-item__bottom">' +
              '<span class="cart-item__price">' + escapeHtml(formatBaht(it.lineTotal)) + '</span>' +
              '<div class="cart-item__controls">' +
                '<button type="button" class="cart-qty-btn" data-cart-dec="' + it.index + '" aria-label="ลดจำนวน">−</button>' +
                '<span class="cart-qty-val">' + it.qty + '</span>' +
                '<button type="button" class="cart-qty-btn" data-cart-inc="' + it.index + '" aria-label="เพิ่มจำนวน">+</button>' +
                '<button type="button" class="cart-remove-btn" data-cart-remove="' + it.index + '" aria-label="ลบรายการ">ลบ</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  function buildItemizedCartText(data) {
    var lines = ['รายการสินค้าจาก MC Rubber Shop (ขอเช็กสเปก/ราคาจริง):'];
    data.items.forEach(function (it, i) {
      lines.push(
        (i + 1) + '. ' + it.sku.title +
        ' [' + it.variant.label + ' / ' + it.variant.code + ']' +
        ' จำนวน ' + it.qty + ' ' + it.sku.unit +
        ' (อ้างอิง ' + formatBaht(it.lineTotal) + ')'
      );
    });
    lines.push('ยอดประมาณการเบื้องต้นรวม: ' + formatBaht(data.subtotal) + ' (รอยืนยันสเปกและราคาจริง)');
    return lines.join('\n');
  }

  function openCartDrawer() {
    var drawer = document.getElementById('cart-drawer');
    if (!drawer) return;
    drawer.hidden = false;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    updateBodyLock();
    var closeBtn = document.getElementById('cart-close');
    if (closeBtn) {
      window.setTimeout(function () { closeBtn.focus(); }, 20);
    }
  }

  function closeCartDrawer() {
    var drawer = document.getElementById('cart-drawer');
    if (!drawer || (!drawer.classList.contains('is-open') && drawer.hidden)) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.hidden = true;
    updateBodyLock();
  }

  /* ─── MOBILE FILTER DRAWER (#filter-sidebar) ─── */

  function openFilterDrawer() {
    var sidebar = document.getElementById('filter-sidebar');
    if (!sidebar) return;
    sidebar.classList.add('is-open');
    updateBodyLock();
  }

  function closeFilterDrawer() {
    var sidebar = document.getElementById('filter-sidebar');
    if (!sidebar || !sidebar.classList.contains('is-open')) return;
    sidebar.classList.remove('is-open');
    updateBodyLock();
  }

  /* ─── EVENT WIRING ─── */

  function initEvents() {
    // Header Search Form
    var searchForm = document.getElementById('shop-search-form');
    var searchInput = document.getElementById('shop-search-input');
    var searchCategory = document.getElementById('search-category');
    var searchClear = document.getElementById('shop-search-clear');

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.search = searchInput.value || '';
        renderCatalog();
      });
    }

    if (searchCategory) {
      searchCategory.addEventListener('change', function () {
        var val = searchCategory.value;
        state.facets.category = val && val !== 'all' ? [val] : [];
        renderCatalog();
      });
    }

    if (searchForm) {
      searchForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (searchInput) state.search = searchInput.value || '';
        renderCatalog();
        var catSection = document.getElementById('catalog');
        if (catSection) smoothScrollTo(catSection);
      });
    }

    if (searchClear) {
      searchClear.addEventListener('click', function () {
        state.search = '';
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        renderCatalog();
      });
    }

    // Category Icon Rail
    var categoryRail = document.getElementById('category-rail');
    if (categoryRail) {
      categoryRail.addEventListener('click', function (e) {
        var tile = e.target.closest('.cat-tile[data-cat-tile]');
        if (!tile) return;
        var key = tile.getAttribute('data-cat-tile');
        state.facets.category = key && key !== 'all' ? [key] : [];
        renderCatalog();
        var catSection = document.getElementById('catalog');
        if (catSection) smoothScrollTo(catSection);
      });
    }

    // Quick Pillar Filter Banner Button
    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-quick-filter-pillar]');
      if (!trigger) return;
      e.preventDefault();
      var pillar = trigger.getAttribute('data-quick-filter-pillar');
      if (pillar) {
        state.facets.pillar = [pillar];
        renderCatalog();
        var catSection = document.getElementById('catalog');
        if (catSection) smoothScrollTo(catSection);
      }
    });

    // Left Faceted Checkboxes
    var sidebar = document.getElementById('filter-sidebar');
    if (sidebar) {
      sidebar.addEventListener('change', function (e) {
        var cb = e.target.closest('input[type="checkbox"][data-facet]');
        if (!cb) return;
        var facet = cb.getAttribute('data-facet');
        var val = cb.value;
        var arr = state.facets[facet] || [];
        var idx = arr.indexOf(val);
        if (cb.checked && idx === -1) {
          arr.push(val);
        } else if (!cb.checked && idx !== -1) {
          arr.splice(idx, 1);
        }
        state.facets[facet] = arr;
        renderCatalog();
      });
    }

    // Reset filter buttons
    ['filter-reset-top', 'filter-reset-all', 'empty-reset-btn'].forEach(function (id) {
      var btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', resetAllFilters);
    });

    // Active filter chips removal
    var activeBar = document.getElementById('active-filters');
    if (activeBar) {
      activeBar.addEventListener('click', function (e) {
        if (e.target.closest('#clear-active-filters')) {
          resetAllFilters();
          return;
        }
        var chip = e.target.closest('[data-remove-filter]');
        if (!chip) return;
        var type = chip.getAttribute('data-remove-filter');
        var val = chip.getAttribute('data-remove-value');
        if (type === 'search') {
          state.search = '';
          if (searchInput) searchInput.value = '';
        } else if (state.facets[type]) {
          state.facets[type] = state.facets[type].filter(function (v) { return v !== val; });
        }
        renderCatalog();
      });
    }

    // Sort buttons
    document.addEventListener('click', function (e) {
      var sortBtn = e.target.closest('.sort-btn[data-sort]');
      if (!sortBtn) return;
      state.sort = sortBtn.getAttribute('data-sort') || 'popular';
      renderCatalog();
    });

    // Mobile filter drawer toggles
    var mobileFilterBtn = document.getElementById('mobile-filter-toggle');
    if (mobileFilterBtn) {
      mobileFilterBtn.addEventListener('click', openFilterDrawer);
    }
    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-close-filters]')) {
        closeFilterDrawer();
      }
    });

    // Grid actions: Quick Add to Cart & Open PDP Modal
    document.addEventListener('click', function (e) {
      var addBtn = e.target.closest('[data-add-cart]');
      if (addBtn) {
        e.preventDefault();
        addToCart(addBtn.getAttribute('data-add-cart'), 0, 1);
        return;
      }

      var pdpTrigger = e.target.closest('[data-open-pdp]');
      if (pdpTrigger) {
        e.preventDefault();
        openPdpModal(pdpTrigger.getAttribute('data-open-pdp'), pdpTrigger);
        return;
      }

      if (e.target.closest('[data-close-pdp]')) {
        e.preventDefault();
        closePdpModal();
      }
    });

    // Keyboard open on media box or card title
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var trigger = e.target.closest('.sku-card__media[data-open-pdp], .sku-card__title[data-open-pdp]');
      if (!trigger) return;
      e.preventDefault();
      openPdpModal(trigger.getAttribute('data-open-pdp'), trigger);
    });

    // PDP inner controls (variants, qty stepper, add to cart, quote now)
    var pdpContent = document.getElementById('pdp-content');
    if (pdpContent) {
      pdpContent.addEventListener('click', function (e) {
        var sku = getSkuById(state.pdp.skuId);
        if (!sku) return;

        var varBtn = e.target.closest('[data-variant-idx]');
        if (varBtn) {
          var idx = parseInt(varBtn.getAttribute('data-variant-idx'), 10);
          if (!isNaN(idx) && sku.variants && sku.variants[idx]) {
            state.pdp.variantIdx = idx;
            var v = sku.variants[idx];
            Array.prototype.forEach.call(pdpContent.querySelectorAll('[data-variant-idx]'), function (b) {
              var sel = parseInt(b.getAttribute('data-variant-idx'), 10) === idx;
              b.classList.toggle('is-selected', sel);
              b.setAttribute('aria-pressed', sel ? 'true' : 'false');
            });
            var priceEl = document.getElementById('pdp-price');
            var codeEl = document.getElementById('pdp-sku-code');
            if (priceEl) priceEl.textContent = formatBaht(v.price);
            if (codeEl) codeEl.textContent = 'SKU: ' + (v.code || sku.sku);
          }
          return;
        }

        if (e.target.closest('#pdp-qty-dec')) {
          state.pdp.qty = Math.max(1, state.pdp.qty - 1);
          var inpDec = document.getElementById('pdp-qty-input');
          if (inpDec) inpDec.value = String(state.pdp.qty);
          return;
        }

        if (e.target.closest('#pdp-qty-inc')) {
          state.pdp.qty = Math.min(9999, state.pdp.qty + 1);
          var inpInc = document.getElementById('pdp-qty-input');
          if (inpInc) inpInc.value = String(state.pdp.qty);
          return;
        }

        if (e.target.closest('#pdp-add-cart-btn')) {
          addToCart(sku.id, state.pdp.variantIdx, state.pdp.qty);
          closePdpModal();
          openCartDrawer();
          return;
        }

        if (e.target.closest('#pdp-quote-now-btn')) {
          var variant = (sku.variants && sku.variants[state.pdp.variantIdx]) || {
            code: sku.sku,
            label: sku.sizeRange || 'มาตรฐาน',
            price: sku.price
          };
          var params = new URLSearchParams();
          params.set('product', sku.quoteProduct || 'อื่นๆ');
          params.set('material', sku.material || '');
          params.set('quantity', state.pdp.qty + ' ' + sku.unit);
          params.set(
            'note',
            'สนใจสินค้าจาก MC Rubber Shop:\n' +
            sku.title + ' [' + variant.label + ' / ' + variant.code + ']\n' +
            'แบรนด์: ' + sku.brand + ' | วัสดุ: ' + sku.material + ' | มาตรฐาน: ' + (sku.standards || []).join(', ')
          );
          closePdpModal();
          window.location.href = 'landing.html?' + params.toString() + '#quotation';
        }
      });

      pdpContent.addEventListener('input', function (e) {
        if (e.target && e.target.id === 'pdp-qty-input') {
          var val = parseInt(e.target.value, 10);
          state.pdp.qty = isNaN(val) || val < 1 ? 1 : Math.min(9999, val);
        }
      });
    }

    // Cart Drawer open/close & item buttons
    var cartToggle = document.getElementById('cart-toggle');
    if (cartToggle) cartToggle.addEventListener('click', openCartDrawer);

    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-close-cart]')) {
        e.preventDefault();
        closeCartDrawer();
        return;
      }
      var decBtn = e.target.closest('[data-cart-dec]');
      if (decBtn) {
        updateCartItemQty(parseInt(decBtn.getAttribute('data-cart-dec'), 10), -1);
        return;
      }
      var incBtn = e.target.closest('[data-cart-inc]');
      if (incBtn) {
        updateCartItemQty(parseInt(incBtn.getAttribute('data-cart-inc'), 10), 1);
        return;
      }
      var remBtn = e.target.closest('[data-cart-remove]');
      if (remBtn) {
        removeCartItem(parseInt(remBtn.getAttribute('data-cart-remove'), 10));
      }
    });

    // Cart checkout actions
    var sendQuoteBtn = document.getElementById('cart-send-quote');
    if (sendQuoteBtn) {
      sendQuoteBtn.addEventListener('click', function () {
        var data = getCartSummaryData();
        if (!data.items.length) {
          showToast('กรุณาเพิ่มสินค้าลงตะกร้าก่อนส่งขอใบเสนอราคา');
          return;
        }
        var uniqueProducts = [];
        data.items.forEach(function (it) {
          var p = it.sku.quoteProduct || 'อื่นๆ';
          if (uniqueProducts.indexOf(p) === -1) uniqueProducts.push(p);
        });
        var productParam = uniqueProducts.length === 1 ? uniqueProducts[0] : 'อื่นๆ';
        var quantityParam = data.items.length === 1
          ? (data.items[0].qty + ' ' + data.items[0].sku.unit)
          : (data.items.length + ' รายการ (รวม ' + data.totalUnits + ' หน่วย)');

        var params = new URLSearchParams();
        params.set('product', productParam);
        params.set('quantity', quantityParam);
        params.set('note', buildItemizedCartText(data));
        window.location.href = 'landing.html?' + params.toString() + '#quotation';
      });
    }

    var copyLineCartBtn = document.getElementById('cart-copy-line');
    if (copyLineCartBtn) {
      copyLineCartBtn.addEventListener('click', function () {
        var data = getCartSummaryData();
        if (!data.items.length) {
          showToast('ยังไม่มีสินค้าในตะกร้า');
          return;
        }
        var text = buildItemizedCartText(data);
        copyTextToClipboard(text).then(function () {
          showToast('คัดลอกรายการตะกร้าแล้ว — วางส่งใน LINE ' + CFG.lineId + ' ได้เลย');
        });
      });
    }

    var clearCartBtn = document.getElementById('cart-clear-all');
    if (clearCartBtn) {
      clearCartBtn.addEventListener('click', function () {
        if (!state.cart.length) return;
        state.cart = [];
        saveCart();
        renderCart();
        showToast('ล้างรายการในตะกร้าแล้ว');
      });
    }

    // 1-Click Copy LINE ID anywhere
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-copy-line]');
      if (!btn) return;
      e.preventDefault();
      var lineId = btn.getAttribute('data-copy-line') || CFG.lineId;
      copyTextToClipboard(lineId).then(function () {
        showToast('คัดลอก LINE ID ' + lineId + ' แล้ว — เปิด LINE เพื่อส่งรูปหรือสอบถามได้เลย');
      });
    });

    // Global Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var pdp = document.getElementById('pdp-modal');
      if (pdp && pdp.classList.contains('is-open')) {
        closePdpModal();
        return;
      }
      var cart = document.getElementById('cart-drawer');
      if (cart && cart.classList.contains('is-open')) {
        closeCartDrawer();
        return;
      }
      var filters = document.getElementById('filter-sidebar');
      if (filters && filters.classList.contains('is-open')) {
        closeFilterDrawer();
      }
    });
  }

  /* ─── BOOTSTRAP ─── */

  function boot() {
    initEvents();
    renderCatalog();
    renderCart();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
