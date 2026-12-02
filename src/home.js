/* PS Motor — interactions de la page d'accueil.
   Filtres de la grille « Arrivées récentes » + recherche du hero.
   Ne touche à aucune autre page : tout est scopé sur [data-kl-grid]. */

const grid = document.querySelector('[data-kl-grid]');

if (grid) {
  const cards = Array.from(grid.querySelectorAll('[data-kl-card]'));
  const tabs = Array.from(document.querySelectorAll('[data-kl-filter]'));
  const chips = Array.from(document.querySelectorAll('[data-kl-chip]'));
  const empty = document.querySelector('[data-kl-empty]');
  const count = document.querySelector('[data-kl-count]');
  const form = document.querySelector('[data-kl-search]');

  const textInput = document.querySelector('#kl-q');
  const typeSelect = document.querySelector('#kl-type');
  const brandSelect = document.querySelector('#kl-brand');
  const colorSelect = document.querySelector('#kl-color');

  let activeCat = 'all';

  const normalize = (value) =>
    value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

  const matches = (card) => {
    const cat = card.dataset.cat || '';
    if (activeCat !== 'all' && cat !== activeCat) {
      return false;
    }

    if (typeSelect && typeSelect.value && cat !== typeSelect.value) {
      return false;
    }

    if (brandSelect && brandSelect.value && (card.dataset.brand || '') !== brandSelect.value) {
      return false;
    }

    if (colorSelect && colorSelect.value && !(card.dataset.color || '').split(/\s+/).includes(colorSelect.value)) {
      return false;
    }

    const query = textInput ? normalize(textInput.value.trim()) : '';
    if (query) {
      const haystack = normalize(`${card.dataset.search || ''} ${card.textContent || ''}`);
      if (!haystack.includes(query)) {
        return false;
      }
    }

    return true;
  };

  const render = () => {
    let visible = 0;

    cards.forEach((card) => {
      const show = matches(card);
      card.hidden = !show;
      if (show) {
        visible += 1;
      }
    });

    if (empty) {
      empty.hidden = visible !== 0;
    }

    if (count) {
      count.textContent =
        visible === 0
          ? 'Aucun véhicule ne correspond'
          : `${visible} véhicule${visible > 1 ? 's' : ''} affiché${visible > 1 ? 's' : ''} sur ${cards.length}`;
    }

    tabs.forEach((tab) => {
      tab.setAttribute('aria-pressed', String(tab.dataset.klFilter === activeCat));
    });
  };

  const setCat = (cat) => {
    activeCat = cat;
    if (typeSelect) {
      typeSelect.value = '';
    }
    render();
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      setCat(tab.dataset.klFilter || 'all');
    });
  });

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const cat = chip.dataset.klChip || 'all';
      if (typeSelect) {
        typeSelect.value = '';
      }
      if (textInput) {
        textInput.value = '';
      }
      if (brandSelect) {
        brandSelect.value = '';
      }
      if (colorSelect) {
        colorSelect.value = '';
      }
      setCat(cat);
      document.getElementById('arrivees')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    activeCat = 'all';
    render();
    document.getElementById('arrivees')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  form?.addEventListener('reset', () => {
    activeCat = 'all';
    window.setTimeout(render, 0);
  });

  [textInput, typeSelect, brandSelect, colorSelect].forEach((field) => {
    field?.addEventListener('input', () => {
      activeCat = 'all';
      render();
    });
    field?.addEventListener('change', () => {
      activeCat = 'all';
      render();
    });
  });

  render();
}

const catCarousel = document.querySelector('[data-kl-cat-carousel]');

if (catCarousel) {
  const pills = Array.from(catCarousel.querySelectorAll('.kl-cats__pill'));
  const thumbs = Array.from(catCarousel.querySelectorAll('.kl-cats__thumb'));
  const prevBtns = Array.from(catCarousel.querySelectorAll('[data-cat-prev]'));
  const nextBtns = Array.from(catCarousel.querySelectorAll('[data-cat-next]'));

  const prevImg = catCarousel.querySelector('[data-cat-prev-img]');
  const prevLabel = catCarousel.querySelector('[data-cat-prev-label]');
  const activeImg = catCarousel.querySelector('[data-cat-active-img]');
  const activeModel = catCarousel.querySelector('[data-cat-active-model]');
  const activeLabel = catCarousel.querySelector('[data-cat-active-label]');
  const nextImg = catCarousel.querySelector('[data-cat-next-img]');
  const nextLabel = catCarousel.querySelector('[data-cat-next-label]');

  const items = [
    { cat: 'Berline Sport', model: 'Changan UNI-V' },
    { cat: 'SUV Luxe', model: 'Mercedes-Benz GLE' },
    { cat: '4x4', model: 'Jetour Traveller T2' },
    { cat: 'SUV Compact', model: 'Landwind X7 2.0T' },
    { cat: 'Crossover', model: 'Mazda CX-5' },
    { cat: 'Grand SUV', model: 'Skynomad SUV' },
    { cat: 'Berline Hybride', model: 'Toyota Camry SE Hybrid' },
    { cat: 'SUV Familial', model: 'Zotye T700' },
  ].map((item, idx) => ({
    ...item,
    src: thumbs[idx]?.querySelector('img')?.getAttribute('src') || '',
  }));

  let current = 0;

  const updateCarousel = (index) => {
    const total = items.length;
    current = ((index % total) + total) % total;
    const prevIdx = (current - 1 + total) % total;
    const nextIdx = (current + 1) % total;

    const prevItem = items[prevIdx];
    const currItem = items[current];
    const nextItem = items[nextIdx];

    if (prevImg) {
      prevImg.src = prevItem.src;
      prevImg.alt = prevItem.model;
    }
    if (prevLabel) prevLabel.textContent = prevItem.cat;

    if (activeImg) {
      activeImg.src = currItem.src;
      activeImg.alt = currItem.model;
    }
    if (activeModel) activeModel.textContent = currItem.model;
    if (activeLabel) activeLabel.textContent = `${currItem.cat} · Disponible`;

    if (nextImg) {
      nextImg.src = nextItem.src;
      nextImg.alt = nextItem.model;
    }
    if (nextLabel) nextLabel.textContent = nextItem.cat;

    pills.forEach((pill, i) => {
      const isAct = i === current;
      pill.classList.toggle('is-active', isAct);
      pill.setAttribute('aria-selected', String(isAct));
    });

    thumbs.forEach((thumb, i) => {
      thumb.classList.toggle('is-active', i === current);
    });
  };

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      updateCarousel(Number(pill.dataset.catIdx || 0));
    });
  });

  thumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      updateCarousel(Number(thumb.dataset.catIdx || 0));
    });
  });

  prevBtns.forEach((btn) => {
    btn.addEventListener('click', () => updateCarousel(current - 1));
  });

  nextBtns.forEach((btn) => {
    btn.addEventListener('click', () => updateCarousel(current + 1));
  });

  updateCarousel(0);
}
