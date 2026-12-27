(() => {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const nav = header.querySelector('nav');
  const toggle = header.querySelector('.menu-toggle');
  if (nav && toggle) {
    const setOpen = open => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.querySelector('.sr-only').textContent = open ? 'Fechar menu' : 'Abrir menu';
      nav.classList.toggle('is-open', open);
    };
    setOpen(false);
    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
    document.addEventListener('click', e => {
      if (!toggle.contains(e.target) && nav.classList.contains('is-open')) setOpen(false);
    });
    document.addEventListener('focusin', e => {
      if (!header.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
    window.addEventListener('resize', () => {
      if (!toggle.getClientRects().length) setOpen(false);
    });
  }
  const syncShadow = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
  window.addEventListener('scroll', syncShadow, {passive: true});
  syncShadow();
})();