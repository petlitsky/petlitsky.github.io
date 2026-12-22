window.ADVENT_DAY_23 = {
  text: "Замерзающий мыльный пузырь",
  icon: `
    <svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="d23SnowBg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#132238" />
          <stop offset="100%" stop-color="#3a5573" />
        </linearGradient>
        <radialGradient id="d23Bubble" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.92" />
          <stop offset="45%" stop-color="#67e8f9" stop-opacity="0.52" />
          <stop offset="80%" stop-color="#f472b6" stop-opacity="0.38" />
          <stop offset="100%" stop-color="#bae6fd" stop-opacity="0.85" />
        </radialGradient>
      </defs>
      <rect x="8" y="8" width="104" height="80" rx="14" fill="url(#d23SnowBg)" />
      <circle cx="66" cy="48" r="24" fill="url(#d23Bubble)" stroke="#e0f2fe" stroke-width="1.8" />
      <path d="M66 24 L64 38 L71 46 L59 56 L68 66 L65 72" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" />
    </svg>
  `,

  renderModal: function (container) {
    const STORAGE_KEY = "advent_day_23_frozen_bubbles_v1";
    const W = 456;
    const H = 376;
    const NOZZLE_X = 126;
    const NOZZLE_Y = 148;

    let savedCount = 0;
    try {
      const raw = window.localStorage && window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        savedCount = Number(parsed && parsed.shattered) || 0;
      }
    } catch (_) {}

    container.innerHTML = `
      <style>
        .d23-wrap {
          width: 100%;
          max-width: 456px;
          margin: 0 auto;
          border-radius: 22px;
          overflow: hidden;
          background: #0b1422;
          border: 1px solid rgba(148, 163, 184, 0.32);
          box-shadow: 0 24px 58px rgba(0, 0, 0, 0.75);
          user-select: none;
          -webkit-user-select: none;
        }
        .d23-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 11px 15px;
          background: linear-gradient(180deg, #17263b 0%, #0d1726 100%);
          color: #e2e8f0;
          font-size: 0.84rem;
          border-bottom: 1px solid rgba(148, 163, 184, 0.22);
        }
        .d23-title {
          font-family: Georgia, "Times New Roman", serif;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #e0f2fe;
          font-size: 0.82rem;
          font-weight: 600;
        }
        .d23-counter {
          font-size: 0.76rem;
          color: #bae6fd;
          background: rgba(56, 189, 248, 0.14);
          border: 1px solid rgba(125, 211, 252, 0.32);
          padding: 3px 10px;
          border-radius: 999px;
          font-weight: 600;
        }
        .d23-stage {
          position: relative;
          width: 100%;
          aspect-ratio: 456 / 376;
          touch-action: none;
          cursor: pointer;
        }
        .d23-canvas {
          width: 100%;
          height: 100%;
          display: block;
        }
        .d23-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 8px;
          padding: 10px 14px;
          background: #0d1726;
          border-top: 1px solid rgba(148, 163, 184, 0.2);
        }
        .d23-btn {
          padding: 7px 14px;
          border-radius: 999px;
          border: 1px solid rgba(148, 163, 184, 0.35);
          background: linear-gradient(180deg, #1f334d 0%, #111d2e 100%);
          color: #f1f5f9;
          font-size: 0.78rem;
          cursor: pointer;
        }
        .d23-btn.active {
          background: linear-gradient(180deg, #0284c7 0%, #0369a1 100%);
          border-color: #7dd3fc;
          color: #ffffff;
          font-weight: 600;
        }
        .d23-status {
          padding: 9px 16px 13px;
          text-align: center;
          font-size: 0.82rem;
          color: #cbd5e1;
          background: #09111d;
        }
      </style>

      <div class="d23-wrap">
        <div class="d23-top">
          <div class="d23-title">День 23 · Морозный пузырь</div>
          <div class="d23-counter" id="d23Counter">Разбито: ${savedCount}</div>
        </div>

        <div class="d23-stage" id="d23Stage">
          <canvas class="d23-canvas" id="d23Canvas"></canvas>
        </div>

        <div class="d23-controls">
          <button type="button" class="d23-btn" id="d23MicBtn">Микрофон: выкл</button>
          <button type="button" class="d23-btn" id="d23SoundBtn">Звук: вкл</button>
        </div>

        <div class="d23-status" id="d23Status">
          Включи микрофон и подуй, чтобы надуть пузырь
        </div>
      </div>
    `;

    const stage = container.querySelector("#d23Stage");
    const canvas = container.querySelector("#d23Canvas");
    const ctx = canvas.getContext("2d");
    const micBtn = container.querySelector("#d23MicBtn");
    const soundBtn = container.querySelector("#d23SoundBtn");
    const statusEl = container.querySelector("#d23Status");
    const counterEl = container.querySelector("#d23Counter");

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

    function getSnowSurfaceY(x) {
      const t = Math.max(0, Math.min(1, x / W));
      const inv = 1 - t;
      return inv * inv * (H * 0.72) + 2 * inv * t * (H * 0.62) + t * t * (H * 0.78);
    }

    let audioCtx = null;
    let soundEnabled = true;
    let crackTimer = 0;

    function ensureAudio() {
      if (!soundEnabled) return null;
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        audioCtx = new AC();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    }

    function playCrystalCrack(intensity = 1) {
      const ac = ensureAudio();
      if (!ac) return;
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = "triangle";
      const baseFreq = 2600 + Math.random() * 2400;
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.48, now + 0.045);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.045 * intensity, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.055);

      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.06);
    }

    function playShatterChime() {
      const ac = ensureAudio();
      if (!ac) return;
      const notes = [1760, 2217, 2637, 3322, 4186];
      notes.forEach((freq, idx) => {
        const now = ac.currentTime + idx * 0.028;
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq * (0.97 + Math.random() * 0.06), now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.055 / (idx * 0.35 + 1), now + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.0006, now + 0.34);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(now);
        osc.stop(now + 0.36);
      });
    }

    let micStream = null;
    let micAnalyser = null;
    let micData = null;
    let micActive = false;

    async function toggleMic() {
      if (micActive) {
        micActive = false;
        if (micStream) {
          micStream.getTracks().forEach((t) => t.stop());
          micStream = null;
        }
        micAnalyser = null;
        micBtn.classList.remove("active");
        micBtn.textContent = "Микрофон: выкл";
        statusEl.textContent = "Микрофон выключен — включи, чтобы надуть пузырь";
        return;
      }
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          statusEl.textContent = "Микрофон недоступен в этом браузере";
          return;
        }
        const ac = ensureAudio();
        micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const src = ac.createMediaStreamSource(micStream);
        micAnalyser = ac.createAnalyser();
        micAnalyser.fftSize = 256;
        micData = new Uint8Array(micAnalyser.frequencyBinCount);
        src.connect(micAnalyser);
        micActive = true;
        micBtn.classList.add("active");
        micBtn.textContent = "Микрофон: вкл";
        statusEl.textContent = "Дуй в микрофон, чтобы выдуть пузырь";
      } catch (_) {
        statusEl.textContent = "Нет доступа к микрофону";
      }
    }

    function getMicBlowStrength() {
      if (!micActive || !micAnalyser || !micData) return 0;
      micAnalyser.getByteFrequencyData(micData);
      let sum = 0;
      for (let i = 1; i < 64; i++) sum += micData[i];
      const avg = sum / 20;
      const threshold = 80;
      return avg > threshold ? Math.min(1, (avg - threshold) / 65) : 0;
    }

    function createFrostBranches(count = 12) {
      const branches = [];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const segs = [];
        let curAng = angle;
        let curDist = 0.08;
        for (let s = 0; s < 7; s++) {
          curAng += (Math.random() - 0.5) * 0.42;
          curDist += 0.12 + Math.random() * 0.04;
          segs.push({
            ang: curAng,
            dist: Math.min(1, curDist),
            subAng: (Math.random() < 0.5 ? -1 : 1) * (0.45 + Math.random() * 0.35),
            subLen: 0.08 + Math.random() * 0.08,
          });
        }
        branches.push(segs);
      }
      return branches;
    }

    const snowDots = Array.from({ length: 48 }, (_, i) => ({
      x: (i * 53) % W,
      y: (i * 37) % H,
      r: 1.0 + (i % 3) * 0.75,
      spd: 0.28 + (i % 3) * 0.16,
      drift: (i % 7) * 0.35,
    }));

    let bubble = null;
    const shards = [];

    function spawnBubble() {
      const r = 12;
      bubble = {
        phase: "inflating",
        x: NOZZLE_X + r + 3,
        y: NOZZLE_Y,
        vx: 0,
        vy: 0,
        r,
        freeze: 0,
        springOffset: 0,
        springVel: 0,
        squash: 0,
        branches: createFrostBranches(12),
        phaseShift: Math.random() * Math.PI * 2,
      };
    }

    function releaseBubble() {
      if (!bubble || bubble.phase !== "inflating") return;
      bubble.phase = "falling";
      bubble.vx = 1.25;
      bubble.vy = 0.65;
      statusEl.textContent = "Пузырь падает на нижний сугроб...";
    }

    function shatterBubble() {
      if (!bubble || bubble.phase !== "frozen") return;
      const cx = bubble.x;
      const cy = bubble.y;
      const r = bubble.r;
      for (let i = 0; i < 44; i++) {
        const ang = Math.random() * Math.PI * 2;
        const dist = Math.random() * r * 0.9;
        const spd = 1.4 + Math.random() * 4.2;
        shards.push({
          x: cx + Math.cos(ang) * dist,
          y: cy + Math.sin(ang) * dist,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 1.8,
          size: 3 + Math.random() * 6.5,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.28,
          alpha: 1,
        });
      }
      bubble = null;
      savedCount += 1;
      counterEl.textContent = `Разбито: ${savedCount}`;
      try {
        window.localStorage && window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ shattered: savedCount }));
      } catch (_) {}
      playShatterChime();
      statusEl.textContent = "Хрустальный звон! Подуй в микрофон для нового пузыря";
    }

    function drawDarkSnowBackground(now) {
      const snowBg = ctx.createLinearGradient(0, 0, 0, H);
      snowBg.addColorStop(0, "#122036");
      snowBg.addColorStop(0.55, "#233954");
      snowBg.addColorStop(1, "#355070");
      ctx.fillStyle = snowBg;
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = "rgba(30, 50, 76, 0.78)";
      ctx.beginPath();
      ctx.moveTo(0, H * 0.34);
      ctx.quadraticCurveTo(W * 0.32, H * 0.22, W * 0.68, H * 0.36);
      ctx.quadraticCurveTo(W * 0.88, H * 0.44, W, H * 0.3);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "rgba(18, 32, 52, 0.85)";
      ctx.beginPath();
      ctx.moveTo(0, H * 0.72);
      ctx.quadraticCurveTo(W * 0.5, H * 0.62, W, H * 0.78);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "rgba(226, 240, 255, 0.55)";
      for (const f of snowDots) {
        f.x += 0.25 + Math.sin(now * 0.002 + f.drift) * 0.22;
        f.y += f.spd;
        if (f.x > W + 6) f.x = -6;
        if (f.y > H + 6) {
          f.y = -6;
          f.x = Math.random() * W;
        }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function drawFixedNozzle() {
      ctx.save();
      ctx.translate(NOZZLE_X, NOZZLE_Y);

      ctx.fillStyle = "rgba(4, 10, 20, 0.45)";
      ctx.fillRect(-NOZZLE_X, 3, NOZZLE_X, 8);

      const pipeGrad = ctx.createLinearGradient(0, -6, 0, 6);
      pipeGrad.addColorStop(0, "#475569");
      pipeGrad.addColorStop(0.5, "#94a3b8");
      pipeGrad.addColorStop(1, "#1e293b");
      ctx.fillStyle = pipeGrad;
      ctx.fillRect(-NOZZLE_X, -5, NOZZLE_X - 4, 10);

      ctx.fillStyle = "#38bdf8";
      ctx.beginPath();
      ctx.roundRect(-9, -6.5, 9, 13, 3);
      ctx.fill();

      ctx.restore();
    }

    function drawBubble(b, now) {
      const { x, y, r, freeze, squash, branches, phaseShift } = b;
      const sx = 1 + squash * 0.16;
      const sy = 1 - squash * 0.14;

      ctx.save();
      ctx.translate(x, y);
      ctx.scale(sx, sy);

      const irid = ctx.createRadialGradient(-r * 0.32, -r * 0.35, r * 0.08, 0, 0, r);
      const shift = Math.sin(now * 0.002 + phaseShift);
      irid.addColorStop(0, "rgba(255,255,255,0.88)");
      irid.addColorStop(0.32, freeze > 0.6 ? "rgba(224,242,254,0.85)" : "rgba(56,189,248,0.38)");
      irid.addColorStop(0.68, freeze > 0.6 ? "rgba(240,249,255,0.92)" : `rgba(${shift > 0 ? "236,72,153" : "14,165,233"},0.34)`);
      irid.addColorStop(1, "rgba(186,230,253,0.85)");

      ctx.fillStyle = irid;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = freeze > 0.5 ? "#e0f2fe" : "#7dd3fc";
      ctx.lineWidth = 2;
      ctx.stroke();

      if (freeze > 0.01) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(0, 0, r - 1, 0, Math.PI * 2);
        ctx.clip();

        ctx.strokeStyle = `rgba(255, 255, 255, ${0.4 + freeze * 0.6})`;
        ctx.lineWidth = 1.6;
        for (const segs of branches) {
          let px = 0;
          let py = 0;
          for (const seg of segs) {
            if (seg.dist > freeze) break;
            const nx = Math.cos(seg.ang) * seg.dist * r;
            const ny = Math.sin(seg.ang) * seg.dist * r;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(nx, ny);
            ctx.stroke();

            const sxBranch = nx + Math.cos(seg.ang + seg.subAng) * seg.subLen * r;
            const syBranch = ny + Math.sin(seg.ang + seg.subAng) * seg.subLen * r;
            ctx.beginPath();
            ctx.moveTo(nx, ny);
            ctx.lineTo(sxBranch, syBranch);
            ctx.stroke();

            px = nx;
            py = ny;
          }
        }
        ctx.restore();
      }

      ctx.strokeStyle = "rgba(255,255,255,0.9)";
      ctx.lineWidth = 2.8;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.76, -Math.PI * 0.85, -Math.PI * 0.52);
      ctx.stroke();

      ctx.restore();
    }

    function updateAndDraw() {
      syncCanvasSize();
      const now = performance.now();

      const micStrength = getMicBlowStrength();
      const blowing = micActive && micStrength > 0.05;
      const blowRate = micStrength * 0.65;

      if (blowing) {
        if (!bubble || bubble.phase === "frozen") {
          spawnBubble();
        }
        if (bubble && bubble.phase === "inflating") {
          bubble.r = Math.min(58, bubble.r + blowRate);
          bubble.x = NOZZLE_X + bubble.r + 3;
          statusEl.textContent = "Надувается от дыхания... остановись, чтобы отпустить";
          if (bubble.r >= 58) releaseBubble();
        }
      } else if (bubble && bubble.phase === "inflating") {
        releaseBubble();
      }

      if (bubble) {
        if (bubble.phase === "falling") {
          bubble.vy += 0.11;
          bubble.vx *= 0.994;
          bubble.x = Math.min(W - bubble.r - 18, bubble.x + bubble.vx + Math.sin(now * 0.005) * 0.35);
          bubble.y += bubble.vy;

          const surfY = getSnowSurfaceY(bubble.x);
          if (bubble.y + bubble.r >= surfY) {
            bubble.y = surfY - bubble.r;
            bubble.springVel = -bubble.vy * 0.42;
            bubble.squash = 1;
            bubble.phase = "freezing";
            statusEl.textContent = "Пружинит на сугробе и замерзает...";
          }
        } else if (bubble.phase === "freezing" || bubble.phase === "frozen") {
          const surfY = getSnowSurfaceY(bubble.x);
          const restY = surfY - bubble.r;
          bubble.springVel = (bubble.springVel - 0.085 * bubble.springOffset) * 0.88;
          bubble.springOffset += bubble.springVel;
          bubble.y = restY + bubble.springOffset;
          bubble.squash *= 0.86;

          if (bubble.phase === "freezing") {
            bubble.freeze = Math.min(1, bubble.freeze + 0.0085);
            crackTimer += 1;
            if (crackTimer % 14 === 0 && bubble.freeze < 0.98) {
              playCrystalCrack(0.75);
            }
            if (bubble.freeze >= 1) {
              bubble.phase = "frozen";
              statusEl.textContent = "Пузырь замёрз! Тапни по нему, чтобы разбить";
            }
          }
        }
      }

      drawDarkSnowBackground(now);
      drawFixedNozzle();
      if (bubble) drawBubble(bubble, now);

      for (let i = shards.length - 1; i >= 0; i--) {
        const s = shards[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.16;
        s.rot += s.vRot;
        s.alpha -= 0.022;
        if (s.alpha <= 0) {
          shards.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rot);
        ctx.fillStyle = "#e0f2fe";
        ctx.strokeStyle = "#7dd3fc";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, -s.size);
        ctx.lineTo(s.size * 0.75, s.size * 0.5);
        ctx.lineTo(-s.size * 0.75, s.size * 0.3);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }

    stage.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      ensureAudio();
      const rect = stage.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * W;
      const y = ((e.clientY - rect.top) / rect.height) * H;

      if (bubble && bubble.phase === "frozen" && Math.hypot(x - bubble.x, y - bubble.y) <= bubble.r + 14) {
        shatterBubble();
      }
    });

    micBtn.addEventListener("click", toggleMic);
    soundBtn.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      soundBtn.classList.toggle("active", soundEnabled);
      soundBtn.textContent = soundEnabled ? "Звук: вкл" : "Звук: выкл";
    });
    soundBtn.classList.add("active");

    let rafId = null;
    function loop() {
      updateAndDraw();
      rafId = requestAnimationFrame(loop);
    }
    rafId = requestAnimationFrame(loop);

    const observer = new MutationObserver(() => {
      if (!container.isConnected) {
        if (rafId) cancelAnimationFrame(rafId);
        if (micStream) micStream.getTracks().forEach((t) => t.stop());
        observer.disconnect();
      }
    });
    if (container.parentElement) {
      observer.observe(container.parentElement, { childList: true });
    }
  }
};