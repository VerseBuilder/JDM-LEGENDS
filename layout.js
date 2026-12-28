// Barra lateral y footer compartidos por las tres páginas.
// Para cambiar un enlace o un texto, edítalo aquí una sola vez.
(function () {
  const page = document.body.dataset.page; // 'catalog' | 'detail' | 'developer'
  const MOBILE_QUERY = '(max-width: 960px)';

  // ---------- Íconos (SVG de línea) ----------
  const svg = (paths) =>
    `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

  const ICON = {
    grid: svg('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'),
    search: svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    heart: svg('<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>'),
    tag: svg('<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".6" fill="currentColor"/>'),
    gear: svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'),
    info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 16v-4"/><path d="M12 8h.01"/>'),
    code: svg('<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>'),
    mail: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
    help: svg('<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2.5-3 4"/><path d="M12 17h.01"/>'),
    menu: svg('<path d="M4 6h16M4 12h16M4 18h16"/>'),
    close: svg('<path d="M6 6l12 12M18 6 6 18"/>')
  };

  // ---------- Barra lateral ----------
  // href = enlace real. Sin href = opción de mentira (no hace nada).
  const SIDEBAR_GROUPS = [
    [
      { label: 'Catálogo', icon: 'grid', href: 'index.html#catalogo', activeOn: ['catalog', 'detail'] },
      { label: 'Buscar', icon: 'search' },
      { label: 'Favoritos', icon: 'heart' },
      { label: 'Marcas', icon: 'tag' }
    ],
    [
      { label: 'Ajustes', icon: 'gear' },
      { label: 'Sobre nosotros', icon: 'info' },
      { label: 'Desarrollador', icon: 'code', href: 'desarrollador.html', activeOn: ['developer'] },
      { label: 'Contacto', icon: 'mail' },
      { label: 'Ayuda', icon: 'help' }
    ]
  ];

  function sidebarItem(item) {
    const active = item.activeOn && item.activeOn.includes(page);
    const inner = `${ICON[item.icon]}<span>${item.label}</span>`;
    if (item.href) {
      return `<a class="side-item${active ? ' is-active' : ''}" href="${item.href}"${active ? ' aria-current="page"' : ''}>${inner}</a>`;
    }
    return `<button type="button" class="side-item" data-fake title="Próximamente">${inner}</button>`;
  }

  const sidebar = document.getElementById('sidebar');
  if (sidebar) {
    sidebar.innerHTML = `
      <nav class="sidebar-nav" aria-label="Menú principal">
        ${SIDEBAR_GROUPS.map(group => `
          <ul class="sidebar-group">
            ${group.map(item => `<li>${sidebarItem(item)}</li>`).join('')}
          </ul>
        `).join('')}
      </nav>
    `;
  }

  // ---------- Footer ----------
  const link = (label, href) =>
    href
      ? `<li><a class="footer-link" href="${href}">${label}</a></li>`
      : `<li><button type="button" class="footer-link" data-fake>${label}</button></li>`;

  const footer = document.getElementById('siteFooter');
  if (footer) {
    footer.innerHTML = `
      <div class="footer-inner">
        <div class="footer-columns">
          <div class="footer-brand">
            <a href="index.html" class="brand">
              <span class="brand-badge">JDM</span>
              <span class="brand-name">LEGENDS</span>
            </a>
            <p>Catálogo de leyendas del motor japonés.</p>
            <span class="kanji-tag" lang="ja">伝説の車</span>
          </div>

          <div class="footer-col">
            <h3 class="footer-title">Modelos</h3>
            <ul>
              ${link('Todos los autos', 'index.html#catalogo')}
              ${link('Clásicos de los 60 y 80')}
              ${link('Leyendas de los 90')}
              ${link('Modernos')}
            </ul>
          </div>

          <div class="footer-col">
            <h3 class="footer-title">Información</h3>
            <ul>
              ${link('Sobre nosotros')}
              ${link('Política de privacidad')}
              ${link('Términos y condiciones')}
              ${link('Desarrollador', 'desarrollador.html')}
            </ul>
          </div>

          <div class="footer-col">
            <h3 class="footer-title">Servicio al cliente</h3>
            <ul>
              ${link('Contacto')}
              ${link('Preguntas frecuentes')}
              ${link('Soporte')}
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} JDM LEGENDS. Todos los derechos reservados.</span>
          <a class="footer-link" href="desarrollador.html">Hecho por Raúl Olmos</a>
        </div>
      </div>
    `;
  }

  // ---------- Altura del navbar (para que la barra lateral quede justo debajo) ----------
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const setNavHeight = () =>
      document.documentElement.style.setProperty('--navbar-h', `${navbar.offsetHeight}px`);
    setNavHeight();
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(setNavHeight).observe(navbar);
    } else {
      window.addEventListener('resize', setNavHeight);
    }
  }

  // ---------- Menú lateral en pantallas pequeñas (botón + panel) ----------
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'sidebar-toggle';
  toggle.setAttribute('aria-controls', 'sidebar');
  // Los dos íconos van fijos; el CSS muestra uno u otro (no se reemplaza el contenido al hacer clic)
  toggle.innerHTML = `<span class="icon-menu">${ICON.menu}</span><span class="icon-close">${ICON.close}</span>`;

  const backdrop = document.createElement('div');
  backdrop.className = 'sidebar-backdrop';

  function setDrawer(open) {
    document.body.classList.toggle('sidebar-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }

  setDrawer(false);
  document.body.append(backdrop, toggle);

  toggle.addEventListener('click', () => setDrawer(!document.body.classList.contains('sidebar-open')));
  backdrop.addEventListener('click', () => setDrawer(false));

  window.matchMedia(MOBILE_QUERY).addEventListener('change', (e) => {
    if (!e.matches) setDrawer(false);
  });

  // ---------- Tecla Esc ----------
  // 1) Si el menú móvil está abierto, Esc lo cierra (y nada más).
  // 2) En la página del desarrollador, Esc vuelve al catálogo.
  // (En el detalle, Esc ya vuelve al catálogo desde app.js.)
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;

    if (document.body.classList.contains('sidebar-open')) {
      setDrawer(false);
      e.stopImmediatePropagation();
      return;
    }

    if (page === 'developer') {
      window.location.href = 'index.html';
    }
  });
})();
