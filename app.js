(function () {
  'use strict';

  var doc = document;
  var header = doc.getElementById('site-header');
  var burger = doc.querySelector('.burger');
  var mobileMenu = doc.getElementById('mobile-menu');
  var toTop = doc.querySelector('.to-top');

  function onScrollHeader() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 8);
    if (toTop) toTop.classList.toggle('is-visible', y > 700);
  }

  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Mobile menu
  function closeMenu() {
    if (!mobileMenu || !burger) return;
    mobileMenu.hidden = true;
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Открыть меню');
  }

  if (burger && mobileMenu) {
    burger.addEventListener('click', function () {
      var isOpen = burger.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeMenu();
      } else {
        mobileMenu.hidden = false;
        burger.setAttribute('aria-expanded', 'true');
        burger.setAttribute('aria-label', 'Закрыть меню');
      }
    });

    mobileMenu.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu();
    });

    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });

    doc.addEventListener('click', function (e) {
      if (!mobileMenu.hidden && !e.target.closest('.site-header')) closeMenu();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 920) closeMenu();
    });
  }

  // Reveal on scroll
  var revealEls = Array.prototype.slice.call(doc.querySelectorAll('.reveal'));
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (revealEls.length && 'IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Counters
  function formatNum(n) {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
  }

  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (isNaN(target)) return;
    if (reduceMotion) { el.textContent = formatNum(target); return; }
    var start = null;
    var dur = 1300;
    function tick(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = formatNum(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  var counters = Array.prototype.slice.call(doc.querySelectorAll('[data-count]'));
  if (counters.length && 'IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(function (el) {
      el.textContent = formatNum(parseInt(el.getAttribute('data-count'), 10) || 0);
    });
  }

  // Billing toggle (30 / 90 days)
  var periodBtns = Array.prototype.slice.call(doc.querySelectorAll('.period-btn'));
  function setPeriod(days) {
    periodBtns.forEach(function (btn) {
      var active = btn.getAttribute('data-period') === String(days);
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    Array.prototype.slice.call(doc.querySelectorAll('[data-rub-30]')).forEach(function (el) {
      el.textContent = el.getAttribute('data-rub-' + days) + ' ₽';
    });
    Array.prototype.slice.call(doc.querySelectorAll('[data-stars-30]')).forEach(function (el) {
      el.textContent = 'или ' + el.getAttribute('data-stars-' + days) + ' ★';
    });
    Array.prototype.slice.call(doc.querySelectorAll('[data-sub-30]')).forEach(function (el) {
      el.textContent = el.getAttribute('data-sub-' + days);
    });
  }

  periodBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setPeriod(parseInt(btn.getAttribute('data-period'), 10));
    });
  });

  // FAQ: keep one item open at a time
  var faqItems = Array.prototype.slice.call(doc.querySelectorAll('.faq-item'));
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (item.open) {
        faqItems.forEach(function (other) {
          if (other !== item) other.open = false;
        });
      }
    });
  });

  // Active nav link
  var navLinks = Array.prototype.slice.call(doc.querySelectorAll('.nav-desktop a[href^="#"]'));
  var sections = navLinks
    .map(function (link) { return doc.getElementById(link.getAttribute('href').slice(1)); })
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    var sio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (s) { sio.observe(s); });
  }
})();
