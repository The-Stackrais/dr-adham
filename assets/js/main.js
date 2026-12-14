/* =========================================================
   Dr. Adham Hegazy Dental Clinic: homepage behaviour
   No libraries. Everything works without JS except the
   prefilled WhatsApp messages and the mobile menu.
   ========================================================= */

/*
  SITE CONFIG
  Items below need the clinic's approval before they go live.
  Flip a flag to true to show it. Preview all of them with ?preview=all in the URL.
*/
var SITE_CONFIG = {
  showEmergency24h: false, // "طوارئ 24 ساعة": wait until the hours are confirmed
  showFreeExam: false,     // "الكشف مجاني لغير المقتدرين": doctor decides if it goes on the site
  showBeforeAfter: false,  // before/after gallery: only with written patient consent

  whatsapp: '201069041444',
  messages: {
    ar: {
      waDefault: 'السلام عليكم، عايز أحجز كشف في عيادة دكتور أدهم حجازى',
      waService: 'السلام عليكم، عايز أستفسر عن {service} في عيادة دكتور أدهم حجازى'
    },
    en: {
      waDefault: "Hello, I'd like to book a check-up at Dr. Adham Hegazy's clinic.",
      waService: "Hello, I'd like to ask about {service} at Dr. Adham Hegazy's clinic."
    }
  }
};

(function () {
  'use strict';
  var cfg = SITE_CONFIG;
  var lang = document.documentElement.lang === 'en' ? 'en' : 'ar';
  var msg = cfg.messages[lang];

  /* ---- Approval flags ---- */
  var previewAll = /[?&]preview=all\b/.test(window.location.search);
  document.querySelectorAll('[data-flag]').forEach(function (el) {
    if (previewAll || cfg[el.getAttribute('data-flag')] === true) el.hidden = false;
  });

  /* ---- WhatsApp links with a prefilled message ---- */
  function waUrl(message) {
    return 'https://wa.me/' + cfg.whatsapp + '?text=' + encodeURIComponent(message);
  }
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    var service = a.getAttribute('data-wa');
    a.href = waUrl(service ? msg.waService.replace('{service}', service) : msg.waDefault);
  });

  /* ---- Header shadow on scroll ---- */
  var header = document.querySelector('.site-header');
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Mobile off-canvas menu ---- */
  var toggle = document.querySelector('.menu-toggle');
  var drawer = document.getElementById('mobile-nav');
  var dPanel = drawer.querySelector('.drawer-panel');
  var closeTimer;
  function isOpen() { return toggle.getAttribute('aria-expanded') === 'true'; }
  function openMenu() {
    clearTimeout(closeTimer);
    drawer.hidden = false;
    void drawer.offsetWidth; // start the slide-in transition from the hidden state
    drawer.classList.add('is-open');
    document.documentElement.classList.add('drawer-open');
    toggle.setAttribute('aria-expanded', 'true');
    drawer.querySelector('.drawer-close').focus({ preventScroll: true });
  }
  function closeMenu(restoreFocus) {
    if (!isOpen()) return;
    drawer.classList.remove('is-open');
    document.documentElement.classList.remove('drawer-open');
    toggle.setAttribute('aria-expanded', 'false');
    closeTimer = setTimeout(function () { drawer.hidden = true; }, 380);
    if (restoreFocus) toggle.focus({ preventScroll: true });
  }
  toggle.addEventListener('click', openMenu);
  drawer.addEventListener('click', function (e) {
    var hit = e.target.closest('[data-close]');
    if (hit) closeMenu(hit.tagName === 'BUTTON' || hit.classList.contains('drawer-backdrop'));
  });
  document.addEventListener('keydown', function (e) {
    if (!isOpen()) return;
    if (e.key === 'Escape') { closeMenu(true); return; }
    if (e.key === 'Tab') { // keep focus inside the open menu
      var f = dPanel.querySelectorAll('a[href], button');
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', function (mq) {
    if (mq.matches) closeMenu(false);
  });

  /* ---- Phone swipe strips (gallery, reviews): arrows + dots ---- */
  var rtl = document.documentElement.dir === 'rtl';
  var smooth = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  var sliderText = lang === 'en' ? { prev: 'Previous', next: 'Next' } : { prev: 'السابق', next: 'التالي' };
  document.querySelectorAll('.gallery, .review-list').forEach(function (list) {
    var items = list.children, n = items.length;
    if (n < 2) return;
    var ui = document.createElement('div');
    ui.className = 'slider-ui';
    var arrow = '<svg aria-hidden="true"><use href="#i-arrow"/></svg>';
    ui.innerHTML = '<button type="button" class="slider-btn slider-btn--prev" aria-label="' + sliderText.prev + '">' + arrow + '</button>' +
      '<span class="slider-dots" aria-hidden="true">' + new Array(n + 1).join('<span></span>') + '</span>' +
      '<button type="button" class="slider-btn slider-btn--next" aria-label="' + sliderText.next + '">' + arrow + '</button>';
    list.parentNode.insertBefore(ui, list.nextSibling);
    var prev = ui.querySelector('.slider-btn--prev'), next = ui.querySelector('.slider-btn--next');
    var dots = ui.querySelectorAll('.slider-dots span');
    function step() { return items[0].getBoundingClientRect().width + (parseFloat(getComputedStyle(list).columnGap) || 0); }
    function update() {
      var pos = Math.abs(list.scrollLeft), max = list.scrollWidth - list.clientWidth;
      var i = pos >= max - 2 ? n - 1 : Math.min(n - 1, Math.round(pos / step()));
      dots.forEach(function (d, k) { d.classList.toggle('is-active', k === i); });
      prev.disabled = pos <= 2;
      next.disabled = pos >= max - 2;
    }
    function go(dir) { list.scrollBy({ left: dir * step() * (rtl ? -1 : 1), behavior: smooth }); }
    prev.addEventListener('click', function () { go(-1); });
    next.addEventListener('click', function () { go(1); });
    var ticking = false;
    list.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { ticking = false; update(); });
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  });

  /* ---- Language dropdown: close on outside click or Escape ---- */
  var langMenu = document.querySelector('.lang-menu');
  if (langMenu) {
    document.addEventListener('click', function (e) {
      if (langMenu.open && !langMenu.contains(e.target)) langMenu.open = false;
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && langMenu.open) {
        langMenu.open = false;
        langMenu.querySelector('summary').focus();
      }
    });
  }

  /* ---- Motion: scroll reveal + hero number count-up ---- */
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!calm && 'IntersectionObserver' in window) {
    var targets = [
      '.section-head', '.trust-item', '.services-grid > li', '.why-media', '.why-point',
      '.gallery-item', '.rating-card', '.review-card', '.reviews-note', '.follow-copy', '.social-card',
      '.map-wrap', '.location-info > *', '.cta-card', '.site-footer .footer-col', '.footer-about'
    ];
    var seen = [];
    document.querySelectorAll(targets.join(',')).forEach(function (el) {
      // Inside a swipe carousel, reveal the whole strip instead of each card
      var parent = el.parentElement;
      if (/auto|scroll/.test(getComputedStyle(parent).overflowX)) el = parent;
      if (seen.indexOf(el) === -1) seen.push(el);
    });
    document.documentElement.classList.add('anim');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        io.unobserve(el);
        el.classList.add('is-in');
        // Hand the element back to its own hover transitions once it has arrived
        el.addEventListener('animationend', function () {
          el.classList.remove('reveal', 'is-in');
          el.style.removeProperty('--d');
        }, { once: true });
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    seen.forEach(function (el) {
      var sibs = Array.prototype.filter.call(el.parentElement.children, function (c) { return seen.indexOf(c) !== -1; });
      var i = sibs.indexOf(el);
      if (i > 0) el.style.setProperty('--d', Math.min(i, 5) * 0.09 + 's');
      el.classList.add('reveal');
      io.observe(el);
    });

    // Count the hero numbers up from zero (the real value is already in the HTML)
    document.querySelectorAll('.hero-stats .stat strong').forEach(function (el) {
      var final = el.textContent;
      var match = final.match(/\d+(?:\.\d+)?/);
      if (!match) return;
      var target = parseFloat(match[0]);
      var decimals = (match[0].split('.')[1] || '').length;
      var start = null, duration = 1400, delay = 500;
      el.textContent = final.replace(match[0], (0).toFixed(decimals));
      function tick(now) {
        if (start === null) start = now + delay;
        var p = Math.min(Math.max((now - start) / duration, 0), 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = p < 1 ? final.replace(match[0], (target * eased).toFixed(decimals)) : final;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  /* ---- Highlight today in the hours table ---- */
  var today = document.querySelector('.hours tr[data-day="' + new Date().getDay() + '"]');
  if (today) today.classList.add('is-today');

  /* ---- Footer year ---- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
