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
        <!-- Сугроб -->
        <ellipse cx="120" cy="196" rx="74" ry="12" fill="#dbeafe" opacity="0.9" />

        <!-- Руки-веточки -->
        <g stroke="#6b3e1b" stroke-width="3.6" stroke-linecap="round" fill="none">
          <path d="M 88 122 L 54 104" />
          <path d="M 65 110 L 56 96" stroke-width="2.5" />
          <path d="M 62 108 L 48 111" stroke-width="2.5" />

          <path d="M 152 122 L 186 104" />
          <path d="M 175 110 L 184 96" stroke-width="2.5" />
          <path d="M 178 108 L 192 111" stroke-width="2.5" />
        </g>

        <!-- Нижний ком -->
        <circle cx="120" cy="164" r="36" fill="url(#smBall)" />

        <!-- Средний ком -->
        <circle cx="120" cy="116" r="27" fill="url(#smBall)" />
        <!-- Пуговицы -->
        <circle cx="120" cy="108" r="2.7" fill="#1e293b" />
        <circle cx="120" cy="118" r="2.7" fill="#1e293b" />
        <circle cx="120" cy="128" r="2.7" fill="#1e293b" />

        <!-- Шарф -->
        <path d="M 98 95 Q 120 103 142 95" fill="none" stroke="url(#smScarf)" stroke-width="8.5" stroke-linecap="round" />
        <path d="M 131 97 L 136 124 L 146 121 L 140 96 Z" fill="url(#smScarf)" />

        <!-- Голова -->
        <circle cx="120" cy="74" r="21" fill="url(#smBall)" />

        <!-- Глаза и улыбка -->
        <circle cx="113" cy="69" r="2.4" fill="#0f172a" />
        <circle cx="127" cy="69" r="2.4" fill="#0f172a" />
        <circle cx="112" cy="81" r="1.4" fill="#1e293b" />
        <circle cx="116" cy="83.5" r="1.4" fill="#1e293b" />
        <circle cx="120" cy="84.5" r="1.4" fill="#1e293b" />
        <circle cx="124" cy="83.5" r="1.4" fill="#1e293b" />
        <circle cx="128" cy="81" r="1.4" fill="#1e293b" />

        <!-- Морковка -->
        <polygon points="120,73 120,78 138,76" fill="#f97316" />

        <!-- Цилиндр -->
        <g transform="translate(120, 54) rotate(-6)">
          <ellipse cx="0" cy="0" rx="23" ry="4.5" fill="#0f172a" />
          <rect x="-14" y="-24" width="28" height="24" rx="2" fill="url(#smHat)" />
          <rect x="-14" y="-7" width="28" height="5" fill="#ef4444" />
        </g>
      </g>
    </svg>
  `,

  renderModal: function(container, closeModal) {
    const STORAGE_KEY = "advent_day12_snowman_v1";

    if (!document.getElementById("snowman-builder-styles")) {
      const style = document.createElement("style");
      style.id = "snowman-builder-styles";
      style.innerHTML = `
        .sm-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          user-select: none;
          -webkit-user-select: none;
        }
        .sm-scene {
          position: relative;
          width: 268px;
          height: 276px;
          margin: 0 auto 10px;
          border-radius: 22px;
          background: radial-gradient(circle at 50% 25%, #1c315c 0%, #0b1326 88%);
          border: 1px solid rgba(143, 163, 200, 0.22);
          box-shadow: inset 0 4px 20px rgba(0, 0, 0, 0.45);
          overflow: hidden;
          touch-action: none;
        }
        .sm-svg {
          width: 100%;
          height: 100%;
          display: block;
          overflow: visible;
        }
        .sm-snowball-pad {
          cursor: pointer;
          transition: transform 0.14s ease;
          transform-origin: 134px 228px;
        }
        .sm-snowball-pad:active {
          transform: scale(0.95);
        }
        .sm-part-pop {
          animation: sm-pop-in 0.42s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        @keyframes sm-pop-in {
          0% { transform: scale(0.45) translateY(-18px); opacity: 0; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }
        .sm-snow-flake {
          position: absolute;
          top: -10px;
          background: #ffffff;
          border-radius: 50%;
          pointer-events: none;
          opacity: 0.75;
          animation: sm-fall var(--dur, 5s) linear infinite;
          animation-delay: var(--del, 0s);
        }
        @keyframes sm-fall {
          0% { transform: translateY(0) translateX(0); opacity: 0; }
          15% { opacity: 0.8; }
          85% { opacity: 0.8; }
          100% { transform: translateY(290px) translateX(var(--drift, 12px)); opacity: 0; }
        }
        .sm-burst-particle {
          position: absolute;
          background: #ffffff;
          border-radius: 50%;
          pointer-events: none;
          z-index: 10;
          animation: sm-burst 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes sm-burst {
          0% { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(var(--tx), var(--ty)) scale(0.2); opacity: 0; }
        }
        .sm-bar-wrap {
          width: 100%;
          max-width: 268px;
          height: 8px;
          background: rgba(255, 255, 255, 0.08);
          border-radius: 99px;
          overflow: hidden;
          margin-bottom: 10px;
        }
        .sm-bar-fill {
          height: 100%;
          width: 0%;
          background: linear-gradient(90deg, #60a5fa, #f6c975);
          border-radius: 99px;
          transition: width 0.2s ease;
        }
        .sm-customizer {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          justify-content: center;
          width: 100%;
          max-width: 276px;
          margin-bottom: 8px;
        }
        .sm-btn {
          border: none;
          border-radius: 11px;
          padding: 8px 11px;
          font-size: 0.78rem;
          font-weight: 700;
          cursor: pointer;
          background: rgba(255, 255, 255, 0.08);
          color: #e2e8f0;
          border: 1px solid rgba(255, 255, 255, 0.12);
          transition: transform 0.14s ease, background 0.2s ease;
          -webkit-tap-highlight-color: transparent;
        }
        .sm-btn:active {
          transform: scale(0.95);
        }
        .sm-btn-gold {
          background: linear-gradient(135deg, #f6c975 0%, #d9913b 100%);
          color: #141824;
          border: none;
          box-shadow: 0 4px 14px rgba(217, 145, 59, 0.28);
        }
        .sm-hint {
          font-size: 0.78rem;
          color: #8fa3c8;
          text-transform: uppercase;
          letter-spacing: 0.07em;
          text-align: center;
          min-height: 1.3em;
        }
      `;
      document.head.appendChild(style);
    }

    const HATS = ["tophat", "bucket", "santa"];
    const SCARVES = ["#ef4444", "#3b82f6", "#10b981", "#f59e0b"];
    const NOSES = ["carrot", "button", "twig"];

    let state = {
      ballsCount: 0, // 0, 1, 2, 3 (3 = все три кома готовы)
      rollProgress: 0, // 0..100 для текущего кома
      hatIdx: 0,
      scarfIdx: 0,
      noseIdx: 0
    };

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed.ballsCount === "number") {
          state = Object.assign(state, parsed);
        }
      }
    } catch (e) {}

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {}
    }

    container.innerHTML = `
      <div class="sm-wrap">
        <div class="sm-scene" id="smScene">
          <svg class="sm-svg" id="smSvg" viewBox="0 0 268 276" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="mSmSnow" cx="38%" cy="32%" r="68%">
                <stop offset="0%" stop-color="#ffffff" />
                <stop offset="68%" stop-color="#eef5fc" />
                <stop offset="100%" stop-color="#c3d7ed" />
              </radialGradient>
              <linearGradient id="mSmGround" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#f1f5f9" />
                <stop offset="100%" stop-color="#cbd5e1" />
              </linearGradient>
              <linearGradient id="mSmTopHat" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#1e293b" />
                <stop offset="50%" stop-color="#334155" />
                <stop offset="100%" stop-color="#0f172a" />
              </linearGradient>
              <linearGradient id="mSmBucket" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#64748b" />
                <stop offset="45%" stop-color="#94a3b8" />
                <stop offset="100%" stop-color="#475569" />
              </linearGradient>
              <filter id="mSmShadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="#040814" flood-opacity="0.45" />
              </filter>
            </defs>

            <!-- Звёзды и месяц на фоне -->
            <path d="M 218 32 A 11 11 0 1 0 231 46 A 9 9 0 1 1 218 32 Z" fill="#fef08a" opacity="0.85" />
            <circle cx="48" cy="42" r="1.5" fill="#ffffff" opacity="0.7" />
            <circle cx="88" cy="28" r="1.2" fill="#ffffff" opacity="0.6" />
            <circle cx="176" cy="36" r="1.4" fill="#ffffff" opacity="0.75" />
            <circle cx="36" cy="92" r="1.2" fill="#ffffff" opacity="0.55" />
            <circle cx="234" cy="98" r="1.5" fill="#ffffff" opacity="0.65" />

            <!-- Снежный сугроб внизу -->
            <path d="M -10 238 Q 70 224 134 232 Q 205 224 278 238 L 278 282 L -10 282 Z" fill="url(#mSmGround)" />

            <!-- Слой собранного снеговика -->
            <g id="smBodyGroup" filter="url(#mSmShadow)"></g>

            <!-- Интерактивный ком для катания (пока не собраны все 3 кома) -->
            <g id="smRollingGroup" class="sm-snowball-pad" filter="url(#mSmShadow)"></g>
          </svg>
        </div>

        <div class="sm-bar-wrap" id="smBarWrap">
          <div class="sm-bar-fill" id="smBarFill"></div>
        </div>

        <div class="sm-customizer" id="smCustomizer" style="display:none;">
          <button type="button" class="sm-btn" id="smHatBtn">🎩 Головной убор</button>
          <button type="button" class="sm-btn" id="smScarfBtn">🧣 Шарф</button>
          <button type="button" class="sm-btn" id="smNoseBtn">🥕 Нос</button>
          <button type="button" class="sm-btn sm-btn-gold" id="smRebuildBtn">Слепить заново</button>
        </div>

        <div class="sm-hint" id="smHint"></div>
      </div>
    `;

    const sceneEl = container.querySelector("#smScene");
    const bodyGroup = container.querySelector("#smBodyGroup");
    const rollingGroup = container.querySelector("#smRollingGroup");
    const barWrap = container.querySelector("#smBarWrap");
    const barFill = container.querySelector("#smBarFill");
    const customizer = container.querySelector("#smCustomizer");
    const hintEl = container.querySelector("#smHint");

    // Фоновый лёгкий снегопад
    for (let i = 0; i < 18; i++) {
      const fl = document.createElement("span");
      fl.className = "sm-snow-flake";
      const size = (2 + Math.random() * 2.5).toFixed(1);
      fl.style.width = size + "px";
      fl.style.height = size + "px";
      fl.style.left = (Math.random() * 100).toFixed(1) + "%";
      fl.style.setProperty("--dur", (4 + Math.random() * 4).toFixed(2) + "s");
      fl.style.setProperty("--del", (-Math.random() * 5).toFixed(2) + "s");
      fl.style.setProperty("--drift", ((Math.random() - 0.5) * 24).toFixed(0) + "px");
      sceneEl.appendChild(fl);
    }

    function spawnSnowBurst(cx, cy, count) {
      for (let i = 0; i < count; i++) {
        const p = document.createElement("span");
        p.className = "sm-burst-particle";
        const size = (3 + Math.random() * 4.5).toFixed(1);
        const angle = Math.random() * Math.PI * 2;
        const dist = 24 + Math.random() * 52;
        p.style.width = size + "px";
        p.style.height = size + "px";
        p.style.left = cx + "px";
        p.style.top = cy + "px";
        p.style.setProperty("--tx", (Math.cos(angle) * dist).toFixed(1) + "px");
        p.style.setProperty("--ty", (Math.sin(angle) * dist).toFixed(1) + "px");
        sceneEl.appendChild(p);
        setTimeout(() => p.remove(), 600);
      }
    }

    function renderHat(hatType) {
      if (hatType === "tophat") {
        return `
          <g transform="translate(134, 66) rotate(-5)">
            <ellipse cx="0" cy="0" rx="25" ry="5" fill="#0f172a" />
            <rect x="-15" y="-26" width="30" height="26" rx="2.5" fill="url(#mSmTopHat)" />
            <rect x="-15" y="-8" width="30" height="5.5" fill="#ef4444" />
          </g>
        `;
      }
      if (hatType === "bucket") {
        return `
          <g transform="translate(134, 67) rotate(6)">
            <polygon points="-14,0 14,0 18,-25 -18,-25" fill="url(#mSmBucket)" />
            <ellipse cx="0" cy="-25" rx="18" ry="3.5" fill="#334155" />
            <path d="M -16 -12 Q 0 -22 16 -12" fill="none" stroke="#1e293b" stroke-width="1.8" />
          </g>
        `;
      }
      // santa
      return `
        <g transform="translate(134, 67)">
          <path d="M -20 0 C -14 -24, 6 -32, 24 -18 C 14 -12, 18 -2, 20 0 Z" fill="#dc2626" />
          <rect x="-22" y="-4" width="44" height="8" rx="4" fill="#ffffff" />
          <circle cx="25" cy="-16" r="5.5" fill="#ffffff" />
        </g>
      `;
    }

    function renderNose(noseType) {
      if (noseType === "carrot") {
        return `<polygon points="134,85 134,91 155,88.5" fill="#f97316" />`;
      }
      if (noseType === "button") {
        return `<circle cx="134" cy="88" r="3.6" fill="#ef4444" />`;
      }
      return `<path d="M 134 88 L 148 84 M 142 86 L 146 81" stroke="#6b3e1b" stroke-width="2.6" stroke-linecap="round" />`;
    }

    function renderSnowman(animateLastBall) {
      let html = "";

      // 1. Нижний ком
      if (state.ballsCount >= 1) {
        html += `<circle class="${animateLastBall === 1 ? "sm-part-pop" : ""}" cx="134" cy="196" r="42" fill="url(#mSmSnow)" />`;
      }

      // 2. Средний ком + руки + пуговицы
      if (state.ballsCount >= 2) {
        const cls = animateLastBall === 2 ? "sm-part-pop" : "";
        html += `
          <g class="${cls}">
            <g stroke="#6b3e1b" stroke-width="4" stroke-linecap="round" fill="none">
              <path d="M 102 142 L 64 122" />
              <path d="M 76 129 L 66 113" stroke-width="2.8" />
              <path d="M 73 127 L 57 130" stroke-width="2.8" />

              <path d="M 166 142 L 204 122" />
              <path d="M 192 129 L 202 113" stroke-width="2.8" />
              <path d="M 195 127 L 211 130" stroke-width="2.8" />
            </g>
            <circle cx="134" cy="138" r="31" fill="url(#mSmSnow)" />
            <circle cx="134" cy="128" r="3" fill="#1e293b" />
            <circle cx="134" cy="140" r="3" fill="#1e293b" />
            <circle cx="134" cy="152" r="3" fill="#1e293b" />
          </g>
        `;
      }

      // 3. Голова + шарф + лицо + шапка
      if (state.ballsCount >= 3) {
        const scarfColor = SCARVES[state.scarfIdx % SCARVES.length];
        const cls = animateLastBall === 3 ? "sm-part-pop" : "";
        html += `
          <g class="${cls}">
            <!-- Шарф -->
            <path d="M 110 111 Q 134 120 158 111" fill="none" stroke="${scarfColor}" stroke-width="9.5" stroke-linecap="round" />
            <path d="M 146 113 L 152 145 L 163 142 L 156 112 Z" fill="${scarfColor}" />

            <!-- Голова -->
            <circle cx="134" cy="88" r="24" fill="url(#mSmSnow)" />

            <!-- Глаза и улыбка -->
            <circle cx="126" cy="82" r="2.7" fill="#0f172a" />
            <circle cx="142" cy="82" r="2.7" fill="#0f172a" />
            <circle cx="125" cy="95" r="1.6" fill="#1e293b" />
            <circle cx="129.5" cy="98" r="1.6" fill="#1e293b" />
            <circle cx="134" cy="99" r="1.6" fill="#1e293b" />
            <circle cx="138.5" cy="98" r="1.6" fill="#1e293b" />
            <circle cx="143" cy="95" r="1.6" fill="#1e293b" />

            <!-- Нос -->
            ${renderNose(NOSES[state.noseIdx % NOSES.length])}

            <!-- Головной убор -->
            ${renderHat(HATS[state.hatIdx % HATS.length])}
          </g>
        `;
      }

      bodyGroup.innerHTML = html;

      // Отрисовка текущего снежного кома, который пользователь катает
      if (state.ballsCount < 3) {
        const targetRadii = [42, 31, 24];
        const targetR = targetRadii[state.ballsCount];
        const curR = 11 + (targetR - 11) * (state.rollProgress / 100);
        const cx = state.ballsCount === 0 ? 134 : 210;
        const cy = 236 - curR;

        rollingGroup.style.display = "block";
        rollingGroup.style.transformOrigin = `${cx}px ${cy}px`;
        rollingGroup.innerHTML = `
          <circle cx="${cx}" cy="${cy}" r="${curR.toFixed(1)}" fill="url(#mSmSnow)" />
          <circle cx="${(cx - curR * 0.28).toFixed(1)}" cy="${(cy - curR * 0.28).toFixed(1)}" r="${(curR * 0.22).toFixed(1)}" fill="#ffffff" opacity="0.65" />
        `;

        barWrap.style.display = "block";
        barFill.style.width = `${state.rollProgress}%`;
        customizer.style.display = "none";

        const stepNames = [
          "Тяпай или три по снегу — скатай нижний ком!",
          "Отлично! Теперь скатай средний ком",
          "Осталась голова! Скатай третий снежный ком"
        ];
        hintEl.textContent = stepNames[state.ballsCount];
      } else {
        rollingGroup.style.display = "none";
        barWrap.style.display = "none";
        customizer.style.display = "flex";
        hintEl.textContent = "Снеговик готов! Наряди его на свой вкус";
      }
    }

    function addRollProgress(amount, clientX, clientY) {
      if (state.ballsCount >= 3) return;

      state.rollProgress = Math.min(100, state.rollProgress + amount);

      const rect = sceneEl.getBoundingClientRect();
      const px = clientX ? clientX - rect.left : 134;
      const py = clientY ? clientY - rect.top : 220;
      spawnSnowBurst(px, py, 5);

      if (state.rollProgress >= 100) {
        state.ballsCount += 1;
        state.rollProgress = 0;
        const placeY = [196, 138, 88][state.ballsCount - 1];
        spawnSnowBurst(134, placeY, 18);
        saveState();
        renderSnowman(state.ballsCount);
      } else {
        saveState();
        renderSnowman(0);
      }
    }

    // Поддержка как кликов/тапов, так и трения пальцем/мышью по снегу
    let isPointerDown = false;
    let lastX = 0;
    let lastY = 0;
    let movedDist = 0;

    sceneEl.addEventListener("pointerdown", (e) => {
      if (state.ballsCount >= 3) return;
      isPointerDown = true;
      lastX = e.clientX;
      lastY = e.clientY;
      movedDist = 0;
    });

    sceneEl.addEventListener("pointermove", (e) => {
      if (!isPointerDown || state.ballsCount >= 3) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const step = Math.hypot(dx, dy);
      lastX = e.clientX;
      lastY = e.clientY;
      movedDist += step;

      if (step > 4) {
        addRollProgress(step * 0.28, e.clientX, e.clientY);
      }
    });

    sceneEl.addEventListener("pointerup", (e) => {
      if (isPointerDown && movedDist < 10 && state.ballsCount < 3) {
        addRollProgress(18, e.clientX, e.clientY);
      }
      isPointerDown = false;
    });

    sceneEl.addEventListener("pointercancel", () => {
      isPointerDown = false;
    });

    // Кнопки наряда готового снеговика
    container.querySelector("#smHatBtn").addEventListener("click", () => {
      state.hatIdx = (state.hatIdx + 1) % HATS.length;
      saveState();
      renderSnowman(0);
    });

    container.querySelector("#smScarfBtn").addEventListener("click", () => {
      state.scarfIdx = (state.scarfIdx + 1) % SCARVES.length;
      saveState();
      renderSnowman(0);
    });

    container.querySelector("#smNoseBtn").addEventListener("click", () => {
      state.noseIdx = (state.noseIdx + 1) % NOSES.length;
      saveState();
      renderSnowman(0);
    });

    container.querySelector("#smRebuildBtn").addEventListener("click", () => {
      state.ballsCount = 0;
      state.rollProgress = 0;
      saveState();
      renderSnowman(0);
    });

    renderSnowman(0);
  }
};
