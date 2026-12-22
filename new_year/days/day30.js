window.ADVENT_DAY_30 = {
  text: "Золотой билет в 2027 год",
  icon: `
    <svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="d30IconGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fef08a" />
          <stop offset="45%" stop-color="#eab308" />
          <stop offset="100%" stop-color="#78350f" />
        </linearGradient>
      </defs>
      <rect x="8" y="28" width="76" height="40" rx="6" fill="url(#d30IconGold)" stroke="#fde68a" stroke-width="1.5" />
      <rect x="86" y="28" width="26" height="40" rx="6" fill="#92400e" stroke="#fde68a" stroke-width="1.3" stroke-dasharray="3 3" />
      <text x="46" y="54" text-anchor="middle" font-family="Georgia, serif" font-size="16" font-weight="900" fill="#2b1407">2027</text>
    </svg>
  `,

  renderModal: function (container) {
    container.innerHTML = `
      <style>
        .d30-wrap {
          position: relative;
          width: 100%;
          max-width: 456px;
          margin: 0 auto;
          border-radius: 22px;
          background: radial-gradient(circle at 50% 20%, #2a0d19 0%, #12070d 65%, #080306 100%);
          border: 1px solid rgba(251, 191, 36, 0.34);
          box-shadow: 0 26px 60px rgba(0, 0, 0, 0.92);
          user-select: none;
          -webkit-user-select: none;
          color: #fef3c7;
          overflow: hidden;
        }
        .d30-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 10px 16px 8px;
          background: linear-gradient(180deg, #281524 0%, #140b15 100%);
          border-bottom: 1px solid rgba(251, 191, 36, 0.14);
        }
        .d30-title {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 0.84rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #fde68a;
          white-space: nowrap;
        }
        .d30-badge {
          font-size: 0.74rem;
          color: #fde68a;
          background: rgba(159, 18, 57, 0.35);
          border: 1px solid rgba(251, 191, 36, 0.28);
          border-radius: 999px;
          padding: 3px 10px;
        }
        .d30-stage {
          position: relative;
          width: 100%;
          aspect-ratio: 456 / 436;
          touch-action: none;
          cursor: grab;
          overflow: hidden;
        }
        .d30-stage.locked {
          cursor: default;
        }
        .d30-stage:active:not(.locked) {
          cursor: grabbing;
        }
        .d30-canvas {
          width: 100%;
          height: 100%;
          display: block;
        }
        .d30-locked {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 24px;
          text-align: center;
          background: radial-gradient(circle at 50% 40%, rgba(59, 15, 34, 0.72) 0%, rgba(12, 5, 9, 0.94) 100%);
        }
        .d30-locked-title {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 1.15rem;
          letter-spacing: 0.04em;
          color: #fde68a;
          text-transform: lowercase;
        }
        .d30-locked-sub {
          font-size: 0.8rem;
          color: rgba(254, 243, 199, 0.75);
        }
        .d30-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 9px 14px;
          background: #100912;
          border-top: 1px solid rgba(251, 191, 36, 0.14);
        }
        .d30-btn {
          padding: 7px 14px;
          border-radius: 999px;
          border: 1px solid rgba(253, 224, 71, 0.34);
          background: linear-gradient(180deg, #4c1d2e 0%, #220d17 100%);
          color: #fef3c7;
          font-size: 0.78rem;
          cursor: pointer;
        }
        .d30-btn:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }
        .d30-desk {
          padding: 9px 16px 13px;
          background: linear-gradient(180deg, #180d19 0%, #09050b 100%);
          text-align: center;
        }
        .d30-status {
          font-size: 0.82rem;
          color: #fde68a;
          line-height: 1.38;
        }
      </style>

      <div class="d30-wrap">
        <div class="d30-top">
          <div class="d30-title">Золотой билет</div>
          <div class="d30-badge" id="d30Badge">Проверка</div>
        </div>

        <div class="d30-stage" id="d30Stage">
          <canvas class="d30-canvas" id="d30Canvas"></canvas>
          <div class="d30-locked" id="d30Locked" style="display:none">
            <div class="d30-locked-title">не все адвенты выполнены</div>
            <div class="d30-locked-sub" id="d30LockedSub"></div>
          </div>
        </div>

        <div class="d30-controls">
          <button type="button" class="d30-btn" id="d30GyroBtn">Гироскоп</button>
        </div>

        <div class="d30-desk">
          <div class="d30-status" id="d30Status">Удерживай круглую печать для штампа «Допущен в 2027 год».</div>
        </div>
      </div>
    `;

    const stage = container.querySelector("#d30Stage");
    const canvas = container.querySelector("#d30Canvas");
    const ctx = canvas.getContext("2d");
    const lockedEl = container.querySelector("#d30Locked");
    const lockedSubEl = container.querySelector("#d30LockedSub");
    const badgeEl = container.querySelector("#d30Badge");
    const gyroBtn = container.querySelector("#d30GyroBtn");
    const statusEl = container.querySelector("#d30Status");

    const W = 456;
    const H = 436;

    // Строго 16:8 (2:1)
    const TICKET_W = 416;
    const TICKET_H = 208;
    const TICKET_X = Math.round((W - TICKET_W) / 2); // 20
    const TICKET_Y = Math.round((H - TICKET_H) / 2); // 114
    const PERF_X = 332;
    const STUB_W = TICKET_W - PERF_X; // 84

    const STAMP_LX = PERF_X - 54;
    const STAMP_LY = TICKET_H - 54;
    const STAMP_R = 34;

    // 9–29 дни, при этом 11, 12, 13 и 18 по 2 карточки (всего 25 этапов)
    const REQUIRED_DAYS = [
      9, 10,
      11, 11.2,
      12, 12.2,
      13, 13.2,
      14, 15, 16, 17,
      18, 18.2,
      19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29,
    ];

    const UNWRAPPED_KEY = "advent_unwrapped_days_2026";

    const KNOWN_DAY_KEYS = {
      9:    { key: "advent_day9_cookie_state_v4",       check: (v) => Boolean(v && v.broken) },
      10:   { key: "advent_day10_snowglobe_v7",         check: (v) => Boolean(v && v.shaken) },
      11:   { key: "advent_day11_snowflake_v7",           check: (v) => Boolean(v && (v.unfolded || v.dataUrl)) },
      11.2: { key: "advent_day11_2_winter_mail_v2",     check: (v) => Boolean(v && v.sealed && typeof v.text === "string" && v.text.trim().length > 0) },
      12:   { key: "advent_day12_snowman_game_v3",      check: (v) => Boolean(v && v.phase === "done") },
      12.2: { key: "advent_day12_2_ornament_v1",        check: (v) => Boolean(v && Array.isArray(v.placed)) },
      13:   { key: "advent_day13_attic_radio_v14",      check: (v) => Boolean(v && v.holidayUnlocked) },
      13.2: { key: "advent_day_13_2_completed",         check: (v) => v === true || v === 1 || v === "1" },
      14:   { key: "advent_day14_polaroid_fallback_v8", check: (v) => Boolean(v && v.finalized && (v.dataUrl || v.finalCardDataUrl)) },
      15:   { key: "advent_day15_cassette_fallback_v21",check: (v) => Boolean(v && v.cassetteChewed) },
      16:   { key: "advent_day_16_completed",           check: (v) => v === true || v === 1 || v === "1" },
      17:   { key: "advent_day17_telescope_v6",         check: (v) => Boolean(v && v.wishCompleted && typeof v.wish === "string" && v.wish.trim().length > 0) },
      18:   { key: "advent_day_18_completed_tree",      check: (v) => v === 0 || v === 1 || v === 2 || ["0", "1", "2"].includes(String(v)) },
      18.2: { key: "advent_day_18_2_done",              check: (v) => v === true || v === 1 || v === "1" },
      19:   { key: "advent_day19_completed",              check: (v) => v === true || v === 1 || v === "1" },
      20:   { key: "advent_day20_completed",              check: (v) => v === true || v === 1 || v === "1" },
      21:   { key: "advent_day21_lottery_2027_single_v1", check: (v) => Boolean(v && v.revealed) },
      22:   { key: "advent_day22_etch_sketch_v1",       check: (v) => Array.isArray(v) && v.length > 0 },
      23:   { key: "advent_day_23_frozen_bubbles_v1",   check: (v) => Boolean(v && Number(v.shattered) > 0) },
      24:   { key: "advent_day_24_waffles_v1",          check: (v) => Boolean(v && (v.done || (Array.isArray(v.rolls) && v.rolls.length >= 3))) },
      25:   { key: "advent_day_25_completed",           check: (v) => v === true || v === 1 || v === "1" },
      26:   { key: "advent_day26_gift_v7",              check: (v) => Boolean(v && v.done) },
      27:   { key: "advent_day27_olivier_v1",           check: (v) => Boolean(v && v.done) },
      28:   { key: "advent_day28_switch_2027_v1",       check: (v) => Boolean(v && v.lit) },
      29:   { key: "advent_day29_popper_v1",            check: (v) => Boolean(v && (v.opened || v.popped)) },
    };

    const STORAGE_KEY_MAP =
      (window.ADVENT_STORAGE_KEYS && typeof window.ADVENT_STORAGE_KEYS === "object")
        ? window.ADVENT_STORAGE_KEYS
        : null;

    function isTruthyStoredValue(raw) {
      if (raw == null) return false;
      const v = String(raw).trim().toLowerCase();
      if (!v || v === "0" || v === "false" || v === "null" || v === "undefined") return false;
      return true;
    }

    function readParsedKey(key) {
      try {
        const raw = localStorage.getItem(key);
        if (raw === null) return undefined;
        try {
          return JSON.parse(raw);
        } catch (_) {
          return raw;
        }
      } catch (_) {
        return undefined;
      }
    }

    function readUnwrappedCardKeys() {
      const keys = new Set();
      try {
        if (typeof window.getUnwrappedSet === "function") {
          const s = window.getUnwrappedSet();
          if (s && typeof s[Symbol.iterator] === "function") {
            for (const k of s) keys.add(String(k));
          }
        }
        const raw = localStorage.getItem(UNWRAPPED_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            for (const k of parsed) keys.add(String(k));
          }
        }
      } catch (_) {}
      return keys;
    }

    function dayToUnwrappedKey(day) {
      const str = String(day);
      if (str.includes(".")) {
        const [d, s] = str.split(".");
        return s === "1" ? d : `${d}_${s}`;
      }
      return str;
    }

    function checkLetterWritten() {
      const mail = readParsedKey("advent_day11_2_winter_mail_v2");
      return Boolean(mail && mail.sealed && typeof mail.text === "string" && mail.text.trim().length > 0);
    }

    function checkPhotoTakenFromFallback() {
      const rec = readParsedKey("advent_day14_polaroid_fallback_v8");
      return Boolean(rec && rec.finalized && (rec.dataUrl || rec.finalCardDataUrl));
    }

    function checkWishMade() {
      const wishData = readParsedKey("advent_day17_telescope_v6");
      return Boolean(wishData && wishData.wishCompleted && typeof wishData.wish === "string" && wishData.wish.trim().length > 0);
    }

    function readDay14FromIndexedDb() {
      return new Promise((resolve) => {
        try {
          if (!("indexedDB" in window)) {
            resolve(checkPhotoTakenFromFallback());
            return;
          }
          const req = indexedDB.open("advent_day14_polaroid_db_v8", 1);
          req.onerror = () => resolve(checkPhotoTakenFromFallback());
          req.onsuccess = () => {
            try {
              const db = req.result;
              if (!db.objectStoreNames.contains("polaroids")) {
                resolve(checkPhotoTakenFromFallback());
                return;
              }
              const tx = db.transaction("polaroids", "readonly");
              const getReq = tx.objectStore("polaroids").get("day14_current");
              getReq.onsuccess = () => {
                const rec = getReq.result;
                const ok = Boolean(rec && rec.finalized && (rec.dataUrl || rec.finalCardDataUrl));
                resolve(ok || checkPhotoTakenFromFallback());
              };
              getReq.onerror = () => resolve(checkPhotoTakenFromFallback());
            } catch (_) {
              resolve(checkPhotoTakenFromFallback());
            }
          };
        } catch (_) {
          resolve(checkPhotoTakenFromFallback());
        }
      });
    }

    const asyncCompletedDays = new Set();

    function isTicketAlreadyIssued() {
      try {
        return (
          localStorage.getItem("advent_2027_ticket_issued") === "1" ||
          localStorage.getItem("advent_2027_ticket_activated") === "1" ||
          localStorage.getItem("advent_day30_ticket_received") === "1"
        );
      } catch (_) {
        return false;
      }
    }

    function readAdventProgress() {
      const openedSet = new Set(asyncCompletedDays);
      const unwrappedKeys = readUnwrappedCardKeys();

      if (Array.isArray(window.ADVENT_COMPLETED_DAYS)) {
        for (const d of window.ADVENT_COMPLETED_DAYS) {
          const n = Number(d);
          if (REQUIRED_DAYS.includes(n)) openedSet.add(n);
        }
      }

      try {
        for (const day of REQUIRED_DAYS) {
          const slotKey = dayToUnwrappedKey(day);
          if (unwrappedKeys.has(slotKey) || unwrappedKeys.has(String(day))) {
            openedSet.add(day);
          }

          if (day === 11.2) {
            if (checkLetterWritten()) openedSet.add(day);
            continue;
          }
          if (day === 14) {
            if (checkPhotoTakenFromFallback()) openedSet.add(day);
            continue;
          }
          if (day === 17) {
            if (checkWishMade()) openedSet.add(day);
            continue;
          }

          const known = KNOWN_DAY_KEYS[day];
          if (known) {
            const val = readParsedKey(known.key);
            if (val !== undefined && known.check(val)) {
              openedSet.add(day);
              continue;
            }
          }
          if (STORAGE_KEY_MAP) {
            const customKey = STORAGE_KEY_MAP[day] ?? STORAGE_KEY_MAP[String(day)];
            if (customKey && isTruthyStoredValue(localStorage.getItem(customKey))) {
              openedSet.add(day);
            }
          }
        }

        const raw = localStorage.getItem("advent_opened_days") || localStorage.getItem("openedDays");
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            for (const d of parsed) {
              const n = Number(d);
              if (REQUIRED_DAYS.includes(n)) openedSet.add(n);
            }
          }
        }
      } catch (_) {}

      const specialChecks = {
        letterWritten: checkLetterWritten(),
        photoTaken: openedSet.has(14) || checkPhotoTakenFromFallback(),
        wishMade: checkWishMade(),
      };

      const completedRequired = REQUIRED_DAYS.filter((d) => openedSet.has(d)).length;
      const alreadyIssued = isTicketAlreadyIssued();
      const allCompleted =
        alreadyIssued ||
        (completedRequired >= REQUIRED_DAYS.length &&
          specialChecks.letterWritten &&
          specialChecks.photoTaken &&
          specialChecks.wishMade);

      const missingSpecial = [];
      if (!specialChecks.letterWritten) missingSpecial.push("письмо (11.2)");
      if (!specialChecks.photoTaken) missingSpecial.push("фото (14)");
      if (!specialChecks.wishMade) missingSpecial.push("желание (17)");

      let ticketNum = "";
      try {
        ticketNum = localStorage.getItem("advent_2027_ticket_no") || "";
        if (!ticketNum) {
          const seed = Array.from(openedSet).reduce((a, b) => a + Math.round(b * 10) * 37, 2027);
          const rnd = Math.floor(1000 + ((seed * 9301 + 49297) % 8999));
          ticketNum = `2027-${rnd}-GLD`;
          localStorage.setItem("advent_2027_ticket_no", ticketNum);
        }
      } catch (_) {
        ticketNum = "2027-7777-GLD";
      }

      return {
        allCompleted,
        alreadyIssued,
        completedRequired,
        requiredTotal: REQUIRED_DAYS.length,
        openedCount: openedSet.size,
        missingSpecial,
        ticketNum,
      };
    }

    let progress = readAdventProgress();

    function syncCanvasSize() {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.max(1, Math.round((rect.width || W) * dpr));
      const targetH = Math.max(1, Math.round((rect.height || H) * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
    }

    const alreadyIssuedAtStart = progress.alreadyIssued;
    let dropY = alreadyIssuedAtStart ? TICKET_Y : -TICKET_H - 90;
    let dropVy = 0;
    let dropRot = alreadyIssuedAtStart ? 0 : -0.11;
    let dropVRot = alreadyIssuedAtStart ? 0 : 0.004;
    let landed = alreadyIssuedAtStart;
    let landingImpact = 0;

    let tiltX = 0;
    let tiltY = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;

    let stampProgress = alreadyIssuedAtStart ? 1 : 0;
    let stamped = alreadyIssuedAtStart;
    let holdingStamp = false;

    let tearingStub = false;
    let stubTorn = alreadyIssuedAtStart;
    let stubX = alreadyIssuedAtStart ? 24 : 0;
    let stubY = alreadyIssuedAtStart ? 14 : 0;
    let stubVx = 0;
    let stubVy = 0;
    let stubRot = alreadyIssuedAtStart ? 0.14 : 0;
    let stubVRot = 0;
    let lastTearY = null;

    let activePointerId = null;
    let dragMode = null;
    let lastVibrateAt = 0;

    let audioCtx = null;
    function ensureAudio() {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      return audioCtx;
    }

    function playLandSound() {
      const actx = ensureAudio();
      if (!actx) return;
      const now = actx.currentTime;
      const osc = actx.createOscillator();
      const g = actx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(115, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.14);
      g.gain.setValueAtTime(0.28, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(g); g.connect(actx.destination);
      osc.start(now); osc.stop(now + 0.17);
    }

    function playStampSound() {
      const actx = ensureAudio();
      if (!actx) return;
      const now = actx.currentTime;

      const osc = actx.createOscillator();
      const g = actx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(175, now);
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.14);
      g.gain.setValueAtTime(0.36, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(g); g.connect(actx.destination);
      osc.start(now); osc.stop(now + 0.17);

      const chime = actx.createOscillator();
      const cg = actx.createGain();
      chime.type = "sine";
      chime.frequency.setValueAtTime(987.77, now + 0.04);
      chime.frequency.exponentialRampToValueAtTime(1318.5, now + 0.28);
      cg.gain.setValueAtTime(0.09, now + 0.04);
      cg.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      chime.connect(cg); cg.connect(actx.destination);
      chime.start(now + 0.04); chime.stop(now + 0.35);
    }

    function playTearSound() {
      const actx = ensureAudio();
      if (!actx) return;
      const now = actx.currentTime;
      const len = Math.floor(actx.sampleRate * 0.36);
      const buf = actx.createBuffer(1, len, actx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const env = Math.sin(Math.min(1, t * 5) * Math.PI * 0.5) * Math.pow(1 - t, 1.35);
        data[i] = (Math.random() * 2 - 1) * env * (0.65 + 0.35 * Math.sin(i * 0.18));
      }
      const src = actx.createBufferSource();
      src.buffer = buf;

      const bp = actx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(1450, now);
      bp.Q.setValueAtTime(1.1, now);

      const g = actx.createGain();
      g.gain.setValueAtTime(0.55, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.36);

      src.connect(bp); bp.connect(g); g.connect(actx.destination);
      src.start(now);
    }

    function saveTicketIssued(activated = false) {
      try {
        localStorage.setItem("advent_day_30_completed", "1");
        localStorage.setItem("advent_2027_ticket_issued", "1");
        localStorage.setItem("advent_day30_ticket_received", "1");
        if (progress && progress.ticketNum) {
          localStorage.setItem("advent_2027_ticket_no", progress.ticketNum);
        }
        if (activated) {
          localStorage.setItem("advent_2027_ticket_activated", "1");
        }
        if (!localStorage.getItem("advent_2027_ticket_issued_at")) {
          localStorage.setItem("advent_2027_ticket_issued_at", new Date().toISOString());
        }
      } catch (_) {}
    }

    function updateUiState() {
      if (!progress.allCompleted) {
        stage.classList.add("locked");
        lockedEl.style.display = "flex";
        const extra = progress.missingSpecial.length
          ? ` · не хватает: ${progress.missingSpecial.join(", ")}`
          : "";
        lockedSubEl.textContent = `Открыто ${progress.completedRequired} из ${progress.requiredTotal} этапов${extra}`;
        gyroBtn.disabled = true;
        badgeEl.textContent = "Закрыто";
        statusEl.textContent = "Заверши все предыдущие дни адвента (9–29, с 11, 12, 13 и 18 по 2 карточки), чтобы получить Золотой билет.";
        return;
      }

      stage.classList.remove("locked");
      lockedEl.style.display = "none";
      gyroBtn.disabled = false;

      if (stubTorn || progress.alreadyIssued) {
        badgeEl.textContent = "Выдан";
        statusEl.textContent = `Билет № ${progress.ticketNum} уже выдан — повторная выдача недоступна.`;
      } else if (!landed) {
        badgeEl.textContent = "Падение";
        statusEl.textContent = "Билет падает на стол...";
      } else if (!stamped) {
        badgeEl.textContent = "Шаг 1/2";
        statusEl.textContent = "Удерживай круглую печать для штампа «Допущен в 2027 год».";
      } else {
        badgeEl.textContent = "Шаг 2/2";
        statusEl.textContent = "Штамп поставлен! Свайпни вдоль перфорации справа, чтобы оторвать корешок.";
      }
    }

    function drawVelvetBackground(now) {
      const bg = ctx.createRadialGradient(W * 0.5, H * 0.45, 40, W * 0.5, H * 0.5, 340);
      bg.addColorStop(0, "#3b0f22");
      bg.addColorStop(0.55, "#190710");
      bg.addColorStop(1, "#080306");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = "rgba(253, 224, 71, 0.05)";
      ctx.lineWidth = 1;
      for (let i = -H; i < W + H; i += 28) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i - H * 0.4, H);
        ctx.stroke();
      }

      for (let i = 0; i < 16; i++) {
        const sx = ((i * 73 + now * 0.012) % (W + 40)) - 20;
        const sy = 26 + ((i * 41) % (H - 52));
        const a = 0.22 + 0.25 * Math.sin(now * 0.003 + i);
        ctx.fillStyle = `rgba(253, 230, 138, ${a})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function drawGoldFoil(x, y, w, h, radius, now, isStub) {
      const shift = tiltX * 140 + tiltY * 90 + Math.sin(now * 0.0012) * 16;
      const g = ctx.createLinearGradient(x - shift, y - shift * 0.5, x + w + shift, y + h + shift * 0.5);
      g.addColorStop(0.0, "#7c4a12");
      g.addColorStop(0.2, "#e5b84b");
      g.addColorStop(0.42, "#fff3b0");
      g.addColorStop(0.55, "#c68b24");
      g.addColorStop(0.76, "#fef08a");
      g.addColorStop(1.0, "#5c3309");

      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, radius);
      ctx.fill();

      const hx = x + w * (0.5 + tiltX * 0.55);
      const hy = y + h * (0.5 + tiltY * 0.55);
      const holo = ctx.createRadialGradient(hx, hy, 8, hx, hy, Math.max(w, h) * 0.65);
      holo.addColorStop(0, "rgba(255, 255, 255, 0.42)");
      holo.addColorStop(0.32, "rgba(125, 211, 252, 0.14)");
      holo.addColorStop(0.62, "rgba(244, 114, 182, 0.12)");
      holo.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = holo;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, radius);
      ctx.fill();

      ctx.strokeStyle = "rgba(69, 26, 3, 0.72)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x + 8, y + 8, w - 16, h - 16, Math.max(4, radius - 5));
      ctx.stroke();

      ctx.strokeStyle = "rgba(254, 249, 195, 0.55)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(x + 12, y + 12, w - 24, h - 24, Math.max(3, radius - 7));
      ctx.stroke();

      if (!isStub) {
        ctx.save();
        ctx.font = "900 44px Georgia, 'Times New Roman', serif";
        ctx.textAlign = "left";
        ctx.textBaseline = "top";
        ctx.fillStyle = "rgba(255, 251, 235, 0.62)";
        ctx.fillText("2027", x + 24, y + 20);
        ctx.fillStyle = "#3a1b07";
        ctx.fillText("2027", x + 22, y + 18);

        ctx.font = "700 10px Georgia, 'Times New Roman', serif";
        ctx.fillStyle = "#451a03";
        ctx.fillText("ЗОЛОТОЙ БИЛЕТ · НОВОГОДНИЙ ПРОПУСК", x + 22, y + 68);

        ctx.font = "700 12.5px Georgia, 'Times New Roman', serif";
        ctx.fillStyle = "#2b1204";
        ctx.fillText(`Открыто этапов: ${progress.openedCount} / ${progress.requiredTotal}`, x + 22, y + 114);
        ctx.fillText(`№ ${progress.ticketNum}`, x + 22, y + 138);
        ctx.restore();
      }
    }

    function drawStampField(now) {
      ctx.save();
      ctx.translate(STAMP_LX, STAMP_LY);

      ctx.fillStyle = "rgba(58, 27, 7, 0.16)";
      ctx.beginPath();
      ctx.arc(0, 0, STAMP_R, 0, Math.PI * 2);
      ctx.fill();

      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = holdingStamp ? "#fef08a" : "rgba(69, 26, 3, 0.72)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, STAMP_R - 2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      if (stampProgress > 0.01) {
        ctx.strokeStyle = "#b45309";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, STAMP_R - 5, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * stampProgress);
        ctx.stroke();
      }

      if (stamped) {
        ctx.save();
        ctx.rotate(-0.18);
        ctx.strokeStyle = "#78350f";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(0, 0, STAMP_R - 6, 0, Math.PI * 2);
        ctx.stroke();

        ctx.font = "900 8px Georgia, 'Times New Roman', serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#451a03";
        ctx.fillText("ДОПУЩЕН", 0, -8);
        ctx.font = "900 9.5px Georgia, 'Times New Roman', serif";
        ctx.fillText("В 2027", 0, 3);
        ctx.font = "700 7.5px Georgia, 'Times New Roman', serif";
        ctx.fillText("ГОД", 0, 14);
        ctx.restore();
      } else {
        const pulse = 0.7 + 0.3 * Math.sin(now * 0.008);
        ctx.font = "700 9px Georgia, 'Times New Roman', serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = `rgba(69, 26, 3, ${pulse})`;
        ctx.fillText("ПЕЧАТЬ", 0, -4);
        ctx.font = "600 8px sans-serif";
        ctx.fillText("удерживай", 0, 8);
      }

      ctx.restore();
    }

    function drawPerforation() {
      ctx.save();
      ctx.setLineDash([6, 5]);
      ctx.strokeStyle = stamped && !stubTorn ? "#fef08a" : "rgba(69, 26, 3, 0.78)";
      ctx.lineWidth = stamped && !stubTorn ? 2.4 : 1.8;
      ctx.beginPath();
      ctx.moveTo(PERF_X, 12);
      ctx.lineTo(PERF_X, TICKET_H - 12);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = "#190710";
      ctx.beginPath();
      ctx.arc(PERF_X, 0, 7, 0, Math.PI * 2);
      ctx.arc(PERF_X, TICKET_H, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function getTicketOffset() {
      return { ox: tiltX * 12, oy: tiltY * 8 };
    }

    function drawTicket(now) {
      const { ox, oy } = getTicketOffset();
      const heightRatio = Math.max(0.25, Math.min(1, (dropY + TICKET_H) / (TICKET_Y + TICKET_H)));
      const shadowAlpha = 0.55 * heightRatio;

      ctx.fillStyle = `rgba(0, 0, 0, ${shadowAlpha})`;
      ctx.beginPath();
      ctx.roundRect(TICKET_X + ox + 6, TICKET_Y + oy + 12, TICKET_W, TICKET_H, 16);
      ctx.fill();

      ctx.save();
      ctx.translate(TICKET_X + ox + TICKET_W * 0.5, dropY + oy + TICKET_H * 0.5);
      ctx.rotate(dropRot);
      ctx.translate(-TICKET_W * 0.5, -TICKET_H * 0.5);

      drawGoldFoil(0, 0, PERF_X, TICKET_H, 16, now, false);
      drawStampField(now);

      if (!stubTorn) {
        drawGoldFoil(PERF_X, 0, STUB_W, TICKET_H, 16, now, true);
        ctx.save();
        ctx.translate(PERF_X + STUB_W * 0.5, TICKET_H * 0.5);
        ctx.rotate(-Math.PI * 0.5);
        ctx.font = "800 11.5px Georgia, 'Times New Roman', serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#3a1b07";
        ctx.fillText("КОНТРОЛЬ · 2027", 0, 0);
        ctx.restore();
        drawPerforation();
      } else {
        ctx.save();
        ctx.translate(PERF_X + stubX + STUB_W * 0.5, stubY + TICKET_H * 0.5);
        ctx.rotate(stubRot);
        drawGoldFoil(-STUB_W * 0.5, -TICKET_H * 0.5, STUB_W, TICKET_H, 16, now, true);
        ctx.rotate(-Math.PI * 0.5);
        ctx.font = "800 11.5px Georgia, 'Times New Roman', serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#3a1b07";
        ctx.fillText("КОНТРОЛЬ · 2027", 0, 0);
        ctx.restore();
      }

      ctx.restore();
    }

    function getStagePt(e) {
      const rect = stage.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * W,
        y: ((e.clientY - rect.top) / rect.height) * H,
      };
    }

    stage.addEventListener("pointerdown", (e) => {
      if (!progress.allCompleted || !landed) return;
      ensureAudio();
      const pt = getStagePt(e);
      const { ox, oy } = getTicketOffset();
      activePointerId = e.pointerId;
      stage.setPointerCapture?.(e.pointerId);

      const stampX = TICKET_X + ox + STAMP_LX;
      const stampY = TICKET_Y + oy + STAMP_LY;
      if (!stubTorn && !progress.alreadyIssued && !stamped && Math.hypot(pt.x - stampX, pt.y - stampY) <= STAMP_R + 14) {
        dragMode = "stamp";
        holdingStamp = true;
        return;
      }

      const perfScreenX = TICKET_X + ox + PERF_X;
      if (!stubTorn && !progress.alreadyIssued && stamped && Math.abs(pt.x - perfScreenX) <= 36 && pt.y >= TICKET_Y + oy - 12 && pt.y <= TICKET_Y + oy + TICKET_H + 12) {
        dragMode = "tear";
        tearingStub = true;
        lastTearY = pt.y;
        return;
      }

      dragMode = "tilt";
      targetTiltX = Math.max(-1, Math.min(1, (pt.x - W * 0.5) / (W * 0.45)));
      targetTiltY = Math.max(-1, Math.min(1, (pt.y - H * 0.5) / (H * 0.45)));
    });

    stage.addEventListener("pointermove", (e) => {
      if (!progress.allCompleted || !landed || activePointerId !== e.pointerId) return;
      const pt = getStagePt(e);
      const { ox, oy } = getTicketOffset();

      if (dragMode === "stamp") {
        const stampX = TICKET_X + ox + STAMP_LX;
        const stampY = TICKET_Y + oy + STAMP_LY;
        holdingStamp = Math.hypot(pt.x - stampX, pt.y - stampY) <= STAMP_R + 24;
      } else if (dragMode === "tear" && tearingStub && !stubTorn && !progress.alreadyIssued) {
        const dy = lastTearY === null ? 0 : Math.abs(pt.y - lastTearY);
        lastTearY = pt.y;
        const perfScreenX = TICKET_X + ox + PERF_X;
        if (dy > 14 || pt.x > perfScreenX + 42) {
          stubTorn = true;
          tearingStub = false;
          stubX = 36;
          stubY = -8;
          stubVx = 7.5;
          stubVy = 3.2;
          stubVRot = 0.08;
          progress.alreadyIssued = true;
          saveTicketIssued(true);
          playTearSound();
          updateUiState();
          if (navigator.vibrate) {
            try { navigator.vibrate([30, 20, 45]); } catch (_) {}
          }
        }
      } else if (dragMode === "tilt") {
        targetTiltX = Math.max(-1, Math.min(1, (pt.x - W * 0.5) / (W * 0.45)));
        targetTiltY = Math.max(-1, Math.min(1, (pt.y - H * 0.5) / (H * 0.45)));
      }
    });

    const releasePointer = (e) => {
      if (e && activePointerId !== null && e.pointerId !== undefined && activePointerId !== e.pointerId) return;
      activePointerId = null;
      dragMode = null;
      holdingStamp = false;
      tearingStub = false;
      lastTearY = null;
    };

    stage.addEventListener("pointerup", releasePointer);
    stage.addEventListener("pointercancel", releasePointer);
    stage.addEventListener("lostpointercapture", releasePointer);

    let gyroActive = false;
    function onDeviceOrientation(ev) {
      if (typeof ev.gamma === "number" && typeof ev.beta === "number") {
        targetTiltX = Math.max(-1, Math.min(1, ev.gamma / 30));
        targetTiltY = Math.max(-1, Math.min(1, (ev.beta - 35) / 30));
      }
    }

    gyroBtn.addEventListener("click", async () => {
      if (!progress.allCompleted) return;
      if (gyroActive) {
        window.removeEventListener("deviceorientation", onDeviceOrientation);
        gyroActive = false;
        gyroBtn.textContent = "Гироскоп";
        return;
      }
      try {
        if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") {
          const res = await DeviceOrientationEvent.requestPermission();
          if (res !== "granted") {
            statusEl.textContent = "Доступ к гироскопу не выдан — наклоняй билет пальцем.";
            return;
          }
        }
        window.addEventListener("deviceorientation", onDeviceOrientation);
        gyroActive = true;
        gyroBtn.textContent = "Гироскоп вкл.";
      } catch (_) {
        statusEl.textContent = "Гироскоп недоступен — наклоняй билет пальцем.";
      }
    });

    updateUiState();

    readDay14FromIndexedDb().then((done14) => {
      if (!container.isConnected || !done14) return;
      asyncCompletedDays.add(14);
      progress = readAdventProgress();
      updateUiState();
    });

    let rafId = null;
    let disposed = false;
    function cleanup() {
      if (disposed) return;
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
      if (gyroActive) {
        window.removeEventListener("deviceorientation", onDeviceOrientation);
        gyroActive = false;
      }
      if (audioCtx) {
        audioCtx.close().catch(() => {});
        audioCtx = null;
      }
      observer.disconnect();
    }

    function loop() {
      if (disposed || !container.isConnected) {
        cleanup();
        return;
      }
      syncCanvasSize();
      const now = performance.now();

      drawVelvetBackground(now);

      if (progress.allCompleted) {
        if (!landed) {
          dropVy += 0.95;
          dropY += dropVy;
          dropRot += dropVRot;

          if (dropY >= TICKET_Y) {
            dropY = TICKET_Y;
            landingImpact = Math.min(1, dropVy / 18);
            playLandSound();
            if (navigator.vibrate) {
              try { navigator.vibrate(25); } catch (_) {}
            }
            if (dropVy > 6) {
              dropVy = -dropVy * 0.28;
              dropVRot = -dropVRot * 0.55;
            } else {
              dropVy = 0;
              dropRot = 0;
              dropVRot = 0;
              landed = true;
              saveTicketIssued(false);
              updateUiState();
            }
          }
        } else {
          dropRot *= 0.85;
        }

        tiltX += (targetTiltX - tiltX) * 0.12;
        tiltY += (targetTiltY - tiltY) * 0.12;
        if (dragMode !== "tilt" && !gyroActive) {
          targetTiltX *= 0.96;
          targetTiltY *= 0.96;
        }

        if (!progress.alreadyIssued && holdingStamp && !stamped) {
          stampProgress = Math.min(1, stampProgress + 0.026);
          if (navigator.vibrate && now - lastVibrateAt > 95) {
            lastVibrateAt = now;
            try { navigator.vibrate(14); } catch (_) {}
          }
          if (stampProgress >= 1) {
            stamped = true;
            holdingStamp = false;
            playStampSound();
            updateUiState();
            if (navigator.vibrate) {
              try { navigator.vibrate([45, 25, 65]); } catch (_) {}
            }
          }
        } else if (!stamped && stampProgress > 0) {
          stampProgress = Math.max(0, stampProgress - 0.03);
        }

        if (stubTorn && !alreadyIssuedAtStart) {
          stubVy += 0.36;
          stubX += stubVx;
          stubY += stubVy;
          stubRot += stubVRot;
        }

        drawTicket(now);

        if (landingImpact > 0.01) {
          ctx.strokeStyle = `rgba(253, 230, 138, ${landingImpact * 0.28})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(
            TICKET_X - (1 - landingImpact) * 14,
            TICKET_Y - (1 - landingImpact) * 8,
            TICKET_W + (1 - landingImpact) * 28,
            TICKET_H + (1 - landingImpact) * 16,
            20
          );
          ctx.stroke();
          landingImpact *= 0.86;
        }
      }

      rafId = requestAnimationFrame(loop);
    }
    rafId = requestAnimationFrame(loop);

    const observer = new MutationObserver(() => {
      if (!container.isConnected) {
        cleanup();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }
};