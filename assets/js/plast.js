// Экспериментальная версия: меню, окна специалистов, лисёнок в вопросах.
(() => {
  const y = document.getElementById('y'); if (y) y.textContent = new Date().getFullYear();
  const burger = document.getElementById('burger'), mnav = document.getElementById('mnav');
  if (burger && mnav) {
    const set = open => { mnav.hidden = !open; burger.setAttribute('aria-expanded', String(open)); };
    burger.addEventListener('click', () => set(mnav.hidden));
    mnav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => set(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !mnav.hidden) { set(false); burger.focus(); } });
  }
  document.querySelectorAll('[data-dialog]').forEach(card => card.addEventListener('click', () => {
    const d = document.getElementById(card.dataset.dialog); if (d && d.showModal) d.showModal();
  }));
  document.querySelectorAll('.specialist-dialog').forEach(d => {
    const c = d.querySelector('.dialog-close'); if (c) c.addEventListener('click', () => d.close());
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
  });
  const faq = document.getElementById('faq');
  if (faq) faq.addEventListener('toggle', () => faq.classList.toggle('is-open', !!faq.querySelector('details[open]')), true);
})();
