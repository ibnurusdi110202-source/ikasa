(() => {
  const sections = [
    { id: 'home', label: 'Home' },
    { id: 'profil', label: 'Profil' },
    { id: 'kegiatan', label: 'Kegiatan' },
    { id: 'struktur', label: 'Struktur' },
    { id: 'galeri', label: 'Galeri' },
    { id: 'kontak', label: 'Kontak' }
  ];

  const header = document.querySelector('[data-header]');
  const mobileToggle = document.querySelector('[data-mobile-toggle]');
  const mobileDrawer = document.querySelector('[data-mobile-drawer]');

  function setActiveSection(id) {
    // Update header nav state
    document.querySelectorAll('[data-nav-link]').forEach(a => {
      const href = a.getAttribute('href');
      const target = href ? href.replace('#', '') : '';
      a.setAttribute('aria-current', target === id ? 'page' : 'false');
    });

    // Ensure corresponding section is in view (best-effort)
    const el = document.getElementById(id);
    if (el) {
      el.classList.add('in-view');
      setTimeout(() => el.classList.remove('in-view'), 600);
    }
  }

  // Smooth scroll + active link handling
  document.addEventListener('click', (e) => {
    const link = e.target.closest('[data-nav-link]');
    if (!link) return;

    const href = link.getAttribute('href');
    if (!href || !href.startsWith('#')) return;

    e.preventDefault();
    const id = href.slice(1);
    const target = document.getElementById(id);
    if (!target) return;

    setActiveSection(id);

    const y = target.getBoundingClientRect().top + window.scrollY - (header?.offsetHeight ?? 70) - 10;
    window.scrollTo({ top: y, behavior: 'smooth' });

    if (mobileDrawer && mobileDrawer.classList.contains('open')) {
      mobileDrawer.classList.remove('open');
    }
  });

  // Mobile drawer
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      mobileDrawer.classList.toggle('open');
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      const t = e.target;
      if (!mobileDrawer.classList.contains('open')) return;
      if (t === mobileToggle || mobileToggle.contains(t)) return;
      if (t.closest('[data-mobile-drawer]')) return;
      mobileDrawer.classList.remove('open');
    });
  }

  // Scroll spy (simple)
  const obs = new IntersectionObserver((entries) => {
    const visible = entries
      .filter(en => en.isIntersecting)
      .sort((a, b) => (b.intersectionRatio - a.intersectionRatio));

    if (visible.length) {
      const id = visible[0].target.id;
      setActiveSection(id);
    }
  }, { root: null, threshold: [0.2, 0.35, 0.5] });

  sections.forEach(s => {
    const el = document.getElementById(s.id);
    if (el) obs.observe(el);
  });

  // Init active state
  setActiveSection('home');
})();

