const MAINTENANCE_MODE = 0; // 1 - тех работы, 0 - обычная работа сайта
const OPEN_DATE = new Date("2027-01-01T00:00:00");
const ADVENT_START_DATE = new Date("2026-12-09T00:00:00");
const TOTAL_DAYS = 20;

// Дни с двумя карточками (пятница, суббота, воскресенье начиная с 11 декабря)
const DOUBLE_CARD_DAYS = new Set([11, 12, 13, 18, 19, 20, 25, 26, 27]);


(async function checkAccess() {
  if (MAINTENANCE_MODE !== 1) return;

  const params = new URLSearchParams(location.search);
  const hasSecretLink = params.get("admin") === "1";

  const EXPECTED_HASH = "6704761b3cbf8260c556c3e41399ab8bcdf0b51a98935efc0405bd9ca098de87";

  // Функция для хеширования строки
  async function sha256(str) {
    const buf = new TextEncoder().encode(str);
    const hashBuf = await crypto.subtle.digest("SHA-256", buf);
    return Array.from(new Uint8Array(hashBuf))
      .map(b => b.toString(16).padStart(2, "0"))
      .join("");
  }

  let isAuthorized = false;

  if (hasSecretLink) {
    const entered = prompt("Введите пароль:");
    if (entered !== null) {
      const enteredHash = await sha256(entered);
      if (enteredHash === EXPECTED_HASH) {
        isAuthorized = true;
      }
    }
  }

  if (!isAuthorized) {
    document.body.innerHTML = `
      <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
          min-height: 100vh;
          background: radial-gradient(circle at 50% 25%, #162647 0%, #070c1a 70%, #040711 100%);
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          color: #f0f4ff;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          overflow: hidden;
          position: relative;
        }
        .mw-snow {
          position: fixed;
          inset: 0;
          pointer-events: none;
          background-image:
            radial-gradient(2px 2px at 15% 20%, rgba(255,255,255,0.75) 50%, transparent 100%),
            radial-gradient(2.5px 2.5px at 75% 15%, rgba(255,255,255,0.65) 50%, transparent 100%),
            radial-gradient(1.5px 1.5px at 40% 65%, rgba(255,255,255,0.5) 50%, transparent 100%),
            radial-gradient(2px 2px at 85% 70%, rgba(255,255,255,0.7) 50%, transparent 100%),
            radial-gradient(3px 3px at 25% 85%, rgba(246,201,117,0.55) 50%, transparent 100%),
            radial-gradient(2px 2px at 60% 35%, rgba(255,255,255,0.6) 50%, transparent 100%);
          background-size: 260px 260px;
          animation: mw-snowfall 14s linear infinite;
        }
        @keyframes mw-snowfall {
          0% { transform: translateY(-260px); }
          100% { transform: translateY(0); }
        }
        .mw-card {
          position: relative;
          width: 100%;
          max-width: 400px;
          background: linear-gradient(165deg, rgba(22, 33, 56, 0.92) 0%, rgba(11, 17, 32, 0.96) 100%);
          border: 1px solid rgba(245, 198, 115, 0.32);
          border-radius: 26px;
          padding: 36px 26px 32px;
          text-align: center;
          box-shadow: 0 28px 70px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          z-index: 2;
          overflow: hidden;
        }
        .mw-card::before {
          content: "";
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 14px;
          background: linear-gradient(180deg, #ffffff 0%, #dbeafe 70%, rgba(219,234,254,0) 100%);
          border-radius: 26px 26px 50% 50% / 14px 14px 8px 8px;
          opacity: 0.92;
        }
        .mw-badge {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: #f6c975;
          background: rgba(246, 201, 117, 0.14);
          border: 1px solid rgba(246, 201, 117, 0.3);
          padding: 5px 14px;
          border-radius: 99px;
          margin-bottom: 18px;
        }
        .mw-title {
          font-size: 1.55rem;
          font-weight: 800;
          color: #fffaf0;
          line-height: 1.25;
          margin-bottom: 12px;
        }
        .mw-text {
          font-size: 0.95rem;
          line-height: 1.55;
          color: #b6caee;
          margin-bottom: 22px;
        }
        .mw-status {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(143, 163, 200, 0.18);
          padding: 10px 18px;
          border-radius: 14px;
          font-size: 0.84rem;
          color: #e2e8f0;
          font-weight: 600;
        }
        .mw-dot {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: #f6c975;
          box-shadow: 0 0 10px #f6c975;
          animation: mw-pulse 1.5s ease-in-out infinite;
        }
        @keyframes mw-pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(0.7); opacity: 0.45; }
        }
      </style>
      <div class="mw-snow"></div>
      <div class="mw-card">
        <div class="mw-badge">Технические работы</div>
        <h1 class="mw-title">Сайт немного замело снегом</h1>
        <p class="mw-text">
          Прямо сейчас мы расчищаем сугробы, протираем гирлянды и готовим новые сюрпризы. Совсем скоро всё снова откроется!
        </p>
        <div class="mw-status">
          <span class="mw-dot"></span>
          <span>Расчищаем дорожки...</span>
        </div>
      </div>
    `;
  }
})();


// ==== 5 снежинок на ниточках сверху из-за экрана с формой пользователя ====
const TIMER_FLAKES_STORAGE_KEY = "timer_snowflakes_saved_v1";
const TIMER_FLAKES_SHAPE_KEY = "timer_snowflake_custom_shape_v1";
const TIMER_FLAKES_LENGTHS = [7, 5, 7, 5, 7];

function defaultSnowflakeMarkup() {
  return `
    <svg viewBox="0 0 24 24" fill="none" stroke="#d8ecff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <line x1="12" y1="2" x2="12" y2="22" />
      <line x1="3.34" y1="7" x2="20.66" y2="17" />
      <line x1="20.66" y1="7" x2="3.34" y2="17" />
      <polyline points="9,4.5 12,7.5 15,4.5" />
      <polyline points="9,19.5 12,16.5 15,19.5" />
      <polyline points="5.2,5.3 8.6,8.2 6.4,11.4" />
      <polyline points="18.8,18.7 15.4,15.8 17.6,12.6" />
      <polyline points="17.6,5.3 15.4,8.2 18.8,11.4" />
      <polyline points="6.4,18.7 8.6,15.8 5.2,12.6" />
    </svg>
  `;
}

function buildCutSnowflakeMarkup(shape) {
  if (!shape) return defaultSnowflakeMarkup();

  if (typeof shape === "object" && shape !== null) {
    if (Array.isArray(shape.points) && shape.points.length >= 3) {
      const pts = shape.points.map((p) => `${Number(p[0])},${Number(p[1])}`).join(" ");
      return `
        <svg viewBox="${shape.viewBox || "0 0 100 100"}" fill="rgba(216, 236, 255, 0.92)" stroke="#ffffff" stroke-width="2" stroke-linejoin="round">
          <polygon points="${pts}" />
        </svg>
      `;
    }
    if (shape.path) {
      return `
        <svg viewBox="${shape.viewBox || "0 0 100 100"}" fill="rgba(216, 236, 255, 0.92)" stroke="#ffffff" stroke-width="2" stroke-linejoin="round">
          <path d="${shape.path}" />
        </svg>
      `;
    }
    if (shape.svg) return buildCutSnowflakeMarkup(shape.svg);
    if (shape.dataUrl || shape.src) return buildCutSnowflakeMarkup(shape.dataUrl || shape.src);
  }

  if (typeof shape === "string") {
    const trimmed = shape.trim();
    if (trimmed.startsWith("<svg")) {
      return trimmed;
    }
    if (trimmed.startsWith("data:image/") || trimmed.startsWith("http") || trimmed.startsWith("/") || trimmed.startsWith("./") || trimmed.startsWith("blob:")) {
      return `<img src="${trimmed}" alt="" />`;
    }
    if (trimmed.length > 0 && /[MmLlHhVvCcSsQqTtAaZz]/.test(trimmed)) {
      return `
        <svg viewBox="0 0 100 100" fill="rgba(216, 236, 255, 0.92)" stroke="#ffffff" stroke-width="2" stroke-linejoin="round">
          <path d="${trimmed}" />
        </svg>
      `;
    }
  }

  return defaultSnowflakeMarkup();
}

function getSavedCutShape() {
  if (window.CUT_SNOWFLAKE_SHAPE) return window.CUT_SNOWFLAKE_SHAPE;
  if (window.userCutSnowflakeShape) return window.userCutSnowflakeShape;
  try {
    const raw = localStorage.getItem(TIMER_FLAKES_SHAPE_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch (_) {
      return raw;
    }
  } catch (_) {
    return null;
  }
}

function renderTimerSnowflakesList(shape) {
  const box = document.getElementById("timerSnowflakes");
  if (!box) return;

  const iconHtml = buildCutSnowflakeMarkup(shape);
  box.innerHTML = TIMER_FLAKES_LENGTHS.map((len, idx) => `
    <div class="timer-flake-string" style="--flake-len:${len}; --flake-dur:${(4.6 + idx * 0.35).toFixed(2)}s; --flake-delay:${(-idx * 0.7).toFixed(2)}s;">
      <span class="timer-flake-thread"></span>
      <span class="timer-flake-icon">${iconHtml}</span>
    </div>
  `).join("");
}

function setTimerSnowflakesVisible(visible, persistState = true) {
  const box = document.getElementById("timerSnowflakes");
  if (!box) return;
  box.classList.toggle("is-hidden", !visible);
  box.setAttribute("aria-hidden", visible ? "false" : "true");

  if (persistState) {
    try {
      localStorage.setItem(TIMER_FLAKES_STORAGE_KEY, visible ? "1" : "0");
    } catch (_) {}
  }
}

function setCutSnowflakeShape(shape, persist = true) {
  const effectiveShape = shape !== undefined ? shape : getSavedCutShape();

  if (shape !== undefined) {
    window.CUT_SNOWFLAKE_SHAPE = shape;
    if (persist) {
      try {
        if (shape) {
          const serialized = typeof shape === "string" ? shape : JSON.stringify(shape);
          localStorage.setItem(TIMER_FLAKES_SHAPE_KEY, serialized);
        } else {
          localStorage.removeItem(TIMER_FLAKES_SHAPE_KEY);
        }
      } catch (_) {}
    }
  }

  renderTimerSnowflakesList(effectiveShape);
  setTimerSnowflakesVisible(Boolean(effectiveShape), persist);
}

function initTimerSnowflakes() {
  const initialShape = getSavedCutShape();
  renderTimerSnowflakesList(initialShape);

  if (!initialShape) {
    setTimerSnowflakesVisible(false, false);
    return;
  }

  let saved = true;
  try {
    const raw = localStorage.getItem(TIMER_FLAKES_STORAGE_KEY);
    if (raw !== null) saved = raw === "1";
  } catch (_) {}

  setTimerSnowflakesVisible(saved, false);
}

window.setCutSnowflakeShape = setCutSnowflakeShape;
window.showTimerSnowflakes = () => setTimerSnowflakesVisible(true, true);
window.addEventListener("snowflake:saved", (e) => {
  const detailShape = e && e.detail ? (e.detail.shape || e.detail.svg || e.detail.path || e.detail.dataUrl || e.detail) : undefined;
  if (detailShape) {
    setCutSnowflakeShape(detailShape, true);
  } else {
    setCutSnowflakeShape(getSavedCutShape(), true);
  }
});

initTimerSnowflakes();

// ==== Таймер ====
const els = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
  daysLabel: document.getElementById("daysLabel"),
  hoursLabel: document.getElementById("hoursLabel"),
  minutesLabel: document.getElementById("minutesLabel"),
  secondsLabel: document.getElementById("secondsLabel"),
};

function pad(n) { return String(n).padStart(2, "0"); }
function plural(n, one, few, many) {
  const mod10 = n % 10, mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 14) return many;
  if (mod10 === 1) return one;
  if (mod10 >= 2 && mod10 <= 4) return few;
  return many;
}
function setUnit(elValue, elLabel, value, forms) {
  elValue.textContent = pad(value);
  elLabel.textContent = plural(value, ...forms);
}

function updateTimer() {
  const now = new Date();
  const diff = OPEN_DATE - now;
  if (diff <= 0) {
    setUnit(els.days, els.daysLabel, 0, ["день", "дня", "дней"]);
    setUnit(els.hours, els.hoursLabel, 0, ["час", "часа", "часов"]);
    setUnit(els.minutes, els.minutesLabel, 0, ["минута", "минуты", "минут"]);
    setUnit(els.seconds, els.secondsLabel, 0, ["секунда", "секунды", "секунд"]);
    return true;
  }
  const totalSec = Math.floor(diff / 1000);
  setUnit(els.days, els.daysLabel, Math.floor(totalSec / 86400), ["день", "дня", "дней"]);
  setUnit(els.hours, els.hoursLabel, Math.floor((totalSec % 86400) / 3600), ["час", "часа", "часов"]);
  setUnit(els.minutes, els.minutesLabel, Math.floor((totalSec % 3600) / 60), ["минута", "минуты", "минут"]);
  setUnit(els.seconds, els.secondsLabel, totalSec % 60, ["секунда", "секунды", "секунд"]);
  return false;
}

if (!updateTimer()) {
  const t = setInterval(() => { if (updateTimer()) clearInterval(t); }, 1000);
}

// ==== Переключение страниц ====
const pages = document.getElementById("pages");
const timerPage = document.querySelector(".page-timer");
const adventPage = document.querySelector(".page-advent");
const hint = document.getElementById("swipeHint");
const carousel = document.getElementById("adventCarousel");

function openPages() {
  pages.classList.add("is-open");
  setTimeout(() => { scrollToToday(); }, 650);
}
function closePages() { pages.classList.remove("is-open"); }

hint.addEventListener("click", openPages);

const SWIPE_THRESHOLD = 60;
let timerStartY = null;
timerPage.addEventListener("touchstart", (e) => { timerStartY = e.touches[0].clientY; }, { passive: true });
timerPage.addEventListener("touchend", (e) => {
  if (timerStartY === null) return;
  const delta = timerStartY - e.changedTouches[0].clientY;
  timerStartY = null;
  if (delta > SWIPE_THRESHOLD && !pages.classList.contains("is-open")) openPages();
}, { passive: true });

let adventStartY = null;
adventPage.addEventListener("touchstart", (e) => { adventStartY = e.touches[0].clientY; }, { passive: true });
adventPage.addEventListener("touchend", (e) => {
  if (adventStartY === null) return;
  const deltaDown = e.changedTouches[0].clientY - adventStartY;
  adventStartY = null;
  if (deltaDown > SWIPE_THRESHOLD && pages.classList.contains("is-open")) closePages();
}, { passive: true });

// ==== Адвент Календарь ====

const WAVE_PATTERN = new Array(55, 130, 75, 155, 45, 115, 145, 65);
const WAVE_PATTERN_DOUBLE = new Array(24, 52, 32, 60, 20, 48, 56, 28);
const THREAD_LENGTH = 70;
const BASE_TILTS = new Array(-2.5, 2, -1.5, 3, -2, 1.5, -3, 2.5);

let generatedColumns = [];
const loadedScripts = new Set();

const UNWRAPPED_STORAGE_KEY = "advent_unwrapped_days_2026";
function getUnwrappedSet() {
  try {
    const raw = localStorage.getItem(UNWRAPPED_STORAGE_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch (e) { return new Set(); }
}
function saveUnwrappedKey(cardKey) {
  try {
    const set = getUnwrappedSet();
    set.add(cardKey);
    localStorage.setItem(UNWRAPPED_STORAGE_KEY, JSON.stringify(Array.from(set)));
  } catch (e) {}
}

const lockSvg = `
  <svg class="lock-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="10" width="16" height="11" rx="2" stroke="currentColor" stroke-width="1.8"/>
    <path d="M8 10V7a4 4 0 1 1 8 0v3" stroke="currentColor" stroke-width="1.8"/>
    <circle cx="12" cy="15.5" r="1.2" fill="currentColor"/>
    <path d="M12 16.5V18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
  </svg>
`;

const bowSvg = `
  <svg class="gift-bow" viewBox="0 0 80 44" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M40 24 C26 6, 6 10, 12 24 C16 32, 32 28, 40 24 Z" fill="#ffd166" stroke="#e09f3e" stroke-width="1.5"/>
    <path d="M40 24 C54 6, 74 10, 68 24 C64 32, 48 28, 40 24 Z" fill="#ffd166" stroke="#e09f3e" stroke-width="1.5"/>
    <path d="M36 25 L24 41 L32 39 L39 27 Z" fill="#f4a261"/>
    <path d="M44 25 L56 41 L48 39 L41 27 Z" fill="#f4a261"/>
    <rect x="35" y="19" width="10" height="10" rx="3" fill="#ffe18c" stroke="#e09f3e" stroke-width="1.5"/>
  </svg>
`;

function loadDayScript(dayNumber, slot, callback) {
  const fileSuffix = slot === 2 ? `${dayNumber}_2` : `${dayNumber}`;
  const varName = slot === 2 ? `ADVENT_DAY_${dayNumber}_2` : `ADVENT_DAY_${dayNumber}`;

  if (loadedScripts.has(fileSuffix)) {
    callback(window[varName] || null);
    return;
  }
  const script = document.createElement("script");
  script.src = `days/day${fileSuffix}.js`;
  script.onload = () => {
    loadedScripts.add(fileSuffix);
    callback(window[varName] || null);
  };
  script.onerror = () => {
    console.warn(`Файл days/day${fileSuffix}.js не найден`);
    loadedScripts.add(fileSuffix);
    callback(null);
  };
  document.body.appendChild(script);
}

// --- Модальное окно ---
const modal = document.getElementById("adventModal");
const modalDay = document.getElementById("adventModalDay");
const modalTitle = document.getElementById("adventModalTitle");
const modalContent = document.getElementById("adventModalContent");
const modalClose = document.getElementById("adventClose");

function openModal(dayNumber, data) {
  modalDay.textContent = `${dayNumber} декабря`;
  modalTitle.textContent = data.text || "";
  modalContent.innerHTML = "";

  if (typeof data.renderModal === "function") {
    data.renderModal(modalContent, closeModal);
  } else {
    if (data.icon) {
      modalContent.innerHTML = `<div class="card-icon" style="width:160px;height:140px;margin:0 auto;">${data.icon}</div>`;
    }
    if (data.fortune) {
      modalContent.innerHTML += `<div class="advent-card-text" style="margin-top:20px;">${data.fortune}</div>`;
    }
  }

  modal.classList.add("is-open");
}

function closeModal() {
  modal.classList.remove("is-open");
  modalContent.innerHTML = "";
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

function renderCardInner(card, dayNumber, slot, unlocked, data) {
  const contentEl = card.querySelector(".advent-card-content");
  if (!contentEl) return;

  if (!unlocked) {
    contentEl.innerHTML = `
      ${lockSvg}
      <div class="advent-card-text">Откроется<br>${dayNumber} декабря</div>
    `;
    card.classList.add("locked");
    card.classList.remove("active", "has-gift", "is-unwrapped");
    contentEl.onclick = null;
    return;
  }

  if (!data) {
    contentEl.innerHTML = `
      ${lockSvg}
      <div class="advent-card-text">Календарь<br>скоро откроется</div>
    `;
    card.classList.add("locked");
    card.classList.remove("active", "has-gift", "is-unwrapped");
    contentEl.onclick = null;
    return;
  }

  let innerHtml = `<div class="card-reveal-body">`;
  if (data.icon) innerHtml += `<div class="card-icon">${data.icon}</div>`;
  if (data.text) innerHtml += `<div class="advent-card-text">${data.text}</div>`;
  innerHtml += `</div>`;

  const storageKey = slot === 2 ? `${dayNumber}_2` : dayNumber;
  const unwrappedSet = getUnwrappedSet();
  const isAlreadyUnwrapped = unwrappedSet.has(storageKey) || (slot === 2 && unwrappedSet.has(`${dayNumber}_2`));
  const giftTheme = (dayNumber + slot) % 2 === 0 ? "gift-red" : "gift-green";

  if (!isAlreadyUnwrapped) {
    innerHtml += `
      <div class="gift-wrap ${giftTheme}" role="button" aria-label="Открыть подарок за ${dayNumber} декабря">
        <div class="gift-ribbon-v"></div>
        <div class="gift-ribbon-h"></div>
        ${bowSvg}
        <div class="gift-badge">
          <span class="gift-day-num">${dayNumber}</span>
        </div>
        <div class="gift-tap-hint">Нажми</div>
      </div>
    `;
    card.classList.add("has-gift");
    card.classList.remove("is-unwrapped");
  } else {
    card.classList.add("is-unwrapped");
    card.classList.remove("has-gift");
  }

  contentEl.innerHTML = innerHtml;
  card.classList.add("active");
  card.classList.remove("locked");

  const wrapEl = contentEl.querySelector(".gift-wrap");
  if (wrapEl) {
    wrapEl.onclick = (e) => {
      e.stopPropagation();
      if (wrapEl.classList.contains("is-opening")) return;

      wrapEl.classList.add("is-opening");
      card.classList.add("is-unwrapped");
      card.classList.remove("has-gift");
      saveUnwrappedKey(storageKey);

      setTimeout(() => {
        wrapEl.remove();
        contentEl.onclick = () => openModal(dayNumber, data);
        openModal(dayNumber, data);
      }, 750);
    };
  } else {
    contentEl.onclick = () => openModal(dayNumber, data);
  }
}

function createCardElement(dayNumber, slot, unlocked, showDate) {
  const card = document.createElement("div");
  card.className = "advent-card" + (slot === 2 ? " advent-card--secondary" : "");
  card.dataset.day = dayNumber;
  card.dataset.slot = slot;

  card.innerHTML = `
    ${showDate ? `<div class="advent-card-date">${dayNumber} декабря</div>` : ""}
    <div class="advent-card-content"></div>
  `;

  const varName = slot === 2 ? `ADVENT_DAY_${dayNumber}_2` : `ADVENT_DAY_${dayNumber}`;
  const cached = window[varName];
  renderCardInner(card, dayNumber, slot, unlocked, cached);

  if (unlocked && !cached) {
    loadDayScript(dayNumber, slot, (data) => {
      renderCardInner(card, dayNumber, slot, true, data);
    });
  }

  return card;
}

// Стили анимации мигающей гирлянды (добавляются один раз)
function ensureGarlandStyles() {
  if (document.getElementById("tinsel-garland-styles")) return;
  const style = document.createElement("style");
  style.id = "tinsel-garland-styles";
  style.textContent = `
    @keyframes garland-twinkle {
      0%, 100% {
        opacity: 1;
        transform: scale(1.06);
      }
      45% {
        opacity: 0.25;
        transform: scale(0.84);
      }
      75% {
        opacity: 0.92;
        transform: scale(1.02);
      }
    }
    .garland-bulb-group {
      transform-box: fill-box;
      transform-origin: center;
      animation: garland-twinkle var(--twinkle-dur, 2.2s) ease-in-out infinite;
      animation-delay: var(--twinkle-delay, 0s);
    }
    @media (prefers-reduced-motion: reduce) {
      .garland-bulb-group {
        animation: none;
      }
    }
  `;
  document.head.appendChild(style);
}

// Генерация пушистой новогодней мишуры с обмотанной вокруг неё мигающей гирляндой
function buildTinselSVG(points, totalWidth, svgHeight, options = {}) {
  ensureGarlandStyles();
  const {
    startPt = null,
    endPt = null,
    seedValue = 202712,
    withGarland = true
  } = options;

  const segments = [];
  const first = points[0];
  const sStart = startPt || { x: 0, y: 86 };
  segments.push({
    p0: { x: sStart.x, y: sStart.y },
    p1: { x: (sStart.x + first.x) * 0.5, y: sStart.y },
    p2: { x: (sStart.x + first.x) * 0.5, y: first.y },
    p3: { x: first.x, y: first.y }
  });

  for (let i = 0; i < points.length - 1; i++) {
    const curr = points[i];
    const next = points[i + 1];
    const midX = (curr.x + next.x) / 2;
    segments.push({
      p0: { x: curr.x, y: curr.y },
      p1: { x: midX, y: curr.y },
      p2: { x: midX, y: next.y },
      p3: { x: next.x, y: next.y }
    });
  }

  const last = points[points.length - 1];
  const eEnd = endPt || { x: totalWidth, y: 65 };
  const tailMidX = (last.x + eEnd.x) * 0.5;
  segments.push({
    p0: { x: last.x, y: last.y },
    p1: { x: tailMidX, y: last.y },
    p2: { x: tailMidX, y: eEnd.y },
    p3: { x: eEnd.x, y: eEnd.y }
  });

  let pathD = `M ${segments[0].p0.x} ${segments[0].p0.y} `;
  for (const s of segments) {
    pathD += `C ${s.p1.x} ${s.p1.y}, ${s.p2.x} ${s.p2.y}, ${s.p3.x} ${s.p3.y} `;
  }

  function cubicPt(s, t) {
    const mt = 1 - t;
    const mt2 = mt * mt;
    const t2 = t * t;
    return {
      x: mt2 * mt * s.p0.x + 3 * mt2 * t * s.p1.x + 3 * mt * t2 * s.p2.x + t2 * t * s.p3.x,
      y: mt2 * mt * s.p0.y + 3 * mt2 * t * s.p1.y + 3 * mt * t2 * s.p2.y + t2 * t * s.p3.y
    };
  }

  function cubicTangent(s, t) {
    const mt = 1 - t;
    return {
      x: 3 * mt * mt * (s.p1.x - s.p0.x) + 6 * mt * t * (s.p2.x - s.p1.x) + 3 * t * t * (s.p3.x - s.p2.x),
      y: 3 * mt * mt * (s.p1.y - s.p0.y) + 6 * mt * t * (s.p2.y - s.p1.y) + 3 * t * t * (s.p3.y - s.p2.y)
    };
  }

  let seed = seedValue;
  function rand() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  const needlePalette = [
    "#1e7a50",
    "#289664",
    "#155e3d",
    "#34b378",
    "#8fd3ff",
    "#e2f1ff",
    "#f6c975"
  ];

  const bulbColors = [
    { core: "#fff7cc", glow: "#ffbe3b" },
    { core: "#ffd6dc", glow: "#ff4d6d" },
    { core: "#d8f3ff", glow: "#38bdf8" },
    { core: "#d1fae5", glow: "#34d399" },
    { core: "#fce7f3", glow: "#f472b6" }
  ];

  const buckets = needlePalette.map(() => []);
  const sparkles = [];
  const wireBackParts = [];
  const wireFrontParts = [];
  const bulbsFront = [];
  const bulbsBack = [];

  const STEP_PX = 3.1;
  const WRAP_RADIUS = 7.5;
  const WRAP_WAVELENGTH = 38;
  const BULB_SPACING = 32;

  let arcLength = 0;
  let prevPt = null;
  let prevWireFront = null;
  let prevWireBack = null;
  let nextBulbDist = 16;
  let bulbCounter = 0;

  for (let sIdx = 0; sIdx < segments.length; sIdx++) {
    const seg = segments[sIdx];
    const approxLen = Math.hypot(seg.p3.x - seg.p0.x, seg.p3.y - seg.p0.y) * 1.15;
    const steps = Math.max(12, Math.ceil(approxLen / STEP_PX));

    for (let k = 0; k <= steps; k++) {
      const t = k / steps;
      const pt = cubicPt(seg, t);
      const tan = cubicTangent(seg, t);
      const tLen = Math.hypot(tan.x, tan.y) || 1;
      const tx = tan.x / tLen;
      const ty = tan.y / tLen;
      const nx = -ty;
      const ny = tx;

      if (prevPt) {
        arcLength += Math.hypot(pt.x - prevPt.x, pt.y - prevPt.y);
      }
      prevPt = pt;

      for (let b = 0; b < 4; b++) {
        const side = b % 2 === 0 ? 1 : -1;
        const spread = 0.25 + rand() * 0.85;
        const len = 7.2 + rand() * 7.2;
        const forwardTilt = (rand() - 0.35) * 0.85;

        const dirX = nx * side * spread + tx * forwardTilt;
        const dirY = ny * side * spread + ty * forwardTilt;
        const dNorm = Math.hypot(dirX, dirY) || 1;

        const ox = pt.x + (rand() - 0.5) * 2.2;
        const oy = pt.y + (rand() - 0.5) * 2.2;
        const ex = ox + (dirX / dNorm) * len;
        const ey = oy + (dirY / dNorm) * len;

        const rCol = rand();
        let colIdx = 0;
        if (rCol < 0.24) colIdx = 0;
        else if (rCol < 0.46) colIdx = 1;
        else if (rCol < 0.62) colIdx = 2;
        else if (rCol < 0.76) colIdx = 3;
        else if (rCol < 0.88) colIdx = 4;
        else if (rCol < 0.95) colIdx = 5;
        else colIdx = 6;

        buckets[colIdx].push(`M${ox.toFixed(1)} ${oy.toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}`);
      }

      if (rand() < 0.12) {
        const side = rand() < 0.5 ? 1 : -1;
        const dist = 6 + rand() * 7;
        const sx = pt.x + nx * side * dist;
        const sy = pt.y + ny * side * dist;
        const sr = (0.9 + rand() * 1.0).toFixed(1);
        const isGold = rand() < 0.45;
        sparkles.push(`<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="${sr}" fill="${isGold ? "#ffe599" : "#ffffff"}" opacity="${(0.6 + rand() * 0.35).toFixed(2)}" />`);
      }

      if (withGarland) {
        const phase = (arcLength / WRAP_WAVELENGTH) * Math.PI * 2;
        const offsetNormal = Math.sin(phase) * WRAP_RADIUS;
        const zDepth = Math.cos(phase);
        const wx = pt.x + nx * offsetNormal;
        const wy = pt.y + ny * offsetNormal;

        if (zDepth >= -0.05) {
          if (prevWireFront) {
            wireFrontParts.push(`M${prevWireFront.x.toFixed(1)} ${prevWireFront.y.toFixed(1)}L${wx.toFixed(1)} ${wy.toFixed(1)}`);
          }
          prevWireFront = { x: wx, y: wy };
        } else {
          prevWireFront = null;
        }

        if (zDepth <= 0.05) {
          if (prevWireBack) {
            wireBackParts.push(`M${prevWireBack.x.toFixed(1)} ${prevWireBack.y.toFixed(1)}L${wx.toFixed(1)} ${wy.toFixed(1)}`);
          }
          prevWireBack = { x: wx, y: wy };
        } else {
          prevWireBack = null;
        }

        if (arcLength >= nextBulbDist) {
          nextBulbDist += BULB_SPACING + (rand() - 0.5) * 6;
          const palette = bulbColors[bulbCounter % bulbColors.length];
          const sideSign = offsetNormal >= 0 ? 1 : -1;
          const bx = wx + nx * sideSign * 3.2;
          const by = wy + ny * sideSign * 3.2;
          const angleDeg = (Math.atan2(ny * sideSign, nx * sideSign) * 180 / Math.PI) + 90;

          const dur = (1.6 + (bulbCounter % 5) * 0.28).toFixed(2);
          const delay = (-((bulbCounter * 0.53) % 2.4)).toFixed(2);

          const bulbSvg = `
            <g class="garland-bulb-group" style="--twinkle-dur:${dur}s;--twinkle-delay:${delay}s;">
              <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="8" fill="${palette.glow}" opacity="0.32" />
              <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="4.5" fill="${palette.glow}" opacity="0.65" />
              <rect x="${(wx - 1.4).toFixed(1)}" y="${(wy - 1.4).toFixed(1)}" width="2.8" height="2.8" rx="0.8" fill="#1e293b" />
              <ellipse cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" rx="2.4" ry="3.4" transform="rotate(${angleDeg.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)})" fill="${palette.core}" />
            </g>
          `;

          if (zDepth >= -0.15) {
            bulbsFront.push(bulbSvg);
          } else {
            bulbsBack.push(bulbSvg);
          }
          bulbCounter++;
        }
      }
    }
  }

  let needlesSvg = "";
  for (let c = 0; c < needlePalette.length; c++) {
    if (buckets[c].length === 0) continue;
    const width = c >= 4 ? "1.15" : "1.45";
    const opacity = c >= 4 ? "0.88" : "0.95";
    needlesSvg += `<path d="${buckets[c].join("")}" stroke="${needlePalette[c]}" stroke-width="${width}" stroke-linecap="round" opacity="${opacity}" />`;
  }

  return `
    <svg viewBox="0 0 ${totalWidth} ${svgHeight}" preserveAspectRatio="none">
      <defs>
        <filter id="tinselGlow" x="-5%" y="-25%" width="110%" height="150%">
          <feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#030712" flood-opacity="0.65" />
        </filter>
      </defs>
      <g filter="url(#tinselGlow)">
        <path d="${wireBackParts.join("")}" stroke="#0b1726" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.8" />
        ${bulbsBack.join("")}

        <path d="${pathD}" stroke="rgba(143, 211, 255, 0.22)" stroke-width="14" stroke-linecap="round" fill="none" />
        ${needlesSvg}
        <path d="${pathD}" stroke="#12472e" stroke-width="3.6" stroke-linecap="round" fill="none" />
        <path d="${pathD}" stroke="rgba(226, 241, 255, 0.75)" stroke-width="1.4" stroke-dasharray="5 4" stroke-linecap="round" fill="none" />
        ${sparkles.join("")}

        <path d="${wireFrontParts.join("")}" stroke="#0f2035" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.92" />
        ${bulbsFront.join("")}
      </g>
    </svg>
  `;
}

// Укладываем мишуру на верхнюю рамку окошка таймера
function renderTimerFrameTinsel() {
  const container = document.getElementById("timerTinsel");
  const card = document.querySelector(".timer-card");
  if (!container || !card) return;

  const rect = card.getBoundingClientRect();
  const width = Math.max(260, Math.round(rect.width + 20));
  const height = 54;

  const points = [
    { x: width * 0.14, y: 26 },
    { x: width * 0.34, y: 21 },
    { x: width * 0.50, y: 27 },
    { x: width * 0.66, y: 21 },
    { x: width * 0.86, y: 26 }
  ];

  container.innerHTML = buildTinselSVG(points, width, height, {
    startPt: { x: 4, y: 29 },
    endPt: { x: width - 4, y: 29 },
    seedValue: 12312026,
    withGarland: true
  });
}

function generateCards() {
  carousel.innerHTML = "";
  generatedColumns = [];

  const now = new Date();
  let daysPassed = 0;
  if (now >= ADVENT_START_DATE) {
    const diffMs = now - ADVENT_START_DATE;
    daysPassed = Math.floor(diffMs / (1000 * 60 * 60 * 24)) + 1;
  }

  for (let i = 0; i < TOTAL_DAYS; i++) {
    const dayNumber = 9 + i;
    const isDouble = DOUBLE_CARD_DAYS.has(dayNumber);
    const waveSource = isDouble ? WAVE_PATTERN_DOUBLE : WAVE_PATTERN;
    const lineY = waveSource[i % waveSource.length];
    const threadHeight = THREAD_LENGTH;
    const baseTilt = BASE_TILTS[i % BASE_TILTS.length];
    const unlocked = daysPassed > i;

    const col = document.createElement("div");
    col.className = "advent-column" + (isDouble ? " advent-column--double" : "");
    col.dataset.day = dayNumber;
    col.style.marginTop = `${lineY + threadHeight}px`;
    col.style.setProperty("--thread-h", `${threadHeight}px`);
    col.style.setProperty("--base-tilt", `${baseTilt}deg`);

    if (!unlocked) {
      col.classList.add("locked");
    }

    const pointEl = document.createElement("div");
    pointEl.className = "advent-card-point";
    col.appendChild(pointEl);

    const threadEl = document.createElement("div");
    threadEl.className = "advent-card-thread";
    col.appendChild(threadEl);

    const topCard = createCardElement(dayNumber, 1, unlocked, true);
    col.appendChild(topCard);

    if (isDouble) {
      const linkThread = document.createElement("div");
      linkThread.className = "advent-pair-thread";
      col.appendChild(linkThread);

      const bottomCard = createCardElement(dayNumber, 2, unlocked, false);
      col.appendChild(bottomCard);
    }

    carousel.appendChild(col);
    generatedColumns.push({ el: col, y: lineY });
  }

  const totalWidth = carousel.scrollWidth;
  const svgHeight = 200;
  const points = generatedColumns.map((item) => ({
    x: item.el.offsetLeft + item.el.offsetWidth / 2,
    y: item.y,
  }));

  const lineContainer = document.createElement("div");
  lineContainer.className = "advent-line-bg";
  lineContainer.style.width = `${totalWidth}px`;
  lineContainer.style.height = `${svgHeight}px`;
  lineContainer.innerHTML = buildTinselSVG(points, totalWidth, svgHeight);

  carousel.insertBefore(lineContainer, carousel.firstChild);
}

// ==== Плавное физическое покачивание ====
let lastScrollLeft = carousel.scrollLeft;
let smoothAngle = 0;
let lastAppliedAngle = 0;

function animateSwing() {
  const currentScroll = carousel.scrollLeft;
  const velocity = currentScroll - lastScrollLeft;
  lastScrollLeft = currentScroll;

  const targetAngle = Math.max(-9, Math.min(9, velocity * 0.25));
  smoothAngle += (targetAngle - smoothAngle) * 0.14;

  if (Math.abs(smoothAngle - lastAppliedAngle) > 0.01) {
    lastAppliedAngle = smoothAngle;
    for (let i = 0; i < generatedColumns.length; i++) {
      const factor = 1 + (i % 3) * 0.08;
      generatedColumns[i].el.style.setProperty("--swing", `${(smoothAngle * factor).toFixed(2)}deg`);
    }
  } else if (smoothAngle !== 0 && Math.abs(smoothAngle) <= 0.01) {
    smoothAngle = 0;
    lastAppliedAngle = 0;
    for (let i = 0; i < generatedColumns.length; i++) {
      generatedColumns[i].el.style.setProperty("--swing", "0deg");
    }
  }
  requestAnimationFrame(animateSwing);
}

function scrollToToday() {
  const now = new Date();
  let indexToScroll = 0;

  if (now >= ADVENT_START_DATE) {
    const diffMs = now - ADVENT_START_DATE;
    let diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    indexToScroll = Math.min(diffDays, TOTAL_DAYS - 1);
  }

  const cols = carousel.querySelectorAll(".advent-column");
  if (cols[indexToScroll]) {
    const colLeft = cols[indexToScroll].offsetLeft;
    const colWidth = cols[indexToScroll].offsetWidth;
    const scrollPos = colLeft - carousel.clientWidth / 2 + colWidth / 2;
    carousel.scrollTo({ left: scrollPos, behavior: "smooth" });
  }
}

renderTimerFrameTinsel();
generateCards();
requestAnimationFrame(animateSwing);

let lastWidth = window.innerWidth;
window.addEventListener("resize", () => {
  renderTimerFrameTinsel();
  if (window.innerWidth !== lastWidth) {
    lastWidth = window.innerWidth;
    generateCards();
  }
});

if (pages.classList.contains("is-open")) {
  setTimeout(scrollToToday, 100);
}