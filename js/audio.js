/* ==========================================================================
   SCORPDYE AUDIO LAB — LECTEUR PRINCIPAL + MINI-PLAYER + CONTRÔLE VOLUME
   ========================================================================== */

class ScorpdyeAudioLab {
    constructor() {
        this.tracks = (typeof PORTFOLIO_DATA !== 'undefined' && PORTFOLIO_DATA.tracks) ? PORTFOLIO_DATA.tracks : [];
        if (this.tracks.length === 0) return;

        this.currentIndex = 0;
        this.audio = new Audio();
        this.audio.preload = 'auto';
        this.volume = 0.85;
        this.lastVolume = 0.85;
        this.isMuted = false;
        this.audio.volume = this.volume;

        this.isPlaying = false;
        this.isMainPlayerVisible = false;

        this.injectFloatingStyles();
        this.injectFloatingWidget();
        this.bindAudioEvents();
        this.bindPageDOM();
        this.loadTrack(0, false);
    }

    getVolumeSvg() {
        const muted = this.isMuted || this.volume === 0;
        if (muted) {
            return `
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
          <line x1="23" y1="9" x2="17" y2="15"></line>
          <line x1="17" y1="9" x2="23" y2="15"></line>
        </svg>
      `;
        }
        if (this.volume < 0.5) {
            return `
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" opacity="0.25"></path>
        </svg>
      `;
        }
        return `
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
      </svg>
    `;
    }

    injectFloatingStyles() {
        if (document.getElementById('scorpdye-fad-styles')) return;
        const style = document.createElement('style');
        style.id = 'scorpdye-fad-styles';
        style.textContent = `
      .scorpdye-mini-player {
        position: fixed;
        bottom: 24px;
        left: 24px;
        z-index: 9999;
        width: 375px;
        max-width: calc(100vw - 48px);
        background: rgba(16, 16, 20, 0.96);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-left: 4px solid #e62e2d;
        border-radius: 6px;
        padding: 12px 14px;
        box-shadow: 0 16px 40px rgba(0, 0, 0, 0.85), 0 0 20px rgba(230, 46, 45, 0.15);
        color: #f4f4f6;
        font-family: 'Inter', sans-serif;
        transform: translateY(150%);
        opacity: 0;
        pointer-events: none;
        transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease;
      }
      .scorpdye-mini-player.is-visible {
        transform: translateY(0);
        opacity: 1;
        pointer-events: auto;
      }
      .scorpdye-mini-player.is-paused {
        border-left-color: #555562;
        box-shadow: 0 16px 40px rgba(0, 0, 0, 0.85);
      }
      .smp-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 8px;
      }
      .smp-meta {
        min-width: 0;
        flex: 1;
      }
      .smp-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.65rem;
        letter-spacing: 0.12em;
        color: #e62e2d;
        text-transform: uppercase;
        margin-bottom: 2px;
        transition: color 0.2s ease;
      }
      .smp-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #e62e2d;
        box-shadow: 0 0 8px #e62e2d;
        animation: smpBlink 1.4s infinite ease-in-out;
      }
      @keyframes smpBlink {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.35; transform: scale(0.8); }
      }
      .scorpdye-mini-player.is-paused .smp-badge {
        color: #8e8e9a;
      }
      .scorpdye-mini-player.is-paused .smp-dot {
        background: #6c6c78;
        box-shadow: none;
        animation: none;
      }
      .smp-title {
        font-family: 'Rajdhani', sans-serif;
        font-size: 1.12rem;
        font-weight: 700;
        color: #ffffff;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .smp-controls {
        display: flex;
        align-items: center;
        gap: 5px;
        flex-shrink: 0;
      }
      .smp-btn {
        width: 31px;
        height: 31px;
        border-radius: 4px;
        background: #1f1f26;
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: #ffffff;
        font-size: 0.8rem;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        text-decoration: none;
        transition: all 0.18s ease;
      }
      .smp-btn:hover {
        border-color: #e62e2d;
        background: rgba(230, 46, 45, 0.22);
      }
      .smp-btn.is-muted {
        color: #e62e2d;
        border-color: rgba(230, 46, 45, 0.45);
      }
      .smp-btn-play {
        background: #e62e2d;
        border-color: #e62e2d;
        font-weight: bold;
      }
      .smp-btn-play:hover {
        background: #ff3b3a;
      }
      .smp-bottom {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .smp-bar {
        flex: 1;
        height: 5px;
        background: #282832;
        border-radius: 3px;
        cursor: pointer;
        overflow: hidden;
      }
      .smp-fill {
        height: 100%;
        width: 0%;
        background: linear-gradient(90deg, #e62e2d, #ff6b6b);
        border-radius: 3px;
      }
      .smp-time {
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.68rem;
        color: #a0a0ab;
        flex-shrink: 0;
      }

      /* CONTRÔLE VOLUME VERTICAL AU SURVOL */
      .sc-vol-wrap {
        position: relative;
        display: inline-flex;
        align-items: center;
      }
      .sc-vol-popover {
        position: absolute;
        bottom: calc(100% + 8px);
        left: 50%;
        transform: translateX(-50%) translateY(6px);
        width: 36px;
        height: 126px;
        background: rgba(16, 16, 20, 0.98);
        border: 1px solid rgba(255, 255, 255, 0.14);
        border-bottom: 2px solid #e62e2d;
        border-radius: 6px;
        padding: 10px 0 8px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.85);
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.2s ease, transform 0.2s ease;
        z-index: 10000;
      }
      .sc-vol-popover::after {
        content: '';
        position: absolute;
        top: 100%;
        left: 0;
        width: 100%;
        height: 12px;
      }
      .sc-vol-wrap:hover .sc-vol-popover {
        opacity: 1;
        pointer-events: auto;
        transform: translateX(-50%) translateY(0);
      }
      .sc-vol-track {
        width: 6px;
        height: 82px;
        background: #2b2b36;
        border-radius: 3px;
        position: relative;
        cursor: pointer;
        display: flex;
        align-items: flex-end;
      }
      .sc-vol-fill {
        width: 100%;
        height: 85%;
        background: #e62e2d;
        border-radius: 3px;
        position: relative;
        pointer-events: none;
      }
      .sc-vol-fill::after {
        content: '';
        position: absolute;
        top: -5px;
        left: 50%;
        transform: translateX(-50%);
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 0 8px rgba(230, 46, 45, 0.9);
      }
      .sc-vol-pct {
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.6rem;
        color: #a0a0ab;
        user-select: none;
      }
    `;
        document.head.appendChild(style);
    }

    createVolumeControl(extraBtnClass = 'smp-btn') {
        const wrap = document.createElement('div');
        wrap.className = 'sc-vol-wrap';
        wrap.innerHTML = `
      <div class="sc-vol-popover">
        <div class="sc-vol-track" title="Glisser ou cliquer pour régler le volume">
          <div class="sc-vol-fill"></div>
        </div>
        <span class="sc-vol-pct">85%</span>
      </div>
      <button type="button" class="${extraBtnClass} sc-vol-btn" title="Couper / Rétablir le son"></button>
    `;

        const btn = wrap.querySelector('.sc-vol-btn');
        const track = wrap.querySelector('.sc-vol-track');

        btn.addEventListener('click', (e) => {
            e.preventDefault();
            this.toggleMute();
        });

        const updateFromMouse = (e) => {
            const rect = track.getBoundingClientRect();
            const ratio = 1 - ((e.clientY - rect.top) / rect.height);
            this.setVolume(Math.max(0, Math.min(1, ratio)));
        };

        let dragging = false;
        track.addEventListener('pointerdown', (e) => {
            e.preventDefault();
            dragging = true;
            track.setPointerCapture(e.pointerId);
            updateFromMouse(e);
        });
        track.addEventListener('pointermove', (e) => {
            if (dragging) updateFromMouse(e);
        });
        const stopDrag = (e) => {
            if (!dragging) return;
            dragging = false;
            if (e && e.pointerId && track.hasPointerCapture(e.pointerId)) {
                track.releasePointerCapture(e.pointerId);
            }
        };
        track.addEventListener('pointerup', stopDrag);
        track.addEventListener('pointercancel', stopDrag);

        return wrap;
    }

    setVolume(val) {
        this.volume = val;
        if (val > 0) {
            this.isMuted = false;
            this.lastVolume = val;
        } else {
            this.isMuted = true;
        }
        this.audio.muted = this.isMuted;
        this.audio.volume = this.volume;
        this.syncAllVolumeUIs();
    }

    toggleMute() {
        if (this.isMuted || this.volume === 0) {
            this.isMuted = false;
            this.volume = this.lastVolume > 0.05 ? this.lastVolume : 0.85;
        } else {
            this.lastVolume = this.volume;
            this.isMuted = true;
        }
        this.audio.muted = this.isMuted;
        this.audio.volume = this.isMuted ? 0 : this.volume;
        this.syncAllVolumeUIs();
    }

    syncAllVolumeUIs() {
        const effectiveVol = this.isMuted ? 0 : this.volume;
        const pct = Math.round(effectiveVol * 100);
        const svg = this.getVolumeSvg();

        document.querySelectorAll('.sc-vol-btn').forEach(btn => {
            btn.innerHTML = svg;
            btn.classList.toggle('is-muted', effectiveVol === 0);
        });
        document.querySelectorAll('.sc-vol-fill').forEach(fill => {
            fill.style.height = `${pct}%`;
        });
        document.querySelectorAll('.sc-vol-pct').forEach(label => {
            label.textContent = `${pct}%`;
        });
    }

    injectFloatingWidget() {
        if (document.getElementById('scorpdye-mini-player')) return;

        const dock = document.createElement('div');
        dock.id = 'scorpdye-mini-player';
        dock.className = 'scorpdye-mini-player is-paused';
        dock.innerHTML = `
      <div class="smp-top">
        <div class="smp-meta">
          <div class="smp-badge" id="smp-badge"><span class="smp-dot"></span> EN PAUSE</div>
          <div class="smp-title" id="smp-title">—</div>
        </div>
        <div class="smp-controls" id="smp-controls">
          <button type="button" class="smp-btn" id="smp-prev" title="Piste précédente">⏮</button>
          <button type="button" class="smp-btn smp-btn-play" id="smp-play" title="Lecture / Pause">▶</button>
          <button type="button" class="smp-btn" id="smp-next" title="Piste suivante">⏭</button>
          <a href="audio.html" class="smp-btn" title="Ouvrir le lecteur complet">↗</a>
        </div>
      </div>
      <div class="smp-bottom">
        <div class="smp-bar" id="smp-bar">
          <div class="smp-fill" id="smp-fill"></div>
        </div>
        <span class="smp-time" id="smp-time">00:00</span>
      </div>
    `;
        document.body.appendChild(dock);

        const controlsEl = dock.querySelector('#smp-controls');
        const linkBtn = controlsEl.querySelector('a');
        controlsEl.insertBefore(this.createVolumeControl('smp-btn'), linkBtn);

        this.dockEl = dock;
        this.dockBadgeEl = document.getElementById('smp-badge');
        this.dockTitleEl = document.getElementById('smp-title');
        this.dockPlayBtn = document.getElementById('smp-play');
        this.dockBar = document.getElementById('smp-bar');
        this.dockFill = document.getElementById('smp-fill');
        this.dockTime = document.getElementById('smp-time');

        document.getElementById('smp-prev').addEventListener('click', () => {
            const prev = (this.currentIndex - 1 + this.tracks.length) % this.tracks.length;
            this.loadTrack(prev, true);
        });

        document.getElementById('smp-next').addEventListener('click', () => {
            const next = (this.currentIndex + 1) % this.tracks.length;
            this.loadTrack(next, true);
        });

        this.dockPlayBtn.addEventListener('click', () => {
            this.isPlaying ? this.pause() : this.play();
        });

        this.dockBar.addEventListener('click', (e) => {
            const dur = this.audio.duration;
            if (!dur || !isFinite(dur)) return;
            const rect = this.dockBar.getBoundingClientRect();
            const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            this.audio.currentTime = ratio * dur;
        });

        this.syncAllVolumeUIs();
    }

    bindPageDOM() {
        this.mainBoxEl = document.querySelector('.audio-lab-box');
        this.trackListEl = document.getElementById('audio-track-list');
        this.titleEl = document.getElementById('current-track-title');
        this.storyEl = document.getElementById('current-track-story');
        this.lyricsEl = document.getElementById('lyrics-viewport');
        this.playBtn = document.getElementById('audio-play-btn');
        this.timeCurEl = document.getElementById('audio-time-current');
        this.timeDurEl = document.getElementById('audio-time-total');
        this.progressBar = document.getElementById('audio-progress-bar');
        this.progressFill = document.getElementById('audio-progress-fill');
        this.visualizerEl = document.getElementById('audio-visualizer');

        if (this.observer) this.observer.disconnect();
        this.isMainPlayerVisible = false;

        if (this.trackListEl) {
            this.initVisualizerBars();
            this.setupMainControlsBar();
            this.renderTrackList();
            this.syncUIWithCurrentTrack();

            if (this.playBtn) {
                this.playBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.isPlaying ? this.pause() : this.play();
                });
            }

            if (this.progressBar) {
                this.progressBar.addEventListener('click', (e) => {
                    const dur = this.audio.duration;
                    if (!dur || !isFinite(dur) || dur <= 0) return;
                    const rect = this.progressBar.getBoundingClientRect();
                    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                    this.audio.currentTime = ratio * dur;
                });
            }

            if (this.mainBoxEl && typeof IntersectionObserver !== 'undefined') {
                this.observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        this.isMainPlayerVisible = entry.isIntersecting;
                        this.updateDockVisibility();
                    });
                }, { threshold: 0.15 });
                this.observer.observe(this.mainBoxEl);
            }
        }

        this.syncAllVolumeUIs();
        this.updateDockVisibility();
    }

    setupMainControlsBar() {
        const transport = document.querySelector('.transport-buttons');
        if (!transport) return;

        const oldHint = transport.querySelector('span.mono');
        if (oldHint) oldHint.remove();

        let rightGroup = transport.querySelector('.sc-main-right-controls');
        if (!rightGroup) {
            rightGroup = document.createElement('div');
            rightGroup.className = 'sc-main-right-controls';
            rightGroup.style.cssText = 'display:flex; align-items:center; gap:10px; margin-left:auto;';
            transport.appendChild(rightGroup);
        }

        if (!rightGroup.querySelector('.sc-vol-wrap')) {
            rightGroup.appendChild(this.createVolumeControl('smp-btn'));
        }

        this.restartBtn = document.getElementById('audio-restart-btn');
        if (!this.restartBtn) {
            this.restartBtn = document.createElement('button');
            this.restartBtn.type = 'button';
            this.restartBtn.id = 'audio-restart-btn';
            this.restartBtn.className = 'btn btn-outline btn-sm';
            this.restartBtn.innerHTML = '↺ Recommencer';
            rightGroup.appendChild(this.restartBtn);
        } else if (this.restartBtn.parentElement !== rightGroup) {
            rightGroup.appendChild(this.restartBtn);
        }

        this.restartBtn.onclick = (e) => {
            e.preventDefault();
            this.restart();
        };
    }

    updateDockVisibility() {
        if (!this.dockEl) return;
        const isAudioPage = window.location.pathname.endsWith('audio.html');
        const hasStarted = this.isPlaying || this.audio.currentTime > 0;
        const shouldShow = !isAudioPage && !this.isMainPlayerVisible && hasStarted;
        this.dockEl.classList.toggle('is-visible', shouldShow);
    }

    initVisualizerBars() {
        if (!this.visualizerEl) return;
        this.visualizerEl.innerHTML = Array.from({ length: 14 }, () => `<span class="v-bar"></span>`).join('');
        this.bars = this.visualizerEl.querySelectorAll('.v-bar');
    }

    normalizeLyrics(rawLyrics) {
        if (Array.isArray(rawLyrics)) return rawLyrics;
        if (typeof rawLyrics !== 'string') return [];

        const lines = [];
        const regex = /\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\]\s*(.*)/;

        rawLyrics.split('\n').forEach(line => {
            const match = line.trim().match(regex);
            if (match) {
                const min = parseInt(match[1], 10);
                const sec = parseInt(match[2], 10);
                const ms = match[3] ? parseInt(match[3].padEnd(3, '0'), 10) / 1000 : 0;
                lines.push({
                    time: +(min * 60 + sec + ms).toFixed(2),
                    text: match[4] || '...'
                });
            } else if (line.trim()) {
                lines.push({ time: 0, text: line.trim() });
            }
        });
        return lines;
    }

    renderTrackList() {
        if (!this.trackListEl) return;
        this.trackListEl.innerHTML = this.tracks.map((track, idx) => `
      <div class="track-item ${idx === this.currentIndex ? 'active' : ''}" data-idx="${idx}">
        <div>
          <div class="track-title">${track.title}</div>
          <div class="track-meta">${track.genre}</div>
        </div>
        <span class="mono" style="font-size:0.75rem; color:var(--accent-red);">${track.duration || ''}</span>
      </div>
    `).join('');

        this.trackListEl.querySelectorAll('.track-item').forEach(item => {
            item.addEventListener('click', () => {
                const idx = parseInt(item.dataset.idx, 10);
                this.loadTrack(idx, true);
            });
        });
    }

    syncUIWithCurrentTrack() {
        const track = this.tracks[this.currentIndex];
        this.currentLyrics = this.normalizeLyrics(track.lyrics);

        this.renderTrackList();
        if (this.titleEl) this.titleEl.textContent = track.title;
        if (this.storyEl) this.storyEl.textContent = track.story || '';
        if (this.dockTitleEl) this.dockTitleEl.textContent = track.title;

        if (this.lyricsEl) {
            this.lyricsEl.innerHTML = this.currentLyrics.map((line, i) => `
        <div class="lyric-line" data-idx="${i}" data-time="${line.time}">${line.text}</div>
      `).join('');

            this.lyricsEl.querySelectorAll('.lyric-line').forEach(el => {
                el.addEventListener('click', () => {
                    const t = parseFloat(el.dataset.time);
                    if (!isNaN(t) && this.audio.duration) {
                        this.audio.currentTime = t;
                        if (!this.isPlaying) this.play();
                    }
                });
            });
        }

        const cur = this.audio.currentTime || 0;
        const dur = isFinite(this.audio.duration) ? this.audio.duration : 0;
        const pct = dur > 0 ? `${(cur / dur) * 100}%` : '0%';

        if (this.progressFill) this.progressFill.style.width = pct;
        if (this.dockFill) this.dockFill.style.width = pct;
        if (this.timeCurEl) this.timeCurEl.textContent = this.formatTime(cur);
        if (this.timeDurEl) this.timeDurEl.textContent = dur > 0 ? this.formatTime(dur) : (track.duration || '00:00');
        if (this.dockTime) this.dockTime.textContent = this.formatTime(cur);

        this.updatePlayButton();
        this.updateActiveLyric(cur);
    }

    loadTrack(idx, autoPlay = false) {
        this.currentIndex = idx;
        const track = this.tracks[idx];

        this.audio.pause();
        this.audio.currentTime = 0;
        this.audio.src = encodeURI(track.audioUrl);
        this.audio.load();

        this.syncUIWithCurrentTrack();

        if (autoPlay) {
            this.play();
        } else {
            this.isPlaying = false;
            this.updatePlayButton();
            this.updateDockVisibility();
        }
    }

    play() {
        this.audio.muted = this.isMuted;
        this.audio.volume = this.isMuted ? 0 : this.volume;
        const promise = this.audio.play();
        if (promise !== undefined) {
            promise.then(() => {
                this.isPlaying = true;
                this.updatePlayButton();
                this.updateDockVisibility();
            }).catch(() => {
                this.isPlaying = false;
                this.updatePlayButton();
            });
        }
    }

    pause() {
        this.audio.pause();
        this.isPlaying = false;
        this.updatePlayButton();
        this.animateVisualizer();
    }

    restart() {
        this.audio.currentTime = 0;
        if (this.lyricsEl) this.lyricsEl.scrollTop = 0;
        this.updateActiveLyric(0);
        if (!this.isPlaying) this.play();
    }

    updatePlayButton() {
        if (this.playBtn) {
            this.playBtn.textContent = this.isPlaying ? '❚❚ PAUSE' : '▶ LECTURE';
        }
        if (this.dockPlayBtn) {
            this.dockPlayBtn.textContent = this.isPlaying ? '❚❚' : '▶';
        }
        if (this.dockEl) {
            this.dockEl.classList.toggle('is-paused', !this.isPlaying);
        }
        if (this.dockBadgeEl) {
            this.dockBadgeEl.innerHTML = this.isPlaying
                ? '<span class="smp-dot"></span> AUDIO ACTIF'
                : '<span class="smp-dot"></span> EN PAUSE';
        }
    }

    bindAudioEvents() {
        this.audio.addEventListener('loadedmetadata', () => {
            if (this.timeDurEl && isFinite(this.audio.duration)) {
                this.timeDurEl.textContent = this.formatTime(this.audio.duration);
            }
        });

        this.audio.addEventListener('timeupdate', () => {
            const cur = this.audio.currentTime || 0;
            const dur = this.audio.duration || 1;
            const pct = `${(cur / dur) * 100}%`;

            if (this.progressFill) this.progressFill.style.width = pct;
            if (this.dockFill) this.dockFill.style.width = pct;
            if (this.timeCurEl) this.timeCurEl.textContent = this.formatTime(cur);
            if (this.dockTime) this.dockTime.textContent = this.formatTime(cur);

            this.updateActiveLyric(cur);
            this.animateVisualizer();
        });

        this.audio.addEventListener('ended', () => {
            this.isPlaying = false;
            this.updatePlayButton();
            this.animateVisualizer();
        });
    }

    updateActiveLyric(currentTime) {
        if (!this.lyricsEl) return;
        const lineEls = this.lyricsEl.querySelectorAll('.lyric-line');
        let activeIdx = -1;

        for (let i = 0; i < this.currentLyrics.length; i++) {
            if (currentTime >= this.currentLyrics[i].time) {
                activeIdx = i;
            } else {
                break;
            }
        }

        lineEls.forEach((el, i) => {
            const isActive = i === activeIdx;
            if (isActive && !el.classList.contains('active')) {
                const targetScroll = el.offsetTop - (this.lyricsEl.clientHeight / 2) + (el.clientHeight / 2);
                this.lyricsEl.scrollTo({
                    top: Math.max(0, targetScroll),
                    behavior: 'smooth'
                });
            }
            el.classList.toggle('active', isActive);
        });
    }

    animateVisualizer() {
        if (!this.bars) return;
        this.bars.forEach(bar => {
            bar.style.height = this.isPlaying ? `${6 + Math.floor(Math.random() * 18)}px` : '6px';
        });
    }

    formatTime(sec) {
        const m = Math.floor(sec / 60).toString().padStart(2, '0');
        const s = Math.floor(sec % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    }
}
