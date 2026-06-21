/* ============================================================
   SMASH BURGER REPUBLIC — site behaviour
   ============================================================ */
(function () {
  'use strict';

  /* ---- Sticky nav background on scroll --------------------- */
  const nav = document.querySelector('.nav');
  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Mobile drawer --------------------------------------- */
  const burger  = document.querySelector('[data-burger]');
  const drawer  = document.querySelector('[data-drawer]');
  const scrim   = document.querySelector('[data-scrim]');
  const closeEls = document.querySelectorAll('[data-drawer-close]');

  const setDrawer = (open) => {
    if (!drawer) return;
    drawer.classList.toggle('open', open);
    if (scrim) scrim.classList.toggle('hidden', !open);
    burger?.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger?.addEventListener('click', () => setDrawer(!drawer.classList.contains('open')));
  scrim?.addEventListener('click', () => setDrawer(false));
  closeEls.forEach((el) => el.addEventListener('click', () => setDrawer(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setDrawer(false); });

  /* ---- Scroll reveal (IntersectionObserver) ---------------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  /* ---- Cart counter (localStorage demo) -------------------- */
  const CART_KEY = 'sbr_cart_count';
  const getCount = () => parseInt(localStorage.getItem(CART_KEY) || '0', 10);
  const renderCount = () => {
    const n = getCount();
    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      el.textContent = n;
      el.classList.toggle('hidden', n === 0);
    });
  };
  document.querySelectorAll('[data-add]').forEach((btn) => {
    btn.addEventListener('click', () => {
      localStorage.setItem(CART_KEY, String(getCount() + 1));
      renderCount();
      const label = btn.querySelector('[data-add-label]') || btn;
      const original = label.textContent;
      label.textContent = 'Added ✓';
      btn.classList.add('btn-gold');
      setTimeout(() => { label.textContent = original; btn.classList.remove('btn-gold'); }, 1200);
    });
  });
  renderCount();

  /* ---- FAQ accordion --------------------------------------- */
  document.querySelectorAll('.acc-item').forEach((item) => {
    const head = item.querySelector('.acc-head');
    head?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      item.classList.toggle('open', !isOpen);
      head.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  /* ---- Order page: collection / delivery toggle ------------ */
  const modeBtns = document.querySelectorAll('[data-mode]');
  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      modeBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('btn-primary', active);
        b.classList.toggle('btn-ghost', !active);
        b.setAttribute('aria-pressed', String(active));
      });
      const mode = btn.getAttribute('data-mode');
      document.querySelectorAll('[data-mode-panel]').forEach((panel) => {
        panel.classList.toggle('hidden', panel.getAttribute('data-mode-panel') !== mode);
      });
    });
  });

  /* ---- Demo form handlers (no backend) --------------------- */
  document.querySelectorAll('[data-demo-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = form.querySelector('[data-form-note]');
      if (note) { note.classList.remove('hidden'); }
      form.reset();
    });
  });

  /* ---- Image fallback (broken / offline) ------------------- */
  const FALLBACK = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="%23FF6A00"/><stop offset="0.6" stop-color="%23E11900"/>' +
    '<stop offset="1" stop-color="%23141416"/></linearGradient></defs>' +
    '<rect width="400" height="300" fill="url(%23g)"/>' +
    '<text x="50%" y="52%" fill="%23ffffff" font-family="Arial" font-size="26" font-weight="bold" ' +
    'text-anchor="middle" opacity="0.9">SMASH BURGER REPUBLIC</text></svg>'
  );
  document.querySelectorAll('img[data-food]').forEach((img) => {
    img.addEventListener('error', function handle() {
      this.removeEventListener('error', handle);
      this.src = FALLBACK;
    });
  });

  /* ---- Current year ---------------------------------------- */
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
