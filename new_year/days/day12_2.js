
window.ADVENT_DAY_12_2 = {
  text: "Мастерская ёлочных игрушек",

  // ==================================================
  // НАСТРОЙКА ПОЛОЖЕНИЯ ДЕТАЛЕЙ
  // Меняй x и y, чтобы двигать элементы.
  // x: плюс — вправо, минус — влево.
  // y: плюс — вниз, минус — вверх.
  // ==================================================
  POSITION: {
    ball:   { x: 0, y: -15 }, // Шар
    bow:    { x: 0, y: 0 }, // Бант
    holder: { x: 0, y: 0 }, // Крепление сверху
    charm:  { x: 0, y: -157 }  // Украшение
  },

  icon: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 190" width="150" height="158" aria-hidden="true">
      <defs>
        <radialGradient id="ornPreview" cx="32%" cy="25%" r="75%">
          <stop offset="0" stop-color="#fff1c7"/>
          <stop offset=".35" stop-color="#e8a84f"/>
          <stop offset="1" stop-color="#8d3c26"/>
        </radialGradient>
      </defs>
      <path d="M90 10v17" stroke="#e9d8a6" stroke-width="4" stroke-linecap="round"/>
      <path d="M78 28h24l-3 15H81z" fill="#d6b66f" stroke="#fff0c2" stroke-width="2"/>
      <circle cx="90" cy="105" r="61" fill="url(#ornPreview)" stroke="#ffe6a5" stroke-width="2"/>
      <path d="M49 73q41-35 82 0" fill="none" stroke="#fff5d8" stroke-opacity=".55" stroke-width="7" stroke-linecap="round"/>
      <path d="M66 31q-18-17-28 0 12 13 28 0zm0 0q18-17 28 0-12 13-28 0" fill="#b83243" stroke="#f6c4a0" stroke-width="2"/>
      <circle cx="66" cy="31" r="5" fill="#f7d58b"/>
    </svg>
  `,

  renderModal: function (container) {
    const STORAGE_KEY = "advent_day12_2_ornament_v1";
    const MAX_STAMPS = 9;

    // Положения деталей из настроек выше
    const POS = this.POSITION;

    const defaults = {
      color: "#c83e50",
      pattern: "snow",
      glitter: true,
      ribbon: "gold",
      charm: "star",
      placed: []
    };

    let state = { ...defaults };

    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");

      if (saved && typeof saved === "object") {
        state = { ...defaults, ...saved };
        state.placed = Array.isArray(saved.placed)
          ? saved.placed.slice(0, MAX_STAMPS)
          : [];
      }
    } catch (e) {}

    let activeStamp = "snow";
    let draggedIndex = -1;

    const modalBox = container.closest(".modal-box");
    const modalRoot = container.closest(".modal");

    if (modalBox) modalBox.classList.add("ow-modal-box");
    if (modalRoot) modalRoot.classList.add("ow-modal-root");

    if (!document.getElementById("ornament-workshop-styles-v1")) {
      const style = document.createElement("style");
      style.id = "ornament-workshop-styles-v1";

      style.textContent = `
        .modal.ow-modal-root {
          align-items: flex-start;
          overflow-y: auto;
          padding: 12px 12px max(12px,env(safe-area-inset-bottom));
        }

        .modal-box.ow-modal-box {
          max-height: calc(100dvh - 24px);
          overflow-y: auto;
          overscroll-behavior: contain;
          padding: 28px 16px 18px;
        }

        .modal-box.ow-modal-box .modal-title {
          margin: 0 28px 14px;
        }

        .modal-box.ow-modal-box .modal-day {
          margin-bottom: 5px;
        }

        .ow-wrap {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 11px;
          color: #f5f2eb;
          user-select: none;
          -webkit-user-select: none;
        }

        .ow-intro {
          margin: 0;
          text-align: center;
          color: #cbd8e8;
          font-size: 12px;
          line-height: 1.4;
        }

        .ow-stage {
          width: 100%;
          min-height: 210px;
          display: grid;
          place-items: center;
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(202,220,244,.18);
          border-radius: 20px;
          background: radial-gradient(
            ellipse at 50% 45%,
            rgba(75,107,145,.24),
            rgba(7,15,30,.4) 68%
          );
        }

        .ow-stage:before,
        .ow-stage:after {
          content: "✦";
          position: absolute;
          color: #f8df9b;
          opacity: .65;
          font-size: 14px;
          animation: owTwinkle 2.8s ease-in-out infinite;
        }

        .ow-stage:before {
          top: 25px;
          left: 22%;
        }

        .ow-stage:after {
          right: 19%;
          bottom: 28px;
          animation-delay: 1.2s;
        }

        @keyframes owTwinkle {
          0%,100% {
            opacity: .25;
            transform: scale(.75);
          }
          50% {
            opacity: 1;
            transform: scale(1.2);
          }
        }

        .ow-svg {
          display: block;
          width: min(210px,58vw);
          height: 220px;
          overflow: visible;
          filter: drop-shadow(0 13px 15px rgba(0,0,0,.35));
          touch-action: none;
        }

        .ow-stamp-tools {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 7px;
        }

        .ow-stamp {
          min-width: 52px;
          padding: 8px 10px;
          border: 1px solid rgba(190,211,239,.23);
          border-radius: 11px;
          background: rgba(17,30,51,.82);
          color: #eaf1fa;
          font: inherit;
          font-size: 13px;
          cursor: pointer;
        }

        .ow-stamp[aria-pressed="true"] {
          border-color: #f3d28b;
          background: rgba(133,99,47,.3);
          color: #fff4d5;
        }

        .ow-help {
          margin: 0;
          text-align: center;
          color: #aebed5;
          font-size: 11px;
          line-height: 1.4;
        }

        .ow-mini-actions {
          display: flex;
          justify-content: center;
          gap: 8px;
          flex-wrap: wrap;
        }

        .ow-mini {
          border: 1px solid rgba(190,211,239,.23);
          border-radius: 10px;
          padding: 7px 10px;
          background: rgba(18,31,51,.8);
          color: #dbe7f6;
          font-size: 11px;
          cursor: pointer;
        }

        .ow-section {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 9px;
        }

        .ow-label {
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .09em;
          text-transform: uppercase;
          color: #9fb6d3;
        }

        .ow-options {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: center;
        }

        .ow-choice {
          border: 1px solid rgba(190,211,239,.23);
          background: rgba(17,30,51,.82);
          color: #eaf1fa;
          border-radius: 12px;
          padding: 9px 11px;
          font: inherit;
          font-size: 12px;
          min-height: 38px;
          cursor: pointer;
          transition: .18s;
        }

        .ow-choice[aria-pressed="true"] {
          border-color: #f3d28b;
          background: rgba(133,99,47,.3);
          box-shadow: 0 0 0 1px rgba(243,210,139,.18) inset;
          color: #fff4d5;
        }

        .ow-colors {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
          padding: 3px;
        }

        .ow-color {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 2px solid rgba(255,255,255,.35);
          box-shadow: 0 2px 8px #0005;
          cursor: pointer;
        }

        .ow-color[aria-pressed="true"] {
          outline: 2px solid #ffe6a8;
          outline-offset: 3px;
          transform: scale(1.08);
        }

        .ow-toggle {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          font-size: 13px;
          color: #e3eaf4;
        }

        .ow-toggle input {
          width: 18px;
          height: 18px;
          accent-color: #e7bd72;
        }

        .ow-actions {
          display: flex;
          gap: 9px;
          width: 100%;
          justify-content: center;
          flex-wrap: wrap;
        }

        .ow-action {
          border: 1px solid rgba(242,211,151,.45);
          border-radius: 13px;
          padding: 11px 16px;
          background: linear-gradient(135deg,#a8793e,#76512f);
          color: #fff8e9;
          font-weight: 800;
          font-size: 13px;
          cursor: pointer;
        }

        .ow-action.secondary {
          background: rgba(18,31,51,.8);
          border-color: rgba(190,211,239,.25);
          color: #dbe7f6;
        }

        .ow-status {
          min-height: 18px;
          margin: 0;
          text-align: center;
          font-size: 12px;
          color: #d9c18e;
        }
      `;

      document.head.appendChild(style);
    }

    container.innerHTML = `
      <div class="ow-wrap">
        <p class="ow-intro">
          Выбери элемент и размести его на шаре. Узоры можно перетаскивать.
        </p>

        <div class="ow-stage">
          <svg
            class="ow-svg"
            id="owPreview"
            viewBox="0 0 220 260"
            role="img"
            aria-label="Предпросмотр ёлочной игрушки"
          ></svg>
        </div>

        <section class="ow-section">
          <div class="ow-label">Рисуй узор на шаре</div>

          <div class="ow-stamp-tools" id="owStampTools">
            <button class="ow-stamp" data-stamp="snow" aria-pressed="true">❄ Снежинка</button>
            <button class="ow-stamp" data-stamp="star" aria-pressed="false">✦ Звезда</button>
            <button class="ow-stamp" data-stamp="dot" aria-pressed="false">● Точка</button>
            <button class="ow-stamp" data-stamp="heart" aria-pressed="false">♥ Сердце</button>
          </div>

          <p class="ow-help">
            Одно касание — один элемент. Зажми узор, чтобы переместить его.
            Максимум — 9 узоров.
          </p>

          <div class="ow-mini-actions">
            <button class="ow-mini" id="owUndo">↶ Отменить последний</button>
            <button class="ow-mini" id="owClear">Очистить узоры</button>
          </div>
        </section>

        <section class="ow-section">
          <div class="ow-label">1. Цвет стекла</div>

          <div class="ow-colors" id="owColors">
            <button class="ow-color" data-color="#c83e50" style="background:#c83e50" aria-label="Рубиновый"></button>
            <button class="ow-color" data-color="#287a68" style="background:#287a68" aria-label="Изумрудный"></button>
            <button class="ow-color" data-color="#3976b8" style="background:#3976b8" aria-label="Синий"></button>
            <button class="ow-color" data-color="#bd873d" style="background:#bd873d" aria-label="Золотой"></button>
            <button class="ow-color" data-color="#9b78bd" style="background:#9b78bd" aria-label="Сиреневый"></button>
            <button class="ow-color" data-color="#e8e2d4" style="background:#e8e2d4" aria-label="Жемчужный"></button>
          </div>
        </section>

        <section class="ow-section">
          <div class="ow-label">2. Украшения</div>

          <div class="ow-options" id="owRibbons">
            <button class="ow-choice" data-ribbon="gold">Золотая лента</button>
            <button class="ow-choice" data-ribbon="red">Красная лента</button>
            <button class="ow-choice" data-ribbon="none">Без ленты</button>
          </div>

          <div class="ow-options" id="owCharms">
            <button class="ow-choice" data-charm="star">★ Звёздочка</button>
            <button class="ow-choice" data-charm="bell">♧ Колокольчик</button>
            <button class="ow-choice" data-charm="heart">♥ Сердечко</button>
            <button class="ow-choice" data-charm="none">Без подвески</button>
          </div>

          <label class="ow-toggle">
            <input type="checkbox" id="owGlitter">
            Добавить мерцание
          </label>
        </section>

        <div class="ow-actions">
          <button class="ow-action" id="owSave">Сохранить игрушку</button>
          <button class="ow-action secondary" id="owReset">Начать заново</button>
        </div>

        <p class="ow-status" id="owStatus" aria-live="polite"></p>
      </div>
    `;

    const preview = container.querySelector("#owPreview");
    const status = container.querySelector("#owStatus");

    const stampMarkup = {
      snow: `
        <g fill="none" stroke="#fff1c8" stroke-width="2.2" stroke-linecap="round">
          <path d="M0-10V10M-8.7-5 8.7 5M8.7-5-8.7 5M0-10l-3 3m3-3 3 3M0 10l-3-3m3 3 3-3"/>
        </g>
      `,
      star: `
        <path d="m0-11 3.2 7 7.8.8-5.8 5 1.7 7.6L0 5.5-6.9 9.4-5.2 1.8-11-3.2l7.8-.8z"
          fill="#fff0bd" stroke="#fff8df" stroke-width=".8"/>
      `,
      dot: `
        <circle r="4.2" fill="#fff0bd" stroke="#fff8df" stroke-width="1"/>
      `,
      heart: `
        <path d="M0 9C-12 1-10-8-4-8-1-8 0-5 0-5s1-3 4-3c6 0 8 9-4 17z"
          fill="#f3a5a9" stroke="#ffe0df" stroke-width="1"/>
      `
    };

    // Украшение. Его положение регулируется через POSITION.charm.
    function charmMarkup() {
      if (state.charm === "star") {
        return `
          <path d="m110 185 5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z"
            fill="#f5d58b" stroke="#fff0c2" stroke-width="1.5"/>
        `;
      }

      if (state.charm === "bell") {
        return `
          <path d="M98 197q0-22 12-22t12 22l6 7H92z"
            fill="#e9c66e" stroke="#fff0c2" stroke-width="2"/>
          <circle cx="110" cy="208" r="3" fill="#fff0c2"/>
        `;
      }

      if (state.charm === "heart") {
        return `
          <path d="M110 207c-25-16-14-34-3-28l3 4 3-4c11-6 22 12-3 28z"
            fill="#df6574" stroke="#ffe0df" stroke-width="1.5"/>
        `;
      }

      return "";
    }

    function render() {
      const ribbonColor = state.ribbon === "red"
        ? "#c94b55"
        : "#e8c477";

      const shine = state.glitter
        ? `
          <g fill="#fff6d8" opacity=".9">
            <circle cx="75" cy="105" r="2"/>
            <circle cx="145" cy="115" r="1.8"/>
            <circle cx="91" cy="157" r="1.5"/>
            <circle cx="132" cy="75" r="1.5"/>
            <path d="m151 93 2 4 4 2-4 2-2 4-2-4-4-2 4-2z"/>
          </g>
        `
        : "";

      // Бант. Его положение регулируется через POSITION.bow.
      const ribbon = state.ribbon === "none"
        ? ""
        : `
          <g transform="translate(${POS.bow.x} ${POS.bow.y})">
            <path d="M87 35q-25-20-29 1 12 16 52 7 40 9 52-7-4-21-29-1l-23 11z"
              fill="${ribbonColor}" stroke="#fff0c2" stroke-width="2"/>
            <circle cx="110" cy="43" r="7"
              fill="#f7df9d" stroke="#fff0c2" stroke-width="1.5"/>
          </g>
        `;

      preview.innerHTML = `
        <defs>
          <radialGradient id="owGlass" cx="30%" cy="22%" r="78%">
            <stop offset="0" stop-color="#fff" stop-opacity=".62"/>
            <stop offset=".28" stop-color="${state.color}"/>
            <stop offset="1" stop-color="#111827" stop-opacity=".38"/>
          </radialGradient>

          <clipPath id="owClip">
            <circle
              cx="${110 + POS.ball.x}"
              cy="${130 + POS.ball.y}"
              r="66"
            />
          </clipPath>

          <linearGradient id="owMetal" x2="1" y2="1">
            <stop stop-color="#fff1bd"/>
            <stop offset=".5" stop-color="#b58a43"/>
            <stop offset="1" stop-color="#fff0c2"/>
          </linearGradient>
        </defs>

        <!-- КРЕПЛЕНИЕ: меняй POSITION.holder -->
        <g transform="translate(${POS.holder.x} ${POS.holder.y})">
          <path d="M110 8v17"
            stroke="#e8d39e"
            stroke-width="4"
            stroke-linecap="round"/>

          <path d="M96 24h28l-3 19H99z"
            fill="url(#owMetal)"
            stroke="#fff0c2"
            stroke-width="1.5"/>

          <path d="M103 25v-7q7-8 14 0v7"
            fill="none"
            stroke="#f6dfaa"
            stroke-width="3"/>
        </g>

        <!-- ШАР И ЕГО УЗОРЫ: меняй POSITION.ball -->
        <g transform="translate(${POS.ball.x} ${POS.ball.y})">
          <circle cx="110" cy="130" r="68"
            fill="url(#owGlass)"
            stroke="#f4dda9"
            stroke-width="2.5"/>

          <g clip-path="url(#owClip)">
            ${state.placed.map(item => `
              <g transform="translate(${item.x} ${item.y}) scale(${item.scale || 1})">
                ${stampMarkup[item.type] || stampMarkup.snow}
              </g>
            `).join("")}

            ${shine}

            <path d="M60 91q24-34 51-31"
              fill="none"
              stroke="#fff"
              stroke-opacity=".5"
              stroke-width="7"
              stroke-linecap="round"/>
          </g>
        </g>

        <!-- БАНТ -->
        ${ribbon}

        <!-- ДЕКОРАТИВНОЕ УКРАШЕНИЕ: меняй POSITION.charm -->
        <g transform="translate(${POS.charm.x} ${POS.charm.y})">
          ${charmMarkup()}
        </g>
      `;

      container.querySelectorAll("[data-color]").forEach(b => {
        b.setAttribute("aria-pressed", String(b.dataset.color === state.color));
      });

      container.querySelectorAll("[data-ribbon]").forEach(b => {
        b.setAttribute("aria-pressed", String(b.dataset.ribbon === state.ribbon));
      });

      container.querySelectorAll("[data-charm]").forEach(b => {
        b.setAttribute("aria-pressed", String(b.dataset.charm === state.charm));
      });

      container.querySelector("#owGlitter").checked = state.glitter;
    }

    function pointInSvg(event) {
      const point = preview.createSVGPoint();
      point.x = event.clientX;
      point.y = event.clientY;

      const matrix = preview.getScreenCTM();

      return matrix
        ? point.matrixTransform(matrix.inverse())
        : null;
    }

    function clampToBall(x, y, radius = 54) {
      // Учитываем смещение шара при размещении узоров.
      const centerX = 110 + POS.ball.x;
      const centerY = 130 + POS.ball.y;

      const dx = x - centerX;
      const dy = y - centerY;
      const distance = Math.hypot(dx, dy);

      if (distance <= radius) return { x, y };

      const scale = radius / (distance || 1);

      return {
        x: centerX + dx * scale,
        y: centerY + dy * scale
      };
    }

    function findPlacedElement(x, y) {
      for (let i = state.placed.length - 1; i >= 0; i--) {
        const item = state.placed[i];

        if (Math.hypot(x - item.x, y - item.y) <= 15) {
          return i;
        }
      }

      return -1;
    }

    preview.addEventListener("pointerdown", event => {
      if (event.button !== undefined && event.button !== 0) return;

      const point = pointInSvg(event);
      if (!point) return;

      const centerX = 110 + POS.ball.x;
      const centerY = 130 + POS.ball.y;

      const dx = point.x - centerX;
      const dy = point.y - centerY;

      if (dx * dx + dy * dy > 58 * 58) return;

      event.preventDefault();
      preview.setPointerCapture?.(event.pointerId);

      draggedIndex = findPlacedElement(point.x, point.y);

      if (draggedIndex < 0) {
        if (state.placed.length >= MAX_STAMPS) {
          status.textContent = `Можно добавить не больше ${MAX_STAMPS} узоров.`;
          return;
        }

        const position = clampToBall(point.x, point.y);

        state.placed.push({
          type: activeStamp,
          x: Math.round(position.x * 10) / 10,
          y: Math.round(position.y * 10) / 10,
          scale: 1
        });

        draggedIndex = state.placed.length - 1;
        render();
      }
    });

    preview.addEventListener("pointermove", event => {
      if (draggedIndex < 0) return;

      const point = pointInSvg(event);
      if (!point) return;

      const position = clampToBall(point.x, point.y);

      state.placed[draggedIndex].x =
        Math.round(position.x * 10) / 10;

      state.placed[draggedIndex].y =
        Math.round(position.y * 10) / 10;

      render();
      event.preventDefault();
    });

    function stopDragging() {
      draggedIndex = -1;
    }

    preview.addEventListener("pointerup", stopDragging);
    preview.addEventListener("pointercancel", stopDragging);
    preview.addEventListener("lostpointercapture", stopDragging);

    container.querySelector("#owStampTools").addEventListener("click", event => {
      const button = event.target.closest("[data-stamp]");
      if (!button) return;

      activeStamp = button.dataset.stamp;

      container.querySelectorAll("[data-stamp]").forEach(b => {
        b.setAttribute("aria-pressed", String(b === button));
      });
    });

    container.querySelector("#owUndo").addEventListener("click", () => {
      state.placed.pop();
      render();
    });

    container.querySelector("#owClear").addEventListener("click", () => {
      state.placed = [];
      render();
    });

    function save() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        status.textContent = "Твоя игрушка сохранена на этом устройстве ✨";
      } catch (e) {
        status.textContent = "Не удалось сохранить.";
      }
    }

    container.querySelector("#owColors").addEventListener("click", event => {
      const button = event.target.closest("[data-color]");
      if (!button) return;

      state.color = button.dataset.color;
      render();
    });

    container.querySelector("#owRibbons").addEventListener("click", event => {
      const button = event.target.closest("[data-ribbon]");
      if (!button) return;

      state.ribbon = button.dataset.ribbon;
      render();
    });

    container.querySelector("#owCharms").addEventListener("click", event => {
      const button = event.target.closest("[data-charm]");
      if (!button) return;

      state.charm = button.dataset.charm;
      render();
    });

    container.querySelector("#owGlitter").addEventListener("change", event => {
      state.glitter = event.target.checked;
      render();
    });

    container.querySelector("#owSave").addEventListener("click", save);

    container.querySelector("#owReset").addEventListener("click", () => {
      state = { ...defaults, placed: [] };
      activeStamp = "snow";

      container.querySelectorAll("[data-stamp]").forEach(b => {
        b.setAttribute("aria-pressed", String(b.dataset.stamp === activeStamp));
      });

      render();
      status.textContent = "Можно создать новую игрушку.";
    });

    render();
  }
};
