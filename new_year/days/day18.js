window.ADVENT_DAY_18 = {
  text: "Ёлка из зимнего леса",
  icon: `
    <svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="d18Tree" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#34d399" />
          <stop offset="100%" stop-color="#065f46" />
        </linearGradient>
      </defs>
      <polygon points="60,12 36,42 46,42 28,66 92,66 74,42 84,42" fill="url(#d18Tree)" stroke="#d1fae5" stroke-width="2" />
      <polygon points="60,12 49,26 71,26" fill="#f8fafc" />
      <rect x="53" y="66" width="14" height="16" rx="2" fill="#78350f" />
    </svg>
  `,

  renderModal: function (container) {
    const STORAGE_KEY = "advent_day_18_completed_tree";
    let savedTreeIndex = null;
    try {
      const raw = window.localStorage && window.localStorage.getItem(STORAGE_KEY);
      if (raw !== null) {
        const parsed = Number(raw);
        if (Number.isInteger(parsed) && parsed >= 0 && parsed < 3) {
          savedTreeIndex = parsed;
        }
      }
    } catch (_) {}

    container.innerHTML = `
      <style>
        .d18-wrap {
          position: relative;
          width: 100%;
          max-width: 456px;
          margin: 0 auto;
          border-radius: 22px;
          overflow: hidden;
          background: #081018;
          border: 1px solid rgba(186, 230, 253, 0.24);
          box-shadow: 0 26px 60px rgba(0, 0, 0, 0.9);
          user-select: none;
          -webkit-user-select: none;
        }
        .d18-top {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 12px 15px 8px;
          background: linear-gradient(180deg, #132334 0%, #0a131e 100%);
        }
        .d18-title {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 0.88rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #e0f2fe;
        }
        .d18-stage {
          position: relative;
          width: 100%;
          height: 374px;
          touch-action: none;
          cursor: pointer;
        }
        .d18-wrap.is-finished .d18-stage {
          cursor: default;
          pointer-events: none;
        }
        .d18-canvas {
          width: 100%;
          height: 100%;
          display: block;
        }
        .d18-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 10px 14px;
          background: #081018;
          border-top: 1px solid rgba(186, 230, 253, 0.14);
          max-height: 64px;
          overflow: hidden;
          transition: opacity 0.35s ease, max-height 0.35s ease, padding 0.35s ease;
        }
        .d18-wrap.is-locked .d18-controls {
          opacity: 0;
          max-height: 0;
          padding-top: 0;
          padding-bottom: 0;
          border-top-color: transparent;
          pointer-events: none;
        }
        .d18-btn {
          padding: 7px 16px;
          border-radius: 999px;
          border: 1px solid rgba(186, 230, 253, 0.32);
          background: linear-gradient(180deg, #1d3952 0%, #0e1e2d 100%);
          color: #f0f9ff;
          font-size: 0.8rem;
          cursor: pointer;
        }
        .d18-btn:disabled {
          opacity: 0.35;
          cursor: default;
        }
        .d18-btn.primary {
          background: linear-gradient(180deg, #10b981 0%, #047857 100%);
          border-color: rgba(167, 243, 208, 0.5);
          font-weight: 600;
        }
        .d18-desk {
          padding: 10px 16px 14px;
          background: linear-gradient(180deg, #0d1926 0%, #050a11 100%);
          text-align: center;
        }
        .d18-status {
          font-size: 0.84rem;
          color: #dbeafe;
          line-height: 1.35;
        }
      </style>

      <div class="d18-wrap" id="d18Wrap">
        <div class="d18-top">
          <div class="d18-title">За новогодней ёлкой</div>
        </div>

        <div class="d18-stage" id="d18Stage">
          <canvas class="d18-canvas" id="d18Canvas" width="456" height="374"></canvas>
        </div>

        <div class="d18-controls" id="d18Controls">
          <button type="button" class="d18-btn" id="d18PrevBtn">←</button>
          <button type="button" class="d18-btn primary" id="d18TakeBtn">Забрать</button>
          <button type="button" class="d18-btn" id="d18NextBtn">→</button>
        </div>

        <div class="d18-desk">
          <div class="d18-status" id="d18Status">Свайпай влево/вправо, чтобы выбрать ёлку, и нажми «Забрать»</div>
        </div>
      </div>
    `;

    const wrap = container.querySelector("#d18Wrap");
    const stage = container.querySelector("#d18Stage");
    const canvas = container.querySelector("#d18Canvas");
    const ctx = canvas.getContext("2d");
    const prevBtn = container.querySelector("#d18PrevBtn");
    const nextBtn = container.querySelector("#d18NextBtn");
    const takeBtn = container.querySelector("#d18TakeBtn");
    const statusEl = container.querySelector("#d18Status");

    const W = canvas.width;
    const H = canvas.height;

    const GLASS = {
      w: W,
      h: Math.round((W * 8) / 16), // 228
      x: 0,
      y: 26,
    };

    const TREES = [
      { name: "Пышная северная", tiers: 4, widthScale: 1.0,  snow: 1.0,  hue: "emerald" },
      { name: "Высокая лесная",  tiers: 5, widthScale: 0.9,  snow: 0.88, hue: "pine" },
      { name: "Лапистая в инее", tiers: 4, widthScale: 1.12, snow: 1.0,  hue: "frost" },
    ];

    const snowFlakes = Array.from({ length: 76 }, (_, i) => ({
      x: (i * 59) % W,
      y: (i * 41) % H,
      r: 1.1 + (i % 3) * 1.0,
      spd: 0.6 + (i % 4) * 0.35,
      drift: (i % 7) * 0.25,
    }));

    let audioCtx = null;
    let phase = savedTreeIndex !== null ? "done" : "pick"; // pick -> drive -> done
    let treeIndex = savedTreeIndex !== null ? savedTreeIndex : 0;
    let treeTaken = savedTreeIndex !== null;
    let swipeStartX = null;

    let lane = 1;
    let laneVisual = 1;
    let steerAngle = 0;
    let driveProgress = savedTreeIndex !== null ? 1 : 0;
    let wiperPhase = 0;
    let wiperTimer = 0;
    let hitFlash = 0;
    let lastHitAt = 0;
    const rocks = [];
    let rockSpawnTimer = 0;

    if (phase === "done") {
      prevBtn.disabled = true;
      nextBtn.disabled = true;
      takeBtn.disabled = true;
      wrap.classList.add("is-locked", "is-finished");
      statusEl.textContent = "Ёлка уже дома! Игра пройдена, сыграть снова нельзя";
    }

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

    function playThudSound() {
      const ctx = ensureAudio();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(115, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.16);
      g.gain.setValueAtTime(0.36, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.17);
    }

    function traceWindshieldPath() {
      ctx.beginPath();
      ctx.rect(GLASS.x, GLASS.y, GLASS.w, GLASS.h);
    }

    function drawSnowFlakes() {
      ctx.fillStyle = "rgba(248, 250, 252, 0.76)";
      for (const f of snowFlakes) {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function drawTree(cx, baseY, tree, scale = 1.08) {
      ctx.save();
      ctx.translate(cx, baseY);
      ctx.scale(scale, scale);

      ctx.fillStyle = "rgba(4, 10, 18, 0.45)";
      ctx.beginPath();
      ctx.ellipse(0, 4, 56, 11, 0, 0, Math.PI * 2);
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

      const count = tree.tiers;
      for (let i = 0; i < count; i++) {
        const tNorm = i / (count - 1);
        const y = -28 - i * 32;
        const w = (76 - tNorm * 46) * tree.widthScale;
        const h = 48 - tNorm * 10;

        const g = ctx.createLinearGradient(0, y - h, 0, y);
        g.addColorStop(0, palette[0]);
        g.addColorStop(0.55, palette[1]);
        g.addColorStop(1, palette[2]);

        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(0, y - h);
        ctx.quadraticCurveTo(-w * 0.55, y - h * 0.35, -w, y);
        ctx.quadraticCurveTo(-w * 0.35, y + 10, 0, y + 3);
        ctx.quadraticCurveTo(w * 0.35, y + 10, w, y);
        ctx.quadraticCurveTo(w * 0.55, y - h * 0.35, 0, y - h);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = `rgba(241, 248, 255, ${0.9 * tree.snow})`;
        ctx.beginPath();
        ctx.moveTo(0, y - h);
        ctx.quadraticCurveTo(-w * 0.45, y - h * 0.3, -w * 0.72, y - h * 0.14);
        ctx.quadraticCurveTo(-w * 0.24, y - h * 0.34, 0, y - h * 0.14);
        ctx.quadraticCurveTo(w * 0.24, y - h * 0.34, w * 0.72, y - h * 0.14);
        ctx.quadraticCurveTo(w * 0.45, y - h * 0.3, 0, y - h);
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();
    }

    function drawPickScene() {
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, "#06101b");
      sky.addColorStop(0.6, "#13293d");
      sky.addColorStop(1, "#dbeafe");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      const moonGlow = ctx.createRadialGradient(384, 56, 4, 384, 56, 62);
      moonGlow.addColorStop(0, "rgba(248, 250, 252, 0.96)");
      moonGlow.addColorStop(0.35, "rgba(186, 230, 253, 0.24)");
      moonGlow.addColorStop(1, "rgba(186, 230, 253, 0)");
      ctx.fillStyle = moonGlow;
      ctx.beginPath();
      ctx.arc(384, 56, 62, 0, Math.PI * 2);
      ctx.fill();

      const snowGrad = ctx.createLinearGradient(0, 240, 0, H);
      snowGrad.addColorStop(0, "#e2e8f0");
      snowGrad.addColorStop(1, "#94a3b8");
      ctx.fillStyle = snowGrad;
      ctx.beginPath();
      ctx.moveTo(0, 260);
      ctx.quadraticCurveTo(W * 0.5, 236, W, 260);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();

      const tree = TREES[treeIndex];
      drawTree(W * 0.5, 326, tree, 1.06);
      drawSnowFlakes();

      ctx.fillStyle = "rgba(9, 18, 30, 0.72)";
      ctx.beginPath();
      ctx.roundRect(W * 0.5 - 92, 18, 184, 28, 14);
      ctx.fill();
      ctx.fillStyle = "#f0f9ff";
      ctx.font = "600 12.5px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText(`${treeIndex + 1}/3 · ${tree.name}`, W * 0.5, 36);
      ctx.textAlign = "left";
    }

    function drawCabinDriveScene() {
      const now = performance.now();
      const bobY = Math.sin(now * 0.009) * 1.6;
      const roll = -steerAngle * 0.035;
      const roadShift = -laneVisual * 48;

      ctx.save();
      ctx.translate(W * 0.5, H * 0.5 + bobY);
      ctx.rotate(roll);
      ctx.translate(-W * 0.5, -H * 0.5);

      ctx.fillStyle = "#080d14";
      ctx.fillRect(-40, -40, W + 80, H + 80);

      ctx.save();
      traceWindshieldPath();
      ctx.clip();

      const sky = ctx.createLinearGradient(0, GLASS.y, 0, GLASS.y + GLASS.h);
      sky.addColorStop(0, "#091829");
      sky.addColorStop(0.55, "#193147");
      sky.addColorStop(1, "#cbd5e1");
      ctx.fillStyle = sky;
      ctx.fillRect(GLASS.x, GLASS.y, GLASS.w, GLASS.h);

      const horizonY = GLASS.y + 104;
      const bottomY = GLASS.y + GLASS.h;
      ctx.fillStyle = "#94a3b8";
      ctx.fillRect(GLASS.x, horizonY, GLASS.w, bottomY - horizonY);

      const topCenter = W * 0.5 + roadShift * 0.22;
      const botCenter = W * 0.5 + roadShift;
      const topHalfW = 54;
      const botHalfW = 240;

      const topLeft = topCenter - topHalfW;
      const topRight = topCenter + topHalfW;
      const botLeft = botCenter - botHalfW;
      const botRight = botCenter + botHalfW;

      ctx.fillStyle = "#243040";
      ctx.beginPath();
      ctx.moveTo(topLeft, horizonY);
      ctx.lineTo(topRight, horizonY);
      ctx.lineTo(botRight, bottomY);
      ctx.lineTo(botLeft, bottomY);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "#f8fafc";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(topLeft, horizonY);
      ctx.lineTo(botLeft, bottomY);
      ctx.moveTo(topRight, horizonY);
      ctx.lineTo(botRight, bottomY);
      ctx.stroke();

      const scroll = (now * 0.09) % 48;
      ctx.strokeStyle = "rgba(253, 230, 138, 0.85)";
      ctx.lineWidth = 3;
      ctx.setLineDash([18, 28]);
      ctx.lineDashOffset = -scroll;
      ctx.beginPath();
      ctx.moveTo(topCenter, horizonY + 2);
      ctx.lineTo(botCenter, bottomY);
      ctx.stroke();
      ctx.setLineDash([]);

      for (const rk of rocks) {
        const t = rk.z;
        const y = lerp(horizonY + 12, bottomY - 24, t);
        const halfW = lerp(topHalfW, botHalfW, t);
        const centerX = lerp(topCenter, botCenter, t);
        const laneCenter = centerX + rk.lane * (halfW * 0.5);
        const rad = lerp(8, 30, t);

        const minX = centerX - halfW + rad * 1.1;
        const maxX = centerX + halfW - rad * 1.1;
        const rx = Math.max(minX, Math.min(maxX, laneCenter));

        ctx.fillStyle = "rgba(0, 0, 0, 0.42)";
        ctx.beginPath();
        ctx.ellipse(rx, y + rad * 0.65, rad * 1.2, rad * 0.38, 0, 0, Math.PI * 2);
        ctx.fill();

        const stoneGrad = ctx.createLinearGradient(rx - rad, y - rad, rx + rad, y + rad);
        stoneGrad.addColorStop(0, "#cbd5e1");
        stoneGrad.addColorStop(0.5, "#64748b");
        stoneGrad.addColorStop(1, "#1e293b");
        ctx.fillStyle = stoneGrad;
        ctx.beginPath();
        ctx.moveTo(rx - rad * 1.05, y + rad * 0.48);
        ctx.lineTo(rx - rad * 0.72, y - rad * 0.82);
        ctx.lineTo(rx + rad * 0.25, y - rad * 1.02);
        ctx.lineTo(rx + rad * 1.12, y - rad * 0.15);
        ctx.lineTo(rx + rad * 0.92, y + rad * 0.52);
        ctx.closePath();
        ctx.fill();
      }

      drawSnowFlakes();

      const wAng = -0.88 + Math.sin(wiperPhase) * 0.88;
      [152, 304].forEach((wx) => {
        ctx.save();
        ctx.translate(wx, GLASS.y + GLASS.h - 4);
        ctx.rotate(wAng);
        ctx.strokeStyle = "#0b111a";
        ctx.lineWidth = 4;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -112);
        ctx.stroke();
        ctx.restore();
      });

      if (hitFlash > 0.01) {
        ctx.fillStyle = `rgba(248, 113, 113, ${hitFlash * 0.36})`;
        ctx.fillRect(GLASS.x, GLASS.y, GLASS.w, GLASS.h);
      }

      ctx.restore();

      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, GLASS.y + GLASS.h);
      ctx.lineTo(W, GLASS.y + GLASS.h);
      ctx.stroke();

      const dashGrad = ctx.createLinearGradient(0, GLASS.y + GLASS.h, 0, H + 30);
      dashGrad.addColorStop(0, "#243040");
      dashGrad.addColorStop(0.45, "#151d28");
      dashGrad.addColorStop(1, "#080c12");
      ctx.fillStyle = dashGrad;
      ctx.beginPath();
      ctx.moveTo(-30, GLASS.y + GLASS.h + 12);
      ctx.quadraticCurveTo(W * 0.5, GLASS.y + GLASS.h - 14, W + 30, GLASS.y + GLASS.h + 12);
      ctx.lineTo(W + 30, H + 30);
      ctx.lineTo(-30, H + 30);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#0f1722";
      ctx.beginPath();
      ctx.roundRect(256, 256, 148, 42, 16);
      ctx.fill();

      ctx.fillStyle = "#0b1928";
      ctx.beginPath();
      ctx.roundRect(274, 266, 112, 24, 10);
      ctx.fill();
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(286, 284);
      ctx.lineTo(312, 272);
      ctx.stroke();
      ctx.fillStyle = "#34d399";
      ctx.font = "600 10px monospace";
      ctx.fillText("48 KM/H", 330, 282);

      ctx.fillStyle = "#111824";
      ctx.beginPath();
      ctx.roundRect(166, 282, 76, 98, 10);
      ctx.fill();
      ctx.fillStyle = "#1e293b";
      ctx.beginPath();
      ctx.roundRect(176, 294, 56, 30, 5);
      ctx.fill();

      ctx.save();
      ctx.translate(330, 338);
      ctx.rotate(steerAngle);

      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 11;
      ctx.beginPath();
      ctx.arc(0, 0, 48, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, 53, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(-45, 0);
      ctx.lineTo(45, 0);
      ctx.moveTo(0, 4);
      ctx.lineTo(0, 46);
      ctx.stroke();

      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.restore();

      ctx.fillStyle = "rgba(9, 18, 30, 0.72)";
      ctx.beginPath();
      ctx.roundRect(W * 0.5 - 76, 10, 152, 7, 4);
      ctx.fill();
      ctx.fillStyle = "#34d399";
      ctx.beginPath();
      ctx.roundRect(W * 0.5 - 76, 10, 152 * driveProgress, 7, 4);
      ctx.fill();
    }

    function drawDoneScene() {
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#12263a");
      bg.addColorStop(1, "#070e17");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      const glow = ctx.createRadialGradient(W * 0.5, 205, 12, W * 0.5, 205, 150);
      glow.addColorStop(0, "rgba(251, 191, 36, 0.25)");
      glow.addColorStop(1, "rgba(251, 191, 36, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(W * 0.5, 205, 150, 0, Math.PI * 2);
      ctx.fill();

      drawTree(W * 0.5, 326, TREES[treeIndex], 1.12);
      drawSnowFlakes();
    }

    function restartDrive() {
      if (phase !== "drive") return;
      lane = 1;
      laneVisual = 1;
      steerAngle = 0;
      driveProgress = 0;
      rocks.length = 0;
      rockSpawnTimer = 45;
      hitFlash = 1;
      playThudSound();
      if (navigator.vibrate) navigator.vibrate(40);
      statusEl.textContent = "Врезались в камень! Начинаем поездку заново";
    }

    function lockGameForever() {
      phase = "done";
      treeTaken = true;
      driveProgress = 1;
      rocks.length = 0;
      swipeStartX = null;
      prevBtn.disabled = true;
      nextBtn.disabled = true;
      takeBtn.disabled = true;
      wrap.classList.add("is-locked", "is-finished");
      statusEl.textContent = "Ёлка уже дома! Игра пройдена, сыграть снова нельзя";
      try {
        window.localStorage && window.localStorage.setItem(STORAGE_KEY, String(treeIndex));
      } catch (_) {}
    }

    function updateSimulation() {
      hitFlash = Math.max(0, hitFlash - 0.04);

      const wind = phase === "drive" ? 1.5 : 0.55;
      for (const f of snowFlakes) {
        f.x += wind + Math.sin(performance.now() * 0.002 + f.drift) * 0.3;
        f.y += f.spd * (phase === "drive" ? 1.35 : 1);
        if (f.x > W + 8) f.x = -8;
        if (f.y > H + 8) { f.y = -8; f.x = Math.random() * W; }
      }

      if (phase === "drive") {
        const prevVisual = laneVisual;
        laneVisual = lerp(laneVisual, lane, 0.14);
        const turnDelta = laneVisual - prevVisual;
        const targetSteer = Math.max(-0.95, Math.min(0.95, turnDelta * 7.5 + (lane - laneVisual) * 0.45));
        steerAngle = lerp(steerAngle, targetSteer, 0.24);

        wiperTimer += 0.011;
        if (Math.sin(wiperTimer) > 0.72) wiperPhase += 0.22;

        rockSpawnTimer++;
        if (rockSpawnTimer >= 98) {
          rockSpawnTimer = 0;
          const chosen = Math.random() < 0.5 ? -1 : 1;
          rocks.push({ lane: chosen, z: 0 });
        }

        for (let i = rocks.length - 1; i >= 0; i--) {
          const rk = rocks[i];
          rk.z += 0.0115;
          if (rk.z >= 0.86 && rk.z <= 1.06 && rk.lane === lane) {
            const nowMs = performance.now();
            if (nowMs - lastHitAt > 400) {
              lastHitAt = nowMs;
              restartDrive();
              return;
            }
          }
          if (rk.z >= 1.15) rocks.splice(i, 1);
        }

        driveProgress = Math.min(1, driveProgress + 0.0011);
        if (driveProgress >= 1) {
          lockGameForever();
        }
      }
    }

    function drawScene() {
      updateSimulation();
      if (phase === "pick") drawPickScene();
      else if (phase === "drive") drawCabinDriveScene();
      else drawDoneScene();
    }

    function cycleTree(delta) {
      if (phase !== "pick" || treeTaken) return;
      treeIndex = (treeIndex + delta + TREES.length) % TREES.length;
      statusEl.textContent = `Смотрим: ${TREES[treeIndex].name} — нажми «Забрать»`;
    }

    prevBtn.addEventListener("click", () => cycleTree(-1));
    nextBtn.addEventListener("click", () => cycleTree(1));

    takeBtn.addEventListener("click", () => {
      if (phase !== "pick" || treeTaken) return;
      treeTaken = true;
      prevBtn.disabled = true;
      nextBtn.disabled = true;
      takeBtn.disabled = true;
      ensureAudio();
      phase = "drive";
      lane = 1;
      laneVisual = 1;
      steerAngle = 0;
      driveProgress = 0;
      rocks.length = 0;
      rockSpawnTimer = 45;
      wrap.classList.add("is-locked");
      statusEl.textContent = "Ёлка забрана! Едем домой — свайпай между полосами от камней";
    });

    stage.addEventListener("pointerdown", (e) => {
      if (phase === "done") return;
      e.preventDefault();
      ensureAudio();
      const rect = stage.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * W;
      swipeStartX = x;

      if (phase === "drive") {
        lane = x < W * 0.5 ? -1 : 1;
      }
    });

    stage.addEventListener("pointermove", (e) => {
      if (swipeStartX === null || phase === "done") return;
      const rect = stage.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * W;
      const dx = x - swipeStartX;

      if (phase === "pick" && !treeTaken && Math.abs(dx) > 46) {
        cycleTree(dx < 0 ? 1 : -1);
        swipeStartX = x;
      } else if (phase === "drive" && Math.abs(dx) > 42) {
        lane = dx < 0 ? -1 : 1;
        swipeStartX = x;
      }
    });

    const clearSwipe = () => { swipeStartX = null; };
    stage.addEventListener("pointerup", clearSwipe);
    stage.addEventListener("pointercancel", clearSwipe);

    let rafId = null;
    function loop() {
      drawScene();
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