(function() {
  const burger = document.getElementById('burger');
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('backdrop');
  if (!burger || !sidebar) return;
  
  function toggleMenu(force) {
    const open = force !== undefined ? force : !sidebar.classList.contains('is-open');
    sidebar.classList.toggle('is-open', open);
    backdrop && backdrop.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', () => toggleMenu());
  backdrop && backdrop.addEventListener('click', () => toggleMenu(false));
  sidebar.querySelectorAll('.nav__link').forEach(l => l.addEventListener('click', () => toggleMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') toggleMenu(false); });
})();