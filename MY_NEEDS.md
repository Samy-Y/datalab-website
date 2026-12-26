# MY_NEEDS.md : État du site DataLab EMINES

Ce fichier résume ce qui est en place dans la version statique actuelle (prête pour GitHub Pages sur `data-lab.ma`) et les trois seuls éléments restants pour une future mise à jour.

## Intégré dans cette version

- **Direction artistique** : grille éditoriale suisse à géométrie angulaire (`0px` de rayon, zéro dégradé, zéro motif de fond, zéro badge, zéro statistique), toggle clair/sombre (`#FFFFFF` / `#272727`) avec bascule automatique des logos couleur texte noir/blanc, bandes pleines à fort contraste sur la page À propos, liens soulignés à fort contraste avec survol plein `#AE87C4`.
- **Navigation** : page d'accueil fidèle au wireframe (logo, langue `FR/EN`, toggle thème, liens, Instagram et LinkedIn), menu en mini fenêtre popup chanfreinée (sans tiroir latéral).
- **Vrais assets optimisés (`assets/web/`)** :
  - `main_club_pic.jpg` redressée et recadrée en paysage (`1380 × 900`).
  - `ml_bootcamp.jpg` recadrée (`1100 × 671`).
  - Les 14 portraits du bureau (`2026–2027`) normalisés en `640 × 640` transparents/neutres sans altérer les fichiers originaux dans `assets/board/`.
  - Favicon `assets/misc/datalab_letter_a.svg` et Open Graph `assets/misc/opengraph_datalab.png`.
- **Événements passés uniquement** :
  - `UDSC 2026 × PharmaHack` (`2 – 4 octobre 2026`, co-organisé avec E++ et PharmaVision, 15 équipes / 75 participants, qualificatif NDSC) avec modale et galerie de 3 photos.
  - `ML Bootcamp` (`Oct. 2024`) sans modale, avec la photo réelle.
  - `Local Data Science Challenge` (`Mars 2023`, cas « DataLab Store ») avec modale à image unique.
- **Page Projets** : copie vectorielle exacte de l'illustration du wireframe, texte court bilingue, composition abstraite en carreaux plats.
- **Déploiement GitHub Pages** : `404.html` bilingue avec accent rouge (`#C53F55` / `#963A49`), `CNAME` (`data-lab.ma`) et `.nojekyll`.

## Éléments restants pour plus tard

1. **Photos définitives d'événements** :
   - Remplacer les photos Unsplash provisoires de **UDSC 2026** (3 photos) et du **Local Data Science Challenge** (1 photo) par de vraies photos si disponibles.
   - Choisir la photo finale de **ML Bootcamp** si vous préférez une autre vue que `assets/events/ml_bootcamp.jpg`.
2. **Illustration finale de la page Projets** :
   - Fournir le fichier SVG final pour remplacer la copie vectorielle issue de `wireframes.drawio.pdf`.
3. **Contenu des projets** :
   - Quand les premiers projets seront prêts à être publiés : titre FR/EN, résumé court, année, lien GitHub/démo et visuel d'aperçu pour chacun.
