window.ADVENT_DAY_20 = {
  text: "Музыкальная шкатулка",
  icon: `
    <svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="d20IcoBrass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f3d48c" />
          <stop offset="50%" stop-color="#a87228" />
          <stop offset="100%" stop-color="#3c210d" />
        </linearGradient>
      </defs>
      <rect x="20" y="24" width="80" height="14" rx="4" fill="url(#d20IcoBrass)" stroke="#fde68a" stroke-width="1.2" />
      <rect x="24" y="38" width="72" height="38" rx="5" fill="#4a2e16" stroke="url(#d20IcoBrass)" stroke-width="3" />
      <circle cx="60" cy="57" r="11" fill="none" stroke="#f3d48c" stroke-width="2" />
      <line x1="60" y1="57" x2="77" y2="47" stroke="#fde68a" stroke-width="3" stroke-linecap="round" />
      <circle cx="79" cy="46" r="4.5" fill="#f3d48c" />
    </svg>
  `,

  renderModal: function (container) {
    container.innerHTML = `
      <style>
        .d20-wrap {
          position: relative;
          width: 100%;
          max-width: 420px;
          margin: 0 auto;
          border-radius: 22px;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 50% 44%, #362318 0%, #170f0b 60%, #090604 100%);
          border: 1px solid rgba(243, 212, 140, 0.24);
          box-shadow: 0 22px 50px rgba(0, 0, 0, 0.72);
          user-select: none;
          -webkit-user-select: none;
        }
        .d20-stage {
          position: relative;
          z-index: 2;
          padding: 24px 16px 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .d20-heading {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 0.9rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #f3d48c;
          margin-bottom: 18px;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.85);
        }
        .d20-box-scene {
          position: relative;
          width: 224px;
          height: 204px;
          display: flex;
          align-items: flex-end;
          justify-content: center;
        }
        .d20-glow {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 270px;
          height: 215px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255, 214, 128, 0.44) 0%, rgba(196, 134, 44, 0.16) 55%, rgba(0, 0, 0, 0) 76%);
          opacity: 0.08;
          pointer-events: none;
          transition: opacity 0.22s ease;
          z-index: 0;
        }
        .d20-wrap.is-cranking .d20-glow {
          opacity: 1;
        }
        .d20-box-svg {
          position: relative;
          z-index: 1;
          width: 224px;
          height: 204px;
          overflow: visible;
          filter: drop-shadow(0 16px 26px rgba(0, 0, 0, 0.82));
        }
        .d20-lid-light {
          opacity: 0.1;
          transition: opacity 0.18s ease;
        }
        .d20-wrap.is-cranking .d20-lid-light {
          opacity: 0.95;
        }
        .d20-crank-zone {
          position: absolute;
          left: 112px;
          top: 110px;
          width: 148px;
          height: 148px;
          margin-left: -18px;
          margin-top: -18px;
          border-radius: 50%;
          touch-action: none;
          cursor: grab;
          z-index: 3;
        }
        .d20-crank-zone:active {
          cursor: grabbing;
        }
        .d20-crank-pivot {
          position: absolute;
          left: 0;
          top: 0;
          width: 78px;
          height: 36px;
          transform-origin: 18px 18px;
          transform: rotate(-35deg);
          will-change: transform;
        }
        .d20-crank-svg {
          width: 100%;
          height: 100%;
          overflow: visible;
          filter: drop-shadow(0 5px 10px rgba(0, 0, 0, 0.72));
        }
        .d20-desk {
          position: relative;
          z-index: 1;
          width: 100%;
          margin-top: -14px;
          padding: 18px 18px 16px;
          background:
            repeating-linear-gradient(
              94deg,
              rgba(255, 222, 179, 0.025) 0px,
              rgba(255, 222, 179, 0.025) 2px,
              rgba(0, 0, 0, 0.24) 2px,
              rgba(0, 0, 0, 0.24) 11px
            ),
            linear-gradient(180deg, #2b1810 0%, #170d08 58%, #0c0604 100%);
          border-top: 1px solid rgba(243, 212, 140, 0.16);
          box-shadow: inset 0 12px 24px rgba(0, 0, 0, 0.78);
          text-align: center;
        }
        .d20-status {
          font-size: 0.84rem;
          color: #e8d8bc;
        }
      </style>

      <div class="d20-wrap" id="d20Wrap">
        <div class="d20-stage">
          <div class="d20-heading">Музыкальная шкатулка</div>

          <div class="d20-box-scene">
            <div class="d20-glow"></div>

            <svg class="d20-box-svg" viewBox="0 0 240 218" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="d20BronzeDark" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#5d4932" />
                  <stop offset="45%" stop-color="#2c2117" />
                  <stop offset="100%" stop-color="#150f0a" />
                </linearGradient>
                <linearGradient id="d20BrassRelief" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stop-color="#f6de9c" />
                  <stop offset="52%" stop-color="#b88433" />
                  <stop offset="100%" stop-color="#593813" />
                </linearGradient>
                <radialGradient id="d20WarmLidGlow" cx="50%" cy="55%" r="55%">
                  <stop offset="0%" stop-color="#ffe7a3" stop-opacity="0.95" />
                  <stop offset="100%" stop-color="#d97706" stop-opacity="0" />
                </radialGradient>
              </defs>

              <rect x="64" y="12" width="24" height="12" rx="3" fill="url(#d20BrassRelief)" />
              <rect x="152" y="12" width="24" height="12" rx="3" fill="url(#d20BrassRelief)" />

              <path d="M 22 46 L 28 24 Q 30 20 35 20 L 205 20 Q 210 20 212 24 L 218 46 Z"
                    fill="url(#d20BronzeDark)" stroke="url(#d20BrassRelief)" stroke-width="2.6" />
              <ellipse class="d20-lid-light" cx="120" cy="34" rx="74" ry="12" fill="url(#d20WarmLidGlow)" />
              <path d="M 48 36 Q 85 24 120 35 Q 155 24 192 36 Q 155 46 120 38 Q 85 46 48 36 Z"
                    fill="none" stroke="url(#d20BrassRelief)" stroke-width="2.5" />

              <rect x="24" y="46" width="192" height="142" rx="6"
                    fill="url(#d20BronzeDark)" stroke="url(#d20BrassRelief)" stroke-width="3.2" />

              <g fill="none" stroke="url(#d20BrassRelief)" stroke-linecap="round" stroke-linejoin="round">
                <path d="M 120 62 C 134 78, 136 112, 120 156 C 104 112, 106 78, 120 62 Z" stroke-width="4" />
                <path d="M 120 82 C 127 96, 127 124, 120 142 C 113 124, 113 96, 120 82 Z" stroke-width="2.5" />
                <path d="M 104 96 C 72 72, 48 86, 54 112 C 58 128, 84 126, 94 112" stroke-width="4.2" />
                <path d="M 104 124 C 74 134, 54 158, 74 170 C 90 178, 102 158, 108 144" stroke-width="3.6" />
                <path d="M 88 70 C 66 58, 44 66, 42 82" stroke-width="3.2" />
                <path d="M 136 96 C 168 72, 192 86, 186 112 C 182 128, 156 126, 146 112" stroke-width="4.2" />
                <path d="M 136 124 C 166 134, 186 158, 166 170 C 150 178, 138 158, 132 144" stroke-width="3.6" />
                <path d="M 152 70 C 174 58, 196 66, 198 82" stroke-width="3.2" />
              </g>

              <path d="M 24 64 L 42 46 M 216 64 L 198 46 M 24 170 L 42 188 M 216 170 L 198 188"
                    stroke="url(#d20BrassRelief)" stroke-width="5" stroke-linecap="round" />

              <path d="M 32 188 L 62 188 L 56 208 L 36 208 Q 30 202 32 188 Z" fill="url(#d20BrassRelief)" />
              <path d="M 178 188 L 208 188 Q 210 202 204 208 L 184 208 Z" fill="url(#d20BrassRelief)" />
              <path d="M 96 188 Q 120 198 144 188" fill="none" stroke="url(#d20BrassRelief)" stroke-width="3.5" />

              <!-- Центральное кольцо оси на фасаде -->
              <circle cx="120" cy="118" r="14" fill="#23170f" stroke="url(#d20BrassRelief)" stroke-width="3" />
            </svg>

            <div class="d20-crank-zone" id="d20CrankZone" title="Крути рычаг по кругу">
              <div class="d20-crank-pivot" id="d20CrankPivot">
                <svg class="d20-crank-svg" viewBox="0 0 84 36" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="d20LeverGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stop-color="#f6de9c" />
                      <stop offset="55%" stop-color="#c4903c" />
                      <stop offset="100%" stop-color="#694316" />
                    </linearGradient>
                  </defs>
                  <rect x="18" y="14" width="46" height="8" rx="4" fill="url(#d20LeverGrad)" />
                  <circle cx="67" cy="18" r="10.5" fill="url(#d20LeverGrad)" stroke="#fff0c2" stroke-width="1.6" />
                  <circle cx="18" cy="18" r="7.5" fill="#3a2512" stroke="#f6de9c" stroke-width="2" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div class="d20-desk">
          <div class="d20-status" id="d20Status">Крути рычаг по кругу: по часовой — вперёд, против — в обратку</div>
        </div>
      </div>
    `;

    const wrap = container.querySelector("#d20Wrap");
    const crankZone = container.querySelector("#d20CrankZone");
    const crankPivot = container.querySelector("#d20CrankPivot");
    const status = container.querySelector("#d20Status");

    const MELODY = [
      659.25, 783.99, 987.77, 880.00, 783.99, 659.25,
      523.25, 659.25, 783.99, 739.99, 659.25, 587.33,
      659.25, 783.99, 1046.50, 987.77, 880.00, 783.99,
      659.25, 783.99, 587.33, 523.25,
    ];

    let audioCtx = null;
    let activeNodes = [];
    let isDragging = false;
    let lastPointerAngle = 0;
    let crankDeg = -35;
    let noteIndex = 0;
    let nextNoteAt = 0;
    let idleTimeout = null;

    function ensureAudioCtx() {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      return audioCtx;
    }

    function stopAllAudio() {
      if (!audioCtx) return;
      for (const n of activeNodes) {
        try {
          n.gain.gain.cancelScheduledValues(audioCtx.currentTime);
          n.gain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.025);
          n.osc.stop(audioCtx.currentTime + 0.14);
        } catch (_) {}
      }
      activeNodes = [];
    }

    function triggerMelodyNote(freq, reversed) {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const gain = ctx.createGain();
      const overGain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);

      overtone.type = "sine";
      overtone.frequency.setValueAtTime(freq * (reversed ? 1.5 : 2), t);
      overGain.gain.setValueAtTime(0.026, t);
      overGain.gain.exponentialRampToValueAtTime(0.0008, t + 0.42);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.095, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.68);

      osc.connect(gain);
      overtone.connect(overGain);
      overGain.connect(gain);
      gain.connect(ctx.destination);

      osc.start(t);
      overtone.start(t);
      osc.stop(t + 0.72);
      overtone.stop(t + 0.46);

      activeNodes.push({ osc, gain }, { osc: overtone, gain: overGain });
      if (activeNodes.length > 16) activeNodes.splice(0, activeNodes.length - 16);
    }

    function setCranking(active, reversed) {
      wrap.classList.toggle("is-cranking", active);
      if (!active) {
        stopAllAudio();
        status.textContent = "Остановлено — крути рычаг по кругу для звучания";
      } else {
        status.textContent = reversed ? "Играет в обратку…" : "Играет вперёд…";
      }
    }

    function getPointerAngle(e) {
      const rect = crankZone.getBoundingClientRect();
      const cx = rect.left + 18;
      const cy = rect.top + 18;
      return Math.atan2(e.clientY - cy, e.clientX - cx);
    }

    function normalizeDeltaAngle(diff) {
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      return diff;
    }

    function stepByAngle(deltaRad) {
      if (Math.abs(deltaRad) < 0.008) return;
      const nowMs = performance.now();
      const reversed = deltaRad < 0;
      const step = reversed ? -1 : 1;

      crankDeg += (deltaRad * 180) / Math.PI;
      crankPivot.style.transform = `rotate(${crankDeg}deg)`;
      setCranking(true, reversed);

      if (nowMs >= nextNoteAt) {
        noteIndex = (noteIndex + step + MELODY.length) % MELODY.length;
        triggerMelodyNote(MELODY[noteIndex], reversed);
        const speed = Math.min(1, Math.abs(deltaRad) / 0.35);
        nextNoteAt = nowMs + Math.round(350 - speed * 165);
      }

      if (idleTimeout) clearTimeout(idleTimeout);
      idleTimeout = setTimeout(() => {
        setCranking(false, false);
      }, 170);
    }

    crankZone.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      isDragging = true;
      lastPointerAngle = getPointerAngle(e);
      crankZone.setPointerCapture(e.pointerId);
      ensureAudioCtx();
    });

    crankZone.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const angle = getPointerAngle(e);
      const delta = normalizeDeltaAngle(angle - lastPointerAngle);
      lastPointerAngle = angle;
      stepByAngle(delta);
    });

    const releaseCrank = () => {
      if (!isDragging) return;
      isDragging = false;
      if (idleTimeout) {
        clearTimeout(idleTimeout);
        idleTimeout = null;
      }
      setCranking(false, false);
    };

    crankZone.addEventListener("pointerup", releaseCrank);
    crankZone.addEventListener("pointercancel", releaseCrank);
    crankZone.addEventListener("lostpointercapture", releaseCrank);

    const observer = new MutationObserver(() => {
      if (!container.isConnected) {
        releaseCrank();
        if (audioCtx) {
          audioCtx.close().catch(() => {});
          audioCtx = null;
        }
        observer.disconnect();
      }
    });
    if (container.parentElement) {
      observer.observe(container.parentElement, { childList: true });
    }
  }
};