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

## 3. Modifier les textes, projets ou paroles synchronisées
Ouvre le fichier `js/data.js` avec n'importe quel éditeur de texte :
- Chaque projet a sa fiche technique (`problem`, `solution`, `result`).
- Chaque musique possède un tableau `lyrics` avec `{ time: secondes, text: "Ta phrase" }` pour le défilement karaoké en temps réel.
