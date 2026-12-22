window.ADVENT_DAY_28 = {
  text: "Рубильник 2027",
  icon: `
    <svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="d28IcoMetal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#6b7280" />
          <stop offset="50%" stop-color="#374151" />
          <stop offset="100%" stop-color="#111827" />
        </linearGradient>
        <linearGradient id="d28IcoBrass" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#fde68a" />
          <stop offset="100%" stop-color="#92400e" />
        </linearGradient>
      </defs>
      <rect x="22" y="14" width="76" height="68" rx="6" fill="url(#d28IcoMetal)" stroke="url(#d28IcoBrass)" stroke-width="3" />
      <rect x="34" y="23" width="52" height="14" rx="2" fill="#1f2937" stroke="#f59e0b" stroke-width="1.5" />
      <line x1="60" y1="26" x2="60" y2="74" stroke="#f59e0b" stroke-width="6" stroke-linecap="round" />
      <circle cx="60" cy="74" r="9" fill="#dc2626" stroke="#fca5a5" stroke-width="2" />
    </svg>
  `,

  renderModal: function (container) {
    const STORAGE_KEY = "advent_day28_switch_2027_v1";

    function loadLitState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return false;
        const parsed = JSON.parse(raw);
        return Boolean(parsed && parsed.lit);
      } catch (_) {
        return false;
      }
    }

    function saveLitState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ lit: true }));
      } catch (_) {}
    }

    const alreadyLit = loadLitState();

    container.innerHTML = `
      <style>
        .d28-wrap {
          position: relative;
          width: 100%;
          max-width: 440px;
          margin: 0 auto;
          border-radius: 22px;
          overflow: hidden;
          background: #060b14;
          border: 1px solid rgba(251, 191, 36, 0.25);
          box-shadow: 0 24px 56px rgba(0, 0, 0, 0.85);
          user-select: none;
          -webkit-user-select: none;
        }
        .d28-scene {
          position: relative;
          width: 100%;
          height: 360px;
          overflow: hidden;
          background: linear-gradient(180deg, #050912 0%, #0d192b 58%, #162438 100%);
        }
        .d28-city-canvas {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          display: block;
        }
        .d28-flash {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: radial-gradient(circle at 50% 62%, rgba(255, 224, 140, 0.85), rgba(251, 146, 60, 0.2) 48%, transparent 75%);
          opacity: 0;
          z-index: 2;
        }
        .d28-wrap.is-flash .d28-flash {
          animation: d28Surge 0.65s ease-out forwards;
        }
        @keyframes d28Surge {
          0% { opacity: 0.92; }
          100% { opacity: 0; }
        }
        .d28-window-frame {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 3;
          box-shadow:
            inset 0 0 46px rgba(0, 0, 0, 0.88),
            inset 0 0 0 10px rgba(18, 22, 30, 0.72);
        }
        .d28-panel-layer {
          position: absolute;
          inset: 0;
          z-index: 4;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          padding-bottom: 14px;
          pointer-events: none;
        }
        .d28-box {
          position: relative;
          width: 244px;
          height: 228px;
          border-radius: 14px;
          background:
            linear-gradient(145deg, #4b5563 0%, #272d36 38%, #161a20 78%, #0d1014 100%);
          border: 2px solid #6b7280;
          box-shadow:
            0 18px 36px rgba(0, 0, 0, 0.88),
            inset 0 1px 0 rgba(255, 255, 255, 0.22),
            inset 0 -4px 10px rgba(0, 0, 0, 0.75);
          padding: 14px 16px;
          pointer-events: auto;
        }
        .d28-bolt {
          position: absolute;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: radial-gradient(circle at 35% 35%, #9ca3af, #1f2937);
          box-shadow: inset 0 0 2px #000;
        }
        .d28-bolt.tl { top: 8px; left: 8px; }
        .d28-bolt.tr { top: 8px; right: 8px; }
        .d28-bolt.bl { bottom: 8px; left: 8px; }
        .d28-bolt.br { bottom: 8px; right: 8px; }
        .d28-plate {
          width: 100%;
          height: 36px;
          border-radius: 5px;
          background: linear-gradient(180deg, #3b2814 0%, #1d1309 100%);
          border: 1.5px solid #d97706;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.85);
        }
        .d28-plate-text {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 1.05rem;
          font-weight: 700;
          letter-spacing: 0.28em;
          color: #fde68a;
          text-shadow: 0 0 10px rgba(251, 191, 36, 0.35);
        }
        .d28-slot {
          position: relative;
          margin: 12px auto 0;
          width: 184px;
          height: 150px;
          border-radius: 10px;
          background: linear-gradient(180deg, #090b0e 0%, #14181f 100%);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: inset 0 6px 18px rgba(0, 0, 0, 0.95);
          touch-action: none;
          overflow: hidden;
        }
        .d28-track {
          position: absolute;
          left: 50%;
          top: 22px;
          bottom: 22px;
          width: 14px;
          transform: translateX(-50%);
          border-radius: 999px;
          background: #050608;
          border: 1px solid rgba(255, 255, 255, 0.12);
        }
        .d28-notch {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          width: 34px;
          height: 4px;
          border-radius: 2px;
          background: #4b5563;
        }
        .d28-notch.top { top: 20px; }
        .d28-notch.bot {
          bottom: 20px;
          background: #22c55e;
          box-shadow: 0 0 8px rgba(34, 197, 94, 0.65);
        }
        .d28-slider {
          position: absolute;
          left: 50%;
          top: 22px;
          transform: translate(-50%, 0);
          width: 56px;
          height: 36px;
          z-index: 2;
          cursor: grab;
          display: flex;
          align-items: center;
          justify-content: center;
          will-change: transform;
        }
        .d28-slider:active {
          cursor: grabbing;
        }
        .d28-wrap.is-locked .d28-slider,
        .d28-wrap.is-locked .d28-slider:active {
          cursor: default;
        }
        .d28-slider-collar {
          position: absolute;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: radial-gradient(circle at 35% 35%, #f3f4f6, #374151);
          border: 1.5px solid #9ca3af;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.8);
        }
        .d28-handle {
          position: relative;
          z-index: 1;
          width: 54px;
          height: 28px;
          border-radius: 8px;
          background: radial-gradient(circle at 35% 28%, #f87171 0%, #b91c1c 60%, #450a0a 100%);
          border: 1.5px solid #fca5a5;
          box-shadow: 0 6px 14px rgba(0, 0, 0, 0.82);
        }
        .d28-wrap.is-shaking .d28-box {
          animation: d28BoxShake 0.09s linear infinite;
        }
        @keyframes d28BoxShake {
          0% { transform: translate(0, 0); }
          25% { transform: translate(-1.6px, 1.2px); }
          50% { transform: translate(1.8px, -1px); }
          75% { transform: translate(-1.2px, -1.4px); }
          100% { transform: translate(1.2px, 1px); }
        }
        .d28-desk {
          padding: 13px 16px 15px;
          background: linear-gradient(180deg, #1b130e 0%, #0d0806 100%);
          border-top: 1px solid rgba(251, 191, 36, 0.18);
          text-align: center;
        }
        .d28-status {
          font-size: 0.84rem;
          color: #e5d5b8;
          line-height: 1.35;
        }
      </style>

      <div class="d28-wrap ${alreadyLit ? "is-locked" : ""}" id="d28Wrap">
        <div class="d28-scene">
          <canvas class="d28-city-canvas" id="d28Canvas" width="440" height="360"></canvas>
          <div class="d28-flash"></div>
          <div class="d28-window-frame"></div>

          <div class="d28-panel-layer">
            <div class="d28-box" id="d28Box">
              <span class="d28-bolt tl"></span>
              <span class="d28-bolt tr"></span>
              <span class="d28-bolt bl"></span>
              <span class="d28-bolt br"></span>

              <div class="d28-plate">
                <span class="d28-plate-text">2027</span>
              </div>

              <div class="d28-slot" id="d28Slot">
                <div class="d28-track"></div>
                <div class="d28-notch top"></div>
                <div class="d28-notch bot"></div>

                <div class="d28-slider" id="d28Handle" title="${alreadyLit ? "Рубильник включён" : "Зажми и тяни строго вниз"}">
                  <div class="d28-slider-collar"></div>
                  <div class="d28-handle"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="d28-desk">
          <div class="d28-status" id="d28Status">
            ${alreadyLit ? "Рубильник включён — город 2027 уже горит" : "Зажми тяжёлую рукоятку и с усилием тяни вниз"}
          </div>
        </div>
      </div>
    `;

    const wrap = container.querySelector("#d28Wrap");
    const canvas = container.querySelector("#d28Canvas");
    const ctx = canvas.getContext("2d");
    const handle = container.querySelector("#d28Handle");
    const status = container.querySelector("#d28Status");

    const W = canvas.width;
    const H = canvas.height;
    const HORIZON_Y = 232;
    const TRAVEL_PX = 70;

    const buildings = [];
    const garlands = [];
    const snow = [];
    const fireworks = [];

    function initCity() {
      let x = -12;
      let idx = 0;
      while (x < W + 20) {
        const w = 34 + ((idx * 19) % 28);
        const h = 48 + ((idx * 37) % 86);
        const cols = Math.max(2, Math.floor((w - 8) / 9));
        const rows = Math.max(3, Math.floor((h - 10) / 11));
        const wins = [];
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            wins.push({
              rx: 5 + c * 9,
              ry: 6 + r * 11,
              lit: alreadyLit ? 1 : 0,
              warm: (r + c + idx) % 5 === 0 ? "#fde68a" : "#fbbf24",
            });
          }
        }
        const depth = Math.abs(x + w * 0.5 - W * 0.5) / (W * 0.5);
        buildings.push({ x, w, h, depth, wins, delay: depth * 0.65 + (idx % 3) * 0.08 });
        x += w + 3;
        idx++;
      }

      for (let i = 0; i < 6; i++) {
        const x1 = i * 76 - 10;
        const x2 = x1 + 82;
        const y = 154 + (i % 2) * 18;
        const bulbs = [];
        for (let b = 0; b < 7; b++) {
          const t = b / 6;
          bulbs.push({
            x: x1 + (x2 - x1) * t,
            y: y + Math.sin(t * Math.PI) * 14,
            color: ["#fbbf24", "#f87171", "#34d399", "#60a5fa"][b % 4],
          });
        }
        garlands.push({ bulbs, delay: 0.35 + i * 0.14 });
      }

      for (let i = 0; i < 85; i++) {
        snow.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: 0.8 + Math.random() * 1.8,
          vy: 0.45 + Math.random() * 0.9,
          vx: -0.25 + Math.random() * 0.5,
        });
      }
    }

    function scheduleFiveFireworks(baseMs) {
      fireworks.length = 0;
      const specs = [
        { x: 76,  targetY: 66, delay: 0.85, color: "#fbbf24" },
        { x: 364, targetY: 72, delay: 1.25, color: "#f472b6" },
        { x: 148, targetY: 48, delay: 1.65, color: "#38bdf8" },
        { x: 292, targetY: 54, delay: 2.05, color: "#4ade80" },
        { x: 220, targetY: 42, delay: 2.45, color: "#fde047" },
      ];
      for (const s of specs) {
        fireworks.push({
          launchAt: baseMs + s.delay * 1000,
          x: s.x,
          y: HORIZON_Y - 12,
          targetY: s.targetY,
          color: s.color,
          exploded: false,
          done: false,
          sparks: [],
        });
      }
    }

    initCity();

    let audioCtx = null;
    let isDragging = false;
    let startY = 0;
    let progress = alreadyLit ? 1 : 0;
    let triggered = alreadyLit;
    let waveStartTime = alreadyLit ? -999999 : 0;
    let isLit = alreadyLit;
    let rafId = null;

    function ensureAudio() {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      return audioCtx;
    }

    function playClack() {
      const ctx = ensureAudio();
      if (!ctx) return;
      const now = ctx.currentTime;

      const len = Math.floor(ctx.sampleRate * 0.08);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.012));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(920, now);
      filter.Q.setValueAtTime(1.4, now);

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.65, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);

      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(ctx.destination);
      noise.start(now);

      const thud = ctx.createOscillator();
      const tGain = ctx.createGain();
      thud.type = "triangle";
      thud.frequency.setValueAtTime(165, now);
      thud.frequency.exponentialRampToValueAtTime(42, now + 0.11);
      tGain.gain.setValueAtTime(0.45, now);
      tGain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      thud.connect(tGain);
      tGain.connect(ctx.destination);
      thud.start(now);
      thud.stop(now + 0.14);
    }

    function updateVibration(p) {
      if (!navigator.vibrate) return;
      if (p > 0.15 && !triggered) {
        navigator.vibrate(Math.round(14 + p * 42));
      }
    }

    function setLeverProgress(p) {
      progress = Math.max(0, Math.min(1, p));
      const yOffset = progress * TRAVEL_PX;
      handle.style.transform = `translate(-50%, ${yOffset}px)`;
      wrap.classList.toggle("is-shaking", isDragging && !triggered && progress > 0.08);

      if (progress >= 0.96 && !triggered) {
        triggered = true;
        isLit = true;
        saveLitState();
        const now = performance.now();
        waveStartTime = now;
        scheduleFiveFireworks(now);
        wrap.classList.remove("is-shaking");
        wrap.classList.add("is-locked", "is-flash");
        handle.title = "Рубильник включён";
        playClack();
        if (navigator.vibrate) navigator.vibrate([45, 25, 120]);
        status.textContent = "Клац! Огни 2027 включены и залп салюта";
      }
    }

    function drawTree(nowSec, waveAge) {
      const cx = W * 0.5;
      const baseY = HORIZON_Y - 6;
      const litFactor = isLit ? Math.max(0, Math.min(1, (waveAge - 0.55) / 0.6)) : 0;

      ctx.fillStyle = "#2b1b12";
      ctx.fillRect(cx - 4, baseY - 12, 8, 12);

      for (let t = 0; t < 4; t++) {
        const yTop = baseY - 78 + t * 17;
        const halfW = 14 + t * 9;
        ctx.beginPath();
        ctx.moveTo(cx, yTop);
        ctx.lineTo(cx - halfW, yTop + 24);
        ctx.lineTo(cx + halfW, yTop + 24);
        ctx.closePath();
        ctx.fillStyle = litFactor > 0.1 ? "#14532d" : "#0b1f18";
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(cx, baseY - 82, litFactor > 0.2 ? 5.5 : 3, 0, Math.PI * 2);
      ctx.fillStyle = litFactor > 0.2 ? "#fef08a" : "#475569";
      ctx.fill();

      if (litFactor > 0.05) {
        const colors = ["#fbbf24", "#f87171", "#38bdf8", "#4ade80", "#f472b6"];
        for (let i = 0; i < 22; i++) {
          const row = i % 4;
          const y = baseY - 58 + row * 16 + ((i * 7) % 8);
          const span = 9 + row * 7;
          const x = cx + Math.sin(i * 2.3 + nowSec * 2) * span;
          ctx.beginPath();
          ctx.arc(x, y, 2.3, 0, Math.PI * 2);
          ctx.fillStyle = colors[(i + Math.floor(nowSec * 3)) % colors.length];
          ctx.fill();
        }
      }
    }

    function drawFireworks(nowMs) {
      for (const fw of fireworks) {
        if (fw.done || nowMs < fw.launchAt) continue;

        if (!fw.exploded) {
          fw.y -= 5.4;
          ctx.fillStyle = "#fef08a";
          ctx.beginPath();
          ctx.arc(fw.x, fw.y, 2.2, 0, Math.PI * 2);
          ctx.fill();

          if (fw.y <= fw.targetY) {
            fw.exploded = true;
            const count = 28;
            for (let i = 0; i < count; i++) {
              const a = (Math.PI * 2 * i) / count;
              const spd = 1.2 + (i % 3) * 0.75;
              fw.sparks.push({
                x: fw.x,
                y: fw.y,
                vx: Math.cos(a) * spd,
                vy: Math.sin(a) * spd,
                life: 1,
                color: i % 4 === 0 ? "#ffffff" : fw.color,
              });
            }
          }
        } else {
          let alive = 0;
          for (const sp of fw.sparks) {
            if (sp.life <= 0) continue;
            alive++;
            sp.x += sp.vx;
            sp.y += sp.vy;
            sp.vy += 0.035;
            sp.vx *= 0.975;
            sp.life -= 0.022;

            ctx.globalAlpha = Math.max(0, sp.life);
            ctx.fillStyle = sp.color;
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, 2.3, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.globalAlpha = 1;
          if (alive === 0) fw.done = true;
        }
      }
    }

    function renderFrame(nowMs) {
      const nowSec = nowMs * 0.001;
      const waveAge = isLit ? (nowMs - waveStartTime) * 0.001 : -1;

      ctx.clearRect(0, 0, W, H);

      const sky = ctx.createLinearGradient(0, 0, 0, HORIZON_Y);
      sky.addColorStop(0, "#050912");
      sky.addColorStop(0.65, "#0d1a2e");
      sky.addColorStop(1, isLit ? "#261d18" : "#152236");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, HORIZON_Y);

      drawFireworks(nowMs);

      for (const b of buildings) {
        const top = HORIZON_Y - b.h;
        ctx.fillStyle = "#0b111c";
        ctx.fillRect(b.x, top, b.w, b.h + 20);

        ctx.fillStyle = "#cbd5e1";
        ctx.fillRect(b.x, top - 2, b.w, 4);

        const active = isLit && waveAge >= b.delay;
        for (const win of b.wins) {
          if (active && win.lit < 1) {
            win.lit = Math.min(1, win.lit + 0.055);
          }
          ctx.fillStyle = win.lit > 0.05 ? win.warm : "#172030";
          ctx.globalAlpha = win.lit > 0.05 ? 0.35 + win.lit * 0.65 : 0.7;
          ctx.fillRect(b.x + win.rx, top + win.ry, 5, 6);
        }
        ctx.globalAlpha = 1;
      }

      ctx.fillStyle = isLit ? "#292524" : "#1e293b";
      ctx.fillRect(0, HORIZON_Y, W, H - HORIZON_Y);

      drawTree(nowSec, waveAge);

      for (const g of garlands) {
        const lit = isLit && waveAge >= g.delay;
        ctx.strokeStyle = "rgba(148, 163, 184, 0.35)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        g.bulbs.forEach((bulb, idx) => {
          if (idx === 0) ctx.moveTo(bulb.x, bulb.y);
          else ctx.lineTo(bulb.x, bulb.y);
        });
        ctx.stroke();

        for (let i = 0; i < g.bulbs.length; i++) {
          const bulb = g.bulbs[i];
          const pulse = lit ? 0.75 + 0.25 * Math.sin(nowSec * 5 + i) : 0.16;
          ctx.beginPath();
          ctx.arc(bulb.x, bulb.y, lit ? 3.2 : 2, 0, Math.PI * 2);
          ctx.fillStyle = lit ? bulb.color : "#475569";
          ctx.globalAlpha = pulse;
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      ctx.fillStyle = "#e2e8f0";
      for (const s of snow) {
        s.y += s.vy;
        s.x += s.vx + Math.sin(nowSec + s.r) * 0.2;
        if (s.y > H) { s.y = -4; s.x = Math.random() * W; }
        if (s.x < 0) s.x += W;
        if (s.x > W) s.x -= W;
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(renderFrame);
    }

    rafId = requestAnimationFrame(renderFrame);
    setLeverProgress(alreadyLit ? 1 : 0);

    handle.addEventListener("pointerdown", (e) => {
      if (triggered) return;
      e.preventDefault();
      isDragging = true;
      startY = e.clientY;
      handle.setPointerCapture(e.pointerId);
      ensureAudio();
      status.textContent = "Тяни сильнее вниз…";
    });

    handle.addEventListener("pointermove", (e) => {
      if (!isDragging || triggered) return;
      const pullDist = 84;
      const delta = (e.clientY - startY) / pullDist;
      setLeverProgress(Math.max(0, delta));
      updateVibration(progress);
    });

    const endDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      wrap.classList.remove("is-shaking");
      if (!triggered) {
        setLeverProgress(0);
        status.textContent = "Не дотянул — зажми рукоятку и тяни до конца вниз";
      }
    };

    handle.addEventListener("pointerup", endDrag);
    handle.addEventListener("pointercancel", endDrag);
    handle.addEventListener("lostpointercapture", endDrag);

    const observer = new MutationObserver(() => {
      if (!container.isConnected) {
        if (rafId) cancelAnimationFrame(rafId);
        if (audioCtx) { audioCtx.close().catch(() => {}); audioCtx = null; }
        observer.disconnect();
      }
    });
    if (container.parentElement) {
      observer.observe(container.parentElement, { childList: true });
    }
  }
};