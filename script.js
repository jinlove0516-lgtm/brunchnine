/* BRUNCH9 · 브런치나인 마곡점 */
(function () {
  'use strict';

  /* ---------- header on scroll ---------- */
  var header = document.querySelector('.site-header');
  var onScroll = function () {
    if (window.scrollY > 8) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- mobile nav ---------- */
  var toggle = document.getElementById('menuToggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    var closeNav = function () {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', '메뉴 열기');
    };
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });
    document.addEventListener('click', function (e) {
      if (!nav.classList.contains('open')) return;
      if (nav.contains(e.target) || toggle.contains(e.target)) return;
      closeNav();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 860) closeNav();
    });
  }

  /* ---------- reveal on scroll ---------- */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el, i) {
      el.style.transitionDelay = (Math.min(i % 4, 3) * 60) + 'ms';
      io.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- today hours (Asia/Seoul) ---------- */
  var HOURS = {
    0: [600, 1260], // Sunday    10:00 - 21:00
    1: [600, 1260], // Monday    10:00 - 21:00
    2: [600, 960],  // Tuesday   10:00 - 16:00
    3: [600, 1260],
    4: [600, 1260],
    5: [600, 1260],
    6: [600, 1260]
  };

  function seoulNow() {
    var parts;
    try {
      parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Seoul',
        weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false
      }).formatToParts(new Date());
    } catch (e) {
      return null;
    }
    var map = {};
    parts.forEach(function (p) { map[p.type] = p.value; });
    var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    var day = days[map.weekday];
    var hour = parseInt(map.hour, 10) % 24;
    var minute = parseInt(map.minute, 10);
    if (isNaN(day) || isNaN(hour) || isNaN(minute)) return null;
    return { day: day, minutes: hour * 60 + minute };
  }

  function fmt(mins) {
    var h = Math.floor(mins / 60), m = mins % 60;
    return h + ':' + (m < 10 ? '0' + m : m);
  }

  var now = seoulNow();
  if (now) {
    var rows = document.querySelectorAll('#hoursTable tr[data-day]');
    rows.forEach(function (row) {
      if (parseInt(row.getAttribute('data-day'), 10) === now.day) {
        row.classList.add('today');
      }
    });

    var stateEl = document.getElementById('openState');
    if (stateEl) {
      var range = HOURS[now.day];
      var open = range[0], close = range[1];
      if (now.minutes < open) {
        stateEl.textContent = fmt(open) + ' 오픈';
        stateEl.setAttribute('data-state', 'closed');
      } else if (now.minutes < close) {
        var left = close - now.minutes;
        stateEl.textContent = left <= 60 ? '곧 마감 · ' + fmt(close) + '까지' : '지금 영업 중';
        stateEl.setAttribute('data-state', 'open');
      } else {
        stateEl.textContent = '오늘 영업 종료';
        stateEl.setAttribute('data-state', 'closed');
      }
    }
  }

  /* ---------- year ---------- */
  var yearEl = document.querySelector('.footer-bottom p');
  if (yearEl) {
    var y = new Date().getFullYear();
    yearEl.textContent = '© ' + y + ' BRUNCH NINE MAKGOK. All rights reserved.';
  }
})();
