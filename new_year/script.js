const OPEN_DATE = new Date("2027-01-01T00:00:00");



(async function checkAccess() {
  const params = new URLSearchParams(location.search);
  const hasSecretLink = params.get("admin") === "1";

  // Хеш для пароля "3301" (SHA-256)
  const EXPECTED_HASH = "6704761b3cbf8260c556c3e41399ab8bcdf0b51a98935efc0405bd9ca098de87"; // ЗАМЕНИ НА НАСТОЯЩИЙ (см. ниже)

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
    //document.body.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;min-height:100vh;font-family:system-ui,sans-serif;font-size:2rem;color:#f0f4ff;background:#05070f;text-align:center;">Тех работы</div>';
  }
})();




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
  const delta = e.changedTouches[0].clientY - adventStartY;
  adventStartY = null;
  if (delta > SWIPE_THRESHOLD && pages.classList.contains("is-open")) closePages();
}, { passive: true });

// ==== Адвент Календарь ====
const ADVENT_START_DATE = new Date("2026-12-10T00:00:00");
const TOTAL_DAYS = 19;

const WAVE_PATTERN = new Array(55, 130, 75, 155, 45, 115, 145, 65);
const THREAD_LENGTHS = new Array(22, 30, 26, 34, 24, 28, 32, 22);
const BASE_TILTS = new Array(-2.5, 2, -1.5, 3, -2, 1.5, -3, 2.5);

let generatedCards = [];
const loadedDays = new Set();

const UNWRAPPED_STORAGE_KEY = "advent_unwrapped_days_2026";
function getUnwrappedSet() {
  try {
    const raw = localStorage.getItem(UNWRAPPED_STORAGE_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch (e) { return new Set(); }
}
function saveUnwrappedDay(dayNumber) {
  try {
    const set = getUnwrappedSet();
    set.add(dayNumber);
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

function loadDayScript(dayNumber, callback) {
  if (loadedDays.has(dayNumber)) {
    callback(window[`ADVENT_DAY_${dayNumber}`] || null);
    return;
  }
  const script = document.createElement("script");
  script.src = `days/day${dayNumber}.js`;
  script.onload = () => {
    loadedDays.add(dayNumber);
    callback(window[`ADVENT_DAY_${dayNumber}`] || null);
  };
  script.onerror = () => {
    console.warn(`Файл days/day${dayNumber}.js не найден`);
    loadedDays.add(dayNumber);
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

function renderCardInner(card, dayNumber, unlocked, data) {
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

  const isAlreadyUnwrapped = getUnwrappedSet().has(dayNumber);
  const giftTheme = dayNumber % 2 === 0 ? "gift-red" : "gift-green";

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
      saveUnwrappedDay(dayNumber);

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

function generateCards() {
  carousel.innerHTML = "";
  generatedCards = [];

  const now = new Date();
  let daysPassed = 0;
  if (now >= ADVENT_START_DATE) {
    const diffMs = now - ADVENT_START_DATE;
    daysPassed = Math.floor(diffMs / (1000 * 60 * 60 * 24)) + 1;
  }

  for (let i = 0; i < TOTAL_DAYS; i++) {
    const dayNumber = 10 + i;
    const lineY = WAVE_PATTERN[i % WAVE_PATTERN.length];
    const threadHeight = THREAD_LENGTHS[i % THREAD_LENGTHS.length];
    const baseTilt = BASE_TILTS[i % BASE_TILTS.length];
    const unlocked = daysPassed > i;

    const card = document.createElement("div");
    card.className = "advent-card";
    card.dataset.day = dayNumber;
    card.style.marginTop = `${lineY + threadHeight}px`;
    card.style.setProperty("--thread-h", `${threadHeight}px`);
    card.style.setProperty("--base-tilt", `${baseTilt}deg`);

    card.innerHTML = `
      <div class="advent-card-point"></div>
      <div class="advent-card-thread"></div>
      <div class="advent-card-date">${dayNumber} декабря</div>
      <div class="advent-card-content"></div>
    `;

    const cached = window[`ADVENT_DAY_${dayNumber}`];
    renderCardInner(card, dayNumber, unlocked, cached);

    if (unlocked && !cached) {
      loadDayScript(dayNumber, (data) => {
        renderCardInner(card, dayNumber, true, data);
      });
    }

    carousel.appendChild(card);
    generatedCards.push({ el: card, y: lineY });
  }

  const totalWidth = carousel.scrollWidth;
  const svgHeight = 200;
  const points = generatedCards.map((item) => ({
    x: item.el.offsetLeft + item.el.offsetWidth / 2,
    y: item.y,
  }));

  let pathD = `M 0 110 `;
  const first = points[0];
  pathD += `C ${first.x * 0.5} 110, ${first.x * 0.5} ${first.y}, ${first.x} ${first.y} `;

  for (let i = 0; i < points.length - 1; i++) {
    const curr = points[i];
    const next = points[i + 1];
    const midX = (curr.x + next.x) / 2;
    pathD += `C ${midX} ${curr.y}, ${midX} ${next.y}, ${next.x} ${next.y} `;
  }

  const last = points[points.length - 1];
  pathD += `C ${last.x + 80} ${last.y}, ${totalWidth - 80} 70, ${totalWidth} 70`;

  const lineContainer = document.createElement("div");
  lineContainer.className = "advent-line-bg";
  lineContainer.style.width = `${totalWidth}px`;
  lineContainer.style.height = `${svgHeight}px`;
  lineContainer.innerHTML = `<svg viewBox="0 0 ${totalWidth} ${svgHeight}" preserveAspectRatio="none"><path d="${pathD}" /></svg>`;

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
    for (let i = 0; i < generatedCards.length; i++) {
      const factor = 1 + (i % 3) * 0.08;
      generatedCards[i].el.style.setProperty("--swing", `${(smoothAngle * factor).toFixed(2)}deg`);
    }
  } else if (smoothAngle !== 0 && Math.abs(smoothAngle) <= 0.01) {
    smoothAngle = 0;
    lastAppliedAngle = 0;
    for (let i = 0; i < generatedCards.length; i++) {
      generatedCards[i].el.style.setProperty("--swing", "0deg");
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

  const cards = carousel.querySelectorAll(".advent-card");
  if (cards[indexToScroll]) {
    const cardLeft = cards[indexToScroll].offsetLeft;
    const cardWidth = cards[indexToScroll].offsetWidth;
    const scrollPos = cardLeft - carousel.clientWidth / 2 + cardWidth / 2;
    carousel.scrollTo({ left: scrollPos, behavior: "smooth" });
  }
}

generateCards();
requestAnimationFrame(animateSwing);

let lastWidth = window.innerWidth;
window.addEventListener("resize", () => {
  if (window.innerWidth !== lastWidth) {
    lastWidth = window.innerWidth;
    generateCards();
  }
});

if (pages.classList.contains("is-open")) {
  setTimeout(scrollToToday, 100);
}
