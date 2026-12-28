# Portfolio — Scorpdye (Technical Artist)

Architecture statique légère (HTML5 / CSS3 / JS Vanilla + Three.js), prête pour l'hébergement local, sur clé USB ou en ligne (GitHub Pages / Cloudflare Pages / Netlify).

## 1. Lancer le site sur ton PC
- **Sur Windows :** Double-clique simplement sur `LANCER-SITE.bat` (nécessite Python installé) ou ouvre `index.html` dans ton navigateur.
- **Via VS Code :** Installe l'extension *Live Server* et clique sur *Go Live*.

## 2. Où glisser tes vrais fichiers médias ?
Tout est centralisé dans le dossier `assets/` :
- `assets/images/` : Tes captures d'écran de projets et tes images `before` / `after` pour le slider Lighting (`lighting-decharge-before.jpg`, `lighting-decharge-after.jpg`, etc.).
- `assets/3d/` : Tes exports 3D au format `.glb` ou `.gltf`.
- `assets/videos/` : Ta Demo Reel en boucle (`demo-reel-bg.mp4`).
- `assets/audio/` : Tes musiques au format `.mp3` (`protocol-iv.mp3`, etc.).

## 3. Page Projets : onglets, projets et montres
Tout se passe dans `js/data.js` :
- **Ajouter un onglet :** copie un bloc dans `collections` et change son `id` et son `title`.
- **Ranger un projet :** mets l'`id` de l'onglet dans le champ `collection` du projet.
- **Projet sans visuel :** sa carte reste masquée et son nom apparaît dans la ligne « En préparation ». Dépose l'image dans `assets/images/` avec le nom indiqué dans `image` : la carte apparaît toute seule.
- **Montre terminée :** dans `watches`, mets `status: "done"` et le chemin de l'image. `"wip"` = tu la remodélises, `"base"` = base 3D seulement. Les images de chaque montre sont dans `views`.
- **Accueil :** `heroWatchStart` choisit la montre affichée en premier, `heroWatches: false` remet L'Attrapeur.
- **Contact :** remplis `contact` (email, LinkedIn, ArtStation) pour l'afficher en bas de toutes les pages.

- **Vidéo sur une carte :** mets un `.mp4` court et sans son dans `assets/videos/` et son chemin dans le champ `video` du projet. Les `gallery` acceptent aussi les `.mp4`.

## 4. Langues (français, anglais, espagnol, allemand)
- Tu écris toujours en français dans `js/data.js` et dans les pages.
- Les traductions sont dans `js/traductions.js` : une ligne par texte, `[français, anglais, espagnol, allemand]`. Un texte sans traduction reste en français.
- Lien direct pour un recruteur : ajoute `?lang=en` (ou `es`, `de`) à l'adresse du site.

## 5. Modifier les textes, projets ou paroles synchronisées
Ouvre le fichier `js/data.js` avec n'importe quel éditeur de texte :
- Chaque projet a sa fiche technique (`problem`, `solution`, `result`).
- Chaque musique possède un tableau `lyrics` avec `{ time: secondes, text: "Ta phrase" }` pour le défilement karaoké en temps réel.
