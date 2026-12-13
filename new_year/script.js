const MAINTENANCE_MODE = 0; // 1 - тех работы, 0 - обычная работа сайта
const OPEN_DATE = new Date("2027-01-01T00:00:00");
const ADVENT_START_DATE = new Date("2026-12-09T00:00:00");
const TOTAL_DAYS = 20;

const CARDS_PER_DAY = {
  11: 2, 12: 2, 13: 2,
  18: 2, 19: 2, 20: 2,
  25: 3,
  26: 2, 27: 2,
};

function getCardCount(dayNumber) {
  const n = Number(CARDS_PER_DAY[dayNumber]) || 1;
  return Math.max(1, Math.floor(n));
}

(async function checkAccess() {
  if (MAINTENANCE_MODE !== 1) return;

  const params = new URLSearchParams(location.search);
  const hasSecretLink = params.get("admin") === "1";

  const EXPECTED_HASH = "6704761b3cbf8260c556c3e41399ab8bcdf0b51a98935efc0405bd9ca098de87";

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
          Прямо сейчас мы расчищаем сугробы и готовим новые сюрпризы. Совсем скоро всё снова откроется!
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
const carousel = document.getElementById("adventCarousel");

function openPages() {
  pages.classList.add("is-open");
  startSwingLoop();
  setTimeout(() => { scrollToToday(); }, 650);
}
function closePages() { pages.classList.remove("is-open"); }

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
const WAVE_PATTERN = [55, 130, 75, 155, 45, 115, 145, 65];
const WAVE_PATTERN_DOUBLE = [24, 52, 32, 60, 20, 48, 56, 28];
const THREAD_LENGTH = 70;
const BASE_TILTS = [-2.5, 2, -1.5, 3, -2, 1.5, -3, 2.5];

const SNOWMAN_STORAGE_KEY = "advent_day12_snowman_game_v3";
const ORNAMENT_STORAGE_KEY = "advent_day12_2_ornament_v1";
const RADIO_STORAGE_KEY = "advent_day13_attic_radio_v14";
const POLAROID_14_DB_NAME = "advent_day14_polaroid_db_v8";
const POLAROID_14_STORE_NAME = "polaroids";
const POLAROID_14_RECORD_KEY = "day14_current";
const POLAROID_14_FALLBACK_KEY = "advent_day14_polaroid_fallback_v8";
const ROCKET_16_COMPLETED_KEY = "advent_day_16_completed";
const ROCKET_16_STORAGE_KEY = "advent_day_16_rocket";
const MAILBOX_SEALED_OVERRIDE_KEY = "advent_mailbox_letter_sealed_v1";
const RADIO_MUSIC_FOLDER = "music_radio";
const RADIO_TOTAL_TRACKS = 19;
const RADIO_FALLBACK_DURATION_SEC = 180;

const STATIC_WINDOW_START_SEC = 23 * 3600 + 59 * 60 + 30;
const STATIC_WINDOW_END_SEC = 23 * 3600 + 59 * 60 + 59;

const FIELD_RADIO_TARGET_VOLUME = 0.78;
const FIELD_STATIC_TARGET_GAIN = 0.08;
const FIELD_RADIO_FADE_MS = 1200;
const DAY13_OPEN_DELAY_MS = 1000;

let generatedColumns = [];
let generatedOrnaments = [];
const loadedScripts = new Set();

let fieldRadioMuted = false;
let day13RadioDucked = false;
let day13OpenTimer = null;
let fieldRadioAudio = null;
let fieldRadioFadeRafId = null;
let fieldStaticCtx = null;
let fieldStaticGain = null;
let fieldSyncTimer = null;
let fieldAutoplayUnlockBound = false;
let isRocketLaunching = false;
let rocketFlightRafId = null;

const radioTrackDurationsSec = Array.from(
  { length: RADIO_TOTAL_TRACKS },
  () => RADIO_FALLBACK_DURATION_SEC
);
let radioDurationsProbeStarted = false;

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

function loadSnowmanState() {
  try {
    const raw = localStorage.getItem(SNOWMAN_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && parsed.phase === "done" ? parsed : null;
  } catch (e) {
    return null;
  }
}

function loadOrnamentState() {
  try {
    const raw = localStorage.getItem(ORNAMENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch (e) {
    return null;
  }
}

function isHolidayWaveUnlocked() {
  try {
    const raw = localStorage.getItem(RADIO_STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    return Boolean(parsed && parsed.holidayUnlocked);
  } catch (e) {
    return false;
  }
}

function isLetterSealedInStorage() {
  if (typeof window.MAILBOX_LETTER_SEALED === "boolean") {
    return window.MAILBOX_LETTER_SEALED;
  }

  try {
    const override = localStorage.getItem(MAILBOX_SEALED_OVERRIDE_KEY);
    if (override === "1" || override === "true") return true;
    if (override === "0" || override === "false") return false;
  } catch (_) {}

  const checkObjSealed = (obj) => {
    if (!obj || typeof obj !== "object") return false;
    if (
      obj.sealed === true ||
      obj.isSealed === true ||
      obj.letterSealed === true ||
      obj.envelopeSealed === true ||
      obj.sealedLetter === true ||
      obj.status === "sealed"
    ) {
      return true;
    }
    if (obj.letter && typeof obj.letter === "object") {
      if (obj.letter.sealed === true || obj.letter.isSealed === true || obj.letter.status === "sealed") {
        return true;
      }
    }
    if (obj.envelope && typeof obj.envelope === "object") {
      if (obj.envelope.sealed === true || obj.envelope.isSealed === true) {
        return true;
      }
    }
    return false;
  };

  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k) continue;
      const kl = k.toLowerCase();
      if (!kl.includes("letter") && !kl.includes("mail") && !kl.includes("envelope") && !kl.includes("seal")) {
        continue;
      }
      const val = localStorage.getItem(k);
      if (!val) continue;
      if (val === "sealed" || val === "1" || val === "true") return true;
      try {
        const parsed = JSON.parse(val);
        if (checkObjSealed(parsed)) return true;
      } catch (_) {}
    }
  } catch (_) {}

  return false;
}

function loadRocket16Saved() {
  try {
    const done = localStorage.getItem(ROCKET_16_COMPLETED_KEY) === "1";
    const raw = localStorage.getItem(ROCKET_16_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (done || (parsed && parsed.assembled)) {
      return parsed || { assembled: true, selectedStars: ["gold"] };
    }
  } catch (_) {}
  return null;
}

const ROCKET_STAR_COLOR_MAP = {
  gold: "#facc15",
  yellow: "#facc15",
  crimson: "#fb7185",
  red: "#f43f5e",
  rose: "#fb7185",
  cyan: "#38bdf8",
  blue: "#60a5fa",
  emerald: "#4ade80",
  green: "#34d399",
  violet: "#c084fc",
  purple: "#a855f7",
  orange: "#fb923c",
  amber: "#fbbf24",
  pink: "#f472b6",
  white: "#f8fafc"
};

const ROCKET_STAR_SHAPE_MAP = {
  gold: "peony",
  yellow: "peony",
  amber: "willow",
  orange: "willow",
  crimson: "chrysanthemum",
  red: "chrysanthemum",
  rose: "chrysanthemum",
  pink: "chrysanthemum",
  cyan: "crackle",
  blue: "crackle",
  emerald: "peony",
  green: "crackle",
  violet: "willow",
  purple: "willow",
  white: "peony"
};

const ALL_BURST_SHAPES = ["peony", "chrysanthemum", "crackle", "willow"];

function getStarListFromRocketData(rocketData) {
  const candidates = [
    rocketData?.selectedStars,
    rocketData?.stars,
    rocketData?.starColors,
    rocketData?.colors,
    rocketData?.mix,
    rocketData?.ingredients
  ];
  for (const list of candidates) {
    if (Array.isArray(list) && list.length > 0) {
      return list;
    }
  }
  return ["gold"];
}

function getStarShapeToken(item, index = 0) {
  if (typeof item === "string") {
    const lower = item.trim().toLowerCase();
    if (ROCKET_STAR_SHAPE_MAP[lower]) return ROCKET_STAR_SHAPE_MAP[lower];
    if (lower.includes("peony") || lower.includes("пион")) return "peony";
    if (lower.includes("chrys") || lower.includes("хриз")) return "chrysanthemum";
    if (lower.includes("crack") || lower.includes("треск")) return "crackle";
    if (lower.includes("willow") || lower.includes("ива")) return "willow";
  } else if (typeof item === "object" && item !== null) {
    const explicit = item.shape || item.burstShape || item.effect;
    if (explicit) return getStarShapeToken(explicit, index);
    const key = item.type || item.name || item.color || item.value;
    if (key) return getStarShapeToken(key, index);
  }
  return ALL_BURST_SHAPES[index % ALL_BURST_SHAPES.length];
}

function extractRocketBurstShapes(rocketData) {
  const stars = getStarListFromRocketData(rocketData);
  const shapes = stars.map((st, idx) => getStarShapeToken(st, idx));
  return shapes.length > 0 ? shapes : ["peony"];
}

function normalizeColorToken(val) {
  if (!val) return null;
  if (typeof val === "string") {
    const lower = val.trim().toLowerCase();
    if (ROCKET_STAR_COLOR_MAP[lower]) return ROCKET_STAR_COLOR_MAP[lower];
    if (/^#[0-9a-f]{3,8}$/i.test(lower) || /^rgba?\(/i.test(lower) || /^hsla?\(/i.test(lower)) {
      return val.trim();
    }
  } else if (typeof val === "object") {
    return normalizeColorToken(val.color || val.hex || val.value || val.type || val.name);
  }
  return null;
}

function extractRocketStarColors(rocketData) {
  const found = [];
  const stars = getStarListFromRocketData(rocketData);

  for (const item of stars) {
    const col = normalizeColorToken(item);
    if (col) found.push(col);
  }

  if (found.length === 0) {
    return ["#facc15", "#fb7185", "#38bdf8"];
  }
  return Array.from(new Set(found));
}

function blendHexColors(hexA, hexB, ratio = 0.5) {
  const parseHex = (h) => {
    if (!h || typeof h !== "string" || !h.startsWith("#")) return null;
    const clean = h.slice(1);
    const full = clean.length === 3
      ? clean.split("").map((ch) => ch + ch).join("")
      : clean.slice(0, 6);
    if (full.length !== 6) return null;
    const num = parseInt(full, 16);
    return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
  };

  const a = parseHex(hexA);
  const b = parseHex(hexB);
  if (!a || !b) return hexA || hexB || "#facc15";

  const r = Math.round(a.r + (b.r - a.r) * ratio);
  const g = Math.round(a.g + (b.g - a.g) * ratio);
  const bl = Math.round(a.b + (b.b - a.b) * ratio);
  return `rgb(${r}, ${g}, ${bl})`;
}

function buildRocketFireworkPalette(rocketData) {
  const baseColors = extractRocketStarColors(rocketData);
  const palette = [...baseColors];

  for (let i = 0; i < baseColors.length; i++) {
    const next = baseColors[(i + 1) % baseColors.length];
    if (baseColors.length > 1) {
      palette.push(blendHexColors(baseColors[i], next, 0.5));
    }
  }

  return palette;
}

function playCrackleSound() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  try {
    const ctx = fieldStaticCtx || new Ctx();
    if (!fieldStaticCtx) fieldStaticCtx = ctx;
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    for (let p = 0; p < 5; p++) {
      const start = now + 0.14 + p * 0.065 + Math.random() * 0.03;
      const dur = 0.025 + Math.random() * 0.02;
      const buf = ctx.createBuffer(1, Math.max(1, Math.floor(ctx.sampleRate * dur)), ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (data.length * 0.35));
      }

      const src = ctx.createBufferSource();
      src.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.value = 1800 + Math.random() * 1400;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.08, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(start);
    }
  } catch (_) {}
}

function buildDay16RocketSVG() {
  return `
    <svg viewBox="0 0 100 225" xmlns="http://www.w3.org/2000/svg">
      <rect x="47.5" y="138" width="5" height="78" rx="2.5" fill="#d97706" stroke="#92400e" stroke-width="1.3" />
      <path id="timerRocketFuse" d="M 39 137 Q 33 158 40 182" fill="none" stroke="#a16207" stroke-width="2.4" stroke-linecap="round" />

      <g id="timerRocketSpark" transform="translate(40, 182)">
        <g class="rocket-spark-core">
          <circle cx="0" cy="0" r="7.5" fill="#fb923c" opacity="0.55" />
          <circle cx="0" cy="0" r="3.8" fill="#fef08a" />
          <line x1="-7" y1="0" x2="7" y2="0" stroke="#fde047" stroke-width="1.4" stroke-linecap="round" />
          <line x1="0" y1="-7" x2="0" y2="7" stroke="#fde047" stroke-width="1.4" stroke-linecap="round" />
          <line x1="-5" y1="-5" x2="5" y2="5" stroke="#fb923c" stroke-width="1.2" stroke-linecap="round" />
          <line x1="5" y1="-5" x2="-5" y2="5" stroke="#fb923c" stroke-width="1.2" stroke-linecap="round" />
        </g>
      </g>

      <defs>
        <clipPath id="timerRocketBodyClip">
          <rect x="27" y="34" width="46" height="105" rx="5" />
        </clipPath>
      </defs>
      <g clip-path="url(#timerRocketBodyClip)">
        <rect x="27" y="34" width="46" height="105" fill="#fff1f2" />
        <g stroke="#e11d48" stroke-width="6">
          <line x1="-10" y1="34" x2="48" y2="139" />
          <line x1="8" y1="34" x2="66" y2="139" />
          <line x1="26" y1="34" x2="84" y2="139" />
          <line x1="44" y1="34" x2="102" y2="139" />
          <line x1="62" y1="34" x2="120" y2="139" />
        </g>
      </g>
      <rect x="27" y="34" width="46" height="105" rx="5" fill="none" stroke="#fff1f2" stroke-width="2.2" />

      <polygon points="50,6 23,35 77,35" fill="#be123c" stroke="#881337" stroke-width="1.8" stroke-linejoin="round" />
    </svg>
  `;
}

function ensureRocketBurstLayer() {
  let burstLayer = document.getElementById("timerRocketBurstLayer");
  if (!burstLayer && timerPage) {
    burstLayer = document.createElement("div");
    burstLayer.className = "timer-rocket-burst-layer";
    burstLayer.id = "timerRocketBurstLayer";
    burstLayer.setAttribute("aria-hidden", "true");
    timerPage.appendChild(burstLayer);
  }
  return burstLayer;
}

function createSparkParticle(bx, by, opts) {
  const {
    dx,
    dy,
    midDx,
    midDy,
    size = 10,
    rot = 0,
    dur = 860,
    color = "#facc15",
    className = "rocket-burst-star",
    isDot = false,
    trail = false
  } = opts;

  const el = document.createElement("div");
  el.className = className;
  el.style.left = `${bx}px`;
  el.style.top = `${by}px`;
  el.style.width = `${size}px`;
  el.style.height = `${size}px`;
  el.style.setProperty("--dx", `${dx.toFixed(1)}px`);
  el.style.setProperty("--dy", `${dy.toFixed(1)}px`);
  if (midDx !== undefined && midDy !== undefined) {
    el.style.setProperty("--mid-dx", `${midDx.toFixed(1)}px`);
    el.style.setProperty("--mid-dy", `${midDy.toFixed(1)}px`);
  }
  el.style.setProperty("--rot", `${rot.toFixed(0)}deg`);
  el.style.setProperty("--burst-dur", `${dur.toFixed(0)}ms`);
  el.style.color = color;

  if (isDot) {
    el.innerHTML = `<span class="rocket-spark-dot"></span>`;
  } else {
    el.innerHTML = `
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <polygon points="12,2 14.7,8.5 21.8,9.2 16.4,13.8 18,20.8 12,17.1 6,20.8 7.6,13.8 2.2,9.2 9.3,8.5" fill="currentColor" />
      </svg>
    `;
  }

  if (trail) {
    const tail = document.createElement("span");
    tail.className = "rocket-spark-tail";
    el.appendChild(tail);
  }

  return el;
}

function spawnRocketExplosion(centerX, centerY, palette, shapes = ["peony"]) {
  const burstLayer = ensureRocketBurstLayer();
  if (!burstLayer) return;

  const containerRect = burstLayer.getBoundingClientRect();
  const bx = centerX - containerRect.left;
  const by = centerY - containerRect.top;

  const activeShapes = Array.isArray(shapes) && shapes.length > 0 ? shapes : ["peony"];
  const sectorCount = activeShapes.length;
  const sectorSpan = (Math.PI * 2) / sectorCount;

  const flash = document.createElement("div");
  flash.className = "rocket-burst-flash";
  flash.style.left = `${bx}px`;
  flash.style.top = `${by}px`;
  flash.style.background = `radial-gradient(circle, rgba(255,255,255,0.92) 0%, ${palette[0] || "#facc15"} 45%, transparent 74%)`;
  burstLayer.appendChild(flash);
  setTimeout(() => flash.remove(), 500);

  let hasCrackle = false;

  activeShapes.forEach((shape, sIdx) => {
    const startAngle = -Math.PI / 2 + sIdx * sectorSpan;
    const perSectorCount = Math.max(10, Math.round(22 / sectorCount) + palette.length);

    if (shape === "peony") {
      for (let i = 0; i < perSectorCount; i++) {
        const frac = (i + 0.5) / perSectorCount;
        const angle = startAngle + frac * sectorSpan;
        const ringScale = i % 2 === 0 ? 1 : 0.74;
        const dist = 84 * ringScale;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist + 8;
        const color = palette[(i + sIdx) % palette.length];
        const size = 10 + (i % 2) * 2;
        const dur = 840 + (i % 3) * 80;

        const el = createSparkParticle(bx, by, {
          dx,
          dy,
          size,
          rot: (i % 2 === 0 ? 1 : -1) * 90,
          dur,
          color
        });
        burstLayer.appendChild(el);
        requestAnimationFrame(() => el.classList.add("is-bursting"));
        setTimeout(() => el.remove(), dur + 80);
      }
    } else if (shape === "chrysanthemum") {
      for (let i = 0; i < perSectorCount; i++) {
        const frac = (i + 0.5) / perSectorCount;
        const angle = startAngle + frac * sectorSpan;
        const dist = 108 + (i % 2) * 20;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist + 12;
        const color = palette[(i + sIdx) % palette.length];
        const size = 10 + (i % 2) * 2;
        const dur = 1020 + (i % 3) * 100;

        const el = createSparkParticle(bx, by, {
          dx,
          dy,
          size,
          rot: (angle * 180) / Math.PI + 90,
          dur,
          color,
          className: "rocket-burst-star is-chrysanthemum",
          trail: true
        });
        burstLayer.appendChild(el);
        requestAnimationFrame(() => el.classList.add("is-bursting"));
        setTimeout(() => el.remove(), dur + 90);
      }
    } else if (shape === "crackle") {
      hasCrackle = true;
      for (let i = 0; i < perSectorCount; i++) {
        const frac = (i + 0.5) / perSectorCount;
        const angle = startAngle + frac * sectorSpan;
        const midDist = 50 + (i % 2) * 10;
        const midDx = Math.cos(angle) * midDist;
        const midDy = Math.sin(angle) * midDist + 4;
        const finalDist = midDist + 26;
        const scatterAngle = angle + (i % 2 === 0 ? 0.12 : -0.12);
        const dx = Math.cos(scatterAngle) * finalDist;
        const dy = Math.sin(scatterAngle) * finalDist + 12;
        const color = palette[(i + sIdx) % palette.length];
        const dur = 760 + (i % 3) * 80;

        const el = createSparkParticle(bx, by, {
          dx,
          dy,
          midDx,
          midDy,
          size: 6,
          dur,
          color,
          className: "rocket-burst-star is-crackle",
          isDot: true
        });
        burstLayer.appendChild(el);
        requestAnimationFrame(() => el.classList.add("is-bursting"));
        setTimeout(() => el.remove(), dur + 80);
      }
    } else if (shape === "willow") {
      for (let i = 0; i < perSectorCount; i++) {
        const frac = (i + 0.5) / perSectorCount;
        const angle = startAngle + frac * sectorSpan;
        const spreadX = Math.cos(angle) * (68 + (i % 2) * 14);
        const peakY = Math.min(-22, Math.sin(angle) * 58 - 18);
        const dropY = 82 + (i % 3) * 14;
        const willowColor = i % 2 === 0 ? "#facc15" : (palette[(i + sIdx) % palette.length] || "#fde047");
        const dur = 1180 + (i % 3) * 120;

        const el = createSparkParticle(bx, by, {
          dx: spreadX * 1.1,
          dy: dropY,
          midDx: spreadX * 0.85,
          midDy: peakY,
          size: 8,
          dur,
          color: willowColor,
          className: "rocket-burst-star is-willow",
          isDot: true,
          trail: true
        });
        burstLayer.appendChild(el);
        requestAnimationFrame(() => el.classList.add("is-bursting"));
        setTimeout(() => el.remove(), dur + 100);
      }
    }
  });

  if (hasCrackle) {
    playCrackleSound();
  }
}

function getRocketFlightEndpoints(layer) {
  const startRect = layer.getBoundingClientRect();
  const startCenterX = startRect.left + startRect.width / 2;
  const startCenterY = startRect.top + startRect.height / 2;

  const vw = window.innerWidth;
  const vh = window.innerHeight;

  const ornamentEl = document.querySelector(".timer-ornament");
  const ornamentRect = ornamentEl ? ornamentEl.getBoundingClientRect() : null;

  return {
    startPt: { x: startCenterX, y: startCenterY },
    endPt: {
      x: vw * 0.54,
      y: ornamentRect
        ? Math.max(58, ornamentRect.top - 42)
        : Math.max(68, vh * 0.15)
    },
    vw
  };
}

function sampleWavyTrajectory(startPt, endPt, vw, t) {
  const dyTotal = endPt.y - startPt.y;
  const dxTotal = endPt.x - startPt.x;

  const baseX = startPt.x + dxTotal * Math.pow(t, 0.88);
  const baseY = startPt.y + dyTotal * t;

  const envelope = Math.sin(Math.PI * Math.pow(t, 0.82)) * (1 - 0.18 * t);
  const amp1 = Math.min(108, vw * 0.26);
  const amp2 = Math.min(48, vw * 0.11);

  const waveX =
    Math.sin(t * Math.PI * 3.0) * amp1 * envelope +
    Math.sin(t * Math.PI * 6.0 + 0.4) * amp2 * envelope;

  return {
    x: baseX + waveX,
    y: baseY
  };
}

function getRocketAngleAtT(startPt, endPt, vw, t) {
  const eps = 0.015;
  const tPrev = Math.max(0, t - eps);
  const tNext = Math.min(1, t + eps);
  const ptPrev = sampleWavyTrajectory(startPt, endPt, vw, tPrev);
  const ptNext = sampleWavyTrajectory(startPt, endPt, vw, tNext);
  const vx = ptNext.x - ptPrev.x;
  const vy = ptNext.y - ptPrev.y;
  const headingDeg = (Math.atan2(vy, vx) * 180) / Math.PI + 90;
  return Math.max(-36, Math.min(36, headingDeg));
}

function applyIdleRocketAngle(layer) {
  if (!layer) return;
  const { startPt, endPt, vw } = getRocketFlightEndpoints(layer);
  const idleAngle = getRocketAngleAtT(startPt, endPt, vw, 0);
  layer.style.setProperty("--rocket-idle-angle", `${idleAngle.toFixed(1)}deg`);
}

function triggerRocketLaunch(layer, rocketData) {
  if (!layer || isRocketLaunching) return;
  isRocketLaunching = true;
  layer.classList.remove("is-interactive");

  layer.classList.add("is-fuse-lit");

  setTimeout(() => {
    const startRect = layer.getBoundingClientRect();
    const { startPt, endPt, vw } = getRocketFlightEndpoints(layer);

    const baseMaxDim = Math.max(startRect.width || 39, startRect.height || 88);
    const endScale = Math.max(0.08, 10 / baseMaxDim);
    const flightDuration = 1550;
    const flightStart = performance.now();

    layer.classList.add("is-flying");

    const stepFlight = (now) => {
      const rawT = Math.min(1, (now - flightStart) / flightDuration);
      const easedT = rawT < 0.5
        ? 2 * rawT * rawT
        : 1 - Math.pow(-2 * rawT + 2, 2) / 2;

      const pt = sampleWavyTrajectory(startPt, endPt, vw, easedT);
      const angleDeg = getRocketAngleAtT(startPt, endPt, vw, easedT);
      const currentScale = 1 + (endScale - 1) * easedT;

      const dx = pt.x - startPt.x;
      const dy = pt.y - startPt.y;

      layer.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) translateX(-50%) scale(${currentScale.toFixed(4)}) rotate(${angleDeg.toFixed(1)}deg)`;

      if (rawT < 1) {
        rocketFlightRafId = requestAnimationFrame(stepFlight);
      } else {
        rocketFlightRafId = null;

        layer.style.opacity = "0";
        layer.classList.remove("is-visible");
        layer.classList.add("is-hidden");

        const palette = buildRocketFireworkPalette(rocketData);
        const burstShapes = extractRocketBurstShapes(rocketData);
        spawnRocketExplosion(endPt.x, endPt.y, palette, burstShapes);

        setTimeout(() => {
          layer.style.transform = "";
          layer.style.opacity = "";
          layer.classList.remove("is-fuse-lit", "is-flying");
          isRocketLaunching = false;
          renderTimerRocket(true);
        }, 950);
      }
    };

    rocketFlightRafId = requestAnimationFrame(stepFlight);
  }, 440);
}

function renderTimerRocket(forceShow = false) {
  const layer = document.getElementById("timerRocketLayer");
  if (!layer) return;

  if (forceShow && !isRocketLaunching) {
    if (rocketFlightRafId) {
      cancelAnimationFrame(rocketFlightRafId);
      rocketFlightRafId = null;
    }
    layer.classList.remove("is-flying", "is-fuse-lit");
  }

  if (isRocketLaunching) return;

  const savedRocket = loadRocket16Saved();
  if (!savedRocket) {
    layer.innerHTML = "";
    layer.style.transform = "";
    layer.style.opacity = "";
    layer.classList.remove("is-visible", "is-interactive", "is-fuse-lit", "is-flying");
    layer.classList.add("is-hidden");
    layer.setAttribute("aria-hidden", "true");
    return;
  }

  layer.style.transform = "";
  layer.style.opacity = "";
  layer.innerHTML = buildDay16RocketSVG();
  layer.classList.remove("is-hidden", "is-fuse-lit", "is-flying");
  layer.classList.add("is-interactive");
  layer.setAttribute("role", "button");
  layer.setAttribute("tabindex", "0");
  layer.setAttribute("aria-label", "Запустить ракету");
  layer.setAttribute("aria-hidden", "false");

  applyIdleRocketAngle(layer);
  layer.classList.add("is-visible");
  void layer.offsetWidth;

  layer.onclick = (e) => {
    e.stopPropagation();
    triggerRocketLaunch(layer, savedRocket);
  };

  layer.onkeydown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      e.stopPropagation();
      triggerRocketLaunch(layer, savedRocket);
    }
  };
}

function showSavedRocketNow() {
  try {
    localStorage.setItem(ROCKET_16_COMPLETED_KEY, "1");
    if (!localStorage.getItem(ROCKET_16_STORAGE_KEY)) {
      localStorage.setItem(ROCKET_16_STORAGE_KEY, JSON.stringify({ assembled: true, selectedStars: ["gold"] }));
    }
  } catch (_) {}
  renderTimerRocket(true);
}

window.showSavedRocketNow = showSavedRocketNow;

function setMailboxLetterSealed(sealed) {
  window.MAILBOX_LETTER_SEALED = Boolean(sealed);
  try {
    localStorage.setItem(MAILBOX_SEALED_OVERRIDE_KEY, sealed ? "1" : "0");
  } catch (_) {}
  renderAdventMailbox();
}
window.setMailboxLetterSealed = setMailboxLetterSealed;

(function installStorageHooks() {
  try {
    const origSetItem = localStorage.setItem.bind(localStorage);
    localStorage.setItem = function (key, value) {
      origSetItem(key, value);
      if (key === ROCKET_16_COMPLETED_KEY || key === ROCKET_16_STORAGE_KEY) {
        queueMicrotask(() => renderTimerRocket(true));
      }
      const kl = String(key || "").toLowerCase();
      if (kl.includes("letter") || kl.includes("mail") || kl.includes("envelope") || kl.includes("seal")) {
        queueMicrotask(() => renderAdventMailbox());
      }
    };
  } catch (_) {}
})();

document.addEventListener("click", (e) => {
  const target = e.target;
  if (!(target instanceof Element)) return;

  const btn = target.closest("button, [role='button'], a");
  if (!btn) return;

  const inModal = Boolean(btn.closest("#adventModal, .modal, .modal-box, .day16-builder, [data-day='16']"));
  const hasSaveAttr =
    btn.hasAttribute("data-save-rocket") ||
    btn.dataset.action === "save" ||
    btn.classList.contains("save-rocket-btn") ||
    btn.classList.contains("btn-save");
  const labelText = (btn.textContent || "").trim().toLowerCase();
  const isSaveText = labelText === "сохранить" || labelText.startsWith("сохранить ");

  if (hasSaveAttr || (inModal && isSaveText)) {
    queueMicrotask(() => {
      try {
        if (localStorage.getItem(ROCKET_16_STORAGE_KEY) && !localStorage.getItem(ROCKET_16_COMPLETED_KEY)) {
          localStorage.setItem(ROCKET_16_COMPLETED_KEY, "1");
        }
      } catch (_) {}
      renderTimerRocket(true);
    });
  }
}, true);

function probeAllTrackDurations(onAnyUpdated) {
  if (radioDurationsProbeStarted) return;
  radioDurationsProbeStarted = true;

  for (let i = 1; i <= RADIO_TOTAL_TRACKS; i++) {
    const idx = i - 1;
    const probe = new Audio();
    probe.preload = "metadata";
    probe.src = `${RADIO_MUSIC_FOLDER}/${i}.mp3`;

    const cleanup = () => {
      probe.removeEventListener("loadedmetadata", onMeta);
      probe.removeEventListener("error", onErr);
      probe.src = "";
    };

    const onMeta = () => {
      if (Number.isFinite(probe.duration) && probe.duration > 0) {
        radioTrackDurationsSec[idx] = probe.duration;
        if (typeof onAnyUpdated === "function") {
          onAnyUpdated();
        }
      }
      cleanup();
    };

    const onErr = () => {
      cleanup();
    };

    probe.addEventListener("loadedmetadata", onMeta);
    probe.addEventListener("error", onErr);
  }
}

function getSecondsSinceMidnight(date = new Date()) {
  return date.getHours() * 3600 + date.getMinutes() * 60 + date.getSeconds();
}

function isStaticWindow(secOfDay) {
  return secOfDay >= STATIC_WINDOW_START_SEC && secOfDay <= STATIC_WINDOW_END_SEC;
}

function getSyncedBroadcastState(date = new Date()) {
  const secOfDay = getSecondsSinceMidnight(date);

  if (isStaticWindow(secOfDay)) {
    return { mode: "static", secOfDay };
  }

  if (secOfDay === 0) {
    return {
      mode: "track",
      trackNum: 1,
      offsetSec: 0,
      secOfDay: 0,
    };
  }

  const totalCycleSec = radioTrackDurationsSec.reduce((sum, d) => sum + d, 0);
  if (!Number.isFinite(totalCycleSec) || totalCycleSec <= 0) {
    return { mode: "track", trackNum: 1, offsetSec: 0, secOfDay };
  }

  const posInCycle = secOfDay % totalCycleSec;
  let acc = 0;

  for (let i = 0; i < radioTrackDurationsSec.length; i++) {
    const dur = radioTrackDurationsSec[i];
    if (posInCycle < acc + dur) {
      return {
        mode: "track",
        trackNum: i + 1,
        offsetSec: posInCycle - acc,
        secOfDay,
      };
    }
    acc += dur;
  }

  return {
    mode: "track",
    trackNum: 1,
    offsetSec: 0,
    secOfDay,
  };
}

function cancelFieldRadioFade() {
  if (fieldRadioFadeRafId !== null) {
    cancelAnimationFrame(fieldRadioFadeRafId);
    fieldRadioFadeRafId = null;
  }
}

function fadeFieldRadioVolume(targetVolume, durationMs = FIELD_RADIO_FADE_MS, onDone = null) {
  cancelFieldRadioFade();

  const clampedTarget = Math.max(0, Math.min(FIELD_RADIO_TARGET_VOLUME, targetVolume));
  const audioEl = fieldRadioAudio;
  const startVolume = audioEl ? Math.max(0, Math.min(1, Number(audioEl.volume) || 0)) : 0;

  if (!audioEl || durationMs <= 0 || Math.abs(startVolume - clampedTarget) < 0.005) {
    if (audioEl) {
      audioEl.volume = clampedTarget;
    }
    if (typeof onDone === "function") onDone();
    return;
  }

  const startTime = performance.now();

  const step = (now) => {
    const t = Math.min(1, (now - startTime) / durationMs);
    const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    const nextVol = startVolume + (clampedTarget - startVolume) * eased;

    if (fieldRadioAudio) {
      fieldRadioAudio.volume = Math.max(0, Math.min(1, nextVol));
    }

    if (t < 1) {
      fieldRadioFadeRafId = requestAnimationFrame(step);
    } else {
      fieldRadioFadeRafId = null;
      if (fieldRadioAudio) {
        fieldRadioAudio.volume = clampedTarget;
      }
      if (typeof onDone === "function") onDone();
    }
  };

  fieldRadioFadeRafId = requestAnimationFrame(step);
}

function setFieldStaticNoise(enabled, smooth = true) {
  if (!enabled) {
    if (fieldStaticGain && fieldStaticCtx) {
      try {
        const tau = smooth ? 0.35 : 0.02;
        fieldStaticGain.gain.setTargetAtTime(0, fieldStaticCtx.currentTime, tau);
      } catch (_) {}
    }
    return;
  }

  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;

  if (!fieldStaticCtx) {
    try {
      fieldStaticCtx = new Ctx();
      const bufferSize = fieldStaticCtx.sampleRate * 2;
      const noiseBuffer = fieldStaticCtx.createBuffer(1, bufferSize, fieldStaticCtx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        const crackle = Math.random() > 0.994 ? (Math.random() * 2 - 1) * 4.5 : 0;
        data[i] = white * 0.4 + crackle;
      }

      const source = fieldStaticCtx.createBufferSource();
      source.buffer = noiseBuffer;
      source.loop = true;

      const filter = fieldStaticCtx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 1500;
      filter.Q.value = 0.7;

      fieldStaticGain = fieldStaticCtx.createGain();
      fieldStaticGain.gain.value = 0;

      source.connect(filter);
      filter.connect(fieldStaticGain);
      fieldStaticGain.connect(fieldStaticCtx.destination);
      source.start();
    } catch (_) {
      return;
    }
  }

  if (fieldStaticCtx.state === "suspended") {
    fieldStaticCtx.resume().catch(() => {});
  }
  if (fieldStaticGain) {
    try {
      const tau = smooth ? 0.35 : 0.02;
      fieldStaticGain.gain.setTargetAtTime(FIELD_STATIC_TARGET_GAIN, fieldStaticCtx.currentTime, tau);
    } catch (_) {}
  }
}

function bindFirstInteractionForRadio() {
  if (fieldAutoplayUnlockBound) return;
  fieldAutoplayUnlockBound = true;

  const unlockHandler = () => {
    if (fieldRadioMuted || day13RadioDucked || !isHolidayWaveUnlocked()) return;
    if (fieldStaticCtx && fieldStaticCtx.state === "suspended") {
      fieldStaticCtx.resume().catch(() => {});
    }
    if (fieldRadioAudio && fieldRadioAudio.paused) {
      fieldRadioAudio.play().catch(() => {});
    } else {
      syncFieldRadioNow();
    }
  };

  window.addEventListener("pointerdown", unlockHandler, { passive: true });
  window.addEventListener("keydown", unlockHandler, { passive: true });
  window.addEventListener("click", unlockHandler, { passive: true });
}

function seekAudioSafely(audioEl, targetSec) {
  if (!audioEl) return;
  let safeSec = Math.max(0, targetSec);
  if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
    safeSec = safeSec % audioEl.duration;
  }
  try {
    if (Math.abs((audioEl.currentTime || 0) - safeSec) > 1.5) {
      audioEl.currentTime = safeSec;
    }
  } catch (_) {}
}

function syncFieldRadioNow(options = {}) {
  const { smoothFade = true } = options;

  if (fieldRadioMuted || day13RadioDucked || !isHolidayWaveUnlocked()) {
    if (fieldRadioAudio && !fieldRadioAudio.paused) {
      fadeFieldRadioVolume(0, smoothFade ? FIELD_RADIO_FADE_MS : 0, () => {
        if ((fieldRadioMuted || day13RadioDucked || !isHolidayWaveUnlocked()) && fieldRadioAudio) {
          fieldRadioAudio.pause();
        }
      });
    } else if (fieldRadioAudio) {
      fieldRadioAudio.volume = 0;
      fieldRadioAudio.pause();
    }
    setFieldStaticNoise(false, smoothFade);
    return;
  }

  const broadcast = getSyncedBroadcastState(new Date());

  if (broadcast.mode === "static") {
    if (fieldRadioAudio && !fieldRadioAudio.paused) {
      fadeFieldRadioVolume(0, smoothFade ? FIELD_RADIO_FADE_MS : 0, () => {
        if (fieldRadioAudio && getSyncedBroadcastState(new Date()).mode === "static") {
          fieldRadioAudio.pause();
        }
      });
    }
    setFieldStaticNoise(true, smoothFade);
    return;
  }

  setFieldStaticNoise(false, smoothFade);

  const expectedSrc = `${RADIO_MUSIC_FOLDER}/${broadcast.trackNum}.mp3`;
  if (!fieldRadioAudio) {
    fieldRadioAudio = new Audio();
    fieldRadioAudio.preload = "auto";
    fieldRadioAudio.volume = 0;
    fieldRadioAudio.addEventListener("ended", () => {
      syncFieldRadioNow({ smoothFade: false });
    });
  }

  const currentFileName = fieldRadioAudio.src
    ? decodeURIComponent(fieldRadioAudio.src.split("/").pop().split("?")[0])
    : "";
  const trackChanged = currentFileName !== `${broadcast.trackNum}.mp3`;

  if (trackChanged) {
    fieldRadioAudio.src = expectedSrc;
    fieldRadioAudio.load();
  }

  const applyTimeAndPlay = () => {
    if (fieldRadioMuted || day13RadioDucked || !isHolidayWaveUnlocked()) return;
    if (trackChanged || Math.abs((fieldRadioAudio.currentTime || 0) - broadcast.offsetSec) > 1.5) {
      seekAudioSafely(fieldRadioAudio, broadcast.offsetSec);
    }

    const wasPaused = fieldRadioAudio.paused;
    if (wasPaused && smoothFade && fieldRadioFadeRafId === null) {
      fieldRadioAudio.volume = 0;
    }

    const playPromise = fieldRadioAudio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          if (fieldRadioMuted || day13RadioDucked || !isHolidayWaveUnlocked()) return;
          if (smoothFade) {
            fadeFieldRadioVolume(FIELD_RADIO_TARGET_VOLUME, FIELD_RADIO_FADE_MS);
          } else {
            cancelFieldRadioFade();
            if (fieldRadioAudio) fieldRadioAudio.volume = FIELD_RADIO_TARGET_VOLUME;
          }
        })
        .catch(() => {
          bindFirstInteractionForRadio();
        });
    } else if (smoothFade) {
      fadeFieldRadioVolume(FIELD_RADIO_TARGET_VOLUME, FIELD_RADIO_FADE_MS);
    } else if (fieldRadioAudio) {
      fieldRadioAudio.volume = FIELD_RADIO_TARGET_VOLUME;
    }
  };

  if (fieldRadioAudio.readyState >= 1) {
    applyTimeAndPlay();
  } else {
    const onReady = () => {
      fieldRadioAudio.removeEventListener("loadedmetadata", onReady);
      applyTimeAndPlay();
    };
    fieldRadioAudio.addEventListener("loadedmetadata", onReady);
  }
}

function startFieldRadioPlayback(options = {}) {
  const { smoothFade = true } = options;
  if (fieldRadioMuted || day13RadioDucked || !isHolidayWaveUnlocked()) return;

  probeAllTrackDurations(() => {
    if (!fieldRadioMuted && !day13RadioDucked && isHolidayWaveUnlocked()) {
      syncFieldRadioNow({ smoothFade: false });
    }
  });

  syncFieldRadioNow({ smoothFade });

  if (!fieldSyncTimer) {
    fieldSyncTimer = setInterval(() => {
      if (!fieldRadioMuted && !day13RadioDucked && isHolidayWaveUnlocked()) {
        syncFieldRadioNow({ smoothFade: false });
      }
    }, 1000);
  }
}

function stopFieldRadioPlayback(options = {}) {
  const { smoothFade = true } = options;
  if (fieldSyncTimer) {
    clearInterval(fieldSyncTimer);
    fieldSyncTimer = null;
  }
  setFieldStaticNoise(false, smoothFade);

  if (!fieldRadioAudio) return;

  if (smoothFade && !fieldRadioAudio.paused && fieldRadioAudio.volume > 0.01) {
    fadeFieldRadioVolume(0, FIELD_RADIO_FADE_MS, () => {
      if (fieldRadioAudio && (fieldRadioMuted || day13RadioDucked || !isHolidayWaveUnlocked())) {
        fieldRadioAudio.pause();
      }
    });
  } else {
    cancelFieldRadioFade();
    fieldRadioAudio.volume = 0;
    fieldRadioAudio.pause();
  }
}

function clearDay13OpenTimer() {
  if (day13OpenTimer !== null) {
    clearTimeout(day13OpenTimer);
    day13OpenTimer = null;
  }
}

function setDay13RadioDucking(ducked, options = {}) {
  const { smoothFade = true } = options;
  day13RadioDucked = Boolean(ducked);

  if (day13RadioDucked) {
    stopFieldRadioPlayback({ smoothFade });
    return;
  }

  if (!fieldRadioMuted && isHolidayWaveUnlocked()) {
    startFieldRadioPlayback({ smoothFade });
  }
}

window.setDay13RadioDucking = setDay13RadioDucking;

function buildDoricColumnSVG() {
  return `
    <svg viewBox="0 0 120 176" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="doricShaft" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#9aa8bc" />
          <stop offset="32%" stop-color="#eef3f9" />
          <stop offset="68%" stop-color="#cbd5e1" />
          <stop offset="100%" stop-color="#7c8b9f" />
        </linearGradient>
        <linearGradient id="doricCap" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f8fafc" />
          <stop offset="65%" stop-color="#cbd5e1" />
          <stop offset="100%" stop-color="#8796aa" />
        </linearGradient>
      </defs>

      <rect x="14" y="6" width="92" height="14" rx="2.5" fill="url(#doricCap)" stroke="#64748b" stroke-width="1.2" />
      <path d="M 20 20 L 100 20 Q 96 32 88 35 L 32 35 Q 24 32 20 20 Z" fill="url(#doricCap)" stroke="#64748b" stroke-width="1.2" />
      <rect x="28" y="35" width="64" height="6" fill="#cbd5e1" stroke="#64748b" stroke-width="1" />

      <rect x="26" y="41" width="68" height="122" fill="url(#doricShaft)" stroke="#64748b" stroke-width="1.2" />
      <g stroke="#64748b" stroke-width="1.4" opacity="0.55">
        <line x1="36" y1="43" x2="36" y2="161" />
        <line x1="46" y1="43" x2="46" y2="161" />
        <line x1="55" y1="43" x2="55" y2="161" />
        <line x1="65" y1="43" x2="65" y2="161" />
        <line x1="74" y1="43" x2="74" y2="161" />
        <line x1="84" y1="43" x2="84" y2="161" />
      </g>

      <rect x="16" y="163" width="88" height="13" rx="2" fill="url(#doricCap)" stroke="#64748b" stroke-width="1.2" />
    </svg>
  `;
}

function buildFieldRadioSVG() {
  return `
    <svg viewBox="0 0 120 92" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="fRadioWood" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#93532b" />
          <stop offset="55%" stop-color="#623216" />
          <stop offset="100%" stop-color="#3c1d0b" />
        </linearGradient>
        <linearGradient id="fRadioDial" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#fff0bd" />
          <stop offset="50%" stop-color="#f6c975" />
          <stop offset="100%" stop-color="#d48c35" />
        </linearGradient>
      </defs>

      <line x1="92" y1="26" x2="108" y2="4" stroke="#e2e8f0" stroke-width="2.4" stroke-linecap="round" />
      <circle cx="109" cy="3.5" r="2.8" fill="#f6c975" />

      <rect x="12" y="24" width="96" height="60" rx="8" fill="url(#fRadioWood)" stroke="#a86438" stroke-width="1.3" />

      <rect x="20" y="32" width="48" height="18" rx="3.5" fill="url(#fRadioDial)" stroke="#5e3015" stroke-width="1" />
      <line x1="48" y1="32" x2="48" y2="50" stroke="#dc2626" stroke-width="1.8" />

      <g stroke="#261206" stroke-width="2" stroke-linecap="round">
        <line x1="22" y1="58" x2="66" y2="58" />
        <line x1="22" y1="65" x2="66" y2="65" />
        <line x1="22" y1="72" x2="66" y2="72" />
      </g>

      <circle cx="88" cy="56" r="12" fill="#2b1509" stroke="#e5b567" stroke-width="1.5" />
      <line x1="88" y1="46" x2="88" y2="52" stroke="#fff3cd" stroke-width="2" stroke-linecap="round" />
    </svg>
  `;
}

function renderAdventRadioColumn() {
  const layer = document.getElementById("adventRadioColumnLayer");
  if (!layer) return;

  if (!isHolidayWaveUnlocked()) {
    stopFieldRadioPlayback({ smoothFade: false });
    layer.innerHTML = "";
    layer.classList.remove("is-visible");
    layer.setAttribute("aria-hidden", "true");
    return;
  }

  if (!layer.dataset.built) {
    layer.dataset.built = "1";
    layer.innerHTML = `
      <div class="advent-radio-prop ${fieldRadioMuted ? "is-muted" : ""}" id="adventFieldRadio" role="button" tabindex="0" aria-label="Переключить звук радио">
        ${buildFieldRadioSVG()}
      </div>
      <div class="advent-doric-column">
        ${buildDoricColumnSVG()}
      </div>
    `;

    const radioBtn = layer.querySelector("#adventFieldRadio");
    const toggleSound = (e) => {
      e.stopPropagation();
      fieldRadioMuted = !fieldRadioMuted;
      radioBtn.classList.toggle("is-muted", fieldRadioMuted);
      if (fieldRadioMuted) {
        stopFieldRadioPlayback({ smoothFade: true });
      } else if (!day13RadioDucked) {
        startFieldRadioPlayback({ smoothFade: true });
      }
    };

    radioBtn.addEventListener("click", toggleSound);
  } else {
    const radioBtn = layer.querySelector("#adventFieldRadio");
    if (radioBtn) radioBtn.classList.toggle("is-muted", fieldRadioMuted);
  }

  layer.setAttribute("aria-hidden", "false");
  requestAnimationFrame(() => {
    layer.classList.add("is-visible");
  });
}

function buildMailboxSVG(hasSealedLetter) {
  const flagSvg = hasSealedLetter
    ? `
      <g class="mailbox-flag is-up">
        <line x1="74" y1="54" x2="74" y2="21" stroke="#e11d48" stroke-width="3.6" stroke-linecap="round" />
        <rect x="74" y="21" width="13" height="7" rx="1.5" fill="#fb7185" stroke="#881337" stroke-width="1" />
        <circle cx="74" cy="54" r="4" fill="#f8fafc" stroke="#475569" stroke-width="1.2" />
      </g>
    `
    : `
      <g class="mailbox-flag is-down">
        <line x1="74" y1="54" x2="88" y2="54" stroke="#94a3b8" stroke-width="3.4" stroke-linecap="round" />
        <rect x="82" y="51.5" width="7" height="5" rx="1.2" fill="#cbd5e1" stroke="#475569" stroke-width="0.9" />
        <circle cx="74" cy="54" r="4" fill="#f8fafc" stroke="#475569" stroke-width="1.2" />
      </g>
    `;

  const letterInsideSvg = hasSealedLetter
    ? `
      <g class="mailbox-sealed-letter" transform="translate(18, 43) rotate(-2)">
        <rect x="0" y="0" width="40" height="25" rx="3" fill="#fef3c7" stroke="#b45309" stroke-width="1.3" />
        <path d="M 1.5 1.8 L 20 14 L 38.5 1.8" fill="none" stroke="#d97706" stroke-width="1.4" stroke-linejoin="round" />
        <path d="M 1.5 23.2 L 14.5 12.5 M 38.5 23.2 L 25.5 12.5" fill="none" stroke="#f59e0b" stroke-width="1" opacity="0.6" />
        <circle cx="20" cy="13.6" r="4.1" fill="#be123c" stroke="#881337" stroke-width="0.95" />
        <circle cx="20" cy="13.6" r="1.7" fill="#fda4af" opacity="0.7" />
      </g>
    `
    : "";

  return `
    <svg viewBox="0 0 112 152" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mbPostGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#4c2a13" />
          <stop offset="40%" stop-color="#854d27" />
          <stop offset="75%" stop-color="#a16207" />
          <stop offset="100%" stop-color="#3b1f0d" />
        </linearGradient>
        <linearGradient id="mbBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#fb7185" />
          <stop offset="35%" stop-color="#e11d48" />
          <stop offset="100%" stop-color="#881337" />
        </linearGradient>
        <linearGradient id="mbTrimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fda4af" />
          <stop offset="100%" stop-color="#be123c" />
        </linearGradient>
        <linearGradient id="mbTunnelGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#070a12" />
          <stop offset="100%" stop-color="#1e293b" />
        </linearGradient>
        <linearGradient id="mbSnowCapGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="100%" stop-color="#dbeafe" />
        </linearGradient>
      </defs>

      <rect x="48" y="78" width="12" height="68" rx="2" fill="url(#mbPostGrad)" stroke="#291407" stroke-width="1.1" />
      <rect x="43" y="73" width="22" height="6" rx="1.5" fill="#334155" stroke="#0f172a" stroke-width="1" />

      <path d="M 27 72 L 57 72 L 57 93 C 57 103, 49 109, 42 109 C 35 109, 27 103, 27 93 Z" fill="url(#mbTrimGrad)" stroke="#881337" stroke-width="1.2" />
      <path d="M 31 76 L 53 76 L 53 92 C 53 99, 47 104, 42 104 C 37 104, 31 99, 31 92 Z" fill="none" stroke="#ffe4e6" stroke-width="0.9" opacity="0.55" />

      <path d="M 42 30 L 79 30 C 90 30, 97 38, 97 49 L 97 72 L 57 72 L 57 49 C 57 38, 50 30, 42 30 Z" fill="url(#mbBodyGrad)" stroke="#881337" stroke-width="1.2" />

      <path d="M 42 30 C 33 30, 27 38, 27 49 L 27 72 L 57 72 L 57 49 C 57 38, 51 30, 42 30 Z" fill="url(#mbTunnelGrad)" stroke="#9f1239" stroke-width="1.3" />

      ${letterInsideSvg}

      <path d="M 44 29.5 L 80 29.5 C 88 29.5, 94 34, 96.5 40 C 91 37, 85 35.5, 78 35.5 L 43 35.5 C 36 35.5, 31 39, 28 44 C 28.5 35, 35 29.5, 44 29.5 Z" fill="url(#mbSnowCapGrad)" opacity="0.92" />

      ${flagSvg}
    </svg>
  `;
}

function renderAdventMailbox() {
  const layer = document.getElementById("adventMailboxLayer");
  if (!layer) return;

  const hasLetter = isLetterSealedInStorage();
  const prevState = layer.dataset.hasLetter;

  if (!layer.dataset.built || prevState !== (hasLetter ? "1" : "0")) {
    layer.dataset.built = "1";
    layer.dataset.hasLetter = hasLetter ? "1" : "0";
    layer.innerHTML = buildMailboxSVG(hasLetter);
    layer.classList.toggle("has-letter", hasLetter);
    layer.setAttribute("aria-label", hasLetter ? "Почтовый ящик с запечатанным письмом" : "Пустой почтовый ящик");
  }

  layer.setAttribute("aria-hidden", "false");
  requestAnimationFrame(() => {
    layer.classList.add("is-visible");
  });
}

function buildSnowmanSVG(data) {
  const HATS = ["tophat", "santa", "bucket"];
  const SCARVES = ["#ef4444", "#3b82f6", "#10b981", "#f59e0b"];
  const NOSES = ["carrot", "button", "twig"];

  const hatType = HATS[(data.hatIdx || 0) % HATS.length];
  const scarfColor = SCARVES[(data.scarfIdx || 0) % SCARVES.length];
  const noseType = NOSES[(data.noseIdx || 0) % NOSES.length];
  const off = data.propsOffset || {
    hat: { dx: 0, dy: 0 },
    nose: { dx: 0, dy: 0 },
    eyes: { dx: 0, dy: 0 }
  };

  const cx = 140;
  const bottomY = 260;
  const r1 = 66;
  const r2 = 48;
  const r3 = 36;
  const y1 = bottomY - r1;
  const y2 = y1 - r1 - r2 + 12;
  const y3 = y2 - r2 - r3 + 10;

  const ex = (cx + (off.eyes?.dx || 0)).toFixed(1);
  const ey = (y3 - 10 + (off.eyes?.dy || 0)).toFixed(1);
  const nx = (cx + (off.nose?.dx || 0)).toFixed(1);
  const ny = (y3 + (off.nose?.dy || 0)).toFixed(1);
  const hx = (cx + (off.hat?.dx || 0)).toFixed(1);
  const hy = (y3 - r3 + 4 + (off.hat?.dy || 0)).toFixed(1);

  let noseSvg = `<polygon points="${nx},${Number(ny) - 5} ${Number(nx) + 34},${ny} ${nx},${Number(ny) + 5}" fill="#f97316" />`;
  if (noseType === "button") {
    noseSvg = `<circle cx="${nx}" cy="${ny}" r="6.5" fill="#ef4444" />`;
  } else if (noseType === "twig") {
    noseSvg = `<line x1="${nx}" y1="${ny}" x2="${Number(nx) + 24}" y2="${Number(ny) - 6}" stroke="#6b3e1b" stroke-width="4.5" stroke-linecap="round" />`;
  }

  let hatSvg = `
    <g transform="translate(${hx}, ${hy}) rotate(-4.5)">
      <ellipse cx="0" cy="0" rx="38" ry="7.5" fill="#0f172a" />
      <rect x="-23" y="-38" width="46" height="38" fill="#1e293b" />
      <rect x="-23" y="-11" width="46" height="8" fill="#ef4444" />
    </g>
  `;
  if (hatType === "santa") {
    hatSvg = `
      <g transform="translate(${hx}, ${hy})">
        <path d="M -30 0 C -20 -36, 10 -46, 36 -24 C 20 -16, 26 -3, 30 0 Z" fill="#dc2626" />
        <rect x="-33" y="-6" width="66" height="12" rx="6" fill="#ffffff" />
        <circle cx="38" cy="-22" r="8.5" fill="#ffffff" />
      </g>
    `;
  } else if (hatType === "bucket") {
    hatSvg = `
      <g transform="translate(${hx}, ${hy}) rotate(5.7)">
        <polygon points="-21,0 21,0 27,-36 -27,-36" fill="#64748b" />
        <path d="M -21.5 -18 A 22 22 0 0 0 21.5 -18" fill="none" stroke="#334155" stroke-width="3" />
      </g>
    `;
  }

  return `
    <svg viewBox="25 -68 230 336">
      <defs>
        <radialGradient id="advSmBall" cx="35%" cy="34%" r="65%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="70%" stop-color="#eef5fc" />
          <stop offset="100%" stop-color="#c4d8ee" />
        </radialGradient>
        <filter id="advSmDrop" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#040a18" flood-opacity="0.35" />
        </filter>
      </defs>

      <g stroke="#6b3e1b" stroke-width="7" stroke-linecap="round" fill="none">
        <path d="M ${cx - r2 + 6} ${y2 - 4} L ${cx - r2 - 58} ${y2 - 36}" />
        <path d="M ${cx - r2 - 36} ${y2 - 25} L ${cx - r2 - 52} ${y2 - 52}" />
        <path d="M ${cx + r2 - 6} ${y2 - 4} L ${cx + r2 + 58} ${y2 - 36}" />
        <path d="M ${cx + r2 + 36} ${y2 - 25} L ${cx + r2 + 52} ${y2 - 52}" />
      </g>

      <circle cx="${cx}" cy="${y1}" r="${r1}" fill="url(#advSmBall)" filter="url(#advSmDrop)" />
      <circle cx="${cx}" cy="${y2}" r="${r2}" fill="url(#advSmBall)" filter="url(#advSmDrop)" />

      <circle cx="${cx}" cy="${y2 - 16}" r="4.5" fill="#1e293b" />
      <circle cx="${cx}" cy="${y2 + 2}" r="4.5" fill="#1e293b" />
      <circle cx="${cx}" cy="${y2 + 20}" r="4.5" fill="#1e293b" />

      <path d="M ${cx - 34} ${y3 + r3 - 4} Q ${cx} ${y3 + r3 + 10} ${cx + 34} ${y3 + r3 - 4}" fill="none" stroke="${scarfColor}" stroke-width="15" stroke-linecap="round" />
      <polygon points="${cx + 16},${y3 + r3 - 2} ${cx + 26},${y3 + r3 + 48} ${cx + 42},${y3 + r3 + 42} ${cx + 30},${y3 + r3 - 4}" fill="${scarfColor}" />

      <circle cx="${cx}" cy="${y3}" r="${r3}" fill="url(#advSmBall)" filter="url(#advSmDrop)" />

      <circle cx="${Number(ex) - 12}" cy="${ey}" r="4.2" fill="#0f172a" />
      <circle cx="${Number(ex) + 12}" cy="${ey}" r="4.2" fill="#0f172a" />
      <circle cx="${Number(ex) - 13}" cy="${y3 + 13.2}" r="2.3" fill="#0f172a" />
      <circle cx="${Number(ex) - 6.5}" cy="${y3 + 14.6}" r="2.3" fill="#0f172a" />
      <circle cx="${ex}" cy="${y3 + 16}" r="2.3" fill="#0f172a" />
      <circle cx="${Number(ex) + 6.5}" cy="${y3 + 14.6}" r="2.3" fill="#0f172a" />
      <circle cx="${Number(ex) + 13}" cy="${y3 + 13.2}" r="2.3" fill="#0f172a" />

      ${noseSvg}
      ${hatSvg}
    </svg>
  `;
}

function renderAdventSnowman() {
  const layer = document.getElementById("adventSnowmanLayer");
  if (!layer) return;

  const snowmanData = loadSnowmanState();
  if (!snowmanData) {
    layer.innerHTML = "";
    layer.classList.remove("is-visible");
    return;
  }

  layer.innerHTML = buildSnowmanSVG(snowmanData);
  requestAnimationFrame(() => {
    layer.classList.add("is-visible");
  });
}

function buildTinselOrnamentSVG(orn, idx) {
  const pos = (window.ADVENT_DAY_12_2 && window.ADVENT_DAY_12_2.POSITION) || {
    ball:   { x: 0, y: -17 },
    bow:    { x: 0, y: 0 },
    holder: { x: 0, y: 0 },
    charm:  { x: 0, y: -157 }
  };

  const color = orn.color || "#c83e50";
  const ribbonColor = orn.ribbon === "red" ? "#c94b55" : "#e8c477";
  const showRibbon = orn.ribbon !== "none";
  const showCharm = orn.charm && orn.charm !== "none";
  const showGlitter = Boolean(orn.glitter);
  const placed = Array.isArray(orn.placed) ? orn.placed : [];

  const stampMarkup = {
    snow: `<g fill="none" stroke="#fff1c8" stroke-width="2.2" stroke-linecap="round"><path d="M0-10V10M-8.7-5 8.7 5M8.7-5-8.7 5M0-10l-3 3m3-3 3 3M0 10l-3-3m3 3 3-3"/></g>`,
    star: `<path d="m0-11 3.2 7 7.8.8-5.8 5 1.7 7.6L0 5.5-6.9 9.4-5.2 1.8-11-3.2l7.8-.8z" fill="#fff0bd" stroke="#fff8df" stroke-width=".8"/>`,
    dot: `<circle r="4.2" fill="#fff0bd" stroke="#fff8df" stroke-width="1"/>`,
    heart: `<path d="M0 9C-12 1-10-8-4-8-1-8 0-5 0-5s1-3 4-3c6 0 8 9-4 17z" fill="#f3a5a9" stroke="#ffe0df" stroke-width="1"/>`
  };

  let charmInner = "";
  if (showCharm) {
    if (orn.charm === "bell") {
      charmInner = `<path d="M98 197q0-22 12-22t12 22l6 7H92z" fill="#e9c66e" stroke="#fff0c2" stroke-width="2"/><circle cx="110" cy="208" r="3" fill="#fff0c2"/>`;
    } else if (orn.charm === "heart") {
      charmInner = `<path d="M110 207c-25-16-14-34-3-28l3 4 3-4c11-6 22 12-3 28z" fill="#df6574" stroke="#ffe0df" stroke-width="1.5"/>`;
    } else {
      charmInner = `<path d="m110 185 5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#f5d58b" stroke="#fff0c2" stroke-width="1.5"/>`;
    }
  }

  const shine = showGlitter
    ? `<g fill="#fff6d8" opacity=".9"><circle cx="75" cy="105" r="2"/><circle cx="145" cy="115" r="1.8"/><circle cx="91" cy="157" r="1.5"/><circle cx="132" cy="75" r="1.5"/><path d="m151 93 2 4 4 2-4 2-2 4-2-4-4-2 4-2z"/></g>`
    : "";

  const ribbon = showRibbon
    ? `<g transform="translate(${pos.bow.x} ${pos.bow.y})"><path d="M87 35q-25-20-29 1 12 16 52 7 40 9 52-7-4-21-29-1l-23 11z" fill="${ribbonColor}" stroke="#fff0c2" stroke-width="2"/><circle cx="110" cy="43" r="7" fill="#f7df9d" stroke="#fff0c2" stroke-width="1.5"/></g>`
    : "";

  const gradId = `tinselOrnGlass_${idx}`;
  const clipId = `tinselOrnClip_${idx}`;
  const metalId = `tinselOrnMetal_${idx}`;

  return `
    <svg viewBox="38 14 144 212" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="${gradId}" cx="30%" cy="22%" r="78%">
          <stop offset="0" stop-color="#fff" stop-opacity=".62"/>
          <stop offset=".28" stop-color="${color}"/>
          <stop offset="1" stop-color="#111827" stop-opacity=".38"/>
        </radialGradient>
        <clipPath id="${clipId}">
          <circle cx="${110 + pos.ball.x}" cy="${130 + pos.ball.y}" r="66"/>
        </clipPath>
        <linearGradient id="${metalId}" x2="1" y2="1">
          <stop offset="0" stop-color="#fff1bd"/>
          <stop offset=".5" stop-color="#b58a43"/>
          <stop offset="1" stop-color="#fff0c2"/>
        </linearGradient>
      </defs>
      <g transform="translate(${pos.holder.x} ${pos.holder.y})">
        <path d="M110 14v11" stroke="#e8d39e" stroke-width="4" stroke-linecap="round"/>
        <path d="M96 24h28l-3 19H99z" fill="url(#${metalId})" stroke="#fff0c2" stroke-width="1.5"/>
        <path d="M103 25v-7q7-8 14 0v7" fill="none" stroke="#f6dfaa" stroke-width="3"/>
      </g>
      <g transform="translate(${pos.ball.x} ${pos.ball.y})">
        <circle cx="110" cy="130" r="68" fill="url(#${gradId})" stroke="#f4dda9" stroke-width="2.5"/>
        <g clip-path="url(#${clipId})">
          ${placed.map(item => `<g transform="translate(${item.x} ${item.y}) scale(${item.scale || 1})">${stampMarkup[item.type] || stampMarkup.snow}</g>`).join("")}
          ${shine}
          <path d="M60 91q24-34 51-31" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="7" stroke-linecap="round"/>
        </g>
      </g>
      ${ribbon}
      <g transform="translate(${pos.charm.x} ${pos.charm.y})">
        ${charmInner}
      </g>
    </svg>
  `;
}

function evalCubicOnTinsel(points, totalWidth, targetX) {
  const segments = [];
  const first = points[0];
  const sStart = { x: 0, y: 86 };
  segments.push({
    p0: sStart,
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
  const eEnd = { x: totalWidth, y: 65 };
  const tailMidX = (last.x + eEnd.x) * 0.5;
  segments.push({
    p0: { x: last.x, y: last.y },
    p1: { x: tailMidX, y: last.y },
    p2: { x: tailMidX, y: eEnd.y },
    p3: { x: eEnd.x, y: eEnd.y }
  });

  for (const s of segments) {
    const minX = Math.min(s.p0.x, s.p3.x);
    const maxX = Math.max(s.p0.x, s.p3.x);
    if (targetX >= minX && targetX <= maxX) {
      let lo = 0, hi = 1;
      for (let iter = 0; iter < 16; iter++) {
        const mid = (lo + hi) * 0.5;
        const mt = 1 - mid;
        const x = mt * mt * mt * s.p0.x + 3 * mt * mt * mid * s.p1.x + 3 * mt * mid * mid * s.p2.x + mid * mid * mid * s.p3.x;
        if ((s.p3.x >= s.p0.x && x < targetX) || (s.p3.x < s.p0.x && x > targetX)) {
          lo = mid;
        } else {
          hi = mid;
        }
      }
      const t = (lo + hi) * 0.5;
      const mt = 1 - t;
      const y = mt * mt * mt * s.p0.y + 3 * mt * mt * t * s.p1.y + 3 * mt * t * t * s.p2.y + t * t * t * s.p3.y;
      return y;
    }
  }
  return first.y;
}

function renderTinselOrnaments() {
  carousel.querySelectorAll(".tinsel-ornament").forEach((el) => el.remove());
  generatedOrnaments = [];

  const ornamentData = loadOrnamentState();
  if (!ornamentData || generatedColumns.length < 2) return;

  const totalWidth = carousel.scrollWidth;
  const points = generatedColumns.map((item) => ({
    x: item.el.offsetLeft + item.el.offsetWidth / 2,
    y: item.y,
  }));

  const gapCount = Math.min(TOTAL_DAYS - 1, generatedColumns.length - 1);
  for (let i = 0; i < gapCount; i++) {
    const leftCol = generatedColumns[i].el;
    const rightCol = generatedColumns[i + 1].el;
    const gapX = (leftCol.offsetLeft + leftCol.offsetWidth + rightCol.offsetLeft) / 2;
    const tinselY = evalCubicOnTinsel(points, totalWidth, gapX);
    const threadH = 12 + (i % 3) * 4;
    const baseTilt = BASE_TILTS[(i + 2) % BASE_TILTS.length] * 1.4;

    const ornEl = document.createElement("div");
    ornEl.className = "tinsel-ornament";
    ornEl.style.left = `${gapX}px`;
    ornEl.style.top = `${tinselY}px`;
    ornEl.style.setProperty("--orn-thread-h", `${threadH}px`);
    ornEl.style.setProperty("--base-tilt", `${baseTilt}deg`);
    ornEl.innerHTML = `
      <span class="tinsel-ornament-thread"></span>
      <span class="tinsel-ornament-body">${buildTinselOrnamentSVG(ornamentData, i)}</span>
    `;

    carousel.appendChild(ornEl);
    generatedOrnaments.push(ornEl);
  }
}

function syncCreations(forceRocketNow = false) {
  renderAdventSnowman();
  renderTinselOrnaments();
  renderAdventRadioColumn();
  renderAdventMailbox();
  renderTimerRocket(forceRocketNow);
  if (isHolidayWaveUnlocked() && !fieldRadioMuted && !day13RadioDucked) {
    startFieldRadioPlayback({ smoothFade: true });
  }
}

window.addEventListener("advent:creation-saved", () => syncCreations(true));
window.addEventListener("rocket:saved", () => syncCreations(true));
window.addEventListener("day16:saved", () => syncCreations(true));
window.addEventListener("letter:sealed", () => renderAdventMailbox());
window.addEventListener("advent:letter-sealed", () => renderAdventMailbox());
window.addEventListener("storage", (e) => {
  if (
    e.key === SNOWMAN_STORAGE_KEY ||
    e.key === ORNAMENT_STORAGE_KEY ||
    e.key === RADIO_STORAGE_KEY ||
    e.key === POLAROID_14_FALLBACK_KEY ||
    e.key === ROCKET_16_COMPLETED_KEY ||
    e.key === ROCKET_16_STORAGE_KEY ||
    e.key === MAILBOX_SEALED_OVERRIDE_KEY
  ) {
    syncCreations(true);
  } else if (e.key && /letter|mail|envelope|seal/i.test(e.key)) {
    renderAdventMailbox();
  }
});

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

function getSlotSuffix(slot) {
  return slot === 1 ? "" : `_${slot}`;
}
function getSlotVarName(dayNumber, slot) {
  return `ADVENT_DAY_${dayNumber}${getSlotSuffix(slot)}`;
}
function getSlotFileSuffix(dayNumber, slot) {
  return `${dayNumber}${getSlotSuffix(slot)}`;
}
function getSlotStorageKey(dayNumber, slot) {
  return slot === 1 ? dayNumber : `${dayNumber}_${slot}`;
}
function getSlotCardClass(slot) {
  if (slot === 1) return "";
  return ` advent-card--secondary advent-card--slot-${slot}`;
}

function loadDayScript(dayNumber, slot, callback) {
  const fileSuffix = getSlotFileSuffix(dayNumber, slot);
  const varName = getSlotVarName(dayNumber, slot);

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

function openModalNow(dayNumber, data) {
  clearDay13OpenTimer();
  const isDay13 = Number(dayNumber) === 13;
  setDay13RadioDucking(isDay13, { smoothFade: true });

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

function openModal(dayNumber, data, options = {}) {
  const { delayMs = 0 } = options;
  clearDay13OpenTimer();

  const isDay13 = Number(dayNumber) === 13;
  if (isDay13) {
    setDay13RadioDucking(true, { smoothFade: true });
  }

  if (delayMs > 0) {
    day13OpenTimer = setTimeout(() => {
      day13OpenTimer = null;
      openModalNow(dayNumber, data);
    }, delayMs);
    return;
  }

  openModalNow(dayNumber, data);
}

function closeModal() {
  clearDay13OpenTimer();
  modal.classList.remove("is-open");
  modalContent.innerHTML = "";
  setDay13RadioDucking(false, { smoothFade: true });
  renderAdventMailbox();
  renderTimerRocket(true);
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

  const storageKey = getSlotStorageKey(dayNumber, slot);
  const unwrappedSet = getUnwrappedSet();
  const isAlreadyUnwrapped = unwrappedSet.has(storageKey);
  const giftTheme = (dayNumber + slot) % 2 === 0 ? "gift-red" : "gift-green";
  const isDay13 = Number(dayNumber) === 13;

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

      if (isDay13) {
        setDay13RadioDucking(true, { smoothFade: true });
      }

      wrapEl.classList.add("is-opening");
      card.classList.add("is-unwrapped");
      card.classList.remove("has-gift");
      saveUnwrappedKey(storageKey);

      setTimeout(() => {
        wrapEl.remove();
        contentEl.onclick = () => openModal(dayNumber, data, {
          delayMs: isDay13 ? DAY13_OPEN_DELAY_MS : 0
        });
        openModal(dayNumber, data, {
          delayMs: isDay13 ? DAY13_OPEN_DELAY_MS : 0
        });
      }, 750);
    };
  } else {
    contentEl.onclick = () => openModal(dayNumber, data, {
      delayMs: isDay13 ? DAY13_OPEN_DELAY_MS : 0
    });
  }
}

function createCardElement(dayNumber, slot, unlocked, showDate) {
  const card = document.createElement("div");
  card.className = "advent-card" + getSlotCardClass(slot);
  card.dataset.day = dayNumber;
  card.dataset.slot = slot;

  card.innerHTML = `
    ${showDate ? `<div class="advent-card-date">${dayNumber} декабря</div>` : ""}
    <div class="advent-card-content"></div>
  `;

  const varName = getSlotVarName(dayNumber, slot);
  const cached = window[varName];
  renderCardInner(card, dayNumber, slot, unlocked, cached);

  if (unlocked && !cached) {
    loadDayScript(dayNumber, slot, (data) => {
      renderCardInner(card, dayNumber, slot, true, data);
    });
  }

  return card;
}

function buildTinselSVG(points, totalWidth, svgHeight, options = {}) {
  const {
    startPt = null,
    endPt = null,
    seedValue = 202712
  } = options;

  const segments = [];
  const first = points[0];
  const sStart = startPt || { x: 0, y: 86 };
  segments.push({
    p0: sStart,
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

  const buckets = needlePalette.map(() => []);
  const sparkles = [];
  const STEP_PX = 4.2;

  for (let sIdx = 0; sIdx < segments.length; sIdx++) {
    const seg = segments[sIdx];
    const approxLen = Math.hypot(seg.p3.x - seg.p0.x, seg.p3.y - seg.p0.y) * 1.15;
    const steps = Math.max(10, Math.ceil(approxLen / STEP_PX));

    for (let k = 0; k <= steps; k++) {
      const t = k / steps;
      const pt = cubicPt(seg, t);
      const tan = cubicTangent(seg, t);
      const tLen = Math.hypot(tan.x, tan.y) || 1;
      const tx = tan.x / tLen;
      const ty = tan.y / tLen;
      const nx = -ty;
      const ny = tx;

      for (let b = 0; b < 3; b++) {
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
      <g>
        <path d="${pathD}" stroke="rgba(143, 211, 255, 0.22)" stroke-width="14" stroke-linecap="round" fill="none" />
        ${needlesSvg}
        <path d="${pathD}" stroke="#12472e" stroke-width="3.6" stroke-linecap="round" fill="none" />
        <path d="${pathD}" stroke="rgba(226, 241, 255, 0.75)" stroke-width="1.4" stroke-dasharray="5 4" stroke-linecap="round" fill="none" />
        ${sparkles.join("")}
      </g>
    </svg>
  `;
}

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
    seedValue: 12312026
  });
}

function generateCards() {
  carousel.innerHTML = "";
  generatedColumns = [];
  generatedOrnaments = [];

  const now = new Date();
  let daysPassed = 0;
  if (now >= ADVENT_START_DATE) {
    const diffMs = now - ADVENT_START_DATE;
    daysPassed = Math.floor(diffMs / (1000 * 60 * 60 * 24)) + 1;
  }

  for (let i = 0; i < TOTAL_DAYS; i++) {
    const dayNumber = 9 + i;
    const cardCount = getCardCount(dayNumber);
    const isMulti = cardCount > 1;
    const waveSource = isMulti ? WAVE_PATTERN_DOUBLE : WAVE_PATTERN;
    const lineY = waveSource[i % waveSource.length];
    const threadHeight = THREAD_LENGTH;
    const baseTilt = BASE_TILTS[i % BASE_TILTS.length];
    const unlocked = daysPassed > i;

    const col = document.createElement("div");
    col.className = "advent-column"
      + (isMulti ? " advent-column--double" : "")
      + ` advent-column--cards-${cardCount}`;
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

    for (let s = 2; s <= cardCount; s++) {
      const linkThread = document.createElement("div");
      linkThread.className = "advent-pair-thread";
      col.appendChild(linkThread);

      const cardEl = createCardElement(dayNumber, s, unlocked, false);
      col.appendChild(cardEl);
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

  syncCreations();
}

let lastScrollLeft = carousel.scrollLeft;
let smoothAngle = 0;
let lastAppliedAngle = 0;
let swingRafId = null;

function stepSwing() {
  if (document.hidden || !pages.classList.contains("is-open")) {
    swingRafId = null;
    return;
  }

  const currentScroll = carousel.scrollLeft;
  const velocity = currentScroll - lastScrollLeft;
  lastScrollLeft = currentScroll;

  const targetAngle = Math.max(-9, Math.min(9, velocity * 0.25));
  smoothAngle += (targetAngle - smoothAngle) * 0.16;

  if (Math.abs(smoothAngle - lastAppliedAngle) > 0.03) {
    lastAppliedAngle = smoothAngle;
    for (let i = 0; i < generatedColumns.length; i++) {
      const factor = 1 + (i % 3) * 0.08;
      generatedColumns[i].el.style.setProperty("--swing", `${(smoothAngle * factor).toFixed(2)}deg`);
    }
    for (let j = 0; j < generatedOrnaments.length; j++) {
      const factor = 1.15 + (j % 3) * 0.1;
      generatedOrnaments[j].style.setProperty("--swing", `${(smoothAngle * factor).toFixed(2)}deg`);
    }
  } else if (smoothAngle !== 0 && Math.abs(smoothAngle) <= 0.03) {
    smoothAngle = 0;
    lastAppliedAngle = 0;
    for (let i = 0; i < generatedColumns.length; i++) {
      generatedColumns[i].el.style.setProperty("--swing", "0deg");
    }
    for (let j = 0; j < generatedOrnaments.length; j++) {
      generatedOrnaments[j].style.setProperty("--swing", "0deg");
    }
  }

  swingRafId = requestAnimationFrame(stepSwing);
}

function startSwingLoop() {
  if (swingRafId === null && !document.hidden && pages.classList.contains("is-open")) {
    lastScrollLeft = carousel.scrollLeft;
    swingRafId = requestAnimationFrame(stepSwing);
  }
}

function scrollToToday() {
  const now = new Date();
  let indexToScroll = 0;

  if (now >= ADVENT_START_DATE) {
    const diffMs = now - ADVENT_START_DATE;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    indexToScroll = Math.min(diffDays, TOTAL_DAYS - 1);
  }

  const cols = carousel.querySelectorAll(".advent-column");
  if (cols[indexToScroll]) {
    const colLeft = cols[indexToScroll].offsetLeft;
    const colWidth = cols[indexToScroll].offsetWidth;
    const scrollPos = colLeft - carousel.clientWidth / 2 + colWidth / 2;
    carousel.scrollLeft = scrollPos;
    lastScrollLeft = scrollPos;
  }
}

renderTimerFrameTinsel();
generateCards();

if (isHolidayWaveUnlocked()) {
  startFieldRadioPlayback({ smoothFade: true });
}

const pagesObserver = new MutationObserver(() => {
  if (pages.classList.contains("is-open")) {
    startSwingLoop();
  }
});
pagesObserver.observe(pages, { attributes: true, attributeFilter: ["class"] });

document.addEventListener("visibilitychange", () => {
  if (!document.hidden && pages.classList.contains("is-open")) {
    startSwingLoop();
  }
});

let lastWidth = window.innerWidth;
window.addEventListener("resize", () => {
  renderTimerFrameTinsel();
  const rocketLayer = document.getElementById("timerRocketLayer");
  if (rocketLayer && !isRocketLaunching) {
    applyIdleRocketAngle(rocketLayer);
  }
  if (window.innerWidth !== lastWidth) {
    lastWidth = window.innerWidth;
    generateCards();
  }
});

if (pages.classList.contains("is-open")) {
  setTimeout(scrollToToday, 100);
  startSwingLoop();
}