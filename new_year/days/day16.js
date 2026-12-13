window.ADVENT_DAY_16 = {
  text: "Собери фейерверк",
  fortune: "Хорошо собранный заряд взлетает ровно туда, куда нужно — главное не перепутать звёздочки.",
  icon: `
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="40,10 25,32 55,32" fill="#be123c" stroke="#881337" stroke-width="2" stroke-linejoin="round"/>
      <rect x="27" y="32" width="26" height="28" rx="3" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
      <path d="M27 38 L53 45 M27 46 L53 53" stroke="#e11d48" stroke-width="3.5"/>
      <rect x="38" y="60" width="4" height="14" rx="2" fill="#d97706"/>
      <circle cx="60" cy="18" r="2.2" fill="#fde047"/>
      <circle cx="20" cy="20" r="1.8" fill="#38bdf8"/>
    </svg>
  `,
  renderModal(container) {
    const COMPLETED_KEY = "advent_day_16_completed";
    const ROCKET_KEY = "advent_day_16_rocket";

    const STAR_TYPES = [
      { id: "gold", name: "Золото", color: "#facc15", glow: "#fef08a" },
      { id: "crimson", name: "Рубин", color: "#fb7185", glow: "#fecdd3" },
      { id: "cyan", name: "Лёд", color: "#38bdf8", glow: "#bae6fd" },
      { id: "emerald", name: "Изумруд", color: "#4ade80", glow: "#bbf7d0" },
      { id: "violet", name: "Сирень", color: "#c084fc", glow: "#e9d5ff" }
    ];

    const MAX_STAR_KINDS = 3;

    function loadSavedRocket() {
      try {
        const completed = localStorage.getItem(COMPLETED_KEY) === "1";
        const raw = localStorage.getItem(ROCKET_KEY);
        const parsed = raw ? JSON.parse(raw) : null;
        if (completed || (parsed && parsed.assembled)) {
          return {
            assembled: true,
            powderFill: 1,
            starsFill: 1,
            selectedStars: Array.isArray(parsed?.selectedStars) && parsed.selectedStars.length > 0
              ? parsed.selectedStars.slice(0, MAX_STAR_KINDS)
              : ["gold"]
          };
        }
      } catch (_) {}
      return null;
    }

    function saveRocketState(stateObj) {
      try {
        localStorage.setItem(COMPLETED_KEY, "1");
        localStorage.setItem(ROCKET_KEY, JSON.stringify(stateObj));
      } catch (_) {}
    }

    function canVibrate() {
      try {
        return typeof navigator !== "undefined" && typeof navigator.vibrate === "function";
      } catch (_) {
        return false;
      }
    }

    function vibrateOnce(pattern) {
      if (!canVibrate()) return;
      try {
        navigator.vibrate(pattern);
      } catch (_) {}
    }

    let audioCtx = null;
    let noiseBuffer = null;

    function ensureAudioContext() {
      try {
        if (!audioCtx) {
          const AudioContextClass = window.AudioContext || window.webkitAudioContext;
          if (!AudioContextClass) return null;
          audioCtx = new AudioContextClass();
        }
        if (audioCtx.state === "suspended") {
          audioCtx.resume().catch(() => {});
        }
        if (!noiseBuffer && audioCtx) {
          const sampleCount = Math.floor(audioCtx.sampleRate * 0.15);
          const buffer = audioCtx.createBuffer(1, sampleCount, audioCtx.sampleRate);
          const data = buffer.getChannelData(0);
          for (let i = 0; i < sampleCount; i++) {
            data[i] = Math.random() * 2 - 1;
          }
          noiseBuffer = buffer;
        }
        return audioCtx;
      } catch (_) {
        return null;
      }
    }

    function playPourGrainSound(kind) {
      const ctxAudio = ensureAudioContext();
      if (!ctxAudio || !noiseBuffer || ctxAudio.state !== "running") return;

      try {
        const now = ctxAudio.currentTime;
        const duration = kind === "powder" ? 0.045 : 0.055;

        const src = ctxAudio.createBufferSource();
        src.buffer = noiseBuffer;

        const filter = ctxAudio.createBiquadFilter();
        filter.type = "bandpass";
        if (kind === "powder") {
          filter.frequency.setValueAtTime(1500 + Math.random() * 900, now);
          filter.Q.setValueAtTime(2.2, now);
        } else {
          filter.frequency.setValueAtTime(2400 + Math.random() * 1400, now);
          filter.Q.setValueAtTime(3.2, now);
        }

        const gain = ctxAudio.createGain();
        const peak = kind === "powder" ? 0.065 : 0.075;
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(peak, now + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        src.connect(filter);
        filter.connect(gain);
        gain.connect(ctxAudio.destination);

        src.start(now, Math.random() * 0.08, duration);
        src.stop(now + duration + 0.01);
      } catch (_) {}
    }

    function playStepCompleteSound(isFinal = false) {
      const ctxAudio = ensureAudioContext();
      if (!ctxAudio || ctxAudio.state !== "running") return;

      try {
        const now = ctxAudio.currentTime;
        const notes = isFinal ? [523.25, 659.25, 783.99] : [440, 587.33];
        notes.forEach((freq, idx) => {
          const osc = ctxAudio.createOscillator();
          const gain = ctxAudio.createGain();
          osc.type = "triangle";
          const start = now + idx * 0.065;
          const dur = isFinal ? 0.16 : 0.11;

          osc.frequency.setValueAtTime(freq, start);
          gain.gain.setValueAtTime(0.0001, start);
          gain.gain.linearRampToValueAtTime(0.07, start + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);

          osc.connect(gain);
          gain.connect(ctxAudio.destination);

          osc.start(start);
          osc.stop(start + dur + 0.02);
        });
      } catch (_) {}
    }

    container.innerHTML = "";

    const wrap = document.createElement("div");
    wrap.style.cssText = `
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      width: 100%;
      max-width: 300px;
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
      gap: 6px;
      font-size: 0.82rem;
      color: #f8fafc;
      background: rgba(15, 23, 42, 0.55);
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 12px;
      padding: 7px 10px;
    `;

    const stepBadge = document.createElement("span");
    stepBadge.style.fontWeight = "700";

    const barBadge = document.createElement("span");
    barBadge.style.color = "#fde047";

    statusBar.appendChild(stepBadge);
    statusBar.appendChild(barBadge);

    const hintText = document.createElement("div");
    hintText.style.cssText = `
      font-size: 0.8rem;
      color: #e2e8f0;
      text-align: center;
      min-height: 24px;
      line-height: 1.25;
    `;

    const baseWidth = 294;
    const baseHeight = 364;

    const stage = document.createElement("div");
    stage.style.cssText = `
      position: relative;
      width: 100%;
      aspect-ratio: ${baseWidth} / ${baseHeight};
      max-height: ${baseHeight}px;
      border-radius: 18px;
      overflow: hidden;
      background: #2a1810;
      border: 1px solid rgba(255, 255, 255, 0.14);
      touch-action: none;
    `;

    const canvas = document.createElement("canvas");
    canvas.width = baseWidth;
    canvas.height = baseHeight;
    canvas.style.cssText = `
      width: 100%;
      height: 100%;
      display: block;
      cursor: grab;
    `;

    const starsPanel = document.createElement("div");
    starsPanel.style.cssText = `
      display: none;
      flex-direction: column;
      gap: 7px;
      align-items: center;
      width: 100%;
    `;

    const starsPicker = document.createElement("div");
    starsPicker.style.cssText = `
      display: flex;
      gap: 5px;
      justify-content: center;
      flex-wrap: wrap;
      width: 100%;
    `;

    const backBtn = document.createElement("button");
    backBtn.type = "button";
    backBtn.textContent = "Назад";
    backBtn.style.cssText = `
      padding: 5px 14px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.24);
      background: rgba(15, 23, 42, 0.8);
      color: #e2e8f0;
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
    `;

    starsPanel.appendChild(starsPicker);
    starsPanel.appendChild(backBtn);

    const starButtons = new Map();
    for (const st of STAR_TYPES) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = st.name;
      btn.style.cssText = `
        padding: 5px 9px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.22);
        background: rgba(30, 41, 59, 0.85);
        color: #f8fafc;
        font-size: 0.76rem;
        font-weight: 600;
        cursor: pointer;
        transition: transform 0.12s ease, border-color 0.12s ease, opacity 0.12s ease;
      `;
      btn.addEventListener("click", () => {
        ensureAudioContext();
        if (stagePhase !== "stars" || isAssembled) return;
        const idx = selectedStars.indexOf(st.id);
        if (idx >= 0) {
          selectedStars.splice(idx, 1);
          if (selectedStars.length === 0 && starsFill < 1) {
            isPointerDown = false;
            isPouring = false;
            vibrateOnce(0);
          }
        } else {
          if (selectedStars.length >= MAX_STAR_KINDS) {
            return;
          }
          selectedStars.push(st.id);
        }
        syncStarButtons();
        updateUi();
      });
      starButtons.set(st.id, btn);
      starsPicker.appendChild(btn);
    }

    backBtn.addEventListener("click", () => {
      ensureAudioContext();
      if (stagePhase !== "stars" || isAssembled) return;
      isPointerDown = false;
      isPouring = false;
      vibrateOnce(0);
      starsFill = 0;
      selectedStars = [];
      stagePhase = "powder";
      updateUi();
    });

    const actionRow = document.createElement("div");
    actionRow.style.cssText = `
      display: flex;
      gap: 10px;
      justify-content: center;
      align-items: center;
      flex-wrap: wrap;
      min-height: 36px;
    `;

    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.textContent = "Сохранить";
    saveBtn.style.cssText = `
      display: none;
      padding: 8px 20px;
      border-radius: 999px;
      border: none;
      background: linear-gradient(135deg, #f59e0b, #e11d48);
      color: #fff;
      font-weight: 700;
      font-size: 0.9rem;
      cursor: pointer;
      box-shadow: 0 6px 18px rgba(225, 29, 72, 0.35);
    `;

    actionRow.appendChild(saveBtn);

    stage.appendChild(canvas);
    wrap.appendChild(statusBar);
    wrap.appendChild(hintText);
    wrap.appendChild(stage);
    wrap.appendChild(starsPanel);
    wrap.appendChild(actionRow);
    container.appendChild(wrap);

    const ctx = canvas.getContext("2d");

    const saved = loadSavedRocket();
    let isAssembled = Boolean(saved?.assembled);
    let stagePhase = isAssembled ? "done" : "powder";
    let powderFill = saved ? saved.powderFill : 0;
    let starsFill = saved ? saved.starsFill : 0;
    let selectedStars = saved ? [...saved.selectedStars] : [];

    let isPointerDown = false;
    let isPouring = false;
    let pointerPos = { x: baseWidth / 2, y: 120 };
    let particles = [];
    let assembleAnim = isAssembled ? 1 : 0;
    let deviceVibeAccumulator = 0;
    let soundGrainAccumulator = 0;

    const tableTopY = 264;
    const tubeCx = baseWidth / 2;
    const tubeW = 46;
    const tubeH = 114;
    const tubeLeft = tubeCx - tubeW / 2;

    const meterW = 168;
    const meterH = 14;
    const meterX = (baseWidth - meterW) / 2;
    const meterY = 24;

    function isTubeFullyFilled() {
      return isAssembled || (powderFill >= 1 && starsFill >= 1);
    }

    function getCurrentTubeTopY() {
      const targetY = isAssembled ? 128 : 136;
      return targetY + (1 - assembleAnim) * (isAssembled ? 8 : 0);
    }

    function canPourCurrentStage() {
      if (isAssembled || stagePhase === "done") return false;
      if (stagePhase === "powder") return powderFill < 1;
      if (stagePhase === "stars") return selectedStars.length >= 1 && starsFill < 1;
      return false;
    }

    function isPointerOverPourZone(pt) {
      const topY = getCurrentTubeTopY();
      const horizontalPad = 14;
      const minX = tubeLeft - horizontalPad;
      const maxX = tubeLeft + tubeW + horizontalPad;
      const minY = Math.max(meterY + meterH + 6, topY - 84);
      const maxY = topY + 24;
      return pt.x >= minX && pt.x <= maxX && pt.y >= minY && pt.y <= maxY;
    }

    function syncStarButtons() {
      const limitReached = selectedStars.length >= MAX_STAR_KINDS;
      for (const [id, btn] of starButtons.entries()) {
        const meta = STAR_TYPES.find((x) => x.id === id);
        const active = selectedStars.includes(id);
        const blockedByLimit = !active && limitReached;
        btn.style.borderColor = active ? meta.color : "rgba(255, 255, 255, 0.22)";
        btn.style.background = active ? "rgba(255, 255, 255, 0.16)" : "rgba(30, 41, 59, 0.85)";
        btn.style.opacity = blockedByLimit ? "0.42" : "1";
        btn.style.transform = active ? "translateY(-1px)" : "scale(1)";
      }
    }

    function updateUi() {
      syncStarButtons();

      if (isAssembled || stagePhase === "done") {
        stepBadge.textContent = "Ракета готова";
        const names = selectedStars
          .map((id) => STAR_TYPES.find((s) => s.id === id)?.name)
          .filter(Boolean)
          .join(" + ");
        barBadge.textContent = names || "—";
        hintText.textContent = "Состав сохранён — колпак, фитиль и палочка на месте.";
        starsPanel.style.display = "none";
        saveBtn.style.display = "none";
        canvas.style.cursor = "default";
        return;
      }

      if (stagePhase === "powder") {
        const pct = Math.min(100, Math.round(powderFill * 100));
        stepBadge.textContent = "Шаг 1: Порох";
        barBadge.textContent = `Шкала: ${pct}%`;
        hintText.textContent = "Зажимай или веди над гильзой, чтобы засыпать порох до 100%.";
        starsPanel.style.display = "none";
        saveBtn.style.display = "none";
        canvas.style.cursor = isPouring ? "grabbing" : "grab";
        return;
      }

      if (stagePhase === "stars") {
        const pct = Math.min(100, Math.round(starsFill * 100));
        stepBadge.textContent = `Шаг 2: Звёзды (${selectedStars.length}/${MAX_STAR_KINDS})`;
        barBadge.textContent = `Шкала: ${pct}%`;
        starsPanel.style.display = "flex";
        canvas.style.cursor = isPouring ? "grabbing" : "grab";

        if (starsFill >= 1) {
          hintText.textContent = "Шкала заполнена! Нажми «Сохранить», чтобы собрать ракету.";
          saveBtn.style.display = "inline-block";
        } else if (selectedStars.length === 0) {
          hintText.textContent = "Сначала выбери 1–3 вида звёзд ниже.";
          saveBtn.style.display = "none";
        } else if (selectedStars.length >= MAX_STAR_KINDS) {
          hintText.textContent = "Выбрано максимум 3 вида звёзд. Сыпь над гильзой до 100%.";
          saveBtn.style.display = "none";
        } else {
          hintText.textContent = "Выбери 1–3 вида звёзд и сыпь над гильзой.";
          saveBtn.style.display = "none";
        }
      }
    }

    function spawnPourParticles(x, y, kind) {
      if (kind === "stars" && selectedStars.length === 0) return;
      for (let i = 0; i < 4; i++) {
        let color = "#94a3b8";
        if (kind === "stars") {
          const pickedId = selectedStars[i % selectedStars.length];
          color = STAR_TYPES.find((s) => s.id === pickedId)?.color || "#facc15";
        }
        particles.push({
          x: x + (Math.random() - 0.5) * 12,
          y: y + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 1.3,
          vy: 1.6 + Math.random() * 2.2,
          r: kind === "powder" ? 1.8 + Math.random() * 1.3 : 2.4 + Math.random() * 1.5,
          color,
          kind,
          alpha: 1
        });
      }
    }

    function advanceFill(dtSeconds) {
      const canPourNow = isPointerDown && canPourCurrentStage() && isPointerOverPourZone(pointerPos);
      if (canPourNow !== isPouring) {
        isPouring = canPourNow;
        if (!isPouring) {
          deviceVibeAccumulator = 0;
          soundGrainAccumulator = 0;
          vibrateOnce(0);
        }
        updateUi();
      }

      if (!isPouring) {
        return;
      }

      deviceVibeAccumulator += dtSeconds;
      if (deviceVibeAccumulator >= 0.085) {
        deviceVibeAccumulator = 0;
        vibrateOnce(12);
      }

      soundGrainAccumulator += dtSeconds;
      if (soundGrainAccumulator >= 0.055) {
        soundGrainAccumulator = 0;
        playPourGrainSound(stagePhase);
      }

      const pourY = Math.min(pointerPos.y, getCurrentTubeTopY() - 6);

      if (stagePhase === "powder") {
        powderFill = Math.min(1, powderFill + dtSeconds * 0.46);
        spawnPourParticles(pointerPos.x, pourY, "powder");
        if (powderFill >= 1) {
          powderFill = 1;
          isPouring = false;
          stagePhase = "stars";
          vibrateOnce(28);
          playStepCompleteSound(false);
        }
        updateUi();
      } else if (stagePhase === "stars") {
        starsFill = Math.min(1, starsFill + dtSeconds * 0.42);
        spawnPourParticles(pointerPos.x, pourY, "stars");
        if (starsFill >= 1) {
          starsFill = 1;
          isPouring = false;
          vibrateOnce(28);
          playStepCompleteSound(false);
        }
        updateUi();
      }
    }

    saveBtn.addEventListener("click", () => {
      ensureAudioContext();
      if (isAssembled || powderFill < 1 || starsFill < 1 || selectedStars.length < 1) return;
      isAssembled = true;
      stagePhase = "done";
      isPointerDown = false;
      isPouring = false;
      vibrateOnce(30);
      playStepCompleteSound(true);
      saveRocketState({
        assembled: true,
        powderFill: 1,
        starsFill: 1,
        selectedStars: [...selectedStars]
      });
      updateUi();
    });

    function getCanvasPoint(evt) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((evt.clientX - rect.left) / rect.width) * baseWidth,
        y: ((evt.clientY - rect.top) / rect.height) * baseHeight
      };
    }

    canvas.addEventListener("pointerdown", (e) => {
      ensureAudioContext();
      if (!canPourCurrentStage()) return;
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      pointerPos = getCanvasPoint(e);
      isPointerDown = true;
      isPouring = isPointerOverPourZone(pointerPos);
      if (isPouring) {
        deviceVibeAccumulator = 0.085;
        soundGrainAccumulator = 0.055;
      }
      updateUi();
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!isPointerDown || !canPourCurrentStage()) return;
      pointerPos = getCanvasPoint(e);
      const overZone = isPointerOverPourZone(pointerPos);
      if (overZone !== isPouring) {
        isPouring = overZone;
        if (!isPouring) {
          vibrateOnce(0);
        } else {
          deviceVibeAccumulator = 0.085;
          soundGrainAccumulator = 0.055;
        }
        updateUi();
      }
    });

    const stopPour = (e) => {
      if (canvas.hasPointerCapture && canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
      isPointerDown = false;
      isPouring = false;
      deviceVibeAccumulator = 0;
      soundGrainAccumulator = 0;
      vibrateOnce(0);
      if (!isAssembled && stagePhase !== "done") {
        updateUi();
      }
    };

    canvas.addEventListener("pointerup", stopPour);
    canvas.addEventListener("pointercancel", stopPour);

    function drawTableBackground() {
      const bgGrad = ctx.createLinearGradient(0, 0, 0, baseHeight);
      bgGrad.addColorStop(0, "#1d2436");
      bgGrad.addColorStop(0.72, "#2b2124");
      bgGrad.addColorStop(0.72, "#5c341e");
      bgGrad.addColorStop(1, "#3b1f10");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, baseWidth, baseHeight);

      ctx.save();
      ctx.strokeStyle = "rgba(255, 228, 196, 0.08)";
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 6; i++) {
        const y = tableTopY + 14 + i * 16;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(baseWidth * 0.35, y - 3, baseWidth * 0.65, y + 4, baseWidth, y);
        ctx.stroke();
      }

      ctx.fillStyle = "rgba(10, 8, 12, 0.42)";
      ctx.beginPath();
      ctx.ellipse(tubeCx, tableTopY + 8, 42, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawProgressMeter() {
      const value = stagePhase === "powder"
        ? powderFill
        : stagePhase === "stars"
          ? starsFill
          : 1;

      ctx.save();
      ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
      ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(meterX, meterY, meterW, meterH, 7);
      ctx.fill();
      ctx.stroke();

      const fillW = Math.max(0, (meterW - 4) * Math.min(1, value));
      if (fillW > 0) {
        const barGrad = ctx.createLinearGradient(meterX, meterY, meterX + meterW, meterY);
        if (stagePhase === "powder") {
          barGrad.addColorStop(0, "#64748b");
          barGrad.addColorStop(1, "#cbd5e1");
        } else {
          barGrad.addColorStop(0, "#f59e0b");
          barGrad.addColorStop(1, "#fb7185");
        }
        ctx.fillStyle = barGrad;
        ctx.beginPath();
        ctx.roundRect(meterX + 2, meterY + 2, fillW, meterH - 4, 5);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawRocketOrTube() {
      const topY = getCurrentTubeTopY();
      const bottomY = topY + tubeH;
      const filled = isTubeFullyFilled();

      ctx.save();

      if (assembleAnim > 0) {
        const stickLen = 50 * assembleAnim;
        ctx.fillStyle = "#d97706";
        ctx.strokeStyle = "#92400e";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(tubeCx - 2.5, bottomY, 5, stickLen, 2.5);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = "#a16207";
        ctx.lineWidth = 2.8;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(tubeCx - 11, bottomY - 1);
        ctx.quadraticCurveTo(tubeCx - 17, bottomY + 15 * assembleAnim, tubeCx - 10, bottomY + 30 * assembleAnim);
        ctx.stroke();
      }

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(tubeLeft + 3, topY + 3, tubeW - 6, tubeH - 6, 4);
      ctx.clip();

      ctx.fillStyle = filled ? "#fff1f2" : "#1e293b";
      ctx.fillRect(tubeLeft, topY, tubeW, tubeH);

      if (!filled) {
        const innerH = tubeH - 6;
        const innerBottom = bottomY - 3;

        const powderH = innerH * 0.5 * powderFill;
        if (powderH > 0) {
          ctx.fillStyle = "#64748b";
          ctx.fillRect(tubeLeft + 3, innerBottom - powderH, tubeW - 6, powderH);
        }

        const starsH = innerH * 0.5 * starsFill;
        if (starsH > 0 && selectedStars.length > 0) {
          const starsTop = innerBottom - powderH - starsH;
          const primaryId = selectedStars[0];
          const primaryColor = STAR_TYPES.find((s) => s.id === primaryId)?.color || "#facc15";
          ctx.fillStyle = primaryColor;
          ctx.globalAlpha = 0.85;
          ctx.fillRect(tubeLeft + 3, starsTop, tubeW - 6, starsH);
          ctx.globalAlpha = 1;

          const count = selectedStars.length;
          const dotsCount = Math.min(16, Math.floor(starsH * 0.45));
          for (let i = 0; i < dotsCount; i++) {
            const stId = selectedStars[i % count];
            const stMeta = STAR_TYPES.find((s) => s.id === stId) || STAR_TYPES[0];
            const dx = tubeLeft + 8 + ((i * 13) % Math.max(8, tubeW - 16));
            const dy = starsTop + 5 + ((i * 11) % Math.max(6, starsH - 8));
            ctx.fillStyle = stMeta.glow;
            ctx.beginPath();
            ctx.arc(dx, dy, 2.3, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      ctx.restore();

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(tubeLeft + 1.5, topY + 1.5, tubeW - 3, tubeH - 3, 5);
      ctx.clip();

      if (filled) {
        ctx.fillStyle = "#fff1f2";
        ctx.fillRect(tubeLeft, topY, tubeW, tubeH);
      }

      ctx.strokeStyle = filled ? "#e11d48" : "rgba(225, 29, 72, 0.72)";
      ctx.lineWidth = filled ? 6.5 : 5.5;
      for (let offset = -tubeH; offset < tubeW + tubeH; offset += 18) {
        ctx.beginPath();
        ctx.moveTo(tubeLeft + offset, topY);
        ctx.lineTo(tubeLeft + offset + tubeH * 0.55, bottomY);
        ctx.stroke();
      }
      ctx.restore();

      ctx.beginPath();
      ctx.roundRect(tubeLeft, topY, tubeW, tubeH, 6);
      ctx.strokeStyle = "#fff1f2";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      if (assembleAnim > 0) {
        const capH = 34 * assembleAnim;
        const capW = tubeW + 8;
        ctx.fillStyle = "#be123c";
        ctx.strokeStyle = "#881337";
        ctx.lineWidth = 2;
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(tubeCx, topY - capH);
        ctx.lineTo(tubeCx - capW / 2, topY + 2);
        ctx.lineTo(tubeCx + capW / 2, topY + 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      ctx.restore();
    }

    function drawParticles() {
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08;
        p.alpha -= 0.03;
        if (p.alpha <= 0 || p.y > tableTopY + 10) {
          particles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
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

    let lastTime = performance.now();
    let rafId = null;

    function renderLoop(now) {
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      syncCanvasDpr();
      ctx.clearRect(0, 0, baseWidth, baseHeight);

      advanceFill(dt);

      if (isAssembled && assembleAnim < 1) {
        assembleAnim = Math.min(1, assembleAnim + dt * 4.5);
      }

      drawTableBackground();
      drawProgressMeter();
      drawRocketOrTube();
      drawParticles();

      rafId = requestAnimationFrame(renderLoop);
    }

    updateUi();
    rafId = requestAnimationFrame(renderLoop);

    const observer = new MutationObserver(() => {
      if (!document.body.contains(wrap) && rafId) {
        cancelAnimationFrame(rafId);
        vibrateOnce(0);
        if (audioCtx && typeof audioCtx.close === "function") {
          audioCtx.close().catch(() => {});
          audioCtx = null;
        }
        observer.disconnect();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }
};