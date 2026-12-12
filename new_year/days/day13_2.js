window.ADVENT_DAY_13_2 = {
  text: "Почисти мандарин",
  fortune: "Осторожно с брызгами — сочная клякса может залить экран в самый неподходящий момент.",
  icon: `
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="40" cy="64" rx="28" ry="7" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
      <ellipse cx="40" cy="62" rx="21" ry="4.5" fill="#f8fafc"/>
      <circle cx="40" cy="40" r="19" fill="#fb923c" stroke="#ea580c" stroke-width="2"/>
      <path d="M27 28 C33 23, 45 23, 52 29" stroke="#ffedd5" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M40 21 C38 15, 43 11, 47 13" stroke="#22c55e" stroke-width="2.6" stroke-linecap="round"/>
      <ellipse cx="42" cy="15" rx="5.5" ry="2.8" transform="rotate(-22 42 15)" fill="#4ade80"/>
      <circle cx="56" cy="24" r="2.2" fill="#fde047"/>
      <circle cx="61" cy="30" r="1.5" fill="#fde047"/>
    </svg>
  `,
  renderModal(container) {
    const STORAGE_KEY = "advent_day_13_2_completed";

    function loadSavedCompleted() {
      try {
        return localStorage.getItem(STORAGE_KEY) === "1";
      } catch (_) {
        return false;
      }
    }

    function saveCompletedState() {
      try {
        localStorage.setItem(STORAGE_KEY, "1");
      } catch (_) {
        // Игнорируем ошибки доступа к localStorage
      }
    }

    container.innerHTML = "";

    const wrap = document.createElement("div");
    wrap.style.cssText = `
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      width: 100%;
      max-width: 440px;
      margin: 0 auto;
      user-select: none;
      -webkit-user-select: none;
    `;

    const statusBar = document.createElement("div");
    statusBar.style.cssText = `
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      font-size: 0.9rem;
      color: #f8fafc;
      background: rgba(15, 23, 42, 0.55);
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 12px;
      padding: 8px 12px;
    `;

    const sideBadge = document.createElement("span");
    sideBadge.style.fontWeight = "700";

    const progressBadge = document.createElement("span");
    progressBadge.style.color = "#fde047";

    statusBar.appendChild(sideBadge);
    statusBar.appendChild(progressBadge);

    const hintText = document.createElement("div");
    hintText.style.cssText = `
      font-size: 0.85rem;
      color: #e2e8f0;
      text-align: center;
      min-height: 20px;
    `;

    const stage = document.createElement("div");
    stage.style.cssText = `
      position: relative;
      width: 100%;
      aspect-ratio: 4 / 3;
      max-height: 330px;
      border-radius: 18px;
      overflow: hidden;
      background: radial-gradient(circle at 50% 35%, #2b354b 0%, #151c2c 100%);
      border: 1px solid rgba(255, 255, 255, 0.14);
      touch-action: none;
    `;

    const canvas = document.createElement("canvas");
    const baseWidth = 440;
    const baseHeight = 330;
    canvas.width = baseWidth;
    canvas.height = baseHeight;
    canvas.style.cssText = `
      width: 100%;
      height: 100%;
      display: block;
      cursor: grab;
    `;

    const actionRow = document.createElement("div");
    actionRow.style.cssText = `
      display: flex;
      gap: 10px;
      justify-content: center;
      flex-wrap: wrap;
      min-height: 36px;
    `;

    const flipBtn = document.createElement("button");
    flipBtn.type = "button";
    flipBtn.textContent = "Перевернуть мандарин";
    flipBtn.style.cssText = `
      display: none;
      padding: 8px 16px;
      border-radius: 999px;
      border: none;
      background: linear-gradient(135deg, #f59e0b, #ea580c);
      color: #fff;
      font-weight: 700;
      font-size: 0.9rem;
      cursor: pointer;
      box-shadow: 0 6px 18px rgba(234, 88, 12, 0.4);
    `;

    actionRow.appendChild(flipBtn);

    stage.appendChild(canvas);
    wrap.appendChild(statusBar);
    wrap.appendChild(hintText);
    wrap.appendChild(stage);
    wrap.appendChild(actionRow);
    container.appendChild(wrap);

    const ctx = canvas.getContext("2d");
    const cx = baseWidth / 2;
    const plateY = 238;
    const fruitRadius = 64;
    const cy = plateY - 2 - fruitRadius;

    const MAX_REMAINING_PEEL = 0.05;
    const MASK_SIZE = 128;
    const SPEED_SNAP_THRESHOLD = 19;
    const MAX_SPLASHES_TOTAL = 2;

    const initiallyCompleted = loadSavedCompleted();

    let currentSide = initiallyCompleted ? 2 : 1;
    let flipAngle = 0;
    let isFlipping = false;
    let isCompleted = initiallyCompleted;

    let splashesTriggeredTotal = 0;
    let splashTriggerBudgets = {
      1: [0.35, 0.72],
      2: [0.35, 0.72]
    };
    let activeSplashes = [];
    let flyingSprays = [];
    let detachedPeelFlakes = [];

    let isPeeling = false;
    let lastPointer = null;
    let activeFlap = null;
    let wipingSplashId = null;

    const peelPores = [];
    for (let i = 0; i < 150; i++) {
      const ang = ((i * 137.508) % 360) * (Math.PI / 180);
      const rad = Math.sqrt((i + 0.5) / 150) * (fruitRadius - 4);
      peelPores.push({
        dx: Math.cos(ang) * rad,
        dy: Math.sin(ang) * rad,
        r: 0.9 + (i % 3) * 0.45
      });
    }

    const peelLayerCanvas = document.createElement("canvas");
    peelLayerCanvas.width = fruitRadius * 2;
    peelLayerCanvas.height = fruitRadius * 2;
    const peelLayerCtx = peelLayerCanvas.getContext("2d");

    function canCleanMandarin() {
      return !isCompleted && !(sideStates[1].finished && sideStates[2].finished);
    }

    function markFullMandarinCompleted() {
      if (!isCompleted) {
        isCompleted = true;
        isPeeling = false;
        activeFlap = null;
        saveCompletedState();
      }
    }

    function syncCursorState() {
      if (isCompleted || !canCleanMandarin()) {
        canvas.style.cursor = "default";
      } else if (activeSplashes.length > 0) {
        canvas.style.cursor = "pointer";
      } else {
        canvas.style.cursor = "grab";
      }
    }

    function rebuildPeelLayerForSide(side) {
      const st = sideStates[side];
      const size = fruitRadius * 2;
      peelLayerCtx.clearRect(0, 0, size, size);

      if (st.finished || st.cleared >= st.total) return;

      peelLayerCtx.save();
      const peelGrad = peelLayerCtx.createRadialGradient(
        size * 0.35,
        size * 0.32,
        4,
        fruitRadius,
        fruitRadius,
        fruitRadius
      );
      peelGrad.addColorStop(0, "#fb923c");
      peelGrad.addColorStop(0.55, "#f97316");
      peelGrad.addColorStop(1, "#c2410c");

      peelLayerCtx.beginPath();
      peelLayerCtx.arc(fruitRadius, fruitRadius, fruitRadius - 0.5, 0, Math.PI * 2);
      peelLayerCtx.fillStyle = peelGrad;
      peelLayerCtx.fill();

      peelLayerCtx.fillStyle = "rgba(124, 45, 18, 0.36)";
      for (const pore of peelPores) {
        peelLayerCtx.beginPath();
        peelLayerCtx.arc(fruitRadius + pore.dx, fruitRadius + pore.dy, pore.r, 0, Math.PI * 2);
        peelLayerCtx.fill();
      }

      peelLayerCtx.globalCompositeOperation = "destination-out";
      peelLayerCtx.fillStyle = "rgba(0, 0, 0, 1)";
      const cellW = size / MASK_SIZE;
      const cellH = size / MASK_SIZE;
      for (let v = 0; v < MASK_SIZE; v++) {
        for (let u = 0; u < MASK_SIZE; u++) {
          if (st.grid[v * MASK_SIZE + u] === 0) {
            peelLayerCtx.fillRect(
              Math.floor(u * cellW),
              Math.floor(v * cellH),
              Math.ceil(cellW + 0.5),
              Math.ceil(cellH + 0.5)
            );
          }
        }
      }
      peelLayerCtx.restore();
    }

    function createSideState(finishedInitially = false) {
      const grid = new Uint8Array(MASK_SIZE * MASK_SIZE);
      const circleMask = new Uint8Array(MASK_SIZE * MASK_SIZE);
      const half = (MASK_SIZE - 1) / 2;
      let totalFruitCells = 0;

      for (let v = 0; v < MASK_SIZE; v++) {
        const dy = (v - half) / half;
        for (let u = 0; u < MASK_SIZE; u++) {
          const dx = (u - half) / half;
          const idx = v * MASK_SIZE + u;
          if (dx * dx + dy * dy <= 1.0) {
            circleMask[idx] = 1;
            grid[idx] = finishedInitially ? 0 : 1;
            totalFruitCells += 1;
          }
        }
      }

      return {
        grid,
        circleMask,
        cleared: finishedInitially ? totalFruitCells : 0,
        total: totalFruitCells,
        finished: finishedInitially
      };
    }

    let sideStates = {
      1: createSideState(initiallyCompleted),
      2: createSideState(initiallyCompleted)
    };

    function getSideClearedFraction(side) {
      const st = sideStates[side];
      if (st.finished) return 1;
      return Math.min(1, st.cleared / st.total);
    }

    function getSideRemainingPeelFraction(side) {
      const st = sideStates[side];
      if (st.finished) return 0;
      return Math.max(0, 1 - st.cleared / st.total);
    }

    function getDisplayedPercent() {
      const c1 = getSideClearedFraction(1);
      const c2 = getSideClearedFraction(2);
      if (isCompleted || (sideStates[1].finished && sideStates[2].finished)) return 100;
      return Math.min(100, Math.round(((c1 + c2) / 2) * 100));
    }

    function finishSideCompletely(side) {
      const st = sideStates[side];
      st.finished = true;
      st.cleared = st.total;
      st.grid.fill(0);
      rebuildPeelLayerForSide(side);
      if (sideStates[1].finished && sideStates[2].finished) {
        markFullMandarinCompleted();
      }
    }

    function erasePeelAt(canvasX, canvasY, radiusPx) {
      if (!canCleanMandarin()) return;
      const st = sideStates[currentSide];
      if (st.finished) return;

      const left = cx - fruitRadius;
      const top = cy - fruitRadius;
      const diameter = fruitRadius * 2;

      const uCenter = ((canvasX - left) / diameter) * MASK_SIZE;
      const vCenter = ((canvasY - top) / diameter) * MASK_SIZE;
      const uRad = (radiusPx / diameter) * MASK_SIZE;

      const minU = Math.max(0, Math.floor(uCenter - uRad));
      const maxU = Math.min(MASK_SIZE - 1, Math.ceil(uCenter + uRad));
      const minV = Math.max(0, Math.floor(vCenter - uRad));
      const maxV = Math.min(MASK_SIZE - 1, Math.ceil(vCenter + uRad));

      const rSq = uRad * uRad;
      let changed = false;

      for (let v = minV; v <= maxV; v++) {
        const dv = v - vCenter;
        for (let u = minU; u <= maxU; u++) {
          const du = u - uCenter;
          if (du * du + dv * dv <= rSq) {
            const idx = v * MASK_SIZE + u;
            if (st.circleMask[idx] === 1 && st.grid[idx] === 1) {
              st.grid[idx] = 0;
              st.cleared += 1;
              changed = true;
            }
          }
        }
      }

      if (getSideRemainingPeelFraction(currentSide) <= MAX_REMAINING_PEEL) {
        finishSideCompletely(currentSide);
        return;
      }

      if (changed) {
        peelLayerCtx.save();
        peelLayerCtx.globalCompositeOperation = "destination-out";
        peelLayerCtx.beginPath();
        peelLayerCtx.arc(canvasX - left, canvasY - top, radiusPx, 0, Math.PI * 2);
        peelLayerCtx.fill();
        peelLayerCtx.restore();
      }
    }

    function spawnDetachedFlake(x, y, vx, vy) {
      detachedPeelFlakes.push({
        x,
        y,
        vx: vx * 0.3 + (Math.random() - 0.5) * 2.0,
        vy: vy * 0.3 - 1.1 + (Math.random() - 0.5) * 1.4,
        w: 15 + Math.random() * 12,
        h: 8 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.1,
        alpha: 0.9
      });
    }

    const FULL_AREA_MAIN_POLY = [
      [0.4234, 0.0925], [0.3974, 0.1464], [0.3766, 0.1387], [0.3584, 0.1484],
      [0.3429, 0.1888], [0.3273, 0.1888], [0.3273, 0.1618], [0.3299, 0.2370],
      [0.3091, 0.2813], [0.3610, 0.3218], [0.3325, 0.3699], [0.3636, 0.3622],
      [0.3584, 0.3892], [0.4182, 0.3449], [0.4390, 0.3776], [0.4597, 0.3834],
      [0.4649, 0.4085], [0.4857, 0.4027], [0.4831, 0.3796], [0.5455, 0.4046],
      [0.5273, 0.3776], [0.5818, 0.3507], [0.5844, 0.3025], [0.6208, 0.2659],
      [0.6000, 0.2216], [0.6338, 0.2216], [0.6182, 0.1927], [0.6312, 0.1753],
      [0.6130, 0.1715], [0.6182, 0.1965], [0.6000, 0.2100], [0.5922, 0.1965],
      [0.5714, 0.1965], [0.5792, 0.1830], [0.5636, 0.1985], [0.5506, 0.1773],
      [0.5429, 0.1888], [0.5377, 0.1792], [0.4857, 0.1965], [0.4494, 0.1734],
      [0.4701, 0.1503], [0.4364, 0.1715], [0.4260, 0.1657]
    ];

    const FULL_AREA_DROPS = [
      [0.3831, 0.4499, 0.0678], [0.5195, 0.4750, 0.0363], [0.2672, 0.9442, 0.0236],
      [0.3221, 0.6917, 0.0276], [0.2515, 0.7761, 0.0240], [0.2952, 0.5470, 0.0172],
      [0.8403, 0.3276, 0.0199], [0.0857, 0.5106, 0.0166], [0.9662, 0.4971, 0.0238],
      [0.7095, 0.3292, 0.0174], [0.3936, 0.5311, 0.0162], [0.2675, 0.2919, 0.0138],
      [0.6473, 0.2805, 0.0167], [0.8834, 0.3593, 0.0146], [0.7792, 0.3776, 0.0139],
      [0.8887, 0.4531, 0.0128], [0.2117, 0.5077, 0.0116], [0.6406, 0.1347, 0.0118],
      [0.8143, 0.4008, 0.0108], [0.3714, 0.6060, 0.0121], [0.7779, 0.2861, 0.0137],
      [0.6260, 0.0645, 0.0095], [0.4532, 0.5485, 0.0098], [0.6875, 0.1143, 0.0104],
      [0.8961, 0.3979, 0.0095], [0.7162, 0.0438, 0.0089], [0.3156, 0.1138, 0.0137],
      [0.6460, 0.0079, 0.0082]
    ];

    function spawnJuiceSplash(originX, originY) {
      if (splashesTriggeredTotal >= MAX_SPLASHES_TOTAL) return;
      splashesTriggeredTotal += 1;

      for (let i = 0; i < 16; i++) {
        const ang = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.3;
        const spd = 2.2 + Math.random() * 4.5;
        flyingSprays.push({
          x: originX,
          y: originY,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 1.1,
          r: 2.2 + Math.random() * 3.5,
          alpha: 0.65
        });
      }

      activeSplashes.push({
        id: Date.now() + Math.random(),
        wipeProgress: 0
      });
    }

    function updateUiStatus() {
      const pct = getDisplayedPercent();
      sideBadge.textContent = `Сторона ${currentSide} из 2`;
      progressBadge.textContent = `Почищено: ${pct}%`;
      syncCursorState();

      if (isCompleted || !canCleanMandarin()) {
        hintText.textContent = "Мандарин полностью очищен — больше чистить нельзя.";
        flipBtn.style.display = "none";
        return;
      }

      if (activeSplashes.length > 0) {
        hintText.textContent = "Брызги сока на экране! Проведи пальцем по кляксе, чтобы вытереть.";
        flipBtn.style.display = "none";
        return;
      }

      if (sideStates[1].finished && currentSide === 1) {
        hintText.textContent = "Первая сторона очищена! Переверни мандарин.";
        flipBtn.style.display = "inline-block";
      } else {
        hintText.textContent = "Веди по кожуре — дочисти сторону, чтобы перевернуть мандарин.";
        flipBtn.style.display = "none";
      }
    }

    function triggerFlipToSide2() {
      if (isFlipping || currentSide !== 1 || !sideStates[1].finished || activeSplashes.length > 0 || !canCleanMandarin()) return;
      isFlipping = true;
      flipBtn.style.display = "none";
      isPeeling = false;
      activeFlap = null;
      flipAngle = 0;

      const duration = 560;
      const startTime = performance.now();
      let switchedSide = false;

      const easeInOutCubic = (t) =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      const anim = (now) => {
        const rawT = Math.min(1, (now - startTime) / duration);
        const easedT = easeInOutCubic(rawT);
        flipAngle = easedT * Math.PI;

        if (!switchedSide && flipAngle >= Math.PI / 2) {
          switchedSide = true;
          currentSide = 2;
          detachedPeelFlakes = [];
          rebuildPeelLayerForSide(2);
        }

        if (rawT < 1) {
          requestAnimationFrame(anim);
        } else {
          flipAngle = 0;
          isFlipping = false;
          updateUiStatus();
        }
      };

      requestAnimationFrame(anim);
    }

    flipBtn.addEventListener("click", triggerFlipToSide2);

    function getCanvasPoint(evt) {
      const rect = canvas.getBoundingClientRect();
      const scaleX = baseWidth / rect.width;
      const scaleY = baseHeight / rect.height;
      return {
        x: (evt.clientX - rect.left) * scaleX,
        y: (evt.clientY - rect.top) * scaleY
      };
    }

    function findSplashAtPoint() {
      return activeSplashes.length > 0 ? activeSplashes[activeSplashes.length - 1] : null;
    }

    canvas.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      const pt = getCanvasPoint(e);
      lastPointer = pt;

      if (isFlipping || !canCleanMandarin()) {
        updateUiStatus();
        return;
      }

      const hitSplash = findSplashAtPoint(pt);
      if (hitSplash) {
        wipingSplashId = hitSplash.id;
        return;
      }

      if (activeSplashes.length > 0) {
        hintText.textContent = "Сначала сотри кляксу сока с экрана!";
        return;
      }

      if (sideStates[currentSide].finished) return;

      const distFromCenter = Math.hypot(pt.x - cx, pt.y - cy);
      if (distFromCenter <= fruitRadius + 16) {
        isPeeling = true;
        activeFlap = {
          anchorX: pt.x,
          anchorY: pt.y,
          tipX: pt.x,
          tipY: pt.y,
          progress: 0.15
        };
        erasePeelAt(pt.x, pt.y, 14);
        updateUiStatus();
      }
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!lastPointer || isFlipping || !canCleanMandarin()) return;
      const pt = getCanvasPoint(e);
      const dx = pt.x - lastPointer.x;
      const dy = pt.y - lastPointer.y;
      const stepDist = Math.hypot(dx, dy);
      lastPointer = pt;

      if (wipingSplashId !== null) {
        const splash = activeSplashes.find((s) => s.id === wipingSplashId);
        if (splash && stepDist > 1) {
          splash.wipeProgress = Math.min(1, splash.wipeProgress + stepDist / 260);
          if (splash.wipeProgress >= 1) {
            activeSplashes = activeSplashes.filter((s) => s.id !== wipingSplashId);
            wipingSplashId = null;
            updateUiStatus();
          }
        }
        return;
      }

      if (activeSplashes.length > 0 || !isPeeling || !activeFlap) return;

      if (stepDist > SPEED_SNAP_THRESHOLD) {
        spawnDetachedFlake(pt.x, pt.y, dx, dy);
        isPeeling = false;
        activeFlap = null;
        hintText.textContent = "Кожура порвалась от резкого рывка — подхвати в другом месте.";
        return;
      }

      erasePeelAt(pt.x, pt.y, 15);
      if (!activeFlap || !canCleanMandarin()) {
        updateUiStatus();
        return;
      }

      activeFlap.tipX = pt.x;
      activeFlap.tipY = pt.y;
      activeFlap.progress = Math.min(1, activeFlap.progress + stepDist / 85);

      const clearedFrac = getSideClearedFraction(currentSide);
      const budgets = splashTriggerBudgets[currentSide] || [];
      if (splashesTriggeredTotal < MAX_SPLASHES_TOTAL && budgets.length > 0) {
        if (clearedFrac >= budgets[0]) {
          budgets.shift();
          spawnDetachedFlake(pt.x, pt.y, dx, dy);
          isPeeling = false;
          activeFlap = null;
          spawnJuiceSplash(pt.x, pt.y);
          updateUiStatus();
          return;
        }
      }

      if (sideStates[currentSide].finished) {
        isPeeling = false;
        activeFlap = null;
        if (currentSide === 2 && sideStates[1].finished) {
          markFullMandarinCompleted();
        }
      }

      updateUiStatus();
    });

    const releasePointer = (e) => {
      if (canvas.hasPointerCapture && canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
      if (canCleanMandarin() && activeFlap && activeFlap.progress > 0.35) {
        spawnDetachedFlake(activeFlap.tipX, activeFlap.tipY, 0, -1);
      }
      isPeeling = false;
      activeFlap = null;
      lastPointer = null;
      wipingSplashId = null;
    };

    canvas.addEventListener("pointerup", releasePointer);
    canvas.addEventListener("pointercancel", releasePointer);

    function drawPlate(flipFactor) {
      const shadowScaleX = 1 - 0.14 * Math.sin(flipFactor * Math.PI);
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(cx, plateY + 10, 122 * shadowScaleX, 22, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(8, 12, 24, 0.52)";
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(cx, plateY, 114, 19, 0, 0, Math.PI * 2);
      const plateGrad = ctx.createLinearGradient(cx - 114, plateY - 19, cx + 114, plateY + 19);
      plateGrad.addColorStop(0, "#f8fafc");
      plateGrad.addColorStop(0.6, "#e2e8f0");
      plateGrad.addColorStop(1, "#cbd5e1");
      ctx.fillStyle = plateGrad;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#94a3b8";
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(cx, plateY - 1, 74, 10, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(148, 163, 184, 0.55)";
      ctx.lineWidth = 1.3;
      ctx.stroke();
      ctx.restore();
    }

    function drawMandarinFruitUnderPeel() {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, fruitRadius, 0, Math.PI * 2);
      ctx.clip();

      const baseGrad = ctx.createLinearGradient(cx - fruitRadius, cy - fruitRadius, cx + fruitRadius, cy + fruitRadius);
      baseGrad.addColorStop(0, "#fde047");
      baseGrad.addColorStop(0.5, "#facc15");
      baseGrad.addColorStop(1, "#eab308");
      ctx.fillStyle = baseGrad;
      ctx.fillRect(cx - fruitRadius, cy - fruitRadius, fruitRadius * 2, fruitRadius * 2);

      const arcsData = [
        { s: 0, r: 64 },
        { s: -56 / 3, r: 200 / 3 },
        { s: 56 / 3, r: 200 / 3 },
        { s: -48, r: 80 },
        { s: 48, r: 80 },
        { s: -120, r: 136 },
        { s: 120, r: 136 }
      ];

      ctx.strokeStyle = "rgba(254, 249, 195, 0.92)";
      ctx.lineWidth = 2.3;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (const { s, r } of arcsData) {
        ctx.beginPath();
        ctx.arc(cx + s, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      const shineGrad = ctx.createRadialGradient(cx - 22, cy - 22, 4, cx - 16, cy - 16, fruitRadius * 0.85);
      shineGrad.addColorStop(0, "rgba(255, 255, 255, 0.22)");
      shineGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = shineGrad;
      ctx.fillRect(cx - fruitRadius, cy - fruitRadius, fruitRadius * 2, fruitRadius * 2);

      ctx.restore();
    }

    function drawRemainingPeel() {
      const st = sideStates[currentSide];
      if (isCompleted || st.finished || st.cleared >= st.total) return;

      ctx.drawImage(
        peelLayerCanvas,
        cx - fruitRadius,
        cy - fruitRadius,
        fruitRadius * 2,
        fruitRadius * 2
      );
    }

    function drawVolumeShadingOverlay(angle) {
      const edgeShade = Math.sin(angle) * 0.42;
      const liftY = -Math.sin(angle) * 7;

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy + liftY * 0.25, fruitRadius, 0, Math.PI * 2);
      ctx.clip();

      const rimGrad = ctx.createLinearGradient(
        cx - fruitRadius,
        cy,
        cx + fruitRadius,
        cy
      );
      rimGrad.addColorStop(0, `rgba(15, 23, 42, ${Math.max(0.08, edgeShade)})`);
      rimGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.04)");
      rimGrad.addColorStop(1, `rgba(15, 23, 42, ${Math.max(0.08, edgeShade * 0.85)})`);

      ctx.fillStyle = rimGrad;
      ctx.fillRect(cx - fruitRadius, cy - fruitRadius, fruitRadius * 2, fruitRadius * 2);
      ctx.restore();
    }

    function drawActiveLiftingFlap() {
      if (!canCleanMandarin() || !isPeeling || !activeFlap) return;

      const dx = activeFlap.tipX - activeFlap.anchorX;
      const dy = activeFlap.tipY - activeFlap.anchorY;
      const len = Math.max(12, Math.hypot(dx, dy) + 16);
      const ang = Math.atan2(dy || -1, dx || 0);
      const perpX = -Math.sin(ang);
      const perpY = Math.cos(ang);
      const halfWidth = 10 + activeFlap.progress * 6;

      const baseX = activeFlap.anchorX;
      const baseY = activeFlap.anchorY;
      const tipX = baseX + Math.cos(ang) * len;
      const tipY = baseY + Math.sin(ang) * len;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(baseX + perpX * halfWidth, baseY + perpY * halfWidth);
      ctx.quadraticCurveTo(
        (baseX + tipX) * 0.5 + perpX * (halfWidth * 1.15),
        (baseY + tipY) * 0.5 + perpY * (halfWidth * 1.15),
        tipX + perpX * (halfWidth * 0.5),
        tipY + perpY * (halfWidth * 0.5)
      );
      ctx.lineTo(tipX - perpX * (halfWidth * 0.5), tipY - perpY * (halfWidth * 0.5));
      ctx.quadraticCurveTo(
        (baseX + tipX) * 0.5 - perpX * (halfWidth * 1.15),
        (baseY + tipY) * 0.5 - perpY * (halfWidth * 1.15),
        baseX - perpX * halfWidth,
        baseY - perpY * halfWidth
      );
      ctx.closePath();

      ctx.fillStyle = "#fef08a";
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "#ea580c";
      ctx.stroke();
      ctx.restore();
    }

    function drawDetachedFlakes() {
      for (let i = detachedPeelFlakes.length - 1; i >= 0; i--) {
        const fl = detachedPeelFlakes[i];
        fl.x += fl.vx;
        fl.y += fl.vy;
        fl.vy += 0.1;
        fl.rot += fl.vRot;
        fl.alpha -= 0.015;

        if (fl.alpha <= 0) {
          detachedPeelFlakes.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, fl.alpha);
        ctx.translate(fl.x, fl.y);
        ctx.rotate(fl.rot);
        ctx.fillStyle = "#f97316";
        ctx.strokeStyle = "#fef08a";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(0, 0, fl.w * 0.5, fl.h * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }

    function drawJuiceSplashes() {
      for (let i = flyingSprays.length - 1; i >= 0; i--) {
        const sp = flyingSprays[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vy += 0.14;
        sp.alpha -= 0.025;
        if (sp.alpha <= 0) {
          flyingSprays.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, sp.alpha * 0.62);
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
        ctx.fillStyle = "#facc15";
        ctx.fill();
        ctx.restore();
      }

      for (const s of activeSplashes) {
        const opacity = Math.max(0.05, 0.58 * (1 - s.wipeProgress));

        ctx.save();
        ctx.globalAlpha = opacity;

        const juiceGrad = ctx.createRadialGradient(
          baseWidth * 0.45,
          baseHeight * 0.35,
          12,
          baseWidth * 0.5,
          baseHeight * 0.5,
          baseWidth * 0.68
        );
        juiceGrad.addColorStop(0, "#fde047");
        juiceGrad.addColorStop(0.5, "#fb923c");
        juiceGrad.addColorStop(1, "#ea580c");

        ctx.fillStyle = juiceGrad;

        ctx.beginPath();
        FULL_AREA_MAIN_POLY.forEach(([nx, ny], idx) => {
          const px = nx * baseWidth;
          const py = ny * baseHeight;
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.closePath();
        ctx.fill();

        const minDim = Math.max(baseWidth, baseHeight);
        for (const [nx, ny, nr] of FULL_AREA_DROPS) {
          ctx.beginPath();
          ctx.arc(nx * baseWidth, ny * baseHeight, Math.max(1.5, nr * minDim), 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }
    }

    function syncCanvasDpr() {
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      const targetW = Math.round(baseWidth * dpr);
      const targetH = Math.round(baseHeight * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    let rafId = null;
    function renderLoop() {
      syncCanvasDpr();
      ctx.clearRect(0, 0, baseWidth, baseHeight);

      const cosVal = Math.cos(flipAngle);
      const scaleX = Math.max(0.08, Math.abs(cosVal));
      const scaleY = 1 + 0.04 * Math.sin(flipAngle);
      const liftY = -8 * Math.sin(flipAngle);
      const shiftX = 10 * Math.sin(flipAngle);

      drawPlate(flipAngle / Math.PI);

      ctx.save();
      ctx.translate(cx + shiftX, cy + liftY);
      ctx.scale(scaleX, scaleY);
      ctx.translate(-cx, -cy);

      drawMandarinFruitUnderPeel();
      drawRemainingPeel();
      drawVolumeShadingOverlay(flipAngle);
      drawActiveLiftingFlap();

      ctx.restore();

      drawDetachedFlakes();
      drawJuiceSplashes();

      rafId = requestAnimationFrame(renderLoop);
    }

    rebuildPeelLayerForSide(currentSide);
    updateUiStatus();
    rafId = requestAnimationFrame(renderLoop);

    const observer = new MutationObserver(() => {
      if (!document.body.contains(wrap) && rafId) {
        cancelAnimationFrame(rafId);
        observer.disconnect();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }
};