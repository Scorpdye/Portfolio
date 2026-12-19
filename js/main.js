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
    initMobileNav();
    initProjectsSection();
    initVfxShowcase();
    initVfxDetailPage();
    initLightingComparison();
    initModal();

    // Isolé dans un try/catch pour ne jamais bloquer la navigation audio
    try {
        if (document.getElementById('hero-3d-canvas') && typeof Scorpdye3DViewer !== 'undefined') {
            const viewer = new Scorpdye3DViewer('hero-3d-canvas');

            const btnWire = document.getElementById('btn-3d-wire');
            const btnRot = document.getElementById('btn-3d-rot');
            const btnReset = document.getElementById('btn-3d-reset');
            const btnMech = document.getElementById('btn-model-mech');
            const btnWeapon = document.getElementById('btn-model-weapon');

            if (btnWire) {
                btnWire.addEventListener('click', () => {
                    const active = viewer.toggleWireframe();
                    btnWire.classList.toggle('active', active);
                });
            }
            if (btnRot) {
                btnRot.addEventListener('click', () => {
                    const active = viewer.toggleRotate();
                    btnRot.classList.toggle('active', active);
                });
            }
            if (btnReset) {
                btnReset.addEventListener('click', () => viewer.resetCamera());
            }
            if (btnMech && btnWeapon) {
                btnMech.addEventListener('click', () => {
                    viewer.buildProceduralMech();
                    btnMech.classList.add('active');
                    btnWeapon.classList.remove('active');
                });
                btnWeapon.addEventListener('click', () => {
                    viewer.buildProceduralWeapon();
                    btnWeapon.classList.add('active');
                    btnMech.classList.remove('active');
                });
            }
        }
    } catch (e) {
        console.warn('3D Viewer non initialisé :', e);
    }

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

    async function navigateTo(url, pushHistory = true) {
        const targetUrl = new URL(url, window.location.href);

        // Si on reste sur la même page (ex: index.html -> index.html#profil ou #featured)
        if (normalizePath(targetUrl.pathname) === normalizePath(window.location.pathname)) {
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

function initMobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const links = document.getElementById('nav-links');
    if (toggle && links) {
        toggle.addEventListener('click', () => {
            links.classList.toggle('open');
        });
    }
}

function initProjectsSection() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    const isFeaturedOnly = grid.dataset.featuredOnly === 'true';
    const filterBtns = document.querySelectorAll('.filter-btn');

    function renderCards(filter = 'all') {
        let list = PORTFOLIO_DATA.projects;
        if (isFeaturedOnly) {
            list = list.filter(p => p.featured);
        }
        if (filter !== 'all') {
            list = list.filter(p => p.category === filter);
        }

        grid.innerHTML = list.map(project => `
      <article class="project-card">
        <div class="project-media">
          <img src="${project.image}" alt="${project.title}" draggable="false"
               onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="project-placeholder-art" style="display:none;">
            <span class="shader-icon">${project.categoryLabel}</span>
            <strong class="font-display" style="font-size:1.15rem; letter-spacing:0.05em;">${project.title}</strong>
            <span class="mono" style="font-size:0.7rem; color:var(--text-muted); margin-top:6px;">
              Déposer ${project.image}
            </span>
          </div>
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
            <span class="mono" style="font-size:0.72rem; color:var(--accent-red);">${project.metrics.split('|')[0]}</span>
            <button class="btn btn-outline btn-sm" onclick="openProjectModal('${project.id}')">
              Breakdown →
            </button>
          </div>
        </div>
      </article>
    `).join('');
    }

    renderCards('all');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderCards(btn.dataset.filter);
        });
    });
}

function initVfxShowcase() {
    const grid = document.getElementById('vfx-showcase-grid');
    if (!grid || !PORTFOLIO_DATA.vfxShowcase) return;

    grid.innerHTML = PORTFOLIO_DATA.vfxShowcase.map(vfx => `
      <article class="project-card">
        <div class="project-media">
          ${vfx.previewVideo ? `
            <video src="${vfx.previewVideo}" poster="${vfx.previewImg}" autoplay muted loop playsinline
                   onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"></video>
            <img src="${vfx.previewImg}" alt="${vfx.title}" style="display:none;"
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          ` : `
            <img src="${vfx.previewImg}" alt="${vfx.title}"
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          `}
          <div class="project-placeholder-art" style="display:none;">
            <span class="shader-icon">${vfx.category}</span>
            <strong class="font-display" style="font-size:1.15rem;">${vfx.title}</strong>
          </div>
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
}

function initVfxDetailPage() {
    const timelineEl = document.getElementById('vfx-steps-timeline');
    const headerEl = document.getElementById('vfx-detail-header');
    const tabsEl = document.getElementById('vfx-tabs-bar');
    if (!timelineEl || !PORTFOLIO_DATA.vfxShowcase) return;

    const params = new URLSearchParams(window.location.search);
    const currentId = params.get('id') || PORTFOLIO_DATA.vfxShowcase[0].id;
    const vfx = PORTFOLIO_DATA.vfxShowcase.find(v => v.id === currentId) || PORTFOLIO_DATA.vfxShowcase[0];

    if (tabsEl) {
        tabsEl.innerHTML = PORTFOLIO_DATA.vfxShowcase.map(item => `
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
            <video src="${step.mediaVideo}" poster="${step.mediaImg}" autoplay muted loop controls playsinline style="width:100%; height:100%; object-fit:cover;"></video>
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
      <img src="${s.beforeImg}" alt="Before ${s.title}" draggable="false" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
      <div class="ba-sim" style="background:${s.beforeStyle}; display:none;">
        <div class="ba-sim-grid"></div>
        <p style="position:relative; z-index:2; font-size:0.85rem; color:var(--text-muted);">
          Déposez <code>${s.beforeImg}</code> pour afficher votre capture Unity.
        </p>
      </div>
      <div class="ba-caption ba-caption-left">
        <span class="ba-caption-tag" style="color:var(--text-secondary);">RAW SCENE / UNLIT PASS</span>
        <div class="ba-caption-title" style="color:var(--text-primary);">${s.title} — Avant</div>
      </div>
    `;

        afterLayer.innerHTML = `
      <span class="ba-label ba-label-after">AFTER // HDRP</span>
      <img src="${s.afterImg}" alt="After ${s.title}" draggable="false" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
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
}

window.openProjectModal = function (projectId) {
    const project = PORTFOLIO_DATA.projects.find(p => p.id === projectId);
    const backdrop = document.getElementById('project-modal');
    const content = document.getElementById('modal-content');
    if (!project || !backdrop || !content) return;

    content.innerHTML = `
    <span class="hud-tag">${project.categoryLabel} • ${project.engine}</span>
    <h2 style="font-size:2.1rem; margin-bottom:10px;">${project.title}</h2>
    <p class="mono" style="color:var(--accent-red); font-size:0.82rem; margin-bottom:18px;">${project.metrics}</p>
    <p style="color:var(--text-secondary); margin-bottom:20px;">${project.summary}</p>
    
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
    </div>
  `;

    backdrop.classList.add('open');
};
