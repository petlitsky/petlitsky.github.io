window.ADVENT_DAY_17 = {
  text: "Новогодний телескоп",
  icon: `
    <svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="d17BrassMain" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#fde68a" />
          <stop offset="35%" stop-color="#eab308" />
          <stop offset="78%" stop-color="#a16207" />
          <stop offset="100%" stop-color="#713f12" />
        </linearGradient>
        <linearGradient id="d17BrassDark" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#d97706" />
          <stop offset="100%" stop-color="#5c2d0c" />
        </linearGradient>
        <radialGradient id="d17LensGlow" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#e0f2fe" />
          <stop offset="55%" stop-color="#38bdf8" />
          <stop offset="100%" stop-color="#0f172a" />
        </radialGradient>
      </defs>

      <line x1="60" y1="54" x2="30" y2="90" stroke="#92400e" stroke-width="4.5" stroke-linecap="round" />
      <line x1="60" y1="54" x2="60" y2="92" stroke="#b45309" stroke-width="4.5" stroke-linecap="round" />
      <line x1="60" y1="54" x2="90" y2="90" stroke="#92400e" stroke-width="4.5" stroke-linecap="round" />
      <circle cx="60" cy="54" r="6" fill="url(#d17BrassDark)" stroke="#fef08a" stroke-width="1.2" />

      <g transform="translate(60, 42) rotate(-24)">
        <rect x="-44" y="-7" width="13" height="14" rx="2" fill="url(#d17BrassDark)" stroke="#fef08a" stroke-width="0.9" />
        <rect x="-31" y="-11" width="62" height="22" rx="3" fill="url(#d17BrassMain)" stroke="#fef9c3" stroke-width="1" />
        <rect x="-8" y="-13" width="9" height="26" rx="2" fill="url(#d17BrassDark)" stroke="#fde047" stroke-width="0.9" />
        <rect x="31" y="-13" width="12" height="26" rx="2.5" fill="url(#d17BrassMain)" stroke="#fef9c3" stroke-width="1" />
        <ellipse cx="43" cy="0" rx="3.2" ry="11.5" fill="url(#d17LensGlow)" stroke="#bae6fd" stroke-width="1" />
      </g>

      <path d="M 96 14 L 98 19 L 103 21 L 98 23 L 96 28 L 94 23 L 89 21 L 94 19 Z" fill="#fef08a" />
    </svg>
  `,

  renderModal: function (container, closeModal) {
    const STORAGE_KEY = "advent_day17_telescope_v6";
    const INTRO_AUDIO_SRC = "audio_days/day17.mp3";
    const FOUND_AUDIO_SRC = "audio_days/day17_2.mp3";

    let saved = { wish: "", wishCompleted: false };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          saved = {
            wish: typeof parsed.wish === "string" ? parsed.wish : "",
            wishCompleted: Boolean(parsed.wishCompleted)
          };
        }
      }
    } catch (_) {}

    function persistState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
      } catch (_) {}
    }

    function lockCalendarDay17Card() {
      const card =
        document.querySelector('.advent-card[data-day="17"][data-slot="1"]') ||
        document.querySelector('.advent-card[data-day="17"]');
      if (card) {
        card.classList.add("locked", "is-completed");
        card.classList.remove("active", "has-gift");
        const contentEl = card.querySelector(".advent-card-content");
        if (contentEl) {
          contentEl.onclick = null;
          contentEl.innerHTML = `<div class="advent-card-text">Желание<br>загадано</div>`;
        }
      }
    }

    container.innerHTML = `
      <style>
        .d17-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          color: #f0f4ff;
          user-select: none;
          -webkit-user-select: none;
          max-width: 420px;
          margin: 0 auto;
        }
        .d17-audio-stage {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          padding: 18px 14px;
          border-radius: 18px;
          background: radial-gradient(circle at 50% 25%, rgba(30, 58, 110, 0.45), rgba(7, 13, 28, 0.85));
          border: 1px solid rgba(253, 224, 71, 0.25);
        }
        .d17-audio-stage.is-hidden {
          display: none;
        }
        .d17-wave-canvas {
          width: 100%;
          max-width: 320px;
          height: 84px;
          display: block;
        }
        .d17-audio-status {
          font-size: 0.8rem;
          color: #cbd5e1;
          text-align: center;
        }
        .d17-game-stage {
          width: 100%;
          display: none;
          flex-direction: column;
          align-items: center;
          gap: 12px;
        }
        .d17-game-stage.is-active {
          display: flex;
          animation: d17FadeUp 0.35s ease;
        }
        .d17-hint {
          font-size: 0.84rem;
          color: #cbd5e1;
          text-align: center;
          line-height: 1.45;
          min-height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 6px;
        }
        .d17-hint.is-ready {
          color: #f8fafc;
          font-weight: 600;
        }
        .d17-telescope-block {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }
        .d17-eyepiece-stage {
          position: relative;
          width: 244px;
          height: 244px;
          border-radius: 50%;
          padding: 10px;
          background:
            radial-gradient(circle at 30% 25%, #fef08a 0%, #ca8a04 38%, #713f12 76%, #3b1d07 100%);
          box-shadow:
            0 14px 34px rgba(0, 0, 0, 0.65),
            inset 0 2px 6px rgba(255, 255, 255, 0.45),
            inset 0 -6px 14px rgba(0, 0, 0, 0.75);
          touch-action: none;
          cursor: grab;
        }
        .d17-eyepiece-stage:active {
          cursor: grabbing;
        }
        .d17-eyepiece-stage.is-locked {
          cursor: default;
        }
        .d17-eyepiece-lens {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          overflow: hidden;
          background: radial-gradient(circle at 50% 45%, #0c1936 0%, #050a18 75%, #02050d 100%);
          box-shadow:
            inset 0 0 24px rgba(0, 0, 0, 0.92),
            0 0 0 2px rgba(254, 240, 138, 0.35);
        }
        .d17-sky-canvas {
          width: 100%;
          height: 100%;
          display: block;
        }
        .d17-under-label {
          background: rgba(7, 14, 30, 0.9);
          border: 1px solid rgba(226, 232, 240, 0.28);
          color: #f1f5f9;
          font-size: 0.76rem;
          font-weight: 600;
          padding: 4px 12px;
          border-radius: 99px;
          text-align: center;
          max-width: 340px;
        }
        .d17-focus-panel {
          width: 100%;
          background: rgba(15, 23, 42, 0.75);
          border: 1px solid rgba(253, 224, 71, 0.22);
          border-radius: 16px;
          padding: 10px 14px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .d17-focus-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.78rem;
          color: #e2e8f0;
        }
        .d17-knurled-ring {
          position: relative;
          height: 36px;
          border-radius: 10px;
          background:
            repeating-linear-gradient(
              90deg,
              #5c330c 0px,
              #5c330c 2px,
              #eab308 2px,
              #eab308 4px,
              #fef08a 4px,
              #fef08a 5px,
              #854d0e 5px,
              #854d0e 7px
            );
          border: 1px solid rgba(254, 240, 138, 0.45);
          box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.65);
          cursor: ew-resize;
          touch-action: none;
          overflow: hidden;
        }
        .d17-knurled-indicator {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 4px;
          background: #ef4444;
          box-shadow: 0 0 8px rgba(239, 68, 68, 0.9);
          pointer-events: none;
          transition: left 0.04s linear;
        }
        .d17-wish-box {
          width: 100%;
          background: linear-gradient(160deg, rgba(30, 41, 59, 0.92), rgba(15, 23, 42, 0.96));
          border: 1px solid rgba(248, 250, 252, 0.35);
          border-radius: 16px;
          padding: 12px;
          display: none;
          flex-direction: column;
          gap: 8px;
          animation: d17FadeUp 0.35s ease;
        }
        .d17-wish-box.is-open {
          display: flex;
        }
        @keyframes d17FadeUp {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .d17-wish-title {
          font-size: 0.84rem;
          font-weight: 700;
          color: #ffffff;
          text-align: center;
        }
        .d17-wish-input {
          width: 100%;
          box-sizing: border-box;
          border-radius: 10px;
          border: 1px solid rgba(226, 232, 240, 0.32);
          background: rgba(2, 6, 23, 0.72);
          color: #f8fafc;
          font-size: 0.86rem;
          padding: 8px 10px;
          outline: none;
        }
        .d17-wish-input:focus {
          border-color: #ffffff;
        }
        .d17-wish-btn {
          border: none;
          border-radius: 10px;
          padding: 9px 14px;
          font-size: 0.84rem;
          font-weight: 700;
          color: #0f172a;
          background: linear-gradient(135deg, #ffffff 0%, #cbd5e1 100%);
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(255, 255, 255, 0.25);
        }
        .d17-wish-btn:active {
          transform: scale(0.98);
        }
      </style>

      <div class="d17-wrap">
        <div class="d17-audio-stage" id="d17AudioStage">
          <canvas class="d17-wave-canvas" id="d17WaveCanvas" width="320" height="84"></canvas>
          <div class="d17-audio-status" id="d17AudioStatus">Слушаем вечерний эфир…</div>
        </div>

        <div class="d17-game-stage" id="d17GameStage">
          <div class="d17-hint" id="d17Hint">
            Тяни небо по кругу, чтобы найти белую новогоднюю звезду, и крути кольцо фокусировки
          </div>

          <div class="d17-telescope-block">
            <div class="d17-eyepiece-stage" id="d17Stage">
              <div class="d17-eyepiece-lens">
                <canvas class="d17-sky-canvas" id="d17Canvas" width="448" height="448"></canvas>
              </div>
            </div>
            <div class="d17-under-label" id="d17UnderLabel">До звезды: — ед.</div>
          </div>

          <div class="d17-focus-panel">
            <div class="d17-focus-header">
              <span>Кольцо фокусировки</span>
            </div>
            <div class="d17-knurled-ring" id="d17FocusRing" title="Крутите мышью или колесиком">
              <div class="d17-knurled-indicator" id="d17FocusIndicator" style="left: 15%;"></div>
            </div>
          </div>

          <div class="d17-wish-box" id="d17WishBox">
            <div class="d17-wish-title">✦ Белая новогодняя звезда найдена! Загадай ей желание</div>
            <input
              type="text"
              class="d17-wish-input"
              id="d17WishInput"
              maxlength="140"
              placeholder="Напиши желание белой звезде..."
            />
            <button type="button" class="d17-wish-btn" id="d17WishSave">Загадать желание</button>
          </div>
        </div>
      </div>
    `;

    const audioStage = container.querySelector("#d17AudioStage");
    const waveCanvas = container.querySelector("#d17WaveCanvas");
    const waveCtx = waveCanvas.getContext("2d");
    const audioStatusEl = container.querySelector("#d17AudioStatus");
    const gameStage = container.querySelector("#d17GameStage");

    const stage = container.querySelector("#d17Stage");
    const canvas = container.querySelector("#d17Canvas");
    const ctx = canvas.getContext("2d");
    const hintEl = container.querySelector("#d17Hint");
    const underLabelEl = container.querySelector("#d17UnderLabel");
    const focusRing = container.querySelector("#d17FocusRing");
    const focusIndicator = container.querySelector("#d17FocusIndicator");
    const wishBox = container.querySelector("#d17WishBox");
    const wishInput = container.querySelector("#d17WishInput");
    const wishSave = container.querySelector("#d17WishSave");

    let disposed = false;
    let gameStarted = false;
    let skyRafId = null;
    let waveRafId = null;

    let introAudio = null;
    let foundAudio = null;
    let audioCtx = null;
    let analyser = null;
    let freqData = null;

    function stopAllAudio() {
      if (introAudio) {
        try {
          introAudio.pause();
          introAudio.currentTime = 0;
        } catch (_) {}
        introAudio = null;
      }
      if (foundAudio) {
        try {
          foundAudio.pause();
          foundAudio.currentTime = 0;
        } catch (_) {}
        foundAudio = null;
      }
      if (audioCtx) {
        try {
          audioCtx.close().catch(() => {});
        } catch (_) {}
        audioCtx = null;
      }
      analyser = null;
      freqData = null;
    }

    function playFoundBackgroundAudio() {
      if (disposed || foundAudio) return;
      try {
        const el = new Audio(FOUND_AUDIO_SRC);
        el.preload = "auto";
        el.volume = 0.75;
        foundAudio = el;
        el.play().catch(() => {});
      } catch (_) {}
    }

    function renderWave(nowMs) {
      if (disposed || gameStarted) return;
      const w = waveCanvas.width;
      const h = waveCanvas.height;
      const midY = h / 2;
      const t = nowMs * 0.004;

      waveCtx.clearRect(0, 0, w, h);

      let energy = 0.42;
      if (analyser && freqData) {
        try {
          analyser.getByteFrequencyData(freqData);
          let sum = 0;
          const count = Math.min(32, freqData.length);
          for (let i = 0; i < count; i++) sum += freqData[i];
          energy = Math.max(0.18, Math.min(1, sum / (count * 210)));
        } catch (_) {}
      } else {
        energy = 0.35 + 0.25 * Math.sin(t * 1.7);
      }

      // Мягкая свеча/волны
      const barCount = 34;
      const gap = w / barCount;
      const barWidth = Math.max(3, gap * 0.48);

      for (let i = 0; i < barCount; i++) {
        const norm = i / (barCount - 1);
        const envelope = Math.sin(norm * Math.PI);
        const wave1 = Math.sin(t * 2.3 + i * 0.45);
        const wave2 = Math.cos(t * 1.4 - i * 0.28);
        const amp = (8 + (16 + 24 * energy) * envelope * (0.55 + 0.45 * (0.5 * wave1 + 0.5 * wave2)));

        const x = i * gap + (gap - barWidth) / 2;
        const topY = midY - amp;
        const height = amp * 2;

        const grad = waveCtx.createLinearGradient(0, topY, 0, topY + height);
        grad.addColorStop(0, "rgba(254, 240, 138, 0.95)");
        grad.addColorStop(0.5, "rgba(251, 191, 36, 0.85)");
        grad.addColorStop(1, "rgba(186, 230, 253, 0.75)");

        waveCtx.fillStyle = grad;
        waveCtx.beginPath();
        if (typeof waveCtx.roundRect === "function") {
          waveCtx.roundRect(x, topY, barWidth, height, barWidth / 2);
        } else {
          waveCtx.rect(x, topY, barWidth, height);
        }
        waveCtx.fill();
      }

      waveRafId = requestAnimationFrame(renderWave);
    }

    // --- Игровой модуль телескопа ---
    const FIELD_HALF_SIZE = 12600;
    const TARGET_X = Math.round((Math.random() * 2 - 1) * (FIELD_HALF_SIZE * 0.85));
    const TARGET_Y = Math.round((Math.random() * 2 - 1) * (FIELD_HALF_SIZE * 0.85));
    const IDEAL_FOCUS = Number((0.4 + Math.random() * 0.55).toFixed(2));

    let panX = 0;
    let panY = 0;
    let focus = 0.15;
    let ringShift = 0;

    let isPanning = false;
    let lastPanX = 0;
    let lastPanY = 0;
    let isFocusing = false;

    let starFound = false;
    let isLockedAfterFound = false;

    const bgStars = [];
    for (let i = 0; i < 5500; i++) {
      const rx = ((Math.sin(i * 12.9898 + 1.3) * 43758.5453) % 1 + 1) % 1;
      const ry = ((Math.sin(i * 78.233 + 2.7) * 24634.6345) % 1 + 1) % 1;
      bgStars.push({
        x: (rx * 2 - 1) * FIELD_HALF_SIZE,
        y: (ry * 2 - 1) * FIELD_HALF_SIZE,
        r: 0.85 + (i % 4) * 0.58,
        twinkleOffset: i * 0.53
      });
    }

    const constellations = [
      {
        pts: [
          { x: TARGET_X - 130, y: TARGET_Y - 55 },
          { x: TARGET_X - 56, y: TARGET_Y - 22 },
          { x: TARGET_X, y: TARGET_Y },
          { x: TARGET_X + 64, y: TARGET_Y - 34 },
          { x: TARGET_X + 105, y: TARGET_Y + 32 },
          { x: TARGET_X - 20, y: TARGET_Y + 65 }
        ],
        edges: [[0, 1], [1, 2], [2, 3], [2, 4], [1, 5]]
      }
    ];

    const extraConstellationCenters = [
      { x: -4800, y: -3200 },
      { x: 5400, y: -4100 },
      { x: -6200, y: 4700 },
      { x: 6800, y: 5100 },
      { x: 0, y: -7400 },
      { x: 0, y: 7600 }
    ];

    extraConstellationCenters.forEach((center, idx) => {
      const sign = idx % 2 === 0 ? 1 : -1;
      const pts = [
        { x: center.x - 115, y: center.y - 40 * sign },
        { x: center.x - 45, y: center.y + 15 * sign },
        { x: center.x + 25, y: center.y - 25 * sign },
        { x: center.x + 95, y: center.y + 20 * sign },
        { x: center.x + 135, y: center.y - 45 * sign }
      ];
      constellations.push({
        pts,
        edges: [[0, 1], [1, 2], [2, 3], [3, 4]]
      });
    });

    function setFocusValue(val) {
      if (isLockedAfterFound) return;
      focus = Math.max(0, Math.min(1, val));
      const pct = Math.round(focus * 100);
      focusIndicator.style.left = `calc(${pct}% - 2px)`;
    }

    function updateFocusFromClientX(clientX) {
      if (isLockedAfterFound) return;
      const rect = focusRing.getBoundingClientRect();
      if (!rect.width) return;
      const ratio = (clientX - rect.left) / rect.width;
      ringShift = ratio * 48;
      focusRing.style.backgroundPosition = `${ringShift}px 0`;
      setFocusValue(ratio);
    }

    stage.addEventListener("pointerdown", (e) => {
      if (isLockedAfterFound) return;
      isPanning = true;
      lastPanX = e.clientX;
      lastPanY = e.clientY;
      stage.setPointerCapture(e.pointerId);
    });

    stage.addEventListener("pointermove", (e) => {
      if (!isPanning || isLockedAfterFound) return;
      const dx = e.clientX - lastPanX;
      const dy = e.clientY - lastPanY;
      lastPanX = e.clientX;
      lastPanY = e.clientY;

      panX += dx * 8.5;
      panY += dy * 8.5;

      panX = Math.max(-FIELD_HALF_SIZE, Math.min(FIELD_HALF_SIZE, panX));
      panY = Math.max(-FIELD_HALF_SIZE, Math.min(FIELD_HALF_SIZE, panY));
    });

    stage.addEventListener("pointerup", (e) => {
      if (isPanning) {
        isPanning = false;
        try { stage.releasePointerCapture(e.pointerId); } catch (_) {}
      }
    });

    focusRing.addEventListener("pointerdown", (e) => {
      if (isLockedAfterFound) return;
      isFocusing = true;
      updateFocusFromClientX(e.clientX);
      focusRing.setPointerCapture(e.pointerId);
    });

    focusRing.addEventListener("pointermove", (e) => {
      if (!isFocusing || isLockedAfterFound) return;
      updateFocusFromClientX(e.clientX);
    });

    focusRing.addEventListener("pointerup", (e) => {
      if (isFocusing) {
        isFocusing = false;
        try { focusRing.releasePointerCapture(e.pointerId); } catch (_) {}
      }
    });

    focusRing.addEventListener("wheel", (e) => {
      if (isLockedAfterFound) return;
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.06 : -0.06;
      ringShift += delta * 60;
      focusRing.style.backgroundPosition = `${ringShift}px 0`;
      setFocusValue(focus + delta);
    }, { passive: false });

    wishSave.addEventListener("click", () => {
      const textVal = (wishInput.value || "").trim();
      if (!textVal) {
        wishInput.focus();
        return;
      }
      saved.wish = textVal;
      saved.wishCompleted = true;
      persistState();
      lockCalendarDay17Card();
      stopAllAudio();
      if (typeof closeModal === "function") {
        closeModal();
      }
    });

    function renderSky(nowMs) {
      if (disposed) return;
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const lensRadius = w / 2;
      const t = nowMs * 0.001;

      const focusDiff = Math.abs(focus - IDEAL_FOCUS);
      const sharpness = Math.max(0, 1 - focusDiff / 0.45);
      const blurPx = (1 - sharpness) * 18;

      const deltaX = TARGET_X + panX;
      const deltaY = TARGET_Y + panY;
      const distUnits = Math.round(Math.hypot(deltaX, deltaY));
      const targetScreenX = cx + deltaX;
      const targetScreenY = cy + deltaY;
      const distFromCenter = Math.hypot(targetScreenX - cx, targetScreenY - cy);

      const starPulse = 1 + 0.14 * Math.sin(t * 4.2);
      const starGlowRadius = (20 + sharpness * 22) * starPulse;
      const starCoreRadius = 4.8 + sharpness * 2.4;
      const visualExtent = Math.max(starCoreRadius, starGlowRadius * 0.72);

      const starFullyVisible = distFromCenter + visualExtent <= lensRadius;
      const focusAbove95 = sharpness > 0.95;

      if (!starFound && starFullyVisible && focusAbove95) {
        starFound = true;
        isLockedAfterFound = true;
        isPanning = false;
        isFocusing = false;
        stage.classList.add("is-locked");
        wishBox.classList.add("is-open");
        playFoundBackgroundAudio();
      }

      underLabelEl.textContent = `До звезды: ${distUnits} ед.`;

      if (starFound) {
        hintEl.textContent = "Напиши своё желание звезде в поле ниже.";
        hintEl.classList.add("is-ready");
      } else if (starFullyVisible && !focusAbove95) {
        hintEl.textContent = "Звезда в кадре. Крути кольцо фокусировки до чёткости.";
        hintEl.classList.add("is-ready");
      } else {
        hintEl.classList.remove("is-ready");
        hintEl.textContent = "Веди по окуляру для поиска белой звезды и крути кольцо фокусировки";
      }

      ctx.clearRect(0, 0, w, h);

      const skyGrad = ctx.createRadialGradient(cx, cy, 20, cx, cy, w * 0.55);
      skyGrad.addColorStop(0, "#102247");
      skyGrad.addColorStop(0.65, "#071024");
      skyGrad.addColorStop(1, "#030712");
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      if (blurPx > 0.25) {
        ctx.filter = `blur(${blurPx.toFixed(1)}px)`;
      }

      if (sharpness > 0.25) {
        ctx.strokeStyle = `rgba(186, 230, 253, ${(sharpness * 0.42).toFixed(2)})`;
        ctx.lineWidth = 1.6;
        for (const c of constellations) {
          for (const [i, j] of c.edges) {
            const p1 = c.pts[i];
            const p2 = c.pts[j];
            const x1 = cx + p1.x + panX;
            const y1 = cy + p1.y + panY;
            const x2 = cx + p2.x + panX;
            const y2 = cy + p2.y + panY;
            if (
              Math.max(x1, x2) < -60 ||
              Math.min(x1, x2) > w + 60 ||
              Math.max(y1, y2) < -60 ||
              Math.min(y1, y2) > h + 60
            ) {
              continue;
            }
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
          }
        }
      }

      for (const s of bgStars) {
        const sx = cx + s.x + panX;
        const sy = cy + s.y + panY;
        if (sx < -45 || sx > w + 45 || sy < -45 || sy > h + 45) continue;

        const twinkle = 0.65 + 0.35 * Math.sin(t * 2.4 + s.twinkleOffset);
        const radius = s.r * (1 + (1 - sharpness) * 2.1);

        ctx.fillStyle = `rgba(241, 245, 249, ${(twinkle * (0.35 + 0.65 * sharpness)).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      const glow = ctx.createRadialGradient(
        targetScreenX,
        targetScreenY,
        1,
        targetScreenX,
        targetScreenY,
        starGlowRadius
      );
      glow.addColorStop(0, "rgba(255, 255, 255, 1)");
      glow.addColorStop(0.4, "rgba(226, 232, 240, 0.72)");
      glow.addColorStop(1, "rgba(255, 255, 255, 0)");

      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(targetScreenX, targetScreenY, starGlowRadius, 0, Math.PI * 2);
      ctx.fill();

      if (sharpness > 0.5) {
        const rayLen = (13 + sharpness * 18) * starPulse;
        ctx.strokeStyle = `rgba(255, 255, 255, ${(sharpness * 0.92).toFixed(2)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(targetScreenX - rayLen, targetScreenY);
        ctx.lineTo(targetScreenX + rayLen, targetScreenY);
        ctx.moveTo(targetScreenX, targetScreenY - rayLen);
        ctx.lineTo(targetScreenX, targetScreenY + rayLen);
        ctx.stroke();
      }

      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(targetScreenX, targetScreenY, starCoreRadius, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      skyRafId = requestAnimationFrame(renderSky);
    }

    function showGameStage() {
      if (disposed || gameStarted) return;
      gameStarted = true;

      if (waveRafId) {
        cancelAnimationFrame(waveRafId);
        waveRafId = null;
      }

      audioStage.classList.add("is-hidden");
      gameStage.classList.add("is-active");

      if (!skyRafId) {
        skyRafId = requestAnimationFrame(renderSky);
      }
    }

    function startIntroAudio() {
      waveRafId = requestAnimationFrame(renderWave);

      try {
        const el = new Audio(INTRO_AUDIO_SRC);
        el.preload = "auto";
        el.crossOrigin = "anonymous";
        introAudio = el;

        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) {
          try {
            audioCtx = new Ctx();
            const srcNode = audioCtx.createMediaElementSource(el);
            analyser = audioCtx.createAnalyser();
            analyser.fftSize = 128;
            freqData = new Uint8Array(analyser.frequencyBinCount);
            srcNode.connect(analyser);
            analyser.connect(audioCtx.destination);
          } catch (_) {
            analyser = null;
            freqData = null;
          }
        }

        el.addEventListener("ended", () => {
          showGameStage();
        });

        el.addEventListener("error", () => {
          showGameStage();
        });

        const playPromise = el.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {
            audioStatusEl.textContent = "Нажмите, чтобы послушать вступление…";
            const resumeOnce = () => {
              if (audioCtx && audioCtx.state === "suspended") {
                audioCtx.resume().catch(() => {});
              }
              el.play().then(() => {
                audioStatusEl.textContent = "Слушаем вечерний эфир…";
              }).catch(() => {
                showGameStage();
              });
            };
            audioStage.addEventListener("click", resumeOnce, { once: true });
          });
        }
      } catch (_) {
        showGameStage();
      }
    }

    startIntroAudio();

    const observer = new MutationObserver(() => {
      if (!container.isConnected) {
        disposed = true;
        if (waveRafId) cancelAnimationFrame(waveRafId);
        if (skyRafId) cancelAnimationFrame(skyRafId);
        stopAllAudio();
        observer.disconnect();
      }
    });
    if (container.parentElement) {
      observer.observe(container.parentElement, { childList: true });
    }
  }
};