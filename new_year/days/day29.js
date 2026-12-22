window.ADVENT_DAY_29 = {
  text: "Хлопушка с конфетти и серпантином",
  icon: `
    <svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="d29IconCyl" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#7f1d1d" />
          <stop offset="35%" stop-color="#ef4444" />
          <stop offset="72%" stop-color="#dc2626" />
          <stop offset="100%" stop-color="#450a0a" />
        </linearGradient>
      </defs>
      <rect x="46" y="14" width="28" height="58" rx="6" fill="url(#d29IconCyl)" stroke="#fde68a" stroke-width="1.4" />
      <ellipse cx="60" cy="16" rx="14" ry="5" fill="#d6b48c" stroke="#450a0a" stroke-width="1.2" />
      <path d="M60,72 Q53,92 60,92 Q67,92 60,72" fill="none" stroke="#e2e8f0" stroke-width="2.4" />
    </svg>
  `,

  renderModal: function (container) {
    const STORAGE_KEY = "advent_day29_popper_v1";
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ opened: true, popped: true }));
    } catch (_) {}

    container.innerHTML = `
      <style>
        .d29-wrap {
          position: relative;
          width: 100%;
          max-width: 456px;
          margin: 0 auto;
          border-radius: 22px;
          background: #120b14;
          border: 1px solid rgba(251, 191, 36, 0.3);
          box-shadow: 0 26px 60px rgba(0, 0, 0, 0.92);
          user-select: none;
          -webkit-user-select: none;
          color: #fef3c7;
          overflow: hidden;
        }
        .d29-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 10px 16px 8px;
          background: linear-gradient(180deg, #281524 0%, #140b15 100%);
          border-bottom: 1px solid rgba(251, 191, 36, 0.14);
        }
        .d29-title {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 0.84rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #fde68a;
          white-space: nowrap;
        }
        .d29-badge {
          font-size: 0.74rem;
          color: #fde68a;
          background: rgba(159, 18, 57, 0.35);
          border: 1px solid rgba(251, 191, 36, 0.28);
          border-radius: 999px;
          padding: 3px 10px;
        }
        .d29-stage {
          position: relative;
          width: 100%;
          aspect-ratio: 456 / 436;
          touch-action: none;
          cursor: grab;
          overflow: hidden;
        }
        .d29-stage:active {
          cursor: grabbing;
        }
        .d29-canvas {
          width: 100%;
          height: 100%;
          display: block;
        }
        .d29-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 9px 14px;
          background: #100912;
          border-top: 1px solid rgba(251, 191, 36, 0.14);
        }
        .d29-btn {
          padding: 7px 14px;
          border-radius: 999px;
          border: 1px solid rgba(253, 224, 71, 0.34);
          background: linear-gradient(180deg, #4c1d2e 0%, #220d17 100%);
          color: #fef3c7;
          font-size: 0.78rem;
          cursor: pointer;
        }
        .d29-desk {
          padding: 9px 16px 13px;
          background: linear-gradient(180deg, #180d19 0%, #09050b 100%);
          text-align: center;
        }
        .d29-status {
          font-size: 0.82rem;
          color: #fde68a;
          line-height: 1.38;
        }
      </style>

      <div class="d29-wrap">
        <div class="d29-top">
          <div class="d29-title">Хлопушка</div>
          <div class="d29-badge" id="d29Badge">Готова</div>
        </div>

        <div class="d29-stage" id="d29Stage">
          <canvas class="d29-canvas" id="d29Canvas"></canvas>
        </div>

        <div class="d29-controls">
          <button type="button" class="d29-btn" id="d29ResetBtn">Зарядить снова</button>
        </div>

        <div class="d29-desk">
          <div class="d29-status" id="d29Status">Потяни нитку снизу вниз — после хлопка можно ворошить конфетти.</div>
        </div>
      </div>
    `;

    const stage = container.querySelector("#d29Stage");
    const canvas = container.querySelector("#d29Canvas");
    const ctx = canvas.getContext("2d");
    const badgeEl = container.querySelector("#d29Badge");
    const resetBtn = container.querySelector("#d29ResetBtn");
    const statusEl = container.querySelector("#d29Status");

    const W = 456;
    const H = 436;
    const CX = W * 0.5;
    const CYL_W = 52;
    const CYL_H = 204;
    const CYL_Y = 176;
    const PULL_THRESHOLD = 86;

    const COLORS = ["#fbbf24", "#f43f5e", "#38bdf8", "#a855f7", "#34d399", "#fef3c7"];

    const garlandBulbs = Array.from({ length: 11 }, (_, i) => ({
      x: 24 + i * 41,
      y: 22 + Math.sin((i / 10) * Math.PI) * 18,
      color: COLORS[i % COLORS.length],
      phase: i * 0.7,
    }));

    function syncCanvasSize() {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.max(1, Math.round((rect.width || W) * dpr));
      const targetH = Math.max(1, Math.round((rect.height || H) * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
    }

    let popped = false;
    let pulling = false;
    let pullDist = 0;
    let pullVel = 0;
    let cylY = CYL_Y;
    let cylVy = 0;
    let popAngle = 0;
    let popVAngle = 0;
    let flashAlpha = 0;
    let lastVibrateAt = 0;

    let confetti = [];
    let streamers = [];
    let lastSweepPt = null;

    let audioCtx = null;
    function ensureAudio() {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      return audioCtx;
    }

    function playSpringSound() {
      const actx = ensureAudio();
      if (!actx) return;
      const now = actx.currentTime;
      const osc = actx.createOscillator();
      const g = actx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.08);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.17);
      g.gain.setValueAtTime(0.08, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
      osc.connect(g); g.connect(actx.destination);
      osc.start(now); osc.stop(now + 0.2);
    }

    function playPopBang() {
      const actx = ensureAudio();
      if (!actx) return;
      const now = actx.currentTime;

      const len = Math.floor(actx.sampleRate * 0.28);
      const buf = actx.createBuffer(1, len, actx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.3);
      }
      const noise = actx.createBufferSource();
      noise.buffer = buf;

      const lp = actx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(3800, now);
      lp.frequency.exponentialRampToValueAtTime(320, now + 0.25);

      const gain = actx.createGain();
      gain.gain.setValueAtTime(0.55, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

      noise.connect(lp); lp.connect(gain); gain.connect(actx.destination);
      noise.start(now);

      const osc = actx.createOscillator();
      const og = actx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(34, now + 0.16);
      og.gain.setValueAtTime(0.42, now);
      og.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(og); og.connect(actx.destination);
      osc.start(now); osc.stop(now + 0.19);
    }

    function triggerPop() {
      popped = true;
      pulling = false;
      pullDist = 0;
      cylVy = 3.5;
      popVAngle = (Math.random() < 0.5 ? -1 : 1) * 0.022;
      flashAlpha = 0.92;
      badgeEl.textContent = "Хлопнула!";
      statusEl.textContent = "Свайпай по экрану, чтобы ворошить конфетти.";
      playPopBang();

      if (navigator.vibrate) {
        try { navigator.vibrate([40, 25, 70]); } catch (_) {}
      }

      const nozzleX = CX;
      const nozzleY = cylY - CYL_H * 0.5;

      confetti = Array.from({ length: 130 }, (_, i) => {
        const spread = (Math.random() - 0.5) * 1.45 - Math.PI * 0.5;
        const speed = 5 + Math.random() * 11.5;
        return {
          x: nozzleX + (Math.random() - 0.5) * 32,
          y: nozzleY + (Math.random() - 0.5) * 18,
          vx: Math.cos(spread) * speed,
          vy: Math.sin(spread) * speed - 2.2,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.25,
          w: 5 + Math.random() * 6,
          h: 3 + Math.random() * 4,
          color: COLORS[i % COLORS.length],
          flutter: Math.random() * Math.PI * 2,
          settled: false,
        };
      });

      streamers = Array.from({ length: 10 }, (_, i) => {
        const ang = -2.35 + (i / 9) * 1.55;
        const spd = 6 + Math.random() * 6;
        const pts = Array.from({ length: 14 }, () => ({ x: nozzleX, y: nozzleY }));
        return {
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 2,
          phase: Math.random() * Math.PI * 2,
          color: COLORS[i % COLORS.length],
          pts,
        };
      });
    }

    function resetPopper() {
      popped = false;
      pulling = false;
      pullDist = 0;
      pullVel = 0;
      cylY = CYL_Y;
      cylVy = 0;
      popAngle = 0;
      popVAngle = 0;
      flashAlpha = 0;
      confetti = [];
      streamers = [];
      badgeEl.textContent = "Готова";
      statusEl.textContent = "Потяни нитку снизу вниз — после хлопка можно ворошить конфетти.";
    }

    function drawBackground(now) {
      const bg = ctx.createRadialGradient(CX, 120, 40, CX, H * 0.55, 360);
      bg.addColorStop(0, "#33162b");
      bg.addColorStop(0.55, "#190c1a");
      bg.addColorStop(1, "#09040b");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = "rgba(254, 243, 199, 0.22)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let i = 0; i < garlandBulbs.length; i++) {
        const b = garlandBulbs[i];
        if (i === 0) ctx.moveTo(b.x, b.y);
        else ctx.lineTo(b.x, b.y);
      }
      ctx.stroke();

      for (const b of garlandBulbs) {
        const glow = 0.55 + 0.45 * Math.sin(now * 0.004 + b.phase);
        const rg = ctx.createRadialGradient(b.x, b.y, 1, b.x, b.y, 18);
        rg.addColorStop(0, b.color);
        rg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.globalAlpha = glow * 0.65;
        ctx.fillStyle = rg;
        ctx.beginPath(); ctx.arc(b.x, b.y, 18, 0, Math.PI * 2); ctx.fill();

        ctx.globalAlpha = 0.7 + glow * 0.3;
        ctx.fillStyle = b.color;
        ctx.beginPath(); ctx.arc(b.x, b.y, 4.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    function drawPopper(now) {
      if (popped && cylY - CYL_H * 0.75 > H) return;

      const tension = Math.min(1, pullDist / PULL_THRESHOLD);
      const vib = !popped && pulling ? Math.sin(now * 0.095) * tension * 3.5 : 0;
      const tilt = !popped
        ? Math.sin(now * 0.014) * tension * 0.04
        : popAngle;

      const x = CX + vib * 0.6;
      const y = popped ? cylY : CYL_Y + tension * 8;
      const hw = CYL_W * 0.5;
      const hh = CYL_H * 0.5;

      if (!popped) {
        const bottomAnchorY = y + hh + 3;
        const loopBottomY = y + hh + 56 + pullDist;
        ctx.save();
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 3.2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x - 2, bottomAnchorY);
        ctx.bezierCurveTo(x - 15, bottomAnchorY + 28 + pullDist * 0.35, x - 12, loopBottomY, x, loopBottomY);
        ctx.bezierCurveTo(x + 12, loopBottomY, x + 15, bottomAnchorY + 28 + pullDist * 0.35, x + 2, bottomAnchorY);
        ctx.stroke();

        const pulse = 0.5 + 0.5 * Math.sin(now * 0.008);
        ctx.strokeStyle = `rgba(254, 240, 138, ${pulling ? 0.95 : 0.38 + pulse * 0.42})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(x, loopBottomY - 12, 18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(tilt);

      ctx.fillStyle = "rgba(0,0,0,0.45)";
      ctx.beginPath();
      ctx.roundRect(-hw + 6, -hh + 10, CYL_W, CYL_H + 8, 14);
      ctx.fill();

      const cylGrad = ctx.createLinearGradient(-hw, 0, hw, 0);
      cylGrad.addColorStop(0, "#5c1313");
      cylGrad.addColorStop(0.24, "#dc2626");
      cylGrad.addColorStop(0.55, "#b91c1c");
      cylGrad.addColorStop(0.84, "#7f1d1d");
      cylGrad.addColorStop(1, "#3b0707");
      ctx.fillStyle = cylGrad;
      ctx.beginPath();
      ctx.moveTo(-hw, -hh);
      ctx.lineTo(-hw, hh - 3);
      ctx.quadraticCurveTo(0, hh + 9, hw, hh - 3);
      ctx.lineTo(hw, -hh);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "#166534";
      ctx.lineWidth = 2.2;
      for (let yy = -hh + 24; yy <= hh - 24; yy += 24) {
        ctx.beginPath();
        ctx.moveTo(-hw + 4, yy + 8);
        ctx.lineTo(-hw + 12, yy - 8);
        ctx.stroke();
      }

      ctx.save();
      ctx.translate(5, 0);
      ctx.rotate(-Math.PI * 0.5);
      ctx.font = "900 13px Georgia, 'Times New Roman', serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#14532d";
      ctx.strokeText("ХЛОПУШКА", 0, 0);
      ctx.fillStyle = "#fde047";
      ctx.fillText("ХЛОПУШКА", 0, 0);
      ctx.restore();

      ctx.fillStyle = "#d8bc96";
      ctx.beginPath();
      ctx.ellipse(0, -hh, hw, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = popped ? "#14070e" : "#5c1313";
      ctx.beginPath();
      ctx.ellipse(0, -hh, hw * 0.76, 5.2, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    function updateAndDrawParticles() {
      for (const p of confetti) {
        if (!p.settled) {
          p.vy += 0.22;
          p.vx *= 0.985;
          p.vy *= 0.985;
          p.x += p.vx;
          p.y += p.vy;
          p.flutter += 0.16;
          p.x += Math.sin(p.flutter) * 0.45;
          p.rot += p.vrot;

          if (p.y >= H - 18) {
            p.y = H - 18;
            p.vy = -p.vy * 0.28;
            p.vx *= 0.72;
            if (Math.abs(p.vy) < 0.8) p.settled = true;
          }
          if (p.x < 8) { p.x = 8; p.vx = Math.abs(p.vx) * 0.6; }
          if (p.x > W - 8) { p.x = W - 8; p.vx = -Math.abs(p.vx) * 0.6; }
        } else {
          p.vx *= 0.9;
          p.x += p.vx;
          if (Math.abs(p.vx) > 0.35) p.settled = false;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, 0.45 + 0.55 * Math.abs(Math.cos(p.flutter)));
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w * 0.5, -p.h * 0.5, p.w, p.h);
        ctx.restore();
      }

      for (const s of streamers) {
        s.vy += 0.16;
        s.vx *= 0.98;
        s.vy *= 0.98;
        s.phase += 0.22;

        const head = s.pts[0];
        const nx = Math.max(12, Math.min(W - 12, head.x + s.vx));
        const ny = Math.min(H - 16, head.y + s.vy);
        s.pts.unshift({ x: nx, y: ny });
        s.pts.pop();

        ctx.strokeStyle = s.color;
        ctx.lineWidth = 3.2;
        ctx.lineCap = "round";
        ctx.beginPath();
        for (let i = 0; i < s.pts.length; i++) {
          const pt = s.pts[i];
          const wave = Math.sin(s.phase - i * 0.55) * (i * 0.55);
          if (i === 0) ctx.moveTo(pt.x + wave, pt.y);
          else ctx.lineTo(pt.x + wave, pt.y);
        }
        ctx.stroke();
      }
    }

    function getStagePt(e) {
      const rect = stage.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * W,
        y: ((e.clientY - rect.top) / rect.height) * H,
      };
    }

    stage.addEventListener("pointerdown", (e) => {
      const pt = getStagePt(e);
      ensureAudio();

      if (!popped) {
        const loopY = CYL_Y + CYL_H * 0.5 + 44 + pullDist;
        if (Math.hypot(pt.x - CX, pt.y - loopY) < 62) {
          pulling = true;
          pullVel = 0;
        }
      } else {
        lastSweepPt = pt;
      }
    });

    stage.addEventListener("pointermove", (e) => {
      const pt = getStagePt(e);

      if (!popped && pulling) {
        const originY = CYL_Y + CYL_H * 0.5 + 44;
        pullDist = Math.max(0, Math.min(PULL_THRESHOLD + 12, pt.y - originY));

        const now = performance.now();
        if (navigator.vibrate && now - lastVibrateAt > 90) {
          lastVibrateAt = now;
          try { navigator.vibrate(14); } catch (_) {}
        }

        if (pullDist >= PULL_THRESHOLD) triggerPop();
      } else if (popped && lastSweepPt) {
        const dx = pt.x - lastSweepPt.x;
        const dy = pt.y - lastSweepPt.y;
        for (const p of confetti) {
          const d = Math.hypot(p.x - pt.x, p.y - pt.y);
          if (d < 78) {
            const force = (1 - d / 78) * 0.45;
            p.vx += dx * force;
            p.vy += dy * force - 1.1;
            p.vrot += (dx > 0 ? 1 : -1) * 0.08;
            p.settled = false;
          }
        }
        lastSweepPt = pt;
      }
    });

    const stopPointer = () => {
      lastSweepPt = null;
      if (!popped && pulling) {
        pulling = false;
        if (pullDist > 12) playSpringSound();
        pullVel = -pullDist * 0.22;
      }
    };

    stage.addEventListener("pointerup", stopPointer);
    stage.addEventListener("pointercancel", stopPointer);
    resetBtn.addEventListener("click", resetPopper);

    let rafId = null;
    function loop() {
      syncCanvasSize();
      const now = performance.now();

      if (!popped && !pulling && pullDist > 0) {
        pullVel += -pullDist * 0.18;
        pullVel *= 0.82;
        pullDist += pullVel;
        if (pullDist < 0.5 && Math.abs(pullVel) < 0.4) {
          pullDist = 0;
          pullVel = 0;
        }
      } else if (popped && cylY - CYL_H * 0.75 <= H) {
        cylVy += 0.65;
        cylY += cylVy;
        popAngle += popVAngle;
      }

      drawBackground(now);
      drawPopper(now);
      updateAndDrawParticles();

      if (flashAlpha > 0.01) {
        ctx.fillStyle = `rgba(255, 250, 235, ${flashAlpha})`;
        ctx.fillRect(0, 0, W, H);
        flashAlpha *= 0.82;
      }

      rafId = requestAnimationFrame(loop);
    }
    rafId = requestAnimationFrame(loop);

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