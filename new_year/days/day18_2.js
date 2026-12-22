window.ADVENT_DAY_18_2 = {
  text: "Наряжаем ёлку",
  icon: `
    <svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="d18_2Tree" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#34d399" />
          <stop offset="100%" stop-color="#065f46" />
        </linearGradient>
      </defs>
      <polygon points="60,12 36,42 46,42 28,66 92,66 74,42 84,42" fill="url(#d18_2Tree)" stroke="#d1fae5" stroke-width="2" />
      <polygon points="60,12 49,26 71,26" fill="#f8fafc" />
      <rect x="53" y="66" width="14" height="16" rx="2" fill="#78350f" />
    </svg>
  `,

  renderModal: function (container) {
    const DONE_KEY = "advent_day_18_2_done";
    const DECOR_KEY = "advent_day_18_2_decor_state";
    const DAY12_2_KEY = "advent_day12_2_ornament_v1";
    const DAY18_KEY = "advent_day_18_completed_tree";

    const day18Mod = window.ADVENT_DAY_18;
    const DAY18_TREES = (day18Mod && Array.isArray(day18Mod.TREES))
      ? day18Mod.TREES
      : [
          { name: "Пышная северная", tiers: 4, widthScale: 1.0,  snow: 1.0,  hue: "emerald" },
          { name: "Высокая лесная",  tiers: 5, widthScale: 0.9,  snow: 0.88, hue: "pine" },
          { name: "Лапистая в инее", tiers: 4, widthScale: 1.12, snow: 1.0,  hue: "frost" },
        ];

    function getDay18TreeIndex() {
      try {
        const raw = window.localStorage && window.localStorage.getItem(DAY18_KEY);
        if (raw === null || raw === "") return null;
        const idx = Number(raw);
        if (Number.isInteger(idx) && idx >= 0 && idx < DAY18_TREES.length) {
          return idx;
        }
        return null;
      } catch (_) {
        return null;
      }
    }

    function isDay12_2Completed() {
      try {
        const raw = window.localStorage && window.localStorage.getItem(DAY12_2_KEY);
        if (!raw) return false;
        const parsed = JSON.parse(raw);
        return Boolean(parsed && typeof parsed === "object" && parsed.color);
      } catch (_) {
        return false;
      }
    }

    const day18TreeIndex = getDay18TreeIndex();
    const missing = [];
    if (!isDay12_2Completed()) missing.push("12.2");
    if (day18TreeIndex === null) missing.push("18");

    if (missing.length > 0) {
      container.innerHTML = `
        <style>
          .d18_2-locked {
            width: 100%;
            max-width: 456px;
            margin: 0 auto;
            padding: 28px 20px;
            border-radius: 22px;
            text-align: center;
            background: linear-gradient(180deg, #122233 0%, #070d16 100%);
            border: 1px solid rgba(186, 230, 253, 0.24);
            color: #e0f2fe;
            box-shadow: 0 26px 60px rgba(0, 0, 0, 0.92);
          }
          .d18_2-locked-title {
            font-family: Georgia, "Times New Roman", serif;
            font-size: 0.95rem;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            margin-bottom: 10px;
          }
          .d18_2-locked-text {
            font-size: 0.86rem;
            color: #bae6fd;
            line-height: 1.45;
          }
        </style>
        <div class="d18_2-locked">
          <div class="d18_2-locked-title">День закрыт</div>
          <div class="d18_2-locked-text">
            Чтобы наряжать ёлку, сначала пройди дни ${missing.join(" и ")}.
          </div>
        </div>
      `;
      return;
    }

    const activeTree = DAY18_TREES[day18TreeIndex];

    let isDone = false;
    try {
      isDone = window.localStorage && window.localStorage.getItem(DONE_KEY) === "1";
    } catch (_) {}

    let savedDecor = null;
    try {
      const raw = window.localStorage && window.localStorage.getItem(DECOR_KEY);
      if (raw) savedDecor = JSON.parse(raw);
    } catch (_) {}

    container.innerHTML = `
      <style>
        .d18_2-wrap {
          position: relative;
          width: 100%;
          max-width: 456px;
          max-height: 92dvh;
          overflow-y: auto;
          margin: 0 auto;
          border-radius: 22px;
          background: #070d16;
          border: 1px solid rgba(186, 230, 253, 0.24);
          box-shadow: 0 26px 60px rgba(0, 0, 0, 0.92);
          user-select: none;
          -webkit-user-select: none;
        }
        .d18_2-top {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 12px 15px 8px;
          background: linear-gradient(180deg, #122233 0%, #09121c 100%);
        }
        .d18_2-title {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 0.78rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #e0f2fe;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .d18_2-stage {
          position: relative;
          width: 100%;
          aspect-ratio: 456 / 392;
          touch-action: none;
          cursor: crosshair;
        }
        .d18_2-wrap.is-finished .d18_2-stage {
          cursor: default;
          pointer-events: none;
        }
        .d18_2-canvas {
          width: 100%;
          height: 100%;
          display: block;
        }
        .d18_2-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 7px;
          padding: 10px 12px;
          background: #070d16;
          border-top: 1px solid rgba(186, 230, 253, 0.14);
          max-height: 112px;
          overflow: hidden;
          transition: opacity 0.35s ease, max-height 0.35s ease, padding 0.35s ease;
        }
        .d18_2-wrap.is-finished .d18_2-controls {
          opacity: 0;
          max-height: 0;
          padding-top: 0;
          padding-bottom: 0;
          border-top-color: transparent;
          pointer-events: none;
        }
        .d18_2-btn {
          padding: 6px 12px;
          border-radius: 999px;
          border: 1px solid rgba(186, 230, 253, 0.28);
          background: linear-gradient(180deg, #1b344b 0%, #0d1b29 100%);
          color: #f0f9ff;
          font-size: 0.76rem;
          cursor: pointer;
        }
        .d18_2-btn:disabled {
          opacity: 0.38;
          cursor: default;
        }
        .d18_2-btn.selected {
          outline: 2px solid #7dd3fc;
          background: linear-gradient(180deg, #2563eb 0%, #1d4ed8 100%);
        }
        .d18_2-btn.active {
          background: linear-gradient(180deg, #f59e0b 0%, #b45309 100%);
          border-color: rgba(254, 243, 199, 0.65);
          color: #fffbeb;
          font-weight: 600;
        }
        .d18_2-btn.primary {
          background: linear-gradient(180deg, #10b981 0%, #047857 100%);
          border-color: rgba(167, 243, 208, 0.5);
          font-weight: 600;
        }
        .d18_2-desk {
          padding: 10px 16px 14px;
          background: linear-gradient(180deg, #0d1926 0%, #050a11 100%);
          text-align: center;
        }
        .d18_2-status {
          font-size: 0.82rem;
          color: #dbeafe;
          line-height: 1.35;
        }
      </style>

      <div class="d18_2-wrap ${isDone ? "is-finished" : ""}" id="d18_2Wrap">
        <div class="d18_2-top">
          <div class="d18_2-title">Наряжаем ёлку · ${activeTree.name}</div>
        </div>

        <div class="d18_2-stage" id="d18_2Stage">
          <canvas class="d18_2-canvas" id="d18_2Canvas"></canvas>
        </div>

        <div class="d18_2-controls">
          <button type="button" class="d18_2-btn selected" id="d18_2ToolBall">Шар</button>
          <button type="button" class="d18_2-btn" id="d18_2ToolCraft">Особый шар</button>
          <button type="button" class="d18_2-btn" id="d18_2UndoBtn">Назад</button>
          <button type="button" class="d18_2-btn" id="d18_2TinselBtn">Мишура</button>
          <button type="button" class="d18_2-btn" id="d18_2LightsBtn">Огоньки</button>
          <button type="button" class="d18_2-btn primary" id="d18_2FinishBtn">Готово</button>
        </div>

        <div class="d18_2-desk">
          <div class="d18_2-status" id="d18_2Status"></div>
        </div>
      </div>
    `;

    const wrap = container.querySelector("#d18_2Wrap");
    const stage = container.querySelector("#d18_2Stage");
    const canvas = container.querySelector("#d18_2Canvas");
    const ctx = canvas.getContext("2d");

    const toolBallBtn = container.querySelector("#d18_2ToolBall");
    const toolCraftBtn = container.querySelector("#d18_2ToolCraft");
    const undoBtn = container.querySelector("#d18_2UndoBtn");
    const tinselBtn = container.querySelector("#d18_2TinselBtn");
    const lightsBtn = container.querySelector("#d18_2LightsBtn");
    const finishBtn = container.querySelector("#d18_2FinishBtn");
    const statusEl = container.querySelector("#d18_2Status");

    const W = 456;
    const H = 392;
    const TREE_CX = W * 0.5;
    const TREE_BASE_Y = 362;
    const TREE_SCALE = 1.62;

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

    const BALL_COLORS = ["#c83e50", "#287a68", "#3976b8", "#bd873d", "#9b78bd", "#e8e2d4"];

    const LIGHT_COLORS = [
      "#ff4d6d",
      "#ffd166",
      "#06d6a0",
      "#38bdf8",
      "#c084fc",
      "#fb923c",
    ];

    const snowFlakes = Array.from({ length: 42 }, (_, i) => ({
      x: (i * 67) % W,
      y: (i * 43) % H,
      r: 0.9 + (i % 3) * 0.7,
      spd: 0.35 + (i % 3) * 0.2,
      drift: (i % 9) * 0.3,
    }));

    let selectedTool = "ball";
    let ballColorCursor = 0;
    let tinselOn = savedDecor ? Boolean(savedDecor.tinselOn) : true;
    let lightsOn = savedDecor ? Boolean(savedDecor.lightsOn) : true;

    const ornaments = savedDecor && Array.isArray(savedDecor.ornaments)
      ? savedDecor.ornaments
          .filter((o) => o && o.type !== "star")
          .map((o) => ({ ...o }))
      : [];

    let craftOrnament = null;
    let craftPlaced = ornaments.some((o) => o.type === "craft");

    function loadSavedCraftOrnament() {
      try {
        const raw = window.localStorage && window.localStorage.getItem(DAY12_2_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          craftOrnament = {
            color: parsed.color || "#c83e50",
            glitter: parsed.glitter !== false,
            ribbon: parsed.ribbon || "gold",
            charm: parsed.charm || "star",
            placed: Array.isArray(parsed.placed) ? parsed.placed.slice(0, 9) : [],
          };
        }
      } catch (_) {}
    }

    function syncButtons() {
      toolBallBtn.classList.toggle("selected", selectedTool === "ball");
      toolCraftBtn.classList.toggle("selected", selectedTool === "craft");
      tinselBtn.classList.toggle("active", tinselOn);
      lightsBtn.classList.toggle("active", lightsOn);

      const disabled = isDone;
      toolBallBtn.disabled = disabled;
      toolCraftBtn.disabled = disabled;
      undoBtn.disabled = disabled || ornaments.length === 0;
      tinselBtn.disabled = disabled;
      lightsBtn.disabled = disabled;
      finishBtn.disabled = disabled;
    }

    function getTreeTiers() {
      const count = activeTree.tiers;
      const tiers = [];
      for (let i = 0; i < count; i++) {
        const tNorm = count > 1 ? i / (count - 1) : 0;
        const y = -28 - i * 32;
        const w = (76 - tNorm * 46) * activeTree.widthScale;
        const h = 48 - tNorm * 10;
        tiers.push({ y, w, h });
      }
      return tiers;
    }

    function isInsideTreeLocal(lx, ly) {
      const tiers = getTreeTiers();
      const topTier = tiers[tiers.length - 1];
      const topY = topTier ? topTier.y - topTier.h : -158;
      if (ly > -22 || ly < topY) return false;
      const t = Math.max(0, Math.min(1, (-ly - 22) / Math.max(1, -topY - 22)));
      const maxHalfW = (24 + (1 - t) * 56) * activeTree.widthScale;
      return Math.abs(lx) <= maxHalfW;
    }

    function getOrnamentRadius(o) {
      return o.type === "craft" ? 11.5 : 8.8;
    }

    function hasOverlap(lx, ly, newRadius) {
      const cy = ly + 9;
      for (const o of ornaments) {
        const oy = o.y + 9;
        const minDist = getOrnamentRadius(o) + newRadius + 3.5;
        if (Math.hypot(lx - o.x, cy - oy) < minDist) {
          return true;
        }
      }
      return false;
    }

    function drawRoomAndBokeh() {
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#0b1624");
      bg.addColorStop(0.55, "#102133");
      bg.addColorStop(1, "#070c14");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      const bokeh = [
        [72, 86, 36, "rgba(251, 191, 36, 0.08)"],
        [386, 108, 46, "rgba(244, 114, 182, 0.06)"],
        [114, 240, 28, "rgba(56, 189, 248, 0.06)"],
        [356, 256, 34, "rgba(52, 211, 153, 0.06)"],
      ];
      for (const [bx, by, br, col] of bokeh) {
        const g = ctx.createRadialGradient(bx, by, 2, bx, by, br);
        g.addColorStop(0, col);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
      }

      const floor = ctx.createLinearGradient(0, TREE_BASE_Y - 12, 0, H);
      floor.addColorStop(0, "#172230");
      floor.addColorStop(1, "#06090f");
      ctx.fillStyle = floor;
      ctx.fillRect(0, TREE_BASE_Y - 10, W, H - TREE_BASE_Y + 10);
    }

    function drawStampOnCraft(type, x, y, scale) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale || 1, scale || 1);
      if (type === "star") {
        ctx.fillStyle = "#fff0bd";
        ctx.beginPath();
        for (let k = 0; k < 10; k++) {
          const rad = k % 2 === 0 ? 5.5 : 2.3;
          const ang = -Math.PI / 2 + (k * Math.PI) / 5;
          const px = Math.cos(ang) * rad;
          const py = Math.sin(ang) * rad;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
      } else if (type === "dot") {
        ctx.fillStyle = "#fff0bd";
        ctx.beginPath();
        ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
        ctx.fill();
      } else if (type === "heart") {
        ctx.fillStyle = "#f3a5a9";
        ctx.beginPath();
        ctx.arc(-2.1, -0.8, 2.3, 0, Math.PI * 2);
        ctx.arc(2.1, -0.8, 2.3, 0, Math.PI * 2);
        ctx.lineTo(0, 4.8);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.strokeStyle = "#fff1c8";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(0, -4.5);
        ctx.lineTo(0, 4.5);
        ctx.moveTo(-4, -2.2);
        ctx.lineTo(4, 2.2);
        ctx.moveTo(4, -2.2);
        ctx.lineTo(-4, 2.2);
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawTopStar(now, topY) {
      const pulse = 0.85 + 0.15 * Math.sin(now * 0.004);
      ctx.save();
      ctx.translate(0, topY - 12);

      const halo = ctx.createRadialGradient(0, 0, 2, 0, 0, 22);
      halo.addColorStop(0, `rgba(254, 240, 138, ${0.75 * pulse})`);
      halo.addColorStop(1, "rgba(251, 191, 36, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, Math.PI * 2);
      ctx.fill();

      const starGrad = ctx.createRadialGradient(-3, -4, 1.5, 0, 0, 14);
      starGrad.addColorStop(0, "#fffbeb");
      starGrad.addColorStop(0.5, "#fbbf24");
      starGrad.addColorStop(1, "#b45309");
      ctx.fillStyle = starGrad;
      ctx.strokeStyle = "#fef3c7";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let k = 0; k < 10; k++) {
        const rad = k % 2 === 0 ? 12.5 : 5.4;
        const ang = -Math.PI / 2 + (k * Math.PI) / 5;
        const px = Math.cos(ang) * rad;
        const py = Math.sin(ang) * rad;
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    function drawDay12StyleBall(cfg, radius, isCraft) {
      const r = radius;
      const color = cfg.color || "#c83e50";
      const charm = cfg.charm || "star";

      ctx.strokeStyle = "#e8d39e";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, -r - 6);
      ctx.lineTo(0, -r + 1);
      ctx.stroke();

      const capGrad = ctx.createLinearGradient(-3.8, -r - 1.5, 3.8, -r + 4.2);
      capGrad.addColorStop(0, "#fff1bd");
      capGrad.addColorStop(0.5, "#b58a43");
      capGrad.addColorStop(1, "#fff0c2");
      ctx.fillStyle = capGrad;
      ctx.strokeStyle = "#fff0c2";
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.roundRect(-3.8, -r - 1.5, 7.6, 5.2, 1);
      ctx.fill();
      ctx.stroke();

      const g = ctx.createRadialGradient(-r * 0.4, -r * 0.56, r * 0.08, 0, 0, r * 1.15);
      g.addColorStop(0, "rgba(255,255,255,0.62)");
      g.addColorStop(0.28, color);
      g.addColorStop(1, "rgba(17,24,39,0.58)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#f4dda9";
      ctx.lineWidth = 1.1;
      ctx.stroke();

      ctx.save();
      ctx.beginPath();
      ctx.arc(0, 0, r - 1, 0, Math.PI * 2);
      ctx.clip();

      for (const st of (cfg.placed || [])) {
        const sx = ((st.x - 110) / 68) * r;
        const sy = ((st.y - 130) / 68) * r;
        drawStampOnCraft(st.type, sx, sy, (st.scale || 1) * 0.65);
      }

      ctx.strokeStyle = "rgba(255,255,255,0.5)";
      ctx.lineWidth = Math.max(1.5, r * 0.18);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.74, -Math.PI * 0.86, -Math.PI * 0.46);
      ctx.stroke();
      ctx.restore();

      if (isCraft && charm !== "none") {
        ctx.fillStyle = "#f5d58b";
        ctx.beginPath();
        ctx.arc(0, r + 2.6, 1.9, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function drawTreeBody(tree, tiers) {
      ctx.fillStyle = "rgba(4, 10, 18, 0.45)";
      ctx.beginPath();
      ctx.ellipse(0, 4, 56 * tree.widthScale, 11, 0, 0, Math.PI * 2);
      ctx.fill();

      const trunk = ctx.createLinearGradient(-10, -34, 10, 0);
      trunk.addColorStop(0, "#3b2112");
      trunk.addColorStop(0.5, "#6b3e23");
      trunk.addColorStop(1, "#2a160b");
      ctx.fillStyle = trunk;
      ctx.beginPath();
      ctx.roundRect(-10, -34, 20, 36, 4);
      ctx.fill();

      const palette = tree.hue === "frost"
        ? ["#2dd4bf", "#0f766e", "#064e3b"]
        : tree.hue === "pine"
          ? ["#16a34a", "#15803d", "#052e16"]
          : ["#228b5a", "#14633e", "#0b3b25"];

      for (let i = 0; i < tiers.length; i++) {
        const tr = tiers[i];
        const g = ctx.createLinearGradient(0, tr.y - tr.h, 0, tr.y);
        g.addColorStop(0, palette[0]);
        g.addColorStop(0.55, palette[1]);
        g.addColorStop(1, palette[2]);

        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(0, tr.y - tr.h);
        ctx.quadraticCurveTo(-tr.w * 0.55, tr.y - tr.h * 0.35, -tr.w, tr.y);
        ctx.quadraticCurveTo(-tr.w * 0.35, tr.y + 10, 0, tr.y + 3);
        ctx.quadraticCurveTo(tr.w * 0.35, tr.y + 10, wOr(tr.w), tr.y);
        ctx.quadraticCurveTo(tr.w * 0.55, tr.y - tr.h * 0.35, 0, tr.y - tr.h);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = `rgba(241, 248, 255, ${0.9 * tree.snow})`;
        ctx.beginPath();
        ctx.moveTo(0, tr.y - tr.h);
        ctx.quadraticCurveTo(-tr.w * 0.45, tr.y - tr.h * 0.3, -tr.w * 0.72, tr.y - tr.h * 0.14);
        ctx.quadraticCurveTo(-tr.w * 0.24, tr.y - tr.h * 0.34, 0, tr.y - tr.h * 0.14);
        ctx.quadraticCurveTo(tr.w * 0.24, tr.y - tr.h * 0.34, tr.w * 0.72, tr.y - tr.h * 0.14);
        ctx.quadraticCurveTo(tr.w * 0.45, tr.y - tr.h * 0.3, 0, tr.y - tr.h);
        ctx.closePath();
        ctx.fill();
      }
    }

    function wOr(v) {
      return v;
    }

    function drawRealisticTree(now) {
      const tiers = getTreeTiers();

      ctx.save();
      ctx.translate(TREE_CX, TREE_BASE_Y);
      ctx.scale(TREE_SCALE, TREE_SCALE);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";

      drawTreeBody(activeTree, tiers);

      if (tinselOn) {
        const garlandColors = [
          { base: "#e2e8f0", hi: "#ffffff", glow: "rgba(224, 242, 254, 0.9)" },
          { base: "#fbbf24", hi: "#fef9c3", glow: "rgba(251, 191, 36, 0.92)" },
          { base: "#fb7185", hi: "#ffe4e6", glow: "rgba(244, 114, 182, 0.92)" },
          { base: "#38bdf8", hi: "#e0f2fe", glow: "rgba(56, 189, 248, 0.92)" },
        ];
        const t = now * 0.004;
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        tiers.slice(0, -1).forEach((tr, gi) => {
          const col = garlandColors[gi % garlandColors.length];
          const y0 = tr.y - tr.h * 0.36;
          const y1 = y0 + 8;
          const sag = 12 + gi * 1.5;
          const w = tr.w * 0.72;
          const steps = 22;
          for (let s = 0; s < steps; s++) {
            const p = s / (steps - 1);
            const x = (p * 2 - 1) * w;
            const curve = Math.sin(p * Math.PI) * sag;
            const y = y0 + (y1 - y0) * p + curve;
            const shimmer = 0.5 + 0.5 * Math.sin(t * 2.6 + s * 0.85 + gi);

            const aura = ctx.createRadialGradient(x, y, 0.6, x, y, 10);
            aura.addColorStop(0, col.glow);
            aura.addColorStop(1, "rgba(0,0,0,0)");
            ctx.globalAlpha = 0.35 + shimmer * 0.45;
            ctx.fillStyle = aura;
            ctx.beginPath();
            ctx.arc(x, y, 10, 0, Math.PI * 2);
            ctx.fill();

            ctx.globalAlpha = 0.85;
            ctx.fillStyle = shimmer > 0.62 ? col.hi : col.base;
            ctx.beginPath();
            ctx.ellipse(x, y, 3.8, 2.0, Math.sin(p * Math.PI) * 0.35, 0, Math.PI * 2);
            ctx.fill();
          }
        });
        ctx.restore();
      }

      if (lightsOn) {
        const wirePts = [];
        tiers.forEach((tr, ti) => {
          const ptsInTier = Math.max(3, 5 - ti);
          for (let k = 0; k < ptsInTier; k++) {
            const frac = ptsInTier > 1 ? (k / (ptsInTier - 1)) * 2 - 1 : 0;
            const x = frac * tr.w * 0.78;
            const y = tr.y - tr.h * 0.34 + Math.abs(frac) * 6;
            wirePts.push([x, y]);
          }
        });

        ctx.strokeStyle = "rgba(15, 23, 42, 0.78)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        wirePts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
        ctx.stroke();

        const pulseBase = now * 0.0045;
        wirePts.forEach(([x, y], i) => {
          const col = LIGHT_COLORS[i % LIGHT_COLORS.length];
          const pulse = 0.55 + 0.45 * Math.sin(pulseBase + i * 0.85);

          const halo = ctx.createRadialGradient(x, y, 1, x, y, 9.5);
          halo.addColorStop(0, col);
          halo.addColorStop(1, "rgba(0,0,0,0)");
          ctx.globalAlpha = pulse * 0.65;
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(x, y, 9.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = 0.75 + pulse * 0.25;
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(x, y, 2.7, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
      }

      for (const o of ornaments) {
        ctx.save();
        ctx.translate(o.x, o.y + 9);

        if (o.type === "craft") {
          const cfg = o.craft || craftOrnament || { color: "#c83e50", charm: "star", placed: [] };
          drawDay12StyleBall(cfg, 11.5, true);
        } else {
          drawDay12StyleBall(
            {
              color: BALL_COLORS[(o.colorIdx || 0) % BALL_COLORS.length],
              charm: "none",
              placed: [],
            },
            8.8,
            false
          );
        }

        ctx.restore();
      }

      const lastTier = tiers[tiers.length - 1];
      drawTopStar(now, lastTier ? lastTier.y - lastTier.h : -156);
      ctx.restore();
    }

    function updateAndDraw() {
      syncCanvasSize();
      const now = performance.now();

      for (const f of snowFlakes) {
        f.x += 0.35 + Math.sin(now * 0.002 + f.drift) * 0.2;
        f.y += f.spd;
        if (f.x > W + 6) f.x = -6;
        if (f.y > H + 6) { f.y = -6; f.x = Math.random() * W; }
      }

      drawRoomAndBokeh();
      drawRealisticTree(now);

      ctx.fillStyle = "rgba(248, 250, 252, 0.65)";
      for (const f of snowFlakes) {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function finishDecorating() {
      if (isDone) return;
      isDone = true;
      wrap.classList.add("is-finished");
      syncButtons();
      statusEl.textContent = "Ёлка наряжена! Повторно играть нельзя";
      try {
        window.localStorage && window.localStorage.setItem(DONE_KEY, "1");
        window.localStorage && window.localStorage.setItem(DECOR_KEY, JSON.stringify({
          ornaments: ornaments.map(({ type, x, y, colorIdx, craft }) => ({ type, x, y, colorIdx, craft })),
          tinselOn,
          lightsOn,
        }));
      } catch (_) {}
    }

    loadSavedCraftOrnament();
    syncButtons();
    statusEl.textContent = isDone
      ? "Ёлка наряжена! Повторно играть нельзя"
      : craftOrnament
        ? "Кликай по веткам, чтобы вешать шары (особый шар доступен)"
        : "Кликай по веткам, чтобы вешать шары; особый шар не сохранён";

    toolBallBtn.addEventListener("click", () => {
      if (isDone) return;
      selectedTool = "ball";
      syncButtons();
    });
    toolCraftBtn.addEventListener("click", () => {
      if (isDone) return;
      selectedTool = "craft";
      syncButtons();
    });
    undoBtn.addEventListener("click", () => {
      if (isDone || ornaments.length === 0) return;
      const removed = ornaments.pop();
      if (removed && removed.type === "craft") {
        craftPlaced = ornaments.some((o) => o.type === "craft");
      }
      syncButtons();
      statusEl.textContent = "Последний шар снят";
    });
    tinselBtn.addEventListener("click", () => {
      if (isDone) return;
      tinselOn = !tinselOn;
      syncButtons();
    });
    lightsBtn.addEventListener("click", () => {
      if (isDone) return;
      lightsOn = !lightsOn;
      syncButtons();
    });
    finishBtn.addEventListener("click", finishDecorating);

    stage.addEventListener("pointerdown", (e) => {
      if (isDone) return;
      e.preventDefault();
      const rect = stage.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * W;
      const y = ((e.clientY - rect.top) / rect.height) * H;
      const lx = (x - TREE_CX) / TREE_SCALE;
      const ly = (y - TREE_BASE_Y) / TREE_SCALE;

      if (!isInsideTreeLocal(lx, ly)) return;

      if (selectedTool === "craft") {
        if (craftPlaced) {
          statusEl.textContent = "Особый шар уже висит — нажми «Назад», чтобы снять";
          return;
        }
        if (hasOverlap(lx, ly, 11.5)) {
          statusEl.textContent = "Здесь уже висит шар — выбери свободное место";
          return;
        }
        craftPlaced = true;
        ornaments.push({
          type: "craft",
          x: lx,
          y: ly,
          colorIdx: 0,
          craft: craftOrnament,
        });
      } else {
        if (hasOverlap(lx, ly, 8.8)) {
          statusEl.textContent = "Здесь уже висит шар — выбери свободное место";
          return;
        }
        ornaments.push({
          type: "ball",
          x: lx,
          y: ly,
          colorIdx: ballColorCursor++,
        });
      }
      syncButtons();
    });

    let rafId = null;
    function loop() {
      updateAndDraw();
      rafId = requestAnimationFrame(loop);
    }
    rafId = requestAnimationFrame(loop);

    const observer = new MutationObserver(() => {
      if (!container.isConnected) {
        if (rafId) cancelAnimationFrame(rafId);
        observer.disconnect();
      }
    });
    if (container.parentElement) {
      observer.observe(container.parentElement, { childList: true });
    }
  }
};