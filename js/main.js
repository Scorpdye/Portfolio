/* ==========================================================================
   MAIN CONTROLLER — SCORPDYE PORTFOLIO (NAVIGATION SPA BLINDÉE)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    if (typeof ScorpdyeAudioLab !== 'undefined' && !window.scorpdyeAudio) {
        window.scorpdyeAudio = new ScorpdyeAudioLab();
    }

    initPageComponents();
    initSeamlessNavigation();
});

function initPageComponents() {
    if (window.initLangSwitch) window.initLangSwitch();
    initMobileNav();
    initFeaturedProjects();
    initCollectionLinks();
    initCollectionsPage();
    initContactLinks();
    initVfxShowcase();
    initVfxDetailPage();
    initLightingComparison();
    initModal();

    initHeroCompare();

    if (window.scorpdyeAudio) {
        window.scorpdyeAudio.bindPageDOM();
    }
}

/* ==========================================================================
   NAVIGATION FLUIDE SANS RECHARGEMENT DE PAGE (0ms DE COUPURE AUDIO)
   ========================================================================== */
function initSeamlessNavigation() {
    if (window._spaNavBound) return;
    window._spaNavBound = true;

    // Normalise les chemins (/Portfolio/ et /Portfolio/index.html = même page)
    function normalizePath(pathname) {
        return pathname.replace(/\/index\.html$/i, '/');
    }

    const pageKey = (u) => normalizePath(u.pathname) + u.search;

    // Page réellement affichée. Au "Précédent" du navigateur, l'URL change avant
    // le contenu : on compare donc à cette valeur et non à window.location.
    let displayedPage = pageKey(window.location);
    window.setDisplayedPage = () => { displayedPage = pageKey(window.location); };

    async function navigateTo(url, pushHistory = true) {
        const targetUrl = new URL(url, window.location.href);

        // Si on reste sur la même page (ex: index.html -> index.html#profil ou #featured)
        if (pageKey(targetUrl) === displayedPage) {
            if (pushHistory) history.pushState(null, '', targetUrl.href);
            if (targetUrl.hash) {
                const el = document.querySelector(targetUrl.hash);
                if (el) el.scrollIntoView({ behavior: 'smooth' });
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
            return;
        }

        try {
            const res = await fetch(targetUrl.href, { cache: 'no-cache' });
            if (!res.ok) throw new Error('HTTP ' + res.status);

            const html = await res.text();
            const doc = new DOMParser().parseFromString(html, 'text/html');

            // Sauvegarde le mini-lecteur flottant avant de remplacer le body
            const dock = document.getElementById('scorpdye-mini-player');

            document.title = doc.title;
            document.body.innerHTML = doc.body.innerHTML;

            if (dock) {
                document.body.appendChild(dock);
            }

            if (pushHistory) {
                history.pushState(null, '', targetUrl.href);
            }

            displayedPage = pageKey(targetUrl);
            initPageComponents();

            if (targetUrl.hash) {
                const anchor = document.querySelector(targetUrl.hash);
                if (anchor) {
                    anchor.scrollIntoView({ behavior: 'smooth' });
                } else {
                    window.scrollTo(0, 0);
                }
            } else {
                window.scrollTo(0, 0);
            }
        } catch (err) {
            console.error('Fallback navigation classique :', err);
            window.location.href = targetUrl.href;
        }
    }

    document.addEventListener('click', (e) => {
        const link = e.target.closest('a');
        if (!link) return;

        const href = link.getAttribute('href');
        if (!href || href.startsWith('mailto:') || href.startsWith('tel:') || link.target === '_blank') return;

        const url = new URL(href, window.location.href);
        if (url.origin !== window.location.origin) return;

        e.preventDefault();
        navigateTo(url.href, true);
    });

    window.addEventListener('popstate', () => {
        navigateTo(window.location.href, false);
    });
}

/* Accueil : liste des montres + vues */
function initHeroWatches(panel) {
    const watches = PORTFOLIO_DATA.watches.map(w => ({
        ...w,
        all: [...(w.views || []), ...(w.concept ? [{ name: 'Concept IA', image: w.concept }] : [])]
    })).filter(w => w.all.length);
    if (!watches.length) return;

    panel.classList.add('hero-watches');
    panel.innerHTML = `
      <div class="hero-watch-stage"><img alt="" draggable="false"></div>
      <div class="hero-watch-bar">
        <select aria-label="Choisir une montre">${watches.map((w, i) => `<option value="${i}">${w.sign}</option>`).join('')}</select>
        <div class="hero-watch-views"></div>
      </div>`;
    const img = panel.querySelector('img');
    const list = panel.querySelector('select');
    const bar = panel.querySelector('.hero-watch-views');

    const show = (w, k) => {
        img.src = w.all[k].image;
        img.alt = w.sign;
        [...bar.children].forEach((b, i) => b.setAttribute('aria-pressed', i === k));
    };
    const pick = () => {
        const w = watches[list.value];
        bar.innerHTML = w.all.map(v => `<button type="button">${v.name}</button>`).join('');
        [...bar.children].forEach((b, k) => b.addEventListener('click', () => show(w, k)));
        show(w, 0);
    };
    list.addEventListener('change', pick);
    list.value = Math.max(0, watches.findIndex(w => w.sign === PORTFOLIO_DATA.heroWatchStart));
    pick();
}

/* Accueil : curseur modèle / wireframe.
   Une seule vidéo contient les deux rendus côte à côte : ils restent ainsi
   parfaitement synchronisés pendant la rotation. */
function initHeroCompare() {
    const panel = document.querySelector('.hero-compare');
    if (panel && (PORTFOLIO_DATA.heroWatches || new URLSearchParams(location.search).has('montres'))) {
        initHeroWatches(panel);
        return;
    }
    const range = document.getElementById('hero-compare-range');
    const canvas = document.getElementById('hero-compare-canvas');
    if (!range || !canvas) return;
    const stage = range.parentElement;
    const ctx = canvas.getContext('2d');
    const video = document.createElement('video');
    Object.assign(video, { muted: true, loop: true, playsInline: true, preload: 'auto', src: 'assets/videos/hero-attrapeur.mp4' });

    const draw = () => {
        if (video.readyState < 2) return;
        const w = canvas.width, h = canvas.height;
        const half = video.videoWidth / 2, vh = video.videoHeight;
        const cut = Math.round(w * range.value / 100);
        const k = half / w;
        if (cut > 0) ctx.drawImage(video, 0, 0, cut * k, vh, 0, 0, cut, h);
        if (cut < w) ctx.drawImage(video, half + cut * k, 0, half - cut * k, vh, cut, 0, w - cut, h);
        stage.classList.add('is-ready');
    };
    const loop = () => {
        if (!canvas.isConnected) { video.pause(); video.removeAttribute('src'); video.load(); return; }
        draw();
        if (!video.paused) requestAnimationFrame(loop);
    };
    const update = () => { stage.style.setProperty('--pos', `${range.value}%`); draw(); };

    range.addEventListener('input', update);
    video.addEventListener('loadeddata', draw);
    video.addEventListener('seeked', draw);
    video.addEventListener('play', loop);
    if (!_reduceMotion) {
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) video.play().catch(() => {});
            else { video.pause(); if (!canvas.isConnected) io.disconnect(); }
        });
        io.observe(canvas);
    }
    update();
}

function initMobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const links = document.getElementById('nav-links');
    if (toggle && links) {
        toggle.addEventListener('click', () => {
            links.classList.toggle('open');
        });
    }
}

/* ==========================================================================
   VISUELS DISPONIBLES
   Une carte n'est affichée que si son image existe vraiment dans assets/.
   ========================================================================== */
const _imageCache = new Map();

function imageReady(src) {
    if (!src) return Promise.resolve(false);
    if (!_imageCache.has(src)) {
        _imageCache.set(src, new Promise(resolve => {
            const img = new Image();
            img.onload = () => resolve(true);
            img.onerror = () => resolve(false);
            img.src = src;
        }));
    }
    return _imageCache.get(src);
}

async function keepReady(list, getSrc) {
    const ok = await Promise.all(list.map(item => imageReady(getSrc(item))));
    return list.filter((_, i) => ok[i]);
}

/* ==========================================================================
   CARTES PROJETS
   ========================================================================== */
async function prepareProjects(list) {
    const ok = await Promise.all(list.map(p => imageReady(p.image)));
    const visible = [];
    const pending = [];
    list.forEach((p, i) => {
        if (ok[i] || p.bigMetric) visible.push({ ...p, hasImage: ok[i] });
        else pending.push(p);
    });
    return { visible, pending };
}

/* Boucles vidéo : lues seulement quand elles sont à l'écran, et jamais en
   automatique si le visiteur a demandé moins d'animations. */
function loopVideo(src, poster, controls = false) {
    return `<video data-loop src="${src}" ${poster ? `poster="${poster}"` : ''} muted loop playsinline preload="none" ${controls ? 'controls' : ''}></video>`;
}

const _reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const _loopObserver = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) target.play().catch(() => {});
        else target.pause();
    });
}, { threshold: 0.25 });

function startLoops(root) {
    root.querySelectorAll('video[data-loop]').forEach(v => {
        v.muted = true;
        if (_reduceMotion) v.controls = true;
        else _loopObserver.observe(v);
    });
}

function metricArt(m) {
    if (m.before === undefined) {
        return `<div class="metric-art"><strong>${m.value}</strong><span>${m.unit}</span></div>`;
    }
    const pct = Math.round((m.before / m.after) * 100);
    const fr = n => String(n).replace('.', ',');
    return `
      <div class="metric-art">
        <strong>${m.label || fr(m.after)} ${m.unit}</strong>
        <div class="metric-bars">
          <span>Avant</span><i style="width:${pct}%"></i><b>${fr(m.before)}</b>
          ${m.step ? `<span>1re passe</span><i style="width:${Math.round((m.step / m.after) * 100)}%"></i><b>${fr(m.step)}</b>` : ''}
          <span>Après</span><i class="is-after" style="width:100%"></i><b>${m.label || fr(m.after)}</b>
        </div>
      </div>`;
}

function projectCard(project) {
    return `
      <article class="project-card">
        <div class="project-media">
          ${project.hasImage && project.video
            ? loopVideo(project.video, project.image)
            : project.hasImage
            ? `<img src="${project.image}" alt="${project.title}" draggable="false" style="object-position:${project.imagePosition || '50% 50%'}">`
            : metricArt(project.bigMetric)}
          <span class="project-badge">${project.categoryLabel}</span>
          <span class="project-engine">${project.engine}</span>
        </div>
        <div class="project-body">
          <h3 class="project-title">${project.title}</h3>
          <p class="project-summary">${project.summary}</p>
          <div class="project-tags">
            ${project.tags.map(t => `<span class="tag">${t}</span>`).join('')}
          </div>
          <div class="project-footer">
            <span class="mono" style="font-size:0.72rem; color:var(--accent-red-bright);">${project.metrics.split('|')[0]}</span>
            ${project.link
              ? `<a href="${project.link}" class="btn btn-outline btn-sm">${project.linkLabel || 'Voir →'}</a>`
              : `<button class="btn btn-outline btn-sm" onclick="openProjectModal('${project.id}')">
              Breakdown →
            </button>`}
          </div>
        </div>
      </article>`;
}

async function initFeaturedProjects() {
    const grid = document.getElementById('featured-grid');
    if (!grid) return;
    const { visible } = await prepareProjects(PORTFOLIO_DATA.projects.filter(p => p.featured));
    grid.innerHTML = visible.map(projectCard).join('');
    startLoops(grid);
}

function initCollectionLinks() {
    const el = document.getElementById('collection-links');
    if (!el) return;
    el.innerHTML = PORTFOLIO_DATA.collections.map(c => `
      <a href="projets.html?projet=${c.id}" class="collection-link">
        <strong>${c.title}</strong>
        ${c.status ? `<span class="collection-status">${c.status}</span>` : ''}
        <p>${c.summary}</p>
      </a>`).join('');
}

function initContactLinks() {
    const { email, linkedin, artstation } = PORTFOLIO_DATA.contact || {};
    const links = [];
    if (email) links.push(`<a href="mailto:${email}">${email}</a>`);
    if (linkedin) links.push(`<a href="${linkedin}" target="_blank" rel="noopener">LinkedIn</a>`);
    if (artstation) links.push(`<a href="${artstation}" target="_blank" rel="noopener">ArtStation</a>`);
    document.querySelectorAll('[data-contact]').forEach(el => {
        el.innerHTML = links.join('');
        el.hidden = links.length === 0;
    });
}

/* ==========================================================================
   PAGE PROJETS — UN ONGLET PAR JEU / SÉRIE
   ========================================================================== */
async function initCollectionsPage() {
    const tabsEl = document.getElementById('collection-tabs');
    const panel = document.getElementById('collection-panel');
    if (!tabsEl || !panel) return;

    const collections = PORTFOLIO_DATA.collections;
    const projectsOf = c => PORTFOLIO_DATA.projects.filter(p => p.collection === c.id);
    let renderId = 0;

    tabsEl.innerHTML = collections.map(c => `
      <button class="collection-tab" role="tab" id="tab-${c.id}" data-id="${c.id}"
              aria-controls="collection-panel" aria-selected="false" tabindex="-1">${c.title}</button>`).join('');
    const tabs = [...tabsEl.querySelectorAll('.collection-tab')];

    async function select(id, updateUrl) {
        const c = collections.find(x => x.id === id);
        const current = ++renderId;

        tabs.forEach(t => {
            const on = t.dataset.id === id;
            t.setAttribute('aria-selected', on);
            t.tabIndex = on ? 0 : -1;
            if (on) tabsEl.scrollLeft = t.offsetLeft - tabsEl.offsetLeft - 24;
        });
        panel.setAttribute('aria-labelledby', `tab-${id}`);

        // L'adresse suit l'onglet : on peut partager un lien direct vers un jeu
        if (updateUrl) {
            history.replaceState(null, '', `${window.location.pathname}?projet=${id}`);
            if (window.setDisplayedPage) window.setDisplayedPage();
        }

        const { visible, pending } = await prepareProjects(projectsOf(c));
        const doneWatches = c.zodiac
            ? await keepReady(PORTFOLIO_DATA.watches.filter(w => w.status === 'done'), w => w.image)
            : [];
        if (current !== renderId) return; // un autre onglet a été ouvert entre-temps

        const hasContent = visible.length || doneWatches.length;
        const hasGallery = Boolean(c.gallery);
        panel.innerHTML = `
          <header class="collection-header">
            <h2>${c.title}</h2>
            ${c.status ? `<span class="collection-status">${c.status}</span>` : ''}
            <p>${c.summary}</p>
            ${c.role ? `<p class="collection-role">Mon rôle : ${c.role}</p>` : ''}
          </header>
          ${c.tasks ? `
            <h3 class="collection-subtitle is-first">${c.tasksTitle || 'Ce que je fais'}</h3>
            <ul class="collection-tasks">${c.tasks.map(t => `<li>${t}</li>`).join('')}</ul>` : ''}
          ${c.zodiac ? zodiacMarkup(c, doneWatches.length) : ''}
          ${!hasContent && !hasGallery && !c.zodiac ? `<p class="collection-empty">${c.empty}</p>` : ''}
          ${c.compare ? compareMarkup(c.compare) : ''}
          ${hasGallery ? galleryMarkup(c.gallery) : ''}
          ${c.tasks && hasContent ? '<h3 class="collection-subtitle">Projets</h3>' : ''}
          ${hasContent ? `<div class="projects-grid">${visible.map(projectCard).join('')}${doneWatches.map(watchCard).join('')}</div>` : ''}
          ${pending.length ? `<p class="collection-pending"><strong>En préparation :</strong> ${pending.map(p => p.title.split('—')[0].trim()).join(', ')}</p>` : ''}
          ${c.lighting ? lightingMarkup() : ''}`;

        startLoops(panel);
        if (c.lighting) initLightingComparison();
        if (c.zodiac) { startZodiacClock(); initZodiacPicker(); }
    }

    tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => select(tab.dataset.id, true));
        tab.addEventListener('keydown', (e) => {
            const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
            if (!step) return;
            e.preventDefault();
            const next = tabs[(i + step + tabs.length) % tabs.length];
            next.focus();
            select(next.dataset.id, true);
        });
    });

    // Onglet demandé dans l'adresse, sinon le premier qui a quelque chose à montrer
    const asked = new URLSearchParams(window.location.search).get('projet');
    let start = collections.find(c => c.id === asked);
    if (!start) {
        for (const c of collections) {
            if (c.gallery || (await prepareProjects(projectsOf(c))).visible.length) { start = c; break; }
        }
    }
    if (renderId === 0) select((start || collections[0]).id, false);
}

/* ==========================================================================
   GALERIES + VISIONNEUSE PLEIN ÉCRAN
   ========================================================================== */
const _lightboxSets = [];

function lightboxId(images, title) {
    return _lightboxSets.push({ images, title }) - 1;
}

function galleryMarkup(g) {
    const tile = (it) => `
      <button type="button" class="gallery-item ${it.highlight ? 'is-highlight' : ''}" data-lightbox="${lightboxId(it.images, it.title)}">
        <span class="gallery-img"><img src="${it.images[0]}" alt="${it.title}" loading="lazy" draggable="false" ${it.position ? `style="object-position:${it.position}"` : ''}></span>
        <span class="gallery-text">
          <strong>${it.title}</strong>
          <span class="gallery-meta">${it.meta}</span>
          <span class="gallery-desc">${it.text}</span>
          ${it.images.length > 1 ? `<span class="gallery-count"><b>${it.images.length}</b> <span>${it.unit || 'planches'}</span></span>` : ''}
        </span>
      </button>`;
    return `
      <h3 class="collection-subtitle">${g.title}</h3>
      ${g.intro ? `<p class="gallery-intro">${g.intro}</p>` : ''}
      <div class="gallery">${g.items.map(tile).join('')}</div>`;
}

function openLightbox(setId, start = 0) {
    const set = _lightboxSets[setId];
    if (!set || document.getElementById('lightbox')) return;
    const opener = document.activeElement;
    let i = 0;

    const box = document.createElement('div');
    box.id = 'lightbox';
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.innerHTML = `
      <div class="lightbox-bar">
        <span class="lightbox-title">${set.title}</span>
        <span class="lightbox-pos" data-no-i18n></span>
        <button type="button" class="lightbox-btn" data-act="close" aria-label="Fermer">✕</button>
      </div>
      <div class="lightbox-stage"></div>
      ${set.images.length > 1 ? `
        <button type="button" class="lightbox-btn is-prev" data-act="prev" aria-label="Image précédente">←</button>
        <button type="button" class="lightbox-btn is-next" data-act="next" aria-label="Image suivante">→</button>` : ''}`;

    const show = (n) => {
        i = (n + set.images.length) % set.images.length;
        const src = set.images[i];
        box.querySelector('.lightbox-stage').innerHTML = src.endsWith('.mp4')
            ? `<video src="${src}" ${_reduceMotion ? '' : 'autoplay'} muted loop playsinline controls></video>`
            : `<img src="${src}" alt="${set.title}" draggable="false">`;
        box.querySelector('.lightbox-pos').textContent = set.images.length > 1 ? `${i + 1} / ${set.images.length}` : '';
    };
    const close = () => {
        document.removeEventListener('keydown', onKey, true);
        box.remove();
        if (opener && opener.isConnected) opener.focus();
    };
    const onKey = (e) => {
        if (!box.isConnected) { document.removeEventListener('keydown', onKey, true); return; }
        if (e.key === 'Escape') { e.stopPropagation(); close(); }
        else if (e.key === 'ArrowRight') { e.stopPropagation(); show(i + 1); }
        else if (e.key === 'ArrowLeft') { e.stopPropagation(); show(i - 1); }
        else if (e.key === 'Tab') {
            const btns = [...box.querySelectorAll('button')];
            const at = btns.indexOf(document.activeElement);
            e.preventDefault();
            btns[(at + (e.shiftKey ? -1 : 1) + btns.length) % btns.length].focus();
        }
    };

    box.addEventListener('click', (e) => {
        const act = e.target.closest('[data-act]')?.dataset.act;
        if (act === 'prev') show(i - 1);
        else if (act === 'next') show(i + 1);
        else if (act === 'close' || e.target.classList.contains('lightbox-stage')) close();
    });
    document.addEventListener('keydown', onKey, true);
    document.body.appendChild(box);
    show(start);
    box.querySelector('[data-act="close"]').focus();
}

document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-lightbox]');
    if (el) openLightbox(Number(el.dataset.lightbox), Number(el.dataset.start || 0));
});

function lightingMarkup() {
    return `
      <h3 class="collection-subtitle">Lighting avant / après</h3>
      <div class="comparison-layout">
        <div class="scene-selector" id="scene-selector"></div>
        <div class="ba-container">
          <div class="ba-viewport" id="ba-viewport">
            <div class="ba-layer ba-before-layer" id="ba-before-layer"></div>
            <div class="ba-layer ba-after-layer" id="ba-after-layer"></div>
            <div class="ba-divider" id="ba-divider"><div class="ba-handle">⇄</div></div>
          </div>
          <div class="ba-info-bar">
            <p id="ba-desc" style="color:var(--text-secondary); font-size:0.9rem; max-width:620px;"></p>
            <div class="ba-stats" id="ba-stats"></div>
          </div>
        </div>
      </div>`;
}

/* ==========================================================================
   ONGLET WATCH — CADRAN DU ZODIAQUE (donne l'heure réelle)
   ========================================================================== */
const ZODIAC_PATHS = {
    "Bélier": "M12 21V9C12 4 4 3 4 8c0 2 1 3 2 3M12 9C12 4 20 3 20 8c0 2-1 3-2 3",
    "Taureau": "M6.5 15a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0-11 0M5 3c1 5 4 6.5 7 6.5S18 8 19 3",
    "Gémeaux": "M5 3c4 2.5 10 2.5 14 0M5 21c4-2.5 10-2.5 14 0M9 4.6v14.8M15 4.6v14.8",
    "Cancer": "M5 9.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M14 14.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M5 9.5C6 4 15 3.5 20 7.5M19 14.5C18 20 9 20.5 4 16.5",
    "Lion": "M4.5 14.5a3 3 0 1 0 6 0a3 3 0 1 0-6 0M10 13C9 9.5 7 8 8.5 5C10 2 16 2 16.5 6.5C17 11 13 14 14 18c.5 2.5 3.5 3 5 .5",
    "Vierge": "M3 5c2 0 2 1 2 3v10M5 8c0-4 5-4 5 0v10M10 8c0-4 5-4 5 0v9c0 2 1.5 4 4 4.5M15 10c2-3 6-1 5 2.5c-1 3.5-4 5.5-7 7",
    "Balance": "M3 20h18M3 16h6c-2-1.5-3-3-3-5a6 6 0 0 1 12 0c0 2-1 3.5-3 5h6",
    "Scorpion": "M3 5c2 0 2 1 2 3v10M5 8c0-4 5-4 5 0v10M10 8c0-4 5-4 5 0v8c0 3 3 4 6 2.5M18.5 15.5l2.7 2.8l-2 3.2",
    "Sagittaire": "M4 20L20 4M12 4h8v8M6 11l7 7",
    "Capricorne": "M3 5c3 0 3 3 3 5v7M6 9c0-5 6-5 6 0v7c0 3-1 5-3 5M12 15c0-4 7-4 7 0s-7 4-7 0",
    "Verseau": "M3 10l4-3l3 3l4-3l3 3l4-3M3 17l4-3l3 3l4-3l3 3l4-3",
    "Poissons": "M6 3c4 5 4 13 0 18M18 3c-4 5-4 13 0 18M4 12h16"
};

function zodiacMarkup(c, doneCount) {
    const watches = PORTFOLIO_DATA.watches;
    const ticks = Array.from({ length: 60 }, (_, i) =>
        `<line x1="200" y1="12" x2="200" y2="${i % 5 ? 18 : 26}" transform="rotate(${i * 6} 200 200)"/>`).join('');
    const signs = watches.map((w, i) => {
        const a = (i / watches.length) * 2 * Math.PI;
        const x = 200 + Math.sin(a) * 142;
        const y = 200 - Math.cos(a) * 142;
        return `<g class="zodiac-sign ${w.status ? `is-${w.status}` : ''}" data-sign="${i}" tabindex="0" role="button" aria-label="${w.sign}" transform="translate(${(x - 18).toFixed(1)} ${(y - 18).toFixed(1)}) scale(1.5)">
          <title>${w.sign}</title><rect x="-6" y="-6" width="36" height="36" fill="transparent"/><path d="${ZODIAC_PATHS[w.sign] || ''}"/></g>`;
    }).join('');
    const wip = watches.filter(w => w.status === 'wip').map(w => w.sign);
    const baseCount = watches.filter(w => w.status).length;
    const note = wip.length ? `En cours : ${wip.join(', ')}` : (doneCount ? '' : c.empty);

    return `
      <div class="zodiac">
        <svg class="zodiac-dial" viewBox="0 0 400 400" role="group" aria-label="Cadran de montre avec les douze signes du zodiaque">
          <circle class="dial-face" cx="200" cy="200" r="196"/>
          <g class="dial-ticks">${ticks}</g>
          ${signs}
          <line class="hand hand-h" id="hand-h" x1="200" y1="216" x2="200" y2="122"/>
          <line class="hand hand-m" id="hand-m" x1="200" y1="222" x2="200" y2="88"/>
          <line class="hand hand-s" id="hand-s" x1="200" y1="232" x2="200" y2="76"/>
          <circle class="dial-pin" cx="200" cy="200" r="5"/>
        </svg>
        <figure class="zodiac-concept" id="zodiac-concept" aria-live="polite"></figure>
        <div class="zodiac-progress">
          <strong>${doneCount || baseCount} / ${watches.length}</strong>
          <span>${!doneCount && baseCount ? 'bases 3D prêtes' : doneCount > 1 ? 'montres terminées' : 'montre terminée'}</span>
          ${note ? `<p>${note}</p>` : ''}
          <p>Choisis un signe sur le cadran pour voir sa montre.</p>
        </div>
      </div>`;
}

/* Un clic sur un signe affiche son concept à côté du cadran */
function initZodiacPicker() {
    const fig = document.getElementById('zodiac-concept');
    const signs = [...document.querySelectorAll('.zodiac-sign')];
    if (!fig) return;
    const watches = PORTFOLIO_DATA.watches;
    const LABEL = { base: 'Base 3D', wip: 'Modélisation 3D en cours', done: 'Montre terminée', '': 'Concept généré par IA' };

    const pick = (i) => {
        const w = watches[i];
        signs.forEach((g, k) => {
            g.classList.toggle('is-picked', k === i);
            g.setAttribute('aria-pressed', k === i);
        });
        const all = [...(w.views || []), ...(w.concept ? [{ name: 'Concept IA', image: w.concept, concept: true }] : [])];
        if (!all.length) { fig.innerHTML = ''; return; }
        const set = lightboxId(all.map(v => v.image), w.sign);
        fig.innerHTML = `
          <button type="button" class="zodiac-zoom" data-lightbox="${set}" aria-label="Agrandir l'image"><img alt="${w.sign}"></button>
          <figcaption><strong>${w.sign}</strong><span></span></figcaption>
          <div class="hero-watch-views">${all.map(v => `<button type="button">${v.name}</button>`).join('')}</div>`;
        const btns = [...fig.querySelectorAll('.hero-watch-views button')];
        const view = (k) => {
            fig.querySelector('img').src = all[k].image;
            fig.querySelector('.zodiac-zoom').dataset.start = k;
            fig.querySelector('figcaption span').textContent = all[k].concept ? LABEL[''] : (LABEL[w.status] || LABEL['']);
            btns.forEach((b, n) => b.setAttribute('aria-pressed', n === k));
        };
        btns.forEach((b, k) => b.addEventListener('click', () => view(k)));
        view(0);
    };
    signs.forEach((g, i) => {
        g.addEventListener('click', () => pick(i));
        g.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(i); }
        });
    });
    const wip = watches.findIndex(w => w.status === 'wip');
    pick(wip < 0 ? Math.max(0, watches.findIndex(w => w.sign === PORTFOLIO_DATA.heroWatchStart)) : wip);
}

/* Curseur entre deux images de même cadrage */
function compareMarkup(c) {
    return `
      <h3 class="collection-subtitle">${c.title}</h3>
      <div class="compare-row">
        <div class="hero-compare-stage compare-stage">
          <img src="${c.left}" alt="${c.leftLabel}" draggable="false">
          <img class="is-wire" src="${c.right}" alt="${c.rightLabel}" draggable="false">
          <span class="hero-compare-line"></span>
          <input type="range" data-compare min="0" max="100" value="50" aria-label="${c.title}">
        </div>
        <div class="compare-text">
          <div class="compare-labels"><span>${c.leftLabel}</span><span>${c.rightLabel}</span></div>
          <p>${c.text}</p>
          <p>${c.next}</p>
        </div>
      </div>`;
}

document.addEventListener('input', (e) => {
    if (e.target.matches('[data-compare]')) e.target.parentElement.style.setProperty('--pos', `${e.target.value}%`);
});

function watchCard(w) {
    return `
      <article class="project-card">
        <div class="project-media"><img src="${w.image}" alt="Montre ${w.sign}" draggable="false"></div>
        <div class="project-body">
          <h3 class="project-title">${w.sign}</h3>
          ${w.summary ? `<p class="project-summary">${w.summary}</p>` : ''}
        </div>
      </article>`;
}

function startZodiacClock() {
    clearInterval(window._zodiacTimer);
    const tick = () => {
        const h = document.getElementById('hand-h');
        if (!h) { clearInterval(window._zodiacTimer); return; }
        const t = new Date();
        const sec = t.getSeconds();
        const min = t.getMinutes() + sec / 60;
        const turn = (el, deg) => el.setAttribute('transform', `rotate(${deg.toFixed(2)} 200 200)`);
        turn(h, (t.getHours() % 12 + min / 60) * 30);
        turn(document.getElementById('hand-m'), min * 6);
        turn(document.getElementById('hand-s'), sec * 6);
    };
    tick();
    window._zodiacTimer = setInterval(tick, 1000);
}

async function initVfxShowcase() {
    const grid = document.getElementById('vfx-showcase-grid');
    if (!grid || !PORTFOLIO_DATA.vfxShowcase) return;

    const ready = await keepReady(PORTFOLIO_DATA.vfxShowcase, v => v.previewImg);
    grid.innerHTML = ready.map(vfx => `
      <article class="project-card">
        <div class="project-media">
          ${vfx.previewVideo
            ? loopVideo(vfx.previewVideo, vfx.previewImg)
            : `<img src="${vfx.previewImg}" alt="${vfx.title}">`}
          <span class="project-badge">${vfx.category}</span>
          <span class="project-engine">${vfx.engine}</span>
        </div>
        <div class="project-body">
          <h3 class="project-title">${vfx.title}</h3>
          <p class="project-summary">${vfx.summary}</p>
          <div class="project-footer">
            <span class="mono" style="font-size:0.72rem; color:var(--accent-red);">${vfx.steps.length} étapes détaillées</span>
            <a href="vfx.html?id=${vfx.id}" class="btn btn-primary btn-sm">
              Voir les étapes →
            </a>
          </div>
        </div>
      </article>
    `).join('');
    startLoops(grid);
}

async function initVfxDetailPage() {
    const timelineEl = document.getElementById('vfx-steps-timeline');
    const headerEl = document.getElementById('vfx-detail-header');
    const tabsEl = document.getElementById('vfx-tabs-bar');
    if (!timelineEl || !PORTFOLIO_DATA.vfxShowcase) return;

    const params = new URLSearchParams(window.location.search);
    const currentId = params.get('id') || PORTFOLIO_DATA.vfxShowcase[0].id;
    const ready = await keepReady(PORTFOLIO_DATA.vfxShowcase, v => v.previewImg);
    const vfx = ready.find(v => v.id === currentId) || ready[0];
    if (!vfx) return;

    if (tabsEl) {
        tabsEl.innerHTML = ready.map(item => `
          <a href="vfx.html?id=${item.id}" class="filter-btn ${item.id === vfx.id ? 'active' : ''}">
            ${item.title.split('—')[0].trim()}
          </a>
        `).join('');
    }

    if (headerEl) {
        headerEl.innerHTML = `
          <div>
            <span class="hud-tag">${vfx.category} • ${vfx.engine}</span>
            <h1 class="section-title">${vfx.title}</h1>
            <p class="mono" style="color:var(--accent-red); font-size:0.85rem; margin-top:8px;">${vfx.metrics}</p>
          </div>
          <p class="section-subtitle">${vfx.summary}</p>
        `;
    }

    timelineEl.innerHTML = vfx.steps.map(step => `
      <div class="profile-card" style="display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap:28px; align-items:center; border-left:3px solid var(--accent-red);">
        <div style="background:#0a0a0d; border:1px solid var(--border-subtle); overflow:hidden; min-height:240px; display:flex; align-items:center; justify-content:center;">
          ${step.mediaVideo ? `
            ${loopVideo(step.mediaVideo, step.mediaImg, true)}
          ` : `
            <img src="${step.mediaImg}" alt="${step.title}" style="width:100%; height:100%; object-fit:cover;">
          `}
        </div>
        <div>
          <span class="hud-tag">${step.stepNumber}</span>
          <h3 style="font-size:1.65rem; margin-bottom:10px;">${step.title}</h3>
          <p style="color:var(--text-secondary); margin-bottom:16px;">${step.description}</p>
          <span class="mono" style="font-size:0.78rem; color:var(--accent-red);">${step.techNote}</span>
        </div>
      </div>
    `).join('');
    startLoops(timelineEl);
}

function initLightingComparison() {
    const selectorEl = document.getElementById('scene-selector');
    const viewport = document.getElementById('ba-viewport');
    if (!selectorEl || !viewport) return;

    const scenes = PORTFOLIO_DATA.lightingScenes;
    let sliderPct = 50;

    const beforeLayer = document.getElementById('ba-before-layer');
    const afterLayer = document.getElementById('ba-after-layer');
    const divider = document.getElementById('ba-divider');
    const descEl = document.getElementById('ba-desc');
    const statsEl = document.getElementById('ba-stats');

    function updateSliderPosition(pct) {
        sliderPct = Math.max(0, Math.min(100, pct));
        beforeLayer.style.clipPath = `inset(0 ${100 - sliderPct}% 0 0)`;
        afterLayer.style.clipPath = `inset(0 0 0 ${sliderPct}%)`;
        divider.style.left = `${sliderPct}%`;
    }

    function loadScene(idx) {
        const s = scenes[idx];

        selectorEl.innerHTML = scenes.map((sc, i) => `
      <button class="scene-tab ${i === idx ? 'active' : ''}" data-idx="${i}">
        <span class="scene-tab-title">${sc.title}</span>
        <span class="scene-tab-meta">${sc.subtitle}</span>
      </button>
    `).join('');

        selectorEl.querySelectorAll('.scene-tab').forEach(tab => {
            tab.addEventListener('click', () => loadScene(parseInt(tab.dataset.idx, 10)));
        });

        beforeLayer.innerHTML = `
      <span class="ba-label ba-label-before">BEFORE</span>
      <img src="${s.beforeImg}" alt="${s.title} — Avant" draggable="false" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
      <div class="ba-sim" style="background:${s.beforeStyle}; display:none;">
        <div class="ba-sim-grid"></div>
        <p style="position:relative; z-index:2; font-size:0.85rem; color:var(--text-muted);">
          Déposez <code>${s.beforeImg}</code> pour afficher votre capture Unity.
        </p>
      </div>
      <div class="ba-caption ba-caption-left">
        <span class="ba-caption-tag" style="color:var(--text-secondary);">AVANT RELIGHTING</span>
        <div class="ba-caption-title" style="color:var(--text-primary);">${s.title} — Avant</div>
      </div>
    `;

        afterLayer.innerHTML = `
      <span class="ba-label ba-label-after">AFTER // HDRP</span>
      <img src="${s.afterImg}" alt="${s.title} — Après" draggable="false" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
      <div class="ba-sim" style="background:${s.afterStyle}; display:none;">
        <div class="ba-sim-grid"></div>
        <p style="position:relative; z-index:2; font-size:0.85rem; color:var(--text-secondary);">
          Déposez <code>${s.afterImg}</code> pour afficher votre rendu final.
        </p>
      </div>
      <div class="ba-caption ba-caption-right">
        <span class="ba-caption-tag" style="color:var(--accent-red);">HDRP FINAL LIGHTING / POST-PROCESS</span>
        <div class="ba-caption-title" style="color:#fff;">${s.title} — Après</div>
      </div>
    `;

        if (descEl) descEl.textContent = s.description;
        if (statsEl) statsEl.innerHTML = `<span><strong>TECH SPECS:</strong> ${s.stats}</span>`;

        updateSliderPosition(sliderPct);
    }

    let dragging = false;

    const handleMove = (clientX) => {
        const rect = viewport.getBoundingClientRect();
        const pct = ((clientX - rect.left) / rect.width) * 100;
        updateSliderPosition(pct);
    };

    viewport.addEventListener('dragstart', (e) => e.preventDefault());

    viewport.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        e.preventDefault();
        dragging = true;
        viewport.setPointerCapture(e.pointerId);
        handleMove(e.clientX);
    });

    viewport.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        handleMove(e.clientX);
    });

    const stopDragging = (e) => {
        if (!dragging) return;
        dragging = false;
        if (e && e.pointerId && viewport.hasPointerCapture(e.pointerId)) {
            viewport.releasePointerCapture(e.pointerId);
        }
    };

    viewport.addEventListener('pointerup', stopDragging);
    viewport.addEventListener('pointercancel', stopDragging);
    window.addEventListener('mouseup', () => { dragging = false; });
    window.addEventListener('blur', () => { dragging = false; });

    loadScene(0);
}

function initModal() {
    const backdrop = document.getElementById('project-modal');
    const closeBtn = document.getElementById('modal-close');
    if (!backdrop || !closeBtn) return;

    closeBtn.addEventListener('click', () => backdrop.classList.remove('open'));
    backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.classList.remove('open');
    });
    if (!window._modalEscBound) {
        window._modalEscBound = true;
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') document.getElementById('project-modal')?.classList.remove('open');
        });
    }
}

window.openProjectModal = async function (projectId) {
    const project = PORTFOLIO_DATA.projects.find(p => p.id === projectId);
    const backdrop = document.getElementById('project-modal');
    const content = document.getElementById('modal-content');
    if (!project || !backdrop || !content) return;

    const steps = PORTFOLIO_DATA.vfxShowcase.find(v => v.id === project.vfxId);
    const showSteps = steps ? await imageReady(steps.previewImg) : false;

    const gallerySet = project.gallery ? lightboxId(project.gallery, project.title) : -1;
    content.innerHTML = `
    <span class="hud-tag">${project.categoryLabel} • ${project.engine}</span>
    <h2 style="font-size:2.1rem; margin-bottom:10px;">${project.title}</h2>
    <p class="mono" style="color:var(--accent-red); font-size:0.82rem; margin-bottom:18px;">${project.metrics}</p>
    <p style="color:var(--text-secondary); margin-bottom:20px;">${project.summary}</p>
    
    ${project.gallery ? `<div class="modal-gallery">${project.gallery.map((src, i) => `
      <button type="button" data-lightbox="${gallerySet}" data-start="${i}" aria-label="Agrandir l'image">
        ${src.endsWith('.mp4') ? loopVideo(src) : `<img src="${src}" alt="${project.title}">`}
      </button>`).join('')}</div>` : ''}

    <div class="breakdown-grid">
      <div class="breakdown-step">
        <h4>01 // Problématique</h4>
        <p>${project.breakdown.problem}</p>
      </div>
      <div class="breakdown-step">
        <h4>02 // Architecture & Solution</h4>
        <p>${project.breakdown.solution}</p>
      </div>
      <div class="breakdown-step">
        <h4>03 // Résultat Production</h4>
        <p>${project.breakdown.result}</p>
      </div>
    </div>

    <div style="margin-top:20px;">
      <span class="mono" style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:8px;">STACK & OUTILS UTILISÉS :</span>
      <div class="project-tags">
        ${project.tags.map(t => `<span class="tag">${t}</span>`).join('')}
      </div>
      ${showSteps ? `<a href="vfx.html?id=${project.vfxId}" class="btn btn-primary btn-sm">Voir les étapes</a>` : ''}
    </div>
  `;

    backdrop.classList.add('open');
    startLoops(content);
};
