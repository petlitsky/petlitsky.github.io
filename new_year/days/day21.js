window.ADVENT_DAY_21 = {
  text: "Новогодняя лотерея",
  icon: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="14" width="48" height="36" rx="6" fill="#f5ebd6" stroke="#c99b4e" stroke-width="2.5"/>
      <rect x="16" y="22" width="32" height="20" rx="3" fill="#9aa4b2"/>
      <circle cx="46" cy="42" r="10" fill="#d97736" stroke="#fde68a" stroke-width="2"/>
    </svg>
  `,
  renderModal(container) {
    const STORAGE_KEY = "advent_day21_lottery_2027_single_v1";

    const PRIZES = [
      { symbols: ["🍊", "🍊", "🍊"], title: "Три мандарина к счастью", badge: "Безлимит на удачу в 2027 году" },
      { symbols: ["⭐", "⭐", "⭐"], title: "Звёздный расклад", badge: "Счастливый билет на исполнение желания" },
      { symbols: ["🎄", "🎄", "🎄"], title: "Лесной джекпот", badge: "Главный по оливье и уюту" },
      { symbols: ["❄️", "❄️", "❄️"], title: "Хрустальный бонус", badge: "Спокойные каникулы без будильников" },
      { symbols: ["🔔", "🔔", "🔔"], title: "Праздничный звон", badge: "Неожиданные хорошие новости в 2027-м" },
      { symbols: ["🎁", "🎁", "🎁"], title: "Тройной сюрприз", badge: "Подарки без повода весь год" },
      { symbols: ["🕯️", "🕯️", "🕯️"], title: "Тёплый огонёк", badge: "Домашний уют в любую метель" },
      { symbols: ["🍪", "🍪", "🍪"], title: "Пряничный запас", badge: "Сладости без угрызений совести" },
      { symbols: ["☕", "☕", "☕"], title: "Пряный глоток", badge: "Идеальное утро каждый день" },
      { symbols: ["🥂", "🥂", "🥂"], title: "Золотой тост", badge: "Повод отпраздновать каждую пятницу" },
      { symbols: ["🧤", "🧤", "🧤"], title: "Мягкая защита", badge: "Никаких холодных ветров и драм" },
      { symbols: ["🎿", "🎿", "🎿"], title: "Лёгкий спуск", badge: "Стремительный взлёт в делах" },
      { symbols: ["🛷", "🛷", "🛷"], title: "С ветерком", badge: "Успевать всё с улыбкой" },
      { symbols: ["⛄", "⛄", "⛄"], title: "Снежный авторитет", badge: "Непоколебимое спокойствие" },
      { symbols: ["🧦", "🧦", "🧦"], title: "Полный носок", badge: "Мелкие радости на каждом шагу" },
      { symbols: ["🎀", "🎀", "🎀"], title: "Идеальный бант", badge: "Красивые совпадения в 2027 году" },
      { symbols: ["✨", "✨", "✨"], title: "Бенгальский блеск", badge: "Яркие идеи без выгорания" },
      { symbols: ["🌙", "🌙", "🌙"], title: "Тихая ночь", badge: "Глубокий сон и бодрые подъёмы" },
      { symbols: ["🎶", "🎶", "🎶"], title: "Новогодний плейлист", badge: "Саундтрек года в мажоре" },
      { symbols: ["🚂", "🚂", "🚂"], title: "Экспресс удачи", badge: "Зелёный свет на всех маршрутах" },
      { symbols: ["🧸", "🧸", "🧸"], title: "Плюшевый иммунитет", badge: "Бережное отношение к себе" },
      { symbols: ["🍫", "🍫", "🍫"], title: "Горький люкс", badge: "Вкусные победы в 2027-м" },
      { symbols: ["🧁", "🧁", "🧁"], title: "Кексовый бонус", badge: "Маленькие праздники по средам" },
      { symbols: ["🎇", "🎇", "🎇"], title: "Салют в честь тебя", badge: "Громкие аплодисменты за смелость" },
      { symbols: ["🪩", "🪩", "🪩"], title: "Диско-шар", badge: "Танцы даже в очереди за кофе" },
      { symbols: ["📚", "📚", "📚"], title: "Глава мечты", badge: "Вдохновляющие открытия года" },
      { symbols: ["🧳", "🧳", "🧳"], title: "Чемодан настроения", badge: "Незабываемая поездка в 2027 году" },
      { symbols: ["📸", "📸", "📸"], title: "Удачный кадр", badge: "Лучшие моменты в фокусе" },
      { symbols: ["🧭", "🧭", "🧭"], title: "Верный компас", badge: "Точное попадание в цель" },
      { symbols: ["🍀", "🍀", "🍀"], title: "Зелёный клевер", badge: "Подозрительно хорошее везение" },
      { symbols: ["👑", "👑", "👑"], title: "Корона вечера", badge: "Главный герой новогодней истории" },
      { symbols: ["💎", "💎", "💎"], title: "Алмазный резерв", badge: "Редкие шансы — только твои" },
      { symbols: ["🔥", "🔥", "🔥"], title: "Тёплый импульс", badge: "Энергии хватит на всё задуманное" },
      { symbols: ["🌈", "🌈", "🌈"], title: "После метели", badge: "Солнечные дни в нужный момент" },
      { symbols: ["🕊️", "🕊️", "🕊️"], title: "Мирный знак", badge: "Гармония в доме и мыслях" },
      { symbols: ["💌", "💌", "💌"], title: "Тёплое письмо", badge: "Неожиданные слова поддержки" },
      { symbols: ["🕰️", "🕰️", "🕰️"], title: "Точный бой курантов", badge: "Идеальный тайминг весь год" },
      { symbols: ["🎭", "🎭", "🎭"], title: "Праздничный сюжет", badge: "Повороты только к лучшему" },
      { symbols: ["🥧", "🥧", "🥧"], title: "Домашний пирог", badge: "Гостеприимство и щедрость" },
      { symbols: ["🌟", "🌟", "🌟"], title: "Суперзвезда 2027", badge: "Абсолютный джекпот года" },
    ];

    function randomSerial() {
      const n = Math.floor(100000 + Math.random() * 900000);
      return `№ 2027-${n}`;
    }

    function pickPrize() {
      return PRIZES[Math.floor(Math.random() * PRIZES.length)];
    }

    function saveTicket(ticket) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(ticket));
      } catch (_) {}
    }

    function loadTicket() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.prize && Array.isArray(parsed.prize.symbols)) {
            return {
              serial: parsed.serial || randomSerial(),
              prize: parsed.prize,
              revealed: Boolean(parsed.revealed),
            };
          }
        }
      } catch (_) {}

      const fresh = {
        serial: randomSerial(),
        prize: pickPrize(),
        revealed: false,
      };
      saveTicket(fresh);
      return fresh;
    }

    let ticket = loadTicket();

    // --- Лёгкий Web Audio «шуршатель» для монетки ---
    let audioCtx = null;
    let noiseBuffer = null;
    let lastSoundAt = 0;

    function playScratchSound() {
      const nowMs = performance.now();
      if (nowMs - lastSoundAt < 75) return;
      lastSoundAt = nowMs;

      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;

      try {
        if (!audioCtx) audioCtx = new Ctx();
        if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});

        if (!noiseBuffer) {
          const len = Math.floor(audioCtx.sampleRate * 0.12);
          noiseBuffer = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
          const ch = noiseBuffer.getChannelData(0);
          for (let i = 0; i < len; i++) {
            ch[i] = (Math.random() * 2 - 1) * (1 - i / len);
          }
        }

        const src = audioCtx.createBufferSource();
        src.buffer = noiseBuffer;

        const filter = audioCtx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.value = 2400 + Math.random() * 1400;
        filter.Q.value = 1.2;

        const gain = audioCtx.createGain();
        gain.gain.setValueAtTime(0.055, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.11);

        src.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);
        src.start();
      } catch (_) {}
    }

    container.innerHTML = `
      <style>
        .ny-lottery {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
          padding: 6px 4px 10px;
          user-select: none;
          -webkit-user-select: none;
        }
        .ny-ticket {
          position: relative;
          width: 100%;
          max-width: 390px;
          border-radius: 20px;
          padding: 18px 18px 20px;
          background:
            radial-gradient(circle at 15% 15%, rgba(255, 255, 255, 0.7), transparent 45%),
            linear-gradient(160deg, #fbf4e4 0%, #efe1c2 55%, #e3cfa6 100%);
          color: #2b1d12;
          border: 2px solid #c69a4b;
          box-shadow:
            0 18px 40px rgba(0, 0, 0, 0.45),
            inset 0 0 0 4px rgba(27, 94, 62, 0.16);
          overflow: hidden;
          transition: box-shadow 0.45s ease, transform 0.35s ease;
        }
        .ny-ticket.is-won {
          box-shadow:
            0 0 0 2px #f6c975,
            0 0 34px rgba(246, 201, 117, 0.55),
            0 20px 44px rgba(0, 0, 0, 0.5);
        }
        .ny-ticket-boughs {
          position: absolute;
          inset: 6px;
          pointer-events: none;
          z-index: 1;
        }
        .ny-ticket-head {
          position: relative;
          z-index: 2;
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 8px;
          border-bottom: 1px dashed rgba(110, 72, 32, 0.45);
          padding-bottom: 8px;
          margin-bottom: 12px;
        }
        .ny-ticket-brand {
          font-family: Georgia, "Times New Roman", serif;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          font-size: 0.92rem;
          color: #165b3c;
        }
        .ny-ticket-serial {
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 0.78rem;
          color: #6b4423;
        }
        .ny-scratch-stage {
          position: relative;
          z-index: 2;
          height: 158px;
          border-radius: 14px;
          overflow: hidden;
          border: 1.5px solid rgba(133, 94, 42, 0.5);
          background: linear-gradient(180deg, #fffdf7 0%, #f7ebd2 100%);
          touch-action: none;
        }
        .ny-prize-layer {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 12px 14px;
          text-align: center;
          gap: 6px;
        }
        .ny-symbols {
          font-size: 2.1rem;
          letter-spacing: 0.25em;
          line-height: 1.15;
        }
        .ny-prize-title {
          font-family: Georgia, "Times New Roman", serif;
          font-weight: 700;
          font-size: 1rem;
          color: #7f1d1d;
        }
        .ny-prize-badge {
          font-size: 0.86rem;
          font-weight: 600;
          color: #14532d;
          background: rgba(246, 201, 117, 0.35);
          border: 1px solid rgba(180, 130, 45, 0.45);
          border-radius: 999px;
          padding: 3px 10px;
        }
        .ny-scratch-canvas {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          cursor: none;
          transition: opacity 0.55s ease;
        }
        .ny-scratch-canvas.is-fading {
          opacity: 0;
          pointer-events: none;
        }
        .ny-shards-canvas {
          position: absolute;
          inset: -10px;
          width: calc(100% + 20px);
          height: calc(100% + 20px);
          pointer-events: none;
          z-index: 4;
        }
        .ny-coin-cursor {
          position: fixed;
          width: 34px;
          height: 34px;
          margin-left: -17px;
          margin-top: -17px;
          border-radius: 50%;
          background: radial-gradient(circle at 30% 30%, #f59e0b 0%, #c2591f 62%, #7c2d12 100%);
          border: 2px solid #fde68a;
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.45);
          pointer-events: none;
          z-index: 9999;
          display: none;
          align-items: center;
          justify-content: center;
          font-size: 0.72rem;
          font-weight: 800;
          color: #fef3c7;
        }
      </style>

      <div class="ny-lottery">
        <div class="ny-ticket" id="nyTicket">
          <svg class="ny-ticket-boughs" viewBox="0 0 390 230" preserveAspectRatio="none" aria-hidden="true">
            <path d="M16 32 Q60 12 110 22 M374 32 Q330 12 280 22 M16 198 Q60 218 110 208 M374 198 Q330 218 280 208"
              stroke="#1b6b45" stroke-width="6" stroke-linecap="round" fill="none" opacity="0.55"/>
            <path d="M22 24 L42 36 M48 18 L66 32 M368 24 L348 36 M342 18 L324 32 M22 206 L42 194 M368 206 L348 194"
              stroke="#2a8c5c" stroke-width="3.5" stroke-linecap="round" opacity="0.7"/>
          </svg>

          <div class="ny-ticket-head">
            <span class="ny-ticket-brand">Лотерея · 2027</span>
            <span class="ny-ticket-serial" id="nySerial"></span>
          </div>

          <div class="ny-scratch-stage" id="nyStage">
            <div class="ny-prize-layer">
              <div class="ny-symbols" id="nySymbols"></div>
              <div class="ny-prize-title" id="nyPrizeTitle"></div>
              <div class="ny-prize-badge" id="nyPrizeBadge"></div>
            </div>
            <canvas class="ny-scratch-canvas" id="nyScratchCanvas"></canvas>
          </div>
          <canvas class="ny-shards-canvas" id="nyShardsCanvas"></canvas>
        </div>
      </div>

      <div class="ny-coin-cursor" id="nyCoin">₽</div>
    `;

    const ticketEl = container.querySelector("#nyTicket");
    const stageEl = container.querySelector("#nyStage");
    const scratchCanvas = container.querySelector("#nyScratchCanvas");
    const shardsCanvas = container.querySelector("#nyShardsCanvas");
    const coinEl = container.querySelector("#nyCoin");
    const serialEl = container.querySelector("#nySerial");
    const symbolsEl = container.querySelector("#nySymbols");
    const prizeTitleEl = container.querySelector("#nyPrizeTitle");
    const prizeBadgeEl = container.querySelector("#nyPrizeBadge");

    const scratchCtx = scratchCanvas.getContext("2d", { willReadFrequently: true });
    const shardsCtx = shardsCanvas.getContext("2d");

    let isDrawing = false;
    let lastPt = null;
    let shards = [];
    let shardsRaf = null;
    let checkCounter = 0;

    function spawnShards(x, y, count = 7) {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.1 + Math.random() * 2.8;
        shards.push({
          x: x + 10,
          y: y + 10,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          size: 2.2 + Math.random() * 3.4,
          rot: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.25,
          alpha: 1,
          color: Math.random() > 0.35 ? "#cbd5e1" : "#f1f5f9",
        });
      }
      if (!shardsRaf) {
        shardsRaf = requestAnimationFrame(stepShards);
      }
    }

    function stepShards() {
      shardsCtx.clearRect(0, 0, shardsCanvas.width, shardsCanvas.height);
      const next = [];
      for (const s of shards) {
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.14;
        s.rot += s.vr;
        s.alpha -= 0.032;
        if (s.alpha > 0.02) {
          shardsCtx.save();
          shardsCtx.globalAlpha = s.alpha;
          shardsCtx.translate(s.x, s.y);
          shardsCtx.rotate(s.rot);
          shardsCtx.fillStyle = s.color;
          shardsCtx.fillRect(-s.size / 2, -s.size / 2, s.size, s.size * 0.7);
          shardsCtx.restore();
          next.push(s);
        }
      }
      shards = next;
      if (shards.length > 0) {
        shardsRaf = requestAnimationFrame(stepShards);
      } else {
        shardsRaf = null;
      }
    }

    function paintFoil(w, h) {
      const grad = scratchCtx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#b8c2cc");
      grad.addColorStop(0.35, "#dce3ea");
      grad.addColorStop(0.65, "#9aa5b1");
      grad.addColorStop(1, "#cfd7e0");

      scratchCtx.globalCompositeOperation = "source-over";
      scratchCtx.fillStyle = grad;
      scratchCtx.fillRect(0, 0, w, h);

      for (let i = 0; i < 650; i++) {
        const px = Math.random() * w;
        const py = Math.random() * h;
        scratchCtx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.22)" : "rgba(51,65,85,0.12)";
        scratchCtx.fillRect(px, py, 2, 2);
      }

      scratchCtx.fillStyle = "#334155";
      scratchCtx.font = "700 14px Georgia, serif";
      scratchCtx.textAlign = "center";
      scratchCtx.fillText("СОТРИТЕ МОНЕТКОЙ", w / 2, h / 2 - 4);
      scratchCtx.font = "500 11px system-ui, sans-serif";
      scratchCtx.fillStyle = "#475569";
      scratchCtx.fillText("Нужно стереть ~65% покрытия", w / 2, h / 2 + 16);
    }

    function resizeCanvases() {
      const rect = stageEl.getBoundingClientRect();
      const w = Math.max(220, Math.round(rect.width));
      const h = Math.max(120, Math.round(rect.height));

      scratchCanvas.width = w;
      scratchCanvas.height = h;
      shardsCanvas.width = w + 20;
      shardsCanvas.height = h + 20;

      scratchCanvas.classList.remove("is-fading");
      if (ticket.revealed) {
        scratchCanvas.classList.add("is-fading");
      } else {
        paintFoil(w, h);
      }
    }

    function getClearedRatio() {
      const w = scratchCanvas.width;
      const h = scratchCanvas.height;
      const img = scratchCtx.getImageData(0, 0, w, h).data;
      let transparent = 0;
      let sampled = 0;
      for (let i = 3; i < img.length; i += 16) {
        sampled++;
        if (img[i] < 40) transparent++;
      }
      return sampled ? transparent / sampled : 0;
    }

    function revealTicket() {
      if (ticket.revealed) return;
      ticket.revealed = true;
      saveTicket(ticket);
      scratchCanvas.classList.add("is-fading");
      ticketEl.classList.add("is-won");
      spawnShards(scratchCanvas.width / 2, scratchCanvas.height / 2, 26);
    }

    function scratchAt(clientX, clientY) {
      if (ticket.revealed) return;

      const rect = scratchCanvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      scratchCtx.globalCompositeOperation = "destination-out";
      scratchCtx.lineCap = "round";
      scratchCtx.lineJoin = "round";
      scratchCtx.lineWidth = 28;
      scratchCtx.strokeStyle = "rgba(0,0,0,1)";

      scratchCtx.beginPath();
      if (lastPt) {
        scratchCtx.moveTo(lastPt.x, lastPt.y);
        scratchCtx.lineTo(x, y);
      } else {
        scratchCtx.moveTo(x - 0.1, y);
        scratchCtx.lineTo(x, y);
      }
      scratchCtx.stroke();

      lastPt = { x, y };
      playScratchSound();
      spawnShards(x, y, 5);

      checkCounter++;
      if (checkCounter % 5 === 0 && getClearedRatio() >= 0.65) {
        revealTicket();
      }
    }

    function moveCoin(clientX, clientY, visible) {
      coinEl.style.display = visible ? "flex" : "none";
      if (visible) {
        coinEl.style.left = `${clientX}px`;
        coinEl.style.top = `${clientY}px`;
      }
    }

    serialEl.textContent = ticket.serial;
    symbolsEl.textContent = ticket.prize.symbols.join(" ");
    prizeTitleEl.textContent = ticket.prize.title;
    prizeBadgeEl.textContent = ticket.prize.badge;
    ticketEl.classList.toggle("is-won", Boolean(ticket.revealed));

    scratchCanvas.addEventListener("pointerdown", (e) => {
      isDrawing = true;
      lastPt = null;
      scratchCanvas.setPointerCapture(e.pointerId);
      moveCoin(e.clientX, e.clientY, true);
      scratchAt(e.clientX, e.clientY);
    });

    scratchCanvas.addEventListener("pointermove", (e) => {
      if (!isDrawing) return;
      moveCoin(e.clientX, e.clientY, true);
      scratchAt(e.clientX, e.clientY);
    });

    const stopScratch = () => {
      if (!isDrawing) return;
      isDrawing = false;
      lastPt = null;
      moveCoin(0, 0, false);
      if (!ticket.revealed && getClearedRatio() >= 0.65) {
        revealTicket();
      }
    };

    scratchCanvas.addEventListener("pointerup", stopScratch);
    scratchCanvas.addEventListener("pointercancel", stopScratch);
    scratchCanvas.addEventListener("pointerleave", () => {
      if (!isDrawing) moveCoin(0, 0, false);
    });

    requestAnimationFrame(resizeCanvases);
  },
};