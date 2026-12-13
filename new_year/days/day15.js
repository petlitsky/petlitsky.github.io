(function () {
  const DB_NAME = "advent_day15_cassette_db_v21";
  const STORE_NAME = "cassette_state";
  const RECORD_KEY = "day15_current";
  const LS_FALLBACK_KEY = "advent_day15_cassette_fallback_v21";

  const AUDIO_SRC = "audio_days/day15.mp3";
  const DEFAULT_DURATION_SEC = 285;
  const PRE_ROLL_SILENCE_MS = 500;

  const TEXT_PROMPT = "Прослушайте всю сказку";
  const TEXT_CHEWED = "Ленту зажевало, пока не получится узнать, что ещё записано на кассете";

  const SVG_W = 280;
  const SVG_H = 124;
  const LEFT_REEL = { x: 74, y: 72 };
  const RIGHT_REEL = { x: 206, y: 72 };
  const LABEL_LEFT_MID = { x: 2, y: -4 };
  const LABEL_RIGHT_MID = { x: SVG_W - 2, y: -4 };

  function openCassetteDb() {
    return new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) {
        reject(new Error("IndexedDB unavailable"));
        return;
      }
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function saveStateToBrowser(record) {
    try {
      const db = await openCassetteDb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).put(record, RECORD_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      try {
        localStorage.removeItem(LS_FALLBACK_KEY);
      } catch (_) {}
    } catch (_) {
      try {
        localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(record));
      } catch (__) {}
    }
  }

  async function loadStateFromBrowser() {
    try {
      const db = await openCassetteDb();
      const res = await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readonly");
        const getReq = tx.objectStore(STORE_NAME).get(RECORD_KEY);
        getReq.onsuccess = () => resolve(getReq.result || null);
        getReq.onerror = () => reject(getReq.error);
      });
      if (res && typeof res === "object") return res;
    } catch (_) {}

    try {
      const raw = localStorage.getItem(LS_FALLBACK_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (_) {
      return null;
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function getTangentCandidates(cx, cy, r, px, py) {
    const dx = px - cx;
    const dy = py - cy;
    const dist = Math.hypot(dx, dy);
    if (dist <= r + 0.001) {
      return [
        { x: cx - r, y: cy },
        { x: cx + r, y: cy }
      ];
    }
    const baseAngle = Math.atan2(dy, dx);
    const cosPhi = Math.max(-1, Math.min(1, r / dist));
    const phi = Math.acos(cosPhi);
    return [
      { x: cx + r * Math.cos(baseAngle + phi), y: cy + r * Math.sin(baseAngle + phi) },
      { x: cx + r * Math.cos(baseAngle - phi), y: cy + r * Math.sin(baseAngle - phi) }
    ];
  }

  function buildTangentTapePath(leftRadius, rightRadius) {
    const rL = Math.max(12, leftRadius);
    const rR = Math.max(12, rightRadius);

    const leftCands = getTangentCandidates(
      LEFT_REEL.x,
      LEFT_REEL.y,
      rL,
      LABEL_LEFT_MID.x,
      LABEL_LEFT_MID.y
    );
    const leftSideCands = leftCands.filter((pt) => pt.x <= LEFT_REEL.x - 0.5);
    const tL =
      leftSideCands.length > 0
        ? leftSideCands.reduce((best, cur) => (cur.x < best.x ? cur : best))
        : { x: LEFT_REEL.x - rL, y: LEFT_REEL.y };

    const rightCands = getTangentCandidates(
      RIGHT_REEL.x,
      RIGHT_REEL.y,
      rR,
      LABEL_RIGHT_MID.x,
      LABEL_RIGHT_MID.y
    );
    const rightSideCands = rightCands.filter((pt) => pt.x >= RIGHT_REEL.x + 0.5);
    const tR =
      rightSideCands.length > 0
        ? rightSideCands.reduce((best, cur) => (cur.x > best.x ? cur : best))
        : { x: RIGHT_REEL.x + rR, y: RIGHT_REEL.y };

    const leftLine = `M ${LABEL_LEFT_MID.x.toFixed(2)} ${LABEL_LEFT_MID.y.toFixed(2)} L ${tL.x.toFixed(2)} ${tL.y.toFixed(2)}`;
    const rightLine = `M ${tR.x.toFixed(2)} ${tR.y.toFixed(2)} L ${LABEL_RIGHT_MID.x.toFixed(2)} ${LABEL_RIGHT_MID.y.toFixed(2)}`;
    return `${leftLine} ${rightLine}`;
  }

  function buildDrumPetalRingPath(cx, cy, drumRadius, angleOffsetRad = 0, aspectRatio = 1) {
    const petals = 15;
    const baseR = Math.max(12, drumRadius * 0.75);
    const petalAmp = 7.8;
    const steps = 288;
    const pts = [];

    const scaleX = aspectRatio > 0.2 ? 1 / aspectRatio : 1;

    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * Math.PI * 2;
      const theta = t + angleOffsetRad;
      const lobe = Math.pow(Math.abs(Math.sin((t * petals) / 2)), 1.45);
      const r = baseR + petalAmp * lobe;
      const x = cx + r * Math.cos(theta) * scaleX;
      const y = cy + r * Math.sin(theta);
      pts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`);
    }

    return `${pts.join(" ")} Z`;
  }

  class ExternalMusicSuppressor {
    constructor(ownedMediaSet) {
      this.ownedMediaSet = ownedMediaSet;
      this.savedMedia = [];
      this.active = false;
    }

    duckExternalMusic(ownAudioEl) {
      if (this.active) {
        this.enforceQuiet(ownAudioEl);
        return;
      }
      this.active = true;
      this.savedMedia = [];

      try {
        if (typeof window.setDay15RadioDucking === "function") {
          window.setDay15RadioDucking(true, { smoothFade: true });
        }
      } catch (_) {}

      const mediaNodes = Array.from(document.querySelectorAll("audio, video"));
      for (const el of mediaNodes) {
        if (ownAudioEl && el === ownAudioEl) continue;
        if (this.ownedMediaSet.has(el)) continue;

        this.savedMedia.push({
          el,
          wasPaused: el.paused,
          prevVolume: typeof el.volume === "number" ? el.volume : 1,
          prevMuted: Boolean(el.muted)
        });

        try {
          el.muted = true;
          el.volume = 0;
          if (!el.paused) {
            el.pause();
          }
        } catch (_) {}
      }
    }

    enforceQuiet(ownAudioEl) {
      if (!this.active) return;
      try {
        if (typeof window.setDay15RadioDucking === "function") {
          window.setDay15RadioDucking(true, { smoothFade: false });
        }
      } catch (_) {}

      const mediaNodes = Array.from(document.querySelectorAll("audio, video"));
      for (const el of mediaNodes) {
        if (ownAudioEl && el === ownAudioEl) continue;
        if (this.ownedMediaSet.has(el)) continue;
        if (!this.savedMedia.some((item) => item.el === el)) {
          this.savedMedia.push({
            el,
            wasPaused: el.paused,
            prevVolume: typeof el.volume === "number" ? el.volume : 1,
            prevMuted: Boolean(el.muted)
          });
        }
        try {
          el.muted = true;
          el.volume = 0;
          if (!el.paused) el.pause();
        } catch (_) {}
      }
    }

    restoreExternalMusic() {
      if (!this.active) return;
      this.active = false;

      for (const item of this.savedMedia) {
        const { el, wasPaused, prevVolume, prevMuted } = item;
        if (!el) continue;
        try {
          el.muted = prevMuted;
          el.volume = prevVolume;
          if (!wasPaused && el.paused) {
            const p = el.play();
            if (p && typeof p.catch === "function") {
              p.catch(() => {});
            }
          }
        } catch (_) {}
      }
      this.savedMedia = [];

      try {
        if (typeof window.setDay15RadioDucking === "function") {
          window.setDay15RadioDucking(false, { smoothFade: true });
        }
      } catch (_) {}
    }
  }

  class TapeSoundEngine {
    constructor() {
      this.ctx = null;
      this.tapeNoiseGain = null;
      this.tapeNoiseSource = null;
      this.synthTimer = null;
      this.synthStep = 0;
      this.synthActive = false;
    }

    ensureContext() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    playMechanicalClick(pitch = 940, duration = 0.048, volume = 0.24) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      try {
        const now = ctx.currentTime;
        const len = Math.max(16, Math.floor(ctx.sampleRate * duration));
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.24));
        }

        const src = ctx.createBufferSource();
        src.buffer = buf;

        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(pitch, now);
        filter.Q.setValueAtTime(2.2, now);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(volume, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

        src.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        src.start(now);
      } catch (_) {}
    }

    playBrokenKeyClunk() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      try {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(145, now);
        osc.frequency.exponentialRampToValueAtTime(62, now + 0.09);

        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.1);
      } catch (_) {}
    }

    playTapeChewSound() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      try {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(190, now);
        osc.frequency.exponentialRampToValueAtTime(46, now + 0.56);

        const lp = ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.setValueAtTime(420, now);

        gain.gain.setValueAtTime(0.095, now);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.6);

        osc.connect(lp);
        lp.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.62);

        for (let k = 0; k < 4; k++) {
          const t0 = now + 0.06 + k * 0.11;
          const dur = 0.065;
          const len = Math.max(16, Math.floor(ctx.sampleRate * dur));
          const buf = ctx.createBuffer(1, len, ctx.sampleRate);
          const ch = buf.getChannelData(0);
          for (let i = 0; i < len; i++) {
            ch[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI);
          }
          const src = ctx.createBufferSource();
          src.buffer = buf;

          const bp = ctx.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.setValueAtTime(1150 - k * 140, t0);
          bp.Q.setValueAtTime(1.4, t0);

          const g = ctx.createGain();
          g.gain.setValueAtTime(0.085, t0);
          g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);

          src.connect(bp);
          bp.connect(g);
          g.connect(ctx.destination);
          src.start(t0);
        }
      } catch (_) {}
    }

    startTapeHiss() {
      const ctx = this.ensureContext();
      if (!ctx || this.tapeNoiseSource) return;
      try {
        const bufLen = ctx.sampleRate * 2;
        const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
        const ch = buf.getChannelData(0);
        for (let i = 0; i < bufLen; i++) {
          ch[i] = Math.random() * 2 - 1;
        }

        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.loop = true;

        const lp = ctx.createBiquadFilter();
        lp.type = "bandpass";
        lp.frequency.setValueAtTime(2350, ctx.currentTime);
        lp.Q.setValueAtTime(0.65, ctx.currentTime);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.0001, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.026, ctx.currentTime + 0.25);

        src.connect(lp);
        lp.connect(gain);
        gain.connect(ctx.destination);
        src.start();

        this.tapeNoiseSource = src;
        this.tapeNoiseGain = gain;
      } catch (_) {}
    }

    stopTapeHiss() {
      if (!this.tapeNoiseSource) return;
      try {
        if (this.tapeNoiseGain && this.ctx) {
          const now = this.ctx.currentTime;
          this.tapeNoiseGain.gain.cancelScheduledValues(now);
          this.tapeNoiseGain.gain.setValueAtTime(Math.max(0.0001, this.tapeNoiseGain.gain.value), now);
          this.tapeNoiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
        }
        const ref = this.tapeNoiseSource;
        setTimeout(() => {
          try {
            ref.stop();
            ref.disconnect();
          } catch (_) {}
        }, 140);
      } catch (_) {}
      this.tapeNoiseSource = null;
      this.tapeNoiseGain = null;
    }

    startFallbackFairyTaleSynth(onTickSec) {
      if (this.synthActive) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      this.synthActive = true;

      const notes = [
        587.33, 739.99, 880.00, 739.99,
        659.25, 783.99, 987.77, 783.99,
        587.33, 739.99, 880.00, 1174.66,
        987.77, 880.00, 739.99, 659.25
      ];

      const playNote = () => {
        if (!this.synthActive || !this.ctx) return;
        try {
          const now = this.ctx.currentTime;
          const freq = notes[this.synthStep % notes.length];
          this.synthStep += 1;

          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now);

          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(0.032, now + 0.04);
          gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.68);

          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now);
          osc.stop(now + 0.7);
        } catch (_) {}
      };

      playNote();
      let lastMs = performance.now();
      this.synthTimer = setInterval(() => {
        if (!this.synthActive) return;
        const nowMs = performance.now();
        const dt = (nowMs - lastMs) / 1000;
        lastMs = nowMs;
        if (typeof onTickSec === "function") {
          onTickSec(dt);
        }
        playNote();
      }, 520);
    }

    stopFallbackFairyTaleSynth() {
      this.synthActive = false;
      if (this.synthTimer) {
        clearInterval(this.synthTimer);
        this.synthTimer = null;
      }
    }

    destroy() {
      this.stopTapeHiss();
      this.stopFallbackFairyTaleSynth();
      if (this.ctx && typeof this.ctx.close === "function") {
        this.ctx.close().catch(() => {});
        this.ctx = null;
      }
    }
  }

  function injectStyles() {
    if (document.getElementById("day15CassetteStyles")) return;
    const style = document.createElement("style");
    style.id = "day15CassetteStyles";
    style.textContent = `
      .d15c-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        width: 100%;
        color: #f0f4ff;
      }
      .d15c-deck {
        width: 100%;
        max-width: 326px;
        background: linear-gradient(170deg, #283348 0%, #171e2d 60%, #0e131d 100%);
        border: 1px solid rgba(255, 255, 255, 0.16);
        border-radius: 22px;
        padding: 13px;
        box-shadow: 0 22px 46px rgba(0, 0, 0, 0.62), inset 0 1px 0 rgba(255, 255, 255, 0.16);
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .d15c-bay {
        position: relative;
        width: 100%;
        height: 212px;
        border-radius: 15px;
        background: radial-gradient(circle at 50% 35%, rgba(30, 41, 59, 0.72) 0%, rgba(7, 11, 20, 0.96) 100%);
        border: 2px solid #2b3648;
        box-shadow: inset 0 8px 22px rgba(0, 0, 0, 0.9), inset 0 -2px 6px rgba(255, 255, 255, 0.05);
        padding: 8px;
        display: flex;
        align-items: stretch;
        justify-content: center;
        overflow: hidden;
      }
      .d15c-bay::before,
      .d15c-bay::after {
        content: "";
        position: absolute;
        bottom: 44px;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: radial-gradient(circle at 35% 35%, #cbd5e1, #475569 75%, #1e293b);
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.85);
        z-index: 1;
        pointer-events: none;
      }
      .d15c-bay::before { left: 37%; }
      .d15c-bay::after { right: 37%; }

      .d15c-empty-bay {
        width: 100%;
        height: 100%;
        border: 1.5px dashed rgba(148, 163, 184, 0.3);
        border-radius: 11px;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        z-index: 2;
      }

      .d15c-cassette {
        width: 100%;
        height: 100%;
        border-radius: 12px;
        background:
          linear-gradient(155deg,
            rgba(241, 245, 249, 0.25) 0%,
            rgba(203, 213, 225, 0.1) 48%,
            rgba(148, 163, 184, 0.22) 100%);
        backdrop-filter: blur(5px);
        border: 1.5px solid rgba(255, 255, 255, 0.42);
        padding: 8px 10px 8px;
        box-shadow:
          0 12px 24px rgba(0, 0, 0, 0.62),
          inset 0 1px 0 rgba(255, 255, 255, 0.52),
          inset 0 -2px 5px rgba(15, 23, 42, 0.5);
        display: flex;
        flex-direction: column;
        gap: 0;
        position: relative;
        z-index: 2;
        transition: border-color 0.3s ease;
      }
      .d15c-cassette.is-chewed {
        border-color: rgba(251, 113, 133, 0.65);
      }

      .d15c-screw {
        position: absolute;
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: radial-gradient(circle at 30% 30%, #f8fafc, #94a3b8 70%, #475569);
        box-shadow: 0 0 2px rgba(0, 0, 0, 0.8);
        pointer-events: none;
        z-index: 6;
      }
      .d15c-screw.tl { top: 6px; left: 7px; }
      .d15c-screw.tr { top: 6px; right: 7px; }
      .d15c-screw.bl { bottom: 6px; left: 7px; }
      .d15c-screw.br { bottom: 6px; right: 7px; }
      .d15c-screw::after {
        content: "";
        position: absolute;
        left: 1px;
        right: 1px;
        top: 50%;
        height: 1px;
        background: rgba(30, 41, 59, 0.72);
        transform: rotate(28deg);
      }

      .d15c-label {
        height: 30px;
        background:
          repeating-linear-gradient(
            90deg,
            rgba(255, 249, 232, 0.96) 0px,
            rgba(255, 249, 232, 0.96) 8px,
            rgba(241, 224, 190, 0.96) 8px,
            rgba(241, 224, 190, 0.96) 16px
          );
        border-radius: 6px;
        padding: 0 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1px solid rgba(180, 145, 95, 0.55);
        box-shadow: 0 3px 6px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.75);
        position: relative;
        z-index: 4;
        flex-shrink: 0;
      }
      .d15c-label-faded {
        font-size: 0.76rem;
        font-weight: 800;
        letter-spacing: 0.03em;
        color: #2c1e14;
        white-space: nowrap;
        -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 38%, rgba(0, 0, 0, 0.14) 56%, rgba(0, 0, 0, 0.015) 74%, transparent 88%);
        mask-image: linear-gradient(90deg, #000 0%, #000 38%, rgba(0, 0, 0, 0.14) 56%, rgba(0, 0, 0, 0.015) 74%, transparent 88%);
      }

      .d15c-window-wrap {
        position: relative;
        flex: 1;
        min-height: 124px;
        margin-top: -15px;
        padding-top: 15px;
        background:
          linear-gradient(180deg,
            rgba(15, 23, 42, 0.82) 0%,
            rgba(30, 41, 59, 0.54) 55%,
            rgba(15, 23, 42, 0.86) 100%);
        border: 1px solid rgba(255, 255, 255, 0.28);
        border-radius: 9px;
        overflow: hidden;
        box-shadow: inset 0 3px 10px rgba(0, 0, 0, 0.75);
        z-index: 2;
      }

      .d15c-tape-path-svg {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 2;
      }
      .d15c-cassette.is-chewed .d15c-tape-normal {
        opacity: 1;
      }
      .d15c-chewed-loop {
        display: none;
      }
      .d15c-cassette.is-chewed .d15c-chewed-loop {
        display: block;
      }

      .d15c-reel-slot {
        position: absolute;
        width: 112px;
        height: 112px;
        border-radius: 50%;
        z-index: 3;
        display: flex;
        align-items: center;
        justify-content: center;
        pointer-events: none;
      }
      .d15c-reel-slot.is-left {
        left: calc(74 / 280 * 100% - 56px);
        top: calc(72 / 124 * 100% - 56px);
      }
      .d15c-reel-slot.is-right {
        left: calc(206 / 280 * 100% - 56px);
        top: calc(72 / 124 * 100% - 56px);
      }

      .d15c-reel-spin {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        will-change: transform;
      }
      .d15c-tape-pack {
        position: absolute;
        width: var(--pack-size, 108px);
        height: var(--pack-size, 108px);
        border-radius: 50%;
        background:
          repeating-radial-gradient(
            circle,
            rgba(120, 53, 15, 0.94) 0px,
            rgba(69, 26, 3, 0.98) 2.5px,
            rgba(146, 64, 14, 0.9) 5px
          );
        box-shadow:
          inset 0 0 8px rgba(0, 0, 0, 0.88),
          0 0 5px rgba(0, 0, 0, 0.55);
        transition: width 0.25s ease, height 0.25s ease;
      }
      .d15c-tape-pack::after {
        content: "";
        position: absolute;
        inset: 4px;
        border-radius: 50%;
        border-top: 3px solid rgba(253, 224, 71, 0.48);
        border-right: 2.5px solid transparent;
        border-bottom: 2.5px solid rgba(255, 255, 255, 0.18);
        border-left: 2.5px solid transparent;
      }
      .d15c-reel-core {
        width: 38px;
        height: 38px;
        border-radius: 50%;
        background: radial-gradient(circle at 35% 35%, #ffffff, #cbd5e1 75%, #64748b);
        border: 2px solid #e2e8f0;
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 3px 8px rgba(0, 0, 0, 0.7);
      }
      .d15c-reel-core::before {
        content: "";
        width: 21px;
        height: 21px;
        border-radius: 50%;
        border: 3px dashed #1e293b;
      }

      .d15c-lid {
        position: absolute;
        inset: 0;
        border-radius: 13px;
        background:
          linear-gradient(135deg,
            rgba(255, 255, 255, 0.16) 0%,
            rgba(203, 213, 225, 0.04) 48%,
            rgba(15, 23, 42, 0.24) 100%);
        border: 1px solid rgba(255, 255, 255, 0.26);
        pointer-events: none;
        z-index: 7;
      }
      .d15c-lid::before {
        content: "";
        position: absolute;
        top: 6px;
        left: 10%;
        right: 10%;
        height: 16px;
        border-radius: 99px;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.24), rgba(255, 255, 255, 0));
        transform: skewX(-18deg);
      }

      .d15c-transport {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 7px;
      }
      .d15c-key {
        background: linear-gradient(180deg, #37445c 0%, #1e2738 100%);
        border: 1px solid rgba(255, 255, 255, 0.16);
        border-bottom: 3px solid #090d16;
        color: #f1f5f9;
        border-radius: 10px;
        padding: 10px 4px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 3px 6px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.14);
        transition: transform 0.07s ease, border-bottom-width 0.07s ease, box-shadow 0.07s ease, background 0.12s ease;
        -webkit-tap-highlight-color: transparent;
      }
      .d15c-key:active:not(:disabled),
      .d15c-key.is-pressed {
        transform: translateY(2px);
        border-bottom-width: 1px;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.55), inset 0 2px 6px rgba(0, 0, 0, 0.65);
      }
      .d15c-key.is-latched {
        background: linear-gradient(180deg, #223047 0%, #131b29 100%);
        border-color: rgba(251, 191, 36, 0.45);
        color: #fde68a;
        transform: translateY(2px);
        border-bottom-width: 1px;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.6), inset 0 2px 7px rgba(0, 0, 0, 0.75);
      }
      .d15c-key:disabled {
        opacity: 0.35;
        cursor: not-allowed;
        transform: none;
        border-bottom-width: 3px;
      }
      .d15c-key.is-broken {
        opacity: 0.32;
        cursor: not-allowed;
        transform: translateY(1px);
        border-bottom-width: 2px;
        background: linear-gradient(180deg, #2a3242 0%, #171c26 100%);
        box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.6);
      }

      .d15c-insert-btn {
        background: linear-gradient(180deg, #37445c 0%, #1e2738 100%);
        border: 1px solid rgba(255, 255, 255, 0.22);
        border-bottom: 3px solid #090d16;
        color: #f1f5f9;
        border-radius: 12px;
        padding: 9px 15px;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.4);
        transition: transform 0.07s ease, border-bottom-width 0.07s ease;
      }
      .d15c-insert-btn:active {
        transform: translateY(2px);
        border-bottom-width: 1px;
      }
      .d15c-footer-note {
        width: 100%;
        max-width: 326px;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 14px;
        padding: 11px 14px;
        font-size: 0.82rem;
        line-height: 1.42;
        color: #dbe6fa;
        text-align: center;
      }
      .d15c-footer-note.is-chewed {
        border-color: rgba(251, 113, 133, 0.45);
        background: rgba(127, 29, 29, 0.22);
        color: #fecdd3;
      }
    `;
    document.head.appendChild(style);
  }

  function iconSvg(kind) {
    if (kind === "rew") {
      return `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="11,5 2,12 11,19"/><polygon points="21,5 12,12 21,19"/></svg>`;
    }
    if (kind === "play") {
      return `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6,4 20,12 6,20"/></svg>`;
    }
    if (kind === "stop") {
      return `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2"/></svg>`;
    }
    if (kind === "ff") {
      return `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="3,5 12,12 3,19"/><polygon points="13,5 22,12 13,19"/></svg>`;
    }
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14"/><path d="M5 12h14"/></svg>`;
  }

  function renderModal(container) {
    injectStyles();
    container.innerHTML = `<div class="d15c-wrap"></div>`;
    const wrap = container.querySelector(".d15c-wrap");

    const ownedMedia = new Set();
    const suppressor = new ExternalMusicSuppressor(ownedMedia);
    const sound = new TapeSoundEngine();

    let audioEl = null;
    let useFallbackSynth = false;
    let fallbackTimeSec = 0;
    let durationSec = DEFAULT_DURATION_SEC;

    const lidOpen = false;
    let cassetteInserted = false;
    let cassetteChewed = false;
    let isPlaying = false;
    let isPreRollWaiting = false;
    let preRollTimer = null;
    let reelAngleDeg = 0;
    let rafId = null;
    let lastFrameMs = performance.now();

    function clearPreRollTimer() {
      if (preRollTimer !== null) {
        clearTimeout(preRollTimer);
        preRollTimer = null;
      }
      isPreRollWaiting = false;
    }

    function getCurrentTimeSec() {
      if (cassetteChewed) return durationSec;
      if (audioEl && !useFallbackSynth && Number.isFinite(audioEl.currentTime)) {
        return audioEl.currentTime;
      }
      return fallbackTimeSec;
    }

    function resetToBeginningState() {
      fallbackTimeSec = 0;
      reelAngleDeg = 0;
      if (audioEl && !useFallbackSynth) {
        try {
          audioEl.currentTime = 0;
        } catch (_) {}
      }
    }

    function persistProgress() {
      const pos = cassetteChewed ? durationSec : 0;
      saveStateToBrowser({
        lidOpen: false,
        cassetteInserted,
        cassetteChewed,
        positionSec: pos,
        updatedAt: Date.now()
      });
    }

    function getSvgAspectRatio() {
      const winEl = wrap.querySelector("#d15cWindow");
      if (!winEl) return 1;
      const rect = winEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return 1;
      const domRatio = rect.width / rect.height;
      const vbRatio = SVG_W / SVG_H;
      return domRatio / vbRatio;
    }

    function updateReelsAndUi() {
      const cur = getCurrentTimeSec();
      const total = Math.max(1, durationSec);
      const ratio = Math.max(0, Math.min(1, cur / total));

      const leftSpin = wrap.querySelector("#d15cLeftSpin");
      const rightSpin = wrap.querySelector("#d15cRightSpin");
      const leftPack = wrap.querySelector("#d15cLeftPack");
      const rightPack = wrap.querySelector("#d15cRightPack");
      const tapeNormal = wrap.querySelector("#d15cTapeNormal");
      const flowerPrimary = wrap.querySelector("#d15cFlowerPrimary");
      const flowerShifted6 = wrap.querySelector("#d15cFlowerShifted6");
      const flowerShifted14 = wrap.querySelector("#d15cFlowerShifted14");
      const playBtn = wrap.querySelector("#d15cPlayBtn");
      const rewBtn = wrap.querySelector("#d15cRewBtn");
      const ffBtn = wrap.querySelector("#d15cFfBtn");
      const cassetteEl = wrap.querySelector("#d15cCassette");
      const footerNote = wrap.querySelector("#d15cFooterNote");

      if (leftSpin) {
        leftSpin.style.transform = `rotate(${reelAngleDeg.toFixed(1)}deg)`;
      }
      if (rightSpin) {
        rightSpin.style.transform = `rotate(${(reelAngleDeg * 0.92).toFixed(1)}deg)`;
      }

      const leftSizePx = 56 + (78 - 56) * ratio;
      const rightSizePx = 108 - (108 - 88) * ratio;
      if (leftPack) {
        leftPack.style.setProperty("--pack-size", `${leftSizePx.toFixed(1)}px`);
      }
      if (rightPack) {
        rightPack.style.setProperty("--pack-size", `${rightSizePx.toFixed(1)}px`);
      }

      const leftSvgRadius = (leftSizePx / 112) * 54;
      const rightSvgRadius = (rightSizePx / 112) * 54;
      if (tapeNormal) {
        tapeNormal.setAttribute("d", buildTangentTapePath(leftSvgRadius, rightSvgRadius));
      }

      const aspectRatio = getSvgAspectRatio();
      if (flowerPrimary) {
        flowerPrimary.setAttribute(
          "d",
          buildDrumPetalRingPath(RIGHT_REEL.x, RIGHT_REEL.y, rightSvgRadius, 0, aspectRatio)
        );
      }
      if (flowerShifted6) {
        const sixDegRad = (6 * Math.PI) / 180;
        flowerShifted6.setAttribute(
          "d",
          buildDrumPetalRingPath(RIGHT_REEL.x, RIGHT_REEL.y, rightSvgRadius, sixDegRad, aspectRatio)
        );
      }
      if (flowerShifted14) {
        const fourteenDegRad = (14 * Math.PI) / 180;
        flowerShifted14.setAttribute(
          "d",
          buildDrumPetalRingPath(RIGHT_REEL.x, RIGHT_REEL.y, rightSvgRadius, fourteenDegRad, aspectRatio)
        );
      }

      if (cassetteEl) {
        cassetteEl.classList.toggle("is-chewed", cassetteChewed);
      }
      if (playBtn) {
        const playLatched = !cassetteChewed && (isPlaying || isPreRollWaiting);
        playBtn.disabled = cassetteChewed;
        playBtn.classList.toggle("is-latched", playLatched);
        playBtn.setAttribute("aria-pressed", playLatched ? "true" : "false");
      }
      if (rewBtn) {
        rewBtn.disabled = true;
        rewBtn.classList.add("is-broken");
      }
      if (ffBtn) {
        ffBtn.disabled = true;
        ffBtn.classList.add("is-broken");
      }
      if (footerNote) {
        footerNote.classList.toggle("is-chewed", cassetteChewed);
        footerNote.textContent = cassetteChewed ? TEXT_CHEWED : TEXT_PROMPT;
      }
    }

    function stopToPause(withClick = false, restoreMusic = true) {
      clearPreRollTimer();
      const savedPos = cassetteChewed ? durationSec : getCurrentTimeSec();
      fallbackTimeSec = savedPos;
      if (withClick) {
        sound.playMechanicalClick(760, 0.045, 0.22);
      }
      isPlaying = false;
      sound.stopTapeHiss();
      sound.stopFallbackFairyTaleSynth();
      if (audioEl) {
        try {
          audioEl.pause();
          if (!useFallbackSynth && Number.isFinite(savedPos)) {
            audioEl.currentTime = savedPos;
          }
        } catch (_) {}
      }
      if (restoreMusic) {
        suppressor.restoreExternalMusic();
      }
      updateReelsAndUi();
    }

    function chewCassetteOnFinish() {
      clearPreRollTimer();
      isPlaying = false;
      cassetteChewed = true;
      fallbackTimeSec = durationSec;
      sound.stopTapeHiss();
      sound.stopFallbackFairyTaleSynth();
      if (audioEl) {
        try {
          audioEl.pause();
        } catch (_) {}
      }
      sound.playMechanicalClick(540, 0.06, 0.26);
      sound.playTapeChewSound();
      suppressor.restoreExternalMusic();
      updateReelsAndUi();
      persistProgress();
    }

    function ensureAudioElement() {
      if (!audioEl) {
        audioEl = new Audio(AUDIO_SRC);
        audioEl.preload = "auto";
        ownedMedia.add(audioEl);
        audioEl.addEventListener("loadedmetadata", () => {
          if (Number.isFinite(audioEl.duration) && audioEl.duration > 1) {
            durationSec = audioEl.duration;
            if (!cassetteChewed) {
              try {
                audioEl.currentTime = fallbackTimeSec;
              } catch (_) {}
            }
            updateReelsAndUi();
          }
        });
        audioEl.addEventListener("ended", () => {
          chewCassetteOnFinish();
        });
        audioEl.addEventListener("error", () => {
          useFallbackSynth = true;
        });
      }
      return audioEl;
    }

    function seekBy(_deltaSec) {
      sound.playBrokenKeyClunk();
    }

    function beginTapeAfterPause() {
      if (!container.isConnected || cassetteChewed || !isPlaying) return;
      isPreRollWaiting = false;
      sound.startTapeHiss();

      const player = ensureAudioElement();
      const startSec = getCurrentTimeSec();
      try {
        player.currentTime = startSec;
      } catch (_) {}

      const playRes = player.play();
      if (playRes && typeof playRes.catch === "function") {
        playRes.catch(() => {
          useFallbackSynth = true;
          sound.startFallbackFairyTaleSynth((dt) => {
            if (!isPlaying || cassetteChewed || isPreRollWaiting) return;
            fallbackTimeSec += dt;
            if (fallbackTimeSec >= durationSec) {
              chewCassetteOnFinish();
            }
          });
        });
      }

      if (useFallbackSynth) {
        sound.startFallbackFairyTaleSynth((dt) => {
          if (!isPlaying || cassetteChewed || isPreRollWaiting) return;
          fallbackTimeSec += dt;
          if (fallbackTimeSec >= durationSec) {
            chewCassetteOnFinish();
          }
        });
      }

      updateReelsAndUi();
    }

    function startPlayback() {
      if (cassetteChewed) return;
      if (isPlaying || isPreRollWaiting) return;

      if (!cassetteInserted) {
        cassetteInserted = true;
        renderDeck();
        persistProgress();
      }

      const player = ensureAudioElement();
      try {
        player.currentTime = fallbackTimeSec;
      } catch (_) {}
      suppressor.duckExternalMusic(player);
      sound.playMechanicalClick(1040, 0.055, 0.26);

      isPlaying = true;
      isPreRollWaiting = true;
      updateReelsAndUi();

      preRollTimer = setTimeout(() => {
        preRollTimer = null;
        beginTapeAfterPause();
      }, PRE_ROLL_SILENCE_MS);
    }

    function renderDeck() {
      const bayInner = cassetteInserted
        ? `
          <div class="d15c-cassette ${cassetteChewed ? "is-chewed" : ""}" id="d15cCassette">
            <span class="d15c-screw tl" aria-hidden="true"></span>
            <span class="d15c-screw tr" aria-hidden="true"></span>
            <span class="d15c-screw bl" aria-hidden="true"></span>
            <span class="d15c-screw br" aria-hidden="true"></span>

            <div class="d15c-label">
              <span class="d15c-label-faded">Новогодняя сказка</span>
            </div>

            <div class="d15c-window-wrap" id="d15cWindow">
              <svg class="d15c-tape-path-svg" viewBox="0 0 ${SVG_W} ${SVG_H}" preserveAspectRatio="none" aria-hidden="true">
                <path id="d15cTapeNormal" class="d15c-tape-normal" d="" fill="none" stroke="#b45309" stroke-width="2.1" stroke-linecap="round" />
                <path id="d15cFlowerPrimary" class="d15c-chewed-loop" d="" fill="none" stroke="#512712" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path id="d15cFlowerShifted6" class="d15c-chewed-loop" d="" fill="none" stroke="#371B0D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path id="d15cFlowerShifted14" class="d15c-chewed-loop" d="" fill="none" stroke="#512712" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <div class="d15c-reel-slot is-left">
                <div class="d15c-reel-spin" id="d15cLeftSpin">
                  <span class="d15c-tape-pack" id="d15cLeftPack" style="--pack-size:56px;"></span>
                  <span class="d15c-reel-core"></span>
                </div>
              </div>
              <div class="d15c-reel-slot is-right">
                <div class="d15c-reel-spin" id="d15cRightSpin">
                  <span class="d15c-tape-pack" id="d15cRightPack" style="--pack-size:108px;"></span>
                  <span class="d15c-reel-core"></span>
                </div>
              </div>
            </div>
          </div>
        `
        : `
          <div class="d15c-empty-bay">
            <button type="button" class="d15c-insert-btn" id="d15cInsertBtn" aria-label="Вставить кассету">${iconSvg("insert")}</button>
          </div>
        `;

      wrap.innerHTML = `
        <div class="d15c-deck">
          <div class="d15c-bay" id="d15cBay">
            ${bayInner}
            <div class="d15c-lid" id="d15cLid"></div>
          </div>

          <div class="d15c-transport">
            <button type="button" class="d15c-key is-broken" id="d15cRewBtn" aria-label="Перемотка назад (сломана)" disabled aria-disabled="true">${iconSvg("rew")}</button>
            <button type="button" class="d15c-key" id="d15cPlayBtn" aria-label="Воспроизвести" aria-pressed="false" ${cassetteChewed ? "disabled" : ""}>${iconSvg("play")}</button>
            <button type="button" class="d15c-key" id="d15cStopBtn" aria-label="Стоп">${iconSvg("stop")}</button>
            <button type="button" class="d15c-key is-broken" id="d15cFfBtn" aria-label="Перемотка вперёд (сломана)" disabled aria-disabled="true">${iconSvg("ff")}</button>
          </div>
        </div>

        <div class="d15c-footer-note ${cassetteChewed ? "is-chewed" : ""}" id="d15cFooterNote">${escapeHtml(cassetteChewed ? TEXT_CHEWED : TEXT_PROMPT)}</div>
      `;

      const insertBtn = wrap.querySelector("#d15cInsertBtn");
      if (insertBtn) {
        insertBtn.addEventListener("click", () => {
          sound.playMechanicalClick(860, 0.05, 0.24);
          cassetteInserted = true;
          renderDeck();
          persistProgress();
        });
      }

      wrap.querySelector("#d15cPlayBtn").addEventListener("click", () => {
        if (cassetteChewed) return;
        startPlayback();
      });

      wrap.querySelector("#d15cStopBtn").addEventListener("click", () => {
        stopToPause(true, true);
      });

      const rewBtn = wrap.querySelector("#d15cRewBtn");
      const ffBtn = wrap.querySelector("#d15cFfBtn");
      const bindBrokenSeekButton = (btn) => {
        if (!btn) return;
        btn.addEventListener("click", (ev) => {
          ev.preventDefault();
          seekBy(0);
        });
      };

      bindBrokenSeekButton(rewBtn);
      bindBrokenSeekButton(ffBtn);

      updateReelsAndUi();
    }

    const cleanupModalSession = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      stopToPause(false, true);
      if (!cassetteChewed) {
        resetToBeginningState();
        persistProgress();
      }
      sound.destroy();
      if (audioEl) {
        try {
          audioEl.pause();
          audioEl.src = "";
        } catch (_) {}
        audioEl = null;
      }
    };

    const modalRoot = container.closest(".modal");
    let modalAttrObserver = null;
    if (modalRoot) {
      modalAttrObserver = new MutationObserver(() => {
        if (!modalRoot.classList.contains("is-open") || !container.isConnected) {
          cleanupModalSession();
          if (modalAttrObserver) modalAttrObserver.disconnect();
        }
      });
      modalAttrObserver.observe(modalRoot, { attributes: true, attributeFilter: ["class"] });
    }

    const frameLoop = (now) => {
      if (!container.isConnected || (modalRoot && !modalRoot.classList.contains("is-open"))) {
        cleanupModalSession();
        return;
      }

      const dt = Math.min(0.2, Math.max(0, (now - lastFrameMs) / 1000));
      lastFrameMs = now;

      if (isPlaying && !cassetteChewed) {
        suppressor.enforceQuiet(audioEl);
      }

      if (isPlaying && cassetteInserted && !lidOpen && !cassetteChewed && !isPreRollWaiting) {
        if (audioEl && !useFallbackSynth && Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
          durationSec = audioEl.duration;
          fallbackTimeSec = audioEl.currentTime;
          if (audioEl.ended || audioEl.currentTime >= audioEl.duration - 0.08) {
            chewCassetteOnFinish();
          }
        } else if (useFallbackSynth) {
          fallbackTimeSec += dt;
          if (fallbackTimeSec >= durationSec) {
            chewCassetteOnFinish();
          }
        }
        reelAngleDeg -= dt * 115;
        updateReelsAndUi();
      }

      rafId = requestAnimationFrame(frameLoop);
    };

    loadStateFromBrowser().then((saved) => {
      if (!container.isConnected) return;
      if (saved) {
        if (typeof saved.cassetteInserted === "boolean") cassetteInserted = saved.cassetteInserted;
        if (typeof saved.cassetteChewed === "boolean") cassetteChewed = saved.cassetteChewed;
      }
      if (cassetteChewed) {
        fallbackTimeSec = durationSec;
      } else {
        resetToBeginningState();
      }
      renderDeck();
      lastFrameMs = performance.now();
      rafId = requestAnimationFrame(frameLoop);
    });
  }

  window.ADVENT_DAY_15 = {
    text: "Кассета со сказкой",
    fortune: "Включи плёнку и послушай вечернюю историю о Лёве.",
    icon: `
      <svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg">
        <rect x="16" y="22" width="88" height="56" rx="7" fill="#1e293b" stroke="#f6c975" stroke-width="2.2" />
        <rect x="26" y="30" width="68" height="16" rx="3" fill="#fff8e7" />
        <rect x="28" y="51" width="64" height="18" rx="4" fill="#090d16" />
        <circle cx="44" cy="60" r="6.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5" />
        <circle cx="76" cy="60" r="6.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5" />
      </svg>
    `,
    renderModal
  };
})();