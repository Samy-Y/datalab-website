# Récapitulatif : Dossier technique & logistique (UM6P Kaggle Competition 2027)

Ce document récapitule l'ensemble des fichiers, des choix de contenu et de design, du chiffrage logistique et des vérifications effectuées pour la fiche technique et logistique (`technical-overview.html` et ses PDFs). Le contenu est centré sur le dossier technique & logistique, avec mention de **Student Organizations, Leadership & Engagement (SOLE)** uniquement lorsque SOLE est directement concerné.

---

## 1. Emplacement des fichiers

Tous les livrables finaux se trouvent dans `sponsoring/kaggle-2027/` (à côté du dossier de sponsoring principal, laissé intact) :

### Page web bilingue (EN par défaut / FR commutable)
- `sponsoring/kaggle-2027/technical-overview.html` : Page HTML principale (`noindex, nofollow, noarchive, nosnippet`, thème clair/sombre synchronisé via `datalab_theme`, langue mémorisée via `datalab_tech_lang`).
- `sponsoring/kaggle-2027/technical-overview.css` : Feuille de style dédiée étendant `../../styles.css` et `./sponso.css` (règles `TASTE.md` : `border-radius: 0`, zéro dégradé, filets `1px`, tableau 4 colonnes responsive, `@media print` propre).
- `sponsoring/kaggle-2027/technical-overview.js` : Logique interactive (bascule EN/FR incluant les textes SVG, bascule light/dark, téléchargement PDF dynamique selon la langue, copie des e-mails, animation FLIP du logo DataLab et révélations au scroll).

### Sources & PDF LaTeX (XeLaTeX)
- `sponsorship files/kaggle 2/pdf/technical_overview_en.tex` : Source LaTeX en anglais (3 pages A4).
- `sponsorship files/kaggle 2/pdf/technical_overview_fr.tex` : Source LaTeX en français (3 pages A4).
- `sponsorship files/kaggle 2/pdf/build_pdfs.ps1` : Script de compilation couvrant les 4 PDFs (`dossier_fr`, `dossier_en`, `technical_overview_en`, `technical_overview_fr`).
- `sponsoring/kaggle-2027/UM6P_Kaggle_Competition_2027_Technical_Overview_EN.pdf` : PDF anglais compilé.
- `sponsoring/kaggle-2027/UM6P_Kaggle_Competition_2027_Technical_Overview_FR.pdf` : PDF français compilé.

---

## 2. Structure & contenu intégré

La page suit la direction artistique Swiss Editorial de DataLab (`TASTE.md`), sans discours commercial de sponsoring, avec un format compact centré sur les aspects techniques et logistiques :

1. **En-tête & repères opérationnels (`#top`)** :
   - Dates : 30–31 janvier 2027 (sam. 08h30 à dim. 13h00).
   - Lieu & format : Amphithéâtre A (EMINES), salles EMINES ou en ligne (sprint 24h).
   - Effectif sur place : **≤ 118 personnes** (`~100` étudiants UM6P en équipes de 2 à 4 + `4` jurés + jusqu'à `14` organisateurs).
   - Dotation sponsors : **6 000 DH** (3 000 / 2 000 / 1 000 DH), financée par les sponsors et gérée comptablement par le BDE.
2. **Concept & objectifs (`#concept`)** :
   - Pratique concrète de la Data Science & IA hors cursus en sprint 24h.
   - Évaluation objective automatisée + restitution orale devant un jury.
   - Schéma animé double Leaderboard (Public / Private) + barre **50 % Private Leaderboard / 50 % Jury partenaire**.
   - Référence 1re édition (février 2023) : **46 participants · 26 équipes · 1 184 soumissions**, avec note précisant que le bureau précédent n'a pas laissé suffisamment de traces écrites ou visuelles (photos, bilan) pour un récapitulatif complet.
3. **Thème & détails du défi (`#challenge`)** :
   - Statut transparent : thème, énoncé, sous-défis et typologie des données **en cours de finalisation / à fixer**.
   - Plateforme confirmée : Kaggle Community Competition fermée avec Public & Private Leaderboards (**hébergement gratuit, 0 DH**).
   - Politique calcul & outils : aucune restriction matérielle/logicielle ; mention des quotas GPU cloud gratuits (Kaggle, Google Colab, crédits via le *GitHub Student Developer Pack*) ; IA générative autorisée sous réserve de reproductibilité complète lors de l'audit jury.
   - Schéma vectoriel vertical compact en 4 étapes avec icônes géométriques (`#pipelineSceneSvg` en web, `\dlSolePipelineEN` / `\dlSolePipelineFR` en TikZ côte à côte avec le tableau de spécifications en page 2).
4. **Programme détaillé (`#program`)** :
   - Lieu plénier principal : **Amphithéâtre A (EMINES)**.
   - Accès nocturne : salles EMINES (accès nocturne à l'Amphithéâtre A à confirmer), ou départ libre pour travailler en ligne.
   - **Jour 1 (sam. 30 jan. 2027)** :
     - `08:30–09:30` : Accueil, émargement, badges, règlement, barème 50/50 (Amphi A).
     - `09:30–12:00` : Lancement du sprint, EDA et 1re soumission.
     - `12:00–13:00` : Pause déjeuner (libre sur le campus).
     - `13:00–16:00` : Sprint modélisation (bloc 1).
     - `16:00–16:45` : **Pause-café après-midi (≤ 118 pers.)**.
     - `16:45–19:00` : Sprint modélisation (bloc 2).
     - `19:00–20:00` : Pause dîner (libre participants ; dîner jury coordonné avec SOLE).
     - `20:00–09:00` : Sprint nocturne (salles EMINES ou en ligne).
   - **Jour 2 (dim. 31 jan. 2027)** :
     - `09:00–09:30` : Cooldown de 30 min pour finaliser les dépôts Kaggle.
     - `09:30` : Clôture stricte & gel du Private Leaderboard (Top 5).
     - `09:30–10:00` : Audit technique & vérification de reproductibilité du code.
     - `10:00–11:30` : Soutenances Top 5 en Amphi A (10 min pitch + 5 min Q&R) devant les 4 jurés sponsors/partenaires.
     - `11:30–12:30` : Délibération à huis clos (déjeuner jury coordonné avec SOLE).
     - `12:30–13:00` : Remise des prix & photocall (Amphi A) : 3 trophées, 6 000 DH sponsors et photos officielles.
     - `13:00` : Clôture de l'événement.
5. **Besoins logistiques & chiffrage (`#logistics`)** (tableau 4 colonnes sans colonne de priorité) :

| Poste & spécifications | Quantité | Référence unitaire & source | Estimation |
| --- | --- | --- | ---: |
| **Hébergement & repas jury** *(1 nuit + dîner J1, petit-déj. & déj. J2 ; géré par Student Organizations, Leadership & Engagement (SOLE))* | 4 jurés | À définir / SOLE | À définir / SOLE |
| **Badges & tours de cou** | 118 unités | ~25 DH/unité (`Imprimi.ma`) | **2 950 DH** |
| **Roll-ups & photocall** *(annuler entièrement le photocall, sans impression, si aucune structure alu n'est disponible sur site)* | 2 roll-ups + 1 bâche | 492 DH/u + ~400 DH bâche (`Imprimerie.ma`) | **1 384 DH** |
| **Trophées du podium** *(verre gravé avec coffret)* | 3 trophées | ~300 DH/unité (`Tropheepersonnalise.ma`) | **900 DH** |
| **Pause-café (Jour 1 après-midi)** *(≤ 14 membres bureau DataLab inclus ; géré par SOLE)* | ≤ 118 pers. | À définir / SOLE | À définir / SOLE |
| **Estimation indicative partielle** *(hors postes À définir / SOLE)* | | | **5 234 DH** |

> *Idée optionnelle : les sacs de goodies (ex. carnet, stylo ou goodies UM6P) ont été retirés du chiffrage et du programme, car les étudiants participants sont déjà issus de l'UM6P ; si un stock existe déjà sur le campus, un petit kit de bienvenue pourrait éventuellement être envisagé pour les 4 membres du jury.*

- **Hors périmètre budgétaire / plateforme gratuite** :
  - **Cash prizes (6 000 DH)** : financés exclusivement par les sponsors (le BDE ne gère que les transactions comptables et la facturation).
  - **Petites impressions & plateforme Kaggle** : les impressions de petit format (affiches, certificats, petits supports) sont gérées séparément par DataLab. L'hébergement sur **Kaggle Community Competitions est gratuit (0 DH)**.
6. **Contact (`#contact`)** : `datalab@emines.um6p.ma` et **Samy Youssoufine** (`samy.youssoufine@emines.um6p.ma`, `+212 6 66 64 98 01`).

---

## 3. Vérifications effectuées

- **Conformité `TASTE.md`** : aucun tiret cadratin, aucune flèche Unicode, `border-radius: 0`, aucun dégradé, syntaxe JS (`node --check`) et parité EN/FR vérifiées.
- **Contrôle des corrections** : zéro mention obsolète (`Student Life`, `Vie Étudiante`, effectif `115`, `24 513 DH`, `20 193 DH`, `4 roll-ups`, `24 sacs`, `70 DH`, fournisseurs retirés, colonne priorité, ou gestion séparée payante de Kaggle).
- **PDF LaTeX** : compilation XeLaTeX (2 passes) de `technical_overview_en.tex` et `technical_overview_fr.tex`, puis inspection visuelle des 6 pages générées (3 pages A4 par langue, schéma vertical TikZ côte à côte en page 2, tableau 4 colonnes sans coupure).
