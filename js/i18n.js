/* ==========================================================================
   LANGUES DU SITE
   Le site est écrit en français. Ce fichier remplace chaque texte affiché par
   sa traduction, prise dans js/traductions.js. Un texte sans traduction reste
   simplement en français : rien ne casse si tu ajoutes un projet.
   Lien direct dans une langue : ajoute ?lang=en (ou es, de, fr) à l'adresse.
   ========================================================================== */
(function () {
    const LANGS = { fr: 'Français', en: 'English', es: 'Español', de: 'Deutsch' };
    const COLUMN = { en: 1, es: 2, de: 3 };
    const ATTRS = ['title', 'alt', 'aria-label', 'content'];
    const SEPARATORS = [' | ', ' • ', ' // ', ' — ', ' : '];
    const SKIP = 'script, style, .lyrics-viewport, [data-no-i18n]';

    const dict = new Map(TRADUCTIONS.map(row => [row[0], row]));
    const texts = new WeakMap();
    const attrs = new WeakMap();

    function readSaved() {
        try { return localStorage.getItem('scorpdye-lang'); } catch (e) { return null; }
    }

    function detect() {
        const url = new URL(window.location.href);
        const asked = url.searchParams.get('lang');
        if (asked) {
            url.searchParams.delete('lang');
            history.replaceState(null, '', url.href);
            if (LANGS[asked]) {
                try { localStorage.setItem('scorpdye-lang', asked); } catch (e) { /* stockage bloqué */ }
                return asked;
            }
        }
        const saved = readSaved();
        if (LANGS[saved]) return saved;
        const known = (navigator.languages || [navigator.language || 'fr'])
            .map(l => l.slice(0, 2).toLowerCase())
            .find(l => LANGS[l]);
        return known || 'en';
    }

    let lang = detect();

    function translate(str) {
        const row = dict.get(str);
        if (row) return row[COLUMN[lang]] || str;
        if (lang === 'en' && /^\d+,\d+[\d,\s→mFPS]*$/.test(str)) return str.replace(/(\d),(\d)/g, '$1.$2');

        for (const sep of SEPARATORS) {
            if (str.includes(sep)) {
                return str.split(sep).map(translate).join(sep === ' : ' ? ': ' : sep);
            }
        }
        // Courtes listes de noms ("Heavy Robot, Personnages Stylisés")
        if (str.includes(', ')) {
            const parts = str.split(', ');
            if (parts.every(p => p.length < 40)) return parts.map(translate).join(', ');
        }
        return str;
    }

    function convert(raw) {
        if (lang === 'fr') return raw;
        const key = raw.replace(/\s+/g, ' ').trim();
        if (!key) return raw;
        const out = translate(key);
        if (out === key) return raw;
        return (/^\s/.test(raw) ? ' ' : '') + out + (/\s$/.test(raw) ? ' ' : '');
    }

    function doText(node) {
        const parent = node.parentElement;
        if (!parent || parent.closest(SKIP)) return;
        const rec = texts.get(node);
        const src = rec && rec.out === node.data ? rec.src : node.data;
        const out = convert(src);
        texts.set(node, { src, out });
        if (node.data !== out) node.data = out;
    }

    function doAttrs(el) {
        if (el.closest(SKIP) && !el.matches('.lyrics-viewport')) return;
        ATTRS.forEach(name => {
            if (!el.hasAttribute(name)) return;
            if (name === 'content' && el.getAttribute('name') !== 'description') return;
            const recs = attrs.get(el) || {};
            const cur = el.getAttribute(name);
            const src = recs[name] && recs[name].out === cur ? recs[name].src : cur;
            const out = convert(src);
            recs[name] = { src, out };
            attrs.set(el, recs);
            if (cur !== out) el.setAttribute(name, out);
        });
    }

    function doTree(root) {
        if (root.nodeType === Node.TEXT_NODE) return doText(root);
        if (root.nodeType !== Node.ELEMENT_NODE) return;
        doAttrs(root);
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
            const n = walker.currentNode;
            n.nodeType === Node.TEXT_NODE ? doText(n) : doAttrs(n);
        }
    }

    new MutationObserver(records => {
        records.forEach(r => {
            if (r.type === 'childList') r.addedNodes.forEach(doTree);
            else if (r.type === 'characterData') doText(r.target);
            else doAttrs(r.target);
        });
    }).observe(document.documentElement, {
        childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS
    });

    document.documentElement.lang = lang;
    doTree(document.documentElement);

    /* ---------------------------- Bouton de langue ---------------------------- */
    function closeMenu(focusButton) {
        const box = document.querySelector('.lang-switch.is-open');
        if (!box) return;
        box.classList.remove('is-open');
        const btn = box.querySelector('.lang-btn');
        btn.setAttribute('aria-expanded', 'false');
        if (focusButton) btn.focus();
    }

    function setLang(next) {
        lang = next;
        try { localStorage.setItem('scorpdye-lang', next); } catch (e) { /* stockage bloqué */ }
        document.documentElement.lang = next;
        doTree(document.documentElement);
        refreshButton();
    }

    function refreshButton() {
        const box = document.querySelector('.lang-switch');
        if (!box) return;
        box.querySelector('.lang-current').textContent = lang.toUpperCase();
        box.querySelectorAll('[data-lang]').forEach(b => {
            b.setAttribute('aria-pressed', b.dataset.lang === lang);
        });
    }

    window.initLangSwitch = function () {
        const nav = document.querySelector('.nav-inner');
        if (!nav || nav.querySelector('.lang-switch')) return;

        const box = document.createElement('div');
        box.className = 'lang-switch';
        box.setAttribute('data-no-i18n', '');
        box.innerHTML = `
          <button type="button" class="lang-btn" aria-expanded="false" aria-label="Langue / Language">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c6 6 6 13 0 19M12 2.5c-6 6-6 13 0 19"/>
            </svg>
            <span class="lang-current"></span>
          </button>
          <div class="lang-menu">
            ${Object.entries(LANGS).map(([k, name]) => `<button type="button" data-lang="${k}" lang="${k}">${name}</button>`).join('')}
          </div>`;
        nav.appendChild(box);

        box.querySelector('.lang-btn').addEventListener('click', () => {
            const open = box.classList.toggle('is-open');
            box.querySelector('.lang-btn').setAttribute('aria-expanded', open);
        });
        box.querySelectorAll('[data-lang]').forEach(b => {
            b.addEventListener('click', () => { setLang(b.dataset.lang); closeMenu(true); });
        });
        refreshButton();
    };

    document.addEventListener('click', e => { if (!e.target.closest('.lang-switch')) closeMenu(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(true); });
})();
