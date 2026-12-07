document.addEventListener('DOMContentLoaded', () => {
  // Mega Menu
  const megaBtn = document.querySelector('.mega-btn');
  const megaMenu = document.getElementById('mega-menu');
  if (megaBtn && megaMenu) {
    megaBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = megaBtn.getAttribute('aria-expanded') === 'true';
      megaBtn.setAttribute('aria-expanded', String(!open));
      megaMenu.hidden = open;
    });
    document.addEventListener('click', (e) => {
      if (!megaMenu.hidden && !megaMenu.contains(e.target) && e.target !== megaBtn) {
        megaBtn.setAttribute('aria-expanded', 'false');
        megaMenu.hidden = true;
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !megaMenu.hidden) {
        megaBtn.setAttribute('aria-expanded', 'false');
        megaMenu.hidden = true;
        megaBtn.focus();
      }
    });
  }

  // Mobile Drawer
  const mobBtn = document.querySelector('.mobile-menu-btn');
  const mobDrawer = document.getElementById('mobile-drawer');
  if (mobBtn && mobDrawer) {
    mobBtn.addEventListener('click', () => {
      const open = mobBtn.getAttribute('aria-expanded') === 'true';
      mobBtn.setAttribute('aria-expanded', String(!open));
      mobDrawer.hidden = open;
    });
    mobDrawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mobBtn.setAttribute('aria-expanded', 'false');
        mobDrawer.hidden = true;
      });
    });
  }

  // Client-side filter for /providers/, /reviews/, /articles/
  const filterInput = document.getElementById('filter-q');
  const filterSelect = document.getElementById('filter-cat');
  const filterItems = document.querySelectorAll('[data-filter-item]');
  const emptyState = document.getElementById('filter-empty');
  if (filterItems.length && (filterInput || filterSelect)) {
    const applyFilter = () => {
      const q = (filterInput?.value || '').trim().toLowerCase();
      const cat = filterSelect?.value || '';
      let visible = 0;
      filterItems.forEach((el) => {
        const text = (el.getAttribute('data-search') || '').toLowerCase();
        const elCat = el.getAttribute('data-cat') || '';
        const matchQ = !q || text.includes(q);
        const matchC = !cat || elCat === cat;
        const show = matchQ && matchC;
        el.hidden = !show;
        if (show) visible++;
      });
      if (emptyState) emptyState.hidden = visible > 0;
    };
    filterInput?.addEventListener('input', applyFilter);
    filterSelect?.addEventListener('change', applyFilter);
  }
});
