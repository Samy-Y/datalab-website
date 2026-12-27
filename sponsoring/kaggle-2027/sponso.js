/**
 * UM6P Kaggle Competition (2nd Edition) - Sponsorship Dossier Logic (V2)
 * Bilingual (FR default / EN), Light/Dark theme sync with main site,
 * discreet PDF export, copy-to-clipboard email, and subtle scroll reveals.
 */
(function () {
  'use strict';

  var BRAND_LOGOS = {
    light: '../../assets/logos/color/logo_rect_transparent_black_txt_datalab.svg',
    dark: '../../assets/logos/color/logo_rect_transparent_white_txt_datalab.svg',
  };

  var UM6P_LOGOS = {
    light: '../../assets/web/sponso/um6p_stacked_black_tight.svg',
    dark: '../../assets/web/sponso/um6p_stacked_white_tight.svg',
  };

  var I18N = {
    fr: {
      'meta.title': 'Dossier de sponsoring : UM6P Kaggle Competition 2027',
      'hero.sub_num': '2',
      'hero.sub_sup': 'e',
      'hero.sub_rest': ' édition · Sprint Data & IA 24h',
      'hero.lead_prefix': "Organisée par le club DataLab de l'EMINES à l'Université Mohammed VI Polytechnique (UM6P), cette ",
      'hero.lead_suffix': " réunit les étudiants du campus pour un sprint de 24 heures en science des données et intelligence artificielle.",
      'hero.explainer': "Hébergée sur Kaggle, la plateforme internationale de défis data, l'épreuve invite chaque équipe à créer des modèles prédictifs à partir d'un jeu de données réel, avec un classement automatique en direct.",
      'fact.date_label': 'Dates',
      'fact.date_val': '30–31 jan. 2027',
      'fact.date_detail': 'Sam. 08h30 – Dim. 13h00',
      'fact.format_label': 'Format',
      'fact.format_val': 'Sprint 24h',
      'fact.format_detail': "Présentiel à l'EMINES ou en ligne",
      'fact.audience_label': 'Participants',
      'fact.audience_val': '~100 attendus',
      'fact.audience_detail1': 'Équipes de 2 à 4',
      'fact.audience_detail2': 'UM6P uniquement',
      'fact.prize_label': 'Cash prizes',
      'fact.prize_val': '6 000 DH',
      'fact.prize_detail': '3 000 / 2 000 / 1 000 DH',
      'format.title': 'Format & évaluation',
      'format.lead': "Un sprint continu de 24 heures suivi d'une finale en présentiel à l'EMINES.",
      'format.body1': "Les soumissions sont évaluées automatiquement tout au long de l'épreuve sur un Public Leaderboard visible et un Private Leaderboard masqué jusqu'à la clôture stricte.",
      'format.body2': "Les 5 meilleures équipes du Private Leaderboard accèdent à la finale. Le classement final repose à parts égales (50 %) sur le score Private Leaderboard et à 50 % sur l'évaluation du jury après soutenance (méthodologie, reproductibilité, qualité).",
      'format.note': "Aucune thématique spécifique n'est figée à ce stade.",
      'eval.title': 'Classement final · Top 5',
      'eval.lb_name': 'Private Leaderboard',
      'eval.jury_name': 'Évaluation du jury',
      'eval.lb_desc': "Score masqué jusqu'à la clôture (24h).",
      'eval.jury_desc': 'Pitch : méthodologie, reproductibilité, qualité.',
      'scene.aria': 'Deux classements simplifiés animés derrière deux silhouettes travaillant sur ordinateur',
      'schools.title': 'Écoles UM6P',
      'schools.intro': "La compétition est ouverte à l'ensemble des écoles et entités de l'UM6P, dont par exemple :",
      'school.emines': 'School of Industrial Management',
      'school.cc': 'College of Computing',
      'school.1337': "École d'informatique et de programmation",
      'school.sase': 'School of Applied Sciences and Engineering',
      'schools.more': "Ainsi que d'autres écoles et programmes du campus UM6P.",
      'schedule.title': 'Planning prévisionnel',
      'schedule.aside': 'EMINES, UM6P Benguerir',
      'schedule.d1_tag': 'Jour 1',
      'schedule.d1_date': 'Samedi 30 jan. 2027',
      'schedule.d2_tag': 'Jour 2',
      'schedule.d2_date': 'Dimanche 31 jan. 2027',
      'slot.1': "Accueil des participants à l'EMINES",
      'slot.2': 'Lancement du sprint, EDA et 1re soumission',
      'slot.3': 'Pause déjeuner',
      'slot.4': 'Sprint de modélisation',
      'slot.5': 'Pause dîner',
      'slot.6': 'Sprint final',
      'slot.7': 'Clôture stricte des soumissions',
      'slot.8': 'Vérification technique du jury et soutenances du Top 5',
      'slot.9': 'Annonce des résultats et remise des prix',
      'slot.10': "Fin de l'événement",
      'campus.title': 'Lieu & écosystème',
      'campus.aside': 'Ville Verte, Benguerir',
      'campus.p1': "Implantée à Benguerir au cœur de la Ville Verte, l'Université Mohammed VI Polytechnique (UM6P) articule recherche appliquée et expérimentation technologique grâce à des infrastructures de pointe, dont le supercalculateur Toubkal, des living labs et des plateformes de prototypage.",
      'campus.p2': "Première école de l'UM6P, l'EMINES (School of Industrial Management) forme des ingénieurs-managers en partenariat avec l'École des Mines de Paris (MINES ParisTech). Elle accueille l'événement en présentiel, des soutenances finales à la remise des prix.",
      'why.title': 'Pourquoi nous soutenir ?',
      'why.p1_title': 'Recrutement ciblé',
      'why.p1_desc': "Accès au CV book des participants pour repérer les meilleurs profils en vue de stages PFE ou d'été.",
      'why.p2_title': 'Marque employeur',
      'why.p2_desc': "Présence de votre identité visuelle sur l'ensemble des supports physiques et numériques : affiches, bannières, trophées et LinkedIn.",
      'why.p3_title': 'Proximité métier',
      'why.p3_desc': "Possibilité de soumettre un jeu de données anonymisé ou d'impliquer vos data scientists comme mentors et membres du jury.",
      'offers.title': 'Offres de sponsoring',
      'offers.aside': 'Facturation BDE et EMINES',
      'offer.off_name': 'Partenaire Officiel',
      'offer.co_name': 'Sponsor',
      'offer.r1': 'Logo sur tous les supports (affiches, bannières, trophées)',
      'offer.r2': 'CV book des participants',
      'offer.r3': 'Visibilité numérique et campus',
      'offer.r4': 'Participation au jury et à la remise des prix',
      'offer.r5': "Fourniture d'un dataset anonymisé au choix (optionnel)",
      'offer.r6': 'Naming officiel (« UM6P Kaggle Competition powered by [Partenaire] »)',
      'budget.t1': 'Affectation du budget',
      'budget.d1': "Le financement couvre les cash prizes (6 000 DH), la logistique et les supports de communication.",
      'budget.t2': 'Convention & facturation',
      'budget.d2': "La convention de partenariat et la facturation sont établies conjointement par le Bureau des Élèves (BDE) et l'administration de l'EMINES.",
      'contact.title': 'Contact',
      'contact.primary_role': 'Contact principal, club DataLab',
      'contact.primary_cta': 'Envoyer un e-mail',
      'contact.direct_role': 'Contact direct, Pôle Sponsoring & Communication',
      'contact.direct_note': 'WhatsApp ou appel sur rendez-vous',
      'contact.direct_cta': 'Écrire sur WhatsApp',
      'btn.copy': 'Copier',
      'btn.copied': 'Copié',
      'aria.print': 'Télécharger le dossier en PDF',
      'pdf.file': 'UM6P_Kaggle_Competition_2027_Sponsoring_FR.pdf',
      'aria.theme': 'Basculer le thème clair ou sombre',
      'aria.lang': 'Changer de langue',
    },
    en: {
      'meta.title': 'Sponsorship Dossier: UM6P Kaggle Competition 2027',
      'hero.sub_num': '2',
      'hero.sub_sup': 'nd',
      'hero.sub_rest': ' edition · 24h Data & AI Sprint',
      'hero.lead_prefix': 'Organized by the DataLab club at EMINES, Mohammed VI Polytechnic University (UM6P), this ',
      'hero.lead_suffix': ' brings campus students together for a 24-hour sprint in data science and artificial intelligence.',
      'hero.explainer': 'Hosted on Kaggle, the global platform for data challenges, each team builds predictive models from a real dataset and is ranked automatically in real time.',
      'fact.date_label': 'Dates',
      'fact.date_val': 'Jan 30–31, 2027',
      'fact.date_detail': 'Sat 08:30 – Sun 13:00',
      'fact.format_label': 'Format',
      'fact.format_val': '24h Sprint',
      'fact.format_detail': 'In-person at EMINES or online',
      'fact.audience_label': 'Participants',
      'fact.audience_val': '~100 expected',
      'fact.audience_detail1': 'Teams of 2 to 4',
      'fact.audience_detail2': 'UM6P only',
      'fact.prize_label': 'Cash prizes',
      'fact.prize_val': '6,000 DH',
      'fact.prize_detail': '3,000 / 2,000 / 1,000 DH',
      'format.title': 'Format & evaluation',
      'format.lead': 'A continuous 24-hour sprint followed by an in-person final at EMINES.',
      'format.body1': 'Submissions are scored automatically throughout the event on a visible Public Leaderboard and a hidden Private Leaderboard revealed after the strict cutoff.',
      'format.body2': 'The top 5 teams on the Private Leaderboard advance to the final. The final ranking weights the Private Leaderboard score (50%) and the jury evaluation (50%) after an in-person pitch covering methodology, reproducibility, and quality.',
      'format.note': 'No specific competition theme has been fixed yet.',
      'eval.title': 'Final ranking · Top 5',
      'eval.lb_name': 'Private Leaderboard',
      'eval.jury_name': 'Jury evaluation',
      'eval.lb_desc': 'Score hidden until the 24h cutoff.',
      'eval.jury_desc': 'Pitch: methodology, reproducibility, quality.',
      'scene.aria': 'Two simplified animated leaderboards behind two silhouettes working on laptops',
      'schools.title': 'UM6P schools',
      'schools.intro': 'The competition is open to all UM6P schools and entities, including for example:',
      'school.emines': 'School of Industrial Management',
      'school.cc': 'College of Computing',
      'school.1337': 'Coding & Computer Science School',
      'school.sase': 'School of Applied Sciences and Engineering',
      'schools.more': 'As well as other schools and programs across the UM6P campus.',
      'schedule.title': 'Tentative schedule',
      'schedule.aside': 'EMINES, UM6P Benguerir',
      'schedule.d1_tag': 'Day 1',
      'schedule.d1_date': 'Saturday, Jan 30, 2027',
      'schedule.d2_tag': 'Day 2',
      'schedule.d2_date': 'Sunday, Jan 31, 2027',
      'slot.1': 'Participant welcome at EMINES',
      'slot.2': 'Sprint launch, EDA & first submission',
      'slot.3': 'Lunch break',
      'slot.4': 'Modeling sprint',
      'slot.5': 'Dinner break',
      'slot.6': 'Final overnight sprint',
      'slot.7': 'Strict submission cutoff',
      'slot.8': 'Jury technical verification & Top 5 pitches',
      'slot.9': 'Results announcement & awards ceremony',
      'slot.10': 'Event closing',
      'campus.title': 'Venue & ecosystem',
      'campus.aside': 'Green City, Benguerir',
      'campus.p1': 'Located in Benguerir at the heart of the Green City, Mohammed VI Polytechnic University (UM6P) connects applied research and technological experimentation through flagship facilities including the Toubkal supercomputer, living labs, and prototyping platforms.',
      'campus.p2': 'As the founding school of UM6P, EMINES (School of Industrial Management) trains engineer-managers in partnership with École des Mines de Paris (MINES ParisTech). It hosts the in-person welcome, final pitches, and awards ceremony.',
      'why.title': 'Why partner with us?',
      'why.p1_title': 'Targeted recruiting',
      'why.p1_desc': 'Access to the participant CV book to identify top candidates for graduation (PFE) or summer internships.',
      'why.p2_title': 'Employer brand',
      'why.p2_desc': 'Visual presence across all campus and digital materials: posters, banners, trophies, and LinkedIn.',
      'why.p3_title': 'Applied proximity',
      'why.p3_desc': 'Option to provide an anonymized dataset or involve your data scientists as mentors and jury members.',
      'offers.title': 'Sponsorship offers',
      'offers.aside': 'Invoicing via BDE & EMINES',
      'offer.off_name': 'Official Partner',
      'offer.co_name': 'Sponsor',
      'offer.r1': 'Logo on all materials (posters, banners, trophies)',
      'offer.r2': 'Participant CV book',
      'offer.r3': 'Digital and campus visibility',
      'offer.r4': 'Jury seat and awards presentation',
      'offer.r5': 'Optional anonymized dataset of your choice',
      'offer.r6': 'Official naming (“UM6P Kaggle Competition powered by [Partner]”)',
      'budget.t1': 'Budget allocation',
      'budget.d1': 'Funding directly covers the cash prizes (6,000 DH), event logistics, and communication materials.',
      'budget.t2': 'Agreement & invoicing',
      'budget.d2': 'The partnership agreement and invoicing are issued jointly by the Student Union (BDE) and the EMINES administration.',
      'contact.title': 'Contact',
      'contact.primary_role': 'Primary contact, DataLab Club',
      'contact.primary_cta': 'Send an email',
      'contact.direct_role': 'Direct contact, Sponsorship & Communication',
      'contact.direct_note': 'WhatsApp or call by appointment',
      'contact.direct_cta': 'Message on WhatsApp',
      'btn.copy': 'Copy',
      'btn.copied': 'Copied',
      'aria.print': 'Download sponsorship dossier (PDF)',
      'pdf.file': 'UM6P_Kaggle_Competition_2027_Sponsoring_EN.pdf',
      'aria.theme': 'Toggle light or dark theme',
      'aria.lang': 'Switch language',
    },
  };

  var state = { lang: 'fr', theme: 'light' };

  try {
    var savedLang = localStorage.getItem('datalab_lang');
    if (savedLang === 'fr' || savedLang === 'en') state.lang = savedLang;
    var savedTheme = localStorage.getItem('datalab_theme');
    if (savedTheme === 'dark' || savedTheme === 'light') state.theme = savedTheme;
  } catch (e) {}

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.querySelectorAll('[data-brand-logo]').forEach(function (img) {
      var fixedDark = img.getAttribute('data-fixed-dark') === 'true';
      img.setAttribute('src', fixedDark ? BRAND_LOGOS.dark : BRAND_LOGOS[state.theme]);
    });
    document.querySelectorAll('[data-um6p-logo]').forEach(function (img) {
      img.setAttribute('src', UM6P_LOGOS[state.theme]);
    });
  }

  function applyLang() {
    var dict = I18N[state.lang];
    document.documentElement.setAttribute('lang', state.lang);
    document.title = dict['meta.title'];

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-lang-code]').forEach(function (el) {
      el.textContent = state.lang.toUpperCase();
    });

    document.querySelectorAll('.lang-dropdown__option').forEach(function (btn) {
      var sel = btn.getAttribute('data-set-lang') === state.lang;
      btn.classList.toggle('is-selected', sel);
      btn.setAttribute('aria-selected', String(sel));
    });

    var printBtn = document.getElementById('printDossierBtn');
    if (printBtn) {
      printBtn.setAttribute('aria-label', dict['aria.print']);
      printBtn.setAttribute('title', dict['aria.print']);
      printBtn.setAttribute('href', './' + dict['pdf.file']);
      printBtn.setAttribute('download', dict['pdf.file']);
    }
    var themeBtn = document.querySelector('[data-theme-toggle]');
    if (themeBtn) themeBtn.setAttribute('aria-label', dict['aria.theme']);
    var langBtn = document.querySelector('.lang-dropdown__trigger');
    if (langBtn) langBtn.setAttribute('aria-label', dict['aria.lang']);
    var sceneSvg = document.getElementById('formatSceneSvg');
    if (sceneSvg) sceneSvg.setAttribute('aria-label', dict['scene.aria']);
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-theme-toggle]')) {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      try { localStorage.setItem('datalab_theme', state.theme); } catch (err) {}
      applyTheme();
      return;
    }

    var copyBtn = e.target.closest('[data-copy-email]');
    if (copyBtn) {
      var value = copyBtn.getAttribute('data-copy-email');
      var labelEl = copyBtn.querySelector('[data-copy-label]');
      var done = function () {
        copyBtn.classList.add('is-copied');
        if (labelEl) labelEl.textContent = I18N[state.lang]['btn.copied'];
        setTimeout(function () {
          copyBtn.classList.remove('is-copied');
          if (labelEl) labelEl.textContent = I18N[state.lang]['btn.copy'];
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done).catch(done);
      } else {
        done();
      }
      return;
    }

    var trigger = e.target.closest('.lang-dropdown__trigger');
    if (trigger) {
      var dd = trigger.closest('[data-lang-dropdown]');
      var open = !dd.classList.contains('is-open');
      dd.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', String(open));
      return;
    }

    var opt = e.target.closest('[data-set-lang]');
    if (opt) {
      state.lang = opt.getAttribute('data-set-lang');
      try { localStorage.setItem('datalab_lang', state.lang); } catch (err) {}
      applyLang();
    }

    document.querySelectorAll('[data-lang-dropdown]').forEach(function (dd) {
      dd.classList.remove('is-open');
      var t = dd.querySelector('.lang-dropdown__trigger');
      if (t) t.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      document.querySelectorAll('[data-lang-dropdown]').forEach(function (dd) {
        dd.classList.remove('is-open');
        var t = dd.querySelector('.lang-dropdown__trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
    }
  });

  /* FLIP opening: center huge DataLab logo on load, then smoothly dock into its Hero slot */
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var logoLink = document.querySelector('.sp-hero__logo-link');
  var introUnlocked = false;

  function clearLogoFlip() {
    if (!logoLink) return;
    logoLink.style.transition = '';
    logoLink.style.transform = '';
    logoLink.style.transformOrigin = '';
  }

  function unlockIntro() {
    if (introUnlocked) return;
    introUnlocked = true;
    clearLogoFlip();
    document.body.classList.remove('is-intro-locking');
    document.body.classList.add('is-intro-done');
  }

  /* Force light SVG logos and unlock page when printing PDF even in dark mode */
  window.addEventListener('beforeprint', function () {
    unlockIntro();
    document.querySelectorAll('[data-brand-logo]').forEach(function (img) {
      img.setAttribute('src', BRAND_LOGOS.light);
    });
    document.querySelectorAll('[data-um6p-logo]').forEach(function (img) {
      img.setAttribute('src', UM6P_LOGOS.light);
    });
  });
  window.addEventListener('afterprint', applyTheme);

  if (reducedMotion) {
    unlockIntro();
  } else {
    window.scrollTo(0, 0);
    if (logoLink) {
      var rect = logoLink.getBoundingClientRect();
      var vw = window.innerWidth;
      var vh = window.innerHeight;
      var scale = Math.min(2.6, (vw * 0.78) / rect.width, (vh * 0.44) / rect.height);
      if (scale < 1) scale = 1;
      var dx = vw / 2 - (rect.left + rect.width / 2);
      var dy = vh / 2 - (rect.top + rect.height / 2);
      logoLink.style.transformOrigin = 'center center';
      logoLink.style.transition = 'none';
      logoLink.style.transform = 'translate(' + dx.toFixed(1) + 'px, ' + dy.toFixed(1) + 'px) scale(' + scale.toFixed(3) + ')';
      void logoLink.offsetWidth;
      setTimeout(function () {
        if (introUnlocked) return;
        logoLink.style.transition = 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)';
        logoLink.style.transform = 'translate(0px, 0px) scale(1)';
      }, 1280);
    }
    setTimeout(unlockIntro, 2550);
  }

  /* Subtle scroll & icon stroke reveals */
  var revealItems = document.querySelectorAll('[data-reveal]');

  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (el) { el.classList.add('is-revealed'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    revealItems.forEach(function (el) { io.observe(el); });
  }

  applyTheme();
  applyLang();
})();
