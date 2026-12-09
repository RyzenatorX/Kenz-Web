(function () {
  'use strict';
  const root = document.documentElement;
  const modeToggle = document.querySelector('.js-mode-toggle');
  const modeText = document.querySelector('.js-mode-toggle-text');
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');

  /* ---- Theme ---- */
  function updateModeUI() {
    const isLight = root.classList.contains('light');
    if (modeText) modeText.textContent = isLight ? 'Switch to dark' : 'Switch to light';
    if (modeToggle) modeToggle.setAttribute('aria-pressed', String(isLight));
  }
  updateModeUI();

  if (modeToggle) {
    modeToggle.addEventListener('click', () => {
      root.classList.toggle('light');
      try { localStorage.setItem('kenzx-theme', root.classList.contains('light') ? 'light' : 'dark'); } catch (e) {}
      updateModeUI();
    });
  }

  /* ---- Mobile nav ---- */
  function closeNav() {
    if (!nav) return;
    nav.classList.remove('open');
    if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
  }

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target) && !navToggle.contains(e.target)) closeNav();
    });
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) closeNav(); });
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeNav(); });

  /* ---- Smooth scroll ---- */
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();

      const startPos = window.pageYOffset;
      const distance = target.getBoundingClientRect().top - 60; // header offset
      if (reduceMotion) { window.scrollTo(0, startPos + distance); return; }

      const duration = 950;
      let start = null;
      function step(ts) {
        if (start === null) start = ts;
        const p = Math.min((ts - start) / duration, 1);
        window.scrollTo(0, startPos + easeInOutCubic(p) * distance);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  });

  /* ---- Reveal on scroll ---- */
  const items = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('revealed'); io.unobserve(en.target); }
      });
    }, { threshold: 0.15 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('revealed'));
  }
})();
