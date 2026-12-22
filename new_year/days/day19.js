window.ADVENT_DAY_19 = {
  text: "Бенгальский огонь",
  icon: `
    <svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="d19IcoRod" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#cbd5e1" />
          <stop offset="55%" stop-color="#64748b" />
          <stop offset="100%" stop-color="#334155" />
        </linearGradient>
      </defs>
      <line x1="22" y1="78" x2="74" y2="34" stroke="url(#d19IcoRod)" stroke-width="5" stroke-linecap="round" />
      <circle cx="77" cy="31" r="7" fill="#fde68a" />
      <path d="M 77 12 L 80 24 L 92 22 L 83 31 L 94 38 L 81 38 L 82 51 L 76 39 L 64 44 L 71 33 L 60 26 L 73 26 Z" fill="#fbbf24" />
    </svg>
  `,

  renderModal: function (container) {
    container.innerHTML = `
      <style>
        .d19-wrap {
          position: relative;
          width: 100%;
          max-width: 440px;
          margin: 0 auto;
          border-radius: 22px;
          overflow: hidden;
          background: #050913;
          border: 1px solid rgba(251, 191, 36, 0.25);
          box-shadow: 0 24px 56px rgba(0, 0, 0, 0.85);
          user-select: none;
          -webkit-user-select: none;
        }
        .d19-stage {
          position: relative;
          width: 100%;
          height: 380px;
          overflow: hidden;
          touch-action: none;
          cursor: default;
        }
        .d19-stage.is-grabbing {
          cursor: grabbing;
        }
        .d19-canvas {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          display: block;
        }
        .d19-ambient-warm {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: radial-gradient(circle at 52% 58%, rgba(251, 191, 36, 0.22), rgba(245, 158, 11, 0.06) 45%, transparent 72%);
          opacity: 0;
          transition: opacity 0.35s ease;
          z-index: 2;
        }
        .d19-wrap.is-lit .d19-ambient-warm {
          opacity: 1;
        }
        .d19-hud {
          position: absolute;
          top: 12px;
          left: 12px;
          right: 12px;
          z-index: 4;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          pointer-events: none;
        }
        .d19-badge {
          padding: 5px 10px;
          border-radius: 999px;
          background: rgba(10, 15, 28, 0.72);
          border: 1px solid rgba(251, 191, 36, 0.28);
          color: #fde68a;
          font-size: 0.74rem;
          letter-spacing: 0.06em;
          backdrop-filter: blur(6px);
        }
        .d19-actions {
          display: flex;
          gap: 6px;
          pointer-events: auto;
        }
        .d19-btn {
          padding: 5px 10px;
          border-radius: 999px;
          border: 1px solid rgba(251, 191, 36, 0.35);
          background: rgba(24, 20, 16, 0.82);
          color: #fef3c7;
          font-size: 0.74rem;
          cursor: pointer;
        }
        .d19-btn:hover {
          background: rgba(120, 74, 18, 0.85);
        }
        .d19-desk {
          padding: 12px 16px 14px;
          background: linear-gradient(180deg, #1b130e 0%, #0d0806 100%);
          border-top: 1px solid rgba(251, 191, 36, 0.18);
          text-align: center;
        }
        .d19-status {
          font-size: 0.84rem;
          color: #e5d5b8;
          line-height: 1.35;
        }
      </style>

      <div class="d19-wrap" id="d19Wrap">
        <div class="d19-stage" id="d19Stage">
          <canvas class="d19-canvas" id="d19Canvas" width="440" height="380"></canvas>
          <div class="d19-ambient-warm"></div>

          <div class="d19-hud">
            <div class="d19-badge" id="d19Fuel">Заряд: 100%</div>
            <div class="d19-actions">
              <button type="button" class="d19-btn" id="d19RelightBtn">Новый</button>
            </div>
          </div>
        </div>

        <div class="d19-desk">
          <div class="d19-status" id="d19Status">Нажми, чтобы зажечь; держи и веди только за нижний край палочки</div>
        </div>
      </div>
    `;

    const wrap = container.querySelector("#d19Wrap");
    const stage = container.querySelector("#d19Stage");
    const canvas = container.querySelector("#d19Canvas");
    const ctx = canvas.getContext("2d");
    const fuelEl = container.querySelector("#d19Fuel");
    const statusEl = container.querySelector("#d19Status");
    const relightBtn = container.querySelector("#d19RelightBtn");

    const W = canvas.width;
    const H = canvas.height;
    const PAD = 16;
    const HOLD_MS = 2000;
    const FADE_MS = 900;

    const buildings = [];
    const snow = [];
    const sparks = [];
    const trailSegments = [];

    function clamp(v, min, max) {
      return Math.max(min, Math.min(max, v));
    }

    function initScene() {
      const yardY = H - 64;
      let x = -16;
      let idx = 0;
      while (x < W + 24) {
        const bw = 58 + ((idx * 29) % 44);
        const bh = 54 + ((idx * 37) % 58);
        const top = yardY - bh;
        const wins = [];
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 3; c++) {
            if ((r + c + idx) % 3 === 0) {
              wins.push({
                x: x + 10 + c * 15,
                y: top + 12 + r * 15,
                w: 6,
                h: 8,
                alpha: 0.22 + ((r + c) % 2) * 0.14,
              });
            }
          }
        }
        buildings.push({ x, y: top, w: bw, h: bh, wins });
        x += bw + 4;
        idx++;
      }

      for (let i = 0; i < 65; i++) {
        snow.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: 0.7 + Math.random() * 1.4,
          vy: 0.4 + Math.random() * 0.75,
          vx: -0.2 + Math.random() * 0.4,
        });
      }
    }

    initScene();

    let audioCtx = null;
    let crackleTimer = null;
    let isLit = false;
    let fuel = 1;
    let isDraggingStick = false;
    let isHoveringStick = false;
    let dragOffset = { x: 0, y: 0 };
    let lastTrailPt = null;

    // Геометрия палочки: (baseX, baseY) — нижний край, (tipX, tipY) — горящий кончик
    const stick = {
      baseX: W * 0.42,
      baseY: H - 22,
      tipX: W * 0.56,
      tipY: H * 0.44,
    };

    let rafId = null;

    function distToSegment(px, py, x1, y1, x2, y2) {
      const vx = x2 - x1;
      const vy = y2 - y1;
      const lenSq = vx * vx + vy * vy;
      if (lenSq === 0) return Math.hypot(px - x1, py - y1);
      const t = clamp(((px - x1) * vx + (py - y1) * vy) / lenSq, 0, 1);
      return Math.hypot(px - (x1 + t * vx), py - (y1 + t * vy));
    }

    function isNearBottomEdge(pt) {
      const vx = stick.tipX - stick.baseX;
      const vy = stick.tipY - stick.baseY;
      const len = Math.hypot(vx, vy) || 1;
      const edgeX = stick.baseX + (vx / len) * 14;
      const edgeY = stick.baseY + (vy / len) * 14;
      const dEdge = Math.hypot(pt.x - edgeX, pt.y - edgeY);
      const dTail = distToSegment(
        pt.x,
        pt.y,
        stick.baseX,
        stick.baseY,
        stick.baseX + vx * 0.32,
        stick.baseY + vy * 0.32
      );
      return dEdge <= 26 || dTail <= 20;
    }

    function syncStickBounds() {
      const rodLen = 118 * Math.max(0.35, fuel);
      const dx = stick.tipX - stick.baseX;
      const dy = stick.tipY - stick.baseY;
      const angle = Math.atan2(dy, dx);

      stick.baseX = clamp(stick.baseX, PAD + 10, W - PAD - 10);
      stick.baseY = clamp(stick.baseY, PAD + 36, H - 8);

      const rawTipX = stick.baseX + Math.cos(angle) * rodLen;
      const rawTipY = stick.baseY + Math.sin(angle) * rodLen;

      stick.tipX = clamp(rawTipX, PAD, W - PAD);
      stick.tipY = clamp(rawTipY, PAD, H - PAD);
    }

    function ensureAudio() {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      return audioCtx;
    }

    function playCrackleBurst(intensity = 1) {
      const ctx = ensureAudio();
      if (!ctx) return;
      const now = ctx.currentTime;
      const len = Math.floor(ctx.sampleRate * 0.04);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const env = Math.exp(-i / (ctx.sampleRate * 0.008));
        data[i] = (Math.random() * 2 - 1) * env;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;

      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.setValueAtTime(1600 + Math.random() * 1800, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(Math.min(0.24, 0.07 * intensity), now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.038);

      src.connect(hp);
      hp.connect(gain);
      gain.connect(ctx.destination);
      src.start(now);
    }

    function startCrackleLoop() {
      stopCrackleLoop();
      const tick = () => {
        if (!isLit || fuel <= 0) return;
        playCrackleBurst(isDraggingStick ? 1.35 : 0.75);
        crackleTimer = setTimeout(tick, 75 + Math.random() * 95);
      };
      tick();
    }

    function stopCrackleLoop() {
      if (crackleTimer) {
        clearTimeout(crackleTimer);
        crackleTimer = null;
      }
    }

    function spawnSparks(x, y, count, speedScale = 1) {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (1.0 + Math.random() * 3.4) * speedScale;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.5,
          life: 0.65 + Math.random() * 0.45,
          decay: 0.024 + Math.random() * 0.028,
          size: 1.1 + Math.random() * 1.9,
          color: Math.random() < 0.25 ? "#ffffff" : Math.random() < 0.7 ? "#fbbf24" : "#f97316",
        });
      }
    }

    function ignite() {
      if (fuel <= 0 || isLit) return;
      isLit = true;
      wrap.classList.add("is-lit");
      ensureAudio();
      playCrackleBurst(2.1);
      spawnSparks(stick.tipX, stick.tipY, 32, 1.35);
      startCrackleLoop();
      statusEl.textContent = "Горит — тяни за нижний край палочки, след держится 2 сек";
    }

    function extinguish() {
      isLit = false;
      wrap.classList.remove("is-lit");
      stopCrackleLoop();
      statusEl.textContent = fuel <= 0
        ? "Бенгальский огонь догорел — нажми «Новый»"
        : "Огонь погас — нажми, чтобы зажечь снова";
    }

    function resetSparkler() {
      fuel = 1;
      trailSegments.length = 0;
      stick.baseX = W * 0.42;
      stick.baseY = H - 22;
      stick.tipX = W * 0.56;
      stick.tipY = H * 0.44;
      fuelEl.textContent = "Заряд: 100%";
      extinguish();
      statusEl.textContent = "Нажми, чтобы зажечь; держи и веди только за нижний край палочки";
    }

    function getLocalPoint(e) {
      const rect = stage.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * W,
        y: ((e.clientY - rect.top) / rect.height) * H,
      };
    }

    function drawTrail(nowMs) {
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.globalCompositeOperation = "lighter";

      for (let i = trailSegments.length - 1; i >= 0; i--) {
        const seg = trailSegments[i];
        const age = nowMs - seg.bornAt;
        if (age >= HOLD_MS + FADE_MS) {
          trailSegments.splice(i, 1);
          continue;
        }
        const alpha = age <= HOLD_MS ? 1 : 1 - (age - HOLD_MS) / FADE_MS;

        ctx.globalAlpha = alpha * 0.24;
        ctx.strokeStyle = "#fb923c";
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(seg.x1, seg.y1);
        ctx.lineTo(seg.x2, seg.y2);
        ctx.stroke();

        ctx.globalAlpha = alpha * 0.78;
        ctx.strokeStyle = "#fde047";
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.moveTo(seg.x1, seg.y1);
        ctx.lineTo(seg.x2, seg.y2);
        ctx.stroke();

        ctx.globalAlpha = alpha;
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(seg.x1, seg.y1);
        ctx.lineTo(seg.x2, seg.y2);
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawYardAndBalcony(nowSec, nowMs) {
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, "#050914");
      sky.addColorStop(0.66, "#0b1526");
      sky.addColorStop(1, "#101b2e");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      const yardY = H - 64;

      for (const b of buildings) {
        ctx.fillStyle = "#09101d";
        ctx.fillRect(b.x, b.y, b.w, b.h + 12);
        for (const win of b.wins) {
          ctx.fillStyle = `rgba(253, 224, 130, ${win.alpha})`;
          ctx.fillRect(win.x, win.y, win.w, win.h);
        }
      }

      const lamps = [76, 220, 364];
      for (const lx of lamps) {
        const g = ctx.createRadialGradient(lx, yardY - 2, 1, lx, yardY - 2, 22);
        g.addColorStop(0, "rgba(254, 240, 138, 0.35)");
        g.addColorStop(1, "rgba(254, 240, 138, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(lx, yardY - 2, 22, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "#e2e8f0";
      for (const s of snow) {
        s.y += s.vy;
        s.x += s.vx + Math.sin(nowSec + s.r) * 0.2;
        if (s.y > H) { s.y = -4; s.x = Math.random() * W; }
        if (s.x < 0) s.x += W;
        if (s.x > W) s.x -= W;
        ctx.globalAlpha = 0.5;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      drawTrail(nowMs);

      const railTop = H - 28;
      ctx.fillStyle = "#080c14";
      ctx.fillRect(0, railTop, W, 28);
      ctx.fillStyle = "#263244";
      ctx.fillRect(0, railTop, W, 5);
      for (let rx = 14; rx < W; rx += 28) {
        ctx.fillStyle = "#162030";
        ctx.fillRect(rx, railTop + 5, 5, 23);
      }

      const dx = stick.tipX - stick.baseX;
      const dy = stick.tipY - stick.baseY;
      const angle = Math.atan2(dy, dx);
      const rodLen = 118 * Math.max(0.35, fuel);
      const endX = stick.baseX + Math.cos(angle) * rodLen;
      const endY = stick.baseY + Math.sin(angle) * rodLen;

      ctx.save();
      ctx.lineCap = "round";
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(stick.baseX, stick.baseY);
      ctx.lineTo(endX, endY);
      ctx.stroke();

      const gripLen = 18;
      const gripX = stick.baseX + Math.cos(angle) * gripLen;
      const gripY = stick.baseY + Math.sin(angle) * gripLen;
      ctx.strokeStyle = isDraggingStick ? "#fde68a" : isHoveringStick ? "#cbd5e1" : "#475569";
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.moveTo(stick.baseX, stick.baseY);
      ctx.lineTo(gripX, gripY);
      ctx.stroke();
      ctx.restore();

      if (fuel > 0) {
        if (isLit) {
          const pulse = 12 + Math.sin(nowSec * 36) * 3.5;
          const glow = ctx.createRadialGradient(endX, endY, 1, endX, endY, pulse * 3);
          glow.addColorStop(0, "rgba(255, 255, 255, 0.98)");
          glow.addColorStop(0.28, "rgba(253, 224, 71, 0.85)");
          glow.addColorStop(0.65, "rgba(249, 115, 22, 0.32)");
          glow.addColorStop(1, "rgba(249, 115, 22, 0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(endX, endY, pulse * 3, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = "#94a3b8";
          ctx.beginPath();
          ctx.arc(endX, endY, 5.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vy += 0.085;
        sp.vx *= 0.97;
        sp.life -= sp.decay;
        if (sp.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(0, sp.life);
        ctx.fillStyle = sp.color;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    function frame(nowMs) {
      const nowSec = nowMs * 0.001;
      if (isLit && fuel > 0) {
        fuel = Math.max(0, fuel - 0.0021);
        fuelEl.textContent = `Заряд: ${Math.ceil(fuel * 100)}%`;
        spawnSparks(stick.tipX, stick.tipY, isDraggingStick ? 4 : 2, isDraggingStick ? 1.1 : 0.75);
        if (fuel <= 0) {
          extinguish();
        }
      }

      drawYardAndBalcony(nowSec, nowMs);
      rafId = requestAnimationFrame(frame);
    }

    rafId = requestAnimationFrame(frame);

    stage.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      const pt = getLocalPoint(e);
      ignite();

      if (isNearBottomEdge(pt)) {
        isDraggingStick = true;
        stage.classList.add("is-grabbing");
        stage.setPointerCapture(e.pointerId);
        dragOffset = { x: stick.baseX - pt.x, y: stick.baseY - pt.y };
        lastTrailPt = { x: stick.tipX, y: stick.tipY };
      }
    });

    stage.addEventListener("pointermove", (e) => {
      const pt = getLocalPoint(e);
      if (!isDraggingStick) {
        isHoveringStick = isNearBottomEdge(pt);
        stage.style.cursor = isHoveringStick ? "grab" : "default";
        return;
      }

      const prevTipX = stick.tipX;
      const prevTipY = stick.tipY;
      const nextBaseX = pt.x + dragOffset.x;
      const nextBaseY = pt.y + dragOffset.y;

      const dx = nextBaseX - stick.baseX;
      const dy = nextBaseY - stick.baseY;

      stick.baseX = nextBaseX;
      stick.baseY = nextBaseY;
      stick.tipX = prevTipX + dx;
      stick.tipY = prevTipY + dy;

      syncStickBounds();

      if (isLit && lastTrailPt) {
        trailSegments.push({
          x1: lastTrailPt.x,
          y1: lastTrailPt.y,
          x2: stick.tipX,
          y2: stick.tipY,
          bornAt: performance.now(),
        });
        spawnSparks(stick.tipX, stick.tipY, 3, 1.05);
      }

      lastTrailPt = { x: stick.tipX, y: stick.tipY };
    });

    const releasePointer = () => {
      isDraggingStick = false;
      stage.classList.remove("is-grabbing");
      lastTrailPt = null;
    };

    stage.addEventListener("pointerup", releasePointer);
    stage.addEventListener("pointercancel", releasePointer);
    stage.addEventListener("lostpointercapture", releasePointer);

    relightBtn.addEventListener("click", resetSparkler);

    const observer = new MutationObserver(() => {
      if (!container.isConnected) {
        stopCrackleLoop();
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