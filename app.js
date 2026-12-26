/**
 * DataLab EMINES — Static Bilingual Website (FR / EN)
 * Zero-dependency HTML/CSS/JS built for GitHub Pages (data-lab.ma).
 */

(function () {
  'use strict';

  /* ========================================================================
     1. BILINGUAL DICTIONARY & VERIFIED CONTENT
     ======================================================================== */

  const LOGO_SRC = {
    light: 'assets/logos/color/logo_rect_transparent_black_txt_datalab.svg',
    dark: 'assets/logos/color/logo_rect_transparent_white_txt_datalab.svg',
  };

  const TRANSLATIONS = {
    fr: {
      meta: {
        title: 'DataLab EMINES',
      },
      nav: {
        home: 'Accueil',
        about: 'Le club',
        events: 'Événements',
        projects: 'Projets',
      },
      about: {
        title: 'Le club',
        descriptionHtml:
          "Fondé en juin 2019 à l'<a class=\"brand-inline-link\" href=\"https://www.emines-ingenieur.org/\" target=\"_blank\" rel=\"noopener noreferrer\">EMINES</a>, DataLab est le club étudiant de l'<a class=\"brand-inline-link\" href=\"https://www.um6p.ma/\" target=\"_blank\" rel=\"noopener noreferrer\">UM6P</a> dédié à la science des données et à l'intelligence artificielle. Fort d'une quarantaine de membres actifs, il assure la formation technique de sa communauté à travers des ateliers spécialisés et des compétitions en analyse de données et en apprentissage automatique.",
        copyEmailTitle: "Copier l'adresse e-mail",
        copied: 'Copié',
        boardTitle: 'Bureau actuel',
      },
      events: {
        title: 'Événements',
        learnMore: 'En savoir plus',
      },
      projects: {
        message: 'Nos projets sont encore en construction. Ils seront présentés ici très bientôt.',
        return: 'Retour à la page principale',
      },
    },
    en: {
      meta: {
        title: 'DataLab EMINES',
      },
      nav: {
        home: 'Home',
        about: 'The Club',
        events: 'Events',
        projects: 'Projects',
      },
      about: {
        title: 'The Club',
        descriptionHtml:
          'Founded in June 2019 at <a class="brand-inline-link" href="https://www.emines-ingenieur.org/" target="_blank" rel="noopener noreferrer">EMINES</a>, DataLab is the <a class="brand-inline-link" href="https://www.um6p.ma/" target="_blank" rel="noopener noreferrer">UM6P</a> student club dedicated to data science and artificial intelligence. Bringing together over forty active members, the club delivers hands-on technical training through specialized workshops and competitions in data analytics and machine learning.',
        copyEmailTitle: 'Copy email address',
        copied: 'Copied',
        boardTitle: 'Current Board',
      },
      events: {
        title: 'Events',
        learnMore: 'Learn more',
      },
      projects: {
        message: "We're still working on our projects. Expect them here soon.",
        return: 'Return to main page',
      },
    },
  };

  /* Executive Board (Mandat 2026–2027) */
  const EXECUTIVE_BOARD = [
    {
      role: { fr: 'Président', en: 'President' },
      firstName: 'Aymane',
      lastName: 'Amasrour',
      photo: 'assets/web/board/aymane_amasrour.png',
    },
    {
      role: { fr: 'Vice-président', en: 'Vice President' },
      firstName: 'Youssef',
      lastName: 'Benabdellah',
      photo: 'assets/web/board/youssef_benabdellah.png',
    },
    {
      role: { fr: 'Secrétaire général', en: 'General Secretary' },
      firstName: 'Taha',
      lastName: 'Ouadine',
      photo: 'assets/web/board/taha_ouadine.png',
    },
  ];

  /* 4 Pôles (alternating full-bleed bands) */
  const POLES = [
    {
      id: 'comm',
      title: {
        fr: 'Pôle Communication & Sponsoring',
        en: 'Communication & Sponsoring',
      },
      bandClass: 'band--surface',
      members: [
        { firstName: 'Mohamed', lastName: 'Amri', photo: 'assets/web/board/mohamed_amri.png' },
        { firstName: 'Mohamed Adam', lastName: 'Saïdi', photo: 'assets/web/board/mohamed_adam_saidi.png' },
        { firstName: 'Samy', lastName: 'Youssoufine', photo: 'assets/web/board/samy_youssoufine.png' },
      ],
    },
    {
      id: 'workshops',
      title: {
        fr: 'Pôle Workshops',
        en: 'Workshops',
      },
      bandClass: 'band--alt',
      members: [
        { firstName: 'Yasmine', lastName: 'Aalla', photo: 'assets/web/board/yasmine_aalla.png' },
        { firstName: 'Adam', lastName: 'Lachkar', photo: 'assets/web/board/adam_lachkar.png' },
        { firstName: 'Yasmine', lastName: 'Machkour', photo: 'assets/web/board/yasmine_machkour.png' },
      ],
    },
    {
      id: 'projects',
      title: {
        fr: 'Pôle Projets',
        en: 'Projects',
      },
      bandClass: 'band--surface',
      members: [
        { firstName: 'Saad', lastName: 'Boualam', photo: 'assets/web/board/saad_boualam.png' },
        { firstName: 'Mohamed Amine', lastName: 'Oubella', photo: 'assets/web/board/mohamed_amine_oubella.png' },
        { firstName: 'Jad', lastName: 'Lassiri', photo: 'assets/web/board/jad_lassiri.png' },
      ],
    },
    {
      id: 'events-pole',
      title: {
        fr: 'Pôle Évènementiel',
        en: 'Events',
      },
      bandClass: 'band--alt',
      twoColumns: true,
      members: [
        { firstName: 'Amayas', lastName: 'Lakhsassi', photo: 'assets/web/board/anas_lakhsassi.png' },
        { firstName: 'Ahmed', lastName: 'Mabrouki', photo: 'assets/web/board/ahmed_mebrouki.png' },
      ],
    },
  ];

  /* Past Events only (no filters, no Data Center Visit) */
  const EVENTS = [
    {
      slug: 'udsc-2026',
      hasModal: true,
      title: { fr: 'UDSC 2026', en: 'UDSC 2026' },
      modalTitle: { fr: 'UDSC 2026 × PharmaHack', en: 'UDSC 2026 × PharmaHack' },
      shortDate: { fr: 'Oct. 2026', en: 'Oct. 2026' },
      fullDate: { fr: '2 – 4 octobre 2026', en: 'October 2–4, 2026' },
      summary: {
        fr: 'Édition conjointe UDSC × PharmaHack co-organisée avec E++ et PharmaVision : trois jours de compétition et un hackathon de 24 heures croisant IA et sciences pharmaceutiques.',
        en: 'Joint UDSC × PharmaHack edition co-hosted with E++ and PharmaVision: a three-day competition and 24-hour hackathon bridging AI and pharmaceutical sciences.',
      },
      description: {
        fr: "Organisée conjointement par DataLab, E++ et PharmaVision sur trois jours, cette édition UDSC × PharmaHack a réuni 75 participants répartis en 15 équipes pluridisciplinaires autour d'un hackathon intensif de 24 heures mêlant science des données, intelligence artificielle et sciences pharmaceutiques. Inscrite dans l'écosystème compétitif de l'UM6P, l'épreuve servait également d'étape qualificative vers la National Data Science Competition (NDSC).",
        en: "Co-organized over three days by DataLab, E++, and PharmaVision, this joint UDSC × PharmaHack edition brought together 75 participants across 15 multidisciplinary teams for an intensive 24-hour hackathon combining data science, artificial intelligence, and pharmaceutical sciences. Anchored in UM6P's competitive data science ecosystem, the event also served as a qualifying stage toward the National Data Science Competition (NDSC).",
      },
      cover: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=900&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=80',
      ],
    },
    {
      slug: 'ml-bootcamp',
      hasModal: false,
      title: { fr: 'ML Bootcamp', en: 'ML Bootcamp' },
      shortDate: { fr: 'Oct. 2024', en: 'Oct. 2024' },
      summary: {
        fr: "Atelier intensif ayant réuni une cinquantaine d'étudiants à l'EMINES pour maîtriser l'essentiel du pipeline data en Python : NumPy, Pandas, Seaborn, analyse exploratoire et prétraitement.",
        en: 'High-attendance hands-on workshop gathering around fifty students at EMINES to master the core Python data pipeline: NumPy, Pandas, Seaborn, exploratory data analysis, and preprocessing.',
      },
      cover: 'assets/web/ml_bootcamp.jpg',
    },
    {
      slug: 'ldsc-2023',
      hasModal: true,
      title: { fr: 'Local Data Science Challenge', en: 'Local Data Science Challenge' },
      modalTitle: { fr: 'Local Data Science Challenge (LDSC)', en: 'Local Data Science Challenge (LDSC)' },
      shortDate: { fr: 'Mars 2023', en: 'Mar. 2023' },
      fullDate: { fr: 'Mars 2023', en: 'March 2023' },
      summary: {
        fr: "Première édition du challenge interne de DataLab à l'UM6P, dédiée à la prédiction d'évaluations clients et à la recommandation de produits e-commerce.",
        en: "Inaugural edition of DataLab's internal challenge at UM6P, tackling customer rating prediction and e-commerce product recommendation.",
      },
      description: {
        fr: "Organisée par DataLab à l'échelle de l'UM6P, la première édition du Local Data Science Challenge (LDSC) a confronté les étudiants à une problématique concrète du commerce en ligne autour du cas « DataLab Store ». À partir d'un historique d'évaluations consommateurs, les participants ont conçu des modèles d'apprentissage automatique capables d'anticiper la note attribuée à chaque article afin d'optimiser le ciblage et la recommandation produit.",
        en: 'Organized by DataLab across UM6P, the inaugural Local Data Science Challenge (LDSC) put students to the test on a real-world e-commerce problem built around the "DataLab Store" case. Working from historical customer review data, participants engineered machine learning models to predict product ratings and power smarter purchase recommendations.',
      },
      cover: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
      ],
    },
  ];

  /* ========================================================================
     2. STATE & HELPERS
     ======================================================================== */

  const VALID_ROUTES = ['home', 'about', 'events', 'projects'];

  const state = {
    lang: loadSavedLang(),
    theme: loadSavedTheme(),
    route: null,
    activeEventSlug: null,
    activeSlideIndex: 0,
    popupOpen: false,
    lastFocused: null,
    homeEntrancePlayed: false,
    homeEntranceTimer: null,
  };

  function loadSavedLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = params.get('lang');
      if (q === 'fr' || q === 'en') return q;
      const stored = window.localStorage.getItem('datalab_lang');
      if (stored === 'fr' || stored === 'en') return stored;
    } catch (_) {}
    return 'fr';
  }

  function loadSavedTheme() {
    try {
      const stored = window.localStorage.getItem('datalab_theme');
      if (stored === 'dark' || stored === 'light') return stored;
    } catch (_) {}
    return 'light';
  }

  function saveValue(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (_) {}
  }

  function t(path) {
    return path.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), TRANSLATIONS[state.lang]);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ========================================================================
     3. DOM REFERENCES
     ======================================================================== */

  const els = {
    html: document.documentElement,
    body: document.body,
    siteHeader: document.getElementById('siteHeader'),
    menuToggleBtn: document.getElementById('menuToggleBtn'),
    navPopupOverlay: document.getElementById('navPopupOverlay'),
    navPopupCloseBtn: document.getElementById('navPopupCloseBtn'),
    homeView: document.getElementById('view-home'),
    homeSocials: document.querySelector('.home-socials'),
    projectsSvg: document.querySelector('.projects-wireframe-svg'),
    views: Array.from(document.querySelectorAll('[data-view]')),
    aboutDescription: document.getElementById('aboutDescription'),
    copyEmailBtn: document.getElementById('copyEmailBtn'),
    execBoardGrid: document.getElementById('execBoardGrid'),
    polesContainer: document.getElementById('polesContainer'),
    eventsList: document.getElementById('eventsList'),
    modalOverlay: document.getElementById('eventModalOverlay'),
    modalCloseBtn: document.getElementById('modalCloseBtn'),
    modalTitle: document.getElementById('modalTitle'),
    modalDate: document.getElementById('modalDate'),
    modalDescription: document.getElementById('modalDescription'),
    galleryMainImg: document.getElementById('galleryMainImg'),
    galleryPrevBtn: document.getElementById('galleryPrevBtn'),
    galleryNextBtn: document.getElementById('galleryNextBtn'),
    galleryThumbs: document.getElementById('galleryThumbs'),
  };

  /* ========================================================================
     4. THEME & LANGUAGE APPLICATION
     ======================================================================== */

  function applyTheme() {
    els.html.setAttribute('data-theme', state.theme);
    const src = LOGO_SRC[state.theme];
    document.querySelectorAll('[data-brand-logo]').forEach((img) => {
      img.setAttribute('src', src);
    });
  }

  function toggleTheme() {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    saveValue('datalab_theme', state.theme);
    applyTheme();
  }

  function applyTranslations() {
    els.html.setAttribute('lang', state.lang);
    document.title = t('meta.title');

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const value = t(node.getAttribute('data-i18n'));
      if (typeof value === 'string') node.textContent = value;
    });

    document.querySelectorAll('[data-i18n-title]').forEach((node) => {
      const value = t(node.getAttribute('data-i18n-title'));
      if (typeof value === 'string') node.setAttribute('title', value);
    });

    if (els.aboutDescription) {
      els.aboutDescription.innerHTML = t('about.descriptionHtml');
    }

    document.querySelectorAll('[data-lang-code]').forEach((el) => {
      el.textContent = state.lang.toUpperCase();
    });

    document.querySelectorAll('.lang-dropdown__option').forEach((btn) => {
      const selected = btn.getAttribute('data-set-lang') === state.lang;
      btn.classList.toggle('is-selected', selected);
      btn.setAttribute('aria-selected', String(selected));
    });

    renderBoard();
    renderEventsList();
    if (state.activeEventSlug) renderModalContent();
  }

  /* ========================================================================
     5. RENDER FUNCTIONS
     ======================================================================== */

  function renderBoard() {
    if (!els.execBoardGrid || !els.polesContainer) return;

    els.execBoardGrid.innerHTML = EXECUTIVE_BOARD.map((m) => {
      const role = m.role[state.lang];
      const fullName = `${m.firstName} ${m.lastName}`;
      return `
        <article class="exec-card">
          <div class="parallelogram-ribbon">${escapeHtml(role)}</div>
          <div class="member-portrait-wrap member-portrait-wrap--exec">
            <div class="member-portrait-frame">
              <img src="${m.photo}" alt="${escapeHtml(fullName)}" width="640" height="640" loading="lazy" />
            </div>
          </div>
          <p class="member-name">
            <span class="member-name__first">${escapeHtml(m.firstName)}</span>
            <span class="member-name__last">${escapeHtml(m.lastName)}</span>
          </p>
        </article>
      `;
    }).join('');

    els.polesContainer.innerHTML = POLES.map((pole) => {
      const poleTitle = pole.title[state.lang];
      const gridClass = pole.twoColumns ? 'pole-grid pole-grid--two' : 'pole-grid';

      const cards = pole.members
        .map((m) => {
          const fullName = `${m.firstName} ${m.lastName}`;
          return `
            <article class="pole-card">
              <div class="member-portrait-wrap member-portrait-wrap--pole">
                <div class="member-portrait-frame">
                  <img src="${m.photo}" alt="${escapeHtml(fullName)}" width="640" height="640" loading="lazy" />
                </div>
              </div>
              <p class="member-name">
                <span class="member-name__first">${escapeHtml(m.firstName)}</span>
                <span class="member-name__last">${escapeHtml(m.lastName)}</span>
              </p>
            </article>
          `;
        })
        .join('');

      return `
        <div class="band ${pole.bandClass}">
          <div class="band__inner">
            <div class="parallelogram-ribbon pole-block__banner">${escapeHtml(poleTitle)}</div>
            <div class="${gridClass}">${cards}</div>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderEventsList() {
    if (!els.eventsList) return;
    const learnMore = t('events.learnMore');

    els.eventsList.innerHTML = EVENTS.map((ev) => {
      const title = ev.title[state.lang];
      const date = ev.shortDate[state.lang];
      const summary = ev.summary[state.lang];

      const interactiveAttrs = ev.hasModal
        ? `data-open-event="${ev.slug}" tabindex="0" role="button" aria-label="${escapeHtml(title)} : ${escapeHtml(learnMore)}"`
        : '';

      const rowClass = ev.hasModal
        ? 'event-chevron-row event-chevron-row--interactive'
        : 'event-chevron-row';

      const ctaHtml = ev.hasModal
        ? `<span class="event-step-mid__cta"><span>${escapeHtml(learnMore)}</span><svg class="icon-arrow icon-arrow--right" width="15" height="13" viewBox="0 0 16 14" fill="none" aria-hidden="true"><path class="icon-arrow__shaft" d="M1.5 7H13.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" /><path class="icon-arrow__head" d="M9 2L14 7L9 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" stroke-linejoin="miter" /></svg></span>`
        : '';

      return `
        <article class="${rowClass}" ${interactiveAttrs}>
          <div class="event-step-left">
            <h2 class="event-step-left__title">${escapeHtml(title)}</h2>
            <span class="event-step-left__date">${escapeHtml(date)}</span>
          </div>

          <div class="event-step-mid-wrap">
            <div class="event-step-mid">
              <p class="event-step-mid__summary">${escapeHtml(summary)}</p>
              ${ctaHtml}
            </div>
          </div>

          <div class="event-step-right">
            <img src="${ev.cover}" alt="${escapeHtml(title)}" loading="lazy" />
          </div>
        </article>
      `;
    }).join('');
  }

  /* ========================================================================
     6. POPUP NAVIGATION & EVENT MODAL
     ======================================================================== */

  function openNavPopup() {
    state.popupOpen = true;
    state.lastFocused = document.activeElement;
    els.navPopupOverlay.hidden = false;
    els.menuToggleBtn.setAttribute('aria-expanded', 'true');
    els.body.classList.add('has-overlay');

    requestAnimationFrame(() => {
      els.navPopupOverlay.classList.add('is-visible');
    });

    setTimeout(() => els.navPopupCloseBtn.focus(), 40);
  }

  function closeNavPopup() {
    if (!state.popupOpen) return;
    state.popupOpen = false;
    els.navPopupOverlay.classList.remove('is-visible');
    els.menuToggleBtn.setAttribute('aria-expanded', 'false');

    if (!state.activeEventSlug) {
      els.body.classList.remove('has-overlay');
    }

    setTimeout(() => {
      if (!state.popupOpen) els.navPopupOverlay.hidden = true;
    }, 160);

    if (state.lastFocused && typeof state.lastFocused.focus === 'function') {
      state.lastFocused.focus();
    }
  }

  function openEventModal(slug, updateHash = true) {
    const ev = EVENTS.find((item) => item.slug === slug && item.hasModal);
    if (!ev) return;

    state.activeEventSlug = slug;
    state.activeSlideIndex = 0;
    state.lastFocused = document.activeElement;

    renderModalContent();

    els.modalOverlay.hidden = false;
    els.body.classList.add('has-overlay');

    requestAnimationFrame(() => {
      els.modalOverlay.classList.add('is-visible');
    });

    if (updateHash) {
      const target = `#events/${slug}`;
      if (window.location.hash !== target) {
        try {
          window.history.pushState(null, '', target);
        } catch (_) {
          window.location.hash = target;
        }
      }
    }

    setTimeout(() => els.modalCloseBtn.focus(), 40);
  }

  function closeEventModal(updateHash = true) {
    if (!state.activeEventSlug) return;
    state.activeEventSlug = null;
    els.modalOverlay.classList.remove('is-visible');

    if (!state.popupOpen) {
      els.body.classList.remove('has-overlay');
    }

    setTimeout(() => {
      if (!state.activeEventSlug) els.modalOverlay.hidden = true;
    }, 160);

    if (updateHash && window.location.hash.startsWith('#events/')) {
      try {
        window.history.pushState(null, '', '#events');
      } catch (_) {
        window.location.hash = '#events';
      }
    }

    if (state.lastFocused && typeof state.lastFocused.focus === 'function') {
      state.lastFocused.focus();
    }
  }

  function renderModalContent() {
    const ev = EVENTS.find((item) => item.slug === state.activeEventSlug);
    if (!ev || !ev.gallery) return;

    els.modalTitle.textContent = ev.modalTitle[state.lang];
    els.modalDate.textContent = ev.fullDate[state.lang];
    els.modalDescription.textContent = ev.description[state.lang];

    const multi = ev.gallery.length > 1;
    els.galleryPrevBtn.hidden = !multi;
    els.galleryNextBtn.hidden = !multi;
    els.galleryThumbs.hidden = !multi;

    renderGallerySlide(ev);
  }

  function renderGallerySlide(ev) {
    const slides = ev.gallery;
    const idx = ((state.activeSlideIndex % slides.length) + slides.length) % slides.length;
    state.activeSlideIndex = idx;
    const currentUrl = slides[idx];

    els.galleryMainImg.style.opacity = '0.5';
    els.galleryMainImg.src = currentUrl;
    els.galleryMainImg.alt = ev.modalTitle[state.lang];
    els.galleryMainImg.onload = () => {
      els.galleryMainImg.style.opacity = '1';
    };
    setTimeout(() => {
      els.galleryMainImg.style.opacity = '1';
    }, 60);

    if (slides.length > 1) {
      els.galleryThumbs.innerHTML = slides
        .map(
          (url, i) => `
            <button
              type="button"
              class="gallery-thumb ${i === idx ? 'is-active' : ''}"
              data-slide-index="${i}"
              aria-label="Photo ${i + 1}"
            >
              <img src="${url}" alt="" />
            </button>
          `
        )
        .join('');
    }
  }

  function stepGallery(delta) {
    const ev = EVENTS.find((item) => item.slug === state.activeEventSlug);
    if (!ev || !ev.gallery || ev.gallery.length <= 1) return;
    state.activeSlideIndex = (state.activeSlideIndex + delta + ev.gallery.length) % ev.gallery.length;
    renderGallerySlide(ev);
  }

  /* ========================================================================
     7. HASH ROUTING & UTILITIES
     ======================================================================== */

  function parseHash() {
    const raw = (window.location.hash || '#home').replace(/^#/, '').trim();
    if (!raw) return { route: 'home', eventSlug: null };

    const parts = raw.split('/').filter(Boolean);
    const base = parts[0].toLowerCase();

    if (base === 'events' && parts[1]) {
      return { route: 'events', eventSlug: parts[1] };
    }

    if (VALID_ROUTES.includes(base)) {
      return { route: base, eventSlug: null };
    }

    return { route: 'home', eventSlug: null };
  }

  function settleHomeEntrance() {
    if (state.homeEntranceTimer) {
      clearTimeout(state.homeEntranceTimer);
      state.homeEntranceTimer = null;
    }
    state.homeEntrancePlayed = true;
    if (els.homeView) {
      els.homeView.classList.remove('is-entering');
    }
  }

  function applyRoute(fromHashChange = false) {
    const { route, eventSlug } = parseHash();
    const prevRoute = state.route;
    const changed = prevRoute !== route;
    state.route = route;

    els.body.setAttribute('data-route', route);
    els.siteHeader.hidden = route === 'home';

    els.views.forEach((section) => {
      const match = section.getAttribute('data-view') === route;
      section.hidden = !match;
      section.classList.toggle('is-active', match);
    });

    if (els.homeView) {
      if (route === 'home' && !state.homeEntrancePlayed) {
        els.homeView.classList.add('is-entering');
        if (!state.homeEntranceTimer) {
          state.homeEntranceTimer = setTimeout(settleHomeEntrance, 3100);
        }
      } else {
        if (changed && prevRoute === 'home') {
          state.homeEntrancePlayed = true;
        }
        if (state.homeEntranceTimer) {
          clearTimeout(state.homeEntranceTimer);
          state.homeEntranceTimer = null;
        }
        els.homeView.classList.remove('is-entering');
      }
    }

    if (route === 'projects') {
      startProjectsTracker();
    } else {
      stopProjectsTracker();
    }

    document.querySelectorAll('.popup-link').forEach((link) => {
      const current = link.getAttribute('data-nav') === route;
      link.classList.toggle('is-active', current);
      if (current) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });

    if (changed || !fromHashChange) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    if (eventSlug) {
      openEventModal(eventSlug, false);
    } else if (state.activeEventSlug) {
      closeEventModal(false);
    }
  }

  function navigateTo(route) {
    closeNavPopup();
    closeAllLangDropdowns();
    const target = `#${route}`;
    if (window.location.hash !== target) {
      window.location.hash = target;
    } else {
      applyRoute();
    }
  }

  function closeAllLangDropdowns() {
    document.querySelectorAll('[data-lang-dropdown]').forEach((dd) => {
      dd.classList.remove('is-open');
      const trigger = dd.querySelector('.lang-dropdown__trigger');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });
  }

  function setLanguage(lang) {
    if (lang !== 'fr' && lang !== 'en') return;
    state.lang = lang;
    saveValue('datalab_lang', lang);
    applyTranslations();
    closeAllLangDropdowns();
  }

  function copyEmailToClipboard() {
    const email = 'datalab@emines.um6p.ma';
    const markCopied = () => {
      els.copyEmailBtn.classList.add('is-copied');
      setTimeout(() => els.copyEmailBtn.classList.remove('is-copied'), 1800);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(markCopied).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }

    function fallbackCopy() {
      const temp = document.createElement('textarea');
      temp.value = email;
      temp.setAttribute('readonly', '');
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      try {
        document.execCommand('copy');
        markCopied();
      } catch (_) {}
      document.body.removeChild(temp);
    }
  }

  /* ========================================================================
     8. PROJECTS SILHOUETTE SMOOTH ARM TRACKING
     ======================================================================== */

  const projectsTracker = {
    rafId: null,
    lastTs: 0,
    pointerActive: false,
    clientX: 0,
    clientY: 0,
    smoothBlend: 0,
    currentArm: 0,
    currentHead: 0,
    lastPointDelta: 0,
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)'),
  };

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function smoothstep(edge0, edge1, x) {
    const tNorm = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return tNorm * tNorm * (3 - 2 * tNorm);
  }

  function startProjectsTracker() {
    if (!els.projectsSvg || projectsTracker.reducedMotion.matches) return;
    if (projectsTracker.rafId !== null) return;
    projectsTracker.lastTs = performance.now();
    projectsTracker.rafId = requestAnimationFrame(tickProjectsTracker);
  }

  function stopProjectsTracker() {
    if (projectsTracker.rafId !== null) {
      cancelAnimationFrame(projectsTracker.rafId);
      projectsTracker.rafId = null;
    }
    projectsTracker.smoothBlend = 0;
    projectsTracker.currentArm = 0;
    projectsTracker.currentHead = 0;
    if (els.projectsSvg) {
      els.projectsSvg.style.setProperty('--arm-angle', '0deg');
      els.projectsSvg.style.setProperty('--head-angle', '0deg');
    }
  }

  function tickProjectsTracker(now) {
    if (state.route !== 'projects' || !els.projectsSvg || projectsTracker.reducedMotion.matches) {
      projectsTracker.rafId = null;
      return;
    }

    const dt = Math.min(0.05, Math.max(0.001, (now - projectsTracker.lastTs) / 1000));
    projectsTracker.lastTs = now;
    const tSec = now / 1000;

    // Gentle idle typing rhythm & subtle head focus cadence
    const idleArm = -2.4 + Math.sin(tSec * 2.8) * 3.1 + Math.sin(tSec * 5.6) * 1.4;
    const idleHead = 0.8 + Math.sin(tSec * 1.7) * 1.5;

    let targetBlend = 0;
    let targetPointDelta = projectsTracker.lastPointDelta;

    if (projectsTracker.pointerActive) {
      const rect = els.projectsSvg.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        // Map cursor into viewBox="-4 -6 118 140"
        const svgX = -4 + ((projectsTracker.clientX - rect.left) / rect.width) * 118;
        const svgY = -6 + ((projectsTracker.clientY - rect.top) / rect.height) * 140;

        // Shoulder pivot at (33, 41)
        const dx = svgX - 33;
        const dy = svgY - 41;
        const dist = Math.hypot(dx, dy);

        // Only point when cursor is clearly IN FRONT of the silhouette (dx > 12) & close by
        const frontWeight = smoothstep(12, 32, dx);
        const proximityWeight = 1 - smoothstep(105, 175, dist);
        targetBlend = frontWeight * proximityWeight;

        if (frontWeight > 0.01) {
          const rawDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
          // Rest arm points at ~27.79deg; clamp anatomical front cone [-52deg, +34deg]
          targetPointDelta = clamp(rawDeg, -52, 34) - 27.79;
          projectsTracker.lastPointDelta = targetPointDelta;
        }
      }
    }

    // Slow, silky exponential smoothing for blend & joint angles
    const blendAlpha = 1 - Math.exp(-3.2 * dt);
    projectsTracker.smoothBlend += (targetBlend - projectsTracker.smoothBlend) * blendAlpha;

    const b = projectsTracker.smoothBlend;
    const desiredArm = idleArm * (1 - b) + targetPointDelta * b;
    const desiredHead = idleHead * (1 - b) + clamp(targetPointDelta * 0.22, -8, 6) * b;

    const armAlpha = 1 - Math.exp(-3.6 * dt);
    const headAlpha = 1 - Math.exp(-3.0 * dt);
    projectsTracker.currentArm += (desiredArm - projectsTracker.currentArm) * armAlpha;
    projectsTracker.currentHead += (desiredHead - projectsTracker.currentHead) * headAlpha;

    els.projectsSvg.style.setProperty('--arm-angle', `${projectsTracker.currentArm.toFixed(2)}deg`);
    els.projectsSvg.style.setProperty('--head-angle', `${projectsTracker.currentHead.toFixed(2)}deg`);

    projectsTracker.rafId = requestAnimationFrame(tickProjectsTracker);
  }

  /* ========================================================================
     9. EVENT LISTENERS & INIT
     ======================================================================== */

  function bindEvents() {
    document.addEventListener('click', (e) => {
      const navLink = e.target.closest('[data-nav]');
      if (navLink) {
        e.preventDefault();
        navigateTo(navLink.getAttribute('data-nav'));
        return;
      }

      if (e.target.closest('[data-theme-toggle]')) {
        toggleTheme();
        return;
      }

      const langTrigger = e.target.closest('.lang-dropdown__trigger');
      if (langTrigger) {
        const dd = langTrigger.closest('[data-lang-dropdown]');
        const willOpen = !dd.classList.contains('is-open');
        closeAllLangDropdowns();
        if (willOpen) {
          dd.classList.add('is-open');
          langTrigger.setAttribute('aria-expanded', 'true');
        }
        return;
      }

      const langBtn = e.target.closest('[data-set-lang]');
      if (langBtn) {
        setLanguage(langBtn.getAttribute('data-set-lang'));
        return;
      }

      if (!e.target.closest('[data-lang-dropdown]')) {
        closeAllLangDropdowns();
      }

      const eventRow = e.target.closest('[data-open-event]');
      if (eventRow) {
        openEventModal(eventRow.getAttribute('data-open-event'));
        return;
      }

      const thumbBtn = e.target.closest('[data-slide-index]');
      if (thumbBtn && state.activeEventSlug) {
        const ev = EVENTS.find((item) => item.slug === state.activeEventSlug);
        if (ev) {
          state.activeSlideIndex = Number(thumbBtn.getAttribute('data-slide-index'));
          renderGallerySlide(ev);
        }
      }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-open-event]')) {
        e.preventDefault();
        openEventModal(e.target.getAttribute('data-open-event'));
        return;
      }

      if (e.key === 'Escape') {
        if (state.activeEventSlug) closeEventModal();
        else if (state.popupOpen) closeNavPopup();
        else closeAllLangDropdowns();
        return;
      }

      if (state.activeEventSlug) {
        if (e.key === 'ArrowLeft') stepGallery(-1);
        if (e.key === 'ArrowRight') stepGallery(1);
      }
    });

    els.menuToggleBtn.addEventListener('click', () => {
      if (state.popupOpen) closeNavPopup();
      else openNavPopup();
    });

    els.navPopupCloseBtn.addEventListener('click', closeNavPopup);
    els.navPopupOverlay.addEventListener('click', (e) => {
      if (e.target === els.navPopupOverlay) closeNavPopup();
    });

    els.modalCloseBtn.addEventListener('click', () => closeEventModal());
    els.modalOverlay.addEventListener('click', (e) => {
      if (e.target === els.modalOverlay) closeEventModal();
    });
    els.galleryPrevBtn.addEventListener('click', () => stepGallery(-1));
    els.galleryNextBtn.addEventListener('click', () => stepGallery(1));

    if (els.copyEmailBtn) {
      els.copyEmailBtn.addEventListener('click', copyEmailToClipboard);
    }

    if (els.homeSocials) {
      els.homeSocials.addEventListener('animationend', settleHomeEntrance);
    }

    document.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        projectsTracker.pointerActive = true;
        projectsTracker.clientX = e.clientX;
        projectsTracker.clientY = e.clientY;
      },
      { passive: true }
    );

    document.documentElement.addEventListener('mouseleave', () => {
      projectsTracker.pointerActive = false;
    });

    window.addEventListener('hashchange', () => applyRoute(true));
  }

  function init() {
    applyTheme();
    applyTranslations();
    bindEvents();
    applyRoute(false);
  }

  init();
})();
