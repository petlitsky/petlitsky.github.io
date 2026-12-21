window.ADVENT_DAY_22 = {
  text: "Магнитная доска",
  icon: `
    <svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="d22FrameGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f87171" />
          <stop offset="48%" stop-color="#dc2626" />
          <stop offset="100%" stop-color="#7f1d1d" />
        </linearGradient>
        <linearGradient id="d22ScreenGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#cbd5e1" />
          <stop offset="100%" stop-color="#94a3b8" />
        </linearGradient>
      </defs>

      <!-- Корпус ретро-доски -->
      <rect x="12" y="10" width="96" height="76" rx="12" fill="url(#d22FrameGrad)" stroke="#fecaca" stroke-width="1.3" />
      <!-- Экран -->
      <rect x="21" y="18" width="78" height="48" rx="6" fill="url(#d22ScreenGrad)" stroke="#475569" stroke-width="1.2" />

      <!-- Новогодний эскиз на доске -->
      <path d="M 34 56 L 47 36 L 56 49 L 67 28 L 84 56" fill="none" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="78" cy="29" r="3.5" fill="none" stroke="#1e293b" stroke-width="2.2" />

      <!-- Нижняя направляющая и ползунок -->
      <rect x="24" y="74" width="72" height="5" rx="2.5" fill="#450a0a" />
      <rect x="70" y="69" width="18" height="15" rx="4" fill="#fef2f2" stroke="#991b1b" stroke-width="1.4" />
      <line x1="79" y1="72" x2="79" y2="81" stroke="#dc2626" stroke-width="2" stroke-linecap="round" />
    </svg>
  `,

  renderModal: function (container) {
    const STORAGE_KEY = "advent_day22_etch_sketch_v1";
    const INTRO_AUDIO_SRC = "audio_days/day22.mp3";

    let savedStrokes = [];
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) savedStrokes = parsed;
      }
    } catch (_) {}

    function persistStrokes() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(savedStrokes));
      } catch (_) {}
    }

    container.innerHTML = `
      <style>
        .d22-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          color: #f8fafc;
          user-select: none;
          -webkit-user-select: none;
          max-width: 400px;
          margin: 0 auto;
        }
        .d22-audio-stage {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          padding: 18px 14px;
          border-radius: 18px;
          background: radial-gradient(circle at 50% 25%, rgba(127, 29, 29, 0.45), rgba(15, 23, 42, 0.88));
          border: 1px solid rgba(254, 202, 202, 0.25);
        }
        .d22-audio-stage.is-hidden {
          display: none;
        }
        .d22-wave-canvas {
          width: 100%;
          max-width: 320px;
          height: 80px;
          display: block;
        }
        .d22-audio-status {
          font-size: 0.82rem;
          color: #e2e8f0;
          text-align: center;
        }
        .d22-board-stage {
          width: 100%;
          display: none;
          flex-direction: column;
          align-items: center;
          gap: 10px;
        }
        .d22-board-stage.is-active {
          display: flex;
          animation: d22Pop 0.3s ease;
        }
        @keyframes d22Pop {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .d22-toy {
          width: 100%;
          background: linear-gradient(160deg, #ef4444 0%, #b91c1c 62%, #7f1d1d 100%);
          border: 2px solid rgba(254, 202, 202, 0.45);
          border-radius: 24px;
          padding: 14px 14px 16px;
          box-shadow:
            0 16px 36px rgba(0, 0, 0, 0.55),
            inset 0 2px 4px rgba(255, 255, 255, 0.28);
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .d22-screen-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 3;
          border-radius: 14px;
          overflow: hidden;
          background: linear-gradient(180deg, #cbd5e1 0%, #94a3b8 100%);
          box-shadow:
            inset 0 4px 14px rgba(15, 23, 42, 0.45),
            0 0 0 2px rgba(69, 10, 10, 0.45);
          touch-action: none;
          cursor: crosshair;
        }
        .d22-canvas {
          width: 100%;
          height: 100%;
          display: block;
        }
        .d22-slider-track {
          position: relative;
          width: 100%;
          height: 36px;
          border-radius: 12px;
          background: rgba(69, 10, 10, 0.55);
          border: 1px solid rgba(254, 202, 202, 0.28);
          display: flex;
          align-items: center;
          padding: 0 10px;
          touch-action: none;
        }
        .d22-slider-rail {
          width: 100%;
          height: 5px;
          border-radius: 99px;
          background: rgba(254, 202, 202, 0.35);
        }
        .d22-slider-thumb {
          position: absolute;
          left: 8px;
          top: 50%;
          transform: translateY(-50%);
          width: 46px;
          height: 28px;
          border-radius: 9px;
          background: linear-gradient(180deg, #ffffff 0%, #e2e8f0 100%);
          border: 1.5px solid #7f1d1d;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.4);
          cursor: ew-resize;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 3px;
        }
        .d22-slider-thumb span {
          width: 2px;
          height: 12px;
          border-radius: 99px;
          background: #b91c1c;
        }
        .d22-toolbar {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }
        .d22-hint {
          font-size: 0.78rem;
          color: #cbd5e1;
        }
        .d22-undo-btn {
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(255, 255, 255, 0.22);
          color: #f8fafc;
          border-radius: 10px;
          padding: 6px 12px;
          font-size: 0.78rem;
          font-weight: 600;
          cursor: pointer;
        }
        .d22-undo-btn:active {
          transform: scale(0.97);
        }
      </style>

      <div class="d22-wrap">
        <div class="d22-audio-stage" id="d22AudioStage">
          <canvas class="d22-wave-canvas" id="d22WaveCanvas" width="320" height="80"></canvas>
          <div class="d22-audio-status" id="d22AudioStatus">Включаем магнитную доску…</div>
        </div>

        <div class="d22-board-stage" id="d22BoardStage">
          <div class="d22-toy">
            <div class="d22-screen-wrap" id="d22ScreenWrap">
              <canvas class="d22-canvas" id="d22Canvas" width="480" height="360"></canvas>
            </div>

            <div class="d22-slider-track" id="d22SliderTrack" title="Потяни ползунок, чтобы стереть доску">
              <div class="d22-slider-rail"></div>
              <div class="d22-slider-thumb" id="d22SliderThumb">
                <span></span><span></span><span></span>
              </div>
            </div>
          </div>

          <div class="d22-toolbar">
            <span class="d22-hint">Рисуй по экрану · ползунок снизу стирает</span>
            <button type="button" class="d22-undo-btn" id="d22UndoBtn">Назад</button>
          </div>
        </div>
      </div>
    `;

    const audioStage = container.querySelector("#d22AudioStage");
    const waveCanvas = container.querySelector("#d22WaveCanvas");
    const waveCtx = waveCanvas.getContext("2d");
    const audioStatusEl = container.querySelector("#d22AudioStatus");

    const boardStage = container.querySelector("#d22BoardStage");
    const canvas = container.querySelector("#d22Canvas");
    const ctx = canvas.getContext("2d");
    const sliderTrack = container.querySelector("#d22SliderTrack");
    const sliderThumb = container.querySelector("#d22SliderThumb");
    const undoBtn = container.querySelector("#d22UndoBtn");

    let disposed = false;
    let boardOpened = false;
    let waveRafId = null;
    let introAudio = null;
    let audioCtx = null;
    let analyser = null;
    let freqData = null;

    function stopAudio() {
      if (introAudio) {
        try {
          introAudio.pause();
          introAudio.currentTime = 0;
        } catch (_) {}
        introAudio = null;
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

    function redrawBoard() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 4.2;

      for (const stroke of savedStrokes) {
        if (!Array.isArray(stroke) || stroke.length === 0) continue;
        ctx.beginPath();
        ctx.moveTo(stroke[0].x, stroke[0].y);
        if (stroke.length === 1) {
          ctx.lineTo(stroke[0].x + 0.1, stroke[0].y + 0.1);
        } else {
          for (let i = 1; i < stroke.length; i++) {
            ctx.lineTo(stroke[i].x, stroke[i].y);
          }
        }
        ctx.stroke();
      }
    }

    function getCanvasPoint(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return { x: 0, y: 0 };
      return {
        x: ((clientX - rect.left) / rect.width) * canvas.width,
        y: ((clientY - rect.top) / rect.height) * canvas.height
      };
    }

    let isDrawing = false;
    let currentStroke = null;

    canvas.addEventListener("pointerdown", (e) => {
      isDrawing = true;
      const pt = getCanvasPoint(e.clientX, e.clientY);
      currentStroke = [pt];
      savedStrokes.push(currentStroke);
      redrawBoard();
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!isDrawing || !currentStroke) return;
      const pt = getCanvasPoint(e.clientX, e.clientY);
      currentStroke.push(pt);
      redrawBoard();
    });

    function finishStroke(e) {
      if (!isDrawing) return;
      isDrawing = false;
      currentStroke = null;
      persistStrokes();
      if (e && e.pointerId !== undefined) {
        try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
      }
    }

    canvas.addEventListener("pointerup", finishStroke);
    canvas.addEventListener("pointercancel", finishStroke);

    undoBtn.addEventListener("click", () => {
      if (savedStrokes.length === 0) return;
      savedStrokes.pop();
      persistStrokes();
      redrawBoard();
    });

    // Ползунок стирания
    let isSliding = false;
    let lastEraseProgress = 0;

    function applySliderErase(clientX) {
      const trackRect = sliderTrack.getBoundingClientRect();
      const thumbWidth = sliderThumb.offsetWidth || 46;
      const pad = 8;
      const usable = Math.max(1, trackRect.width - thumbWidth - pad * 2);
      const rawLeft = Math.max(pad, Math.min(pad + usable, clientX - trackRect.left - thumbWidth / 2));
      const progress = (rawLeft - pad) / usable;

      sliderThumb.style.left = `${rawLeft}px`;

      // Стираем по мере движения ползунка
      const sweepX = progress * canvas.width;
      const prevX = lastEraseProgress * canvas.width;
      const minX = Math.min(sweepX, prevX) - 42;
      const maxX = Math.max(sweepX, prevX) + 42;

      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0, 0, 0, 0.72)";
      ctx.fillRect(minX, 0, Math.max(0, maxX - minX), canvas.height);
      ctx.restore();

      // Удаляем полностью стёртые штрихи из истории при проходе до края
      if (progress > 0.92) {
        savedStrokes = [];
        persistStrokes();
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      } else if (Math.abs(progress - lastEraseProgress) > 0.04) {
        savedStrokes = savedStrokes
          .map((stroke) => stroke.filter((pt) => pt.x < minX || pt.x > maxX))
          .filter((stroke) => stroke.length > 0);
        persistStrokes();
      }

      lastEraseProgress = progress;
    }

    sliderTrack.addEventListener("pointerdown", (e) => {
      isSliding = true;
      applySliderErase(e.clientX);
      sliderTrack.setPointerCapture(e.pointerId);
    });

    sliderTrack.addEventListener("pointermove", (e) => {
      if (!isSliding) return;
      applySliderErase(e.clientX);
    });

    function finishSlide(e) {
      if (!isSliding) return;
      isSliding = false;
      if (e && e.pointerId !== undefined) {
        try { sliderTrack.releasePointerCapture(e.pointerId); } catch (_) {}
      }
      // Возвращаем ползунок в начало
      setTimeout(() => {
        if (disposed) return;
        lastEraseProgress = 0;
        sliderThumb.style.left = "8px";
      }, 180);
    }

    sliderTrack.addEventListener("pointerup", finishSlide);
    sliderTrack.addEventListener("pointercancel", finishSlide);

    function renderWave(nowMs) {
      if (disposed || boardOpened) return;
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
        energy = 0.35 + 0.25 * Math.sin(t * 1.6);
      }

      const barCount = 32;
      const gap = w / barCount;
      const barWidth = Math.max(3, gap * 0.48);

      for (let i = 0; i < barCount; i++) {
        const norm = i / (barCount - 1);
        const env = Math.sin(norm * Math.PI);
        const amp = 7 + (15 + 22 * energy) * env * (0.55 + 0.45 * Math.sin(t * 2.1 + i * 0.48));
        const x = i * gap + (gap - barWidth) / 2;
        const y = midY - amp;
        waveCtx.fillStyle = i % 2 === 0 ? "rgba(254, 202, 202, 0.92)" : "rgba(248, 250, 252, 0.85)";
        waveCtx.beginPath();
        if (typeof waveCtx.roundRect === "function") {
          waveCtx.roundRect(x, y, barWidth, amp * 2, barWidth / 2);
        } else {
          waveCtx.rect(x, y, barWidth, amp * 2);
        }
        waveCtx.fill();
      }

      waveRafId = requestAnimationFrame(renderWave);
    }

    function openBoardStage() {
      if (disposed || boardOpened) return;
      boardOpened = true;
      if (waveRafId) {
        cancelAnimationFrame(waveRafId);
        waveRafId = null;
      }
      audioStage.classList.add("is-hidden");
      boardStage.classList.add("is-active");
      redrawBoard();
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

        el.addEventListener("ended", openBoardStage);
        el.addEventListener("error", openBoardStage);

        const playPromise = el.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {
            audioStatusEl.textContent = "Нажмите, чтобы прослушать…";
            audioStage.addEventListener("click", () => {
              if (audioCtx && audioCtx.state === "suspended") {
                audioCtx.resume().catch(() => {});
              }
              el.play().then(() => {
                audioStatusEl.textContent = "Включаем магнитную доску…";
              }).catch(openBoardStage);
            }, { once: true });
          });
        }
      } catch (_) {
        openBoardStage();
      }
    }

    startIntroAudio();

    const observer = new MutationObserver(() => {
      if (!container.isConnected) {
        disposed = true;
        if (waveRafId) cancelAnimationFrame(waveRafId);
        stopAudio();
        observer.disconnect();
      }
    });
    if (container.parentElement) {
      observer.observe(container.parentElement, { childList: true });
    }
  }
};