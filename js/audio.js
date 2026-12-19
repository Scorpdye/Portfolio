/* ==========================================================================
   SCORPDYE AUDIO LAB — LECTEUR & PAROLES SYNCHRONISÉES LRC
   ========================================================================== */

class ScorpdyeAudioLab {
    constructor() {
        this.tracks = (typeof PORTFOLIO_DATA !== 'undefined' && PORTFOLIO_DATA.tracks) ? PORTFOLIO_DATA.tracks : [];
        this.currentIndex = 0;
        this.audio = new Audio();
        this.audio.preload = 'auto';
        this.isPlaying = false;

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

        if (!this.trackListEl || this.tracks.length === 0) return;

        this.initVisualizerBars();
        this.setupRestartButton();
        this.renderTrackList();
        this.bindEvents();
        this.loadTrack(0, false);
    }

    initVisualizerBars() {
        if (!this.visualizerEl) return;
        this.visualizerEl.innerHTML = Array.from({ length: 14 }, () => `<span class="v-bar"></span>`).join('');
        this.bars = this.visualizerEl.querySelectorAll('.v-bar');
    }

    // Crée ou récupère le bouton Recommencer à droite de la barre de lecture
    setupRestartButton() {
        const transport = document.querySelector('.transport-buttons');
        if (!transport) return;

        this.restartBtn = document.getElementById('audio-restart-btn');
        if (!this.restartBtn) {
            this.restartBtn = document.createElement('button');
            this.restartBtn.type = 'button';
            this.restartBtn.id = 'audio-restart-btn';
            this.restartBtn.className = 'btn btn-outline btn-sm';
            this.restartBtn.innerHTML = '↺ Recommencer';
            transport.appendChild(this.restartBtn);
        }

        this.restartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.restart();
        });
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

    loadTrack(idx, autoPlay = false) {
        this.currentIndex = idx;
        const track = this.tracks[idx];
        this.currentLyrics = this.normalizeLyrics(track.lyrics);

        this.renderTrackList();
        if (this.titleEl) this.titleEl.textContent = track.title;
        if (this.storyEl) this.storyEl.textContent = track.story || '';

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

        this.audio.pause();
        this.audio.currentTime = 0;
        this.audio.src = encodeURI(track.audioUrl);
        this.audio.load();
        if (this.progressFill) this.progressFill.style.width = '0%';
        if (this.timeCurEl) this.timeCurEl.textContent = '00:00';
        if (this.timeDurEl) this.timeDurEl.textContent = track.duration || '00:00';

        if (autoPlay) {
            this.play();
        } else {
            this.isPlaying = false;
            this.updatePlayButton();
        }
    }

    play() {
        this.audio.muted = false;
        this.audio.volume = 1.0;
        const playPromise = this.audio.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                this.isPlaying = true;
                this.updatePlayButton();
            }).catch((err) => {
                this.isPlaying = false;
                this.updatePlayButton();
                if (this.storyEl) {
                    this.storyEl.innerHTML = `<span style="color:var(--accent-red);">Erreur (${err.name}) :</span> impossible de lire <code>${this.tracks[this.currentIndex].audioUrl}</code>.`;
                }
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
        if (this.progressFill) this.progressFill.style.width = '0%';
        if (this.timeCurEl) this.timeCurEl.textContent = '00:00';
        if (this.lyricsEl) this.lyricsEl.scrollTop = 0;
        this.updateActiveLyric(0);
        if (!this.isPlaying) {
            this.play();
        }
    }

    updatePlayButton() {
        if (this.playBtn) {
            this.playBtn.textContent = this.isPlaying ? '❚❚ PAUSE' : '▶ LECTURE';
        }
    }

    bindEvents() {
        if (this.playBtn) {
            this.playBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.isPlaying ? this.pause() : this.play();
            });
        }

        this.audio.addEventListener('error', () => {
            if (this.storyEl) {
                this.storyEl.innerHTML = `<span style="color:var(--accent-red);">Fichier introuvable :</span> vérifiez que <code>${this.tracks[this.currentIndex].audioUrl}</code> est bien présent dans le dossier.`;
            }
        });

        this.audio.addEventListener('loadedmetadata', () => {
            if (this.timeDurEl && isFinite(this.audio.duration)) {
                this.timeDurEl.textContent = this.formatTime(this.audio.duration);
            }
        });

        this.audio.addEventListener('timeupdate', () => {
            const cur = this.audio.currentTime || 0;
            const dur = this.audio.duration || 1;
            if (this.progressFill) this.progressFill.style.width = `${(cur / dur) * 100}%`;
            if (this.timeCurEl) this.timeCurEl.textContent = this.formatTime(cur);

            this.updateActiveLyric(cur);
            this.animateVisualizer();
        });

        this.audio.addEventListener('ended', () => {
            this.isPlaying = false;
            this.updatePlayButton();
            this.animateVisualizer();
        });

        if (this.progressBar) {
            this.progressBar.addEventListener('click', (e) => {
                const dur = this.audio.duration;
                if (!dur || !isFinite(dur) || dur <= 0) return;

                const rect = this.progressBar.getBoundingClientRect();
                const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                const targetTime = ratio * dur;

                if (this.audio.seekable && this.audio.seekable.length > 0) {
                    const maxSeek = this.audio.seekable.end(this.audio.seekable.length - 1);
                    this.audio.currentTime = Math.min(targetTime, maxSeek);
                } else {
                    this.audio.currentTime = targetTime;
                }
            });
        }
    }

    updateActiveLyric(currentTime) {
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
                // Fait défiler UNIQUEMENT le conteneur des paroles, jamais la page globale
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
