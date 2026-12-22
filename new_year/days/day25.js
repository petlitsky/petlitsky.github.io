window.ADVENT_DAY_25 = {
  text: "Винтажный калейдоскоп",
  icon: `
    <svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="d25Brass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fde68a" />
          <stop offset="50%" stop-color="#b45309" />
          <stop offset="100%" stop-color="#451a03" />
        </linearGradient>
        <radialGradient id="d25Lens" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#38bdf8" />
          <stop offset="55%" stop-color="#1d4ed8" />
          <stop offset="100%" stop-color="#070d1f" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="48" r="38" fill="url(#d25Brass)" stroke="#fef3c7" stroke-width="1.5" />
      <circle cx="60" cy="48" r="31" fill="#1e1b18" />
      <circle cx="60" cy="48" r="27" fill="url(#d25Lens)" />
      <polygon points="60,24 67,41 85,41 70,52 76,70 60,59 44,70 50,52 35,41 53,41" fill="#e0f2fe" opacity="0.88" />
      <circle cx="60" cy="48" r="6" fill="#fde68a" />
    </svg>
  `,

  renderModal: function (container) {
    const SECTORS = 6;
    const CHAMBER_RADIUS = 132;

    container.innerHTML = `
      <style>
        .d25-wrap {
          position: relative;
          width: 100%;
          max-width: 456px;
          max-height: 92dvh;
          overflow-y: auto;
          margin: 0 auto;
          border-radius: 22px;
          background: #120d09;
          border: 1px solid rgba(251, 191, 36, 0.34);
          box-shadow: 0 26px 60px rgba(0, 0, 0, 0.92);
          user-select: none;
          -webkit-user-select: none;
          color: #fef3c7;
        }
        .d25-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 12px 16px 9px;
          background: linear-gradient(180deg, #2b1b0f 0%, #160e08 100%);
          border-bottom: 1px solid rgba(251, 191, 36, 0.16);
        }
        .d25-title {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 0.84rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #fde68a;
          white-space: nowrap;
        }
        .d25-stage {
          position: relative;
          width: 100%;
          aspect-ratio: 456 / 438;
          touch-action: none;
          cursor: grab;
        }
        .d25-stage:active {
          cursor: grabbing;
        }
        .d25-canvas {
          width: 100%;
          height: 100%;
          display: block;
        }
        .d25-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 8px;
          padding: 10px 14px;
          background: #110b07;
          border-top: 1px solid rgba(251, 191, 36, 0.16);
        }
        .d25-btn {
          padding: 7px 14px;
          border-radius: 999px;
          border: 1px solid rgba(253, 224, 71, 0.34);
          background: linear-gradient(180deg, #4a2d14 0%, #241409 100%);
          color: #fef3c7;
          font-size: 0.78rem;
          cursor: pointer;
        }
        .d25-desk {
          padding: 10px 16px 14px;
          background: linear-gradient(180deg, #1b110a 0%, #0b0604 100%);
          text-align: center;
        }
        .d25-status {
          font-size: 0.82rem;
          color: #fde68a;
          line-height: 1.4;
        }
      </style>

      <div class="d25-wrap" id="d25Wrap">
        <div class="d25-top">
          <div class="d25-title">Калейдоскоп</div>
        </div>

        <div class="d25-stage" id="d25Stage">
          <canvas class="d25-canvas" id="d25Canvas"></canvas>
        </div>

        <div class="d25-controls">
          <button type="button" class="d25-btn" id="d25ShakeBtn">Встряхнуть</button>
          <button type="button" class="d25-btn" id="d25GyroBtn">Гироскоп</button>
        </div>

        <div class="d25-desk">
          <div class="d25-status" id="d25Status">Крути ребристое кольцо или наклоняй устройство — осколки сложатся в снежинку.</div>
        </div>
      </div>
    `;

    const stage = container.querySelector("#d25Stage");
    const canvas = container.querySelector("#d25Canvas");
    const ctx = canvas.getContext("2d");
    const shakeBtn = container.querySelector("#d25ShakeBtn");
    const gyroBtn = container.querySelector("#d25GyroBtn");
    const statusEl = container.querySelector("#d25Status");

    const W = 456;
    const H = 438;
    const CX = W * 0.5;
    const CY = H * 0.5;

    const mandalaCanvas = document.createElement("canvas");
    mandalaCanvas.width = 512;
    mandalaCanvas.height = 512;
    const mctx = mandalaCanvas.getContext("2d");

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

    const PALETTE = [
      "#38bdf8", "#60a5fa", "#818cf8", "#f472b6",
      "#fbbf24", "#34d399", "#e0f2fe", "#c084fc",
    ];

    const pieces = Array.from({ length: 44 }, (_, i) => {
      const kindRoll = i % 10;
      const kind = kindRoll < 4 ? "glass" : kindRoll < 6 ? "pearl" : kindRoll < 8 ? "crystal" : "spark";
      const angle = (i * 2.39996) % (Math.PI * 2);
      const dist = 10 + Math.sqrt((i + 0.5) / 44) * (CHAMBER_RADIUS * 0.68);
      return {
        kind,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
        vx: 0,
        vy: 0,
        rot: Math.random() * Math.PI * 2,
        vrot: 0,
        size: kind === "spark" ? 2.2 + Math.random() * 1.8
          : kind === "pearl" ? 4.2 + Math.random() * 2.6
          : kind === "crystal" ? 6 + Math.random() * 5
          : 7.5 + Math.random() * 7.5,
        color: PALETTE[i % PALETTE.length],
        sides: 3 + (i % 3),
        seed: i * 17 + 3,
      };
    });

    let ringAngle = 0;
    let ringVel = 0;
    let gyroEnabled = false;
    let gyroAccelX = 0;
    let gyroAccelY = 0;
    let pointerAngle = null;
    let lastClinkTime = 0;

    let audioCtx = null;
    function ensureAudio() {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      return audioCtx;
    }

    function playGlassClink(intensity = 0.5) {
      const nowMs = performance.now();
      if (nowMs - lastClinkTime < 55) return;
      lastClinkTime = nowMs;

      const actx = ensureAudio();
      if (!actx) return;

      const now = actx.currentTime;
      const baseFreq = 1900 + Math.random() * 2400;
      const osc = actx.createOscillator();
      const gain = actx.createGain();
      const filter = actx.createBiquadFilter();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * (0.94 + Math.random() * 0.12), now + 0.07);

      filter.type = "bandpass";
      filter.frequency.value = baseFreq * 1.15;
      filter.Q.value = 9;

      const vol = Math.min(0.06, Math.max(0.008, intensity * 0.04));
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(actx.destination);
      osc.start(now);
      osc.stop(now + 0.09);
    }

    function impulsePieces(strength = 2.6) {
      for (const p of pieces) {
        const ang = Math.random() * Math.PI * 2;
        const spd = strength * (0.45 + Math.random() * 0.9);
        p.vx += Math.cos(ang) * spd;
        p.vy += Math.sin(ang) * spd;
        p.vrot += (Math.random() - 0.5) * 0.12;
      }
      playGlassClink(Math.min(1, strength / 3));
    }

    function drawPiece(targetCtx, p) {
      targetCtx.save();
      targetCtx.translate(p.x, p.y);
      targetCtx.rotate(p.rot);

      if (p.kind === "pearl") {
        const g = targetCtx.createRadialGradient(-p.size * 0.35, -p.size * 0.35, 0.5, 0, 0, p.size);
        g.addColorStop(0, "#ffffff");
        g.addColorStop(0.55, p.color);
        g.addColorStop(1, "#0f172a");
        targetCtx.fillStyle = g;
        targetCtx.beginPath();
        targetCtx.arc(0, 0, p.size, 0, Math.PI * 2);
        targetCtx.fill();
      } else if (p.kind === "spark") {
        targetCtx.fillStyle = "#f8fafc";
        targetCtx.beginPath();
        targetCtx.moveTo(0, -p.size * 1.4);
        targetCtx.lineTo(p.size * 0.45, 0);
        targetCtx.lineTo(0, p.size * 1.4);
        targetCtx.lineTo(-p.size * 0.45, 0);
        targetCtx.closePath();
        targetCtx.fill();
      } else if (p.kind === "crystal") {
        targetCtx.strokeStyle = "rgba(224, 242, 254, 0.92)";
        targetCtx.lineWidth = 1.25;
        for (let k = 0; k < 3; k++) {
          targetCtx.save();
          targetCtx.rotate((k * Math.PI) / 3);
          targetCtx.beginPath();
          targetCtx.moveTo(-p.size, 0);
          targetCtx.lineTo(p.size, 0);
          targetCtx.stroke();
          targetCtx.restore();
        }
        targetCtx.fillStyle = "rgba(186, 230, 253, 0.35)";
        targetCtx.beginPath();
        targetCtx.arc(0, 0, p.size * 0.32, 0, Math.PI * 2);
        targetCtx.fill();
      } else {
        const r = p.size;
        targetCtx.beginPath();
        for (let s = 0; s < p.sides; s++) {
          const a = (s / p.sides) * Math.PI * 2 + (p.seed % 7) * 0.1;
          const rad = r * (s === 0 ? 1.12 : 0.86);
          const px = Math.cos(a) * rad;
          const py = Math.sin(a) * rad;
          if (s === 0) targetCtx.moveTo(px, py);
          else targetCtx.lineTo(px, py);
        }
        targetCtx.closePath();

        const g = targetCtx.createLinearGradient(-r, -r, r, r);
        g.addColorStop(0, "rgba(255, 255, 255, 0.72)");
        g.addColorStop(0.35, p.color);
        g.addColorStop(1, "rgba(7, 13, 31, 0.72)");
        targetCtx.fillStyle = g;
        targetCtx.fill();

        targetCtx.strokeStyle = "rgba(255, 255, 255, 0.45)";
        targetCtx.lineWidth = 0.9;
        targetCtx.stroke();
      }

      targetCtx.restore();
    }

    function renderMandalaBuffer() {
      const size = mandalaCanvas.width;
      const rad = size * 0.5;
      const scale = rad / CHAMBER_RADIUS;

      mctx.clearRect(0, 0, size, size);
      mctx.save();
      mctx.translate(rad, rad);

      const bg = mctx.createRadialGradient(0, 0, 8, 0, 0, rad);
      bg.addColorStop(0, "#0c1c42");
      bg.addColorStop(0.65, "#071029");
      bg.addColorStop(1, "#030714");
      mctx.fillStyle = bg;
      mctx.beginPath();
      mctx.arc(0, 0, rad, 0, Math.PI * 2);
      mctx.fill();

      mctx.save();
      mctx.beginPath();
      mctx.arc(0, 0, rad, 0, Math.PI * 2);
      mctx.clip();
      mctx.scale(scale, scale);

      const sectorAngle = (Math.PI * 2) / SECTORS;
      for (let i = 0; i < SECTORS; i++) {
        mctx.save();
        mctx.rotate(i * sectorAngle + ringAngle);
        if (i % 2 === 1) mctx.scale(1, -1);

        mctx.beginPath();
        mctx.moveTo(0, 0);
        mctx.arc(0, 0, CHAMBER_RADIUS * 1.18, -sectorAngle * 0.54, sectorAngle * 0.54);
        mctx.closePath();
        mctx.clip();

        for (const p of pieces) {
          drawPiece(mctx, p);
        }

        mctx.strokeStyle = "rgba(224, 242, 254, 0.16)";
        mctx.lineWidth = 1;
        mctx.beginPath();
        mctx.moveTo(0, 0);
        mctx.lineTo(CHAMBER_RADIUS * 1.15, 0);
        mctx.stroke();

        mctx.restore();
      }
      mctx.restore();

      const vignette = mctx.createRadialGradient(0, 0, rad * 0.55, 0, 0, rad);
      vignette.addColorStop(0, "rgba(0,0,0,0)");
      vignette.addColorStop(1, "rgba(2, 6, 23, 0.55)");
      mctx.fillStyle = vignette;
      mctx.beginPath();
      mctx.arc(0, 0, rad, 0, Math.PI * 2);
      mctx.fill();

      mctx.restore();
    }

    function drawVintageEyepiece() {
      const wood = ctx.createRadialGradient(CX, CY, 90, CX, CY, 310);
      wood.addColorStop(0, "#2a190f");
      wood.addColorStop(0.65, "#190f09");
      wood.addColorStop(1, "#090503");
      ctx.fillStyle = wood;
      ctx.fillRect(0, 0, W, H);

      const outerR = 192;
      const bodyGrad = ctx.createRadialGradient(CX - 55, CY - 55, 40, CX, CY, outerR);
      bodyGrad.addColorStop(0, "#5c3a21");
      bodyGrad.addColorStop(0.55, "#2b190d");
      bodyGrad.addColorStop(1, "#0d0704");
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.arc(CX, CY, outerR, 0, Math.PI * 2);
      ctx.fill();

      const ringR = 172;
      ctx.save();
      ctx.translate(CX, CY);
      ctx.rotate(ringAngle * 0.65);

      const brassGrad = ctx.createRadialGradient(-30, -30, 120, 0, 0, ringR + 18);
      brassGrad.addColorStop(0, "#78350f");
      brassGrad.addColorStop(0.5, "#f59e0b");
      brassGrad.addColorStop(0.85, "#fef3c7");
      brassGrad.addColorStop(1, "#92400e");
      ctx.strokeStyle = brassGrad;
      ctx.lineWidth = 22;
      ctx.beginPath();
      ctx.arc(0, 0, ringR, 0, Math.PI * 2);
      ctx.stroke();

      const ribs = 48;
      for (let i = 0; i < ribs; i++) {
        const a = (i / ribs) * Math.PI * 2;
        ctx.strokeStyle = i % 2 === 0 ? "rgba(69, 26, 3, 0.55)" : "rgba(254, 243, 199, 0.32)";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * (ringR - 10), Math.sin(a) * (ringR - 10));
        ctx.lineTo(Math.cos(a) * (ringR + 10), Math.sin(a) * (ringR + 10));
        ctx.stroke();
      }
      ctx.restore();

      ctx.strokeStyle = "#1c1917";
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.arc(CX, CY, CHAMBER_RADIUS + 14, 0, Math.PI * 2);
      ctx.stroke();

      ctx.save();
      ctx.beginPath();
      ctx.arc(CX, CY, CHAMBER_RADIUS + 6, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(
        mandalaCanvas,
        CX - (CHAMBER_RADIUS + 8),
        CY - (CHAMBER_RADIUS + 8),
        (CHAMBER_RADIUS + 8) * 2,
        (CHAMBER_RADIUS + 8) * 2
      );

      const glare = ctx.createLinearGradient(CX - 110, CY - 120, CX + 90, CY + 110);
      glare.addColorStop(0, "rgba(255, 255, 255, 0.14)");
      glare.addColorStop(0.35, "rgba(255, 255, 255, 0.02)");
      glare.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = glare;
      ctx.fillRect(CX - CHAMBER_RADIUS - 10, CY - CHAMBER_RADIUS - 10, (CHAMBER_RADIUS + 10) * 2, (CHAMBER_RADIUS + 10) * 2);
      ctx.restore();

      ctx.strokeStyle = "rgba(253, 230, 138, 0.72)";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(CX, CY, CHAMBER_RADIUS + 6, 0, Math.PI * 2);
      ctx.stroke();
    }

    function updatePhysics() {
      ringAngle += ringVel;
      ringVel *= 0.92;
      if (Math.abs(ringVel) < 0.0001) ringVel = 0;

      const gravX = gyroEnabled ? gyroAccelX * 0.08 : -Math.sin(ringVel * 26) * 0.06;
      const gravY = gyroEnabled ? gyroAccelY * 0.08 : 0;

      let totalSpeed = 0;
      for (const p of pieces) {
        p.vx = (p.vx + gravX) * 0.955;
        p.vy = (p.vy + gravY) * 0.955;
        if (Math.hypot(p.vx, p.vy) < 0.015) {
          p.vx = 0;
          p.vy = 0;
        }
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        p.vrot *= 0.95;
        if (Math.abs(p.vrot) < 0.0005) p.vrot = 0;

        const maxR = CHAMBER_RADIUS * 0.86 - p.size * 0.45;
        const dist = Math.hypot(p.x, p.y);
        if (dist > maxR) {
          const nx = p.x / (dist || 1);
          const ny = p.y / (dist || 1);
          p.x = nx * maxR;
          p.y = ny * maxR;
          const dot = p.vx * nx + p.vy * ny;
          if (dot > 0) {
            p.vx -= 1.65 * dot * nx;
            p.vy -= 1.65 * dot * ny;
            p.vrot += (Math.random() - 0.5) * 0.05;
            if (Math.abs(dot) > 0.65) playGlassClink(Math.abs(dot) / 3);
          }
        }
        totalSpeed += Math.hypot(p.vx, p.vy);
      }

      if (totalSpeed > 32) {
        playGlassClink(Math.min(1, totalSpeed / 120));
      }
    }

    function handleDeviceOrientation(e) {
      if (!gyroEnabled) return;
      const gamma = typeof e.gamma === "number" ? e.gamma : 0;
      const beta = typeof e.beta === "number" ? e.beta : 0;
      gyroAccelX = Math.max(-1, Math.min(1, gamma / 35));
      gyroAccelY = Math.max(-1, Math.min(1, (beta - 45) / 35));
      ringVel += gyroAccelX * 0.0012;
    }

    async function toggleGyro() {
      if (gyroEnabled) {
        gyroEnabled = false;
        gyroBtn.textContent = "Гироскоп";
        statusEl.textContent = "Гироскоп выключен. Крути кольцо пальцем.";
        return;
      }
      try {
        const DevOri = window.DeviceOrientationEvent;
        if (DevOri && typeof DevOri.requestPermission === "function") {
          const res = await DevOri.requestPermission();
          if (res !== "granted") {
            statusEl.textContent = "Доступ к гироскопу не выдан.";
            return;
          }
        }
        gyroEnabled = true;
        gyroBtn.textContent = "Гироскоп: вкл";
        statusEl.textContent = "Наклоняй устройство — стекляшки пересыпаются.";
      } catch (_) {
        statusEl.textContent = "Гироскоп недоступен на этом устройстве.";
      }
    }

    stage.addEventListener("pointerdown", (e) => {
      const rect = stage.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * W - CX;
      const y = ((e.clientY - rect.top) / rect.height) * H - CY;
      pointerAngle = Math.atan2(y, x);
      ensureAudio();
    });

    stage.addEventListener("pointermove", (e) => {
      if (pointerAngle === null) return;
      const rect = stage.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * W - CX;
      const y = ((e.clientY - rect.top) / rect.height) * H - CY;
      const nextAngle = Math.atan2(y, x);
      let delta = nextAngle - pointerAngle;
      if (delta > Math.PI) delta -= Math.PI * 2;
      if (delta < -Math.PI) delta += Math.PI * 2;
      pointerAngle = nextAngle;

      ringAngle += delta;
      ringVel = delta * 0.45;
      impulsePieces(Math.min(3.2, Math.abs(delta) * 14));
    });

    const stopDrag = () => { pointerAngle = null; };
    stage.addEventListener("pointerup", stopDrag);
    stage.addEventListener("pointercancel", stopDrag);

    shakeBtn.addEventListener("click", () => {
      ensureAudio();
      ringVel += (Math.random() > 0.5 ? 1 : -1) * 0.08;
      impulsePieces(4.2);
      statusEl.textContent = "Осколки пересыпались в новый узор.";
    });

    gyroBtn.addEventListener("click", toggleGyro);
    window.addEventListener("deviceorientation", handleDeviceOrientation);

    let rafId = null;
    function loop() {
      syncCanvasSize();
      updatePhysics();
      renderMandalaBuffer();
      drawVintageEyepiece();
      rafId = requestAnimationFrame(loop);
    }
    rafId = requestAnimationFrame(loop);

    const observer = new MutationObserver(() => {
      if (!container.isConnected) {
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener("deviceorientation", handleDeviceOrientation);
        if (audioCtx) {
          audioCtx.close().catch(() => {});
          audioCtx = null;
        }
        observer.disconnect();
      }
    });
    if (container.parentElement) {
      observer.observe(container.parentElement, { childList: true });
    }
  }
};