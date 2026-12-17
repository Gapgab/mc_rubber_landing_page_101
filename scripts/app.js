/**
 * MC Rubber (เอ็ม ซี รับเบอร์) — Homepage Knowledge Portal Interactive Controller (index.html)
 * Vanilla ES6+, zero external build dependencies, defensive DOM checks.
 */
(function () {
  'use strict';

  var DATA = window.MCRubberData || {};
  var BRAND = DATA.brand || {
    lineId: '@610leywa',
    lineUrl: 'https://lin.ee/ODkqSsG',
    phone: '02-9700-613'
  };

  var prefersReducedMotion = false;
  try {
    prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (_) {
    prefersReducedMotion = false;
  }

  if (!prefersReducedMotion) {
    document.documentElement.classList.add('js-ready');
  }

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

  function smoothScrollTo(targetEl) {
    if (!targetEl) return;
    var header = document.getElementById('site-header');
    var offset = header ? header.offsetHeight + 16 : 76;
    var rect = targetEl.getBoundingClientRect();
    var targetY = Math.max(0, window.pageYOffset + rect.top - offset);
    window.scrollTo({
      top: targetY,
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  }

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

  function updateBodyScrollLock() {
    var drawer = document.getElementById('mobile-drawer');
    var specModal = document.getElementById('spec-modal');
    var articleModal = document.getElementById('article-modal');
    var locked = Boolean(
      (drawer && drawer.classList.contains('is-open')) ||
      (specModal && specModal.classList.contains('is-open')) ||
      (articleModal && articleModal.classList.contains('is-open'))
    );
    document.body.classList.toggle('modal-open', locked);
    document.body.style.overflow = locked ? 'hidden' : '';
  }

  function buildLandingQuoteUrl(options) {
    var opts = options || {};
    var params = new URLSearchParams();

    var product = (opts.product || '').trim();
    if (product && DATA.products && DATA.products[product] && DATA.products[product].quoteValue) {
      product = DATA.products[product].quoteValue;
    }

    var material = (opts.material || '').trim();
    var customerType = (opts.customerType || '').trim();
    var note = (opts.details || opts.note || '').trim();
    var size = (opts.size || '').trim();
    if (size) {
      note = note ? note + '\nขนาด/สเปก: ' + size : 'ขนาด/สเปก: ' + size;
    }

    if (product) params.set('product', product);
    if (material) params.set('material', material);
    if (note) params.set('note', note);
    if (customerType) params.set('customer_type', customerType);
    if (opts.taxInvoice) params.set('tax', '1');

    var query = params.toString();
    return 'landing.html' + (query ? '?' + query : '') + '#quotation';
  }

  function navigateToLandingQuote(options) {
    window.location.href = buildLandingQuoteUrl(options);
  }

  function bindFocusTrap(modalEl) {
    if (!modalEl) return;
    modalEl.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab' || !modalEl.classList.contains('is-open')) return;
      var dialog = modalEl.querySelector('.modal__dialog') || modalEl;
      var focusables = Array.prototype.slice.call(
        dialog.querySelectorAll('a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')
      );
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  /* ─── 1. HEADER, MOBILE DRAWER, SMOOTH SCROLL & NAV SPY ─── */

  function initNavigation() {
    var header = document.getElementById('site-header');
    var navToggle = document.getElementById('nav-toggle');
    var drawer = document.getElementById('mobile-drawer');
    var navClose = document.getElementById('nav-close');
    var drawerUsesHiddenAttr = drawer ? drawer.hasAttribute('hidden') : false;

    function onScrollHeader() {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    }
    onScrollHeader();
    window.addEventListener('scroll', onScrollHeader, { passive: true });

    function openDrawer() {
      if (!drawer) return;
      if (drawerUsesHiddenAttr) drawer.hidden = false;
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      if (navToggle) navToggle.setAttribute('aria-expanded', 'true');
      updateBodyScrollLock();
      if (navClose) {
        window.setTimeout(function () { navClose.focus(); }, 20);
      }
    }

    function closeDrawer(restoreFocus) {
      if (!drawer || !drawer.classList.contains('is-open')) return;
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      if (drawerUsesHiddenAttr) drawer.hidden = true;
      if (navToggle) {
        navToggle.setAttribute('aria-expanded', 'false');
        if (restoreFocus) navToggle.focus();
      }
      updateBodyScrollLock();
    }

    if (navToggle && drawer) {
      navToggle.addEventListener('click', function () {
        if (drawer.classList.contains('is-open')) {
          closeDrawer(false);
        } else {
          openDrawer();
        }
      });
    }

    if (navClose) {
      navClose.addEventListener('click', function () { closeDrawer(true); });
    }

    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-close-drawer]')) {
        closeDrawer(true);
        return;
      }
      if (e.target.closest('.mobile-nav-link')) {
        closeDrawer(false);
      }
    });

    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (!link) return;
      if (link.hasAttribute('data-open-modal') || link.hasAttribute('data-open-article')) return;
      var href = link.getAttribute('href');
      if (!href || href === '#') return;
      var target = document.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      closeDrawer(false);
      smoothScrollTo(target);
      if (window.history && typeof window.history.replaceState === 'function') {
        try { window.history.replaceState(null, '', href); } catch (_) {}
      }
    });

    window.__mcCloseDrawer = closeDrawer;
    initActiveNavSpy();
  }

  function initActiveNavSpy() {
    var navLinks = Array.prototype.slice.call(
      document.querySelectorAll('.nav-link[href^="#"], .mobile-nav-link[href^="#"]')
    );
    if (!navLinks.length) return;

    var sectionIds = [];
    navLinks.forEach(function (link) {
      var id = (link.getAttribute('href') || '').slice(1);
      if (id && sectionIds.indexOf(id) === -1 && document.getElementById(id)) {
        sectionIds.push(id);
      }
    });
    if (!sectionIds.length) return;

    function setActiveSection(activeId) {
      navLinks.forEach(function (link) {
        var isMatch = link.getAttribute('href') === '#' + activeId;
        link.classList.toggle('is-active', isMatch);
        if (isMatch) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    if ('IntersectionObserver' in window) {
      var visibleMap = {};
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          visibleMap[entry.target.id] = entry.isIntersecting ? entry.intersectionRatio : 0;
        });
        var bestId = null;
        var bestScore = 0;
        sectionIds.forEach(function (id) {
          if (visibleMap[id] > bestScore) {
            bestScore = visibleMap[id];
            bestId = id;
          }
        });
        if (bestId) setActiveSection(bestId);
      }, {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0.05, 0.2, 0.5]
      });

      sectionIds.forEach(function (id) {
        var el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    }
  }

  /* ─── 2. KNOWLEDGE BASE SEARCH & TOPIC FILTER ─── */

  function initKnowledgeHub() {
    var searchInput = document.getElementById('knowledge-search');
    var clearBtn = document.getElementById('knowledge-search-clear');
    var statusEl = document.getElementById('knowledge-search-status');
    var quickChips = Array.prototype.slice.call(document.querySelectorAll('.topic-chip[data-quick-search]'));
    var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.filter-btn[data-knowledge-filter]'));
    var articleCards = Array.prototype.slice.call(document.querySelectorAll('#knowledge-grid .article-card'));
    var emptyState = document.getElementById('knowledge-empty');
    var resetBtn = document.getElementById('knowledge-reset-btn');
    var knowledgeSection = document.getElementById('knowledge');

    if (!articleCards.length && !searchInput) return;

    var state = {
      topic: 'all',
      query: ''
    };

    function matchesCard(card, q) {
      if (!q) return true;
      var haystack = [
        card.getAttribute('data-keywords') || '',
        card.getAttribute('data-topic') || '',
        card.textContent || ''
      ].join(' ').toLowerCase();
      return haystack.indexOf(q) !== -1;
    }

    function applyKnowledgeFilter() {
      var q = state.query.trim().toLowerCase();
      var visibleCount = 0;

      filterBtns.forEach(function (btn) {
        var isActive = (btn.getAttribute('data-knowledge-filter') || 'all') === state.topic;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

      articleCards.forEach(function (card) {
        var topicOk = state.topic === 'all' || card.getAttribute('data-topic') === state.topic;
        var queryOk = matchesCard(card, q);
        var show = topicOk && queryOk;
        card.classList.toggle('is-hidden', !show);
        card.hidden = !show;
        if (show) visibleCount++;
      });

      if (emptyState) {
        emptyState.hidden = visibleCount > 0;
        emptyState.classList.toggle('is-visible', visibleCount === 0);
      }

      if (clearBtn) {
        clearBtn.hidden = !q;
      }

      if (statusEl) {
        if (!q && state.topic === 'all') {
          statusEl.textContent = '';
        } else if (visibleCount > 0) {
          var suffix = q ? ' สำหรับ "' + state.query.trim() + '"' : '';
          statusEl.textContent = 'พบ ' + visibleCount + ' บทความความรู้ที่เกี่ยวข้อง' + suffix;
        } else {
          statusEl.textContent = 'ไม่พบบทความที่ตรงกับ "' + state.query.trim() + '" — ลองค้นด้วยคำสั้นลง เช่น EPDM, NBR, ID/OD หรือสอบถามทาง LINE @610leywa';
        }
      }
    }

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.query = searchInput.value || '';
        applyKnowledgeFilter();
      });

      searchInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && searchInput.value.trim() && knowledgeSection) {
          e.preventDefault();
          smoothScrollTo(knowledgeSection);
        }
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        state.query = '';
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        applyKnowledgeFilter();
      });
    }

    quickChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var term = chip.getAttribute('data-quick-search') || '';
        state.topic = 'all';
        state.query = term;
        if (searchInput) searchInput.value = term;
        applyKnowledgeFilter();
        if (knowledgeSection) {
          smoothScrollTo(knowledgeSection);
        }
      });
    });

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.topic = btn.getAttribute('data-knowledge-filter') || 'all';
        applyKnowledgeFilter();
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        state.topic = 'all';
        state.query = '';
        if (searchInput) searchInput.value = '';
        applyKnowledgeFilter();
      });
    }

    applyKnowledgeFilter();
  }

  /* ─── 3. ACCESSIBLE ARTICLE READER MODAL (#article-modal) ─── */

  var lastArticleTrigger = null;

  function initArticleModal() {
    var modal = document.getElementById('article-modal');
    if (!modal) return;

    var kickerEl = document.getElementById('article-modal-kicker');
    var titleEl = document.getElementById('article-modal-title');
    var metaEl = document.getElementById('article-modal-meta');
    var bodyEl = document.getElementById('article-modal-body');
    var closeBtn = document.getElementById('article-modal-close');
    var quoteBtn = document.getElementById('article-modal-quote-btn');
    var activeArticle = null;

    function renderArticleBody(article) {
      var html = '<div class="article-prose">';

      if (article.summary) {
        html += '<p>' + escapeHtml(article.summary) + '</p>';
      }

      if (article.diagramSvg) {
        html += '<div style="width:100%;overflow-x:auto;">' + article.diagramSvg + '</div>';
      }

      (article.sections || []).forEach(function (sec) {
        if (sec.heading) {
          html += '<h4>' + escapeHtml(sec.heading) + '</h4>';
        }
        (sec.paragraphs || []).forEach(function (p) {
          html += '<p>' + escapeHtml(p) + '</p>';
        });
        if (sec.bullets && sec.bullets.length) {
          html += '<ul>' +
            sec.bullets.map(function (b) { return '<li>' + escapeHtml(b) + '</li>'; }).join('') +
            '</ul>';
        }
      });

      if (article.table && article.table.headers && article.table.rows) {
        if (article.table.caption) {
          html += '<h4>' + escapeHtml(article.table.caption) + '</h4>';
        }
        html += '<div style="width:100%;overflow-x:auto;"><table><thead><tr>' +
          article.table.headers.map(function (h) { return '<th scope="col">' + escapeHtml(h) + '</th>'; }).join('') +
          '</tr></thead><tbody>' +
          article.table.rows.map(function (row) {
            return '<tr>' + row.map(function (cell, idx) {
              var label = article.table.headers[idx] || '';
              return '<td data-label="' + escapeHtml(label) + '">' + escapeHtml(cell) + '</td>';
            }).join('') + '</tr>';
          }).join('') +
          '</tbody></table></div>';
      }

      if (article.takeaway) {
        html += '<div class="article-callout"><strong>สรุปจำง่าย:</strong> ' + escapeHtml(article.takeaway) + '</div>';
      }

      if (article.caution) {
        html += '<div class="article-caution"><strong>หมายเหตุความถูกต้องของสเปก:</strong> ' + escapeHtml(article.caution) + '</div>';
      }

      html += '</div>';
      return html;
    }

    function openArticleModal(articleId, triggerEl) {
      var article = DATA.articles && DATA.articles[articleId];
      if (!article) return;

      activeArticle = article;
      lastArticleTrigger = triggerEl || document.activeElement;

      if (kickerEl) kickerEl.textContent = article.kicker || ('KNOWLEDGE GUIDE · ' + (article.topicLabel || ''));
      if (titleEl) titleEl.textContent = article.title;
      if (metaEl) metaEl.textContent = (article.readTime || 'อ่าน 4 นาที') + ' · เรียบเรียงโดยทีม MC Rubber';
      if (bodyEl) bodyEl.innerHTML = renderArticleBody(article);

      modal.hidden = false;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      updateBodyScrollLock();

      if (bodyEl) bodyEl.scrollTop = 0;
      if (closeBtn) {
        window.setTimeout(function () { closeBtn.focus(); }, 20);
      }
    }

    function closeArticleModal() {
      if (!modal.classList.contains('is-open') && modal.hidden) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      modal.hidden = true;
      updateBodyScrollLock();
      if (lastArticleTrigger && typeof lastArticleTrigger.focus === 'function') {
        lastArticleTrigger.focus();
      }
      lastArticleTrigger = null;
    }

    document.addEventListener('click', function (e) {
      var openTrigger = e.target.closest('[data-open-article]');
      if (openTrigger) {
        e.preventDefault();
        openArticleModal(openTrigger.getAttribute('data-open-article'), openTrigger);
        return;
      }

      var closeTrigger = e.target.closest('[data-close-modal]');
      if (closeTrigger && modal.contains(closeTrigger)) {
        e.preventDefault();
        closeArticleModal();
      }
    });

    if (quoteBtn) {
      quoteBtn.addEventListener('click', function (e) {
        e.preventDefault();
        var prefill = (activeArticle && activeArticle.quotePrefill) || {};
        closeArticleModal();
        navigateToLandingQuote(prefill);
      });
    }

    bindFocusTrap(modal);
    window.__mcCloseArticleModal = closeArticleModal;
  }

  /* ─── 4. PRODUCT CATEGORY FILTER & PILLAR TRIGGERS ─── */

  function initProductFilter() {
    var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.filter-btn[data-category-filter]'));
    var productCards = Array.prototype.slice.call(document.querySelectorAll('#product-grid .product-card'));
    var pillarCards = Array.prototype.slice.call(document.querySelectorAll('.pillar-card[data-filter-trigger]'));

    if (!filterBtns.length && !productCards.length) return;

    function applyCategoryFilter(category) {
      var key = category || 'all';

      filterBtns.forEach(function (btn) {
        var isActive = btn.getAttribute('data-category-filter') === key;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

      pillarCards.forEach(function (card) {
        card.classList.toggle('is-active', card.getAttribute('data-filter-trigger') === key);
      });

      productCards.forEach(function (card) {
        var tokens = (card.getAttribute('data-pillars') || '').toLowerCase().split(/[\s,]+/).filter(Boolean);
        var visible = key === 'all' || tokens.indexOf(key.toLowerCase()) !== -1;
        card.classList.toggle('is-hidden', !visible);
        card.hidden = !visible;
      });
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyCategoryFilter(btn.getAttribute('data-category-filter'));
      });
    });

    pillarCards.forEach(function (card) {
      function handleTrigger() {
        var cat = card.getAttribute('data-filter-trigger');
        if (!cat) return;
        applyCategoryFilter(cat);
        var target = document.querySelector('#products .filter-bar') || document.getElementById('product-grid');
        if (target) smoothScrollTo(target);
      }
      card.addEventListener('click', handleTrigger);
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleTrigger();
        }
      });
    });

    var initialBtn = filterBtns.find(function (b) { return b.classList.contains('is-active'); });
    applyCategoryFilter(initialBtn ? initialBtn.getAttribute('data-category-filter') : 'all');
  }

  /* ─── 5. SPEC QUICK-VIEW MODAL (#spec-modal) ─── */

  var lastSpecTrigger = null;

  function initSpecModal() {
    var modal = document.getElementById('spec-modal');
    if (!modal) return;

    var kickerEl = document.getElementById('spec-modal-kicker');
    var titleEl = document.getElementById('spec-modal-title');
    var bodyEl = document.getElementById('spec-modal-body');
    var closeBtn = document.getElementById('spec-modal-close');
    var quoteBtn = document.getElementById('spec-modal-quote-btn');
    var activeProduct = null;

    function openSpecModal(productId, triggerEl) {
      var prod = DATA.products && DATA.products[productId];
      if (!prod) return;

      activeProduct = prod;
      lastSpecTrigger = triggerEl || document.activeElement;

      if (kickerEl) kickerEl.textContent = prod.kicker || 'PRODUCT SPECIFICATION';
      if (titleEl) titleEl.textContent = prod.name;

      if (bodyEl) {
        var matBadges = (prod.materials || []).map(function (m) {
          return '<span class="mat-tag">' + escapeHtml(m) + '</span>';
        }).join('');
        var stdBadges = (prod.standards || []).map(function (s) {
          return '<span class="mat-tag">' + escapeHtml(s) + '</span>';
        }).join('');
        var brandBadges = (prod.brands || []).map(function (b) {
          return '<span class="mat-tag">' + escapeHtml(b) + '</span>';
        }).join('');
        var specsList = (prod.commonSpecs || []).map(function (item) {
          return '<li>' + escapeHtml(item) + '</li>';
        }).join('');
        var appList = (prod.applications || []).map(function (item) {
          return '<li>' + escapeHtml(item) + '</li>';
        }).join('');
        var checkList = (prod.preOrderChecklist || []).map(function (item) {
          return '<li>' + escapeHtml(item) + '</li>';
        }).join('');

        bodyEl.innerHTML =
          '<div class="modal-spec-hero">' +
            (prod.image
              ? '<div class="modal-spec-thumb"><img src="' + escapeHtml(prod.image) + '" alt="' + escapeHtml(prod.name) + '" loading="lazy"></div>'
              : '') +
            '<div>' +
              '<p style="margin-bottom:12px;">' + escapeHtml(prod.summary) + '</p>' +
              '<div class="material-tags" style="margin-bottom:8px;">' + matBadges + '</div>' +
              '<div class="material-tags">' + stdBadges + brandBadges + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="modal-spec-section">' +
            '<h4>สเปกและรูปแบบที่พบบ่อย</h4>' +
            '<ul class="modal-spec-list">' + specsList + '</ul>' +
          '</div>' +
          '<div class="modal-spec-section">' +
            '<h4>ตัวอย่างการใช้งาน</h4>' +
            '<ul class="modal-spec-list">' + appList + '</ul>' +
          '</div>' +
          '<div class="modal-spec-section">' +
            '<h4>สิ่งที่ควรวัดและเตรียมก่อนสั่งซื้อ (ID / OD / สเปก)</h4>' +
            '<ul class="modal-spec-list">' + checkList + '</ul>' +
          '</div>' +
          '<div class="modal-spec-caution">' +
            '<strong>หมายเหตุความถูกต้องของสเปก:</strong> ' + escapeHtml(prod.caution) +
          '</div>';
      }

      if (quoteBtn) {
        quoteBtn.setAttribute('data-product', prod.quoteValue || prod.name);
        quoteBtn.setAttribute('data-material', (prod.materials && prod.materials[0]) || '');
        quoteBtn.setAttribute(
          'data-details',
          'สนใจหมวดสินค้า: ' + prod.name + '\nขนาดที่วัดได้ (ID/OD/ความหนา/ความยาว): [กรุณาระบุ]\nสภาพการใช้งาน (น้ำ/น้ำมัน/ลม/อุณหภูมิ): [กรุณาระบุ]'
        );
      }

      modal.hidden = false;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      updateBodyScrollLock();

      if (bodyEl) bodyEl.scrollTop = 0;
      if (closeBtn) {
        window.setTimeout(function () { closeBtn.focus(); }, 20);
      }
    }

    function closeSpecModal() {
      if (!modal.classList.contains('is-open') && modal.hidden) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      modal.hidden = true;
      updateBodyScrollLock();
      if (lastSpecTrigger && typeof lastSpecTrigger.focus === 'function') {
        lastSpecTrigger.focus();
      }
      lastSpecTrigger = null;
    }

    document.addEventListener('click', function (e) {
      var openTrigger = e.target.closest('[data-open-modal]');
      if (openTrigger) {
        e.preventDefault();
        openSpecModal(openTrigger.getAttribute('data-open-modal'), openTrigger);
        return;
      }

      var closeTrigger = e.target.closest('[data-close-modal]');
      if (closeTrigger && modal.contains(closeTrigger)) {
        e.preventDefault();
        closeSpecModal();
      }
    });

    if (quoteBtn) {
      quoteBtn.addEventListener('click', function (e) {
        e.preventDefault();
        var productVal = quoteBtn.getAttribute('data-product') || (activeProduct && activeProduct.quoteValue) || '';
        var materialVal = quoteBtn.getAttribute('data-material') || '';
        var detailsVal = quoteBtn.getAttribute('data-details') || '';
        closeSpecModal();
        navigateToLandingQuote({
          product: productVal,
          material: materialVal,
          details: detailsVal
        });
      });
    }

    bindFocusTrap(modal);
    window.__mcCloseSpecModal = closeSpecModal;
  }

  /* ─── 6. MATERIALS TABLE FILTER & INLINE QUICK FINDER ─── */

  function initMaterialsFilter() {
    var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.material-filter-btn[data-material-filter]'));
    var rows = Array.prototype.slice.call(document.querySelectorAll('#materials-table tbody tr'));

    if (!filterBtns.length || !rows.length) return;

    function applyFilter(trait) {
      var key = (trait || 'all').toLowerCase();
      filterBtns.forEach(function (btn) {
        var isActive = (btn.getAttribute('data-material-filter') || '').toLowerCase() === key;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

      rows.forEach(function (row) {
        var traits = (row.getAttribute('data-traits') || '').toLowerCase().split(/[\s,]+/).filter(Boolean);
        var visible = key === 'all' || traits.indexOf(key) !== -1;
        row.classList.toggle('is-hidden', !visible);
        row.hidden = !visible;
      });
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-material-filter'));
      });
    });

    var initialBtn = filterBtns.find(function (b) { return b.classList.contains('is-active'); });
    applyFilter(initialBtn ? initialBtn.getAttribute('data-material-filter') : 'all');
  }

  function initRubberFinder() {
    var resultEl = document.getElementById('finder-result');
    var appChips = Array.prototype.slice.call(document.querySelectorAll('.finder-chip[data-finder-app]'));
    var envChips = Array.prototype.slice.call(document.querySelectorAll('.finder-chip[data-finder-env]'));
    var productSelect = document.getElementById('finder-product-type');

    if (!resultEl || typeof DATA.resolveFinder !== 'function') return;

    var activeAppChip = appChips.find(function (el) { return el.classList.contains('is-active'); }) || appChips[0];
    var activeEnvChip = envChips.find(function (el) { return el.classList.contains('is-active'); }) || envChips[0];

    var state = {
      app: activeAppChip ? activeAppChip.getAttribute('data-finder-app') : 'automotive',
      env: activeEnvChip ? activeEnvChip.getAttribute('data-finder-env') : 'water-weather',
      productType: productSelect ? (productSelect.value || 'all') : 'all'
    };

    function syncChips(chips, attr, activeValue) {
      chips.forEach(function (chip) {
        var isActive = chip.getAttribute(attr) === activeValue;
        chip.classList.toggle('is-active', isActive);
        chip.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
    }

    function renderFinderResult() {
      var res = DATA.resolveFinder(state.app, state.env, state.productType);
      if (!res) return;

      var materialBadgesHtml = res.materials.map(function (mat, idx) {
        var cls = idx === 0 ? 'finder-mat-badge' : 'finder-mat-badge finder-mat-badge--secondary';
        var suffix = idx === 0 ? 'แนะนำหลัก' : 'ทางเลือกเสริม';
        return '<span class="' + cls + '">' + escapeHtml(mat.code) + ' · ' + escapeHtml(suffix) + '</span>';
      }).join('');

      var productsHtml = res.products.map(function (prod) {
        return (
          '<li style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:3px 0;">' +
            '<span><strong>' + escapeHtml(prod.shortName || prod.name) + '</strong> (' + escapeHtml((prod.materials || []).join(', ')) + ')</span>' +
            '<button type="button" class="btn btn--ghost btn--sm" data-open-modal="' + escapeHtml(prod.id) + '">ดูสเปก</button>' +
          '</li>'
        );
      }).join('');

      var checklistHtml = res.checklist.map(function (item) {
        return '<li>' + escapeHtml(item) + '</li>';
      }).join('');

      var prefill = res.quotePrefill || {};

      resultEl.innerHTML =
        '<div class="finder-result__header">' +
          '<div>' +
            '<span class="finder-result__kicker">แนวทางที่แนะนำเบื้องต้น</span>' +
            '<h3 class="finder-result__title">' + escapeHtml(res.title) + '</h3>' +
          '</div>' +
          '<div class="finder-result__materials">' + materialBadgesHtml + '</div>' +
        '</div>' +
        '<p class="finder-result__summary">' + escapeHtml(res.summary) + '</p>' +
        '<div class="finder-result__grid">' +
          '<div class="finder-result__box">' +
            '<h4>หมวดสินค้าที่แนะนำสำหรับงานนี้</h4>' +
            '<ul style="list-style:none;display:flex;flex-direction:column;gap:6px;">' + productsHtml + '</ul>' +
          '</div>' +
          '<div class="finder-result__box">' +
            '<h4>สิ่งที่ควรวัดหรือเตรียมก่อนสั่ง (ID / OD / สเปก)</h4>' +
            '<ul class="finder-result__checklist">' + checklistHtml + '</ul>' +
          '</div>' +
        '</div>' +
        '<p class="finder-result__caution">' +
          '<strong>ข้อควรตรวจสอบ:</strong> ' + escapeHtml(res.caution) +
        '</p>' +
        '<div class="finder-result__actions">' +
          '<button type="button" class="btn btn--primary" ' +
            'data-prefill-quote ' +
            'data-product="' + escapeHtml(prefill.productValue || '') + '" ' +
            'data-material="' + escapeHtml(prefill.materialCode || '') + '" ' +
            'data-customer-type="' + escapeHtml(prefill.customerType || '') + '" ' +
            'data-details="' + escapeHtml(prefill.details || '') + '">' +
            'นำไปขอใบเสนอราคา →' +
          '</button>' +
          '<a href="' + escapeHtml(BRAND.lineUrl) + '" target="_blank" rel="noopener" class="btn btn--line">' +
            'ส่งรูปถามทาง LINE ' + escapeHtml(BRAND.lineId) +
          '</a>' +
        '</div>';
    }

    appChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        state.app = chip.getAttribute('data-finder-app') || 'automotive';
        syncChips(appChips, 'data-finder-app', state.app);
        renderFinderResult();
      });
    });

    envChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        state.env = chip.getAttribute('data-finder-env') || 'water-weather';
        syncChips(envChips, 'data-finder-env', state.env);
        renderFinderResult();
      });
    });

    if (productSelect) {
      productSelect.addEventListener('change', function () {
        state.productType = productSelect.value || 'all';
        renderFinderResult();
      });
    }

    syncChips(appChips, 'data-finder-app', state.app);
    syncChips(envChips, 'data-finder-env', state.env);
    renderFinderResult();
  }

  /* ─── 7. TECHNICAL FAQ ACCORDION (#faq) ─── */

  function initFaqAccordion() {
    var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-faq-trigger]'));
    if (!triggers.length) return;

    function setExpanded(trigger, expanded) {
      var panelId = trigger.getAttribute('aria-controls');
      var panel = panelId ? document.getElementById(panelId) : null;
      var item = trigger.closest('.faq-item');

      trigger.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      if (item) item.classList.toggle('is-open', expanded);
      if (panel) panel.hidden = !expanded;
    }

    triggers.forEach(function (trigger, index) {
      // Sync initial DOM state cleanly
      var initialExpanded = trigger.getAttribute('aria-expanded') === 'true';
      setExpanded(trigger, initialExpanded);

      trigger.addEventListener('click', function () {
        var currentlyExpanded = trigger.getAttribute('aria-expanded') === 'true';
        setExpanded(trigger, !currentlyExpanded);
      });

      trigger.addEventListener('keydown', function (e) {
        var nextIndex = null;
        if (e.key === 'ArrowDown') {
          nextIndex = (index + 1) % triggers.length;
        } else if (e.key === 'ArrowUp') {
          nextIndex = (index - 1 + triggers.length) % triggers.length;
        } else if (e.key === 'Home') {
          nextIndex = 0;
        } else if (e.key === 'End') {
          nextIndex = triggers.length - 1;
        }
        if (nextIndex !== null) {
          e.preventDefault();
          triggers[nextIndex].focus();
        }
      });
    });
  }

  /* ─── 8. CROSS-PAGE PREFILL ROUTING & COPY LINE ─── */

  function initPrefillDelegation() {
    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-prefill-quote]');
      if (!trigger) return;
      if (trigger.id === 'spec-modal-quote-btn' || trigger.id === 'article-modal-quote-btn') return;
      e.preventDefault();
      navigateToLandingQuote({
        product: trigger.getAttribute('data-product') || '',
        material: trigger.getAttribute('data-material') || '',
        customerType: trigger.getAttribute('data-customer-type') || '',
        size: trigger.getAttribute('data-size') || '',
        details: trigger.getAttribute('data-details') || '',
        taxInvoice: trigger.getAttribute('data-tax') === 'true' || trigger.getAttribute('data-tax-invoice') === 'true'
      });
    });
  }

  function initCopyLineId() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-copy-line]');
      if (!btn) return;
      e.preventDefault();
      var lineId = btn.getAttribute('data-copy-line') || BRAND.lineId;
      copyTextToClipboard(lineId).then(function () {
        showToast('คัดลอก LINE ID ' + lineId + ' แล้ว — เปิด LINE เพื่อส่งรูปหรือสอบถามได้เลย');
      });
    });
  }

  /* ─── 9. GLOBAL ESCAPE KEY HANDLER ─── */

  function initEscapeKey() {
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var articleModal = document.getElementById('article-modal');
      if (articleModal && articleModal.classList.contains('is-open') && typeof window.__mcCloseArticleModal === 'function') {
        window.__mcCloseArticleModal();
        return;
      }
      var specModal = document.getElementById('spec-modal');
      if (specModal && specModal.classList.contains('is-open') && typeof window.__mcCloseSpecModal === 'function') {
        window.__mcCloseSpecModal();
        return;
      }
      var drawer = document.getElementById('mobile-drawer');
      if (drawer && drawer.classList.contains('is-open') && typeof window.__mcCloseDrawer === 'function') {
        window.__mcCloseDrawer(true);
      }
    });
  }

  /* ─── 10. SUBTLE SCROLL-REVEAL ANIMATIONS ─── */

  function initScrollReveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    if (!items.length) return;

    function revealAll() {
      items.forEach(function (el) { el.classList.add('is-visible'); });
    }

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealAll();
      return;
    }

    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.06,
      rootMargin: '0px 0px -24px 0px'
    });

    items.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    });

    window.setTimeout(function () {
      items.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 120) {
          el.classList.add('is-visible');
        }
      });
    }, 900);
  }

  /* ─── BOOTSTRAP ─── */

  function boot() {
    initNavigation();
    initKnowledgeHub();
    initArticleModal();
    initProductFilter();
    initSpecModal();
    initMaterialsFilter();
    initRubberFinder();
    initFaqAccordion();
    initPrefillDelegation();
    initCopyLineId();
    initEscapeKey();
    initScrollReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
