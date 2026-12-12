window.ADVENT_DAY_12 = {
  text: "Лепка снеговика",
  icon: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 220" width="160" height="146">
      <defs>
        <radialGradient id="smBall" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="68%" stop-color="#eef5fc" />
          <stop offset="100%" stop-color="#c6d9ee" />
        </radialGradient>
        <linearGradient id="smHat" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#1e293b" />
          <stop offset="50%" stop-color="#334155" />
          <stop offset="100%" stop-color="#0f172a" />
        </linearGradient>
        <linearGradient id="smScarf" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ef4444" />
          <stop offset="100%" stop-color="#b91c1c" />
        </linearGradient>
        <filter id="smShadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#040814" flood-opacity="0.48" />
        </filter>
      </defs>

      <g filter="url(#smShadow)">
        <ellipse cx="120" cy="196" rx="74" ry="12" fill="#dbeafe" opacity="0.9" />

        <g stroke="#6b3e1b" stroke-width="3.6" stroke-linecap="round" fill="none">
          <path d="M 88 122 L 54 104" />
          <path d="M 65 110 L 56 96" stroke-width="2.5" />
          <path d="M 62 108 L 48 111" stroke-width="2.5" />

          <path d="M 152 122 L 186 104" />
          <path d="M 175 110 L 184 96" stroke-width="2.5" />
          <path d="M 178 108 L 192 111" stroke-width="2.5" />
        </g>

        <circle cx="120" cy="164" r="36" fill="url(#smBall)" />

        <circle cx="120" cy="116" r="27" fill="url(#smBall)" />
        <circle cx="120" cy="108" r="2.7" fill="#1e293b" />
        <circle cx="120" cy="118" r="2.7" fill="#1e293b" />
        <circle cx="120" cy="128" r="2.7" fill="#1e293b" />

        <path d="M 98 95 Q 120 103 142 95" fill="none" stroke="url(#smScarf)" stroke-width="8.5" stroke-linecap="round" />
        <path d="M 131 97 L 136 124 L 146 121 L 140 96 Z" fill="url(#smScarf)" />

        <circle cx="120" cy="74" r="21" fill="url(#smBall)" />

        <circle cx="113" cy="69" r="2.4" fill="#0f172a" />
        <circle cx="127" cy="69" r="2.4" fill="#0f172a" />
        <circle cx="112" cy="81" r="1.4" fill="#1e293b" />
        <circle cx="116" cy="83.5" r="1.4" fill="#1e293b" />
        <circle cx="120" cy="84.5" r="1.4" fill="#1e293b" />
        <circle cx="124" cy="83.5" r="1.4" fill="#1e293b" />
        <circle cx="128" cy="81" r="1.4" fill="#1e293b" />

        <polygon points="120,73 120,78 138,76" fill="#f97316" />

        <g transform="translate(120, 54) rotate(-6)">
          <ellipse cx="0" cy="0" rx="23" ry="4.5" fill="#0f172a" />
          <rect x="-14" y="-24" width="28" height="24" rx="2" fill="url(#smHat)" />
          <rect x="-14" y="-7" width="28" height="5" fill="#ef4444" />
        </g>
      </g>
    </svg>
  `,

  renderModal: function (container, closeModal) {
    const STORAGE_KEY = "advent_day12_snowman_game_v3";

    if (!document.getElementById("snowman-game-styles-v3")) {
      const style = document.createElement("style");
      style.id = "snowman-game-styles-v3";
      style.innerHTML = `
        .sm3-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          user-select: none;
          -webkit-user-select: none;
        }
        .sm3-rules-card {
          width: 100%;
          background: rgba(11, 18, 34, 0.75);
          border: 1px solid rgba(159, 208, 255, 0.25);
          border-radius: 18px;
          padding: 18px 16px;
          text-align: left;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .sm3-rules-badge {
          align-self: center;
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: #f6c975;
          background: rgba(246, 201, 117, 0.14);
          border: 1px solid rgba(246, 201, 117, 0.28);
          border-radius: 99px;
          padding: 4px 12px;
        }
        .sm3-rules-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 9px;
          font-size: 0.88rem;
          line-height: 1.45;
          color: #dce6fa;
        }
        .sm3-rules-list li strong {
          color: #9fd0ff;
        }
        .sm3-board {
          position: relative;
          width: 280px;
          height: 292px;
          margin: 0 auto 10px;
          border-radius: 22px;
          background: radial-gradient(circle at 50% 20%, #1b315e 0%, #091122 92%);
          border: 1px solid rgba(159, 208, 255, 0.25);
          box-shadow: inset 0 4px 20px rgba(0, 0, 0, 0.5);
          overflow: hidden;
          touch-action: none;
        }
        .sm3-canvas {
          width: 100%;
          height: 100%;
          display: block;
          touch-action: none;
        }
        .sm3-hud {
          position: absolute;
          top: 10px;
          left: 12px;
          right: 12px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          pointer-events: none;
          z-index: 4;
        }
        .sm3-pill {
          font-size: 0.72rem;
          font-weight: 700;
          color: #e2e8f0;
          background: rgba(10, 17, 34, 0.72);
          border: 1px solid rgba(159, 208, 255, 0.22);
          padding: 4px 10px;
          border-radius: 99px;
          backdrop-filter: blur(4px);
        }
        .sm3-controls {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          justify-content: center;
          width: 100%;
          max-width: 284px;
          margin-bottom: 8px;
        }
        .sm3-btn {
          border: none;
          border-radius: 11px;
          padding: 8px 12px;
          font-size: 0.78rem;
          font-weight: 700;
          cursor: pointer;
          background: rgba(255, 255, 255, 0.08);
          color: #e2e8f0;
          border: 1px solid rgba(255, 255, 255, 0.14);
          transition: transform 0.14s ease, background 0.2s ease;
          -webkit-tap-highlight-color: transparent;
        }
        .sm3-btn:active {
          transform: scale(0.95);
        }
        .sm3-btn-gold {
          width: 100%;
          border-radius: 99px;
          padding: 11px 18px;
          font-size: 0.88rem;
          background: linear-gradient(135deg, #f6c975 0%, #d9913b 100%);
          color: #141824;
          border: none;
          box-shadow: 0 4px 14px rgba(217, 145, 59, 0.3);
        }
        .sm3-controls .sm3-btn-gold {
          width: auto;
          border-radius: 11px;
          padding: 8px 12px;
          font-size: 0.78rem;
        }
        .sm3-hint {
          font-size: 0.77rem;
          color: #93a7cc;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          text-align: center;
          line-height: 1.35;
          min-height: 2.1em;
        }
      `;
      document.head.appendChild(style);
    }

    const HATS = ["tophat", "santa", "bucket"];
    const SCARVES = ["#ef4444", "#3b82f6", "#10b981", "#f59e0b"];
    const NOSES = ["carrot", "button", "twig"];

    let savedData = null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) savedData = JSON.parse(raw);
    } catch (e) {}

    const alreadyDone = Boolean(savedData && savedData.phase === "done");
    let showRules = !alreadyDone;
    let phase = alreadyDone ? "done" : "roll";
    let hatIdx = (savedData && savedData.hatIdx) || 0;
    let scarfIdx = (savedData && savedData.scarfIdx) || 0;
    let noseIdx = (savedData && savedData.noseIdx) || 0;
    let propsOffset = (savedData && savedData.propsOffset) || {
      hat: { dx: 0, dy: 0 },
      nose: { dx: 0, dy: 0 },
      eyes: { dx: 0, dy: 0 }
    };

    function persistDone() {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            phase: "done",
            hatIdx,
            scarfIdx,
            noseIdx,
            propsOffset
          })
        );
        window.dispatchEvent(new CustomEvent("advent:creation-saved"));
      } catch (e) {}
    }

    function renderRulesScreen() {
      container.innerHTML = `
        <div class="sm3-wrap">
          <div class="sm3-rules-card">
            <div class="sm3-rules-badge">Правила игры</div>
            <ul class="sm3-rules-list">
              <li><strong>1. Скатай 3 кома:</strong> снежок сам катится по сугробам и растёт. Тапай по экрану, чтобы перепрыгивать пеньки и камни — при столкновении ком уменьшается.</li>
              <li><strong>2. Собери снеговика:</strong> перетаскивай комы в центр по порядку (нижний → средний → голова).</li>
              <li><strong>3. Наряди:</strong> меняй шапку, шарф и нос кнопками и двигай детали пальцем.</li>
            </ul>
            <button type="button" class="sm3-btn sm3-btn-gold" id="sm3StartBtn">Понятно, начать</button>
          </div>
        </div>
      `;

      container.querySelector("#sm3StartBtn").addEventListener("click", () => {
        showRules = false;
        renderGameScreen();
      });
    }

    function renderGameScreen() {
      container.innerHTML = `
        <div class="sm3-wrap">
          <div class="sm3-board" id="sm3Board">
            <div class="sm3-hud">
              <span class="sm3-pill" id="sm3StageBadge">Этап 1/2: Катаем комы</span>
              <span class="sm3-pill" id="sm3BallsBadge">Комы: 0 / 3</span>
            </div>
            <canvas class="sm3-canvas" id="sm3Canvas" width="560" height="584"></canvas>
          </div>

          <div class="sm3-controls" id="sm3Controls" style="display:none;">
            <button type="button" class="sm3-btn" id="sm3HatBtn">🎩 Шапка</button>
            <button type="button" class="sm3-btn" id="sm3ScarfBtn">🧣 Шарф</button>
            <button type="button" class="sm3-btn" id="sm3NoseBtn">🥕 Нос</button>
            <button type="button" class="sm3-btn sm3-btn-gold" id="sm3ResetBtn">Заново</button>
          </div>

          <div class="sm3-hint" id="sm3Hint">Тапай по экрану, чтобы перепрыгивать пеньки и камни!</div>
        </div>
      `;

      const canvas = container.querySelector("#sm3Canvas");
      const ctx = canvas.getContext("2d");
      const stageBadge = container.querySelector("#sm3StageBadge");
      const ballsBadge = container.querySelector("#sm3BallsBadge");
      const controlsEl = container.querySelector("#sm3Controls");
      const hintEl = container.querySelector("#sm3Hint");

      const W = canvas.width;
      const H = canvas.height;
      const GROUND_Y = 472;

      const bgSnow = Array.from({ length: 28 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 2 + Math.random() * 3,
        vy: 1 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2
      }));

      const particles = [];
      function emitSnow(x, y, count, color = "#ffffff") {
        for (let i = 0; i < count; i++) {
          const a = Math.random() * Math.PI * 2;
          const spd = 2 + Math.random() * 6;
          particles.push({
            x,
            y,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd - 2,
            r: 3 + Math.random() * 4.5,
            alpha: 1,
            color
          });
        }
      }

      const TARGET_RADII = [58, 44, 34];
      const START_RADII = [20, 17, 15];

      let completedBalls = 0;
      let ball = {
        x: 135,
        y: GROUND_Y - START_RADII[0],
        vy: 0,
        r: START_RADII[0],
        targetR: TARGET_RADII[0],
        grounded: true,
        hurtTimer: 0
      };

      let obstacles = [];
      let snowDrifts = [];
      let spawnTimer = 50;
      let scrollDist = 0;

      function resetRollStage() {
        completedBalls = 0;
        ball = {
          x: 135,
          y: GROUND_Y - START_RADII[0],
          vy: 0,
          r: START_RADII[0],
          targetR: TARGET_RADII[0],
          grounded: true,
          hurtTimer: 0
        };
        obstacles = [];
        snowDrifts = [];
        spawnTimer = 45;
        scrollDist = 0;
      }

      function jumpBall() {
        if (phase !== "roll") return;
        if (ball.grounded) {
          ball.vy = -15.5;
          ball.grounded = false;
          emitSnow(ball.x, GROUND_Y, 8);
        }
      }

      let stackBalls = [];
      let draggedBall = null;
      let dragOffset = { x: 0, y: 0 };
      let wobbleWarning = { text: "", timer: 0, x: 0, y: 0 };
      let draggedProp = null;

      function initAssembleStage() {
        phase = "assemble";
        stackBalls = [
          { id: 0, label: "Нижний", r: 66, x: 120, y: GROUND_Y - 66, placed: false, order: 0 },
          { id: 1, label: "Средний", r: 48, x: 280, y: GROUND_Y - 48, placed: false, order: 1 },
          { id: 2, label: "Голова", r: 36, x: 430, y: GROUND_Y - 36, placed: false, order: 2 }
        ];
        draggedBall = null;
        updateUI();
      }

      function getPlacedCount() {
        return stackBalls.filter((b) => b.placed).length;
      }

      function getTargetSlotCoords(order) {
        const cx = W / 2;
        if (order === 0) return { x: cx, y: GROUND_Y - 66 };
        if (order === 1) return { x: cx, y: GROUND_Y - 66 - 66 - 36 };
        return { x: cx, y: GROUND_Y - 66 - 66 - 36 - 48 - 26 };
      }

      function drawSkyAndGround(offsetX) {
        ctx.save();
        ctx.fillStyle = "#fef08a";
        ctx.beginPath();
        ctx.arc(465, 84, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#122142";
        ctx.beginPath();
        ctx.arc(474, 78, 19, 0, Math.PI * 2);
        ctx.fill();

        const stars = [
          [75, 70], [165, 52], [260, 88], [355, 48], [510, 145], [55, 165], [210, 142]
        ];
        ctx.fillStyle = "rgba(255,255,255,0.75)";
        for (const [sx, sy] of stars) {
          ctx.beginPath();
          ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }

        const treeStep = 140;
        const shift = (offsetX * 0.35) % treeStep;
        for (let tx = -treeStep - shift; tx < W + treeStep; tx += treeStep) {
          const th = 75 + (Math.abs(Math.round((tx + offsetX) / treeStep)) % 3) * 18;
          ctx.fillStyle = "#122b49";
          ctx.beginPath();
          ctx.moveTo(tx, GROUND_Y - th);
          ctx.lineTo(tx - 32, GROUND_Y + 4);
          ctx.lineTo(tx + 32, GROUND_Y + 4);
          ctx.closePath();
          ctx.fill();
        }

        const gGrad = ctx.createLinearGradient(0, GROUND_Y - 6, 0, H);
        gGrad.addColorStop(0, "#f8fafc");
        gGrad.addColorStop(0.28, "#e2e8f0");
        gGrad.addColorStop(1, "#cbd5e1");
        ctx.fillStyle = gGrad;
        ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);

        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(0, GROUND_Y);
        ctx.lineTo(W, GROUND_Y);
        ctx.stroke();
        ctx.restore();
      }

      function drawCleanSnowball(x, y, r, hurt) {
        ctx.save();
        ctx.shadowColor = "rgba(4, 10, 24, 0.35)";
        ctx.shadowBlur = 12;
        ctx.shadowOffsetY = 6;

        const grad = ctx.createRadialGradient(x - r * 0.3, y - r * 0.32, r * 0.08, x, y, r);
        if (hurt > 0) {
          grad.addColorStop(0, "#ffe4e6");
          grad.addColorStop(1, "#fda4af");
        } else {
          grad.addColorStop(0, "#ffffff");
          grad.addColorStop(0.7, "#eef5fc");
          grad.addColorStop(1, "#c4d8ee");
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      function drawFinishedSnowman(cx, bottomY) {
        const r1 = 66;
        const r2 = 48;
        const r3 = 36;
        const y1 = bottomY - r1;
        const y2 = y1 - r1 - r2 + 12;
        const y3 = y2 - r2 - r3 + 10;

        ctx.save();
        ctx.strokeStyle = "#6b3e1b";
        ctx.lineWidth = 7;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(cx - r2 + 6, y2 - 4);
        ctx.lineTo(cx - r2 - 58, y2 - 36);
        ctx.moveTo(cx - r2 - 36, y2 - 25);
        ctx.lineTo(cx - r2 - 52, y2 - 52);

        ctx.moveTo(cx + r2 - 6, y2 - 4);
        ctx.lineTo(cx + r2 + 58, y2 - 36);
        ctx.moveTo(cx + r2 + 36, y2 - 25);
        ctx.lineTo(cx + r2 + 52, y2 - 52);
        ctx.stroke();
        ctx.restore();

        drawCleanSnowball(cx, y1, r1, 0);
        drawCleanSnowball(cx, y2, r2, 0);

        ctx.fillStyle = "#1e293b";
        for (const dy of [-16, 2, 20]) {
          ctx.beginPath();
          ctx.arc(cx, y2 + dy, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }

        const scarfColor = SCARVES[scarfIdx % SCARVES.length];
        ctx.save();
        ctx.strokeStyle = scarfColor;
        ctx.lineWidth = 15;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(cx - 34, y3 + r3 - 4);
        ctx.quadraticCurveTo(cx, y3 + r3 + 10, cx + 34, y3 + r3 - 4);
        ctx.stroke();

        ctx.fillStyle = scarfColor;
        ctx.beginPath();
        ctx.moveTo(cx + 16, y3 + r3 - 2);
        ctx.lineTo(cx + 26, y3 + r3 + 48);
        ctx.lineTo(cx + 42, y3 + r3 + 42);
        ctx.lineTo(cx + 30, y3 + r3 - 4);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        drawCleanSnowball(cx, y3, r3, 0);

        const ex = cx + propsOffset.eyes.dx;
        const ey = y3 - 10 + propsOffset.eyes.dy;
        ctx.fillStyle = "#0f172a";
        ctx.beginPath();
        ctx.arc(ex - 12, ey, 4.2, 0, Math.PI * 2);
        ctx.arc(ex + 12, ey, 4.2, 0, Math.PI * 2);
        ctx.fill();

        const nx = cx + propsOffset.nose.dx;
        const ny = y3 + propsOffset.nose.dy;

        ctx.fillStyle = "#0f172a";
        for (let i = -2; i <= 2; i++) {
          ctx.beginPath();
          ctx.arc(ex + i * 6.5, y3 + 16 - Math.abs(i) * 1.4, 2.3, 0, Math.PI * 2);
          ctx.fill();
        }
        const noseType = NOSES[noseIdx % NOSES.length];
        ctx.save();
        if (noseType === "carrot") {
          ctx.fillStyle = "#f97316";
          ctx.beginPath();
          ctx.moveTo(nx, ny - 5);
          ctx.lineTo(nx + 34, ny);
          ctx.lineTo(nx, ny + 5);
          ctx.closePath();
          ctx.fill();
        } else if (noseType === "button") {
          ctx.fillStyle = "#ef4444";
          ctx.beginPath();
          ctx.arc(nx, ny, 6.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.strokeStyle = "#6b3e1b";
          ctx.lineWidth = 4.5;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(nx, ny);
          ctx.lineTo(nx + 24, ny - 6);
          ctx.stroke();
        }
        ctx.restore();

        const hx = cx + propsOffset.hat.dx;
        const hy = y3 - r3 + 4 + propsOffset.hat.dy;
        const hatType = HATS[hatIdx % HATS.length];
        ctx.save();
        ctx.translate(hx, hy);
        if (hatType === "tophat") {
          ctx.rotate(-0.08);
          ctx.fillStyle = "#0f172a";
          ctx.beginPath();
          ctx.ellipse(0, 0, 38, 7.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#1e293b";
          ctx.fillRect(-23, -38, 46, 38);
          ctx.fillStyle = "#ef4444";
          ctx.fillRect(-23, -11, 46, 8);
        } else if (hatType === "santa") {
          ctx.fillStyle = "#dc2626";
          ctx.beginPath();
          ctx.moveTo(-30, 0);
          ctx.bezierCurveTo(-20, -36, 10, -46, 36, -24);
          ctx.bezierCurveTo(20, -16, 26, -3, 30, 0);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.roundRect(-33, -6, 66, 12, 6);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(38, -22, 8.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.rotate(0.1);
          ctx.fillStyle = "#64748b";
          ctx.beginPath();
          ctx.moveTo(-21, 0);
          ctx.lineTo(21, 0);
          ctx.lineTo(27, -36);
          ctx.lineTo(-27, -36);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = "#334155";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(0, -18, 22, 0.2, Math.PI - 0.2);
          ctx.stroke();
        }
        ctx.restore();

        return {
          hatHit: { x: hx, y: hy - 18, r: 42 },
          noseHit: { x: nx + 10, y: ny, r: 26 }
        };
      }

      function updateUI() {
        if (phase === "roll") {
          stageBadge.textContent = "Этап 1/2: Катаем комы";
          ballsBadge.textContent = `Комы: ${completedBalls} / 3`;
          controlsEl.style.display = "none";
          hintEl.textContent = "Тапай по экрану, чтобы перепрыгивать пеньки и камни!";
        } else if (phase === "assemble") {
          stageBadge.textContent = "Этап 2/2: Сборка";
          ballsBadge.textContent = `Поставлено: ${getPlacedCount()} / 3`;
          controlsEl.style.display = "none";
          hintEl.textContent = "Перетащи комы в центр по порядку: нижний → средний → голова";
        } else {
          stageBadge.textContent = "Готово! ⛄";
          ballsBadge.textContent = "Снеговик слеплен";
          controlsEl.style.display = "flex";
          hintEl.textContent = "Меняй наряд кнопками или подвинь шапку и нос пальцем";
        }
      }

      let lastHits = null;
      let rafId = null;

      function updateAndDraw() {
        if (!document.body.contains(canvas)) {
          if (rafId) cancelAnimationFrame(rafId);
          return;
        }

        ctx.clearRect(0, 0, W, H);

        if (phase === "roll") {
          const speed = 5.4 + completedBalls * 0.65;
          scrollDist += speed;
          drawSkyAndGround(scrollDist);

          if (!ball.grounded) {
            ball.vy += 0.72;
            ball.y += ball.vy;
            if (ball.y >= GROUND_Y - ball.r) {
              ball.y = GROUND_Y - ball.r;
              ball.vy = 0;
              ball.grounded = true;
            }
          } else {
            ball.y = GROUND_Y - ball.r;
            ball.r += 0.14;
            if (Math.random() < 0.35) {
              emitSnow(ball.x - ball.r * 0.5, GROUND_Y - 2, 1);
            }
          }

          if (ball.hurtTimer > 0) ball.hurtTimer--;

          spawnTimer--;
          if (spawnTimer <= 0) {
            if (Math.random() < 0.68) {
              const isStump = Math.random() < 0.55;
              obstacles.push({
                x: W + 40,
                w: isStump ? 34 : 38,
                h: isStump ? 36 : 26,
                type: isStump ? "stump" : "rock",
                hit: false
              });
            } else {
              snowDrifts.push({
                x: W + 40,
                r: 18,
                collected: false
              });
            }
            spawnTimer = 62 + Math.floor(Math.random() * 34);
          }

          for (let i = snowDrifts.length - 1; i >= 0; i--) {
            const d = snowDrifts[i];
            d.x -= speed;

            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.arc(d.x, GROUND_Y, d.r, Math.PI, 0);
            ctx.fill();

            if (!d.collected && Math.hypot(ball.x - d.x, ball.y - (GROUND_Y - 8)) < ball.r + d.r) {
              d.collected = true;
              ball.r += 5.5;
              emitSnow(d.x, GROUND_Y - 8, 12, "#bae6fd");
            }
            if (d.collected || d.x < -50) snowDrifts.splice(i, 1);
          }

          for (let i = obstacles.length - 1; i >= 0; i--) {
            const ob = obstacles[i];
            ob.x -= speed;

            if (ob.type === "stump") {
              ctx.fillStyle = "#6b3e1b";
              ctx.fillRect(ob.x - ob.w / 2, GROUND_Y - ob.h, ob.w, ob.h);
              ctx.fillStyle = "#d97706";
              ctx.beginPath();
              ctx.ellipse(ob.x, GROUND_Y - ob.h, ob.w / 2, 5, 0, 0, Math.PI * 2);
              ctx.fill();
            } else {
              ctx.fillStyle = "#475569";
              ctx.beginPath();
              ctx.arc(ob.x, GROUND_Y, ob.w / 2, Math.PI, 0);
              ctx.fill();
            }

            const closestX = Math.max(ob.x - ob.w / 2, Math.min(ball.x, ob.x + ob.w / 2));
            const closestY = Math.max(GROUND_Y - ob.h, Math.min(ball.y, GROUND_Y));
            const dist = Math.hypot(ball.x - closestX, ball.y - closestY);

            if (!ob.hit && dist < ball.r - 4) {
              ob.hit = true;
              ball.hurtTimer = 18;
              ball.r = Math.max(START_RADII[completedBalls], ball.r - 9);
              ball.vy = -8;
              ball.grounded = false;
              emitSnow(ball.x, ball.y, 16, "#fecdd3");
            }

            if (ob.x < -60) obstacles.splice(i, 1);
          }

          if (ball.r >= ball.targetR) {
            emitSnow(ball.x, ball.y, 24);
            completedBalls++;
            if (completedBalls >= 3) {
              initAssembleStage();
            } else {
              ball.r = START_RADII[completedBalls];
              ball.targetR = TARGET_RADII[completedBalls];
              ball.y = GROUND_Y - ball.r;
              ball.vy = 0;
              ball.grounded = true;
              obstacles = [];
              snowDrifts = [];
              updateUI();
            }
          }

          drawCleanSnowball(ball.x, ball.y, ball.r, ball.hurtTimer);

          const pct = Math.min(
            1,
            Math.max(
              0,
              (ball.r - START_RADII[completedBalls]) /
                (TARGET_RADII[completedBalls] - START_RADII[completedBalls])
            )
          );
          ctx.fillStyle = "rgba(10, 17, 34, 0.65)";
          ctx.beginPath();
          ctx.roundRect(140, 520, 280, 16, 8);
          ctx.fill();

          const barGrad = ctx.createLinearGradient(140, 0, 420, 0);
          barGrad.addColorStop(0, "#60a5fa");
          barGrad.addColorStop(1, "#f6c975");
          ctx.fillStyle = barGrad;
          ctx.beginPath();
          ctx.roundRect(140, 520, Math.max(12, 280 * pct), 16, 8);
          ctx.fill();
        } else if (phase === "assemble") {
          drawSkyAndGround(0);

          const nextOrder = getPlacedCount();
          const targetPos = getTargetSlotCoords(nextOrder);

          if (nextOrder < 3) {
            const slotR = [66, 48, 36][nextOrder];
            ctx.save();
            ctx.strokeStyle = "rgba(246, 201, 117, 0.7)";
            ctx.fillStyle = "rgba(246, 201, 117, 0.1)";
            ctx.lineWidth = 3;
            ctx.setLineDash([10, 8]);
            ctx.beginPath();
            ctx.arc(targetPos.x, targetPos.y, slotR, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          }

          for (const sb of stackBalls) {
            drawCleanSnowball(sb.x, sb.y, sb.r, 0);
            if (!sb.placed) {
              ctx.fillStyle = "rgba(15, 23, 42, 0.65)";
              ctx.font = "bold 17px system-ui, sans-serif";
              ctx.textAlign = "center";
              ctx.fillText(sb.label, sb.x, sb.y + sb.r + 22);
            }
          }

          if (wobbleWarning.timer > 0) {
            wobbleWarning.timer--;
            ctx.fillStyle = "#fca5a5";
            ctx.font = "bold 19px system-ui, sans-serif";
            ctx.textAlign = "center";
            ctx.fillText(wobbleWarning.text, wobbleWarning.x, wobbleWarning.y);
          }
        } else {
          drawSkyAndGround(0);
          lastHits = drawFinishedSnowman(W / 2, GROUND_Y);
        }

        ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
        for (const fl of bgSnow) {
          fl.y += fl.vy;
          fl.phase += 0.02;
          fl.x += Math.sin(fl.phase) * 0.5;
          if (fl.y > H) {
            fl.y = -6;
            fl.x = Math.random() * W;
          }
          ctx.beginPath();
          ctx.arc(fl.x, fl.y, fl.r, 0, Math.PI * 2);
          ctx.fill();
        }

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.25;
          p.alpha -= 0.03;
          if (p.alpha <= 0) {
            particles.splice(i, 1);
            continue;
          }
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }

        rafId = requestAnimationFrame(updateAndDraw);
      }

      function toCanvasPt(e) {
        const rect = canvas.getBoundingClientRect();
        return {
          x: ((e.clientX - rect.left) / rect.width) * W,
          y: ((e.clientY - rect.top) / rect.height) * H
        };
      }

      canvas.addEventListener("pointerdown", (e) => {
        const pt = toCanvasPt(e);

        if (phase === "roll") {
          jumpBall();
          return;
        }

        if (phase === "assemble") {
          for (let i = stackBalls.length - 1; i >= 0; i--) {
            const sb = stackBalls[i];
            if (!sb.placed && Math.hypot(pt.x - sb.x, pt.y - sb.y) <= sb.r + 14) {
              draggedBall = sb;
              dragOffset.x = pt.x - sb.x;
              dragOffset.y = pt.y - sb.y;
              canvas.setPointerCapture(e.pointerId);
              break;
            }
          }
          return;
        }

        if (phase === "done" && lastHits) {
          if (Math.hypot(pt.x - lastHits.hatHit.x, pt.y - lastHits.hatHit.y) <= lastHits.hatHit.r) {
            draggedProp = { key: "hat", startX: pt.x, startY: pt.y, orig: { ...propsOffset.hat } };
            canvas.setPointerCapture(e.pointerId);
          } else if (Math.hypot(pt.x - lastHits.noseHit.x, pt.y - lastHits.noseHit.y) <= lastHits.noseHit.r) {
            draggedProp = { key: "nose", startX: pt.x, startY: pt.y, orig: { ...propsOffset.nose } };
            canvas.setPointerCapture(e.pointerId);
          }
        }
      });

      canvas.addEventListener("pointermove", (e) => {
        const pt = toCanvasPt(e);

        if (phase === "assemble" && draggedBall) {
          draggedBall.x = Math.max(draggedBall.r, Math.min(W - draggedBall.r, pt.x - dragOffset.x));
          draggedBall.y = Math.max(draggedBall.r + 30, Math.min(GROUND_Y - draggedBall.r, pt.y - dragOffset.y));
          return;
        }

        if (phase === "done" && draggedProp) {
          const dx = Math.max(-24, Math.min(24, draggedProp.orig.dx + (pt.x - draggedProp.startX)));
          const dy = Math.max(-20, Math.min(20, draggedProp.orig.dy + (pt.y - draggedProp.startY)));
          propsOffset[draggedProp.key] = { dx, dy };
        }
      });

      function handlePointerRelease() {
        if (phase === "assemble" && draggedBall) {
          const nextOrder = getPlacedCount();
          const target = getTargetSlotCoords(nextOrder);
          const dist = Math.hypot(draggedBall.x - target.x, draggedBall.y - target.y);

          if (dist < 75) {
            if (draggedBall.order === nextOrder) {
              draggedBall.x = target.x;
              draggedBall.y = target.y;
              draggedBall.placed = true;
              emitSnow(target.x, target.y, 18);
              updateUI();

              if (getPlacedCount() === 3) {
                setTimeout(() => {
                  phase = "done";
                  emitSnow(W / 2, GROUND_Y - 120, 32, "#fef08a");
                  persistDone();
                  updateUI();
                }, 260);
              }
            } else {
              wobbleWarning = {
                text: "Сначала нужен ком побольше!",
                timer: 65,
                x: W / 2,
                y: 165
              };
              const homeX = [120, 280, 430][draggedBall.order];
              draggedBall.x = homeX;
              draggedBall.y = GROUND_Y - draggedBall.r;
              emitSnow(draggedBall.x, draggedBall.y, 10, "#fecdd3");
            }
          }
          draggedBall = null;
        }

        if (phase === "done" && draggedProp) {
          draggedProp = null;
          persistDone();
        }
      }

      canvas.addEventListener("pointerup", handlePointerRelease);
      canvas.addEventListener("pointercancel", handlePointerRelease);

      container.querySelector("#sm3HatBtn").addEventListener("click", () => {
        hatIdx = (hatIdx + 1) % HATS.length;
        persistDone();
      });
      container.querySelector("#sm3ScarfBtn").addEventListener("click", () => {
        scarfIdx = (scarfIdx + 1) % SCARVES.length;
        persistDone();
      });
      container.querySelector("#sm3NoseBtn").addEventListener("click", () => {
        noseIdx = (noseIdx + 1) % NOSES.length;
        persistDone();
      });
      container.querySelector("#sm3ResetBtn").addEventListener("click", () => {
        try {
          localStorage.removeItem(STORAGE_KEY);
          window.dispatchEvent(new CustomEvent("advent:creation-saved"));
        } catch (e) {}
        propsOffset = { hat: { dx: 0, dy: 0 }, nose: { dx: 0, dy: 0 }, eyes: { dx: 0, dy: 0 } };
        phase = "roll";
        resetRollStage();
        updateUI();
      });

      updateUI();
      rafId = requestAnimationFrame(updateAndDraw);
    }

    if (showRules) {
      renderRulesScreen();
    } else {
      renderGameScreen();
    }
  }
};
