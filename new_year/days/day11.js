window.ADVENT_DAY_11 = {
  text: "Снежный шар",
  icon: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 220" width="160" height="146">
      <defs>
        <radialGradient id="sgSky" cx="45%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#274b82" />
          <stop offset="60%" stop-color="#13294d" />
          <stop offset="100%" stop-color="#0a162b" />
        </radialGradient>
        <radialGradient id="sgGlass" cx="35%" cy="28%" r="70%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.35" />
          <stop offset="35%" stop-color="#ffffff" stop-opacity="0.06" />
          <stop offset="82%" stop-color="#8ec5fc" stop-opacity="0.12" />
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0.45" />
        </radialGradient>
        <linearGradient id="sgBase" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#4a2711" />
          <stop offset="28%" stop-color="#7c441e" />
          <stop offset="55%" stop-color="#965426" />
          <stop offset="85%" stop-color="#613314" />
          <stop offset="100%" stop-color="#3d1f0c" />
        </linearGradient>
        <linearGradient id="sgGold" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#b57e22" />
          <stop offset="30%" stop-color="#f7d674" />
          <stop offset="55%" stop-color="#fff0b3" />
          <stop offset="80%" stop-color="#d49b35" />
          <stop offset="100%" stop-color="#966414" />
        </linearGradient>
        <clipPath id="sgSphereClip">
          <circle cx="120" cy="96" r="76" />
        </clipPath>
        <filter id="sgShadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#040814" flood-opacity="0.5" />
        </filter>
      </defs>

      <g filter="url(#sgShadow)">
        <!-- Содержимое внутри стеклянного шара -->
        <g clip-path="url(#sgSphereClip)">
          <circle cx="120" cy="96" r="76" fill="url(#sgSky)" />

          <!-- Месяц и звёзды -->
          <path d="M 152 44 A 11 11 0 1 0 165 59 A 9 9 0 1 1 152 44 Z" fill="#fef08a" opacity="0.9" />
          <circle cx="76" cy="52" r="1.5" fill="#ffffff" opacity="0.7" />
          <circle cx="94" cy="40" r="1.2" fill="#ffffff" opacity="0.6" />
          <circle cx="136" cy="36" r="1.4" fill="#ffffff" opacity="0.8" />

          <!-- Дальние сугробы -->
          <path d="M 40 144 Q 82 128 124 140 Q 165 130 200 146 L 200 176 L 40 176 Z" fill="#cbd5e1" />

          <!-- Уютный домик справа -->
          <g transform="translate(132, 108)">
            <rect x="4" y="16" width="28" height="22" rx="1.5" fill="#9a4e26" />
            <rect x="24" y="5" width="5" height="11" fill="#7c3a18" />
            <path d="M 27 3 Q 31 -2 28 -6 Q 25 -10 29 -14" fill="none" stroke="#e2e8f0" stroke-width="1.8" stroke-linecap="round" opacity="0.65" />
            <polygon points="0,17 18,3 36,17" fill="#7f1d1d" />
            <path d="M -1 17 L 18 2 L 37 17" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
            <rect x="11" y="22" width="10" height="10" rx="1" fill="#fde047" />
            <line x1="16" y1="22" x2="16" y2="32" stroke="#9a4e26" stroke-width="1.2" />
            <line x1="11" y1="27" x2="21" y2="27" stroke="#9a4e26" stroke-width="1.2" />
          </g>

          <!-- Нарядная ёлка слева -->
          <g transform="translate(88, 86)">
            <rect x="-4" y="48" width="8" height="10" fill="#5c3014" />
            <polygon points="0,24 -24,52 24,52" fill="#14532d" />
            <polygon points="0,12 -19,37 19,37" fill="#166534" />
            <polygon points="0,2 -14,22 14,22" fill="#15803d" />
            <polygon points="0,-5 2,-1 6,-1 3,2 4,6 0,3 -4,6 -3,2 -6,-1 -2,-1" fill="#facc15" />
            <circle cx="-6" cy="18" r="2.2" fill="#ef4444" />
            <circle cx="7" cy="28" r="2.2" fill="#38bdf8" />
            <circle cx="-10" cy="34" r="2.2" fill="#facc15" />
            <circle cx="9" cy="44" r="2.4" fill="#ef4444" />
            <circle cx="-8" cy="46" r="2.2" fill="#f472b6" />
          </g>

          <!-- Передний сугроб на дне -->
          <path d="M 40 150 Q 95 140 145 149 Q 178 144 200 152 L 200 176 L 40 176 Z" fill="#f8fafc" />

          <!-- Статичные снежинки на иконке -->
          <g fill="#ffffff" opacity="0.88">
            <circle cx="72" cy="74" r="2.2" />
            <circle cx="114" cy="64" r="1.8" />
            <circle cx="146" cy="76" r="2.4" />
            <circle cx="64" cy="112" r="2.0" />
            <circle cx="122" cy="98" r="2.2" />
            <circle cx="168" cy="96" r="1.8" />
            <circle cx="106" cy="126" r="1.6" />
          </g>

          <!-- Стеклянные блики -->
          <circle cx="120" cy="96" r="76" fill="url(#sgGlass)" />
          <path d="M 66 56 A 64 64 0 0 1 112 34" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" opacity="0.55" />
          <circle cx="60" cy="66" r="2.5" fill="#ffffff" opacity="0.65" />
        </g>

        <!-- Подставка перекрывает нижнюю дугу стекла -->
        <rect x="54" y="160" width="132" height="10" rx="5" fill="url(#sgGold)" />
        <path d="M 60 170 L 180 170 L 190 198 L 50 198 Z" fill="url(#sgBase)" />
        <rect x="46" y="196" width="148" height="9" rx="4.5" fill="url(#sgGold)" />
        <rect x="92" y="177" width="56" height="14" rx="3" fill="url(#sgGold)" stroke="#784b0e" stroke-width="0.8" />
        <text x="120" y="187" text-anchor="middle" font-size="9" font-weight="800" fill="#4a2805" style="font-family: system-ui, sans-serif; letter-spacing: 0.06em;">2027</text>
      </g>
    </svg>
  `,

  renderModal: function(container, closeModal) {
    if (!document.getElementById("snowglobe-styles-v7")) {
      const style = document.createElement("style");
      style.id = "snowglobe-styles-v7";
      style.innerHTML = `
        .sg-stage {
          position: relative;
          width: 260px;
          height: 248px;
          margin: 0 auto 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: grab;
          user-select: none;
          touch-action: none;
          -webkit-tap-highlight-color: transparent;
        }
        .sg-stage:active {
          cursor: grabbing;
        }
        .sg-globe-mover {
          position: relative;
          width: 260px;
          height: 248px;
          will-change: transform;
        }
        .sg-globe-mover svg {
          width: 100%;
          height: 100%;
          overflow: visible;
          pointer-events: none;
        }
        .sg-canvas {
          position: absolute;
          left: 44px;
          top: 12px;
          width: 172px;
          height: 172px;
          border-radius: 50%;
          pointer-events: none;
          z-index: 2;
        }
        .sg-glass-overlay {
          position: absolute;
          inset: 0;
          z-index: 3;
          pointer-events: none;
        }
        .sg-modal-hint {
          font-size: 0.82rem;
          color: #8fa3c8;
          margin-top: 8px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          min-height: 1.2em;
          text-align: center;
        }
      `;
      document.head.appendChild(style);
    }

    container.innerHTML = `
      <div class="sg-stage" id="sgStage">
        <div class="sg-globe-mover" id="sgMover">
          <!-- Задний план шара (небо, ёлка, домик) -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 228">
            <defs>
              <radialGradient id="mSgSky" cx="45%" cy="35%" r="65%">
                <stop offset="0%" stop-color="#274b82" />
                <stop offset="60%" stop-color="#13294d" />
                <stop offset="100%" stop-color="#0a162b" />
              </radialGradient>
              <clipPath id="mSgClipBack">
                <circle cx="120" cy="92" r="80" />
              </clipPath>
              <filter id="mSgShadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="0" dy="10" stdDeviation="7" flood-color="#040814" flood-opacity="0.55" />
              </filter>
            </defs>
            <g filter="url(#mSgShadow)">
              <g clip-path="url(#mSgClipBack)">
                <circle cx="120" cy="92" r="80" fill="url(#mSgSky)" />

                <!-- Месяц и звёзды -->
                <path d="M 154 38 A 12 12 0 1 0 168 54 A 10 10 0 1 1 154 38 Z" fill="#fef08a" opacity="0.92" />
                <circle cx="72" cy="48" r="1.6" fill="#ffffff" opacity="0.75" />
                <circle cx="92" cy="34" r="1.3" fill="#ffffff" opacity="0.65" />
                <circle cx="136" cy="30" r="1.5" fill="#ffffff" opacity="0.8" />
                <circle cx="174" cy="68" r="1.2" fill="#ffffff" opacity="0.6" />

                <!-- Дальние сугробы -->
                <path d="M 36 142 Q 80 126 124 138 Q 168 128 204 144 L 204 176 L 36 176 Z" fill="#cbd5e1" />

                <!-- Уютный домик -->
                <g transform="translate(133, 105)">
                  <rect x="4" y="16" width="29" height="23" rx="1.5" fill="#9a4e26" />
                  <rect x="25" y="4" width="5" height="12" fill="#7c3a18" />
                  <path d="M 28 2 Q 32 -3 29 -7 Q 26 -11 30 -15" fill="none" stroke="#e2e8f0" stroke-width="1.8" stroke-linecap="round" opacity="0.65" />
                  <polygon points="0,17 18.5,2 37,17" fill="#7f1d1d" />
                  <path d="M -1 17 L 18.5 1 L 38 17" fill="none" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" />
                  <rect x="11" y="22" width="11" height="11" rx="1" fill="#fde047" />
                  <line x1="16.5" y1="22" x2="16.5" y2="33" stroke="#9a4e26" stroke-width="1.2" />
                  <line x1="11" y1="27.5" x2="22" y2="27.5" stroke="#9a4e26" stroke-width="1.2" />
                </g>

                <!-- Нарядная ёлка -->
                <g transform="translate(86, 82)">
                  <rect x="-4" y="50" width="8" height="11" fill="#5c3014" />
                  <polygon points="0,25 -25,54 25,54" fill="#14532d" />
                  <polygon points="0,13 -20,39 20,39" fill="#166534" />
                  <polygon points="0,2 -15,23 15,23" fill="#15803d" />
                  <polygon points="0,-6 2.2,-1.5 7,-1.5 3.2,1.8 4.5,6.5 0,3.5 -4.5,6.5 -3.2,1.8 -7,-1.5 -2.2,-1.5" fill="#facc15" />
                  <circle cx="-6" cy="19" r="2.3" fill="#ef4444" />
                  <circle cx="7" cy="29" r="2.3" fill="#38bdf8" />
                  <circle cx="-10" cy="35" r="2.3" fill="#facc15" />
                  <circle cx="10" cy="46" r="2.5" fill="#ef4444" />
                  <circle cx="-8" cy="48" r="2.3" fill="#f472b6" />
                </g>

                <!-- Базовый нижний сугроб -->
                <path d="M 36 149 Q 94 139 146 148 Q 180 143 204 151 L 204 176 L 36 176 Z" fill="#f8fafc" />
              </g>
            </g>
          </svg>

          <!-- Живой слой снега (конечный запас снежинок) -->
          <canvas class="sg-canvas" id="sgCanvas" width="344" height="344"></canvas>

          <!-- Передний слой: блики стекла + деревянная подставка поверх нижней дуги -->
          <svg class="sg-glass-overlay" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 228">
            <defs>
              <radialGradient id="mSgGlass" cx="35%" cy="28%" r="70%">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0.32" />
                <stop offset="35%" stop-color="#ffffff" stop-opacity="0.04" />
                <stop offset="82%" stop-color="#8ec5fc" stop-opacity="0.1" />
                <stop offset="100%" stop-color="#ffffff" stop-opacity="0.42" />
              </radialGradient>
              <linearGradient id="mSgBase" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#4a2711" />
                <stop offset="28%" stop-color="#7c441e" />
                <stop offset="55%" stop-color="#965426" />
                <stop offset="85%" stop-color="#613314" />
                <stop offset="100%" stop-color="#3d1f0c" />
              </linearGradient>
              <linearGradient id="mSgGold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#b57e22" />
                <stop offset="30%" stop-color="#f7d674" />
                <stop offset="55%" stop-color="#fff0b3" />
                <stop offset="80%" stop-color="#d49b35" />
                <stop offset="100%" stop-color="#966414" />
              </linearGradient>
            </defs>

            <!-- Стеклянная сфера и блик -->
            <circle cx="120" cy="92" r="80" fill="url(#mSgGlass)" />
            <path d="M 63 50 A 67 67 0 0 1 112 27" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" opacity="0.55" />
            <circle cx="57" cy="61" r="2.6" fill="#ffffff" opacity="0.65" />

            <!-- Подставка перекрывает нижний край шара -->
            <rect x="52" y="160" width="136" height="10" rx="5" fill="url(#mSgGold)" />
            <path d="M 58 170 L 182 170 L 192 200 L 48 200 Z" fill="url(#mSgBase)" />
            <rect x="44" y="198" width="152" height="9" rx="4.5" fill="url(#mSgGold)" />
            <rect x="91" y="178" width="58" height="14" rx="3" fill="url(#mSgGold)" stroke="#784b0e" stroke-width="0.8" />
            <text x="120" y="188" text-anchor="middle" font-size="9.5" font-weight="800" fill="#4a2805" style="font-family: system-ui, sans-serif; letter-spacing: 0.06em;">2027</text>
          </svg>
        </div>
      </div>

      <div class="sg-modal-hint">Потряси телефон или проведи по шару</div>
    `;

    const stage = container.querySelector("#sgStage");
    const mover = container.querySelector("#sgMover");
    const canvas = container.querySelector("#sgCanvas");
    const ctx = canvas.getContext("2d");

    const W = canvas.width;
    const H = canvas.height;
    const CX = W / 2;
    const CY = H / 2;
    const R = 166;
    const FLOOR_Y = 294;

    const TOTAL_FLAKES = 165;
    const flakes = [];

    for (let i = 0; i < TOTAL_FLAKES; i++) {
      const spreadX = (Math.random() - 0.5) * 210;
      const restY = FLOOR_Y - Math.random() * 14;
      flakes.push({
        x: CX + spreadX,
        y: restY,
        restX: CX + spreadX,
        restY: restY,
        vx: 0,
        vy: 0,
        r: 2.1 + Math.random() * 2.6,
        alpha: 0.72 + Math.random() * 0.28,
        driftPhase: Math.random() * Math.PI * 2,
        driftSpeed: 0.015 + Math.random() * 0.02,
        settled: true
      });
    }

    let offX = 0, offY = 0, rotDeg = 0;
    let velX = 0, velY = 0, velRot = 0;

    function triggerShake(intensity) {
      const clamped = Math.min(1, Math.max(0.12, intensity));

      const dirX = (Math.random() < 0.5 ? -1 : 1) * (3 + clamped * 6.5);
      const dirY = (Math.random() - 0.5) * (3 + clamped * 5);
      velX += dirX;
      velY += dirY;
      velRot += (dirX > 0 ? 1 : -1) * (1.2 + clamped * 2.2);

      const liftRatio = 0.16 + clamped * 0.68;
      for (let i = 0; i < flakes.length; i++) {
        const p = flakes[i];
        if (!p.settled || Math.random() < liftRatio) {
          p.settled = false;
          p.vy = -(1.5 + Math.random() * 2.6) * (0.45 + clamped * 0.75);
          p.vx = (Math.random() - 0.5) * (1.4 + clamped * 2.4);
        }
      }
    }

    // Свайпы / перетаскивание пальцем и мышкой по шару
    let isPointerDown = false;
    let lastPX = 0;
    let lastPY = 0;
    let lastSwipeTime = 0;

    stage.addEventListener("pointerdown", (e) => {
      requestMotionPermission();
      isPointerDown = true;
      lastPX = e.clientX;
      lastPY = e.clientY;
    });

    stage.addEventListener("pointermove", (e) => {
      if (!isPointerDown) return;
      const dx = e.clientX - lastPX;
      const dy = e.clientY - lastPY;
      lastPX = e.clientX;
      lastPY = e.clientY;

      const dist = Math.hypot(dx, dy);
      const now = performance.now();
      if (dist > 6 && now - lastSwipeTime > 75) {
        lastSwipeTime = now;
        const power = Math.min(1, dist / 42);
        triggerShake(power);
      }
    });

    const stopPointer = () => {
      isPointerDown = false;
    };
    stage.addEventListener("pointerup", stopPointer);
    stage.addEventListener("pointercancel", stopPointer);
    stage.addEventListener("pointerleave", stopPointer);

    // Реакция на тряску телефона + запрос разрешения при открытии карточки и отписка при закрытии
    let lastAccel = { x: null, y: null, z: null };
    let lastMotionTime = 0;
    let motionBound = false;
    let permissionRequested = false;

    function handleDeviceMotion(e) {
      const acc = e.accelerationIncludingGravity || e.acceleration;
      if (!acc || acc.x === null) return;

      if (lastAccel.x !== null) {
        const delta = Math.abs(acc.x - lastAccel.x) +
                      Math.abs(acc.y - lastAccel.y) +
                      Math.abs(acc.z - lastAccel.z);
        const now = performance.now();
        if (delta > 7.5 && now - lastMotionTime > 110) {
          lastMotionTime = now;
          const power = Math.min(1, (delta - 7) / 24);
          triggerShake(power);
        }
      }
      lastAccel = { x: acc.x, y: acc.y, z: acc.z };
    }

    function attachMotion() {
      if (motionBound) return;
      motionBound = true;
      lastAccel = { x: null, y: null, z: null };
      window.addEventListener("devicemotion", handleDeviceMotion);
    }

    function detachMotion() {
      if (!motionBound) return;
      motionBound = false;
      window.removeEventListener("devicemotion", handleDeviceMotion);
    }

    function requestMotionPermission() {
      if (typeof DeviceMotionEvent !== "undefined" && typeof DeviceMotionEvent.requestPermission === "function") {
        if (permissionRequested) return;
        permissionRequested = true;
        DeviceMotionEvent.requestPermission()
          .then((state) => {
            if (state === "granted") {
              attachMotion();
            } else {
              permissionRequested = false;
            }
          })
          .catch(() => {
            permissionRequested = false;
          });
      } else {
        attachMotion();
      }
    }

    // Запрашиваем доступ сразу при открытии карточки (работает, если renderModal вызван из клика по карточке)
    requestMotionPermission();

    // Подстраховка на случай, если iOS заблокировал вызов из-за асинхронного открытия модалки
    const onFirstTouch = () => {
      requestMotionPermission();
      document.removeEventListener("touchstart", onFirstTouch);
      document.removeEventListener("pointerdown", onFirstTouch);
    };
    document.addEventListener("touchstart", onFirstTouch, { passive: true });
    document.addEventListener("pointerdown", onFirstTouch, { passive: true });

    // Главный цикл анимации + полная очистка при закрытии карточки
    let rafId = null;

    function cleanup() {
      detachMotion();
      document.removeEventListener("touchstart", onFirstTouch);
      document.removeEventListener("pointerdown", onFirstTouch);
      if (rafId) cancelAnimationFrame(rafId);
    }

    function animate() {
      if (!document.body.contains(canvas)) {
        cleanup();
        return;
      }

      velX += -offX * 0.14;
      velY += -offY * 0.16;
      velRot += -rotDeg * 0.14;

      velX *= 0.78;
      velY *= 0.78;
      velRot *= 0.78;

      offX += velX;
      offY += velY;
      rotDeg += velRot;

      mover.style.transform = `translate3d(${offX.toFixed(2)}px, ${offY.toFixed(2)}px, 0) rotate(${rotDeg.toFixed(2)}deg)`;

      ctx.clearRect(0, 0, W, H);
      ctx.save();
      ctx.beginPath();
      ctx.arc(CX, CY, R, 0, Math.PI * 2);
      ctx.clip();

      for (let i = 0; i < flakes.length; i++) {
        const p = flakes[i];

        if (!p.settled) {
          p.driftPhase += p.driftSpeed;
          p.vy += 0.0085;
          p.vy *= 0.986;
          p.vx *= 0.982;

          p.x += p.vx + Math.sin(p.driftPhase) * 0.22;
          p.y += p.vy;

          const dx = p.x - CX;
          const dy = p.y - CY;
          const dist = Math.hypot(dx, dy);
          const maxR = R - p.r - 3;

          if (dist > maxR) {
            const nx = dx / dist;
            const ny = dy / dist;
            p.x = CX + nx * maxR;
            p.y = CY + ny * maxR;
            if (ny < 0 && p.vy < 0) {
              p.vy *= -0.25;
            }
            p.vx *= -0.4;
          }

          if (p.vy > 0 && p.y >= p.restY) {
            p.y = p.restY;
            p.vx = 0;
            p.vy = 0;
            p.settled = true;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha.toFixed(2)})`;
        ctx.fill();
      }

      ctx.restore();
      rafId = requestAnimationFrame(animate);
    }

    rafId = requestAnimationFrame(animate);
  }
};
