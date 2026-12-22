window.ADVENT_DAY_27 = {
  text: "Оливье к празднику",
  icon: `
    <svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="d27IcoBowl" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#e0f2fe" />
          <stop offset="55%" stop-color="#94a3b8" />
          <stop offset="100%" stop-color="#475569" />
        </linearGradient>
      </defs>
      <path d="M 18 46 Q 60 88 102 46 Z" fill="url(#d27IcoBowl)" stroke="#f8fafc" stroke-width="2.2" />
      <ellipse cx="60" cy="46" rx="42" ry="9" fill="#fef3c7" stroke="#fde68a" stroke-width="1.5" />
      <circle cx="44" cy="44" r="4" fill="#4ade80" />
      <circle cx="58" cy="47" r="4" fill="#f87171" />
      <circle cx="72" cy="44" r="4" fill="#fbbf24" />
      <line x1="82" y1="18" x2="56" y2="48" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round" />
    </svg>
  `,

  renderModal: function (container) {
    const STORAGE_KEY = "advent_day27_olivier_v1";

    function loadDoneState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return false;
        const parsed = JSON.parse(raw);
        return Boolean(parsed && parsed.done);
      } catch (_) {
        return false;
      }
    }

    function saveDoneState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ done: true }));
      } catch (_) {}
    }

    const alreadyDone = loadDoneState();

    container.innerHTML = `
      <style>
        .d27-wrap {
          position: relative;
          width: 100%;
          max-width: 456px;
          margin: 0 auto;
          border-radius: 22px;
          overflow: hidden;
          background: #140c07;
          border: 1px solid rgba(251, 191, 36, 0.24);
          box-shadow: 0 26px 60px rgba(0, 0, 0, 0.9);
          user-select: none;
          -webkit-user-select: none;
        }
        .d27-top {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px 15px 8px;
          background: linear-gradient(180deg, #24160e 0%, #170e09 100%);
        }
        .d27-title {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 0.88rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #fde68a;
        }
        .d27-stage {
          position: relative;
          width: 100%;
          height: 368px;
          touch-action: none;
          cursor: pointer;
        }
        .d27-wrap.is-done .d27-stage {
          cursor: default;
        }
        .d27-canvas {
          width: 100%;
          height: 100%;
          display: block;
        }
        .d27-controls {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 8px;
          padding: 5px 7px;
          background: #120b07;
          border-top: 1px solid rgba(251, 191, 36, 0.14);
          transition: opacity 0.35s ease, max-height 0.35s ease, padding 0.35s ease;
          max-height: 90px;
          overflow: hidden;
        }
        .d27-wrap.is-done .d27-controls {
          opacity: 0;
          max-height: 0;
          padding-top: 0;
          padding-bottom: 0;
          border-top-color: transparent;
          pointer-events: none;
        }
        .d27-action-btn {
          padding: 2px 8px;
          border-radius: 12px;
          border: 1px solid rgba(251, 191, 36, 0.32);
          background: linear-gradient(180deg, #422b18 0%, #24150c 100%);
          color: #fef3c7;
          font-size: 0.9rem;
          cursor: pointer;
        }
        .d27-action-btn:disabled {
          opacity: 0.36;
          cursor: default;
        }
        .d27-desk {
          padding: 10px 16px 14px;
          background: linear-gradient(180deg, #1b110b 0%, #0b0604 100%);
          text-align: center;
        }
        .d27-status {
          font-size: 0.84rem;
          color: #e8d8bc;
          line-height: 1.35;
        }
      </style>

      <div class="d27-wrap ${alreadyDone ? "is-done" : ""}" id="d27Wrap">
        <div class="d27-top">
          <div class="d27-title">Новогодний Оливье</div>
        </div>

        <div class="d27-stage" id="d27Stage">
          <canvas class="d27-canvas" id="d27Canvas" width="456" height="368"></canvas>
        </div>

        <div class="d27-controls" id="d27Controls">
          <button type="button" class="d27-action-btn" id="d27DumpBtn" disabled>В блюдце</button>
          <button type="button" class="d27-action-btn" id="d27PeasBtn" disabled>Горошек</button>
          <button type="button" class="d27-action-btn" id="d27MayoBtn" disabled>Майонез</button>
        </div>

        <div class="d27-desk">
          <div class="d27-status" id="d27Status">
            ${alreadyDone ? "Салат уже приготовлен — повторное приготовление недоступно" : "Тапай или свайпай по доске, чтобы нарезать ингредиенты"}
          </div>
        </div>
      </div>
    `;

    const wrap = container.querySelector("#d27Wrap");
    const stage = container.querySelector("#d27Stage");
    const canvas = container.querySelector("#d27Canvas");
    const ctx = canvas.getContext("2d");
    const dumpBtn = container.querySelector("#d27DumpBtn");
    const peasBtn = container.querySelector("#d27PeasBtn");
    const mayoBtn = container.querySelector("#d27MayoBtn");
    const statusEl = container.querySelector("#d27Status");

    const W = canvas.width;
    const H = canvas.height;

    const INGREDIENTS = [
      { id: "potato",  name: "Картошка", top: "#f3dca0", side: "#c89e4b", dark: "#8e6824", cuts: 4 },
      { id: "carrot",  name: "Морковка", top: "#fb923c", side: "#d95d14", dark: "#9a3808", cuts: 4 },
      { id: "pickle",  name: "Огурчики", top: "#65a30d", side: "#3f6212", dark: "#243b09", cuts: 4 },
      { id: "sausage", name: "Колбаса",  top: "#e1526b", side: "#9f1d35", dark: "#631020", cuts: 4 },
    ];

    const BOARD = { x: 18, y: 120, w: 234, h: 184 };
    const BOWL_WORK = { cx: 354, cy: 222, rx: 86, ry: 68 };
    const BOWL_CENTER = { cx: W * 0.5, cy: 212, rx: 98, ry: 76 };

    const woodCanvas = document.createElement("canvas");
    woodCanvas.width = BOARD.w;
    woodCanvas.height = BOARD.h;
    (function buildWoodTexture() {
      const wctx = woodCanvas.getContext("2d");
      const g = wctx.createLinearGradient(0, 0, BOARD.w, BOARD.h);
      g.addColorStop(0, "#7a4d2a");
      g.addColorStop(0.5, "#5a361b");
      g.addColorStop(1, "#3d2210");
      wctx.fillStyle = g;
      wctx.fillRect(0, 0, BOARD.w, BOARD.h);

      for (let i = 0; i < 68; i++) {
        const y = (i / 68) * BOARD.h;
        wctx.strokeStyle = i % 3 === 0 ? "rgba(255,214,160,0.07)" : "rgba(12,6,2,0.22)";
        wctx.lineWidth = 1 + (i % 3) * 0.8;
        wctx.beginPath();
        wctx.moveTo(0, y);
        wctx.bezierCurveTo(
          BOARD.w * 0.33, y + Math.sin(i * 0.7) * 5,
          BOARD.w * 0.66, y - Math.cos(i * 0.5) * 5,
          BOARD.w, y + Math.sin(i) * 2
        );
        wctx.stroke();
      }
      wctx.fillStyle = "rgba(20, 10, 4, 0.38)";
      wctx.beginPath();
      wctx.ellipse(178, 148, 11, 4.5, -0.18, 0, Math.PI * 2);
      wctx.fill();
    })();

    const bokeh = Array.from({ length: 18 }, (_, i) => ({
      x: 24 + ((i * 67) % (W - 48)),
      y: 16 + ((i * 43) % 92),
      r: 8 + (i % 4) * 7,
      color: ["rgba(251,191,36,0.11)", "rgba(248,113,113,0.08)", "rgba(110,231,183,0.07)"][i % 3],
    }));

    const finalSpeckSeeds = Array.from({ length: 135 }, (_, i) => {
      const golden = i * 2.3999632;
      const rNorm = Math.sqrt((i + 0.5) / 135);
      const palette = ["#e8cb92", "#eb7c34", "#528212", "#c83b56", "#22c55e"];
      return {
        golden,
        rNorm,
        s: 4.2 + (i % 3) * 1.4,
        rot: ((i * 31) % 90) * (Math.PI / 180),
        color: palette[i % palette.length],
        pea: i % 5 === 0,
      };
    });

    let audioCtx = null;
    let phase = alreadyDone ? "done" : "chop";
    let ingIndex = 0;
    let cutsDone = 0;
    let hasPeas = false;
    let hasMayo = false;
    let mixProgress = alreadyDone ? 1 : 0;
    let doneLerp = alreadyDone ? 1 : 0;
    let knifeAnim = 0;
    let spoonAngle = -0.6;
    let isMixing = false;
    let lastSpoonAngle = 0;

    const boardCubes = [];
    const fallingChunks = [];
    const bowlItems = [];
    const mayoDollops = [];

    function lerp(a, b, t) {
      return a + (b - a) * t;
    }

    function ensureAudio() {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      return audioCtx;
    }

    function playChopSound() {
      const ctx = ensureAudio();
      if (!ctx) return;
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(210 + Math.random() * 45, now);
      osc.frequency.exponentialRampToValueAtTime(58, now + 0.065);
      gain.gain.setValueAtTime(0.32, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.08);

      const len = Math.floor(ctx.sampleRate * 0.035);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.007));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1450, now);
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.24, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(ctx.destination);
      noise.start(now);
    }

    function drawIngredientBody(id, pal) {
      if (id === "potato") {
        const g = ctx.createLinearGradient(0, -18, 0, 18);
        g.addColorStop(0, pal.top);
        g.addColorStop(0.55, pal.side);
        g.addColorStop(1, pal.dark);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(0, 0, 38, 17, -0.05, 0, Math.PI * 2);
        ctx.fill();
      } else if (id === "carrot") {
        const g = ctx.createLinearGradient(0, -12, 0, 12);
        g.addColorStop(0, pal.top);
        g.addColorStop(0.5, pal.side);
        g.addColorStop(1, pal.dark);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(-40, -3);
        ctx.quadraticCurveTo(0, -13, 36, -8);
        ctx.quadraticCurveTo(44, 0, 36, 8);
        ctx.quadraticCurveTo(0, 13, -40, 3);
        ctx.closePath();
        ctx.fill();
      } else if (id === "pickle") {
        const g = ctx.createLinearGradient(0, -14, 0, 14);
        g.addColorStop(0, pal.top);
        g.addColorStop(0.55, pal.side);
        g.addColorStop(1, pal.dark);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(0, 0, 37, 12.5, -0.04, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const g = ctx.createLinearGradient(0, -16, 0, 16);
        g.addColorStop(0, pal.top);
        g.addColorStop(0.5, pal.side);
        g.addColorStop(1, pal.dark);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.roundRect(-38, -15, 72, 30, 14);
        ctx.fill();
        ctx.fillStyle = "#fda4af";
        ctx.beginPath();
        ctx.ellipse(32, 0, 7, 14.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function drawRemainingIngredient(ing, x, y, cutsDone) {
      const remainRatio = Math.max(0.22, 1 - cutsDone / ing.cuts);
      const keepWidth = 86 * remainRatio;

      ctx.save();
      ctx.translate(x, y);

      ctx.fillStyle = "rgba(0,0,0,0.36)";
      ctx.beginPath();
      ctx.ellipse(keepWidth * 0.45 - 38, 12, keepWidth * 0.46, 8, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.beginPath();
      ctx.rect(-46, -24, keepWidth, 48);
      ctx.clip();
      drawIngredientBody(ing.id, ing);
      ctx.restore();

      if (cutsDone > 0) {
        const cutX = -46 + keepWidth;
        ctx.fillStyle = ing.id === "sausage" ? "#fda4af" : "#fef3c7";
        ctx.beginPath();
        ctx.ellipse(cutX, 0, 4.5, 13, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawCube3D(x, y, s, pal, rot = 0, alpha = 1) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(x, y);
      ctx.rotate(rot);
      const d = s * 0.34;

      ctx.fillStyle = "rgba(0, 0, 0, 0.32)";
      ctx.fillRect(-s * 0.5 + 2, -s * 0.5 + 3, s, s);

      ctx.fillStyle = pal.top;
      ctx.beginPath();
      ctx.moveTo(-s * 0.5, -s * 0.5);
      ctx.lineTo(-s * 0.5 + d, -s * 0.5 - d);
      ctx.lineTo(s * 0.5 + d, -s * 0.5 - d);
      ctx.lineTo(s * 0.5, -s * 0.5);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = pal.dark;
      ctx.beginPath();
      ctx.moveTo(s * 0.5, -s * 0.5);
      ctx.lineTo(s * 0.5 + d, -s * 0.5 - d);
      ctx.lineTo(s * 0.5 + d, s * 0.5 - d);
      ctx.lineTo(s * 0.5, s * 0.5);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = pal.side;
      ctx.fillRect(-s * 0.5, -s * 0.5, s, s);
      ctx.restore();
    }

    function spawnChopPiece(ing, cutIdx) {
      const originX = BOARD.x + 114 - cutIdx * 11;
      const originY = BOARD.y + 66;

      fallingChunks.push({
        x: originX,
        y: originY,
        vx: 1.4 + Math.random() * 1.1,
        vy: -1.8,
        rot: 0,
        vRot: 0.14,
        pal: { top: ing.top, side: ing.side, dark: ing.dark },
      });

      for (let k = 0; k < 3; k++) {
        boardCubes.push({
          x: BOARD.x + 36 + ((cutIdx * 23 + k * 29) % 140),
          y: BOARD.y + 118 + ((cutIdx * 17 + k * 19) % 44),
          vx: (Math.random() - 0.5) * 1.6,
          vy: -1.1,
          size: 8.5 + (k % 2) * 1.5,
          rot: (Math.random() - 0.5) * 0.35,
          pal: { top: ing.top, side: ing.side, dark: ing.dark },
        });
      }
    }

    function syncButtons() {
      dumpBtn.disabled = phase !== "readyToDump";
      peasBtn.disabled = phase !== "seasoning" || hasPeas;
      mayoBtn.disabled = phase !== "seasoning" || hasMayo;
    }

    function initGame() {
      if (alreadyDone) {
        phase = "done";
        mixProgress = 1;
        doneLerp = 1;
        wrap.classList.add("is-done");
        syncButtons();
        statusEl.textContent = "Салат уже приготовлен — повторное приготовление недоступно";
        return;
      }
      phase = "chop";
      ingIndex = 0;
      cutsDone = 0;
      hasPeas = false;
      hasMayo = false;
      mixProgress = 0;
      doneLerp = 0;
      knifeAnim = 0;
      isMixing = false;
      wrap.classList.remove("is-done");
      boardCubes.length = 0;
      fallingChunks.length = 0;
      bowlItems.length = 0;
      mayoDollops.length = 0;
      syncButtons();
      statusEl.textContent = "Нарезаем: картошка — тапай или свайпай по доске";
    }

    function chopStep() {
      if (phase !== "chop") return;
      const ing = INGREDIENTS[ingIndex];
      knifeAnim = 1;
      playChopSound();
      if (navigator.vibrate) navigator.vibrate(14);

      spawnChopPiece(ing, cutsDone);
      cutsDone++;

      if (cutsDone >= ing.cuts) {
        cutsDone = 0;
        ingIndex++;
        if (ingIndex >= INGREDIENTS.length) {
          phase = "readyToDump";
          syncButtons();
          statusEl.textContent = "Всё нарезано кубиками! Нажми «В салатник»";
          return;
        }
      }
      statusEl.textContent = `Нарезаем: ${INGREDIENTS[ingIndex].name} (${cutsDone}/${INGREDIENTS[ingIndex].cuts})`;
    }

    function dumpToBowl() {
      if (phase !== "readyToDump") return;
      const total = boardCubes.length;
      boardCubes.forEach((c, idx) => {
        const a = (idx / Math.max(1, total)) * Math.PI * 2.5;
        const r = (0.22 + 0.56 * ((idx * 7) % 10) / 10) * BOWL_WORK.rx;
        bowlItems.push({
          angle: a,
          radial: r,
          size: c.size * 0.85,
          rot: c.rot,
          pal: c.pal,
          isPea: false,
        });
      });
      boardCubes.length = 0;
      fallingChunks.length = 0;
      phase = "seasoning";
      syncButtons();
      statusEl.textContent = "Добавь зелёный горошек и майонез";
    }

    function addPeas() {
      if (phase !== "seasoning" || hasPeas) return;
      hasPeas = true;
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        const r = (0.18 + 0.58 * ((i * 13) % 10) / 10) * BOWL_WORK.rx;
        bowlItems.push({
          angle: a,
          radial: r,
          size: 4.1,
          isPea: true,
        });
      }
      syncButtons();
      if (hasMayo) {
        phase = "mix";
        statusEl.textContent = "Води ложкой по кругу в салатнике, чтобы перемешать Оливье";
      } else {
        statusEl.textContent = "Горошек добавлен — теперь добавь майонез";
      }
    }

    function addMayo() {
      if (phase !== "seasoning" || hasMayo) return;
      hasMayo = true;
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        const r = i === 0 ? 0 : 24;
        mayoDollops.push({
          angle: a,
          radial: r,
          r: i === 0 ? 18 : 12,
        });
      }
      syncButtons();
      if (hasPeas) {
        phase = "mix";
        statusEl.textContent = "Води ложкой по кругу в салатнике, чтобы перемешать Оливье";
      } else {
        statusEl.textContent = "Майонез добавлен — теперь добавь зелёный горошек";
      }
    }

    function drawKnife(x, y, drop) {
      ctx.save();
      ctx.translate(x, y + drop);
      ctx.rotate(-0.34 + (drop / 28) * 0.24);

      ctx.fillStyle = "rgba(0,0,0,0.35)";
      ctx.beginPath();
      ctx.moveTo(-64, 14);
      ctx.lineTo(24, -4);
      ctx.lineTo(30, 14);
      ctx.lineTo(-64, 28);
      ctx.closePath();
      ctx.fill();

      const blade = ctx.createLinearGradient(-64, -10, 24, 22);
      blade.addColorStop(0, "#94a3b8");
      blade.addColorStop(0.35, "#f8fafc");
      blade.addColorStop(0.68, "#cbd5e1");
      blade.addColorStop(1, "#475569");
      ctx.fillStyle = blade;
      ctx.beginPath();
      ctx.moveTo(-66, 12);
      ctx.lineTo(24, -10);
      ctx.lineTo(30, 10);
      ctx.lineTo(-66, 24);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#1f140d";
      ctx.beginPath();
      ctx.roundRect(24, -13, 46, 21, 6);
      ctx.fill();
      ctx.fillStyle = "#cbd5e1";
      ctx.beginPath();
      ctx.arc(36, -2.5, 2.2, 0, Math.PI * 2);
      ctx.arc(57, -2.5, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawCrystalBowl(bowl) {
      const { cx, cy, rx, ry } = bowl;
      ctx.save();

      ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
      ctx.beginPath();
      ctx.ellipse(cx, cy + ry + 18, rx * 0.78, 14, 0, 0, Math.PI * 2);
      ctx.fill();

      const shell = ctx.createLinearGradient(cx - rx, cy - 10, cx + rx, cy + ry + 14);
      shell.addColorStop(0, "#dce6ef");
      shell.addColorStop(0.35, "#9cb0c2");
      shell.addColorStop(0.75, "#596c7f");
      shell.addColorStop(1, "#394654");

      ctx.fillStyle = shell;
      ctx.strokeStyle = "#eef6fc";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 10, rx, ry, 0, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = "rgba(255, 255, 255, 0.28)";
      ctx.lineWidth = 1.2;
      for (let i = -3; i <= 3; i++) {
        ctx.beginPath();
        ctx.moveTo(cx + i * (rx * 0.23), cy + 14);
        ctx.lineTo(cx + i * (rx * 0.13), cy + ry + 8);
        ctx.stroke();
      }

      ctx.fillStyle = "#485664";
      ctx.beginPath();
      ctx.ellipse(cx, cy + 10, rx * 0.96, 17, 0, 0, Math.PI * 2);
      ctx.fill();

      if (phase === "done") {
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(cx, cy + 10, rx * 0.96, 28, 0, Math.PI, Math.PI * 2);
        ctx.ellipse(cx, cy + 12, rx * 0.96, 17, 0, 0, Math.PI);
        ctx.closePath();
        ctx.clip();

        const mound = ctx.createRadialGradient(cx - 8, cy - 12, 8, cx, cy + 6, rx);
        mound.addColorStop(0, "#fffdf4");
        mound.addColorStop(0.68, "#f0e1c0");
        mound.addColorStop(1, "#cbb993");
        ctx.fillStyle = mound;
        ctx.fillRect(cx - rx, cy - 30, rx * 2, 60);

        for (const seed of finalSpeckSeeds) {
          const sx = cx + Math.cos(seed.golden) * seed.rNorm * (rx * 0.9);
          const sy = cy + 2 + Math.sin(seed.golden) * seed.rNorm * 24 - (1 - seed.rNorm) * 6;
          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(seed.rot);
          ctx.fillStyle = seed.color;
          if (seed.pea) {
            ctx.beginPath();
            ctx.arc(0, 0, seed.s * 0.62, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillRect(-seed.s * 0.5, -seed.s * 0.5, seed.s, seed.s);
          }
          ctx.restore();
        }
        ctx.restore();

        ctx.fillStyle = "#16a34a";
        ctx.beginPath();
        ctx.ellipse(cx - 7, cy + 3, 8.5, 3.6, -0.3, 0, Math.PI * 2);
        ctx.ellipse(cx + 7, cy + 4, 8.5, 3.6, 0.3, 0, Math.PI * 2);
        ctx.fill();
      } else {
        for (const item of bowlItems) {
          const swirl = item.angle + mixProgress * 3.1;
          const tx = cx + Math.cos(swirl) * item.radial * 0.88;
          const ty = cy + 10 + Math.sin(swirl) * item.radial * 0.34;
          if (item.isPea) {
            ctx.fillStyle = "#22c55e";
            ctx.beginPath();
            ctx.arc(tx, ty, item.size, 0, Math.PI * 2);
            ctx.fill();
          } else {
            drawCube3D(tx, ty, item.size, item.pal, item.rot + mixProgress, 0.96);
          }
        }

        if (hasMayo) {
          const spread = 0.25 + mixProgress * 0.75;
          ctx.fillStyle = `rgba(255, 250, 232, ${0.52 + mixProgress * 0.38})`;
          ctx.beginPath();
          ctx.ellipse(cx, cy + 9, rx * (0.45 + spread * 0.44), 12 + spread * 4, 0, 0, Math.PI * 2);
          ctx.fill();

          for (const d of mayoDollops) {
            const a = d.angle + mixProgress * 2.2;
            const x = cx + Math.cos(a) * d.radial * (1 - mixProgress * 0.35);
            const y = cy + 8 + Math.sin(a) * d.radial * 0.28;
            ctx.fillStyle = `rgba(255, 252, 240, ${0.82 - mixProgress * 0.35})`;
            ctx.beginPath();
            ctx.arc(x, y, d.r * (1 + mixProgress * 0.28), 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      ctx.strokeStyle = "#f1f7fc";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 10, rx, 17, 0, 0, Math.PI * 2);
      ctx.stroke();

      if (phase === "mix") {
        const sx = cx + Math.cos(spoonAngle) * 32;
        const sy = cy + 6 + Math.sin(spoonAngle) * 10;
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 6.5;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(cx + 62, cy - 92);
        ctx.lineTo(sx, sy);
        ctx.stroke();

        ctx.fillStyle = "#f1f5f9";
        ctx.beginPath();
        ctx.ellipse(sx, sy, 13, 7.5, spoonAngle, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawScene() {
      const targetDone = phase === "done" ? 1 : 0;
      doneLerp += (targetDone - doneLerp) * 0.08;

      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#24150c");
      bg.addColorStop(0.58, "#160d08");
      bg.addColorStop(1, "#0b0604");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      for (const b of bokeh) {
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "#1c120c";
      ctx.fillRect(0, H - 72, W, 72);

      const boardAlpha = Math.max(0, 1 - doneLerp * 1.35);
      if (boardAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = boardAlpha;
        const bx = BOARD.x - doneLerp * 260;

        ctx.fillStyle = "rgba(0, 0, 0, 0.48)";
        ctx.beginPath();
        ctx.roundRect(bx + 4, BOARD.y + 10, BOARD.w, BOARD.h, 14);
        ctx.fill();

        ctx.beginPath();
        ctx.roundRect(bx, BOARD.y, BOARD.w, BOARD.h, 14);
        ctx.clip();
        ctx.drawImage(woodCanvas, bx, BOARD.y);
        ctx.restore();

        ctx.save();
        ctx.globalAlpha = boardAlpha;
        ctx.strokeStyle = "rgba(253, 230, 138, 0.25)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(bx, BOARD.y, BOARD.w, BOARD.h, 14);
        ctx.stroke();

        if (phase === "chop") {
          const ing = INGREDIENTS[ingIndex];
          drawRemainingIngredient(ing, bx + 68, BOARD.y + 66, cutsDone);
          ctx.fillStyle = "#fde68a";
          ctx.font = "600 12px Georgia, serif";
          ctx.fillText(ing.name, bx + 16, BOARD.y + 26);
        }

        for (let i = fallingChunks.length - 1; i >= 0; i--) {
          const ch = fallingChunks[i];
          ch.x += ch.vx;
          ch.y += ch.vy;
          ch.vy += 0.28;
          ch.rot += ch.vRot;
          if (ch.y >= BOARD.y + BOARD.h - 28) {
            boardCubes.push({
              x: Math.min(BOARD.x + BOARD.w - 24, ch.x),
              y: BOARD.y + BOARD.h - 28,
              vx: 0,
              vy: 0,
              size: 9.5,
              rot: 0.1,
              pal: ch.pal,
            });
            fallingChunks.splice(i, 1);
            continue;
          }
          drawCube3D(ch.x - doneLerp * 260, ch.y, 13, ch.pal, ch.rot);
        }

        for (const c of boardCubes) {
          c.x += c.vx;
          c.y += c.vy;
          c.vy += 0.22;
          c.vx *= 0.92;
          const maxY = BOARD.y + BOARD.h - 22;
          if (c.y > maxY) { c.y = maxY; c.vy = 0; c.vx *= 0.5; }
          c.x = Math.max(BOARD.x + 18, Math.min(BOARD.x + BOARD.w - 22, c.x));
          drawCube3D(c.x - doneLerp * 260, c.y, c.size, c.pal, c.rot);
        }

        if (phase === "chop" || phase === "readyToDump") {
          const drop = knifeAnim * 28;
          knifeAnim = Math.max(0, knifeAnim - 0.14);
          drawKnife(bx + 134, BOARD.y + 52, drop);
        }
        ctx.restore();
      }

      const activeBowl = {
        cx: lerp(BOWL_WORK.cx, BOWL_CENTER.cx, doneLerp),
        cy: lerp(BOWL_WORK.cy, BOWL_CENTER.cy, doneLerp),
        rx: lerp(BOWL_WORK.rx, BOWL_CENTER.rx, doneLerp),
        ry: lerp(BOWL_WORK.ry, BOWL_CENTER.ry, doneLerp),
      };
      drawCrystalBowl(activeBowl);

      if (phase === "mix") {
        ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
        ctx.fillRect(activeBowl.cx - 60, H - 24, 120, 6);
        ctx.fillStyle = "#4ade80";
        ctx.fillRect(activeBowl.cx - 60, H - 24, 120 * mixProgress, 6);
      }
    }

    let rafId = null;
    function loop() {
      drawScene();
      rafId = requestAnimationFrame(loop);
    }
    rafId = requestAnimationFrame(loop);
    initGame();

    function getPt(e) {
      const r = stage.getBoundingClientRect();
      return {
        x: ((e.clientX - r.left) / r.width) * W,
        y: ((e.clientY - r.top) / r.height) * H,
      };
    }

    stage.addEventListener("pointerdown", (e) => {
      if (phase === "done") return;
      e.preventDefault();
      const pt = getPt(e);
      if (phase === "chop") {
        chopStep();
      } else if (phase === "mix") {
        isMixing = true;
        stage.setPointerCapture(e.pointerId);
        lastSpoonAngle = Math.atan2(pt.y - BOWL_WORK.cy, pt.x - BOWL_WORK.cx);
      }
    });

    stage.addEventListener("pointermove", (e) => {
      if (phase === "done") return;
      const pt = getPt(e);
      if (phase === "chop" && e.buttons && Math.hypot(pt.x - (BOARD.x + BOARD.w * 0.5), pt.y - (BOARD.y + BOARD.h * 0.5)) < 130) {
        if (knifeAnim < 0.15) chopStep();
        return;
      }
      if (!isMixing || phase !== "mix") return;
      const ang = Math.atan2(pt.y - BOWL_WORK.cy, pt.x - BOWL_WORK.cx);
      let diff = ang - lastSpoonAngle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      lastSpoonAngle = ang;
      spoonAngle = ang;

      mixProgress = Math.min(1, mixProgress + Math.abs(diff) * 0.16);
      if (mixProgress >= 1) {
        phase = "done";
        isMixing = false;
        saveDoneState();
        wrap.classList.add("is-done");
        statusEl.textContent = "Готово! Идеальный праздничный Оливье к столу";
      }
    });

    const stopMix = () => { isMixing = false; };
    stage.addEventListener("pointerup", stopMix);
    stage.addEventListener("pointercancel", stopMix);
    stage.addEventListener("lostpointercapture", stopMix);

    dumpBtn.addEventListener("click", dumpToBowl);
    peasBtn.addEventListener("click", addPeas);
    mayoBtn.addEventListener("click", addMayo);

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