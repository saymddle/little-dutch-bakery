{
  const btn = document.getElementById('menu-btn');
  const nav = document.getElementById('mnav');
  if (btn && nav) {
    btn.addEventListener('click', () => { const open = nav.hidden; nav.hidden = !open; btn.setAttribute('aria-expanded', String(open)); });
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) { nav.hidden = true; btn.setAttribute('aria-expanded', 'false'); } });
  }
}
