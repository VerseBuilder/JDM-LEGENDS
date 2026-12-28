// Nombre de cada marca en japonés, para las etiquetas rojas
const BRAND_JP = {
  Nissan: '日産',
  Toyota: 'トヨタ',
  Honda: 'ホンダ',
  Mazda: 'マツダ',
  Mitsubishi: '三菱',
  Subaru: 'スバル',
  Lexus: 'レクサス'
};

document.addEventListener('DOMContentLoaded', () => {
  const pageType = document.body.dataset.page;
  const allCars = typeof AUTOS_DATA !== 'undefined' ? AUTOS_DATA : [];

  if (allCars.length === 0) {
    console.error('AUTOS_DATA no está disponible. Revisa que autos.js esté cargado antes de app.js.');
    const target = document.getElementById('catalogGrid') || document.querySelector('main');
    if (target) {
      target.innerHTML = `
        <div class="empty-state">
          <h3>No se pudieron cargar los vehículos</h3>
          <p>Falta el archivo autos.js o no está en la misma carpeta que los archivos .html.</p>
        </div>
      `;
    }
    return;
  }

  // ==========================================
  // PÁGINA 1: CATÁLOGO (index.html)
  // ==========================================
  if (pageType === 'catalog') {
    const catalogGrid = document.getElementById('catalogGrid');
    const searchInput = document.getElementById('searchInput');
    const resultsCount = document.getElementById('resultsCount');
    const filterButtons = document.querySelectorAll('.filter-btn');

    let selectedBrand = 'Todas';
    let searchQuery = '';

    function renderCatalog() {
      const filtered = allCars.filter(car => {
        const matchesBrand =
          selectedBrand === 'Todas' ||
          car.marca.toLowerCase() === selectedBrand.toLowerCase();

        const matchesSearch =
          car.nombre.toLowerCase().includes(searchQuery) ||
          car.marca.toLowerCase().includes(searchQuery) ||
          car.motor.toLowerCase().includes(searchQuery) ||
          car.anio.includes(searchQuery);

        return matchesBrand && matchesSearch;
      });

      resultsCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'modelo' : 'modelos'}`;
      catalogGrid.innerHTML = '';

      if (filtered.length === 0) {
        catalogGrid.innerHTML = `
          <div class="empty-state">
            <h3>No se encontraron vehículos</h3>
            <p>Intenta buscar con otro nombre, motor o cambia el filtro de marca.</p>
          </div>
        `;
        return;
      }

      filtered.forEach(car => {
        const card = document.createElement('a');
        card.href = `detalle.html?id=${car.id}`;
        card.className = 'car-card';

        card.innerHTML = `
          <div class="card-image-box">
            <img
              src="${car.imagen}"
              alt="${car.nombre}"
              loading="lazy"
              onerror="this.style.visibility='hidden'"
            />
            ${BRAND_JP[car.marca] ? `<span class="kanji-tag kanji-tag--vertical card-kanji" lang="ja">${BRAND_JP[car.marca]}</span>` : ''}
            <span class="card-year-tag">${car.anio}</span>
          </div>
          <div class="card-content">
            <span class="card-brand">${car.marca}</span>
            <h2 class="card-title">${car.nombre}</h2>

            <div class="card-specs">
              <div class="spec-line">
                <span>Motor:</span>
                <strong>${car.motor.split(' ')[0]}</strong>
              </div>
              <div class="spec-line">
                <span>Potencia:</span>
                <strong>${car.potencia.split('(')[0].trim()}</strong>
              </div>
              <div class="spec-line">
                <span>Tracción:</span>
                <strong>${car.traccion.split('(')[0].trim()}</strong>
              </div>
            </div>

            <div class="card-footer">
              <span>Ver detalles</span>
              <span class="arrow">→</span>
            </div>
          </div>
        `;

        catalogGrid.appendChild(card);
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        renderCatalog();
      });
    }

    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedBrand = btn.dataset.brand;
        renderCatalog();
      });
    });

    renderCatalog();
  }

  // ==========================================
  // PÁGINA 2: DETALLE (detalle.html)
  // ==========================================
  if (pageType === 'detail') {
    const params = new URLSearchParams(window.location.search);
    const requestedId = parseInt(params.get('id'), 10);

    let currentIndex = allCars.findIndex(car => car.id === requestedId);
    if (currentIndex === -1) currentIndex = 0;

    const detailImage = document.getElementById('detailImage');
    const detailCounter = document.getElementById('detailCounter');
    const detailBrand = document.getElementById('detailBrand');
    const detailKanji = document.getElementById('detailKanji');
    const detailYear = document.getElementById('detailYear');
    const detailName = document.getElementById('detailName');
    const detailNickname = document.getElementById('detailNickname');
    const detailDescription = document.getElementById('detailDescription');
    const detailEngine = document.getElementById('detailEngine');
    const detailPower = document.getElementById('detailPower');
    const detailDrivetrain = document.getElementById('detailDrivetrain');
    const detailTransmission = document.getElementById('detailTransmission');

    const prevCarBtn = document.getElementById('prevCarBtn');
    const nextCarBtn = document.getElementById('nextCarBtn');
    const detailCard = document.querySelector('.detail-card');

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const CARD_CLASSES = ['out-to-left', 'out-to-right', 'in-from-left', 'in-from-right'];
    const CARD_OUT_MS = 170;
    let cardSwapTimeout;

    function exitDetail() {
      window.location.href = 'index.html';
    }

    if (detailImage) {
      detailImage.onerror = () => {
        detailImage.style.visibility = 'hidden';
      };
      detailImage.onload = () => {
        detailImage.style.visibility = 'visible';
      };
    }

    function triggerArrowPulse(btn) {
      if (!btn) return;
      btn.classList.remove('clicked');
      void btn.offsetWidth;
      btn.classList.add('clicked');

      clearTimeout(btn._pulseTimeout);
      btn._pulseTimeout = setTimeout(() => {
        btn.classList.remove('clicked');
      }, 280);
    }

    function goPrev() {
      triggerArrowPulse(prevCarBtn);
      showCar(currentIndex - 1, 'prev');
    }

    function goNext() {
      triggerArrowPulse(nextCarBtn);
      showCar(currentIndex + 1, 'next');
    }

    // Pinta los datos del auto actual en la tarjeta
    function renderCar() {
      const car = allCars[currentIndex];

      if (detailImage) {
        detailImage.src = car.imagen;
        detailImage.alt = car.nombre;
      }
      if (detailCounter) {
        detailCounter.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(allCars.length).padStart(2, '0')}`;
      }
      if (detailBrand) detailBrand.textContent = car.marca;
      if (detailKanji) {
        detailKanji.textContent = BRAND_JP[car.marca] || '';
        detailKanji.hidden = !BRAND_JP[car.marca];
      }
      if (detailYear) detailYear.textContent = car.anio;
      if (detailName) detailName.textContent = car.nombre;
      if (detailNickname) detailNickname.textContent = `"${car.apodo}"`;
      if (detailDescription) detailDescription.textContent = car.descripcion;
      if (detailEngine) detailEngine.textContent = car.motor;
      if (detailPower) detailPower.textContent = car.potencia;
      if (detailDrivetrain) detailDrivetrain.textContent = car.traccion;
      if (detailTransmission) detailTransmission.textContent = car.transmision;
    }

    // La tarjeta sale hacia un lado y el siguiente auto entra desde el lado contrario
    function animateCardSwap(direction) {
      clearTimeout(cardSwapTimeout);

      if (!detailCard || !direction || prefersReducedMotion) {
        renderCar();
        return;
      }

      const outClass = direction === 'next' ? 'out-to-left' : 'out-to-right';
      const inClass = direction === 'next' ? 'in-from-right' : 'in-from-left';

      detailCard.classList.remove(...CARD_CLASSES);
      void detailCard.offsetWidth;
      detailCard.classList.add(outClass);

      cardSwapTimeout = setTimeout(() => {
        renderCar();
        detailCard.classList.remove(...CARD_CLASSES);
        void detailCard.offsetWidth;
        detailCard.classList.add(inClass);
      }, CARD_OUT_MS);
    }

    function showCar(index, direction) {
      if (index < 0) index = allCars.length - 1;
      if (index >= allCars.length) index = 0;
      currentIndex = index;

      const car = allCars[currentIndex];

      try {
        window.history.replaceState({}, '', `detalle.html?id=${car.id}`);
      } catch (err) {
        // Chromium/Brave bloquean replaceState al abrir el archivo directo (file://).
        // La URL no se actualiza, pero la página debe seguir funcionando.
      }
      document.title = `${car.nombre} | JDM LEGENDS`;

      // Precarga la imagen mientras la tarjeta sale, para que no parpadee la anterior
      const preload = new Image();
      preload.src = car.imagen;

      animateCardSwap(direction);
    }

    showCar(currentIndex);

    if (prevCarBtn) {
      prevCarBtn.addEventListener('click', goPrev);
    }

    if (nextCarBtn) {
      nextCarBtn.addEventListener('click', goNext);
    }

    // Salir al hacer clic en áreas vacías / fuera de la tarjeta y de las flechas
    document.addEventListener('click', (e) => {
      const clickedArrow = e.target.closest('#prevCarBtn, #nextCarBtn');
      const clickedCard = e.target.closest('.detail-card');
      const clickedNavLink = e.target.closest('a');
      const clickedShell = e.target.closest('.sidebar, .sidebar-toggle, .sidebar-backdrop, .site-footer');

      if (!clickedArrow && !clickedCard && !clickedNavLink && !clickedShell) {
        exitDetail();
      }
    });

    // Teclado: flechas animan y cambian de auto; Escape sale al catálogo
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'Escape') {
        exitDetail();
      }
    });
  }
});
