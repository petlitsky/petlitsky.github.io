window.ADVENT_DAY_26 = {
  text: "Упаковка подарка другу",
  icon: `
    <svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="d26Box" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#15803d" />
          <stop offset="100%" stop-color="#052e16" />
        </linearGradient>
        <linearGradient id="d26Ribbon" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#fde68a" />
          <stop offset="100%" stop-color="#b45309" />
        </linearGradient>
      </defs>
      <rect x="28" y="34" width="64" height="44" rx="7" fill="url(#d26Box)" stroke="#86efac" stroke-width="1.5" />
      <rect x="54" y="34" width="12" height="44" fill="url(#d26Ribbon)" />
      <rect x="24" y="27" width="72" height="12" rx="4" fill="#166534" stroke="#fde68a" stroke-width="1.2" />
      <circle cx="60" cy="27" r="7" fill="#be123c" stroke="#fecdd3" stroke-width="1.5" />
    </svg>
  `,

  renderModal: function (container) {
    const STORAGE_KEY = "advent_day_26_gift_v7";

    let saved = null;
    try {
      const raw = window.localStorage && window.localStorage.getItem(STORAGE_KEY);
      if (raw) saved = JSON.parse(raw);
    } catch (_) {}

    const initiallyDone = Boolean(saved && saved.done);

    container.innerHTML = `
      <style>
        .d26-wrap {
          position: relative;
          width: 100%;
          max-width: 456px;
          margin: 0 auto;
          border-radius: 22px;
          background: #130c08;
          border: 1px solid rgba(251, 191, 36, 0.28);
          box-shadow: 0 26px 60px rgba(0, 0, 0, 0.92);
          user-select: none;
          -webkit-user-select: none;
          color: #fef3c7;
          overflow: hidden;
        }
        .d26-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 10px 16px 8px;
          background: linear-gradient(180deg, #2b190f 0%, #160d08 100%);
          border-bottom: 1px solid rgba(251, 191, 36, 0.14);
        }
        .d26-title {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 0.84rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #fde68a;
          white-space: nowrap;
        }
        .d26-step-pill {
          font-size: 0.75rem;
          color: #fde68a;
          background: rgba(120, 53, 15, 0.45);
          border: 1px solid rgba(251, 191, 36, 0.3);
          border-radius: 999px;
          padding: 3px 10px;
        }
        .d26-papers {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 7px 12px;
          background: #180f0a;
          border-bottom: 1px solid rgba(251, 191, 36, 0.1);
        }
        .d26-paper-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 10px;
          border-radius: 999px;
          border: 1px solid rgba(253, 224, 71, 0.25);
          background: #23140c;
          color: #fef3c7;
          font-size: 0.74rem;
          cursor: pointer;
        }
        .d26-paper-chip.active {
          border-color: #fde68a;
          background: linear-gradient(180deg, #92400e 0%, #451a03 100%);
          font-weight: 600;
        }
        .d26-paper-chip:disabled {
          opacity: 0.42;
          cursor: not-allowed;
        }
        .d26-swatch {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.55);
        }
        .d26-stage {
          position: relative;
          width: 100%;
          aspect-ratio: 456 / 396;
          touch-action: none;
          cursor: grab;
        }
        .d26-stage:active {
          cursor: grabbing;
        }
        .d26-canvas {
          width: 100%;
          height: 100%;
          display: block;
        }
        .d26-tag-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 8px 14px;
          background: #110b07;
          border-top: 1px solid rgba(251, 191, 36, 0.12);
        }
        .d26-input {
          flex: 1;
          max-width: 240px;
          padding: 6px 12px;
          border-radius: 999px;
          border: 1px solid rgba(253, 224, 71, 0.32);
          background: #23140c;
          color: #fef3c7;
          font-size: 0.78rem;
          outline: none;
        }
        .d26-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 8px;
          padding: 8px 14px;
          background: #110b07;
          border-top: 1px solid rgba(251, 191, 36, 0.14);
        }
        .d26-btn {
          padding: 7px 14px;
          border-radius: 999px;
          border: 1px solid rgba(253, 224, 71, 0.32);
          background: linear-gradient(180deg, #4a2815 0%, #24130a 100%);
          color: #fef3c7;
          font-size: 0.78rem;
          cursor: pointer;
        }
        .d26-btn.primary {
          background: linear-gradient(180deg, #d97706 0%, #92400e 100%);
          border-color: rgba(254, 243, 199, 0.55);
          font-weight: 600;
        }
        .d26-desk {
          padding: 8px 16px 12px;
          background: linear-gradient(180deg, #1b100a 0%, #0b0604 100%);
          text-align: center;
        }
        .d26-status {
          font-size: 0.82rem;
          color: #fde68a;
          line-height: 1.35;
        }
      </style>

      <div class="d26-wrap" id="d26Wrap">
        <div class="d26-top">
          <div class="d26-title">Подарок другу</div>
          <div class="d26-step-pill" id="d26StepPill">Шаг 1 / 3</div>
        </div>

        <div class="d26-papers" id="d26Papers">
          <button type="button" class="d26-paper-chip active" data-paper="kraft">
            <span class="d26-swatch" style="background:#b47b44"></span>Крафт
          </button>
          <button type="button" class="d26-paper-chip" data-paper="tartan">
            <span class="d26-swatch" style="background:#14532d"></span>Клетка
          </button>
          <button type="button" class="d26-paper-chip" data-paper="deer">
            <span class="d26-swatch" style="background:#d97706"></span>Олени
          </button>
        </div>

        <div class="d26-stage" id="d26Stage">
          <canvas class="d26-canvas" id="d26Canvas"></canvas>
        </div>

        <div class="d26-tag-row" id="d26TagRow" style="display:none">
          <input type="text" class="d26-input" id="d26TagInput" maxlength="24" placeholder="Имя или фраза для друга" />
          <button type="button" class="d26-btn primary" id="d26AttachTagBtn">Привязать бирку</button>
        </div>

        <div class="d26-controls" id="d26Controls">
          <button type="button" class="d26-btn" id="d26ResetBtn">Заново</button>
        </div>

        <div class="d26-desk">
          <div class="d26-status" id="d26Status"></div>
        </div>
      </div>
    `;

    const stage = container.querySelector("#d26Stage");
    const canvas = container.querySelector("#d26Canvas");
    const ctx = canvas.getContext("2d");
    const stepPill = container.querySelector("#d26StepPill");
    const paperChips = Array.from(container.querySelectorAll(".d26-paper-chip"));
    const tagRow = container.querySelector("#d26TagRow");
    const tagInput = container.querySelector("#d26TagInput");
    const attachTagBtn = container.querySelector("#d26AttachTagBtn");
    const controlsEl = container.querySelector("#d26Controls");
    const resetBtn = container.querySelector("#d26ResetBtn");
    const statusEl = container.querySelector("#d26Status");

    const W = 456;
    const H = 396;
    const BOX_X = 138;
    const BOX_Y = 92;
    const BOX_W = 180;
    const BOX_H = 166;
    const CX = BOX_X + BOX_W * 0.5;
    const CY = BOX_Y + BOX_H * 0.5;

    const TAPE_TARGETS = [
      { x: CX, y: BOX_Y + 4, rot: 0 },
      { x: CX, y: BOX_Y + BOX_H - 4, rot: 0 },
      { x: BOX_X + BOX_W - 4, y: CY, rot: Math.PI * 0.5 },
    ];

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

    let phase = initiallyDone ? "done" : "paper";
    let paperStyle = (saved && saved.paperStyle) || "kraft";
    let folds = initiallyDone
      ? { left: 1, right: 1, top: 1, bottom: 1 }
      : { left: 0, right: 0, top: 0, bottom: 0 };
    let activeFold = null;

    let taped = initiallyDone ? [true, true, true] : [false, false, false];
    let draggingTape = null;

    let ribbonH = initiallyDone ? 1 : 0;
    let ribbonV = initiallyDone ? 1 : 0;
    let bowLeft = initiallyDone ? 1 : 0;
    let bowRight = initiallyDone ? 1 : 0;
    let bowKnot = initiallyDone ? 1 : 0;
    let activeBowPart = null;
    let lastPt = null;

    let tagText = (saved && saved.tagText) || "Для друга";
    let tagAttached = initiallyDone;
    tagInput.value = tagText;

    let audioCtx = null;
    function ensureAudio() {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      return audioCtx;
    }

    function playPaperRustle() {
      const actx = ensureAudio();
      if (!actx) return;
      const len = Math.floor(actx.sampleRate * 0.12);
      const buf = actx.createBuffer(1, len, actx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI);
      const src = actx.createBufferSource();
      src.buffer = buf;
      const filter = actx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 1400;
      filter.Q.value = 1.3;
      const gain = actx.createGain();
      gain.gain.value = 0.14;
      src.connect(filter); filter.connect(gain); gain.connect(actx.destination);
      src.start();
    }

    function playTapeRip() {
      const actx = ensureAudio();
      if (!actx) return;
      const len = Math.floor(actx.sampleRate * 0.085);
      const buf = actx.createBuffer(1, len, actx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const teeth = Math.sin(i * 0.5) > 0 ? 1 : 0.2;
        data[i] = (Math.random() * 2 - 1) * teeth * (1 - i / len);
      }
      const src = actx.createBufferSource();
      src.buffer = buf;
      const hp = actx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 2500;
      const gain = actx.createGain();
      gain.gain.value = 0.2;
      src.connect(hp); hp.connect(gain); gain.connect(actx.destination);
      src.start();
    }

    function saveState() {
      try {
        window.localStorage && window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ done: phase === "done", paperStyle, tagText })
        );
      } catch (_) {}
    }

    function isPaperLocked() {
      if (phase !== "paper") return true;
      return folds.left > 0.01 || folds.right > 0.01 || folds.top > 0.01 || folds.bottom > 0.01;
    }

    function syncUI() {
      const isDone = phase === "done";
      const locked = isPaperLocked();
      for (const chip of paperChips) {
        chip.classList.toggle("active", chip.dataset.paper === paperStyle);
        chip.disabled = locked;
      }

      const num = phase === "paper" ? 1 : phase === "tape" ? 2 : 3;
      stepPill.textContent = isDone ? "Готово" : `Шаг ${num} / 3`;

      tagRow.style.display = (!isDone && phase === "ribbon" && ribbonH >= 1 && ribbonV >= 1) ? "flex" : "none";
      controlsEl.style.display = isDone ? "none" : "flex";

      if (phase === "paper") {
        statusEl.textContent = locked
          ? "Бумага зафиксирована — дотяни все края к центру коробки."
          : "Выбери бумагу и тяни края (слева, справа, сверху, снизу) к центру коробки.";
      } else if (phase === "tape") {
        const c = taped.filter(Boolean).length;
        statusEl.textContent = `Перетащи скотч с диспенсера на 3 стыка коробки (${c}/3).`;
      } else if (phase === "ribbon") {
        if (ribbonH < 1 || ribbonV < 1) {
          statusEl.textContent = "Проведи поперёк и вдоль коробки, чтобы натянуть ленту.";
        } else if (bowLeft < 1 || bowRight < 1) {
          statusEl.textContent = "Потяни левую и правую петли наружу, чтобы раскрыть бант.";
        } else if (bowKnot < 1) {
          statusEl.textContent = "Потяни центр узла вверх, чтобы затянуть бант.";
        } else {
          statusEl.textContent = "Подпиши бирку для друга и нажми «Привязать бирку».";
        }
      } else {
        statusEl.textContent = `Готово: подарок для «${tagText || "друга"}» упакован.`;
      }
    }

    function drawDeerMotif(targetCtx, x, y, s = 1) {
      targetCtx.save();
      targetCtx.translate(x, y);
      targetCtx.scale(s, s);
      targetCtx.strokeStyle = "rgba(254, 243, 199, 0.45)";
      targetCtx.fillStyle = "rgba(254, 243, 199, 0.36)";
      targetCtx.lineWidth = 1.4;
      targetCtx.beginPath();
      targetCtx.ellipse(0, 6, 8, 4.5, 0, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.beginPath();
      targetCtx.moveTo(5, 4); targetCtx.lineTo(8, -4);
      targetCtx.stroke();
      targetCtx.beginPath();
      targetCtx.arc(9, -6, 2.8, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.beginPath();
      targetCtx.moveTo(8, -8); targetCtx.lineTo(6, -14); targetCtx.lineTo(3, -16);
      targetCtx.moveTo(6, -14); targetCtx.lineTo(9, -17);
      targetCtx.moveTo(10, -8); targetCtx.lineTo(13, -14); targetCtx.lineTo(16, -16);
      targetCtx.stroke();
      targetCtx.beginPath();
      targetCtx.moveTo(-4, 9); targetCtx.lineTo(-5, 15);
      targetCtx.moveTo(3, 9); targetCtx.lineTo(4, 15);
      targetCtx.stroke();
      targetCtx.restore();
    }

    function drawPaperClipped(targetCtx, x, y, w, h, style) {
      targetCtx.save();
      targetCtx.beginPath();
      targetCtx.rect(x, y, w, h);
      targetCtx.clip();

      if (style === "tartan") {
        targetCtx.fillStyle = "#14532d";
        targetCtx.fillRect(x, y, w, h);
        targetCtx.fillStyle = "rgba(153, 27, 27, 0.58)";
        for (let gx = x; gx < x + w; gx += 32) targetCtx.fillRect(gx, y, 13, h);
        for (let gy = y; gy < y + h; gy += 32) targetCtx.fillRect(x, gy, w, 13);
        targetCtx.strokeStyle = "rgba(253, 224, 71, 0.34)";
        targetCtx.lineWidth = 1.2;
        for (let gx = x + 6; gx < x + w; gx += 32) {
          targetCtx.beginPath(); targetCtx.moveTo(gx, y); targetCtx.lineTo(gx, y + h); targetCtx.stroke();
        }
      } else if (style === "deer") {
        const g = targetCtx.createLinearGradient(x, y, x + w, y + h);
        g.addColorStop(0, "#b45309");
        g.addColorStop(1, "#451a03");
        targetCtx.fillStyle = g;
        targetCtx.fillRect(x, y, w, h);
        for (let gx = x + 28; gx < x + w + 20; gx += 58) {
          for (let gy = y + 26; gy < y + h + 20; gy += 54) {
            drawDeerMotif(targetCtx, gx, gy, 0.9);
          }
        }
      } else {
        const g = targetCtx.createLinearGradient(x, y, x + w, y + h);
        g.addColorStop(0, "#c89662");
        g.addColorStop(1, "#8c5828");
        targetCtx.fillStyle = g;
        targetCtx.fillRect(x, y, w, h);
        targetCtx.strokeStyle = "rgba(255, 250, 235, 0.38)";
        targetCtx.lineWidth = 1.2;
        for (let gx = x + 20; gx < x + w; gx += 38) {
          for (let gy = y + 20; gy < y + h; gy += 38) {
            for (let a = 0; a < 3; a++) {
              targetCtx.save();
              targetCtx.translate(gx, gy);
              targetCtx.rotate((a * Math.PI) / 3);
              targetCtx.beginPath(); targetCtx.moveTo(-6, 0); targetCtx.lineTo(6, 0); targetCtx.stroke();
              targetCtx.restore();
            }
          }
        }
      }
      targetCtx.restore();
    }

    function drawPaperCylinder(x, y, width, height, angle, style) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);

      const hw = width * 0.5;
      const hh = height * 0.5;

      ctx.fillStyle = "rgba(0,0,0,0.46)";
      ctx.beginPath();
      ctx.roundRect(-hw + 5, -hh + 8, width, height + 4, hw);
      ctx.fill();

      drawPaperClipped(ctx, -hw, -hh, width, height, style);

      const cylShade = ctx.createLinearGradient(-hw, 0, hw, 0);
      cylShade.addColorStop(0, "rgba(0,0,0,0.52)");
      cylShade.addColorStop(0.26, "rgba(255,255,255,0.18)");
      cylShade.addColorStop(0.55, "rgba(0,0,0,0.04)");
      cylShade.addColorStop(0.84, "rgba(0,0,0,0.34)");
      cylShade.addColorStop(1, "rgba(0,0,0,0.68)");
      ctx.fillStyle = cylShade;
      ctx.fillRect(-hw, -hh, width, height);

      ctx.fillStyle = "#1c1008";
      ctx.beginPath();
      ctx.ellipse(0, -hh, hw, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(254, 243, 199, 0.45)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.strokeStyle = "rgba(254, 243, 199, 0.22)";
      ctx.beginPath();
      ctx.ellipse(0, -hh, hw * 0.68, 6.6, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.restore();
    }

    function drawRibbonSpool(x, y) {
      ctx.save();
      ctx.translate(x, y);

      ctx.fillStyle = "rgba(0,0,0,0.45)";
      ctx.beginPath();
      ctx.ellipse(3, 8, 25, 16, 0, 0, Math.PI * 2);
      ctx.fill();

      const g = ctx.createLinearGradient(-24, 0, 24, 0);
      g.addColorStop(0, "#4c0519");
      g.addColorStop(0.32, "#fb7185");
      g.addColorStop(0.6, "#be123c");
      g.addColorStop(1, "#3b0313");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.roundRect(-24, -14, 48, 28, 6);
      ctx.fill();

      ctx.strokeStyle = "rgba(255, 228, 230, 0.22)";
      ctx.lineWidth = 1;
      for (let yy = -9; yy <= 9; yy += 4.5) {
        ctx.beginPath();
        ctx.moveTo(-22, yy);
        ctx.lineTo(22, yy);
        ctx.stroke();
      }

      ctx.fillStyle = "#881337";
      ctx.beginPath();
      ctx.ellipse(0, -14, 24, 7.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#fbbf24";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.restore();
    }

    function drawTapeDispenser(x, y, now) {
      ctx.save();
      ctx.translate(x, y);

      ctx.fillStyle = "rgba(0,0,0,0.42)";
      ctx.beginPath();
      ctx.roundRect(-30, -18, 64, 48, 12);
      ctx.fill();

      const body = ctx.createLinearGradient(-30, -24, 30, 24);
      body.addColorStop(0, "#64748b");
      body.addColorStop(0.5, "#334155");
      body.addColorStop(1, "#0f172a");
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.roundRect(-30, -24, 60, 44, 12);
      ctx.fill();

      ctx.fillStyle = "rgba(254, 249, 195, 0.28)";
      ctx.beginPath();
      ctx.arc(0, -2, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#1e293b";
      ctx.beginPath();
      ctx.arc(0, -2, 7, 0, Math.PI * 2);
      ctx.fill();

      if (phase === "tape" && !draggingTape) {
        const pulse = 0.5 + 0.5 * Math.sin(now * 0.008);
        ctx.fillStyle = `rgba(254, 249, 195, ${0.42 + pulse * 0.3})`;
        ctx.fillRect(-52, 4, 44, 11);
      }
      ctx.restore();
    }

    function drawSatinStrip(x, y, length, thickness, horizontal) {
      if (length <= 1) return;
      ctx.save();
      ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
      if (horizontal) ctx.fillRect(x, y - thickness * 0.5 + 2.5, length, thickness);
      else ctx.fillRect(x - thickness * 0.5 + 2.5, y, thickness, length);

      const grad = horizontal
        ? ctx.createLinearGradient(0, y - thickness * 0.5, 0, y + thickness * 0.5)
        : ctx.createLinearGradient(x - thickness * 0.5, 0, x + thickness * 0.5, 0);
      grad.addColorStop(0, "#6b0922");
      grad.addColorStop(0.22, "#be123c");
      grad.addColorStop(0.48, "#fb7185");
      grad.addColorStop(0.84, "#881337");
      grad.addColorStop(1, "#4c0519");

      ctx.fillStyle = grad;
      if (horizontal) ctx.fillRect(x, y - thickness * 0.5, length, thickness);
      else ctx.fillRect(x - thickness * 0.5, y, thickness, length);

      ctx.strokeStyle = "rgba(255, 228, 230, 0.35)";
      ctx.lineWidth = 0.9;
      if (horizontal) {
        ctx.beginPath();
        ctx.moveTo(x, y - thickness * 0.5 + 0.6); ctx.lineTo(x + length, y - thickness * 0.5 + 0.6);
        ctx.moveTo(x, y + thickness * 0.5 - 0.6); ctx.lineTo(x + length, y + thickness * 0.5 - 0.6);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(x - thickness * 0.5 + 0.6, y); ctx.lineTo(x - thickness * 0.5 + 0.6, y + length);
        ctx.moveTo(x + thickness * 0.5 - 0.6, y); ctx.lineTo(x + thickness * 0.5 - 0.6, y + length);
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawInteractiveBow(cx, cy) {
      const lOpen = 0.25 + bowLeft * 0.75;
      const rOpen = 0.25 + bowRight * 0.75;
      const knotLift = bowKnot * 8;

      ctx.save();
      ctx.translate(cx, cy - knotLift);

      function drawTail(dir) {
        ctx.save();
        ctx.scale(dir, 1);
        const tg = ctx.createLinearGradient(0, 8, 34, 54);
        tg.addColorStop(0, "#be123c");
        tg.addColorStop(0.55, "#e11d48");
        tg.addColorStop(1, "#4c0519");
        ctx.fillStyle = tg;
        ctx.beginPath();
        ctx.moveTo(4, 10);
        ctx.bezierCurveTo(18, 24, 28, 38, 38, 54);
        ctx.lineTo(25, 49);
        ctx.lineTo(16, 58);
        ctx.bezierCurveTo(10, 40, 4, 25, -2, 10);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      drawTail(-1);
      drawTail(1);

      function drawLoop(dir, openness) {
        ctx.save();
        ctx.scale(dir * (0.55 + openness * 0.5), 0.72 + openness * 0.32);
        const lg = ctx.createLinearGradient(6, -24, 48, 22);
        lg.addColorStop(0, "#881337");
        lg.addColorStop(0.35, "#fb7185");
        lg.addColorStop(0.68, "#e11d48");
        lg.addColorStop(1, "#4c0519");
        ctx.fillStyle = lg;
        ctx.beginPath();
        ctx.moveTo(5, -4);
        ctx.bezierCurveTo(22, -28, 52, -22, 48, 0);
        ctx.bezierCurveTo(45, 20, 22, 22, 5, 4);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 228, 230, 0.45)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(14, -4);
        ctx.quadraticCurveTo(31, -12, 40, -1);
        ctx.stroke();
        ctx.restore();
      }
      drawLoop(-1, lOpen);
      drawLoop(1, rOpen);

      const knotScale = 1.18 - bowKnot * 0.25;
      ctx.save();
      ctx.scale(knotScale, knotScale);
      const kg = ctx.createRadialGradient(-3, -4, 2, 0, 0, 14);
      kg.addColorStop(0, "#fda4af");
      kg.addColorStop(0.45, "#be123c");
      kg.addColorStop(1, "#4c0519");
      ctx.fillStyle = kg;
      ctx.beginPath();
      ctx.roundRect(-10, -11, 20, 22, 6);
      ctx.fill();
      ctx.restore();

      ctx.restore();
    }

    function drawDeskAndProps(now) {
      const wood = ctx.createRadialGradient(350, 35, 18, 228, 210, 380);
      wood.addColorStop(0, "#5c3318");
      wood.addColorStop(0.55, "#331a0c");
      wood.addColorStop(1, "#150a05");
      ctx.fillStyle = wood;
      ctx.fillRect(0, 0, W, H);

      const lamp = ctx.createRadialGradient(392, 34, 6, 392, 34, 155);
      lamp.addColorStop(0, "rgba(254, 240, 138, 0.32)");
      lamp.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = lamp;
      ctx.beginPath(); ctx.arc(392, 34, 155, 0, Math.PI * 2); ctx.fill();

      drawPaperCylinder(48, 180, 44, 152, -0.06, paperStyle);
      drawTapeDispenser(394, 88, now);
      drawRibbonSpool(68, 336);
    }

    function drawBoxAndWrapping(now) {
      ctx.fillStyle = "rgba(0,0,0,0.52)";
      ctx.beginPath(); ctx.roundRect(BOX_X + 8, BOX_Y + 14, BOX_W, BOX_H, 10); ctx.fill();

      const cg = ctx.createLinearGradient(BOX_X, BOX_Y, BOX_X + BOX_W, BOX_Y + BOX_H);
      cg.addColorStop(0, "#b07d4f");
      cg.addColorStop(1, "#6b4423");
      ctx.fillStyle = cg;
      ctx.beginPath(); ctx.roundRect(BOX_X, BOX_Y, BOX_W, BOX_H, 8); ctx.fill();

      const hw = BOX_W * 0.5;
      const hh = BOX_H * 0.5;
      if (folds.left > 0.01) drawPaperClipped(ctx, BOX_X, BOX_Y, hw * folds.left, BOX_H, paperStyle);
      if (folds.right > 0.01) drawPaperClipped(ctx, BOX_X + BOX_W - hw * folds.right, BOX_Y, hw * folds.right, BOX_H, paperStyle);
      if (folds.top > 0.01) drawPaperClipped(ctx, BOX_X, BOX_Y, BOX_W, hh * folds.top, paperStyle);
      if (folds.bottom > 0.01) drawPaperClipped(ctx, BOX_X, BOX_Y + BOX_H - hh * folds.bottom, BOX_W, hh * folds.bottom, paperStyle);

      if (phase === "tape") {
        const pulse = 0.5 + 0.5 * Math.sin(now * 0.008);
        for (let i = 0; i < TAPE_TARGETS.length; i++) {
          if (taped[i]) continue;
          const t = TAPE_TARGETS[i];
          ctx.save();
          ctx.translate(t.x, t.y); ctx.rotate(t.rot);
          ctx.strokeStyle = `rgba(254, 240, 138, ${0.45 + pulse * 0.45})`;
          ctx.setLineDash([5, 4]);
          ctx.strokeRect(-22, -7, 44, 14);
          ctx.restore();
        }
      }

      for (let i = 0; i < TAPE_TARGETS.length; i++) {
        if (!taped[i]) continue;
        const t = TAPE_TARGETS[i];
        ctx.save();
        ctx.translate(t.x, t.y); ctx.rotate(t.rot);
        ctx.fillStyle = "rgba(254, 249, 195, 0.45)";
        ctx.fillRect(-22, -7, 44, 14);
        ctx.restore();
      }

      if (draggingTape) {
        ctx.save();
        ctx.translate(draggingTape.x, draggingTape.y);
        ctx.fillStyle = "rgba(254, 249, 195, 0.65)";
        ctx.fillRect(-24, -8, 48, 16);
        ctx.strokeStyle = "#fef08a";
        ctx.strokeRect(-24, -8, 48, 16);
        ctx.restore();
      }

      if (ribbonH > 0.01) drawSatinStrip(BOX_X, CY, BOX_W * ribbonH, 24, true);
      if (ribbonV > 0.01) drawSatinStrip(CX, BOX_Y, BOX_H * ribbonV, 24, false);

      if ((ribbonH >= 1 && ribbonV >= 1) || phase === "done") {
        drawInteractiveBow(CX, CY - 8);
      }

      if (tagAttached || phase === "done") {
        const tx = BOX_X + 54;
        const ty = CY + 48;
        ctx.strokeStyle = "#fde68a";
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(CX - 6, CY + 14); ctx.lineTo(tx + 28, ty - 14); ctx.stroke();

        ctx.save();
        ctx.translate(tx, ty);
        ctx.rotate(-0.12);
        ctx.fillStyle = "#fef3c7";
        ctx.beginPath(); ctx.roundRect(-46, -16, 92, 32, 6); ctx.fill();
        ctx.strokeStyle = "#b45309"; ctx.lineWidth = 1.4; ctx.stroke();
        ctx.fillStyle = "#451a03";
        ctx.font = "italic 600 11.5px Georgia, serif";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(tagText || "Для друга", 0, 1);
        ctx.restore();
      }
    }

    function getStagePt(e) {
      const rect = stage.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * W,
        y: ((e.clientY - rect.top) / rect.height) * H,
      };
    }

    function resetAll() {
      phase = "paper";
      folds = { left: 0, right: 0, top: 0, bottom: 0 };
      activeFold = null;
      taped = [false, false, false];
      draggingTape = null;
      ribbonH = 0; ribbonV = 0;
      bowLeft = 0; bowRight = 0; bowKnot = 0;
      activeBowPart = null; lastPt = null;
      tagAttached = false;
      saveState();
      syncUI();
    }

    for (const chip of paperChips) {
      chip.addEventListener("click", () => {
        if (isPaperLocked()) return;
        paperStyle = chip.dataset.paper;
        saveState();
        syncUI();
      });
    }

    attachTagBtn.addEventListener("click", () => {
      tagText = (tagInput.value || "Для друга").trim() || "Для друга";
      tagAttached = true;
      phase = "done";
      playPaperRustle();
      saveState();
      syncUI();
    });

    resetBtn.addEventListener("click", resetAll);
    tagInput.addEventListener("input", () => {
      tagText = tagInput.value;
      saveState();
    });

    stage.addEventListener("pointerdown", (e) => {
      const pt = getStagePt(e);
      ensureAudio();
      lastPt = pt;

      if (phase === "paper") {
        if (pt.x < CX - 20) activeFold = "left";
        else if (pt.x > CX + 20) activeFold = "right";
        else if (pt.y < CY - 20) activeFold = "top";
        else activeFold = "bottom";
      } else if (phase === "tape") {
        if (Math.hypot(pt.x - 394, pt.y - 88) < 55) draggingTape = { x: pt.x, y: pt.y };
      } else if (phase === "ribbon" && ribbonH >= 1 && ribbonV >= 1) {
        if (pt.x < CX - 16) activeBowPart = "left";
        else if (pt.x > CX + 16) activeBowPart = "right";
        else activeBowPart = "knot";
      }
    });

    stage.addEventListener("pointermove", (e) => {
      const pt = getStagePt(e);

      if (phase === "paper" && activeFold) {
        let next = 0;
        if (activeFold === "left") next = (pt.x - BOX_X) / (BOX_W * 0.5);
        else if (activeFold === "right") next = (BOX_X + BOX_W - pt.x) / (BOX_W * 0.5);
        else if (activeFold === "top") next = (pt.y - BOX_Y) / (BOX_H * 0.5);
        else next = (BOX_Y + BOX_H - pt.y) / (BOX_H * 0.5);
        next = Math.max(0, Math.min(1, next));
        if (Math.abs(next - folds[activeFold]) > 0.14) playPaperRustle();
        folds[activeFold] = Math.max(folds[activeFold], next);
        syncUI();
        if (folds.left >= 0.96 && folds.right >= 0.96 && folds.top >= 0.96 && folds.bottom >= 0.96) {
          activeFold = null; phase = "tape"; syncUI();
        }
      } else if (phase === "tape" && draggingTape) {
        draggingTape = { x: pt.x, y: pt.y };
      } else if (phase === "ribbon" && lastPt) {
        const dx = pt.x - lastPt.x;
        const dy = pt.y - lastPt.y;
        if (ribbonH < 1 || ribbonV < 1) {
          if (Math.abs(dx) > Math.abs(dy) * 1.2 && pt.x >= BOX_X && pt.x <= BOX_X + BOX_W) {
            ribbonH = Math.min(1, ribbonH + Math.abs(dx) / 130);
            playPaperRustle();
          } else if (Math.abs(dy) > Math.abs(dx) * 1.2 && pt.y >= BOX_Y && pt.y <= BOX_Y + BOX_H) {
            ribbonV = Math.min(1, ribbonV + Math.abs(dy) / 130);
            playPaperRustle();
          }
          syncUI();
        } else if (activeBowPart === "left") {
          bowLeft = Math.max(0, Math.min(1, bowLeft + (-dx) / 55));
          syncUI();
        } else if (activeBowPart === "right") {
          bowRight = Math.max(0, Math.min(1, bowRight + dx / 55));
          syncUI();
        } else if (activeBowPart === "knot") {
          bowKnot = Math.max(0, Math.min(1, bowKnot + (-dy) / 40));
          syncUI();
        }
        lastPt = pt;
      }
    });

    const endDrag = () => {
      activeFold = null;
      activeBowPart = null;
      lastPt = null;

      if (phase === "tape" && draggingTape) {
        for (let i = 0; i < TAPE_TARGETS.length; i++) {
          if (!taped[i] && Math.hypot(draggingTape.x - TAPE_TARGETS[i].x, draggingTape.y - TAPE_TARGETS[i].y) < 42) {
            taped[i] = true;
            playTapeRip();
            break;
          }
        }
        draggingTape = null;
        if (taped.every(Boolean)) phase = "ribbon";
        syncUI();
      }
    };

    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);

    syncUI();

    let rafId = null;
    function loop() {
      syncCanvasSize();
      const now = performance.now();
      drawDeskAndProps(now);
      drawBoxAndWrapping(now);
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