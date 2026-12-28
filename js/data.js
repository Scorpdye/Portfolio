/* ==========================================================================
   FICHIER DE DONNÉES CENTRALISÉ — SCORPDYE
   Modifiez simplement ce fichier pour ajouter vos futurs projets, modèles 3D,
   comparatifs lighting ou musiques avec paroles synchronisées.
   ========================================================================== */

const PORTFOLIO_DATA = {
    profile: {
        pseudo: "Scorpdye",
        role: "Technical Artist",
        subRoles: ["Shaders & VFX", "Lighting & Ambiance", "3D Hard-Surface / Organique", "Optimisation Temps Réel"],
        tagline: "Le pont entre direction artistique et performance temps réel. Je conçois des shaders, des effets visuels, des éclairages cinématographiques et des pipelines optimisés sur Unity 6.",
        status: "Disponible — Opportunités Studio / Freelance / Mastère"
    },

    /* ----------------------------------------------------------------------
       CONTACT — remplis ce que tu veux afficher en bas de chaque page.
       Un champ vide ("") n'est pas affiché.
       ---------------------------------------------------------------------- */
    contact: {
        email: "",
        linkedin: "",
        artstation: ""
    },

    /* ----------------------------------------------------------------------
       ACCUEIL — à droite du titre
         false = L'Attrapeur (modèle / wireframe)
         true  = les montres, avec la liste des signes et des vues
       ---------------------------------------------------------------------- */
    heroWatches: true,
    heroWatchStart: "Scorpion", // la montre affichée en premier

    /* ----------------------------------------------------------------------
       ONGLETS DE LA PAGE PROJETS
       Pour ajouter un onglet : copie un bloc { ... }, change "id" et "title",
       puis mets ce même id dans le champ "collection" de tes projets.
         status   : petit texte à côté du titre ("En cours", "Annulé"...)
         role     : ton rôle sur le projet (vide = non affiché)
         tasks    : (facultatif) liste de ce que tu fais sur le projet
         compare  : (facultatif) curseur entre deux images de même taille
         gallery  : (facultatif) galerie d'images : titre, intro et éléments.
                    "position" choisit la partie visible (ex. "50% 0%").
                    "highlight: true" met un élément en grand. La première image
                    de la liste sert de vignette, les autres s'ouvrent au clic.
         tasksTitle : (facultatif) titre de cette liste
         empty    : texte affiché tant que l'onglet n'a aucun visuel
         lighting : true = affiche le slider avant / après dans l'onglet
         zodiac   : true = affiche le cadran de la série de montres
       ---------------------------------------------------------------------- */
    collections: [
        {
            id: "jeanne-darc",
            title: "Jeanne d'Arc",
            status: "En cours",
            role: "",
            summary: "Jeu réalisé en équipe pendant ma formation. J'y travaille côté graphisme, en lien direct avec les concepteurs.",
            tasks: [
                "VFX et shaders",
                "Effets des ultimes",
                "Ambiance et lighting",
                "Optimisation graphique",
                "Import et intégration des assets graphiques",
                "UI",
                "Recherche visuelle et design des créatures",
                "3D organique (à venir)"
            ],
            gallery: {
                title: "Les démons",
                intro: "Références, dizaines d'itérations assistées par IA, tri avec l'équipe, puis planches validées. Tous partagent les mêmes codes : un crâne d'animal en guise de visage, une rune gravée et des veines incandescentes sous la peau.",
                items: [
                    {
                        title: "Démon pétaure",
                        meta: "1,20 m",
                        text: "Petit démon planeur inspiré du pétaure : membrane entre les bras et le corps, serres, déplacement à quatre pattes, en vol plané ou accroché à la paroi. C'est lui que je vais sculpter en 3D organique.",
                        highlight: true,
                        images: ["assets/images/demon-petaure.jpg"]
                    },
                    {
                        title: "Démon hibou",
                        meta: "2,50 m",
                        text: "Crâne de hibou cornu, manteau de plumes et cavité abdominale incandescente.",
                        images: ["assets/images/demon-hibou.jpg", "assets/images/demon-hibou-pose.jpg", "assets/images/demon-hibou-tetes.jpg"]
                    },
                    {
                        title: "Gardien des âmes",
                        meta: "1,70 m → 2,50 m",
                        text: "Crâne de poisson-vipère et lanterne en forme mineure, crâne de baudroie et leurre lumineux en forme majeure.",
                        images: ["assets/images/demon-soul-evolution.jpg", "assets/images/demon-soul-mineur.jpg", "assets/images/demon-soul-majeur.jpg"]
                    },
                    {
                        title: "Démon sorcier",
                        meta: "1,70 m → 2,50 m",
                        text: "Crâne de caméléon. La forme mineure reste au sol, la forme majeure lévite.",
                        images: ["assets/images/demon-sorcier-evolution.jpg", "assets/images/demon-sorcier-mineur.jpg", "assets/images/demon-sorcier-majeur.jpg"]
                    },
                    {
                        title: "Démon berserker",
                        meta: "2,50 m",
                        text: "Forme majeure : silhouette massive, défenses et fers de captivité brisés.",
                        images: ["assets/images/demon-berserker.jpg"]
                    },
                    {
                        title: "Démon enchaîné",
                        meta: "1,70 m",
                        text: "Crâne d'animal cornu, bandages et chaînes aux poignets.",
                        images: ["assets/images/demon-cornu.jpg"]
                    },
                    {
                        title: "Démon ailé",
                        meta: "~ 1 m",
                        text: "Crâne à long bec et ailes membraneuses déchirées.",
                        images: ["assets/images/demon-aile.jpg"]
                    }
                ]
            },
            empty: "Les visuels seront ajoutés ici dès qu'ils pourront être publiés."
        },
        {
            id: "ivth-law",
            title: "The IVth Law",
            status: "Projet annulé",
            role: "Technical Artist & 3D Real Time Artist",
            summary: "Jeu réalisé en équipe sous Unity 6 HDRP. J'y étais seul responsable du lighting, des VFX, des shaders et de l'optimisation graphique.",
            tasksTitle: "Ce que j'ai fait",
            tasks: [
                "Lighting et ambiance, seul",
                "VFX et shaders, seul",
                "Optimisation graphique, seul",
                "Migration URP vers HDRP",
                "Modélisation de L'Attrapeur"
            ],
            empty: "Visuels en préparation.",
            lighting: true
        },
        {
            id: "watch",
            title: "Watch",
            status: "Série en cours",
            role: "",
            summary: "Douze montres, une par signe du zodiaque. Une série personnelle, faite pour le plaisir.",
            empty: "Prochaine étape : la remodélisation, signe par signe.",
            compare: {
                title: "Taureau : du concept à la base 3D",
                text: "À gauche, le concept généré par IA. À droite, la base de travail sous Blender.",
                next: "Prochaines étapes : remodélisation, optimisation, UV, textures sous Substance Painter, puis rendu en temps réel dans Unity.",
                leftLabel: "Concept IA",
                rightLabel: "Base 3D",
                left: "assets/images/watch-taureau-concept-cale.jpg",
                right: "assets/images/watch-taureau-face.jpg"
            },
            gallery: {
                title: "Les douze bases 3D",
                intro: "Une base mécanique commune, déclinée en douze signes. Avant remodélisation.",
                items: [
                    {
                        title: "La série complète",
                        meta: "Douze signes",
                        text: "Chaque montre a sa figure, ses aiguilles, ses matières et ses couleurs.",
                        highlight: true,
                        position: "50% 50%",
                        images: ["assets/images/watch-serie-12.jpg"]
                    },
                    {
                        title: "Vue éclatée",
                        meta: "Douze signes",
                        text: "La montre démontée, du bracelet aux index.",
                        position: "50% 50%",
                        unit: "images",
                        images: ["assets/images/watch-3d-taureau-eclatee.jpg", "assets/images/watch-3d-belier-eclatee.jpg", "assets/images/watch-3d-gemeaux-eclatee.jpg", "assets/images/watch-3d-cancer-eclatee.jpg", "assets/images/watch-3d-lion-eclatee.jpg", "assets/images/watch-3d-vierge-eclatee.jpg", "assets/images/watch-3d-balance-eclatee.jpg", "assets/images/watch-3d-scorpion-eclatee.jpg", "assets/images/watch-3d-sagittaire-eclatee.jpg", "assets/images/watch-3d-capricorne-eclatee.jpg", "assets/images/watch-3d-verseau-eclatee.jpg", "assets/images/watch-3d-poissons-eclatee.jpg"]
                    },
                    {
                        title: "Vue trois quarts",
                        meta: "Douze signes",
                        text: "Boîtier à facettes, lunette vissée et bracelet articulé.",
                        position: "50% 50%",
                        unit: "images",
                        images: ["assets/images/watch-3d-lion-trois-quarts.jpg", "assets/images/watch-3d-belier-trois-quarts.jpg", "assets/images/watch-3d-taureau-trois-quarts.jpg", "assets/images/watch-3d-gemeaux-trois-quarts.jpg", "assets/images/watch-3d-cancer-trois-quarts.jpg", "assets/images/watch-3d-vierge-trois-quarts.jpg", "assets/images/watch-3d-balance-trois-quarts.jpg", "assets/images/watch-3d-scorpion-trois-quarts.jpg", "assets/images/watch-3d-sagittaire-trois-quarts.jpg", "assets/images/watch-3d-capricorne-trois-quarts.jpg", "assets/images/watch-3d-verseau-trois-quarts.jpg", "assets/images/watch-3d-poissons-trois-quarts.jpg"]
                    },
                    {
                        title: "Tourbillon",
                        meta: "Douze signes",
                        text: "La cage, les ponts et les rubis du mécanisme.",
                        position: "50% 60%",
                        unit: "images",
                        images: ["assets/images/watch-3d-scorpion-tourbillon.jpg", "assets/images/watch-3d-belier-tourbillon.jpg", "assets/images/watch-3d-taureau-tourbillon.jpg", "assets/images/watch-3d-gemeaux-tourbillon.jpg", "assets/images/watch-3d-cancer-tourbillon.jpg", "assets/images/watch-3d-lion-tourbillon.jpg", "assets/images/watch-3d-vierge-tourbillon.jpg", "assets/images/watch-3d-balance-tourbillon.jpg", "assets/images/watch-3d-sagittaire-tourbillon.jpg", "assets/images/watch-3d-capricorne-tourbillon.jpg", "assets/images/watch-3d-verseau-tourbillon.jpg", "assets/images/watch-3d-poissons-tourbillon.jpg"]
                    }
                ]
            },
            zodiac: true
        },
        {
            id: "perso",
            title: "Perso",
            status: "",
            role: "",
            summary: "Modèles 3D et personnages réalisés en dehors des deux jeux.",
            empty: "Visuels en préparation."
        }
    ],

    /* ----------------------------------------------------------------------
       SÉRIE DE MONTRES (onglet Watch)
         status : ""     = pas commencée
                  "wip"  = en cours (contour rouge sur le cadran)
                  "done" = terminée (signe allumé + carte avec l'image)
         views   : (facultatif) vues du modèle, pour le sélecteur de l'accueil
         concept : image du concept, affichée quand on clique sur le signe
         image  : ex. "assets/images/watch-lion.jpg"
       ---------------------------------------------------------------------- */
    watches: [
        { sign: "Bélier", status: "base", concept: "assets/images/watch-concept-belier.jpg", image: "", summary: "",
          views: [{ name: "Face", image: "assets/images/watch-3d-belier-face.jpg" }, { name: "Trois quarts", image: "assets/images/watch-3d-belier-trois-quarts.jpg" }, { name: "Tourbillon", image: "assets/images/watch-3d-belier-tourbillon.jpg" }, { name: "Éclatée", image: "assets/images/watch-3d-belier-eclatee.jpg" }] },
        { sign: "Taureau", status: "base", concept: "assets/images/watch-concept-taureau.jpg", image: "", summary: "",
          views: [{ name: "Face", image: "assets/images/watch-3d-taureau-face.jpg" }, { name: "Trois quarts", image: "assets/images/watch-3d-taureau-trois-quarts.jpg" }, { name: "Tourbillon", image: "assets/images/watch-3d-taureau-tourbillon.jpg" }, { name: "Éclatée", image: "assets/images/watch-3d-taureau-eclatee.jpg" }] },
        { sign: "Gémeaux", status: "base", concept: "assets/images/watch-concept-gemeaux.jpg", image: "", summary: "",
          views: [{ name: "Face", image: "assets/images/watch-3d-gemeaux-face.jpg" }, { name: "Trois quarts", image: "assets/images/watch-3d-gemeaux-trois-quarts.jpg" }, { name: "Tourbillon", image: "assets/images/watch-3d-gemeaux-tourbillon.jpg" }, { name: "Éclatée", image: "assets/images/watch-3d-gemeaux-eclatee.jpg" }] },
        { sign: "Cancer", status: "base", concept: "assets/images/watch-concept-cancer.jpg", image: "", summary: "",
          views: [{ name: "Face", image: "assets/images/watch-3d-cancer-face.jpg" }, { name: "Trois quarts", image: "assets/images/watch-3d-cancer-trois-quarts.jpg" }, { name: "Tourbillon", image: "assets/images/watch-3d-cancer-tourbillon.jpg" }, { name: "Éclatée", image: "assets/images/watch-3d-cancer-eclatee.jpg" }] },
        { sign: "Lion", status: "base", concept: "assets/images/watch-concept-lion.jpg", image: "", summary: "",
          views: [{ name: "Face", image: "assets/images/watch-3d-lion-face.jpg" }, { name: "Trois quarts", image: "assets/images/watch-3d-lion-trois-quarts.jpg" }, { name: "Tourbillon", image: "assets/images/watch-3d-lion-tourbillon.jpg" }, { name: "Éclatée", image: "assets/images/watch-3d-lion-eclatee.jpg" }] },
        { sign: "Vierge", status: "base", concept: "assets/images/watch-concept-vierge.jpg", image: "", summary: "",
          views: [{ name: "Face", image: "assets/images/watch-3d-vierge-face.jpg" }, { name: "Trois quarts", image: "assets/images/watch-3d-vierge-trois-quarts.jpg" }, { name: "Tourbillon", image: "assets/images/watch-3d-vierge-tourbillon.jpg" }, { name: "Éclatée", image: "assets/images/watch-3d-vierge-eclatee.jpg" }] },
        { sign: "Balance", status: "base", concept: "assets/images/watch-concept-balance.jpg", image: "", summary: "",
          views: [{ name: "Face", image: "assets/images/watch-3d-balance-face.jpg" }, { name: "Trois quarts", image: "assets/images/watch-3d-balance-trois-quarts.jpg" }, { name: "Tourbillon", image: "assets/images/watch-3d-balance-tourbillon.jpg" }, { name: "Éclatée", image: "assets/images/watch-3d-balance-eclatee.jpg" }] },
        { sign: "Scorpion", status: "base", concept: "assets/images/watch-concept-scorpion.jpg", image: "", summary: "",
          views: [{ name: "Face", image: "assets/images/watch-3d-scorpion-face.jpg" }, { name: "Trois quarts", image: "assets/images/watch-3d-scorpion-trois-quarts.jpg" }, { name: "Tourbillon", image: "assets/images/watch-3d-scorpion-tourbillon.jpg" }, { name: "Éclatée", image: "assets/images/watch-3d-scorpion-eclatee.jpg" }] },
        { sign: "Sagittaire", status: "base", concept: "assets/images/watch-concept-sagittaire.jpg", image: "", summary: "",
          views: [{ name: "Face", image: "assets/images/watch-3d-sagittaire-face.jpg" }, { name: "Trois quarts", image: "assets/images/watch-3d-sagittaire-trois-quarts.jpg" }, { name: "Tourbillon", image: "assets/images/watch-3d-sagittaire-tourbillon.jpg" }, { name: "Éclatée", image: "assets/images/watch-3d-sagittaire-eclatee.jpg" }] },
        { sign: "Capricorne", status: "base", concept: "assets/images/watch-concept-capricorne.jpg", image: "", summary: "",
          views: [{ name: "Face", image: "assets/images/watch-3d-capricorne-face.jpg" }, { name: "Trois quarts", image: "assets/images/watch-3d-capricorne-trois-quarts.jpg" }, { name: "Tourbillon", image: "assets/images/watch-3d-capricorne-tourbillon.jpg" }, { name: "Éclatée", image: "assets/images/watch-3d-capricorne-eclatee.jpg" }] },
        { sign: "Verseau", status: "base", concept: "assets/images/watch-concept-verseau.jpg", image: "", summary: "",
          views: [{ name: "Face", image: "assets/images/watch-3d-verseau-face.jpg" }, { name: "Trois quarts", image: "assets/images/watch-3d-verseau-trois-quarts.jpg" }, { name: "Tourbillon", image: "assets/images/watch-3d-verseau-tourbillon.jpg" }, { name: "Éclatée", image: "assets/images/watch-3d-verseau-eclatee.jpg" }] },
        { sign: "Poissons", status: "base", concept: "assets/images/watch-concept-poissons.jpg", image: "", summary: "",
          views: [{ name: "Face", image: "assets/images/watch-3d-poissons-face.jpg" }, { name: "Trois quarts", image: "assets/images/watch-3d-poissons-trois-quarts.jpg" }, { name: "Tourbillon", image: "assets/images/watch-3d-poissons-tourbillon.jpg" }, { name: "Éclatée", image: "assets/images/watch-3d-poissons-eclatee.jpg" }] }
    ],

    /* ----------------------------------------------------------------------
       PROJETS
         collection : l'id de l'onglet où ranger le projet
         image      : la carte apparaît toute seule dès que le fichier existe
         imagePosition : (facultatif) partie visible de l'image, ex. "50% 0%" = haut
         video      : (facultatif) boucle courte jouée sur la carte (.mp4)
         bigMetric  : (facultatif) chiffre affiché à la place de l'image
                      tant qu'il n'y a pas de visuel
         gallery    : (facultatif) images en plus dans la fiche Breakdown
         link       : (facultatif) le bouton de la carte ouvre cette page
       ---------------------------------------------------------------------- */
    projects: [
        {
            id: "opti-ivth-law",
            collection: "ivth-law",
            gallery: ["assets/images/opti-avant-apres.jpg"],
            bigMetric: { before: 9.8, step: 42.8, after: 120, label: "100–120", unit: "FPS" },
            featured: true,
            category: "tech-art",
            categoryLabel: "Tech Art & Optimisation",
            engine: "Unity 6 HDRP",
            title: "Optimisation Temps Réel — The IVth Law",
            summary: "De 9.8 à 42.8 FPS à la première passe, puis 100 à 120 FPS après plusieurs passes : audit Profiler, refonte des Shadow Casters, des LODs et BatchRendererGroup.",
            tags: ["Profiler", "LODs", "Shadow Casters", "BatchRendererGroup", "Occlusion Culling"],
            image: "assets/images/opti-ivth-law.jpg",
            video: "",
            model3d: "",
            metrics: "9.8 → 100–120 FPS | Batches: 6315 → 2751 | Shadows: 19k → 7.8k",
            breakdown: {
                problem: "Chute critique à 9.8 FPS (101.8 ms/frame) sur scène complexe avec 19 000 Shadow Casters et 6 315 CPU batches.",
                solution: "Désactivation des ombres sur micro-props, arrêt des ombres sur LODs lointains, remplacement par Spot Lights exclusifs (~30% avec ombres) et migration vers BatchRendererGroup.",
                result: "Première passe à 42.8 FPS (23.3 ms), puis 100 à 120 FPS après plusieurs passes. Dès la première : plus de 55% de batches CPU en moins, 60% de Shadow Casters en moins, et une mémoire réduite de 16 à 8 Go de RAM."
            }
        },
        {
            id: "world-scan-custom-pass",
            collection: "ivth-law",
            vfxId: "world-scan",
            featured: true,
            category: "vfx-shader",
            categoryLabel: "VFX & Custom Pass",
            engine: "Unity 6 HDRP",
            title: "World Scan — Custom Pass Volume",
            summary: "Onde de scan tactique post-process injectée après le rendu opaque exploitant le Depth Buffer et les Normales sans alourdir la géométrie.",
            tags: ["HDRP Custom Pass", "Depth & Normals", "Shader Graph", "Tooling Design"],
            image: "assets/images/world-scan.jpg",
            video: "assets/videos/world-scan.mp4",
            model3d: "",
            gallery: ["assets/videos/world-scan.mp4", "assets/images/world-scan-contours.jpg", "assets/images/world-scan-onde.jpg"],
            metrics: "0 géométrie ajoutée | Masquage sphérique dynamique",
            breakdown: {
                problem: "Besoin d'un scan environnemental lisible sur toute une usine Sci-Fi sans dupliquer les matériaux ni surcharger les draw calls.",
                solution: "Injection d'un shader plein écran via Custom Pass Volume (After Opaque), détection de contours par Depth/Normals et propagation sphérique pilotée par script.",
                result: "Les concepteurs n'ont que deux valeurs à animer : « Radius Out » pour propager l'onde, « Radius In » pour la dissiper. Le reste du shader leur est masqué."
            }
        },
        {
            id: "demons-jeanne-darc",
            collection: "",
            link: "projets.html?projet=jeanne-darc",
            linkLabel: "Voir les démons →",
            featured: true,
            category: "3d-art",
            categoryLabel: "Design de créatures",
            engine: "Jeanne d'Arc",
            title: "Les démons de Jeanne d'Arc",
            summary: "Recherche visuelle et planches des démons du jeu, du premier essai aux versions validées par l'équipe.",
            tags: ["Références", "Itérations assistées par IA", "Planches", "Direction visuelle"],
            image: "assets/images/demon-soul-evolution.jpg",
            imagePosition: "50% 12%",
            metrics: "7 démons validés"
        },
        {
            id: "serie-zodiaque",
            collection: "",
            link: "projets.html?projet=watch",
            linkLabel: "Voir les montres →",
            featured: true,
            category: "3d-art",
            categoryLabel: "3D Hard-Surface",
            engine: "Blender",
            title: "Série Zodiaque — 12 montres",
            summary: "Douze montres à mécanisme squelette et tourbillon, une par signe du zodiaque. Bases 3D prêtes, remodélisation à venir.",
            tags: ["Hard-Surface", "Blender", "Tourbillon"],
            image: "assets/images/watch-serie-carte.jpg",
            metrics: "12 / 12 bases 3D"
        },
        {
            id: "robot-attrapeur",
            collection: "ivth-law",
            featured: true,
            category: "3d-art",
            categoryLabel: "3D Hard-Surface",
            engine: "Blender",
            title: "L'Attrapeur — Mécha Quadrupède",
            summary: "Modélisation hard-surface d'un robot de chantier quadrupède pour The IVth Law. Les textures et l'animation ont été faites par d'autres membres de l'équipe.",
            tags: ["Hard-Surface", "Blender", "The IVth Law"],
            image: "assets/images/attrapeur-modele.jpg",
            video: "assets/videos/attrapeur.mp4",
            model3d: "assets/3d/attrapeur.glb",
            gallery: ["assets/videos/attrapeur.mp4", "assets/images/attrapeur-modele.jpg", "assets/images/attrapeur-wireframe.jpg", "assets/images/attrapeur-planche.jpg"],
            metrics: "Quadrupède 360° | Pince rétractable",
            breakdown: {
                problem: "Créer un ennemi mécanique crédible avec une amplitude de mouvement à 360° et une pince articulée tout en respectant le budget temps réel.",
                solution: "Modélisation sous Blender, avec des pièces séparées pour les bras, la pince et les quatre pattes.",
                result: "Modèle transmis à l'équipe, qui a pris le relais sur les textures et l'animation pendant que j'assurais le lighting, les VFX, les shaders et l'optimisation."
            }
        },
        {
            id: "migration-urp-hdrp",
            collection: "ivth-law",
            bigMetric: { value: "+1500", unit: "assets renommés" },
            featured: false,
            category: "tech-art",
            categoryLabel: "Pipeline & Tooling C#",
            engine: "Unity URP → HDRP",
            title: "Migration URP vers HDRP & Tooling C#",
            summary: "Portage de packs d'assets complexes vers HDRP : résolution automatisée de +1500 conflits de classes via script C# et restauration manuelle des shaders Amplify.",
            tags: ["URP to HDRP", "C# Editor Tooling", "Amplify Shader", "VFX Restauration"],
            image: "assets/images/urp-hdrp.jpg",
            video: "",
            model3d: "",
            gallery: ["assets/videos/migration-vfx.mp4", "assets/images/migration-conflits.jpg", "assets/images/migration-vfx.jpg"],
            metrics: "+1500 assets renommés en masse | 0 erreur de compilation",
            breakdown: {
                problem: "Conflits bloquants (Safe Mode) entre classes identiques ('WeaponFX') de deux packages et shaders Amplify incompatibles après passage en HDRP.",
                solution: "Développement d'un outil C# custom pour suffixer et isoler +1500 assets/scripts automatiquement, puis adaptation manuelle des passes de transparence et d'émission dans Amplify.",
                result: "Pipeline HDRP unifié, muzzle flashes, impacts et particules pleinement fonctionnels sans devoir recréer les shaders de zéro."
            }
        },
        {
            id: "beretta-92x",
            collection: "perso",
            featured: true,
            category: "3d-art",
            categoryLabel: "3D Hard-Surface",
            engine: "Blender / Substance / Unity 6",
            title: "Beretta 92X Performance — Vue Éclatée",
            summary: "Reproduction haute précision d'une arme de poing avec mécanique interne démontable, baking High-to-Low Poly et rendu matériaux réalistes.",
            tags: ["Hard-Surface", "Weapon Art", "High/Low Poly", "Substance Painter"],
            image: "assets/images/beretta-92x.jpg",
            video: "",
            model3d: "assets/3d/beretta.glb",
            metrics: "Pièces internes complètes | Baking normal/AO haute définition",
            breakdown: {
                problem: "Modéliser une arme détaillée adaptée aussi bien aux plans rapprochés (FPS/inspection) qu'à l'optimisation temps réel.",
                solution: "Séparation complète des pièces mobiles (culasse, canon, ressort, chargeur), optimisation des UV et travail précis sur la rugosité métallique.",
                result: "Modèle propre avec wireframe maîtrisé et rendu photoréaliste sous Unity 6."
            }
        },
        {
            id: "air-drop-vfx",
            collection: "ivth-law",
            vfxId: "air-drop-vfx",
            featured: true,
            category: "vfx-shader",
            categoryLabel: "VFX & Shaders",
            engine: "Unity 6 VFX Graph",
            title: "Air Drop Sci-Fi — Remplacement Fumigène",
            summary: "Balise de largage holographique combinant VFX Graph, shader flipbook au sol et anneau de périmètre orienté Game Design.",
            tags: ["VFX Graph", "FlipBook Shader", "Prefab Drag & Drop", "Optimisation"],
            image: "assets/images/air-drop-poster.jpg",
            video: "assets/videos/air-drop.mp4",
            model3d: "",
            gallery: ["assets/videos/air-drop.mp4", "assets/images/air-drop.jpg", "assets/images/air-drop-flipbook.jpg", "assets/images/air-drop-barriere.jpg"],
            metrics: "1 seul VFX | 3 Shaders | 1 Prefab Drag & Drop",
            breakdown: {
                problem: "Remplacer les grenades fumigènes classiques (coûteuses en overdraw) par un repère visuel Sci-Fi clair et instantané.",
                solution: "Combinaison d'un faisceau vertical VFX Graph, d'un shader FlipBook animé au sol et d'une barrière circulaire texturée sous Photoshop.",
                result: "Effet ultra-lisible à longue distance regroupé dans un prefab unique prêt à glisser-déposer pour les designers."
            }
        },
        {
            id: "barriere-holographique",
            collection: "ivth-law",
            featured: false,
            category: "vfx-shader",
            categoryLabel: "Shaders & Line Renderer",
            engine: "Unity 6",
            title: "Barrière Holographique — Dump Zone",
            summary: "Ruban de sécurité holographique défilant piloté par Line Renderer et shader à masque procédural sur un simple plan.",
            tags: ["Line Renderer", "Hologram Shader", "Mask Texture", "Low Cost"],
            image: "assets/images/barriere-holo.jpg",
            video: "assets/videos/barriere.mp4",
            model3d: "",
            gallery: ["assets/videos/barriere.mp4", "assets/images/barriere-holo.jpg", "assets/images/barriere-holo-test.jpg"],
            metrics: "Coût GPU minimal (1 Plane + 1 Shader)",
            breakdown: {
                problem: "Délimiter visuellement les zones dangereuses de l'usine sans modéliser des barrières physiques complexes partout.",
                solution: "Utilisation d'un Line Renderer couplé à un shader holographique animé utilisant une texture masque créée sur Photoshop.",
                result: "Placement libre dans le niveau par simple tracé de points avec un rendu néon/pixelisé très lisible."
            }
        },
        {
            id: "nade-electric-heals",
            collection: "ivth-law",
            vfxId: "nade-electric-heals",
            featured: false,
            category: "vfx-shader",
            categoryLabel: "VFX / Spline / FSM",
            engine: "Unity 6",
            title: "Nade Electric, Heals & Hittable Zone",
            summary: "Suite d'effets de gameplay interactifs : arcs électriques sur splines Bézier, bouclier de soin trapézoïdal et shader d'atlas de points faibles.",
            tags: ["Bezier Splines", "FSM", "Shader Atlas", "Gameplay Feedback"],
            image: "assets/images/nade-electric-poster.jpg",
            video: "assets/videos/nade-electric.mp4",
            model3d: "",
            gallery: ["assets/videos/nade-electric.mp4", "assets/videos/heal.mp4", "assets/videos/hittable.mp4", "assets/images/nade-electric.jpg", "assets/images/heal-zone.jpg", "assets/images/hittable-jeu.jpg", "assets/images/nade-electric-robots.jpg", "assets/images/heal-shader.jpg", "assets/images/hittable-robots.jpg"],
            metrics: "Communication Script ↔ Shader en temps réel",
            breakdown: {
                problem: "Fournir des retours visuels immédiats sur les états de combat (drain d'énergie, soin en zone, points faibles ennemis).",
                solution: "Pour le soin, le Game Design voulait une zone modifiable : un script C# génère le trapèze directement dans Unity et recalcule ses UV pour que le shader s'applique proprement. Pour la grenade, l'éclair suit une spline 3D cassée par un bruit haute fréquence, et des FSM Playmaker synchronisent l'effet avec le jeu.",
                result: "Les concepteurs changent la taille de la zone sans repasser par Blender, et les effets restent calés sur les états du jeu."
            }
        },
        {
            id: "heavy-robot-variants",
            collection: "perso",
            featured: false,
            category: "3d-art",
            categoryLabel: "3D & LookDev",
            engine: "Blender / Substance Painter",
            title: "Heavy Robot — Multi-Style Surfacing",
            summary: "Exploration de direction artistique sur un même châssis mécha : déclinaison Cel-Shading (façon Borderlands) et Grimdark (façon Dreadnought).",
            tags: ["LookDev", "Cel-Shading", "Texturing PBR", "High/Low Poly"],
            image: "assets/images/heavy-robot.jpg",
            video: "",
            model3d: "",
            gallery: ["assets/images/heavy-robot.jpg", "assets/images/heavy-robot-dreadnought.jpg", "assets/images/heavy-robot-high.jpg", "assets/images/heavy-robot-high-wireframe.jpg", "assets/images/heavy-robot-low.jpg"],
            metrics: "2 directions artistiques complètes sur 1 base Low Poly",
            breakdown: {
                problem: "Démontrer la capacité à adapter un même asset hard-surface à deux univers graphiques radicalement opposés.",
                solution: "Travail sur les encrages, courbures et contrastes pour la version Borderlands, puis usure métallique lourde et décalcomanies pour la version Dreadnought.",
                result: "Validation complète de la chaîne High Poly → Low Poly → Surfacing adaptatif."
            }
        },
        {
            id: "stylized-characters",
            collection: "perso",
            featured: false,
            category: "3d-art",
            categoryLabel: "3D Organique / Stylisé",
            engine: "Blender / ZBrush / Substance",
            title: "Personnages Stylisés — Fan art",
            summary: "Personnage chibi décliné en Black Panther et en Carnage. Modèles 3D complets, réalisés comme fan art pour apprendre Substance Painter.",
            tags: ["Organique", "Character Art", "ZBrush / Blender", "Texturing"],
            image: "assets/images/carnage-chibi.jpg",
            imagePosition: "50% 8%",
            video: "",
            model3d: "",
            gallery: ["assets/images/carnage-chibi.jpg", "assets/images/black-panther-chibi.jpg"],
            metrics: "Topologie prête pour le rig et l'intégration Unity 6",
            breakdown: {
                problem: "Apprendre Substance Painter sur un personnage complet, avec deux matières très différentes.",
                solution: "Sculpture des volumes musculaires, retopologie propre et peinture des textures organiques/symbiotiques sous Substance Painter.",
                result: "Modèles expressifs intégrés dans Unity 6 avec éclairage studio trois points."
            }
        }
    ],

    vfxShowcase: [
        {
            id: "world-scan",
            title: "World Scan — Custom Pass Volume",
            category: "HDRP Post-Process // Shader Graph",
            engine: "Unity 6 HDRP",
            summary: "Onde de scan tactique plein écran exploitant le Depth Buffer et les Normales sans surcharger la géométrie de la scène.",
            previewImg: "assets/images/scan-after.jpg",
            previewVideo: "assets/videos/world-scan.mp4", // Laisse vide "" si tu n'as que l'image pour l'instant
            metrics: "0 géométrie ajoutée • Depth & Normals Edge Detection",
            steps: [
                {
                    stepNumber: "ÉTAPE 01",
                    title: "Lecture du Depth Buffer & Normales",
                    description: "Extraction des profondeurs et normales de scène via Custom Pass Volume (After Opaque) pour isoler les arêtes architecturales et les entités.",
                    mediaImg: "assets/images/world-scan-contours.jpg",
                    mediaVideo: "",
                    techNote: "HDRP Custom Pass • Scene Depth / Normal Buffer"
                },
                {
                    stepNumber: "ÉTAPE 02",
                    title: "Masque Sphérique & Propagation",
                    description: "Calcul de la distance monde par rapport à l'origine du scan pour générer un anneau lumineux progressif avec atténuation douce.",
                    mediaImg: "assets/images/world-scan-onde.jpg",
                    mediaVideo: "",
                    techNote: "World Position Reconstruction • Smoothstep Falloff"
                },
                {
                    stepNumber: "ÉTAPE 03",
                    title: "Rendu Final & Tooling Game Design",
                    description: "Intégration de la grille holographique, surbrillance des ennemis et exposition des paramètres clés dans un composant C# simple pour les designers.",
                    mediaImg: "assets/images/scan-after.jpg",
                    mediaVideo: "assets/videos/world-scan.mp4",
                    techNote: "Rendu Production • 60+ FPS constant"
                }
            ]
        },
        {
            id: "air-drop-vfx",
            title: "Air Drop Sci-Fi — Balise Holographique",
            category: "VFX Graph // FlipBook Shader",
            engine: "Unity 6 VFX Graph",
            summary: "Remplacement des grenades fumigènes lourdes par une balise de largage Sci-Fi combinant faisceau vertical, flipbook au sol et périmètre.",
            previewImg: "assets/images/air-drop-poster.jpg",
            previewVideo: "assets/videos/air-drop.mp4",
            metrics: "1 VFX Graph • 3 Shaders • Overdraw divisé par 4",
            steps: [
                {
                    stepNumber: "ÉTAPE 01",
                    title: "Textures & FlipBook Photoshop",
                    description: "Création des masques radiaux et de la séquence animée (FlipBook) pour l'impact et l'anneau au sol.",
                    mediaImg: "assets/images/air-drop-flipbook.jpg",
                    mediaVideo: "assets/videos/air-drop-flipbook.mp4",
                    techNote: "Texture Atlas • Channel Packing (R/G/B)"
                },
                {
                    stepNumber: "ÉTAPE 02",
                    title: "Faisceau Vertical VFX Graph",
                    description: "Émission de particules ascendantes et rubans énergétiques pilotés par courbe de vie.",
                    mediaImg: "assets/images/air-drop-faisceau.jpg",
                    mediaVideo: "assets/videos/air-drop-faisceau.mp4",
                    techNote: "Unity VFX Graph • GPU Particles"
                },
                {
                    stepNumber: "ÉTAPE 03",
                    title: "Prefab Final Drag & Drop",
                    description: "Assemblage complet prêt à poser dans le niveau avec lisibilité longue distance garantie.",
                    mediaImg: "assets/images/air-drop-poster.jpg",
                    mediaVideo: "assets/videos/air-drop.mp4",
                    techNote: "Prefab Production • Zero GC Alloc"
                }
            ]
        },
        {
            id: "nade-electric-heals",
            title: "Nade Electric, Heals & Hittable Zone",
            category: "VFX / Spline / FSM",
            engine: "Unity 6",
            summary: "Suite d'effets de combat interactifs : arcs électriques sur splines Bézier, dôme de soin et shader d'atlas de points faibles.",
            previewImg: "assets/images/nade-electric-poster.jpg",
            previewVideo: "assets/videos/nade-electric.mp4",
            metrics: "Communication C# FSM ↔ Shader en temps réel",
            steps: [
                {
                    stepNumber: "ÉTAPE 01",
                    title: "Splines Bézier & Arcs Électriques",
                    description: "Génération procédurale d'arcs électriques reliant dynamiquement la grenade aux cibles proches.",
                    mediaImg: "assets/images/nade-electric-eclair.jpg",
                    mediaVideo: "assets/videos/nade-eclair.mp4",
                    techNote: "Bezier Curves • Noise Displacement"
                },
                {
                    stepNumber: "ÉTAPE 02",
                    title: "Shader Atlas Points Faibles",
                    description: "Pilotage par script des zones touchées sur l'ennemi via un shader à masque d'atlas.",
                    mediaImg: "assets/images/hittable-poster.jpg",
                    mediaVideo: "assets/videos/hittable.mp4",
                    techNote: "MaterialPropertyBlock • 0 Material Instance"
                },
                {
                    stepNumber: "ÉTAPE 03",
                    title: "Zone de Soin Générée en C#",
                    description: "Un script crée le trapèze dans Unity et recalcule ses UV. Les concepteurs changent sa taille sans repasser par Blender.",
                    mediaImg: "assets/images/heal-zone.jpg",
                    mediaVideo: "assets/videos/heal.mp4",
                    techNote: "Mesh procédural • Playmaker"
                },
                {
                    stepNumber: "ÉTAPE 04",
                    title: "Rendu Final en Combat",
                    description: "Synchronisation complète avec les états de jeu (FSM) pour un feedback immédiat.",
                    mediaImg: "assets/images/nade-electric-poster.jpg",
                    mediaVideo: "assets/videos/nade-electric.mp4",
                    techNote: "Production Ready • The IVth Law"
                }
            ]
        }
    ],

    lightingScenes: [
        {
            id: "dump",
            title: "Zone Dump — Extérieur Industriel",
            subtitle: "Direction de lumière & ombres portées",
            beforeImg: "assets/images/lighting-decharge-before.jpg",
            afterImg: "assets/images/lighting-decharge-after.jpg",
            beforeStyle: "linear-gradient(180deg, #131316 0%, #211f1a 100%)",
            afterStyle: "radial-gradient(circle at 75% 25%, rgba(220, 235, 250, 0.32), transparent 55%), linear-gradient(135deg, #2c3138 0%, #16181c 100%)",
            stats: "Shadow Casters filtrés (30%) • Hiérarchie des plans",
            description: "Éclairage directionnel extérieur mettant en relief les passerelles métalliques et la zone d'extraction."
        },
        {
            id: "office",
            title: "Zone Office — Intérieur Usine",
            subtitle: "Éclairage artificiel & lisibilité spatiale",
            beforeImg: "assets/images/lighting-office-before.jpg",
            afterImg: "assets/images/lighting-office-after.jpg",
            beforeStyle: "linear-gradient(180deg, #141312 0%, #1c1b1a 100%)",
            afterStyle: "radial-gradient(circle at 50% 20%, rgba(190, 230, 255, 0.35), transparent 60%), radial-gradient(circle at 65% 45%, rgba(230, 46, 45, 0.28), transparent 35%), linear-gradient(180deg, #262e36 0%, #181c20 100%)",
            stats: "Néon plafond • Point focal rouge • Réflexions sol optimisées",
            description: "Structuration des volumes intérieurs grâce aux rampes néons froides et mise en valeur de la porte de sécurité rouge."
        },
        {
            id: "decharge",
            title: "Zone Décharge — Ambiance Sci-Fi",
            subtitle: "Relighting complet & atmosphère volumétrique",
            beforeImg: "assets/images/lighting-dump-before.jpg",
            afterImg: "assets/images/lighting-dump-after.jpg",
            beforeStyle: "linear-gradient(180deg, #121215 0%, #1d1a16 100%)",
            afterStyle: "radial-gradient(circle at 25% 30%, rgba(165, 215, 235, 0.32), transparent 55%), linear-gradient(180deg, #2b323b 0%, #1a1e24 100%)",
            stats: "HDRP Volumetric Fog • Spot Lights optimisés • Contraste froid/industriel",
            description: "Passage d'un éclairage brut quasi noir à une ambiance industrielle brumeuse guidant le regard vers la fosse centrale."
        },
        {
            id: "robot-rack",
            title: "Robot Rack — Silos Verticaux",
            subtitle: "Ambiance sombre & émissifs cybernétiques",
            beforeImg: "assets/images/lighting-rack-before.jpg",
            afterImg: "assets/images/lighting-rack-after.jpg",
            beforeStyle: "linear-gradient(180deg, #181920 0%, #232530 100%)",
            afterStyle: "radial-gradient(circle at 50% 35%, rgba(16, 185, 129, 0.28), transparent 55%), radial-gradient(circle at 50% 80%, rgba(56, 189, 248, 0.25), transparent 50%), linear-gradient(180deg, #070b0d 0%, #0d1518 100%)",
            stats: "Emissive Shaders • Réflexions passerelle • Profondeur atmosphérique",
            description: "Transformation radicale : plongée dans l'obscurité pour faire ressortir les matrices LED vertes/rouges et leurs reflets au sol."
        },
    ],

    tracks: [
        {
            id: "track-1",
            title: "Minus Four Degrees",
            genre: "Projet Perso // Dark Rock & Piano",
            duration: "05:03",
            audioUrl: "assets/audio/minus-four-degrees.mp3",
            story: "Paroles originales écrites sur mon temps libre — contraste entre piano froid et explosion rock/métal.",
            lyrics: `
[00:07.40](Yeah...)
[00:16.44]Screens glowing in the dark, voices through the wire
[00:21.04]Thought I found a family, walked straight into the fire
[00:24.34]No names, no faces, just ghosts in my phone
[00:28.04]Funny how a crowded room can leave you all alone.
[00:34.76]I paid the price just to make you smile
[00:37.62]Crossed every mile, stayed awake for a while
[00:41.02]Held up your weight when your world fell apart
[00:44.22]Never asked for a thing, just gave you my heart
[00:47.70]First time in the snow, thought the cold was outside
[00:51.10]Didn't know the real freeze was the things you would hide
[00:54.38]Shared a quiet space, just trying to keep you warm
[00:58.22]Every word was a question, never meant any harm.
[01:01.30]Thin walls whisper what you wanted to hear
[01:04.38]Turned a harmless shadow into something to fear
[01:07.74]Behind closed doors, you rewrote the night
[01:11.00]And painted me the monster just to feel you were right.
[01:14.18]Out on the balcony, minus four degrees
[01:18.52]Smoke in my lungs, bleeding out on my knees
[01:21.69]Two hours crying in the freezing snow
[01:24.79]While you laughed inside like you didn't even know!
[01:28.69]I broke my bones on the mountain alone
[01:31.69]Now I'm limping back home with a heart turned to stone
[01:35.37]You turned my loyalty into a crime
[01:38.67]Blocked out my voice and erased all our time!
[01:53.76]Hit the steel on the slope, shattered knee in the ice
[01:57.22]Limping through the station, paying twice for the price
[02:00.44]Phone dead in the cold, praying just to make the train
[02:03.92]Carrying my bags through the snow and the pain
[02:07.18]While you drove away without looking behind
[02:10.42]Leaving rumors and poison to rot in their minds
[02:14.96]"I don't remember a thing," yeah, that's what you said
[02:17.18]Still you built up a lie from the words in your head.
[02:22.72]You knew my heart, you knew I'd never cross a line
[02:24.90]I gave you my truth, every piece of my life
[02:28.18]Now the silence is louder than anything you say
[02:33.42]Judge, jury, executioner — you threw me away.
[02:39.46]Out on the balcony, minus four degrees
[02:44.82]Smoke in my lungs, bleeding out on my knees
[02:47.44]Two hours crying in the freezing snow
[02:50.68]While you laughed inside like you didn't even know!
[02:53.64]I broke my bones on the mountain alone
[02:57.58]Now I'm limping back home with a heart turned to stone
[02:59.36]You turned my loyalty into a crime
[03:02.68]Blocked out my voice and erased all our time!
[03:17.40]Lesson learned in the dark, yeah, I finally see
[03:20.58]You don't give your whole soul to people for free
[03:23.94]Put the mask on my face, keep the laughter on cue
[03:27.44]Keep the door locked tight so nobody gets through
[03:30.76]Deleted every word that I trusted you with
[03:34.00]What I thought was real was just a digital myth.
[04:05.24]Crutches on the floor, brace around my knee
[04:10.84]The physical pain is nothing compared to what you did to me
[04:20.20]No more open heart. No more chasing the ghost.
[04:27.26]You lose the ones you love when you trust them the most.
`
        },
        {
            id: "track-2",
            title: "Stranger in Disguise",
            genre: "Projet Perso // Post-Hardcore & Acoustic",
            duration: "05:37",
            audioUrl: "assets/audio/stranger-in-disguise.mp3",
            story: "Montée progressive d'une guitare acoustique intimiste vers un final saturé.",
            lyrics: `
[00:13.46]Two days... that's all it took.
[00:22.92]To erase everything I gave.
[00:27.56]I gave you my truth, left my door open wide
[00:36.12]Shared my real name, every piece of my life
[00:44.64]Stayed up whole weeks when your world caved in
[00:53.36]Running on empty just to pull you back in
[01:01.12]Thought trust meant a bond that couldn't break overnight
[01:09.32]Thought real friends stay when the shadows arrive
[01:14.90]But one whispered story and nobody stayed
[01:23.24]Deleted in silence without a word to my face.
[01:34.64]Some blocked me on sight, never asked if it was true
[01:40.00]Some swore they would stay, then vanished from view
[01:47.64]"I need to protect myself," that's what they said
[01:51.54]While burying me alive with the lies in their head
[01:56.04]No trial, no voice, no chance to explain
[02:00.54]Just a collective sentence and a lifetime of pain
[02:04.22]Erased in three days at the speed of light
[02:07.90]Like I was a stranger who walked through their night.
[02:12.90]And I'm trapped in my room with a brace on my knee
[02:16.90]Staring at the ceiling while the dark swallows me
[02:20.90]Five in the morning, can't close my eyes
[02:24.90]Replaying the laughter, dissecting the lies
[02:31.93]No hunger, no drive, just a hollow chest
[02:33.99]Giving everything I had and getting nothing back
[02:38.19]I gave you my soul, you gave me a ghost
[02:42.49]The ones you protect hurt the deepest the most.
[02:58.12]Alone in the quiet, my mind starts to spin
[03:02.36]Imagining whispers behind screens closing in
[03:11.04]What did they twist? What did they say?
[03:15.94]Did they laugh while they threw all our memories away?
[03:19.94]Reading books in the dark just to quiet my brain
[03:23.94]Then a notification hits like a blade in my veins
[03:27.94]Can't even tell my family, I carry it alone
[03:33.00]Locked inside four walls with a heart turning cold.
[03:37.20]I gave you my loyalty, stood by your side!
[03:41.34]Watched over your pain when you had nowhere to hide!
[03:45.42]And you painted me guilty without hearing a sound!
[03:49.54]Watched me break on the floor and just burned it all down!
[03:54.96]I REGRET EVERY MILE, EVERY WORD THAT I GAVE!
[04:02.36]YOU TOOK ALL MY TRUST AND YOU DUG IT A GRAVE!
[04:06.70]COWARDS IN CIRCLES HIDING BEHIND SCREENS!
[04:10.64]TEARING ME APART FOR A LIE YOU BELIEVED!
[04:14.70]I LOCKED UP MY HEART, PUT THE ARMOR BACK ON!
[04:20.92]NO MORE OPEN DOORS, ALL THE MERCY IS GONE!
[04:22.92]YOU NEVER WERE FRIENDS — JUST STRANGERS IN DISGUISE!
[04:26.92]WEARING PRETTY MASKS OVER POISON AND LIES!
[04:48.52]Now the static fades out, and the anger goes still.
[04:57.72]I finally see you for what you really are.
[05:06.36]Not friends. Never were.
[05:11.04]Just strangers playing roles in the dark.
[05:16.24]Heart closed. Mask on. Quiet at last.
[05:20.48]I didn't lose a family... I just woke up.
`
    }
  ]
};
