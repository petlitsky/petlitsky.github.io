const memoryStorage = new Map();

function safeGetStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch (_) {
    return memoryStorage.has(key) ? memoryStorage.get(key) : null;
  }
}

function safeSetStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch (_) {
    memoryStorage.set(key, String(value));
  }
}

function safeRemoveStorage(key) {
  try {
    window.localStorage.removeItem(key);
  } catch (_) {
    memoryStorage.delete(key);
  }
}

function safeRemoveSessionStorage(key) {
  try {
    window.sessionStorage.removeItem(key);
  } catch (_) {}
}


// --- РЕЖИМ ТЕХНИЧЕСКИХ РАБОТ И АДМИН-ДОСТУП ---
const MAINTENANCE_MODE = false;
const EXPECTED_HASH = "6704761b3cbf8260c556c3e41399ab8bcdf0b51a98935efc0405bd9ca098de87";
const ADMIN_MAINTENANCE_BYPASS_KEY = "script_admin_maintenance_auth_v1";

async function sha256(str) {
  const data = new TextEncoder().encode(String(str));
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function hasAdminLinkParam() {
  const params = new URLSearchParams(window.location.search);
  const hash = (window.location.hash || "").toLowerCase();
  return params.has("admin") || params.get("role") === "admin" || hash.includes("admin");
}

function showMaintenanceWindow() {
  const timerPanelEl = document.getElementById("timer-panel");
  const inviteFormEl = document.getElementById("invite-form");
  const messageEl = document.getElementById("message");
  const tinselEl = document.getElementById("timerTinsel");

  if (timerPanelEl) timerPanelEl.hidden = true;
  if (inviteFormEl) inviteFormEl.hidden = true;
  if (messageEl) messageEl.textContent = "";
  if (tinselEl) tinselEl.innerHTML = "";

  if (document.getElementById("maintenance-modal")) return;

  const overlay = document.createElement("div");
  overlay.id = "maintenance-modal";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.style.cssText = [
    "position:fixed",
    "inset:0",
    "z-index:9999",
    "display:flex",
    "align-items:center",
    "justify-content:center",
    "padding:20px",
    "background:rgba(3,8,22,0.86)",
    "backdrop-filter:blur(10px)"
  ].join(";");

  const box = document.createElement("div");
  box.style.cssText = [
    "width:100%",
    "max-width:520px",
    "padding:34px 28px",
    "border-radius:22px",
    "text-align:center",
    "color:#eef4ff",
    "background:linear-gradient(165deg,rgba(16,33,74,0.98),rgba(6,13,34,0.99))",
    "border:1px solid rgba(255,217,122,0.42)",
    "box-shadow:0 24px 70px rgba(0,0,0,0.75)"
  ].join(";");

  const title = document.createElement("h2");
  title.textContent = "Ведутся технические работы, ожидайте.";
  title.style.cssText = "margin:0;font-size:clamp(1.25rem,3.6vw,1.7rem);font-weight:800;line-height:1.35;";

  box.appendChild(title);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
}

async function resolveMaintenanceAccess() {
  if (!MAINTENANCE_MODE) {
    safeRemoveStorage(ADMIN_MAINTENANCE_BYPASS_KEY);
    return true;
  }

  if (safeGetStorage(ADMIN_MAINTENANCE_BYPASS_KEY) === "true") {
    return true;
  }

  if (hasAdminLinkParam()) {
    const password = window.prompt("Введите пароль администратора:");
    if (password !== null) {
      try {
        const hash = await sha256(password);
        if (hash === EXPECTED_HASH) {
          safeSetStorage(ADMIN_MAINTENANCE_BYPASS_KEY, "true");
          return true;
        }
        window.alert("Неверный пароль администратора.");
      } catch (_) {
        window.alert("Не удалось проверить пароль.");
      }
    }
  }

  showMaintenanceWindow();
  return false;
}

// --- ПРОВЕРКА АВТОРИЗАЦИИ ---
if (!MAINTENANCE_MODE && safeGetStorage("invite_auth") === "true") {
  window.location.replace("greeting.html");
}

// Полночь 1 января 2027 года (UTC+3 / Москва)
const UNLOCK_AT_MS = Date.parse("2027-01-01T00:00:00+03:00");

const TIME_ENDPOINTS = [
  {
    url: "https://time.now/developer/api/timezone/Europe/Minsk",
    parse: (data) => Date.parse(data.datetime),
  },
];

const INVITES = {
  "3b9f2107b03f4a5a883d65beec2ba2f97f82e7675e94488c553eb5b3f415842e": "4d076dd11a34e007fb12241cc86f1f23a59ac27e05eb339be39048649916816f",
  "02a7bb0800e8f5f081df92049d61c49e3d6bc438d798035653253cf14176f23d": "b7f951a445138ecabbebcf013f10a39504c4ea462f45e1c5c19064d62016d9a8",
  "4960bdb888fa12b548ebb2845fa5251d7dc5935033886858675e34a9a3b07819": "84a993b63d2ef50c08b27109c9da3bb0482bf449802c1ed1c28dd9732f764780",
  "166cec8c95c8a69d03b7dd05e12a69ee0df594e1c476cd8d1ce651c6b4a24e3e": "17c173d3d4e5d17d354e6959604e336abace004093620d564438e6a0b66be545",
  "15664e2a89792eb6f66da1646825463e1e7347691380819250d06335384a6752": "b670a7af2baff251318eb079747a9afc3ccff994836622ca8f6d02cd1411af90",
  "d5d3931b335d6b8a8bff6743514834332d6d8e7a3aa1df712c9eeea97c1a2a28": "aa090b5e9989390a507c1afbb0062410b95e9bba094e1ea0c33ea9dd17e6a333",
  "10a4037f8b328c42e632bd88aa18e9e6685086d2cd75f585b481f3a02f899d8c": "2ed349b31ac8fcc39660f056ff83e2f6e5e90d4c982d8029cb3865e71106a287",
  "c943011564332229c2500dcec3b9bc988db783db9d700a7a5e8904f86d5b5d8d": "1496ab344e6ab3f901d3ef4c9cf7761af3a92ef97dd94ee910c7bc851ba06118",
  "29c4cf2fffb85919159e2ff1d6f74b49fc832bad887f91d069c3b52d5f4f225e": "81ea7a766c9d04babe4176cad1c33bf24d1ed98868253bfdf5ea22ef926de1a0",
  "012786cf082980cdbf8563aff5dc71febd0f92eb6837fea83808d6c70825b5da": "70450a4c046f17d602fe61fb547b86f5da3d61c75ea816c89a3345f8b9247d8d",
};

const USER_PROFILES = [
  { name: "Прохор", gender: "m", usHash: "3b9f2107b03f4a5a883d65beec2ba2f97f82e7675e94488c553eb5b3f415842e", codeHash: "4d076dd11a34e007fb12241cc86f1f23a59ac27e05eb339be39048649916816f" },
  { name: "Андрюша", gender: "m", usHash: "02a7bb0800e8f5f081df92049d61c49e3d6bc438d798035653253cf14176f23d", codeHash: "b7f951a445138ecabbebcf013f10a39504c4ea462f45e1c5c19064d62016d9a8" },
  { name: "Саня", gender: "m", usHash: "4960bdb888fa12b548ebb2845fa5251d7dc5935033886858675e34a9a3b07819", codeHash: "84a993b63d2ef50c08b27109c9da3bb0482bf449802c1ed1c28dd9732f764780" },
  { name: "Денис", gender: "m", usHash: "166cec8c95c8a69d03b7dd05e12a69ee0df594e1c476cd8d1ce651c6b4a24e3e", codeHash: "17c173d3d4e5d17d354e6959604e336abace004093620d564438e6a0b66be545" },
  { name: "Ильюша", gender: "m", usHash: "15664e2a89792eb6f66da1646825463e1e7347691380819250d06335384a6752", codeHash: "b670a7af2baff251318eb079747a9afc3ccff994836622ca8f6d02cd1411af90" },
  { name: "Никуша", gender: "f", usHash: "d5d3931b335d6b8a8bff6743514834332d6d8e7a3aa1df712c9eeea97c1a2a28", codeHash: "aa090b5e9989390a507c1afbb0062410b95e9bba094e1ea0c33ea9dd17e6a333" },
  { name: "Сава", gender: "m", usHash: "10a4037f8b328c42e632bd88aa18e9e6685086d2cd75f585b481f3a02f899d8c", codeHash: "2ed349b31ac8fcc39660f056ff83e2f6e5e90d4c982d8029cb3865e71106a287" },
  { name: "Сашенька", gender: "f", usHash: "c943011564332229c2500dcec3b9bc988db783db9d700a7a5e8904f86d5b5d8d", codeHash: "1496ab344e6ab3f901d3ef4c9cf7761af3a92ef97dd94ee910c7bc851ba06118" },
  { name: "Димка", gender: "m", usHash: "29c4cf2fffb85919159e2ff1d6f74b49fc832bad887f91d069c3b52d5f4f225e", codeHash: "81ea7a766c9d04babe4176cad1c33bf24d1ed98868253bfdf5ea22ef926de1a0" },
  { name: "Никита", gender: "m", usHash: "012786cf082980cdbf8563aff5dc71febd0f92eb6837fea83808d6c70825b5da", codeHash: "70450a4c046f17d602fe61fb547b86f5da3d61c75ea816c89a3345f8b9247d8d" },
];

const INVITE_USER_HASH_KEY = "invite_user_hash";
const INVITE_CODE_HASH_KEY = "invite_code_hash";
const INVITE_USER_PROFILE_KEY = "invite_user_profile";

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

const timerPanel = document.getElementById("timer-panel");
const input = document.getElementById("code");
const inviteForm = document.getElementById("invite-form");
const message = document.getElementById("message");

const params = new URLSearchParams(window.location.search);
const rawUserParam = params.get("us");

let serverOffsetMs = 0;
let hasServerTime = false;
let urlUserHash = null;
let isInviteValid = false;
let isRedirecting = false;
let isChecking = false;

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

function getNowMs() {
  return Date.now() + serverOffsetMs;
}

async function fetchWithTimeout(url, timeoutMs = 4000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { cache: "no-store", signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

async function syncRealTime() {
  for (const endpoint of TIME_ENDPOINTS) {
    try {
      const data = await fetchWithTimeout(endpoint.url);
      const serverNowMs = endpoint.parse(data);
      if (Number.isFinite(serverNowMs)) {
        serverOffsetMs = serverNowMs - Date.now();
        hasServerTime = true;
        return true;
      }
    } catch (_) {}
  }
  return false;
}

async function resolveUserHash() {
  if (!rawUserParam || !rawUserParam.trim()) {
    urlUserHash = null;
    isInviteValid = false;
    return null;
  }
  const normalized = rawUserParam.trim();
  const lower = normalized.toLowerCase();
  urlUserHash = /^[0-9a-f]{64}$/.test(lower) && INVITES[lower] ? lower : await sha256(normalized);
  isInviteValid = Boolean(urlUserHash && INVITES[urlUserHash]);
  return urlUserHash;
}

function findProfileByHashes({ usHash, codeHash } = {}) {
  const normUs = typeof usHash === "string" ? usHash.trim().toLowerCase() : "";
  const normCode = typeof codeHash === "string" ? codeHash.trim().toLowerCase() : "";
  if (normUs) {
    const byUs = USER_PROFILES.find((p) => p.usHash === normUs);
    if (byUs) return byUs;
  }
  if (normCode) {
    const byCode = USER_PROFILES.find((p) => p.codeHash === normCode);
    if (byCode) return byCode;
  }
  return null;
}

function persistAuthProfile({ usHash, codeHash }) {
  const profile = findProfileByHashes({ usHash, codeHash });
  const resolvedUsHash = usHash || profile?.usHash || "";
  const resolvedCodeHash = codeHash || profile?.codeHash || "";

  if (resolvedUsHash) safeSetStorage(INVITE_USER_HASH_KEY, resolvedUsHash);
  if (resolvedCodeHash) safeSetStorage(INVITE_CODE_HASH_KEY, resolvedCodeHash);
  if (profile) {
    safeSetStorage(INVITE_USER_PROFILE_KEY, JSON.stringify({
      name: profile.name,
      gender: profile.gender,
      usHash: profile.usHash,
      codeHash: profile.codeHash,
    }));
  }
}

function showMessage(text, type = "") {
  message.textContent = text;
  message.classList.remove("error", "success");
  if (type) message.classList.add(type);
}

function redirectToGreeting(authMeta) {
  if (isRedirecting) return;
  isRedirecting = true;
  persistAuthProfile(authMeta || {});
  safeSetStorage("invite_auth", "true");
  safeRemoveSessionStorage("invite_legal_acknowledged_session");
  showMessage("Приглашение подтверждено. Открываем поздравление...", "success");
  const suffix = hasAdminLinkParam() ? "?admin=1" : "";
  window.location.replace(`greeting.html${suffix}`);
}

function updateLockState() {
  const diff = UNLOCK_AT_MS - getNowMs();

  if (diff <= 0) {
    setUnit(els.days, els.daysLabel, 0, ["день", "дня", "дней"]);
    setUnit(els.hours, els.hoursLabel, 0, ["час", "часа", "часов"]);
    setUnit(els.minutes, els.minutesLabel, 0, ["минута", "минуты", "минут"]);
    setUnit(els.seconds, els.secondsLabel, 0, ["секунда", "секунды", "секунд"]);
    if (timerPanel) timerPanel.hidden = true;
    return true;
  }

  if (timerPanel) timerPanel.hidden = false;

  const totalSec = Math.floor(diff / 1000);
  setUnit(els.days, els.daysLabel, Math.floor(totalSec / 86400), ["день", "дня", "дней"]);
  setUnit(els.hours, els.hoursLabel, Math.floor((totalSec % 86400) / 3600), ["час", "часа", "часов"]);
  setUnit(els.minutes, els.minutesLabel, Math.floor((totalSec % 3600) / 60), ["минута", "минуты", "минут"]);
  setUnit(els.seconds, els.secondsLabel, totalSec % 60, ["секунда", "секунды", "секунд"]);

  inviteForm.hidden = true;
  return false;
}

async function handleUnlockedState() {
  await resolveUserHash();

  if (rawUserParam) {
    if (isInviteValid) {
      inviteForm.hidden = true;
      redirectToGreeting({ usHash: urlUserHash, codeHash: INVITES[urlUserHash] });
      return true;
    }
    inviteForm.hidden = false;
    showMessage("Ссылка недействительна", "error");
    return false;
  }

  inviteForm.hidden = false;
  showMessage("");
  return false;
}

input.addEventListener("input", async () => {
  await syncRealTime();
  if (!updateLockState()) return;

  let value = input.value.toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (value.length > 4) value = `${value.slice(0, 4)}-${value.slice(4, 8)}`;
  input.value = value;

  if (isChecking) return;

  const cleanValue = value.replace(/-/g, "");
  if (cleanValue.length < 8) {
    showMessage("");
    return;
  }

  isChecking = true;
  showMessage("Проверяем...");

  const codeHash = await sha256(value);
  const matchedEntry = Object.entries(INVITES).find(([, h]) => h === codeHash);

  if (matchedEntry) {
    input.disabled = true;
    redirectToGreeting({ usHash: matchedEntry[0], codeHash: matchedEntry[1] });
  } else {
    showMessage("Код неверный, попробуйте ещё раз", "error");
  }

  isChecking = false;
});

function buildTinselSVG(points, totalWidth, svgHeight, startPt, endPt, seedValue) {
  const segments = [];
  const first = points[0];

  segments.push({
    p0: startPt,
    p1: { x: (startPt.x + first.x) * 0.5, y: startPt.y },
    p2: { x: (startPt.x + first.x) * 0.5, y: first.y },
    p3: { x: first.x, y: first.y },
  });

  for (let i = 0; i < points.length - 1; i++) {
    const curr = points[i];
    const next = points[i + 1];
    const midX = (curr.x + next.x) / 2;
    segments.push({
      p0: { x: curr.x, y: curr.y },
      p1: { x: midX, y: curr.y },
      p2: { x: midX, y: next.y },
      p3: { x: next.x, y: next.y },
    });
  }

  const last = points[points.length - 1];
  const tailMidX = (last.x + endPt.x) * 0.5;
  segments.push({
    p0: { x: last.x, y: last.y },
    p1: { x: tailMidX, y: last.y },
    p2: { x: tailMidX, y: endPt.y },
    p3: { x: endPt.x, y: endPt.y },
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
      y: mt2 * mt * s.p0.y + 3 * mt2 * t * s.p1.y + 3 * mt * t2 * s.p2.y + t2 * t * s.p3.y,
    };
  }

  function cubicTangent(s, t) {
    const mt = 1 - t;
    return {
      x: 3 * mt * mt * (s.p1.x - s.p0.x) + 6 * mt * t * (s.p2.x - s.p1.x) + 3 * t * t * (s.p3.x - s.p2.x),
      y: 3 * mt * mt * (s.p1.y - s.p0.y) + 6 * mt * t * (s.p2.y - s.p1.y) + 3 * t * t * (s.p3.y - s.p2.y),
    };
  }

  let seed = seedValue;
  function rand() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  const needlePalette = ["#1e7a50", "#289664", "#155e3d", "#34b378", "#8fd3ff", "#e2f1ff", "#f6c975"];
  const buckets = needlePalette.map(() => []);
  const sparkles = [];
  const stepPx = 4.2;

  for (const seg of segments) {
    const approxLen = Math.hypot(seg.p3.x - seg.p0.x, seg.p3.y - seg.p0.y) * 1.15;
    const steps = Math.max(10, Math.ceil(approxLen / stepPx));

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
        sparkles.push(
          `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="${sr}" fill="${isGold ? "#ffe599" : "#ffffff"}" opacity="${(0.6 + rand() * 0.35).toFixed(2)}" />`
        );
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
  const points = [
    { x: width * 0.14, y: 26 },
    { x: width * 0.34, y: 21 },
    { x: width * 0.50, y: 27 },
    { x: width * 0.66, y: 21 },
    { x: width * 0.86, y: 26 },
  ];

  container.innerHTML = buildTinselSVG(points, width, 54, { x: 4, y: 29 }, { x: width - 4, y: 29 }, 12312026);
}

renderTimerFrameTinsel();
window.addEventListener("resize", renderTimerFrameTinsel);

(async function init() {
  inviteForm.hidden = true;

  const hasMaintenanceAccess = await resolveMaintenanceAccess();
  if (!hasMaintenanceAccess) return;

  if (safeGetStorage("invite_auth") === "true") {
    const suffix = hasAdminLinkParam() ? "?admin=1" : "";
    window.location.replace(`greeting.html${suffix}`);
    return;
  }

  showMessage("Сверяем время...");

  await resolveUserHash();

  const synced = await syncRealTime();
  if (!synced) {
    showMessage("Не удалось сверить время с сервером, используется локальное время.", "error");
  }

  if (updateLockState()) {
    await handleUnlockedState();
    return;
  }

  if (hasServerTime) {
    showMessage(isInviteValid ? "Ссылка-приглашение найдена. Откроется в полночь." : "");
  }

  const tickId = setInterval(async () => {
    if (updateLockState()) {
      clearInterval(tickId);
      clearInterval(resyncId);
      await handleUnlockedState();
    }
  }, 1000);

  const resyncId = setInterval(async () => {
    await syncRealTime();
    if (updateLockState()) {
      clearInterval(tickId);
      clearInterval(resyncId);
      await handleUnlockedState();
    }
  }, 5 * 60 * 1000);
})();
