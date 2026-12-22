window.ADVENT_DAY_24 = {
  text: "Новогодняя вафельница",
  icon: `
    <svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="d24Iron" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#475569" />
          <stop offset="55%" stop-color="#1e293b" />
          <stop offset="100%" stop-color="#090d16" />
        </linearGradient>
        <linearGradient id="d24Waffle" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#fde68a" />
          <stop offset="100%" stop-color="#d97706" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="54" r="32" fill="url(#d24Iron)" stroke="#94a3b8" stroke-width="2" />
      <circle cx="60" cy="54" r="24" fill="#111827" />
      <circle cx="60" cy="54" r="16" fill="url(#d24Waffle)" />
      <rect x="44" y="16" width="32" height="10" rx="5" fill="#0f172a" stroke="#64748b" stroke-width="1.5" />
    </svg>
  `,

  renderModal: function (container) {
    const STORAGE_KEY = "advent_day_24_waffles_v1";
    const TARGET_COUNT = 3;

    let savedState = null;
    try {
      const raw = window.localStorage && window.localStorage.getItem(STORAGE_KEY);
      if (raw) savedState = JSON.parse(raw);
    } catch (_) {}

    const initialRolls = (savedState && Array.isArray(savedState.rolls))
      ? savedState.rolls.slice(0, TARGET_COUNT)
      : [];
    let isDone = Boolean(savedState && savedState.done) || initialRolls.length >= TARGET_COUNT;

    container.innerHTML = `
      <style>
        .d24-wrap {
          position: relative;
          width: 100%;
          max-width: 456px;
          max-height: 92dvh;
          overflow-y: auto;
          margin: 0 auto;
          border-radius: 22px;
          background: #140d09;
          border: 1px solid rgba(253, 224, 71, 0.24);
          box-shadow: 0 26px 60px rgba(0, 0, 0, 0.92);
          user-select: none;
          -webkit-user-select: none;
          color: #fef3c7;
        }
        .d24-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 12px 16px 9px;
          background: linear-gradient(180deg, #2b190f 0%, #160d08 100%);
          border-bottom: 1px solid rgba(253, 224, 71, 0.12);
        }
        .d24-title {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 0.84rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #fde68a;
          white-space: nowrap;
        }
        .d24-counter {
          font-size: 0.78rem;
          color: #fcd34d;
          background: rgba(120, 53, 15, 0.45);
          border: 1px solid rgba(251, 191, 36, 0.3);
          border-radius: 999px;
          padding: 3px 10px;
        }
        .d24-stage {
          position: relative;
          width: 100%;
          aspect-ratio: 456 / 418;
          touch-action: none;
          cursor: grab;
        }
        .d24-stage:active {
          cursor: grabbing;
        }
        .d24-canvas {
          width: 100%;
          height: 100%;
          display: block;
        }
        .d24-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 8px;
          padding: 10px 14px;
          background: #120b07;
          border-top: 1px solid rgba(253, 224, 71, 0.14);
        }
        .d24-btn {
          padding: 7px 14px;
          border-radius: 999px;
          border: 1px solid rgba(253, 224, 71, 0.32);
          background: linear-gradient(180deg, #4a2815 0%, #24130a 100%);
          color: #fef3c7;
          font-size: 0.78rem;
          cursor: pointer;
        }
        .d24-btn:disabled {
          opacity: 0.38;
          cursor: default;
        }
        .d24-btn.primary {
          background: linear-gradient(180deg, #d97706 0%, #92400e 100%);
          border-color: rgba(254, 243, 199, 0.55);
          font-weight: 600;
        }
        .d24-desk {
          padding: 10px 16px 14px;
          background: linear-gradient(180deg, #1b100a 0%, #0b0604 100%);
          text-align: center;
        }
        .d24-status {
          font-size: 0.82rem;
          color: #fde68a;
          line-height: 1.4;
        }
      </style>

      <div class="d24-wrap" id="d24Wrap">
        <div class="d24-top">
          <div class="d24-title">Вафельница</div>
          <div class="d24-counter" id="d24Counter">${initialRolls.length} / ${TARGET_COUNT}</div>
        </div> 
        <div class="d24-stage" id="d24Stage">
          <canvas class="d24-canvas" id="d24Canvas"></canvas>
        </div>

        <div class="d24-controls">
          <button type="button" class="d24-btn primary" id="d24PourBtn">Налить половником</button>
          <button type="button" class="d24-btn" id="d24BakeBtn">Печь сторону</button>
          <button type="button" class="d24-btn" id="d24FlipBtn">Перевернуть</button>
          <button type="button" class="d24-btn primary" id="d24PlateBtn" style="display:none">На тарелку</button>
        </div>

        <div class="d24-desk">
          <div class="d24-status" id="d24Status"></div>
        </div>
      </div>
    `;

    const stage = container.querySelector("#d24Stage");
    const canvas = container.querySelector("#d24Canvas");
    const ctx = canvas.getContext("2d");
    const counterEl = container.querySelector("#d24Counter");
    const pourBtn = container.querySelector("#d24PourBtn");
    const bakeBtn = container.querySelector("#d24BakeBtn");
    const flipBtn = container.querySelector("#d24FlipBtn");
    const plateBtn = container.querySelector("#d24PlateBtn");
    const statusEl = container.querySelector("#d24Status");

    const W = 456;
    const H = 418;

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

    // empty -> pouring -> side1_raw -> baking1 -> side1_done -> flipping -> side2_raw -> baking2 -> ready -> dusting -> done
    let step = isDone ? "done" : "empty";
    let side = 1;
    let side1Cook = 0;
    let side2Cook = 0;
    let batterSpread = 0;
    let pourAnim = 0;
    let bakeProgress = 0;
    let flipProgress = 0;
    let rollProgress = 0;
    let burnt = false;
    let sugarAmount = 0;
    let pointerStart = null;
    const sugarDots = []; // { x, y, r, a } внутри трубочки

    const rolls = initialRolls.map((r) => ({
      burnt: Boolean(r && r.burnt),
      sugar: r && typeof r.sugar === "number" ? r.sugar : 1,
    }));

    const steamParticles = Array.from({ length: 20 }, (_, i) => ({
      x: 175 + (i * 21) % 106,
      y: 235,
      r: 6 + (i % 4) * 3.5,
      vy: 0.45 + (i % 3) * 0.25,
      vx: ((i % 5) - 2) * 0.22,
      alpha: 0,
      phase: i * 0.75,
    }));

    let audioCtx = null;
    let sizzleGain = null;

    function ensureAudio() {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      return audioCtx;
    }

    function setSizzle(active) {
      const actx = ensureAudio();
      if (!actx) return;
      if (active && !sizzleGain) {
        const len = actx.sampleRate * 1.2;
        const buf = actx.createBuffer(1, len, actx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * 0.35;
        const src = actx.createBufferSource();
        src.buffer = buf;
        src.loop = true;

        const filter = actx.createBiquadFilter();
        filter.type = "highpass";
        filter.frequency.value = 1800;

        const gain = actx.createGain();
        gain.gain.value = 0.08;

        src.connect(filter);
        filter.connect(gain);
        gain.connect(actx.destination);
        src.start();
        sizzleGain = { src, gain };
      } else if (!active && sizzleGain) {
        try {
          sizzleGain.gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.12);
          setTimeout(() => {
            if (sizzleGain) {
              try { sizzleGain.src.stop(); } catch (_) {}
              sizzleGain = null;
            }
          }, 140);
        } catch (_) {
          sizzleGain = null;
        }
      }
    }

    function playChime(freq = 580) {
      const actx = ensureAudio();
      if (!actx) return;
      const now = actx.currentTime;
      const osc = actx.createOscillator();
      const g = actx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + 0.14);
      g.gain.setValueAtTime(0.12, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(g);
      g.connect(actx.destination);
      osc.start(now);
      osc.stop(now + 0.18);
    }

    function saveProgress() {
      try {
        window.localStorage && window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ done: isDone, rolls })
        );
      } catch (_) {}
    }

    function syncUI() {
      counterEl.textContent = `${rolls.length} / ${TARGET_COUNT}`;
      const isDusting = step === "dusting";
      const isFinished = step === "done";
      pourBtn.style.display = (isDusting || isFinished) ? "none" : "";
      bakeBtn.style.display = (isDusting || isFinished) ? "none" : "";
      flipBtn.style.display = (isDusting || isFinished) ? "none" : "";
      plateBtn.style.display = isDusting ? "" : "none";

      pourBtn.disabled = isDone || step !== "empty";
      bakeBtn.disabled = isDone || (step !== "side1_raw" && step !== "side2_raw");
      bakeBtn.textContent = side === 1 ? "Печь 1-ю сторону" : "Печь 2-ю сторону";
      flipBtn.disabled = isDone || (step !== "side1_done" && step !== "baking1");
      plateBtn.disabled = sugarAmount < 0.25;

      if (isDone) {
        statusEl.textContent = "Готово! Все трубочки на тарелке в сахарной пудре.";
      } else if (step === "empty") {
        statusEl.textContent = "Нажми «Налить половником», чтобы залить первую сторону.";
      } else if (step === "pouring") {
        statusEl.textContent = "Тесто растекается по форме…";
      } else if (step === "side1_raw") {
        statusEl.textContent = "1-я сторона залита. Нажми «Печь 1-ю сторону».";
      } else if (step === "baking1") {
        const pct = Math.round(bakeProgress * 100);
        statusEl.textContent = `Печётся 1-я сторона… ${pct}% — нажми «Перевернуть» на золотистой корочке!`;
      } else if (step === "side1_done") {
        statusEl.textContent = "1-я сторона готова! Переверни вафлю, чтобы пропечь вторую.";
      } else if (step === "flipping") {
        statusEl.textContent = "Переворачиваем…";
      } else if (step === "side2_raw") {
        statusEl.textContent = "2-я сторона сверху. Нажми «Печь 2-ю сторону».";
      } else if (step === "baking2") {
        const pct = Math.round(bakeProgress * 100);
        statusEl.textContent = `Допекается 2-я сторона… ${pct}%`;
      } else if (step === "ready") {
        statusEl.textContent = burnt
          ? "Подгорела, но свайпни по диагонали, чтобы свернуть."
          : "Обе стороны готовы! Свайпни по диагонали, чтобы свернуть трубочку.";
      } else if (step === "dusting") {
        const pct = Math.min(100, Math.round(sugarAmount * 100));
        statusEl.textContent = `Посыпь трубочку сахарной пудрой: ${pct}% — затем «На тарелку».`;
      }
    }

    function sprinkleAt(x, y) {
      if (step !== "dusting") return;
      const cx = 228;
      const cy = 212;
      const angle = -0.42;
      const scale = 1.25;

      const dx = x - cx;
      const dy = y - cy;
      const cos = Math.cos(-angle);
      const sin = Math.sin(-angle);
      const lx = (dx * cos - dy * sin) / scale;
      const ly = (dx * sin + dy * cos) / scale;

      const halfW = 74;
      const halfH = 16;
      if (Math.abs(lx) > halfW + 14 || Math.abs(ly) > halfH + 14) return;

      let added = 0;
      for (let i = 0; i < 12; i++) {
        const px = Math.max(-halfW, Math.min(halfW, lx + (Math.random() - 0.5) * 30));
        const py = Math.max(-halfH, Math.min(halfH, ly + (Math.random() - 0.5) * 18));
        sugarDots.push({
          x: px,
          y: py,
          r: 0.9 + Math.random() * 1.4,
          a: 0.65 + Math.random() * 0.35,
        });
        added++;
      }
      if (sugarDots.length > 520) sugarDots.splice(0, sugarDots.length - 520);
      sugarAmount = Math.min(1, sugarAmount + added * 0.008);
      syncUI();
    }

    function startPour() {
      if (isDone || step !== "empty") return;
      side = 1;
      side1Cook = 0;
      side2Cook = 0;
      batterSpread = 0;
      pourAnim = 0;
      burnt = false;
      bakeProgress = 0;
      sugarAmount = 0;
      sugarDots.length = 0;
      step = "pouring";
      playChime(390);
      syncUI();
    }

    function startBake() {
      if (isDone || (step !== "side1_raw" && step !== "side2_raw")) return;
      bakeProgress = 0;
      step = side === 1 ? "baking1" : "baking2";
      setSizzle(true);
      syncUI();
    }

    function startFlip() {
      if (isDone) return;
      if (step === "baking1") {
        setSizzle(false);
        side1Cook = Math.min(1.15, Math.max(0.55, bakeProgress));
        if (bakeProgress > 0.96) burnt = true;
      } else if (step !== "side1_done") {
        return;
      }
      flipProgress = 0;
      step = "flipping";
      playChime(520);
      syncUI();
    }

    function enterDusting() {
      rollProgress = 1;
      batterSpread = 0;
      sugarAmount = 0;
      sugarDots.length = 0;
      step = "dusting";
      playChime(660);
      syncUI();
    }

    function finishToPlate() {
      if (step !== "dusting") return;
      rolls.push({ burnt, sugar: Math.min(1, Math.max(0.25, sugarAmount)) });
      playChime(780);
      sugarDots.length = 0;
      if (rolls.length >= TARGET_COUNT) {
        isDone = true;
        step = "done";
      } else {
        step = "empty";
        side = 1;
        side1Cook = 0;
        side2Cook = 0;
        batterSpread = 0;
        bakeProgress = 0;
        burnt = false;
      }
      saveProgress();
      syncUI();
    }

    function drawWaffleSquares(cx, cy, r, dark = true, heatGlow = 0, cellSize = 9) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();

      if (heatGlow > 0.01) {
        const hg = ctx.createRadialGradient(cx, cy, r * 0.15, cx, cy, r);
        hg.addColorStop(0, `rgba(251, 146, 60, ${0.24 * heatGlow})`);
        hg.addColorStop(0.7, `rgba(234, 88, 12, ${0.1 * heatGlow})`);
        hg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = hg;
        ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      }

      for (let x = cx - r; x <= cx + r; x += cellSize) {
        for (let y = cy - r; y <= cy + r; y += cellSize) {
          const dx = x + cellSize * 0.5 - cx;
          const dy = y + cellSize * 0.5 - cy;
          if (dx * dx + dy * dy > r * r) continue;
          ctx.fillStyle = dark ? "rgba(255, 255, 255, 0.035)" : "rgba(254, 249, 195, 0.14)";
          ctx.fillRect(x + 1.2, y + 1.2, cellSize - 2.4, cellSize - 2.4);
          ctx.strokeStyle = dark ? "rgba(2, 6, 14, 0.85)" : "rgba(120, 53, 15, 0.42)";
          ctx.lineWidth = 1;
          ctx.strokeRect(x + 0.5, y + 0.5, cellSize - 1, cellSize - 1);
        }
      }

      const innerShadow = ctx.createRadialGradient(cx, cy, r * 0.65, cx, cy, r);
      innerShadow.addColorStop(0, "rgba(0,0,0,0)");
      innerShadow.addColorStop(1, "rgba(2, 6, 14, 0.65)");
      ctx.fillStyle = innerShadow;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      ctx.restore();
    }

    function drawWaferTube(
      x,
      y,
      length,
      thickness,
      angle,
      burntFlag,
      sugarLevel,
      seedOffset = 0,
      dots = null,
      showHole = true
    ) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);

      const hw = length * 0.5;
      const hh = thickness * 0.5;

      ctx.fillStyle = "rgba(0,0,0,0.34)";
      ctx.beginPath();
      ctx.roundRect(-hw + 2, -hh + 5, length, thickness, hh);
      ctx.fill();

      const grad = ctx.createLinearGradient(0, -hh, 0, hh);
      if (burntFlag) {
        grad.addColorStop(0, "#78350f");
        grad.addColorStop(0.5, "#3b1506");
        grad.addColorStop(1, "#170702");
      } else {
        grad.addColorStop(0, "#fde68a");
        grad.addColorStop(0.45, "#d97706");
        grad.addColorStop(1, "#78350f");
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(-hw, -hh, length, thickness, hh);
      ctx.fill();

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(-hw, -hh, length, thickness, hh);
      ctx.clip();
      const stepPx = 7;
      ctx.strokeStyle = burntFlag ? "rgba(20, 8, 2, 0.55)" : "rgba(120, 53, 15, 0.35)";
      ctx.lineWidth = 0.8;
      for (let gx = -hw; gx <= hw; gx += stepPx) {
        ctx.beginPath();
        ctx.moveTo(gx, -hh);
        ctx.lineTo(gx, hh);
        ctx.stroke();
      }
      for (let gy = -hh; gy <= hh; gy += stepPx) {
        ctx.beginPath();
        ctx.moveTo(-hw, gy);
        ctx.lineTo(hw, gy);
        ctx.stroke();
      }

      if (dots && dots.length) {
        for (const d of dots) {
          ctx.fillStyle = `rgba(255, 255, 255, ${d.a})`;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (sugarLevel > 0.05) {
        const count = Math.round(55 * sugarLevel);
        for (let i = 0; i < count; i++) {
          const px = (((i * 37 + seedOffset * 91) % 1000) / 1000 - 0.5) * (length - 14);
          const py = (((i * 73 + seedOffset * 47) % 1000) / 1000 - 0.5) * (thickness - 6);
          const pr = 0.8 + (i % 3) * 0.55;
          ctx.fillStyle = `rgba(255, 255, 255, ${0.55 + 0.35 * sugarLevel})`;
          ctx.beginPath();
          ctx.arc(px, py, pr, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

      if (showHole) {
        ctx.fillStyle = "#451a03";
        ctx.beginPath();
        ctx.ellipse(hw - 2, 0, hh * 0.42, hh * 0.82, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.strokeStyle = "rgba(254, 243, 199, 0.7)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(-hw, -hh, length, thickness, hh);
      ctx.stroke();

      ctx.restore();
    }

    function drawCenterPlateWithRolls() {
      const cx = W * 0.5;
      const cy = H * 0.5;

      ctx.fillStyle = "rgba(0,0,0,0.45)";
      ctx.beginPath();
      ctx.arc(cx + 4, cy + 10, 128, 0, Math.PI * 2);
      ctx.fill();

      const plateGrad = ctx.createRadialGradient(cx - 35, cy - 35, 16, cx, cy, 126);
      plateGrad.addColorStop(0, "#ffffff");
      plateGrad.addColorStop(0.75, "#e2e8f0");
      plateGrad.addColorStop(1, "#94a3b8");
      ctx.fillStyle = plateGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 126, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.beginPath();
      ctx.arc(cx, cy, 94, 0, Math.PI * 2);
      ctx.fill();

      const count = Math.max(rolls.length, TARGET_COUNT);
      const offsets = [
        { x: -24, y: -28, rot: -0.35 },
        { x: 24, y: -4, rot: 0.28 },
        { x: -16, y: 28, rot: -0.22 },
      ];
      for (let i = 0; i < Math.min(TARGET_COUNT, count); i++) {
        const rl = rolls[i] || { burnt: false, sugar: 1 };
        const off = offsets[i];
        drawWaferTube(cx + off.x, cy + off.y, 116, 26, off.rot, rl.burnt, rl.sugar, i + 1, null, true);
      }
    }

    function drawKitchenTopDown(now) {
      const wood = ctx.createRadialGradient(380, 70, 20, 228, 210, 390);
      wood.addColorStop(0, "#5c3318");
      wood.addColorStop(0.55, "#3a1e0e");
      wood.addColorStop(1, "#1e0f07");
      ctx.fillStyle = wood;
      ctx.fillRect(0, 0, W, H);

      const lamp = ctx.createRadialGradient(405, 52, 6, 405, 52, 130);
      lamp.addColorStop(0, "rgba(254, 240, 138, 0.35)");
      lamp.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = lamp;
      ctx.beginPath();
      ctx.arc(405, 52, 130, 0, Math.PI * 2);
      ctx.fill();

      if (step === "done") {
        drawCenterPlateWithRolls();
        return;
      }

      if (step !== "dusting") {
        ctx.fillStyle = "rgba(0,0,0,0.35)";
        ctx.beginPath();
        ctx.arc(54, 232, 40, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#cbd5e1";
        ctx.beginPath();
        ctx.arc(52, 228, 38, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fde68a";
        ctx.beginPath();
        ctx.arc(52, 228, 29, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "rgba(0,0,0,0.35)";
      ctx.beginPath();
      ctx.arc(402, 242, 46, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath();
      ctx.arc(400, 238, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.78)";
      ctx.beginPath();
      ctx.arc(400, 238, 33, 0, Math.PI * 2);
      ctx.fill();

      for (let i = 0; i < Math.min(TARGET_COUNT, rolls.length); i++) {
        const rl = rolls[i];
        drawWaferTube(388 + (i % 2) * 18, 223 + i * 14, 44, 11, -0.42 + i * 0.12, rl.burnt, rl.sugar, i + 10, null, true);
      }

      if (step === "pouring") {
        const px = 228 + Math.sin(now * 0.01) * 5;
        const py = 220 + pourAnim * 6;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(0.55);
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-104, 12);
        ctx.stroke();
        ctx.fillStyle = "#cbd5e1";
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fef08a";
        ctx.beginPath();
        ctx.arc(0, 0, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    function drawWaffleMakerNoLid(now) {
      if (step === "done") return;

      const cx = 228;
      const baseY = 224;
      const r = 92;

      if (step === "dusting") {
        ctx.save();
        ctx.translate(cx, 212);
        ctx.scale(1.25, 1.25);
        drawWaferTube(0, 0, 152, 34, -0.42, burnt, sugarAmount, 99, sugarDots, true);
        ctx.restore();
        return;
      }

      const isBaking = step === "baking1" || step === "baking2";
      const heatGlow = isBaking ? 0.55 + 0.45 * Math.sin(now * 0.008) : 0.14;

      const shadow = ctx.createRadialGradient(cx + 8, baseY + 16, r * 0.45, cx + 8, baseY + 16, r + 26);
      shadow.addColorStop(0, "rgba(0,0,0,0.58)");
      shadow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = shadow;
      ctx.beginPath();
      ctx.arc(cx + 8, baseY + 16, r + 26, 0, Math.PI * 2);
      ctx.fill();

      const rimGrad = ctx.createRadialGradient(cx - 30, baseY - 30, 18, cx, baseY, r + 16);
      rimGrad.addColorStop(0, "#64748b");
      rimGrad.addColorStop(0.5, "#1e293b");
      rimGrad.addColorStop(1, "#060910");
      ctx.fillStyle = rimGrad;
      ctx.beginPath();
      ctx.arc(cx, baseY, r + 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(226, 232, 240, 0.48)";
      ctx.lineWidth = 1.8;
      ctx.stroke();

      const plateGrad = ctx.createRadialGradient(cx - 14, baseY - 14, 12, cx, baseY, r);
      plateGrad.addColorStop(0, "#252f3d");
      plateGrad.addColorStop(0.75, "#141a23");
      plateGrad.addColorStop(1, "#080c13");
      ctx.fillStyle = plateGrad;
      ctx.beginPath();
      ctx.arc(cx, baseY, r, 0, Math.PI * 2);
      ctx.fill();
      drawWaffleSquares(cx, baseY, r, true, heatGlow, 9);

      if (batterSpread > 0.02 && step !== "ready") {
        const flipScaleX = step === "flipping"
          ? Math.max(0.08, Math.abs(Math.cos(flipProgress * Math.PI)))
          : 1;
        const showingSecondSide = step === "flipping" ? flipProgress >= 0.5 : side === 2;
        const cook = showingSecondSide
          ? (step === "baking2" ? bakeProgress : side2Cook)
          : (step === "baking1" ? bakeProgress : side1Cook);

        ctx.save();
        ctx.translate(cx, baseY);
        ctx.scale(flipScaleX, 1);

        const br = 22 + batterSpread * (r - 24);
        let c0 = "#fef9c3";
        let c1 = "#fde047";
        if (cook > 0.05) {
          if (burnt || cook > 0.96) {
            c0 = "#78350f";
            c1 = "#290f04";
          } else if (cook > 0.52) {
            c0 = "#fde68a";
            c1 = "#b45309";
          }
        }
        const g = ctx.createRadialGradient(-6, -6, 6, 0, 0, br);
        g.addColorStop(0, c0);
        g.addColorStop(1, c1);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, br, 0, Math.PI * 2);
        ctx.fill();
        drawWaffleSquares(0, 0, br, false, 0, 8);
        ctx.restore();
      }

      if (step === "ready") {
        const p = Math.max(0, Math.min(1, rollProgress));
        const len = (r - 12) * 2 - p * 36;
        const thick = (r - 12) * 2 - p * ((r - 12) * 2 - 34);
        drawWaferTube(cx, baseY, len, thick, -0.42 * p, burnt, 0, 7, null, p >= 0.85);
      }

      const lampColor = isBaking
        ? (bakeProgress > 0.92 ? "#ef4444" : "#f59e0b")
        : "#22c55e";
      const glow = ctx.createRadialGradient(cx + 58, baseY + r - 3, 1, cx + 58, baseY + r - 3, 14);
      glow.addColorStop(0, lampColor);
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx + 58, baseY + r - 3, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = lampColor;
      ctx.beginPath();
      ctx.arc(cx + 58, baseY + r - 3, 4.5, 0, Math.PI * 2);
      ctx.fill();

      if (isBaking) {
        for (const p of steamParticles) {
          ctx.fillStyle = `rgba(254, 249, 195, ${p.alpha * 0.35})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (isBaking) {
        const bw = 210;
        const bx = W * 0.5 - bw / 2;
        const by = 14;
        ctx.fillStyle = "rgba(15, 23, 42, 0.82)";
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, 12, 6);
        ctx.fill();
        const barCol = bakeProgress > 0.96 ? "#ef4444" : bakeProgress >= 0.55 ? "#22c55e" : "#f59e0b";
        ctx.fillStyle = barCol;
        ctx.beginPath();
        ctx.roundRect(bx, by, bw * Math.min(1, bakeProgress), 12, 6);
        ctx.fill();
      }

      ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
      ctx.beginPath();
      ctx.roundRect(cx - 46, baseY + r + 22, 92, 22, 11);
      ctx.fill();
      ctx.fillStyle = "#fde68a";
      ctx.font = "600 11px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`Сторона ${side} из 2`, cx, baseY + r + 33);

      if (step === "ready" && rollProgress < 0.25) {
        const pulse = 0.55 + 0.45 * Math.sin(now * 0.008);
        ctx.strokeStyle = `rgba(253, 224, 71, ${pulse})`;
        ctx.lineWidth = 3;
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.moveTo(cx - 54, baseY - 42);
        ctx.lineTo(cx + 54, baseY + 42);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }

    function updateAndDraw() {
      syncCanvasSize();
      const now = performance.now();

      if (step === "pouring") {
        pourAnim = Math.min(1, pourAnim + 0.026);
        batterSpread = Math.min(1, pourAnim * 1.15);
        if (pourAnim >= 1) {
          step = "side1_raw";
          syncUI();
        }
      } else if (step === "baking1") {
        bakeProgress += 0.0046;
        for (const p of steamParticles) {
          p.y -= p.vy;
          p.x += p.vx + Math.sin(now * 0.004 + p.phase) * 0.35;
          p.alpha = Math.max(0, 1 - (235 - p.y) / 105);
          if (p.y < 130) { p.y = 235; p.x = 175 + Math.random() * 106; }
        }
        if (bakeProgress >= 0.85) {
          setSizzle(false);
          side1Cook = bakeProgress;
          step = "side1_done";
          playChime(620);
        }
        syncUI();
      } else if (step === "flipping") {
        flipProgress += 0.038;
        if (flipProgress >= 1) {
          flipProgress = 1;
          side = 2;
          bakeProgress = 0;
          step = "side2_raw";
          syncUI();
        }
      } else if (step === "baking2") {
        bakeProgress += 0.0048;
        for (const p of steamParticles) {
          p.y -= p.vy;
          p.x += p.vx + Math.sin(now * 0.004 + p.phase) * 0.35;
          p.alpha = Math.max(0, 1 - (235 - p.y) / 105);
          if (p.y < 130) { p.y = 235; p.x = 175 + Math.random() * 106; }
        }
        if (bakeProgress >= 0.82) {
          setSizzle(false);
          side2Cook = bakeProgress;
          burnt = bakeProgress > 1.02 || side1Cook > 1.02;
          step = "ready";
          rollProgress = 0;
          playChime(burnt ? 220 : 690);
        }
        syncUI();
      }

      drawKitchenTopDown(now);
      drawWaffleMakerNoLid(now);
    }

    pourBtn.addEventListener("click", startPour);
    bakeBtn.addEventListener("click", startBake);
    flipBtn.addEventListener("click", startFlip);
    plateBtn.addEventListener("click", finishToPlate);

    stage.addEventListener("pointerdown", (e) => {
      if (isDone) return;
      const rect = stage.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * W;
      const y = ((e.clientY - rect.top) / rect.height) * H;
      pointerStart = { x, y };
      if (step === "dusting") {
        sprinkleAt(x, y);
      }
    });

    stage.addEventListener("pointermove", (e) => {
      if (!pointerStart || isDone) return;
      const rect = stage.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * W;
      const y = ((e.clientY - rect.top) / rect.height) * H;
      const dx = x - pointerStart.x;
      const dy = y - pointerStart.y;

      if (step === "dusting") {
        if (Math.hypot(dx, dy) > 8) {
          sprinkleAt(x, y);
          pointerStart = { x, y };
        }
      } else if (step === "side1_done" && Math.abs(dx) > 36) {
        pointerStart = null;
        startFlip();
      } else if (step === "ready" && Math.hypot(dx, dy) > 18) {
        rollProgress = Math.min(1, rollProgress + 0.12);
        batterSpread = Math.max(0, 1 - rollProgress * 1.2);
        pointerStart = { x, y };
        if (rollProgress >= 1) {
          pointerStart = null;
          enterDusting();
        }
      }
    });

    const clearPointer = () => { pointerStart = null; };
    stage.addEventListener("pointerup", clearPointer);
    stage.addEventListener("pointercancel", clearPointer);

    syncUI();

    let rafId = null;
    function loop() {
      updateAndDraw();
      rafId = requestAnimationFrame(loop);
    }
    rafId = requestAnimationFrame(loop);

    const observer = new MutationObserver(() => {
      if (!container.isConnected) {
        if (rafId) cancelAnimationFrame(rafId);
        setSizzle(false);
        if (audioCtx) { audioCtx.close().catch(() => {}); audioCtx = null; }
        observer.disconnect();
      }
    });
    if (container.parentElement) {
      observer.observe(container.parentElement, { childList: true });
    }
  }
};