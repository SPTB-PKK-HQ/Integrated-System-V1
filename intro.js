/* =========================================================================
   INTRO MASUK SISTEM — pengawal (dimuatkan awal dalam <head>, synchronous)
   - Sekali per sesi pelayar (sessionStorage) sebelum skrin log masuk.
   - Aliran: GERBANG "Mula" -> pengguna tekan -> intro + bunyi bermula serentak.
     Gesture klik itu membenarkan AudioContext berbunyi tanpa sekatan autoplay.
   - Gerbang ada "Langkau intro" (terus ke sistem). Dalam intro ada butang
     Bunyi (senyap/sambung) + Langkau + kekunci Esc.
   - Hormati prefers-reduced-motion: gerbang & intro dilangkau sepenuhnya.
   - Runut bunyi: audio/intro/intro-soundscape-7s.mp3 (versi 7.6 saat, diregang
     tempo tanpa ubah pic daripada runut asal) dimainkan melalui Web Audio API
     supaya penyegerakan offset tepat (mula, senyap, sambung, langkau).
   - Dedahkan window.STBIntro.done (Promise) untuk app.js menunggu sebelum
     memaparkan poster aluan / modal ucapan.
   - Parameter URL untuk ujian: ?intro=1 (paksa gerbang+intro), ?intro=0 (langkau)
   ========================================================================= */
(function () {
    'use strict';

    var STORAGE_KEY = 'stb_intro_seen_v1';
    var GATE_ID = 'stb-intro-gate';
    var OVERLAY_ID = 'stb-intro';
    var TYPING_TEXT = 'Semak borang STB, Bank & KWSP\u2026';
    var TYPE_START_MS = 3040;   // selepas bar prompt muncul (2.72s + 0.54s)
    var EXIT_START_MS = 6800;   // tamat selepas jenama penuh kelihatan
    var REMOVE_AFTER_MS = 950;  // 560ms pudar + ekor audio (~7.6s)
    var GATE_REMOVE_MS = 320;   // 220ms pudar gerbang + buffer
    var FAILSAFE_MS = 11000;    // jangan sekali-kali tersekat

    var AUDIO_SRC = 'audio/intro/intro-soundscape-7s.mp3?v=20261220f';
    var SOUND_TOTAL_SEC = 7.61;     // tempoh fail runut bunyi (5.95s / 0.78)
    var SOUND_EARLY_SKIP_SEC = 6.2; // di bawah ini: pudar pantas bila dilangkau

    var docEl = document.documentElement;

    function safeSessionGet(key) {
        try { return window.sessionStorage.getItem(key); } catch (e) { return null; }
    }
    function safeSessionSet(key, val) {
        try { window.sessionStorage.setItem(key, val); } catch (e) {}
    }

    var forceParam = null;
    try {
        var params = new URLSearchParams(window.location.search || '');
        forceParam = params.get('intro');
    } catch (e) {}

    var reduced = false;
    try {
        reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch (e) {}

    var alreadySeen = safeSessionGet(STORAGE_KEY) === '1';

    // ?intro=1 memaksa gerbang+intro untuk ujian; reduced-motion & ?intro=0 sentiasa langkau.
    var shouldGate = false;
    if (forceParam === '0' || reduced) {
        shouldGate = false;
    } else if (forceParam === '1') {
        shouldGate = true;
    } else {
        shouldGate = !alreadySeen;
    }

    var resolveDone;
    var donePromise = new Promise(function (resolve) { resolveDone = resolve; });

    var state = {
        phase: 'gate',            // 'gate' | 'playing' | 'done'
        started: false,
        finished: false,
        startedAt: 0,
        gate: null,
        overlay: null,
        timers: [],
        failsafeTimer: null,
        soundBtn: null,
        soundState: 'off',
        soundWanted: true,
        sound: {
            ctx: null,
            buffer: null,
            source: null,
            gain: null,
            cueBus: null,
            cueNodes: [],
            startedCtxTime: 0,
            startedOffset: 0
        }
    };

    function revealLoginScreen() {
        var el = document.getElementById('login-screen');
        if (el) el.classList.add('is-revealed');
    }

    function skipGate() {
        if (state.finished || state.phase !== 'gate') return;
        safeSessionSet(STORAGE_KEY, '1');
        finishIntro();
    }

    window.STBIntro = {
        done: donePromise,
        played: shouldGate,
        skip: function () {
            if (state.phase === 'gate') skipGate();
            else if (state.phase === 'playing') finishIntro();
        },
        // Diagnostik ringkas (ujian / semakan konsol)
        getSoundInfo: function () {
            var snd = state.sound;
            var pos = 0;
            if (snd.ctx && snd.source) {
                pos = snd.startedOffset + Math.max(0, snd.ctx.currentTime - snd.startedCtxTime);
            }
            return {
                phase: state.phase,
                started: state.started,
                state: state.soundState,
                ctxState: snd.ctx ? snd.ctx.state : null,
                bufferReady: !!snd.buffer,
                playing: !!snd.source,
                position: +pos.toFixed(2),
                elapsed: +getElapsedSec().toFixed(2)
            };
        }
    };

    if (!shouldGate) {
        docEl.classList.add('stb-intro-skip');
        state.finished = true;
        state.phase = 'done';
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', revealLoginScreen);
        } else {
            revealLoginScreen();
        }
        resolveDone();
        return;
    }

    docEl.classList.add('stb-intro-waiting');

    function pushTimer(id) {
        state.timers.push(id);
        return id;
    }

    function clearAllTimers() {
        for (var i = 0; i < state.timers.length; i++) {
            clearTimeout(state.timers[i]);
        }
        state.timers = [];
    }

    // ---------- Bunyi (Web Audio API) ----------
    function getElapsedSec() {
        return state.startedAt ? Math.max(0, (Date.now() - state.startedAt) / 1000) : 0;
    }

    function setSoundState(s) {
        state.soundState = s;
        var btn = state.soundBtn;
        if (!btn) return;
        if (s === 'unavailable') {
            btn.style.display = 'none';
            return;
        }
        btn.style.display = '';
        var on = (s === 'on');
        btn.classList.toggle('is-on', on);
        btn.classList.toggle('is-prompting', s === 'blocked');
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.setAttribute('aria-label', on ? 'Senyapkan bunyi intro' : 'Hidupkan bunyi intro');
        btn.setAttribute('title', on ? 'Senyapkan bunyi' : 'Hidupkan bunyi');
    }

    function clearCueNodes() {
        var snd = state.sound;
        if (!snd.cueNodes || !snd.cueNodes.length) return;
        for (var i = 0; i < snd.cueNodes.length; i++) {
            var n = snd.cueNodes[i];
            try { if (n.stop) n.stop(0); } catch (e) {}
            try { if (n.disconnect) n.disconnect(); } catch (e) {}
        }
        snd.cueNodes = [];
    }

    function ensureCueBus() {
        var snd = state.sound;
        if (!snd.ctx) return null;
        if (snd.cueBus) return snd.cueBus;
        try {
            var bus = snd.ctx.createGain();
            var lp = snd.ctx.createBiquadFilter();
            lp.type = 'lowpass';
            lp.frequency.value = 6400;
            bus.gain.value = 0.22;
            bus.connect(lp);
            lp.connect(snd.ctx.destination);
            snd.cueBus = bus;
            return bus;
        } catch (e) {
            return null;
        }
    }

    function playTone(t, freqStart, freqEnd, dur, type, peak) {
        var snd = state.sound;
        var ctx = snd.ctx;
        var bus = ensureCueBus();
        if (!ctx || !bus) return;
        var osc = ctx.createOscillator();
        var g = ctx.createGain();
        osc.type = type || 'sine';
        osc.frequency.setValueAtTime(freqStart, t);
        if (freqEnd && freqEnd !== freqStart) {
            osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + dur);
        }
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(peak, t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        osc.connect(g);
        g.connect(bus);
        osc.start(t);
        osc.stop(t + dur + 0.03);
        snd.cueNodes.push(osc);
    }

    function playNoiseSweep(t, dur, fStart, fEnd, q, peak) {
        var snd = state.sound;
        var ctx = snd.ctx;
        var bus = ensureCueBus();
        if (!ctx || !bus) return;
        var len = Math.max(1, Math.floor(ctx.sampleRate * dur));
        var buf = ctx.createBuffer(1, len, ctx.sampleRate);
        var data = buf.getChannelData(0);
        for (var i = 0; i < len; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        var src = ctx.createBufferSource();
        src.buffer = buf;
        var bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.Q.value = q || 1.2;
        bp.frequency.setValueAtTime(fStart, t);
        bp.frequency.exponentialRampToValueAtTime(Math.max(40, fEnd), t + dur);
        var g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(peak, t + dur * 0.28);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        src.connect(bp);
        bp.connect(g);
        g.connect(bus);
        src.start(t);
        src.stop(t + dur + 0.03);
        snd.cueNodes.push(src);
    }

    // Lapisan SFX tepat segerak dengan setiap detik babak & transisi intro
    function scheduleCueLayer(offsetSec) {
        var snd = state.sound;
        if (!snd.ctx || snd.ctx.state !== 'running' || state.finished || !state.soundWanted) return;
        clearCueNodes();
        var base = snd.ctx.currentTime - offsetSec;
        function at(sec, fn) {
            if (sec >= offsetSec - 0.02 && sec < SOUND_TOTAL_SEC) {
                fn(Math.max(snd.ctx.currentTime, base + sec));
            }
        }

        // Klik mula & denyut pembukaan
        at(0.00, function (t) {
            playTone(t, 520, 140, 0.09, 'triangle', 0.42);
            playTone(t, 120, 62, 0.34, 'sine', 0.32);
        });
        // Babak 1: tajuk & tiga perkataan "Semak. Syor. Lulus." + lencana emas
        at(0.30, function (t) { playNoiseSweep(t, 0.42, 420, 1800, 1.5, 0.14); });
        at(0.94, function (t) { playTone(t, 330, 310, 0.08, 'triangle', 0.16); });
        at(1.12, function (t) { playTone(t, 440, 415, 0.08, 'triangle', 0.18); });
        at(1.30, function (t) { playTone(t, 554.37, 523, 0.10, 'triangle', 0.22); });
        at(1.58, function (t) {
            playTone(t, 1174.66, 1174.66, 0.48, 'sine', 0.28);
            playTone(t, 1760, 1760, 0.42, 'sine', 0.16);
        });
        // Peralihan zum keluar Babak 1 → masuk Babak 2: Borang Semakan STB
        at(2.06, function (t) { playNoiseSweep(t, 0.40, 1900, 520, 1.4, 0.16); });
        // 5 peringkat aliran (pentatonik menaik segerak dengan lampu step)
        var stepNotes = [523.25, 587.33, 659.25, 783.99, 880.00];
        var stepTimes = [2.82, 3.16, 3.50, 3.84, 4.18];
        for (var s = 0; s < stepNotes.length; s++) {
            (function (st, f, idx) {
                at(st, function (t) {
                    playTone(t, f, f, 0.16, 'triangle', 0.18 + idx * 0.02);
                });
            })(stepTimes[s], stepNotes[s], s);
        }
        // Cop sah emas pada Borang Semakan
        at(4.20, function (t) {
            playTone(t, 150, 56, 0.24, 'sine', 0.44);
            playTone(t, 1318.51, 1318.51, 0.56, 'sine', 0.24);
            playTone(t, 1975.53, 1975.53, 0.44, 'sine', 0.12);
        });
        // Peralihan zum keluar Babak 2 → masuk Babak 3: Jata Negara & jenama rasmi
        at(4.66, function (t) { playNoiseSweep(t, 0.36, 1600, 560, 1.2, 0.12); });
        at(5.12, function (t) {
            playNoiseSweep(t, 0.58, 300, 1400, 0.9, 0.15);
            playTone(t, 110, 110, 1.15, 'sine', 0.22);
            playTone(t, 164.81, 164.81, 1.15, 'sine', 0.14);
        });
        // Peralihan keluar ke skrin log masuk: sapuan lembut + kord penamat hangat
        at(6.80, function (t) {
            playNoiseSweep(t, 0.46, 1600, 420, 1.1, 0.14);
            playTone(t, 440, 440, 0.68, 'sine', 0.16);
            playTone(t, 554.37, 554.37, 0.68, 'sine', 0.13);
            playTone(t, 659.25, 659.25, 0.72, 'sine', 0.12);
            playTone(t, 880, 880, 0.75, 'sine', 0.10);
        });
    }

    function stopCurrentSource(fadeSec) {
        var snd = state.sound;
        var src = snd.source;
        var gain = snd.gain;
        snd.source = null;
        snd.gain = null;
        clearCueNodes();
        if (!src) return;
        var ctx = snd.ctx;
        if (fadeSec && fadeSec > 0 && ctx && gain) {
            try {
                var now = ctx.currentTime;
                var current = gain.gain.value;
                gain.gain.cancelScheduledValues(now);
                gain.gain.setValueAtTime(current, now);
                gain.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
                src.onended = null;
                src.stop(now + fadeSec + 0.03);
                return;
            } catch (e) {}
        }
        try { src.onended = null; src.stop(0); } catch (e) {}
        try { src.disconnect(); } catch (e) {}
        try { if (gain) gain.disconnect(); } catch (e) {}
    }

    // Mula main pada offset = kedudukan garis masa visual semasa (tepat, tanpa seek)
    function startSourceFromTimeline() {
        var snd = state.sound;
        if (!snd.ctx || !snd.buffer || state.finished || !state.soundWanted) return false;
        if (state.phase !== 'playing') return false;
        if (snd.ctx.state !== 'running') return false;
        if (snd.source) return true;
        var elapsed = getElapsedSec();
        if (elapsed >= snd.buffer.duration - 0.08) return false;

        var offset = Math.max(0, Math.min(elapsed, snd.buffer.duration - 0.05));
        var ctx = snd.ctx;
        var src = ctx.createBufferSource();
        src.buffer = snd.buffer;
        var gain = ctx.createGain();
        gain.gain.value = 0.92;
        src.connect(gain);
        gain.connect(ctx.destination);
        try {
            src.start(0, offset);
        } catch (e) {
            try { src.start(ctx.currentTime, offset); } catch (e2) { return false; }
        }
        snd.source = src;
        snd.gain = gain;
        snd.startedCtxTime = ctx.currentTime;
        snd.startedOffset = offset;
        src.onended = function () {
            if (snd.source === src) { snd.source = null; snd.gain = null; }
        };
        scheduleCueLayer(offset);
        setSoundState('on');
        return true;
    }

    // Panggil SEBAIK sahaja dalam pengendali gesture pengguna (klik Mula / butang Bunyi)
    function startSoundFromGesture() {
        var snd = state.sound;
        if (!snd.ctx) return;
        state.soundWanted = true;
        var ctx = snd.ctx;
        var onRunning = function () {
            if (state.finished || !state.soundWanted || !snd.ctx) return;
            if (snd.ctx.state === 'running' && snd.buffer) {
                if (!snd.source) startSourceFromTimeline();
            }
        };
        if (ctx.state === 'running') {
            onRunning();
            return;
        }
        try {
            var r = ctx.resume();
            if (r && typeof r.then === 'function') {
                r.then(onRunning, function () {
                    if (!state.finished && state.soundWanted) setSoundState('blocked');
                });
            } else {
                onRunning();
            }
        } catch (e) {
            setSoundState('blocked');
        }
    }

    function decodeAudioDataCompat(ctx, arrayBuffer) {
        return new Promise(function (resolve, reject) {
            var settled = false;
            function ok(buf) { if (!settled) { settled = true; resolve(buf); } }
            function fail(err) { if (!settled) { settled = true; reject(err); } }
            try {
                var p = ctx.decodeAudioData(arrayBuffer, ok, fail);
                if (p && typeof p.then === 'function') p.then(ok, fail);
            } catch (e) { fail(e); }
        });
    }

    // Sediakan bunyi semasa gerbang dipaparkan (fetch + decode; BELUM main).
    // AudioContext dicipta awal (suspended) dan hanya di-resume dalam klik "Mula".
    function prepareSound(overlay) {
        state.soundBtn = overlay.querySelector('#stbIntroSound');
        if (state.soundBtn) {
            state.soundBtn.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();
                toggleSound();
            });
        }

        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC || typeof window.fetch !== 'function') {
            setSoundState('unavailable');
            return;
        }

        var snd = state.sound;
        try {
            snd.ctx = new AC();
        } catch (e) {
            setSoundState('unavailable');
            return;
        }
        window.fetch(AUDIO_SRC, { credentials: 'same-origin' })
            .then(function (res) {
                if (!res.ok) throw new Error('HTTP ' + res.status);
                return res.arrayBuffer();
            })
            .then(function (arr) { return decodeAudioDataCompat(snd.ctx, arr); })
            .then(function (buffer) {
                snd.buffer = buffer;
                if (state.finished) { killSound(); return; }
                // Jika pengguna sudah menekan "Mula" sebelum decode siap dan konteks sudah running
                if (state.phase === 'playing' && state.soundWanted && snd.ctx && snd.ctx.state === 'running') {
                    if (!snd.source) startSourceFromTimeline();
                }
            })
            .catch(function (err) {
                console.warn('Intro: runut bunyi gagal dimuatkan:', err && err.message ? err.message : err);
                if (!state.finished) setSoundState('unavailable');
            });

        setSoundState('off');
    }

    function toggleSound() {
        var snd = state.sound;
        if (!snd.ctx || state.finished) return;

        // Sedang berbunyi → senyapkan (pengguna)
        if (state.soundState === 'on' || snd.source) {
            state.soundWanted = false;
            stopCurrentSource(0.05);
            setSoundState('muted');
            return;
        }

        // Hidupkan / sambung semula (klik = gesture pengguna yang sah untuk resume)
        if (state.phase !== 'playing') return;
        var elapsed = getElapsedSec();
        if (elapsed >= SOUND_TOTAL_SEC - 0.1) return;
        startSoundFromGesture();
    }

    // Hentikan & tutup konteks audio
    function killSound() {
        var snd = state.sound;
        stopCurrentSource(0);
        try {
            if (snd.ctx && snd.ctx.state !== 'closed') snd.ctx.close();
        } catch (e) {}
        snd.ctx = null;
        snd.buffer = null;
        snd.cueBus = null;
    }

    // ---------- Aliran intro ----------
    function finishIntro() {
        if (state.finished) return;
        state.finished = true;
        var wasPlaying = state.started;
        state.phase = 'done';
        clearAllTimers();
        if (state.failsafeTimer) {
            clearTimeout(state.failsafeTimer);
            state.failsafeTimer = null;
        }

        docEl.classList.remove('stb-intro-waiting');
        docEl.classList.remove('stb-intro-playing');
        revealLoginScreen();

        // Jika dilangkau awal ketika sedang main, pudarkan bunyi dengan lembut.
        // Jika tamat semula jadi, biarkan ekor runut bunyi habis bersama pudar visual.
        if (wasPlaying && getElapsedSec() < SOUND_EARLY_SKIP_SEC) {
            stopCurrentSource(0.28);
        }

        // Selesaikan promise serta-merta supaya aluan (poster/ucapan) boleh muncul
        // sebaik sahaja lapisan intro mula pudar.
        resolveDone();

        var gate = state.gate || document.getElementById(GATE_ID);
        if (gate && gate.parentNode) {
            gate.classList.add('si-gate-leaving');
            gate.setAttribute('aria-hidden', 'true');
            setTimeout(function () {
                killSound();
                try { if (gate && gate.parentNode) gate.parentNode.removeChild(gate); } catch (e) {}
            }, GATE_REMOVE_MS);
        }

        var overlay = state.overlay || document.getElementById(OVERLAY_ID);
        if (overlay) {
            if (wasPlaying) {
                overlay.classList.add('si-leaving');
                overlay.setAttribute('aria-hidden', 'true');
                setTimeout(function () {
                    killSound();
                    try {
                        if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
                    } catch (e) {}
                }, REMOVE_AFTER_MS);
            } else {
                // Intro tidak pernah dimainkan (gerbang dilangkau) — buang terus
                try { if (overlay.parentNode) overlay.parentNode.removeChild(overlay); } catch (e) {}
            }
        } else if (!gate) {
            killSound();
            docEl.classList.add('stb-intro-skip');
        }
    }

    function startTyping(overlay) {
        var target = overlay.querySelector('#stbIntroTyped');
        if (!target) return;
        var i = 0;
        function typeNext() {
            if (state.finished || i >= TYPING_TEXT.length) return;
            target.textContent += TYPING_TEXT.charAt(i);
            i++;
            if (i < TYPING_TEXT.length) {
                // 26–42ms setiap aksara: siap ~3.3s, sebelum butang hantar berdenyut
                var delay = 26 + Math.floor(Math.random() * 17);
                pushTimer(setTimeout(typeNext, delay));
            }
        }
        pushTimer(setTimeout(typeNext, 16));
    }

    // Klik butang "Mula" di gerbang: mula intro + bunyi serentak (gesture sah)
    function startFromGate() {
        if (state.finished || state.phase !== 'gate') return;
        var gate = state.gate;
        var overlay = state.overlay;
        if (!overlay) {
            skipGate();
            return;
        }

        safeSessionSet(STORAGE_KEY, '1');
        state.phase = 'playing';

        docEl.classList.remove('stb-intro-waiting');
        docEl.classList.add('stb-intro-playing');

        // Pudarkan gerbang (0.22s) — selesai sebelum perkataan pertama masuk (0.26s)
        if (gate) {
            gate.classList.add('si-gate-leaving');
            gate.setAttribute('aria-hidden', 'true');
            setTimeout(function () {
                try { if (gate && gate.parentNode) gate.parentNode.removeChild(gate); } catch (e) {}
            }, GATE_REMOVE_MS);
            state.gate = null;
        }

        // Mula garis masa visual + bunyi dalam gesture klik yang sama
        void overlay.offsetWidth;
        overlay.classList.add('is-playing');
        state.started = true;
        state.startedAt = Date.now();
        startSoundFromGesture();

        // Butang Langkau dalam intro
        var skipBtn = overlay.querySelector('#stbIntroSkip');
        if (skipBtn && !skipBtn.dataset.siBound) {
            skipBtn.dataset.siBound = '1';
            skipBtn.addEventListener('click', function (e) {
                e.preventDefault();
                finishIntro();
            });
        }

        // Taip teks bar prompt
        pushTimer(setTimeout(function () { startTyping(overlay); }, TYPE_START_MS));

        // Tamat automatik (padan dengan EXIT_START_MS)
        pushTimer(setTimeout(finishIntro, EXIT_START_MS));

        // Failsafe
        state.failsafeTimer = setTimeout(finishIntro, FAILSAFE_MS);
    }

    function initFlow() {
        if (state.finished) return;

        var gate = document.getElementById(GATE_ID);
        var overlay = document.getElementById(OVERLAY_ID);

        if (!overlay || !gate) {
            // Tiada markup (halaman lain) — selesai senyap.
            state.overlay = overlay;
            finishIntro();
            return;
        }
        state.gate = gate;
        state.overlay = overlay;

        // Sediakan runut bunyi di belakang tabir (fetch + decode sahaja)
        prepareSound(overlay);

        var startBtn = gate.querySelector('#stbIntroStart');
        if (startBtn) {
            startBtn.addEventListener('click', function (e) {
                e.preventDefault();
                startFromGate();
            });
        }

        var gateSkipBtn = gate.querySelector('#stbIntroGateSkip');
        if (gateSkipBtn) {
            gateSkipBtn.addEventListener('click', function (e) {
                e.preventDefault();
                skipGate();
            });
        }

        // Esc: di gerbang = langkau intro; semasa intro = langkau intro
        document.addEventListener('keydown', function (e) {
            if (state.finished) return;
            if (e.key === 'Escape' || e.key === 'Esc') {
                e.preventDefault();
                if (state.phase === 'gate') skipGate();
                else if (state.phase === 'playing') finishIntro();
            }
        });

        // Fokus awal pada butang Mula supaya Enter/Space terus berfungsi
        if (startBtn) {
            try { startBtn.focus({ preventScroll: true }); } catch (e) { try { startBtn.focus(); } catch (e2) {} }
        }
    }

    function boot() {
        try {
            initFlow();
        } catch (err) {
            console.warn('Intro gagal dimulakan:', err);
            finishIntro();
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
