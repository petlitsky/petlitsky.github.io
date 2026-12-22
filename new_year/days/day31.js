window.ADVENT_DAY_31 = {
  text: "Переход в 2027 год",
  icon: `
    <svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="48" r="35" fill="#f8fafc" stroke="#111827" stroke-width="5" />
      <text x="60" y="25" text-anchor="middle" font-size="8" font-weight="700" fill="#111827">00</text>
      <text x="60" y="38" text-anchor="middle" font-size="13" font-weight="800" fill="#111827">12</text>
      <line x1="60" y1="48" x2="60" y2="27" stroke="#111827" stroke-width="3" stroke-linecap="round" />
      <line x1="60" y1="48" x2="77" y2="41" stroke="#111827" stroke-width="2.2" stroke-linecap="round" />
      <line x1="60" y1="58" x2="60" y2="23" stroke="#374151" stroke-width="1.2" />
      <circle cx="60" cy="48" r="3" fill="#111827" />
    </svg>
  `,

  renderModal: function (container, closeModalFn) {
    const DONE_KEY = "advent_2027_transition_done";
    const MUTE_FOREVER_KEY = "advent_2027_audio_muted";
    const CARD_FALL_MS = 5000;
    const TICKET_FLAGS = [
      "advent_2027_ticket_issued",
      "advent_2027_ticket_activated",
      "advent_day30_ticket_received",
    ];

    function setForeverMutedFlag() {
      try {
        localStorage.setItem(MUTE_FOREVER_KEY, "1");
      } catch (_) {}
    }

    function isForeverMuted() {
      try {
        return localStorage.getItem(MUTE_FOREVER_KEY) === "1";
      } catch (_) {
        return false;
      }
    }

    function silenceAllSiteMedia() {
      if (typeof window.setModalRadioPaused === "function") {
        try {
          window.setModalRadioPaused(true, { smoothFade: false });
        } catch (_) {}
      }

      document.querySelectorAll("audio, video").forEach((el) => {
        try {
          el.muted = true;
          el.volume = 0;
          el.pause();
        } catch (_) {}
      });

      if (!window.__d31MediaGuardInstalled) {
        window.__d31MediaGuardInstalled = true;

        const origPlay = HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play = function () {
          if (window.__d31SceneAudioActive || isForeverMuted()) {
            try {
              this.muted = true;
              this.volume = 0;
            } catch (_) {}
            return Promise.resolve();
          }
          return origPlay.apply(this, arguments);
        };

        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx && AudioCtx.prototype.resume) {
          const origResume = AudioCtx.prototype.resume;
          AudioCtx.prototype.resume = function () {
            if (window.__d31SceneAudioActive || isForeverMuted()) {
              return Promise.resolve();
            }
            return origResume.apply(this, arguments);
          };
        }
      }
    }

    function centerAdventModal() {
      const modal = document.getElementById("adventModal");
      if (!modal) return;

      modal.style.display = "flex";
      modal.style.alignItems = "center";
      modal.style.justifyContent = "center";
      modal.style.paddingTop = "max(16px, env(safe-area-inset-top, 16px))";
      modal.style.paddingBottom = "max(16px, env(safe-area-inset-bottom, 16px))";

      const dialog =
        modal.querySelector(
          ".advent-modal-dialog, .advent-modal-card, .advent-modal-content, .modal-dialog, .modal-content"
        ) || modal.firstElementChild;

      if (dialog && dialog !== modal) {
        dialog.style.margin = "auto";
        dialog.style.position = "relative";
        dialog.style.top = "0";
        dialog.style.transform = "none";
        dialog.style.maxHeight = "calc(100dvh - 32px)";
        dialog.style.overflowY = "auto";
      }

      if (container) {
        container.style.alignSelf = "center";
        container.style.margin = "0 auto";
      }
    }

    centerAdventModal();
    requestAnimationFrame(centerAdventModal);

    function forceCloseAllModals() {
      if (typeof closeModalFn === "function") {
        try {
          closeModalFn();
        } catch (_) {}
      }

      const selectors = [
        "#adventModal",
        ".advent-modal",
        ".advent-modal-backdrop",
        ".modal.is-open",
        "[data-modal].is-open",
        '[aria-modal="true"]',
      ];
      document.querySelectorAll(selectors.join(",")).forEach((el) => {
        if (el.id === "d31Scene" || el.closest("#d31Scene")) return;
        el.classList.remove("is-open", "open", "active", "show");
        el.setAttribute("aria-hidden", "true");
        el.style.display = "none";
        el.style.opacity = "0";
        el.style.pointerEvents = "none";
      });

      const closeBtn = document.getElementById("adventClose");
      if (closeBtn && closeBtn.offsetParent !== null) {
        try {
          closeBtn.click();
        } catch (_) {}
      }
    }

    function hasGoldenTicket() {
      try {
        return TICKET_FLAGS.some((k) => localStorage.getItem(k) === "1");
      } catch (_) {
        return false;
      }
    }

    function getTicketNumber() {
      try {
        return localStorage.getItem("advent_2027_ticket_no") || "2027-7777-GLD";
      } catch (_) {
        return "2027-7777-GLD";
      }
    }

    function markTransitionDone() {
      try {
        localStorage.setItem(DONE_KEY, "1");
      } catch (_) {}
    }

    function applyTimerBlockOnly() {
      const pagesEl = document.getElementById("pages");
      if (pagesEl) {
        pagesEl.classList.remove("is-open");
        pagesEl.style.opacity = "1";
        pagesEl.style.pointerEvents = "auto";
      }

      const adventPage = document.querySelector(".page-advent");
      if (adventPage) {
        adventPage.style.display = "none";
        adventPage.style.pointerEvents = "none";
      }

      const timerPage = document.querySelector(".page-timer");
      if (timerPage) {
        timerPage.style.display = "flex";
        timerPage.style.transform = "translateY(0)";
        timerPage.style.opacity = "1";
        timerPage.style.pointerEvents = "auto";
      }

      // #snow (snow.js) не скрываем
      [
        "#timerSnowflakes",
        "#timerRocketLayer",
        "#timerRocketBurstLayer",
        ".timer-snowdrift",
      ].forEach((sel) => {
        document.querySelectorAll(sel).forEach((el) => {
          el.style.display = "none";
        });
      });
    }

    // Аудиодвижок сцены: только тик-так при движении стрелки + сгорание билета
    function createSceneAudio() {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      const ctx = Ctx ? new Ctx() : null;
      let tickTimer = null;
      let tickToggle = false;
      let burnSource = null;
      let burnGain = null;
      let closed = false;

      async function ensureReady() {
        if (!ctx || closed) return null;
        if (ctx.state === "suspended") {
          try {
            const origResume = AudioCtx.prototype.resume;
            await origResume.call(ctx);
          } catch (_) {}
        }
        return ctx;
      }

      function playSingleTick(isTock) {
        if (!ctx || closed || ctx.state !== "running") return;
        const now = ctx.currentTime;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(isTock ? 920 : 1240, now);
        osc.frequency.exponentialRampToValueAtTime(isTock ? 380 : 520, now + 0.035);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(isTock ? 0.14 : 0.18, now + 0.004);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.045);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.05);
      }

      async function startTicking() {
        await ensureReady();
        stopTicking();
        if (closed) return;
        playSingleTick(false);
        tickToggle = true;
        tickTimer = setInterval(() => {
          if (closed) return;
          playSingleTick(tickToggle);
          tickToggle = !tickToggle;
        }, 500);
      }

      function stopTicking() {
        if (tickTimer) {
          clearInterval(tickTimer);
          tickTimer = null;
        }
      }

      async function startBurnSound() {
        stopTicking();
        await ensureReady();
        if (!ctx || closed || burnSource) return;

        const bufLen = ctx.sampleRate * 2;
        const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < bufLen; i++) {
          const crackle = Math.random() > 0.996 ? (Math.random() * 2 - 1) * 1.4 : 0;
          data[i] = (Math.random() * 2 - 1) * 0.35 + crackle;
        }

        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.loop = true;

        const bandpass = ctx.createBiquadFilter();
        bandpass.type = "bandpass";
        bandpass.frequency.setValueAtTime(1650, ctx.currentTime);
        bandpass.Q.setValueAtTime(0.85, ctx.currentTime);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.22, ctx.currentTime + 0.25);

        src.connect(bandpass);
        bandpass.connect(gain);
        gain.connect(ctx.destination);
        src.start();

        burnSource = src;
        burnGain = gain;
      }

      function stopBurnSound() {
        if (burnGain && ctx) {
          try {
            burnGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.08);
          } catch (_) {}
        }
        if (burnSource) {
          try {
            burnSource.stop();
            burnSource.disconnect();
          } catch (_) {}
          burnSource = null;
        }
        burnGain = null;
      }

      function destroyForever() {
        closed = true;
        stopTicking();
        stopBurnSound();
        if (ctx) {
          try {
            ctx.close();
          } catch (_) {}
        }
        window.__d31SceneAudioActive = false;
        setForeverMutedFlag();
        silenceAllSiteMedia();
      }

      return {
        startTicking,
        stopTicking,
        startBurnSound,
        stopBurnSound,
        destroyForever,
      };
    }

    function buildWallClockSVG() {
      const hourNums = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
      const numMarks = hourNums
        .map((n, i) => {
          const ang = ((i * 30 - 90) * Math.PI) / 180;
          const r = 104;
          const x = 150 + Math.cos(ang) * r;
          const y = 150 + Math.sin(ang) * r + 7;
          const size = n === 12 || n === 6 || n === 3 || n === 9 ? 25 : 21;
          return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-size="${size}" font-weight="800" font-family="system-ui, -apple-system, sans-serif" fill="#111827">${n}</text>`;
        })
        .join("");

      const ticks = [];
      for (let m = 0; m < 60; m++) {
        const ang = ((m * 6 - 90) * Math.PI) / 180;
        const rOuter = 132;
        const rInner = m % 5 === 0 ? 121 : 126;
        const x1 = 150 + Math.cos(ang) * rInner;
        const y1 = 150 + Math.sin(ang) * rInner;
        const x2 = 150 + Math.cos(ang) * rOuter;
        const y2 = 150 + Math.sin(ang) * rOuter;
        ticks.push(
          `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#111827" stroke-width="${m % 5 === 0 ? 2.2 : 1.1}" />`
        );

        if (m % 5 === 0) {
          const label = m === 0 ? "00" : String(m).padStart(2, "0");
          const lx = 150 + Math.cos(ang) * 141;
          const ly = 150 + Math.sin(ang) * 141 + 3.5;
          ticks.push(
            `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" font-family="system-ui, sans-serif" fill="#1f2937">${label}</text>`
          );
        }
      }

      return `
        <svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
          <circle cx="150" cy="150" r="145" fill="#111827" />
          <circle cx="150" cy="150" r="135" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
          ${ticks.join("")}
          ${numMarks}
          <text x="150" y="114" text-anchor="middle" font-size="11" font-weight="600" letter-spacing="0.06em" fill="#374151">orium</text>
          <g id="d31HourHand" style="transform-origin:150px 150px;will-change:transform;">
            <line x1="150" y1="162" x2="150" y2="84" stroke="#111827" stroke-width="6.5" stroke-linecap="round" />
          </g>
          <g id="d31MinHand" style="transform-origin:150px 150px;will-change:transform;">
            <line x1="150" y1="170" x2="150" y2="52" stroke="#111827" stroke-width="4.5" stroke-linecap="round" />
          </g>
          <g id="d31SecHand" style="transform-origin:150px 150px;will-change:transform;">
            <line x1="150" y1="184" x2="150" y2="40" stroke="#374151" stroke-width="1.8" stroke-linecap="round" />
          </g>
          <circle cx="150" cy="150" r="7.5" fill="#111827" />
          <circle cx="150" cy="150" r="3" fill="#e5e7eb" />
        </svg>
      `;
    }

    function drawGradientTicketWithoutStub(octx, w, h, ticketNo) {
      const foil = octx.createLinearGradient(0, 0, w, h);
      foil.addColorStop(0.0, "#7c4a12");
      foil.addColorStop(0.22, "#e5b84b");
      foil.addColorStop(0.45, "#fff3b0");
      foil.addColorStop(0.65, "#c68b24");
      foil.addColorStop(0.85, "#fef08a");
      foil.addColorStop(1.0, "#5c3309");

      octx.save();
      octx.beginPath();
      octx.roundRect(6, 6, w - 12, h - 12, 24);
      octx.clip();

      octx.fillStyle = foil;
      octx.fillRect(0, 0, w, h);

      octx.strokeStyle = "rgba(69, 26, 3, 0.72)";
      octx.lineWidth = 3;
      octx.beginPath();
      octx.roundRect(16, 16, w - 32, h - 32, 16);
      octx.stroke();

      octx.font = "900 78px Georgia, 'Times New Roman', serif";
      octx.fillStyle = "rgba(255, 251, 235, 0.55)";
      octx.fillText("2027", 46, 126);
      octx.fillStyle = "#3a1b07";
      octx.fillText("2027", 42, 121);

      octx.font = "700 20px Georgia, 'Times New Roman', serif";
      octx.fillStyle = "#451a03";
      octx.fillText("ЗОЛОТОЙ БИЛЕТ · НОВОГОДНИЙ ПРОПУСК", 42, 174);
      octx.fillText(`№ ${ticketNo}`, 42, 242);

      const sx = w - 128;
      const sy = h - 98;
      octx.save();
      octx.translate(sx, sy);
      octx.rotate(-0.18);
      octx.strokeStyle = "#78350f";
      octx.lineWidth = 4;
      octx.beginPath();
      octx.arc(0, 0, 56, 0, Math.PI * 2);
      octx.stroke();
      octx.font = "900 14px Georgia, 'Times New Roman', serif";
      octx.textAlign = "center";
      octx.fillStyle = "#451a03";
      octx.fillText("ДОПУЩЕН", 0, -14);
      octx.font = "900 17px Georgia, 'Times New Roman', serif";
      octx.fillText("В 2027", 0, 6);
      octx.font = "700 13px Georgia, 'Times New Roman', serif";
      octx.fillText("ГОД", 0, 26);
      octx.restore();

      octx.restore();
    }

    function goToDay30() {
      forceCloseAllModals();

      const pagesEl = document.getElementById("pages");
      if (pagesEl && !pagesEl.classList.contains("is-open")) {
        pagesEl.classList.add("is-open");
      }

      setTimeout(() => {
        const carouselEl = document.getElementById("adventCarousel");
        const col30 = carouselEl ? carouselEl.querySelector('.advent-column[data-day="30"]') : null;
        if (carouselEl && col30) {
          const targetScroll =
            col30.offsetLeft - carouselEl.clientWidth / 2 + col30.offsetWidth / 2;
          carouselEl.scrollTo({ left: Math.max(0, targetScroll), behavior: "smooth" });
        }
        const gift30 = col30 ? col30.querySelector(".gift-wrap") : null;
        const content30 = col30 ? col30.querySelector(".advent-card-content") : null;
        setTimeout(() => {
          if (gift30) gift30.click();
          else if (content30) content30.click();
        }, 360);
      }, 180);
    }

    function startTransition() {
      if (window.__d31TransitionRunning) return;
      window.__d31TransitionRunning = true;
      window.__d31SceneAudioActive = true;

      silenceAllSiteMedia();
      markTransitionDone();
      forceCloseAllModals();

      const audio = createSceneAudio();

      const pagesEl = document.getElementById("pages");
      const wrapperEl = document.getElementById("adventWrapper");
      const carouselEl = document.getElementById("adventCarousel");
      if (pagesEl && !pagesEl.classList.contains("is-open")) {
        pagesEl.classList.add("is-open");
      }

      const oldFallLayer = document.getElementById("d31FallingLayer");
      if (oldFallLayer) oldFallLayer.remove();
      const fallLayer = document.createElement("div");
      fallLayer.id = "d31FallingLayer";
      fallLayer.style.cssText =
        "position:fixed;inset:0;z-index:2;pointer-events:none;overflow:hidden;";
      document.body.insertBefore(fallLayer, pagesEl ? pagesEl.nextSibling : null);

      const oldScene = document.getElementById("d31Scene");
      if (oldScene) oldScene.remove();

      const scene = document.createElement("div");
      scene.id = "d31Scene";
      scene.innerHTML = `
        <style>
          #d31Scene {
            position: fixed;
            inset: 0;
            z-index: 9999;
            pointer-events: none;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            background: transparent;
            opacity: 1;
            transition: background 0.85s ease, opacity 0.85s ease;
          }
          #d31Scene.has-bg {
            background: radial-gradient(circle at 50% 45%, #2b1526 0%, #0b0d1b 65%, #04050b 100%);
          }
          #d31Scene.is-out {
            opacity: 0;
          }
          .d31-clock-box {
            position: relative;
            z-index: 20;
            width: 196px;
            height: 196px;
            border-radius: 50%;
            box-shadow: 0 18px 46px rgba(0, 0, 0, 0.65);
            opacity: 0;
            transform: scale(0.94);
            transition: opacity 0.55s ease, transform 0.55s ease;
          }
          .d31-clock-box.is-visible {
            opacity: 1;
            transform: scale(1);
          }
          .d31-clock-box.is-hidden {
            opacity: 0;
            transform: scale(0.92);
          }
          .d31-clock-box svg {
            width: 100%;
            height: 100%;
            display: block;
          }
          .d31-ticket-box {
            position: relative;
            z-index: 25;
            width: min(352px, 88vw);
            aspect-ratio: 16 / 8;
            display: none;
          }
          .d31-ticket-box.is-show {
            display: block;
          }
          #d31TicketCanvas {
            width: 100%;
            height: 100%;
            display: block;
            border-radius: 16px;
          }
          .d31-welcome-center {
            position: fixed;
            inset: 0;
            z-index: 30;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 0 24px;
            font-family: Georgia, "Times New Roman", serif;
            font-style: italic;
            font-size: clamp(1.85rem, 7.8vw, 2.85rem);
            font-weight: 700;
            letter-spacing: 0.03em;
            color: #fff7dc;
            text-align: center;
            text-shadow:
              0 0 18px rgba(250, 204, 21, 0.65),
              0 0 42px rgba(245, 158, 11, 0.45),
              0 6px 24px rgba(0, 0, 0, 0.75);
            opacity: 0;
            transform: scale(0.94);
            transition: opacity 0.85s ease, transform 0.85s ease;
          }
          .d31-welcome-center.is-show {
            opacity: 1;
            transform: scale(1);
          }
          .d31-card-falling {
            position: fixed !important;
            margin: 0 !important;
            pointer-events: none !important;
            transform-origin: 50% 0% !important;
            transition: transform ${CARD_FALL_MS}ms cubic-bezier(0.32, 0.08, 0.72, 0.95), opacity ${CARD_FALL_MS}ms ease-in !important;
          }
        </style>
        <div class="d31-clock-box" id="d31ClockBox">${buildWallClockSVG()}</div>
        <div class="d31-ticket-box" id="d31TicketBox">
          <canvas id="d31TicketCanvas" width="704" height="352"></canvas>
        </div>
        <div class="d31-welcome-center" id="d31WelcomeText">Добро пожаловать в 2027</div>
      `;
      document.body.appendChild(scene);

      const clockBox = scene.querySelector("#d31ClockBox");
      const hourHand = scene.querySelector("#d31HourHand");
      const minHand = scene.querySelector("#d31MinHand");
      const secHand = scene.querySelector("#d31SecHand");
      const ticketBox = scene.querySelector("#d31TicketBox");
      const welcomeText = scene.querySelector("#d31WelcomeText");
      const canvas = scene.querySelector("#d31TicketCanvas");
      const ctx = canvas.getContext("2d");
      const ticketNo = getTicketNumber();

      const columns = carouselEl
        ? Array.from(carouselEl.querySelectorAll(".advent-column")).filter((col) => {
            const d = Number(col.dataset.day);
            return d >= 9 && d <= 29;
          })
        : [];

      const cardsQueue = columns.flatMap((col) => Array.from(col.querySelectorAll(".advent-card")));
      const totalCards = Math.max(1, cardsQueue.length);
      const totalDurationMs = totalCards * CARD_FALL_MS;

      let current = 0;
      let finishTimer = null;
      let stepTimer = null;
      let clockStartTs = 0;
      let clockRafId = 0;
      let clockActive = false;

      function applyClockAngle(deg) {
        const clamped = Math.min(360, Math.max(0, deg));
        if (hourHand) hourHand.style.transform = `rotate(${clamped.toFixed(3)}deg)`;
        if (minHand) minHand.style.transform = `rotate(${clamped.toFixed(3)}deg)`;
        if (secHand) secHand.style.transform = `rotate(${clamped.toFixed(3)}deg)`;
      }

      function tickClockSmooth(now) {
        if (!clockActive) return;
        silenceAllSiteMedia();
        const progress = Math.min(1, (now - clockStartTs) / totalDurationMs);
        applyClockAngle(progress * 360);
        if (progress < 1) {
          clockRafId = requestAnimationFrame(tickClockSmooth);
        }
      }

      function cleanupAndFinish() {
        clearTimeout(finishTimer);
        clearTimeout(stepTimer);
        clockActive = false;
        cancelAnimationFrame(clockRafId);
        audio.destroyForever();
        forceCloseAllModals();
        applyTimerBlockOnly();
        scene.classList.add("is-out");
        setTimeout(() => {
          scene.remove();
          fallLayer.remove();
          window.__d31TransitionRunning = false;
        }, 850);
      }

      function runTicketBurn() {
        clockActive = false;
        cancelAnimationFrame(clockRafId);
        audio.stopTicking();
        applyClockAngle(360);
        clockBox.classList.add("is-hidden");

        setTimeout(() => {
          scene.classList.add("has-bg");
          ticketBox.classList.add("is-show");
          audio.startBurnSound();

          const off = document.createElement("canvas");
          off.width = canvas.width;
          off.height = canvas.height;
          const octx = off.getContext("2d");

          let burn = 0;
          const embers = [];
          let rafId = 0;

          function draw(now) {
            const w = canvas.width;
            const h = canvas.height;
            ctx.clearRect(0, 0, w, h);

            if (burn < 1) {
              octx.clearRect(0, 0, w, h);
              drawGradientTicketWithoutStub(octx, w, h, ticketNo);

              const cutX = w * (1 - burn);
              octx.globalCompositeOperation = "destination-out";
              octx.fillRect(cutX, 0, w - cutX + 12, h);

              const edgeGrad = octx.createLinearGradient(cutX - 40, 0, cutX + 10, 0);
              edgeGrad.addColorStop(0, "rgba(0,0,0,0)");
              edgeGrad.addColorStop(1, "rgba(0,0,0,0.88)");
              octx.fillStyle = edgeGrad;
              octx.fillRect(cutX - 40, 0, 50, h);
              octx.globalCompositeOperation = "source-over";

              ctx.drawImage(off, 0, 0);

              const flameGrad = ctx.createLinearGradient(cutX - 20, 0, cutX + 12, 0);
              flameGrad.addColorStop(0, "rgba(251, 146, 60, 0)");
              flameGrad.addColorStop(0.6, "rgba(251, 146, 60, 0.92)");
              flameGrad.addColorStop(1, "rgba(254, 240, 138, 0)");
              ctx.fillStyle = flameGrad;
              ctx.fillRect(cutX - 20, 8, 32, h - 16);

              for (let i = 0; i < 8; i++) {
                embers.push({
                  x: cutX + (Math.random() - 0.5) * 18,
                  y: 12 + Math.random() * (h - 24),
                  vx: 0.7 + Math.random() * 2.2,
                  vy: -1.2 - Math.random() * 2.4,
                  r: 2 + Math.random() * 3,
                  life: 1,
                });
              }

              burn = Math.min(1, burn + 0.012);
            }

            for (let i = embers.length - 1; i >= 0; i--) {
              const p = embers[i];
              p.x += p.vx + Math.sin(now * 0.01 + i) * 0.5;
              p.y += p.vy;
              p.life -= 0.022;
              if (p.life <= 0) {
                embers.splice(i, 1);
                continue;
              }
              ctx.fillStyle = `rgba(253, 224, 71, ${p.life})`;
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
              ctx.fill();
            }

            if (burn < 1 || embers.length > 0) {
              rafId = requestAnimationFrame(draw);
            } else {
              audio.stopBurnSound();
              ticketBox.classList.remove("is-show");
              welcomeText.classList.add("is-show");
              finishTimer = setTimeout(cleanupAndFinish, 5000);
            }
          }

          rafId = requestAnimationFrame(draw);
        }, 650);
      }

      function dropNextCard() {
        if (current >= cardsQueue.length) {
          runTicketBurn();
          return;
        }

        const card = cardsQueue[current];
        const col = card.closest(".advent-column");
        const isLowerDoubleCard =
          card.classList.contains("advent-card--secondary") || card.dataset.slot !== "1";

        const rect = card.getBoundingClientRect();
        const prevThread = isLowerDoubleCard ? card.previousElementSibling : null;
        const attachTop =
          prevThread && prevThread.classList.contains("advent-pair-thread")
            ? prevThread.getBoundingClientRect().top
            : rect.top;

        card
          .querySelectorAll(".advent-card-thread, .advent-card-point, .advent-pair-thread")
          .forEach((n) => {
            n.style.opacity = "0";
          });

        card.classList.add("d31-card-falling");
        card.style.left = `${rect.left}px`;
        card.style.top = `${attachTop}px`;
        card.style.width = `${rect.width}px`;
        card.style.height = `${rect.bottom - attachTop}px`;
        card.style.transform = "translate3d(0, 0, 0) rotate(0deg)";
        fallLayer.appendChild(card);

        const snowdriftEl = wrapperEl ? wrapperEl.querySelector(".advent-snowdrifts") : null;
        const driftTop = snowdriftEl ? snowdriftEl.getBoundingClientRect().top : window.innerHeight;
        const dropY = Math.max(window.innerHeight - attachTop + 120, driftTop - attachTop + 90);
        const tilt = (current % 2 === 0 ? 1 : -1) * 7;

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            card.style.transform = `translate3d(0, ${dropY}px, 0) rotate(${tilt}deg)`;
            card.style.opacity = "0.15";
          });
        });

        current += 1;

        stepTimer = setTimeout(() => {
          card.remove();

          const nextCard = cardsQueue[current];
          const nextCol = nextCard ? nextCard.closest(".advent-column") : null;
          if (carouselEl && nextCol && nextCol !== col) {
            const targetScroll =
              nextCol.offsetLeft - carouselEl.clientWidth / 2 + nextCol.offsetWidth / 2;
            carouselEl.scrollTo({ left: Math.max(0, targetScroll), behavior: "smooth" });
            stepTimer = setTimeout(dropNextCard, 420);
          } else {
            dropNextCard();
          }
        }, CARD_FALL_MS);
      }

      if (carouselEl && columns.length > 0) {
        const firstCol = columns[0];
        const targetScroll =
          firstCol.offsetLeft - carouselEl.clientWidth / 2 + firstCol.offsetWidth / 2;
        carouselEl.scrollTo({ left: Math.max(0, targetScroll), behavior: "smooth" });
      }

      stepTimer = setTimeout(() => {
        applyClockAngle(0);
        clockBox.classList.add("is-visible");
        clockStartTs = performance.now();
        clockActive = true;
        audio.startTicking();
        clockRafId = requestAnimationFrame(tickClockSmooth);
        dropNextCard();
      }, 650);
    }

    if (!hasGoldenTicket()) {
      container.innerHTML = `
        <div style="display:flex;flex-direction:column;align-items:center;gap:14px;padding:14px;border-radius:16px;background:rgba(251,191,36,0.12);border:1px solid rgba(251,191,36,0.4);">
          <div style="font-size:0.95rem;color:#fff8e7;line-height:1.45;">
            Сначала забери Золотой билет в 30-м дне, чтобы открыть переход в 2027 год.
          </div>
          <button type="button" id="d31To30" style="padding:10px 20px;border-radius:999px;border:none;background:#f59e0b;color:#1f1105;font-weight:700;cursor:pointer;">
            К 30 декабря
          </button>
        </div>
      `;
      const btn30 = container.querySelector("#d31To30");
      if (btn30) btn30.addEventListener("click", goToDay30);
      return;
    }

    container.innerHTML = `
      <button type="button" id="d31To2027" style="
        padding: 13px 28px;
        border-radius: 999px;
        border: 1px solid rgba(253, 224, 71, 0.75);
        background: linear-gradient(135deg, #b45309 0%, #f59e0b 55%, #fef08a 100%);
        color: #1f1105;
        font-weight: 800;
        font-size: 1rem;
        cursor: pointer;
        box-shadow: 0 10px 26px rgba(245, 158, 11, 0.35);
      ">В 2027</button>
    `;

    const btn2027 = container.querySelector("#d31To2027");
    if (btn2027) btn2027.addEventListener("click", startTransition);
  },
};

(function restoreTimerOnlyForever() {
  function isMutedForever() {
    try {
      return localStorage.getItem("advent_2027_audio_muted") === "1";
    } catch (_) {
      return false;
    }
  }

  function silenceAllMediaForever() {
    if (!isMutedForever()) return;

    if (typeof window.setModalRadioPaused === "function") {
      try {
        window.setModalRadioPaused(true, { smoothFade: false });
      } catch (_) {}
    }

    document.querySelectorAll("audio, video").forEach((el) => {
      try {
        el.muted = true;
        el.volume = 0;
        el.pause();
      } catch (_) {}
    });

    if (!window.__d31MediaGuardInstalled) {
      window.__d31MediaGuardInstalled = true;

      const origPlay = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function () {
        if (window.__d31SceneAudioActive || isMutedForever()) {
          try {
            this.muted = true;
            this.volume = 0;
          } catch (_) {}
          return Promise.resolve();
        }
        return origPlay.apply(this, arguments);
      };

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx && AudioCtx.prototype.resume) {
        const origResume = AudioCtx.prototype.resume;
        AudioCtx.prototype.resume = function () {
          if (window.__d31SceneAudioActive || isMutedForever()) {
            return Promise.resolve();
          }
          return origResume.apply(this, arguments);
        };
      }
    }
  }

  function apply() {
    silenceAllMediaForever();

    try {
      if (localStorage.getItem("advent_2027_transition_done") !== "1") return;
    } catch (_) {
      return;
    }

    const pagesEl = document.getElementById("pages");
    if (pagesEl) {
      pagesEl.classList.remove("is-open");
      pagesEl.style.opacity = "1";
      pagesEl.style.pointerEvents = "auto";
    }

    const adventPage = document.querySelector(".page-advent");
    if (adventPage) {
      adventPage.style.display = "none";
      adventPage.style.pointerEvents = "none";
    }

    const timerPage = document.querySelector(".page-timer");
    if (timerPage) {
      timerPage.style.display = "flex";
      timerPage.style.transform = "translateY(0)";
      timerPage.style.opacity = "1";
      timerPage.style.pointerEvents = "auto";
    }

    [
      "#timerSnowflakes",
      "#timerRocketLayer",
      "#timerRocketBurstLayer",
      ".timer-snowdrift",
    ].forEach((sel) => {
      document.querySelectorAll(sel).forEach((el) => {
        el.style.display = "none";
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", apply);
  } else {
    apply();
  }
})();