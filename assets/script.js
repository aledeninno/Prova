// Tema (dark/light) con persistenza
(function() {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const key = 'pref-theme';
  const saved = localStorage.getItem(key);
  if (saved) root.dataset.theme = saved;
  toggle?.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    localStorage.setItem(key, next);
  });
})();

// Mobile nav
document.querySelector('.nav-toggle')?.addEventListener('click', (e) => {
  const btn = e.currentTarget;
  const menu = document.getElementById('menu');
  const expanded = btn.getAttribute('aria-expanded') === 'true';
  btn.setAttribute('aria-expanded', String(!expanded));
  menu.classList.toggle('open');
});

// Anno footer
document.getElementById('year').textContent = new Date().getFullYear();

// Cookie banner (solo informativo)
(function(){
  const key = 'cookie-ok';
  const banner = document.getElementById('cookie-banner');
  const btn = document.getElementById('cookie-accept');
  if (!localStorage.getItem(key)) banner.hidden = false;
  btn?.addEventListener('click', () => { localStorage.setItem(key, '1'); banner.hidden = true; });
})();
