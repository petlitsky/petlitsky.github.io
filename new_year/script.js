const OPEN_DATE = new Date("2027-01-01T00:00:00");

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

function pad(n) {
  return String(n).padStart(2, "0");
}

function plural(n, one, few, many) {
  const mod10 = n % 10;
  const mod100 = n % 100;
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
  const t = setInterval(() => {
    if (updateTimer()) clearInterval(t);
  }, 1000);
}

// ==== Переключение страниц ====
const pages = document.getElementById("pages");
const timerPage = document.querySelector(".page-timer");
const adventPage = document.querySelector(".page-advent");
const adventScroll = document.querySelector(".advent-scroll");
const hint = document.getElementById("swipeHint");

function openPages() {
  pages.classList.add("is-open");
  adventScroll.scrollTop = 0;
}

function closePages() {
  pages.classList.remove("is-open");
}

hint.addEventListener("click", openPages);

const SWIPE_THRESHOLD = 60;

// Открытие: свайп ВВЕРХ на странице таймера
let timerStartY = null;
timerPage.addEventListener("touchstart", (e) => {
  timerStartY = e.touches[0].clientY;
}, { passive: true });
timerPage.addEventListener("touchend", (e) => {
  if (timerStartY === null) return;
  const delta = timerStartY - e.changedTouches[0].clientY;
  timerStartY = null;
  if (delta > SWIPE_THRESHOLD && !pages.classList.contains("is-open")) {
    openPages();
  }
}, { passive: true });

// Закрытие: свайп ВНИЗ на адвенте (только когда прокрутка в самом верху)
let adventStartY = null;
adventPage.addEventListener("touchstart", (e) => {
  adventStartY = e.touches[0].clientY;
}, { passive: true });
adventPage.addEventListener("touchend", (e) => {
  if (adventStartY === null) return;
  const delta = e.changedTouches[0].clientY - adventStartY;
  adventStartY = null;
  if (
    delta > SWIPE_THRESHOLD &&
    adventScroll.scrollTop <= 0 &&
    pages.classList.contains("is-open")
  ) {
    closePages();
  }
}, { passive: true });