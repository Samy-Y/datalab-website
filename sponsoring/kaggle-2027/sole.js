/**
 * UM6P Kaggle Competition (2nd Edition) - SOLE Technical & Logistical Dossier Logic
 * Bilingual (EN default / FR switchable), Light/Dark theme sync with main site,
 * dedicated SOLE PDF download (EN/FR), copy-to-clipboard email, FLIP logo intro,
 * and subtle scroll reveals.
 */
(function () {
  'use strict';

  var BRAND_LOGOS = {
    light: '../../assets/logos/color/logo_rect_transparent_black_txt_datalab.svg',
    dark: '../../assets/logos/color/logo_rect_transparent_white_txt_datalab.svg',
  };

  var I18N = {
    en: {
      'meta.title': 'Technical & Logistical Overview: UM6P Kaggle Competition 2027',
      'hero.sub_num': '2',
      'hero.sub_sup': 'nd',
      'hero.sub_rest': ' edition · Technical & Logistical Overview',
      'hero.lead_prefix': 'This technical overview dossier outlines the operational concept, challenge parameters, two-day schedule, and itemized logistical requirements for the ',
      'hero.lead_suffix': '.',
      'hero.explainer': 'Hosted on Kaggle Community Competitions, the event runs as a 24-hour data science and machine learning sprint culminating in in-person finalist pitches and an awards ceremony in Amphitheater A at EMINES.',
      'fact.date_label': 'Dates',
      'fact.date_val': 'Jan 30–31, 2027',
      'fact.date_detail': 'Sat 08:30 – Sun 13:00',
      'fact.venue_label': 'Venue & format',
      'fact.venue_val': 'Amphitheater A',
      'fact.venue_detail': 'EMINES rooms or online (24h sprint)',
      'fact.audience_label': 'On-site headcount',
      'fact.audience_val': '≤ 118 persons',
      'fact.audience_detail1': '~100 UM6P students (teams of 2–4)',
      'fact.audience_detail2': '4 jury + up to 14 organizers',
      'fact.prize_label': 'Sponsor prize pool',
      'fact.prize_val': '6,000 DH',
      'fact.prize_detail': 'Sponsor-funded (processed via BDE)',

      'concept.title': 'Event concept & objectives',
      'concept.aside': 'Purpose & expected outcomes',
      'concept.lead': 'An intensive 24-hour applied data science sprint bridging quantitative model evaluation and live technical defense.',
      'concept.body': 'Open exclusively to UM6P students across campus schools (EMINES, CC, 1337, SASE, and peer entities), the challenge immerses teams of 2 to 4 members in an end-to-end predictive modeling workflow.',
      'concept.obj1_t': 'Hands-on Data & AI practice outside coursework',
      'concept.obj1_d': 'Confront students with raw, realistic data constraints (exploratory analysis, feature engineering, validation, and generalization) within a condensed 24-hour sprint.',
      'concept.obj2_t': 'Objective benchmarking & oral defense',
      'concept.obj2_d': 'Produce reproducible models scored automatically on unseen test data, then defended in person by the Top 5 teams before a 4-member sponsor and partner jury.',
      'concept.prev_t': '1st Edition Benchmark (February 2023)',
      'concept.prev_m': '46 participants · 26 teams · 1,184 submissions',
      'concept.prev_link': 'Kaggle competition archive (Feb 2023)',
      'concept.prev_note': ' Note: the previous club board that organized the first edition did not leave sufficient written documentation or media archives (photos, post-event report) to compile a full retrospective.',

      'eval.title': 'Final ranking · Top 5 finalists',
      'eval.lb_name': 'Private Leaderboard',
      'eval.jury_name': 'Partner jury evaluation',
      'eval.lb_desc': 'Automated test score hidden until the strict 09:30 cutoff.',
      'eval.jury_desc': 'In-person pitch (4 sponsor/partner jurors): methodology, reproducibility, quality.',
      'scene.aria': 'Two simplified animated Public and Private leaderboards behind two silhouettes working on laptops',
      'pipe.aria': 'Four-stage operational flow from dataset release to awards podium',

      'challenge.title': 'Theme & challenge details',
      'challenge.aside': 'Technical framework & rules',
      'challenge.s1_t': 'Theme & problem statement',
      'challenge.s1_s': 'IN FINALIZATION',
      'challenge.s1_d': 'No specific domain theme is locked at this stage. The problem statement and anonymized real-world dataset are being finalized either in collaboration with an Official Partner or internally by DataLab prior to opening day.',
      'challenge.s2_t': 'Challenges & data modality',
      'challenge.s2_s': 'TO BE FIXED',
      'challenge.s2_d': 'The exact task formulation, evaluation metric, and data types (tabular, time series, NLP, or computer vision) remain open until dataset validation is complete.',
      'challenge.s3_t': 'Kaggle platform & dual leaderboard',
      'challenge.s3_s': 'CONFIRMED',
      'challenge.s3_d': 'Hosted as a closed Kaggle Community Competition. Teams train models on labeled data and upload prediction files scored continuously on a Public Leaderboard, while a separate hidden Private Leaderboard determines the Top 5 finalists at cutoff.',
      'challenge.s4_t': 'Compute, cloud credits & generative AI',
      'challenge.s4_s': 'OPEN POLICY',
      'challenge.s4_d': 'No restrictions are placed on hardware or software tools. Although personal machine specs vary across students, free cloud GPU quotas (Kaggle Notebooks, Google Colab, and cloud credits available through the GitHub Student Developer Pack) mitigate hardware gaps. Generative AI assistance is permitted, subject to full code reproducibility during jury verification.',

      'pipe.s1_t': 'Dataset release',
      'pipe.s1_d': 'Jan 30 · 09:30 · Kaggle',
      'pipe.s2_t': '24h sprint + 30m buffer',
      'pipe.s2_d': 'EMINES or online · Open tools',
      'pipe.s3_t': 'Cutoff & code audit',
      'pipe.s3_d': 'Jan 31 · 09:30 · Top 5',
      'pipe.s4_t': 'Jury pitches & podium',
      'pipe.s4_d': 'Amphi A · 50/50 · Top 3',

      'program.title': 'Detailed program',
      'program.aside': 'Amphitheater A · EMINES, UM6P',
      'program.v1_t': 'Main plenary venue: Amphitheater A (EMINES)',
      'program.v1_d': 'Hosts participant check-in, the opening briefing, Sunday morning Top 5 finalist defenses before the 4-member partner jury, and the closing awards ceremony.',
      'program.v2_t': 'Overnight access & hybrid work policy',
      'program.v2_d': 'Teams ideally work overnight on site inside EMINES classrooms and workrooms (overnight access to main Amphitheater A remains to be confirmed). Teams preferring not to stay overnight may leave the building and continue working remotely online.',
      'program.d1_tag': 'Day 1',
      'program.d1_date': 'Saturday, Jan 30, 2027',
      'program.d2_tag': 'Day 2',
      'program.d2_date': 'Sunday, Jan 31, 2027',

      'pslot.1_t': 'Check-in & opening briefing (Amphitheater A)',
      'pslot.1_d': 'Team registration, badge distribution, presentation of rules, 50/50 grading rubric, and Kaggle access check.',
      'pslot.2_t': 'Sprint launch, EDA & baseline submission',
      'pslot.2_d': 'Dataset release on Kaggle, exploratory data analysis, and first end-to-end test submission.',
      'pslot.3_t': 'Lunch break',
      'pslot.3_d': 'Self-arranged by participants on campus.',
      'pslot.4_t': 'Modeling sprint (session 1)',
      'pslot.4_d': 'Feature engineering and cross-validation in EMINES rooms or online.',
      'pslot.5_t': 'Afternoon coffee break',
      'pslot.5_d': 'On-site refreshments for up to 118 attendees (participants, jury members, and organizers).',
      'pslot.6_t': 'Modeling sprint (session 2)',
      'pslot.6_d': 'Model iteration and live benchmarking on the Public Leaderboard.',
      'pslot.7_t': 'Dinner break',
      'pslot.7_d': 'Self-arranged by participants; jury dinner coordinated with SOLE.',
      'pslot.8_t': 'Overnight sprint',
      'pslot.8_d': 'Continuous work in EMINES classrooms (Amphitheater A overnight access TBC) or remotely online.',
      'pslot.9_t': 'Submission cooldown & final upload window',
      'pslot.9_d': '30-minute buffer at the end of the sprint allowing all teams (especially late finishers) to upload final predictions and select scored Kaggle entries.',
      'pslot.10_t': 'Strict submission cutoff & Private Leaderboard lock',
      'pslot.10_d': 'Kaggle platform closes submissions; Top 5 teams on the Private Leaderboard advance to the final.',
      'pslot.11_t': 'Technical & reproducibility audit',
      'pslot.11_d': "Verification of the Top 5 teams' source code, notebooks, and rule compliance prior to oral pitches.",
      'pslot.12_t': 'Top 5 finalist pitches (Amphitheater A)',
      'pslot.12_d': 'In-person oral defenses (10 min pitch + 5 min Q&A per team) before the 4 sponsor/partner jurors, weighted at 50% of final score.',
      'pslot.13_t': 'Closed-door jury deliberation',
      'pslot.13_d': 'Consolidation of Private Leaderboard (50%) and jury grades (50%). Jury Day 2 lunch coordinated with SOLE.',
      'pslot.14_t': 'Awards ceremony & photocall (Amphitheater A)',
      'pslot.14_d': 'Results announcement, Top 3 trophies, sponsor-funded cash prizes (6,000 DH), jury and winning teams (Top 3) gift bags, and official photos.',
      'pslot.15_t': 'Event closing',

      'logistics.title': 'Logistical requirements',
      'logistics.aside': 'Moroccan market benchmarks & SOLE-quoted items',
      'logistics.intro': 'The table below summarizes the six logistical items for the event. Where internal UM6P framework rates apply, pricing is marked TBD / SOLE and excluded from the partial total. Other unit costs in MAD (DH) reflect public catalog benchmarks from established Moroccan suppliers and may be lower if internal stock or campus agreements are used.',
      'table.th_item': 'Item & specifications',
      'table.th_qty': 'Quantity',
      'table.th_src': 'Unit benchmark & source',
      'table.th_cost': 'Est. cost (DH)',

      'row1.name': 'Jury accommodation & catering',
      'row1.spec': '1 night (Sat Jan 30) plus Day 1 dinner, Day 2 breakfast, and Day 2 lunch. Format and pricing handled by Student Organizations, Leadership & Engagement (SOLE).',
      'row1.qty': '4 jury members',
      'row1.qty_sub': '1 night + 3 meals / juror',
      'row1.unit': 'TBD / SOLE',
      'row1.cost': 'TBD / SOLE',

      'row2.name': 'Event badges & lanyards',
      'row2.spec': 'Printed badges with holders and lanyards for on-site identification (~100 students, 4 jurors, and up to 14 organizers).',
      'row2.qty': '118 units',
      'row2.qty_sub': 'Max. on-site headcount',
      'row2.unit': '~25 DH / unit (volume rate)',

      'row3.name': 'Roll-ups & photocall banner',
      'row3.spec': '2 printed roll-ups (85×200 cm) + 1 photocall banner (≥ 200×200 cm). If no aluminum frame is available on site, skip the photocall entirely (do not print anything).',
      'row3.qty': '2 roll-ups + 1 banner',
      'row3.qty_sub': 'Only if frame available (≥ 200×200 cm)',
      'row3.unit': '492 DH / roll-up + ~400 DH PVC banner',

      'row4.name': 'Podium trophies',
      'row4.spec': 'Engraved glass trophies in presentation boxes for the Top 3 winning teams at the awards ceremony.',
      'row4.qty': '3 trophies',
      'row4.qty_sub': '1st, 2nd & 3rd place',
      'row4.unit': '~300 DH / engraved trophy',

      'row5.name': 'Gift bags (jury & winners only)',
      'row5.spec': 'For the 4 jurors and Top 3 winning teams only (max. 12 winners, not for other finalists, participants, or organizers). Existing UM6P branded goodies are preferred if available; otherwise a standard kit (tote bag, mug, notebook, pen).',
      'row5.qty': 'Up to 16 bags',
      'row5.qty_sub': '4 jurors + max. 12 winners',
      'row5.unit': '~180 DH / kit (0 DH if UM6P stock)',
      'row5.cost_note': 'or in-kind UM6P stock',

      'row6.name': 'Afternoon coffee break (Day 1)',
      'row6.spec': 'Saturday afternoon service for on-site attendees (~100 students, 4 jurors, and up to 14 DataLab organizers). Pricing handled by SOLE.',
      'row6.qty': '≤ 118 persons',
      'row6.qty_sub': '1 service · Sat Jan 30 PM',
      'row6.unit': 'TBD / SOLE',
      'row6.cost': 'TBD / SOLE',

      'table.tot_label': 'Partial indicative estimate (excl. items TBD by SOLE)',
      'table.tot_sub': '~5,234 DH if existing UM6P goodies are supplied in kind. Excludes jury accommodation/catering and coffee break (TBD / SOLE).',

      'scope.t1': 'Cash prizes (6,000 DH) · Funded by sponsors',
      'scope.d1': 'The 6,000 DH prize pool (3,000 / 2,000 / 1,000 DH) is funded exclusively by corporate sponsors. The EMINES Student Union (BDE) processes accounting transactions and invoicing only and does not finance any event cost.',
      'scope.t2': 'Other items & Kaggle platform (0 DH)',
      'scope.d2': 'Small printed items (posters, certificates, and minor communication prints) are handled separately by DataLab. Hosting the event on Kaggle Community Competitions is free of charge (0 DH).',

      'contact.title': 'Contact',
      'contact.primary_role': 'Primary contact, DataLab Club',
      'contact.primary_cta': 'Send an email',
      'contact.direct_role': 'Direct contact, Sponsorship & Communication',
      'contact.direct_note': 'WhatsApp or call by appointment',
      'contact.direct_cta': 'Message on WhatsApp',
      'btn.copy': 'Copy',
      'btn.copied': 'Copied',
      'aria.print': 'Download technical overview dossier (PDF)',
      'pdf.file': 'UM6P_Kaggle_Competition_2027_SOLE_EN.pdf',
      'aria.theme': 'Toggle light or dark theme',
      'aria.lang': 'Switch language',
    },

    fr: {
      'meta.title': 'Dossier technique & logistique : UM6P Kaggle Competition 2027',
      'hero.sub_num': '2',
      'hero.sub_sup': 'e',
      'hero.sub_rest': ' édition · Dossier technique & logistique',
      'hero.lead_prefix': "Ce dossier technique détaille le concept opérationnel, les paramètres du challenge, le programme sur deux jours et le chiffrage logistique de l'",
      'hero.lead_suffix': '.',
      'hero.explainer': "Hébergée sur Kaggle Community Competitions, l'épreuve prend la forme d'un sprint de 24 heures en science des données et apprentissage automatique, clôturé par les soutenances finales et la remise des prix en présentiel à l'Amphithéâtre A de l'EMINES.",
      'fact.date_label': 'Dates',
      'fact.date_val': '30–31 jan. 2027',
      'fact.date_detail': 'Sam. 08h30 – Dim. 13h00',
      'fact.venue_label': 'Lieu & format',
      'fact.venue_val': 'Amphithéâtre A',
      'fact.venue_detail': 'Salles EMINES ou en ligne (sprint 24h)',
      'fact.audience_label': 'Effectif sur place',
      'fact.audience_val': '≤ 118 personnes',
      'fact.audience_detail1': '~100 étudiants UM6P (équipes de 2–4)',
      'fact.audience_detail2': '4 jurés + max. 14 organisateurs',
      'fact.prize_label': 'Dotation sponsors',
      'fact.prize_val': '6 000 DH',
      'fact.prize_detail': 'Financée par les sponsors (via le BDE)',

      'concept.title': 'Concept & objectifs',
      'concept.aside': 'Finalité & retombées attendues',
      'concept.lead': "Un sprint intensif de 24 heures en science des données appliquée articulant évaluation quantitative automatisée et soutenance orale devant un jury.",
      'concept.body': "Ouverte exclusivement aux étudiants de l'UM6P issus des différentes écoles du campus (EMINES, CC, 1337, SASE et autres entités), l'épreuve réunit des équipes de 2 à 4 membres autour d'un cycle complet de modélisation prédictive.",
      'concept.obj1_t': 'Pratique concrète de la Data & IA hors cursus',
      'concept.obj1_d': "Confronter les étudiants aux contraintes d'un jeu de données réaliste (analyse exploratoire, ingénierie de variables, validation croisée et généralisation) sur un format sprint de 24 heures.",
      'concept.obj2_t': 'Évaluation objective & restitution orale',
      'concept.obj2_d': 'Produire des modèles reproductibles évalués automatiquement sur des données de test inédites, puis défendus en présentiel par le Top 5 devant un jury de 4 partenaires et sponsors.',
      'concept.prev_t': 'Référence 1re édition (février 2023)',
      'concept.prev_m': '46 participants · 26 équipes · 1 184 soumissions',
      'concept.prev_link': 'Archive Kaggle de la 1re édition (fév. 2023)',
      'concept.prev_note': " Note : le bureau précédent ayant organisé la première édition n'a pas laissé suffisamment de traces écrites ou visuelles (photos, bilan détaillé) pour établir un récapitulatif complet.",

      'eval.title': 'Classement final · Top 5 finalistes',
      'eval.lb_name': 'Private Leaderboard',
      'eval.jury_name': 'Évaluation du jury partenaire',
      'eval.lb_desc': "Score automatique masqué jusqu'à la clôture stricte (09h30).",
      'eval.jury_desc': 'Pitch en présentiel (4 jurés sponsors/partenaires) : méthodologie, reproductibilité, qualité.',
      'scene.aria': 'Deux classements simplifiés Public et Private animés derrière deux silhouettes travaillant sur ordinateur',
      'pipe.aria': "Flux opérationnel en quatre étapes, de la publication du dataset au podium",

      'challenge.title': 'Thème & détails du défi',
      'challenge.aside': 'Cadre technique & règlement',
      'challenge.s1_t': 'Thème & énoncé du problème',
      'challenge.s1_s': 'EN FINALISATION',
      'challenge.s1_d': "Aucune thématique métier spécifique n'est figée à ce stade. L'énoncé et le jeu de données réel anonymisé sont en cours de finalisation, soit avec un Partenaire Officiel, soit en interne par DataLab avant le lancement.",
      'challenge.s2_t': 'Sous-défis & typologie des données',
      'challenge.s2_s': 'À FIXER',
      'challenge.s2_d': 'La formulation exacte des tâches, la métrique de notation et la nature des données (tabulaire, séries temporelles, NLP ou vision) restent à arrêter lors de la validation finale du dataset.',
      'challenge.s3_t': 'Plateforme Kaggle & double classement',
      'challenge.s3_s': 'CONFIRMÉ',
      'challenge.s3_d': "Hébergement sur Kaggle Community Competitions. Les équipes entraînent leurs modèles sur un jeu d'apprentissage annoté et déposent leurs prédictions évaluées en continu sur un Public Leaderboard, tandis qu'un Private Leaderboard masqué sélectionne le Top 5 à la clôture.",
      'challenge.s4_t': 'Calcul, crédits cloud & IA générative',
      'challenge.s4_s': 'USAGE OUVERT',
      'challenge.s4_d': "Aucune restriction n'est imposée sur le matériel ou les outils logiciels. Bien que la puissance des ordinateurs personnels varie, les quotas GPU cloud gratuits (Kaggle Notebooks, Google Colab et crédits offerts via le GitHub Student Developer Pack) réduisent cet écart. L'IA générative est autorisée sous réserve d'une reproductibilité complète vérifiée par le jury.",

      'pipe.s1_t': 'Publication dataset',
      'pipe.s1_d': '30 jan. · 09h30 · Kaggle',
      'pipe.s2_t': 'Sprint 24h + 30 min',
      'pipe.s2_d': 'EMINES ou en ligne · Outils libres',
      'pipe.s3_t': 'Clôture & audit code',
      'pipe.s3_d': '31 jan. · 09h30 · Top 5',
      'pipe.s4_t': 'Soutenances & podium',
      'pipe.s4_d': 'Amphi A · 50/50 · Top 3',

      'program.title': 'Programme détaillé',
      'program.aside': 'Amphithéâtre A · EMINES, UM6P',
      'program.v1_t': 'Lieu plénier principal : Amphithéâtre A (EMINES)',
      'program.v1_d': "Accueille l'émargement des équipes, le briefing d'ouverture, les soutenances finales du Top 5 devant les 4 membres du jury partenaire le dimanche matin, ainsi que la cérémonie de remise des prix.",
      'program.v2_t': 'Accès nocturne & modalités de travail hybrides',
      'program.v2_d': "Idéalement, les équipes travaillent sur place toute la nuit dans les salles du bâtiment EMINES (l'accès nocturne à l'Amphithéâtre A principal restant à confirmer). Les équipes ne souhaitant pas rester sur place la nuit peuvent quitter les locaux et poursuivre en ligne.",
      'program.d1_tag': 'Jour 1',
      'program.d1_date': 'Samedi 30 jan. 2027',
      'program.d2_tag': 'Jour 2',
      'program.d2_date': 'Dimanche 31 jan. 2027',

      'pslot.1_t': "Accueil, émargement & briefing d'ouverture (Amphithéâtre A)",
      'pslot.1_d': 'Enregistrement des équipes, remise des badges, présentation du règlement, du barème 50/50 et vérification des accès Kaggle.',
      'pslot.2_t': 'Lancement du sprint, EDA & 1re soumission',
      'pslot.2_d': 'Ouverture du dataset sur Kaggle, analyse exploratoire et validation du format de soumission.',
      'pslot.3_t': 'Pause déjeuner',
      'pslot.3_d': 'Libre sur le campus, à la charge des participants.',
      'pslot.4_t': 'Sprint de modélisation (session 1)',
      'pslot.4_d': 'Ingénierie de variables et validation croisée dans les salles EMINES ou en ligne.',
      'pslot.5_t': 'Pause-café après-midi',
      'pslot.5_d': 'Collation sur place pour un maximum de 118 personnes (participants, membres du jury et organisateurs).',
      'pslot.6_t': 'Sprint de modélisation (session 2)',
      'pslot.6_d': 'Itérations sur les modèles et suivi sur le Public Leaderboard.',
      'pslot.7_t': 'Pause dîner',
      'pslot.7_d': 'Libre pour les participants ; dîner du jury coordonné avec SOLE.',
      'pslot.8_t': 'Sprint nocturne',
      'pslot.8_d': "Travail continu dans les salles de l'EMINES (accès nocturne à l'Amphithéâtre A à confirmer) ou à distance en ligne.",
      'pslot.9_t': 'Cooldown & fenêtre de dépôt final',
      'pslot.9_d': 'Battement de 30 minutes en fin de sprint laissant à toutes les équipes (notamment les retardataires) le temps de finaliser leurs dépôts et sélectionner leurs soumissions Kaggle.',
      'pslot.10_t': 'Clôture stricte des soumissions & gel du Private Leaderboard',
      'pslot.10_d': 'Fermeture automatique des dépôts Kaggle ; qualification des 5 meilleures équipes du Private Leaderboard.',
      'pslot.11_t': 'Audit technique & vérification de reproductibilité',
      'pslot.11_d': 'Contrôle du code source, des notebooks et de la conformité des 5 équipes finalistes avant les soutenances.',
      'pslot.12_t': 'Soutenances du Top 5 (Amphithéâtre A)',
      'pslot.12_d': 'Pitchs en présentiel (10 min de présentation + 5 min de questions par équipe) devant les 4 jurés sponsors/partenaires (50 % du score final).',
      'pslot.13_t': 'Délibération du jury à huis clos',
      'pslot.13_d': 'Consolidation des scores Private Leaderboard (50 %) et jury (50 %). Déjeuner Jour 2 du jury coordonné avec SOLE.',
      'pslot.14_t': 'Remise des prix & photocall (Amphithéâtre A)',
      'pslot.14_d': 'Annonce du palmarès, remise des 3 trophées, des cash prizes sponsors (6 000 DH), des gift bags jurés et gagnants (Top 3) et photos officielles.',
      'pslot.15_t': 'Clôture de la compétition',

      'logistics.title': 'Besoins logistiques',
      'logistics.aside': 'Références marché Maroc & postes à définir par SOLE',
      'logistics.intro': "Le tableau ci-dessous récapitule les six postes logistiques de l'événement. Lorsque les tarifs cadres internes de l'UM6P s'appliquent, les montants sont indiqués « À définir / SOLE » et exclus du total partiel. Les autres estimations en dirhams (DH) s'appuient sur les tarifs publics de fournisseurs marocains établis et pourront être réduites selon les stocks ou accords internes.",
      'table.th_item': 'Poste & spécifications',
      'table.th_qty': 'Quantité',
      'table.th_src': 'Référence unitaire & source',
      'table.th_cost': 'Coût estimé (DH)',

      'row1.name': 'Hébergement & restauration des jurés',
      'row1.spec': "1 nuitée (sam. 30 jan.) avec dîner Jour 1, petit-déjeuner Jour 2 et déjeuner Jour 2. Format et tarification gérés par Student Organizations, Leadership & Engagement (SOLE).",
      'row1.qty': '4 membres du jury',
      'row1.qty_sub': '1 nuit + 3 repas / juré',
      'row1.unit': 'À définir / SOLE',
      'row1.cost': 'À définir / SOLE',

      'row2.name': 'Badges & tours de cou',
      'row2.spec': "Badges imprimés avec porte-badge et cordon pour l'identification sur site (~100 étudiants, 4 jurés et jusqu'à 14 organisateurs).",
      'row2.qty': '118 unités',
      'row2.qty_sub': 'Plafond présentiel sur site',
      'row2.unit': '~25 DH / unité (tarif volume)',

      'row3.name': 'Roll-ups & bâche photocall',
      'row3.spec': "2 roll-ups imprimés (85×200 cm) + 1 bâche photocall (≥ 200×200 cm). Si aucune structure aluminium n'est disponible sur site, annuler entièrement le photocall (ne rien imprimer).",
      'row3.qty': '2 roll-ups + 1 bâche',
      'row3.qty_sub': 'Uniquement si structure dispo (≥ 200×200 cm)',
      'row3.unit': '492 DH / roll-up + ~400 DH bâche PVC',

      'row4.name': 'Trophées du podium',
      'row4.spec': 'Trophées en verre gravé avec coffret pour récompenser le Top 3 lors de la cérémonie de clôture.',
      'row4.qty': '3 trophées',
      'row4.qty_sub': '1er, 2e et 3e prix',
      'row4.unit': '~300 DH / trophée gravé',

      'row5.name': 'Gift bags (jurés & gagnants uniquement)',
      'row5.spec': "Destinés exclusivement aux 4 jurés et aux équipes gagnantes du Top 3 (max. 12 lauréats, non prévus pour les autres finalistes, participants ou organisateurs). Un assortiment de goodies UM6P existants est privilégié si disponible ; à défaut, kit standard (tote bag, mug, carnet, stylo).",
      'row5.qty': "Jusqu'à 16 sacs",
      'row5.qty_sub': '4 jurés + max. 12 gagnants',
      'row5.unit': '~180 DH / kit (0 DH si stock UM6P)',
      'row5.cost_note': 'ou dotation stock UM6P',

      'row6.name': 'Pause-café après-midi (Jour 1)',
      'row6.spec': "Service du samedi après-midi pour les personnes présentes sur site (~100 étudiants, 4 jurés et jusqu'à 14 membres DataLab). Tarification gérée par SOLE.",
      'row6.qty': '≤ 118 personnes',
      'row6.qty_sub': '1 service · Sam. 30 jan. après-midi',
      'row6.unit': 'À définir / SOLE',
      'row6.cost': 'À définir / SOLE',

      'table.tot_label': 'Estimation indicative partielle (hors postes à définir par SOLE)',
      'table.tot_sub': "~5 234 DH si les goodies proviennent du stock UM6P existant. Hors hébergement/repas du jury et pause-café (à définir / SOLE).",

      'scope.t1': 'Cash prizes (6 000 DH) · Financés par les sponsors',
      'scope.d1': "L'enveloppe de 6 000 DH (3 000 / 2 000 / 1 000 DH) est financée intégralement par les sponsors entreprises. Le Bureau des Élèves (BDE) de l'EMINES assure uniquement la gestion comptable des transactions et la facturation, sans financer l'événement.",
      'scope.t2': 'Autres supports & plateforme Kaggle (0 DH)',
      'scope.d2': "Les impressions de petit format (affiches, certificats et petits supports) sont gérées séparément par DataLab. L'hébergement sur Kaggle Community Competitions est gratuit (0 DH).",

      'contact.title': 'Contact',
      'contact.primary_role': 'Contact principal, club DataLab',
      'contact.primary_cta': 'Envoyer un e-mail',
      'contact.direct_role': 'Contact direct, Pôle Sponsoring & Communication',
      'contact.direct_note': 'WhatsApp ou appel sur rendez-vous',
      'contact.direct_cta': 'Écrire sur WhatsApp',
      'btn.copy': 'Copier',
      'btn.copied': 'Copié',
      'aria.print': 'Télécharger le dossier technique (PDF)',
      'pdf.file': 'UM6P_Kaggle_Competition_2027_SOLE_FR.pdf',
      'aria.theme': 'Basculer le thème clair ou sombre',
      'aria.lang': 'Changer de langue',
    },
  };

  /* Default language is strictly EN for SOLE unless switched on this dossier */
  var state = { lang: 'en', theme: 'light' };

  try {
    var savedLang = localStorage.getItem('datalab_sole_lang');
    if (savedLang === 'en' || savedLang === 'fr') state.lang = savedLang;
    var savedTheme = localStorage.getItem('datalab_theme');
    if (savedTheme === 'dark' || savedTheme === 'light') state.theme = savedTheme;
  } catch (e) {}

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.querySelectorAll('[data-brand-logo]').forEach(function (img) {
      var fixedDark = img.getAttribute('data-fixed-dark') === 'true';
      img.setAttribute('src', fixedDark ? BRAND_LOGOS.dark : BRAND_LOGOS[state.theme]);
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
    var pipeSvg = document.getElementById('pipelineSceneSvg');
    if (pipeSvg) pipeSvg.setAttribute('aria-label', dict['pipe.aria']);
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
      try { localStorage.setItem('datalab_sole_lang', state.lang); } catch (err) {}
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

  window.addEventListener('beforeprint', function () {
    unlockIntro();
    document.querySelectorAll('[data-brand-logo]').forEach(function (img) {
      img.setAttribute('src', BRAND_LOGOS.light);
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
