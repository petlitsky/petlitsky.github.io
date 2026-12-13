(function () {
  const DB_NAME = "advent_day14_polaroid_db_v8";
  const STORE_NAME = "polaroids";
  const RECORD_KEY = "day14_current";
  const LS_FALLBACK_KEY = "advent_day14_polaroid_fallback_v8";
  const MAX_CAPTION_CHARS = 48;
  const VIBE_FONT_FAMILY = "'Caveat', 'Marck Script', 'Bad Script', 'Pacifico', cursive";

  const INTRO_AUDIO_SRC = "audio_days/day14.mp3";

  // Пословные таймкоды (в секундах) со знаками препинания
  const INTRO_WORDS = [
    { start: 0.000, end: 0.631, text: "Самое" },
    { start: 0.631, end: 1.078, text: "время" },
    { start: 1.078, end: 1.326, text: "на" },
    { start: 1.326, end: 1.772, text: "пару" },
    { start: 1.772, end: 2.219, text: "минут" },
    { start: 2.219, end: 2.850, text: "выдохнуть," },
    { start: 2.850, end: 3.508, text: "отвлечься" },
    { start: 3.508, end: 3.767, text: "от" },
    { start: 3.767, end: 4.026, text: "всей" },
    { start: 4.026, end: 4.684, text: "рутины," },
    { start: 4.684, end: 5.150, text: "задач" },
    { start: 5.150, end: 5.402, text: "и" },
    { start: 5.402, end: 6.391, text: "бесконечного" },
    { start: 6.391, end: 6.844, text: "бега" },
    { start: 6.844, end: 7.096, text: "по" },
    { start: 7.096, end: 7.550, text: "кругу" },
    { start: 7.550, end: 7.841, text: "и" },
    { start: 7.841, end: 8.786, text: "запечатлеть" },
    { start: 8.786, end: 9.310, text: "этот" },
    { start: 9.310, end: 9.835, text: "момент" },
    { start: 9.835, end: 10.126, text: "на" },
    { start: 10.126, end: 10.650, text: "память." },
    { start: 10.650, end: 11.349, text: "Неважно," },
    { start: 11.349, end: 11.845, text: "какой" },
    { start: 11.845, end: 12.544, text: "сегодня" },
    { start: 12.544, end: 12.819, text: "день" },
    { start: 12.819, end: 13.314, text: "шумный" },
    { start: 13.314, end: 13.809, text: "или" },
    { start: 13.809, end: 14.305, text: "совсем" },
    { start: 14.305, end: 14.800, text: "тихий:" },
    { start: 14.800, end: 15.395, text: "можно" },
    { start: 15.395, end: 16.235, text: "сфоткаться" },
    { start: 16.235, end: 17.075, text: "самому," },
    { start: 17.075, end: 17.670, text: "поймать" },
    { start: 17.670, end: 18.000, text: "кадр" },
    { start: 18.000, end: 18.246, text: "с" },
    { start: 18.246, end: 18.689, text: "другом," },
    { start: 18.689, end: 19.132, text: "близким" },
    { start: 19.132, end: 19.576, text: "или" },
    { start: 19.576, end: 20.201, text: "любимым" },
    { start: 20.201, end: 21.000, text: "человеком," },
    { start: 21.000, end: 21.484, text: "сделать" },
    { start: 21.484, end: 22.167, text: "смешную" },
    { start: 22.167, end: 22.850, text: "рожицу" },
    { start: 22.850, end: 23.333, text: "или" },
    { start: 23.333, end: 23.817, text: "просто" },
    { start: 23.817, end: 24.500, text: "сохранить" },
    { start: 24.500, end: 24.689, text: "то" },
    { start: 24.689, end: 25.431, text: "настроение," },
    { start: 25.431, end: 25.620, text: "с" },
    { start: 25.620, end: 26.101, text: "которым" },
    { start: 26.101, end: 26.289, text: "ты" },
    { start: 26.289, end: 26.630, text: "сейчас" },
    { start: 26.630, end: 26.971, text: "смотришь" },
    { start: 26.971, end: 27.159, text: "в" },
    { start: 27.159, end: 27.500, text: "экран." },
    { start: 27.500, end: 27.730, text: "Пусть" },
    { start: 27.730, end: 28.146, text: "этот" },
    { start: 28.146, end: 28.732, text: "небольшой" },
    { start: 28.732, end: 29.147, text: "снимок" },
    { start: 29.147, end: 29.896, text: "останется" },
    { start: 29.896, end: 30.311, text: "тёплым" },
    { start: 30.311, end: 30.727, text: "следом" },
    { start: 30.727, end: 31.313, text: "декабря," },
    { start: 31.313, end: 31.543, text: "к" },
    { start: 31.543, end: 32.292, text: "которому" },
    { start: 32.292, end: 32.707, text: "всегда" },
    { start: 32.707, end: 33.294, text: "приятно" },
    { start: 33.294, end: 33.880, text: "вернуться." }
  ];

  const PRESET_CAPTIONS = [
    "14 декабря · морозный вечер",
    "Тёплый кадр среди зимы",
    "Маленькое чудо декабря",
    "В ожидании новогодних огней",
    "Снег за окном и уют внутри",
    "Момент, который хочется сохранить",
    "Зимняя сказка на плёнке",
    "Немного волшебства в каждом дне",
    "Праздник уже близко",
    "Тепло там, где свои",
    "Хруст свежего снега",
    "Декабрьский настрой",
    "Искры зимнего вечера",
    "Сохранено в памяти",
    "Тихий час перед чудом",
    "Новогодний вайб поймали",
    "Свет гирлянд в темноте",
    "Зима умеет удивлять",
    "Тёплые воспоминания",
    "Ещё один счастливый кадр",
    "Поймали зимнее настроение",
    "Снежинки на удачу",
    "Уютный кадр дня",
    "Пусть этот вечер запомнится",
    "Зимний свет и тишина",
    "Навстречу Новому году",
    "Магия предпраздничных дней",
    "Кадр с зимним теплом",
    "Хороший момент прямо сейчас",
    "Декабрьская открытка",
    "Снегопад и хорошее настроение",
    "С любовью к зиме"
  ];

  const flipCamIconSvg = `
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M11 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5" />
      <path d="M13 5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5" />
      <polyline points="17 2 20 5 17 8" />
      <polyline points="7 22 4 19 7 16" />
    </svg>
  `;

  function dataUrlToBlobSync(dataUrl) {
    if (dataUrl instanceof Blob) return dataUrl;
    const parts = String(dataUrl).split(",");
    const mimeMatch = parts[0] && parts[0].match(/data:([^;]+);base64/);
    const mimeType = mimeMatch ? mimeMatch[1] : "image/png";
    const base64 = parts[1] || "";
    const binary = atob(base64);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new Blob([bytes], { type: mimeType });
  }

  function openShareSheetForPhoto(dataUrl, filename = "polaroid-14-december.png") {
    if (!dataUrl) return;

    const blob = dataUrlToBlobSync(dataUrl);
    const mimeType = blob.type || "image/png";
    const file = new File([blob], filename, { type: mimeType });

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      const canShareFiles =
        typeof navigator.canShare !== "function" || navigator.canShare({ files: [file] });

      if (canShareFiles) {
        navigator.share({ files: [file], title: filename }).catch((err) => {
          if (err && err.name !== "AbortError") {
            console.warn("navigator.share error:", err);
          }
        });
        return;
      }
    }

    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
  }

  function ensureVibeFontLink() {
    if (document.getElementById("day14VibeFontLink")) return;
    const link = document.createElement("link");
    link.id = "day14VibeFontLink";
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Marck+Script&display=swap";
    document.head.appendChild(link);
  }

  function sanitizeCaptionInput(val) {
    if (val === undefined || val === null) return "";
    return String(val).replace(/\s+/g, " ").trim().slice(0, MAX_CAPTION_CHARS);
  }

  function pickRandomCaption() {
    const idx = Math.floor(Math.random() * PRESET_CAPTIONS.length);
    return sanitizeCaptionInput(PRESET_CAPTIONS[idx]);
  }

  function formatDateTimeStamp(date = new Date()) {
    const dd = String(date.getDate()).padStart(2, "0");
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const yyyy = String(date.getFullYear());
    const hh = String(date.getHours()).padStart(2, "0");
    const min = String(date.getMinutes()).padStart(2, "0");
    return `${dd}.${mm}.${yyyy} ${hh}:${min}`;
  }

  function splitIntoTwoLines(ctx, text, maxWidth) {
    const raw = sanitizeCaptionInput(text);
    if (!raw) return [pickRandomCaption()];

    const words = raw.split(" ").filter(Boolean);
    const lines = [];
    let current = "";

    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) {
          lines.push(current);
          current = word;
          if (lines.length === 2) break;
        } else {
          let part = word;
          while (part.length > 1 && ctx.measureText(part).width > maxWidth) {
            part = part.slice(0, -1);
          }
          lines.push(part || "");
          current = "";
          if (lines.length === 2) break;
        }
      }
    }

    if (lines.length < 2 && current) {
      lines.push(current);
    }

    if (lines.length === 2 && lines[1]) {
      let second = String(lines[1]);
      while (second.length > 1 && ctx.measureText(second).width > maxWidth) {
        second = second.slice(0, -1).trimEnd();
      }
      lines[1] = second;
    }

    return lines.slice(0, 2).filter((line) => typeof line === "string" && line.length > 0);
  }

  function playShutterClick() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    try {
      const ctx = new Ctx();
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      const now = ctx.currentTime;
      const len = Math.floor(ctx.sampleRate * 0.055);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.22));
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1600, now);
      filter.Q.setValueAtTime(1.8, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(now);
    } catch (_) {}
  }

  function openPolaroidDb() {
    return new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) {
        reject(new Error("IndexedDB unavailable"));
        return;
      }
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function savePolaroidToBrowser(record) {
    try {
      const db = await openPolaroidDb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).put(record, RECORD_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      try {
        localStorage.removeItem(LS_FALLBACK_KEY);
      } catch (_) {}
      return true;
    } catch (_) {
      try {
        localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(record));
        return true;
      } catch (e) {
        return false;
      }
    }
  }

  async function loadPolaroidFromBrowser() {
    try {
      const db = await openPolaroidDb();
      const res = await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readonly");
        const getReq = tx.objectStore(STORE_NAME).get(RECORD_KEY);
        getReq.onsuccess = () => resolve(getReq.result || null);
        getReq.onerror = () => reject(getReq.error);
      });
      if (res && res.dataUrl) return res;
    } catch (_) {}

    try {
      const raw = localStorage.getItem(LS_FALLBACK_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.dataUrl ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  function applyRetroFilmFinish(ctx, w, h, dateTimeStamp) {
    const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.24, w * 0.5, h * 0.5, w * 0.72);
    vig.addColorStop(0, "rgba(0,0,0,0)");
    vig.addColorStop(1, "rgba(5, 10, 22, 0.34)");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 420; i++) {
      const gx = (i * 97) % w;
      const gy = (i * 193) % h;
      ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.045)" : "rgba(0,0,0,0.045)";
      ctx.fillRect(gx, gy, 2, 2);
    }

    ctx.save();
    ctx.font = `700 22px ${VIBE_FONT_FAMILY}`;
    ctx.textAlign = "right";
    ctx.textBaseline = "bottom";
    ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
    ctx.shadowBlur = 4;
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 1;
    ctx.fillStyle = "#ff9e2c";
    ctx.fillText(dateTimeStamp, w - 16, h - 12);
    ctx.restore();
  }

  function captureVideoToDataUrl(videoEl, mirror, dateTimeStamp) {
    const canvas = document.createElement("canvas");
    const size = 640;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");

    const vw = videoEl.videoWidth || size;
    const vh = videoEl.videoHeight || size;
    const srcRatio = vw / vh;

    let sx = 0, sy = 0, sw = vw, sh = vh;
    if (srcRatio > 1) {
      sw = vh;
      sx = (vw - sw) / 2;
    } else if (srcRatio < 1) {
      sh = vw;
      sy = (vh - sh) / 2;
    }

    ctx.save();
    if (mirror) {
      ctx.translate(size, 0);
      ctx.scale(-1, 1);
    }
    ctx.filter = "contrast(1.07) saturate(1.12) sepia(0.12)";
    ctx.drawImage(videoEl, sx, sy, sw, sh, 0, 0, size, size);
    ctx.restore();

    applyRetroFilmFinish(ctx, size, size, dateTimeStamp);
    return canvas.toDataURL("image/png");
  }

  function buildExactCardExportDataUrl(polEl, photoDataUrl, captionText) {
    return new Promise((resolve) => {
      const rect = polEl ? polEl.getBoundingClientRect() : null;
      const domW = rect && rect.width > 40 ? Math.round(rect.width) : 248;
      const domH = rect && rect.height > 40 ? Math.round(rect.height) : 300;
      const scale = 3;
      const outW = domW * scale;
      const outH = domH * scale;

      const padX = 10 * scale;
      const padTop = 10 * scale;
      const padBottom = 7 * scale;
      const photoSize = outW - padX * 2;
      const captionTop = padTop + photoSize + 5 * scale;
      const captionHeight = Math.max(26 * scale, outH - captionTop - padBottom);

      const canvas = document.createElement("canvas");
      canvas.width = outW;
      canvas.height = outH;
      const ctx = canvas.getContext("2d");

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, outW, outH);

      const drawOverlayAndFinish = () => {
        ctx.strokeStyle = "rgba(15, 23, 42, 0.12)";
        ctx.lineWidth = 1 * scale;
        ctx.strokeRect(padX, padTop, photoSize, photoSize);

        const maxTextWidth = photoSize - 12 * scale;
        ctx.fillStyle = "#1e293b";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.font = `700 ${Math.round(16.5 * scale)}px ${VIBE_FONT_FAMILY}`;
        let lines = splitIntoTwoLines(ctx, captionText, maxTextWidth);

        if (lines.length > 1) {
          const fontSizeTwo = Math.round(13.5 * scale);
          const lineHeight = Math.round(14.5 * scale);
          ctx.font = `700 ${fontSizeTwo}px ${VIBE_FONT_FAMILY}`;
          lines = splitIntoTwoLines(ctx, captionText, maxTextWidth);
          const centerY = captionTop + captionHeight / 2;
          ctx.fillText(lines[0], outW / 2, centerY - lineHeight / 2, maxTextWidth);
          ctx.fillText(lines[1], outW / 2, centerY + lineHeight / 2, maxTextWidth);
        } else {
          ctx.fillText(lines[0] || "", outW / 2, captionTop + captionHeight / 2, maxTextWidth);
        }

        try {
          resolve(canvas.toDataURL("image/png"));
        } catch (_) {
          resolve(photoDataUrl);
        }
      };

      const photoImg = new Image();
      photoImg.onload = () => {
        ctx.drawImage(photoImg, padX, padTop, photoSize, photoSize);
        drawOverlayAndFinish();
      };
      photoImg.onerror = () => {
        drawOverlayAndFinish();
      };
      photoImg.src = photoDataUrl;
    });
  }

  function injectStyles() {
    ensureVibeFontLink();
    if (document.getElementById("day14PolaroidStyles")) return;
    const style = document.createElement("style");
    style.id = "day14PolaroidStyles";
    style.textContent = `
      .d14-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        width: 100%;
        color: #f0f4ff;
      }
      .d14-intro-card {
        display: block;
        width: 100%;
        max-width: 320px;
        min-width: 0;
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(246, 201, 117, 0.35);
        border-radius: 18px;
        padding: 16px 15px;
        text-align: left;
      }
      .d14-intro-text {
        display: block;
        width: 100%;
        min-width: 0;
        font-size: 0.86rem;
        line-height: 1.54;
        color: #e6eefc;
        margin: 0 0 14px 0;
        text-align: justify;
        text-justify: inter-word;
        white-space: normal;
        word-break: normal;
        overflow-wrap: break-word;
      }
      .d14-char {
        opacity: 0;
        display: inline;
      }
      .d14-intro-card .d14-btn {
        display: block;
        width: 100%;
      }
      .d14-camera {
        width: 100%;
        max-width: 284px;
        background: linear-gradient(175deg, #ffffff 0%, #f1f5f9 62%, #e2e8f0 100%);
        color: #0f172a;
        border: 1px solid rgba(255, 255, 255, 0.9);
        border-radius: 22px;
        padding: 16px 15px 14px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        position: relative;
        box-shadow: 0 18px 38px rgba(0, 0, 0, 0.55), inset 0 1px 0 #ffffff;
      }
      .d14-viewfinder {
        width: 100%;
        aspect-ratio: 1 / 1;
        border-radius: 10px;
        overflow: hidden;
        border: 3px solid #cbd5e1;
        background: #070d1d;
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .d14-viewfinder video {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .d14-viewfinder video.is-mirrored {
        -webkit-transform: scaleX(-1);
        transform: scaleX(-1);
      }
      .d14-cam-date {
        position: absolute;
        right: 8px;
        bottom: 5px;
        font-family: ${VIBE_FONT_FAMILY};
        font-size: 0.85rem;
        font-weight: 700;
        color: #ff9e2c;
        text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.9);
        pointer-events: none;
        z-index: 1;
      }
      .d14-cam-status {
        position: absolute;
        inset: 0;
        padding: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        text-align: center;
        font-size: 0.82rem;
        color: #e2f1ff;
        background: rgba(7, 13, 29, 0.78);
        z-index: 2;
      }
      .d14-flash {
        position: absolute;
        inset: 0;
        background: #ffffff;
        opacity: 0;
        pointer-events: none;
        -webkit-transition: opacity 0.28s ease;
        transition: opacity 0.28s ease;
        z-index: 3;
      }
      .d14-flash.is-on {
        opacity: 0.95;
      }
      .d14-shutter-row {
        display: flex;
        align-items: center;
        justify-content: space-around;
        width: 100%;
        gap: 10px;
      }
      .d14-icon-btn {
        width: 44px;
        height: 44px;
        border-radius: 50%;
        background: #ffffff;
        border: 1.5px solid #cbd5e1;
        color: #1e293b;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        box-shadow: 0 3px 8px rgba(15, 23, 42, 0.12);
        -webkit-tap-highlight-color: transparent;
      }
      .d14-icon-btn:active {
        -webkit-transform: scale(0.94);
        transform: scale(0.94);
      }
      .d14-shutter {
        width: 58px;
        height: 58px;
        border-radius: 50%;
        background: radial-gradient(circle at 35% 30%, #fb7185, #be123c);
        border: 3px solid #ffffff;
        box-shadow: 0 4px 14px rgba(190, 18, 60, 0.45);
        cursor: pointer;
        flex-shrink: 0;
        -webkit-tap-highlight-color: transparent;
      }
      .d14-shutter:active {
        -webkit-transform: scale(0.93);
        transform: scale(0.93);
      }
      .d14-spacer {
        width: 44px;
        height: 44px;
        flex-shrink: 0;
      }
      .d14-eject-slot {
        width: 90%;
        height: 8px;
        margin-top: 2px;
        border-radius: 99px;
        background: #0f172a;
        box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.65);
      }
      .d14-polaroid-stage {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
      }
      .d14-eject-mouth {
        width: 248px;
        height: 10px;
        border-radius: 99px;
        background: #090d16;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.5), inset 0 2px 4px rgba(0, 0, 0, 0.8);
        margin-bottom: -14px;
        position: relative;
        z-index: 3;
      }
      .d14-polaroid-clip {
        width: 248px;
        overflow: hidden;
        padding: 6px 0 12px;
      }
      .d14-polaroid {
        width: 100%;
        background: #ffffff;
        color: #1e293b;
        border-radius: 6px;
        padding: 10px 10px 7px;
        box-shadow: 0 16px 34px rgba(0, 0, 0, 0.55);
        position: relative;
        overflow: hidden;
        -webkit-transform: perspective(600px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translateY(var(--eject-y, 0%));
        transform: perspective(600px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translateY(var(--eject-y, 0%));
        -webkit-transition: -webkit-transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
        transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
        -webkit-user-select: none;
        user-select: none;
        touch-action: none;
      }
      .d14-polaroid.is-dragging {
        -webkit-transition: none;
        transition: none;
      }
      .d14-polaroid-photo-wrap {
        position: relative;
        width: 100%;
        aspect-ratio: 1 / 1;
        background: #090d16;
        overflow: hidden;
        border-radius: 3px;
        border: 1px solid rgba(15, 23, 42, 0.1);
      }
      .d14-polaroid-photo {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        -webkit-filter: brightness(calc(0.08 + var(--dev, 1) * 0.92)) contrast(calc(1.35 - var(--dev, 1) * 0.35)) blur(calc((1 - var(--dev, 1)) * 6px));
        filter: brightness(calc(0.08 + var(--dev, 1) * 0.92)) contrast(calc(1.35 - var(--dev, 1) * 0.35)) blur(calc((1 - var(--dev, 1)) * 6px));
      }
      .d14-gloss {
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: radial-gradient(circle at var(--gx, 50%) var(--gy, 30%), rgba(255, 255, 255, 0.34), transparent 55%);
        mix-blend-mode: screen;
        z-index: 2;
      }
      .d14-caption-box {
        margin-top: 5px;
        width: 100%;
        min-height: 28px;
        background: #ffffff;
        color: #1e293b;
        padding: 2px 4px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        font-family: ${VIBE_FONT_FAMILY};
        line-height: 1.08;
        font-weight: 700;
        font-size: 1.05rem;
      }
      .d14-caption-box.is-editable {
        border: 1px dashed rgba(30, 41, 59, 0.25);
        border-radius: 4px;
        cursor: pointer;
      }
      .d14-caption-box.is-two-lines {
        font-size: 0.86rem;
      }
      .d14-caption-input {
        margin-top: 5px;
        width: 100%;
        min-height: 30px;
        border: 1px solid #64748b;
        border-radius: 4px;
        padding: 2px 6px;
        font-family: ${VIBE_FONT_FAMILY};
        font-size: 1.05rem;
        font-weight: 700;
        color: #0f172a;
        background: #ffffff;
        text-align: center;
      }
      .d14-final-photo-card {
        width: 248px;
        background: #ffffff;
        border-radius: 8px;
        padding: 8px;
        box-shadow: 0 16px 34px rgba(0, 0, 0, 0.55);
        cursor: pointer;
      }
      .d14-final-photo-card img {
        width: 100%;
        height: auto;
        display: block;
        border-radius: 4px;
      }
      .d14-download-link {
        font-size: 0.86rem;
        font-weight: 700;
        color: #f6c975;
        text-decoration: underline;
        cursor: pointer;
        background: transparent;
        border: none;
        padding: 2px 6px;
      }
      .d14-hint {
        font-size: 0.8rem;
        color: #b7c8e8;
        line-height: 1.38;
      }
      .d14-actions {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        justify-content: center;
        width: 100%;
      }
      .d14-btn {
        background: rgba(255, 255, 255, 0.1);
        border: 1px solid rgba(159, 208, 255, 0.35);
        color: #f0f4ff;
        border-radius: 12px;
        padding: 8px 14px;
        font-size: 0.84rem;
        font-weight: 600;
        cursor: pointer;
      }
      .d14-btn--gold {
        background: linear-gradient(135deg, #f6c975, #d99326);
        border-color: #ffe07d;
        color: #161006;
      }
    `;
    document.head.appendChild(style);
  }

  function formatCaptionLinesHtml(text) {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    ctx.font = `700 17px ${VIBE_FONT_FAMILY}`;
    const lines = splitIntoTwoLines(ctx, text, 214);
    const isTwo = lines.length > 1;
    const html = lines
      .map((l) => String(l || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"))
      .join("<br>");
    return { html, isTwo };
  }

  function renderModal(container) {
    injectStyles();
    container.innerHTML = `<div class="d14-wrap"><div class="d14-hint">Загружаем полароид...</div></div>`;
    const wrap = container.querySelector(".d14-wrap");

    let activeStream = null;
    let introAudio = null;
    let stopIntroMedia = () => {};
    let facingMode = "environment";
    let cameraReady = false;
    let currentDataUrl = null;
    let finalCardDataUrl = null;
    let currentCaption = pickRandomCaption();
    let devProgress = 0;
    let isDeveloped = false;
    let isFinalized = false;
    let motionBound = false;

    function resetIntroMedia() {
      stopIntroMedia();
      if (introAudio) {
        try {
          introAudio.pause();
          introAudio.currentTime = 0;
          introAudio.src = "";
        } catch (_) {}
        introAudio = null;
      }
      stopIntroMedia = () => {};
    }

    function stopCameraStream() {
      cameraReady = false;
      if (activeStream) {
        activeStream.getTracks().forEach((t) => t.stop());
        activeStream = null;
      }
    }

    const handleMotion = (ev) => {
      if (isDeveloped || isFinalized) return;
      const acc = ev.accelerationIncludingGravity || ev.acceleration;
      if (!acc) return;
      const mag = Math.hypot(acc.x || 0, acc.y || 0, acc.z || 0);
      if (mag > 18) {
        bumpDevelopment(0.11);
      }
    };

    function bindShake() {
      if (motionBound) return;
      motionBound = true;
      if (typeof DeviceMotionEvent !== "undefined") {
        if (typeof DeviceMotionEvent.requestPermission === "function") {
          DeviceMotionEvent.requestPermission().then((st) => {
            if (st === "granted") {
              window.addEventListener("devicemotion", handleMotion, { passive: true });
            }
          }).catch(() => {});
        } else {
          window.addEventListener("devicemotion", handleMotion, { passive: true });
        }
      }
    }

    function unbindShake() {
      if (!motionBound) return;
      motionBound = false;
      window.removeEventListener("devicemotion", handleMotion);
    }

    const cleanupAll = () => {
      resetIntroMedia();
      stopCameraStream();
      unbindShake();
    };

    const modalRoot = container.closest(".modal");
    let modalAttrObserver = null;
    if (modalRoot) {
      modalAttrObserver = new MutationObserver(() => {
        if (!modalRoot.classList.contains("is-open") || !container.isConnected) {
          cleanupAll();
        }
      });
      modalAttrObserver.observe(modalRoot, { attributes: true, attributeFilter: ["class"] });
    }

    const observer = new MutationObserver(() => {
      if (!container.isConnected) {
        cleanupAll();
        if (modalAttrObserver) modalAttrObserver.disconnect();
        observer.disconnect();
      }
    });
    if (container.parentElement) {
      observer.observe(container.parentElement, { childList: true });
    }

    function persistFinalized(exportedUrl) {
      if (!currentDataUrl) return Promise.resolve();
      return savePolaroidToBrowser({
        dataUrl: currentDataUrl,
        finalCardDataUrl: exportedUrl || currentDataUrl,
        caption: sanitizeCaptionInput(currentCaption) || pickRandomCaption(),
        finalized: true,
        savedAt: Date.now()
      });
    }

    function bumpDevelopment(delta) {
      if (isDeveloped || isFinalized) return;
      devProgress = Math.min(1, devProgress + delta);
      const polEl = wrap.querySelector("#d14Polaroid");
      if (polEl) {
        polEl.style.setProperty("--dev", devProgress.toFixed(3));
      }
      const pctEl = wrap.querySelector("#d14DevPct");
      if (pctEl) {
        pctEl.textContent = `Проявка: ${Math.round(devProgress * 100)}%`;
      }
      if (devProgress >= 1) {
        isDeveloped = true;
        renderDevelopedView();
      }
    }

    async function startCamera(videoEl, statusEl) {
      stopCameraStream();
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        if (statusEl) statusEl.textContent = "Камера недоступна в этом браузере";
        return;
      }
      if (statusEl) {
        statusEl.style.display = "flex";
        statusEl.textContent = "Включаем камеру...";
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: facingMode },
            width: { ideal: 720 },
            height: { ideal: 720 }
          },
          audio: false
        });
        if (!container.isConnected) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        activeStream = stream;
        videoEl.setAttribute("playsinline", "");
        videoEl.setAttribute("webkit-playsinline", "");
        videoEl.muted = true;
        videoEl.classList.toggle("is-mirrored", facingMode === "user");
        videoEl.srcObject = stream;
        await videoEl.play();
        cameraReady = true;
        if (statusEl) statusEl.style.display = "none";
      } catch (_) {
        if (statusEl) {
          statusEl.style.display = "flex";
          statusEl.textContent = "Разреши доступ к камере в настройках браузера";
        }
      }
    }

    function beginPhotoEject(dataUrl) {
      currentDataUrl = dataUrl;
      finalCardDataUrl = null;
      stopCameraStream();
      currentCaption = pickRandomCaption();
      devProgress = 0.08;
      isDeveloped = false;
      isFinalized = false;

      if (typeof DeviceMotionEvent !== "undefined" && typeof DeviceMotionEvent.requestPermission === "function") {
        DeviceMotionEvent.requestPermission().then((st) => {
          if (st === "granted" && !motionBound) {
            motionBound = true;
            window.addEventListener("devicemotion", handleMotion, { passive: true });
          }
        }).catch(() => {});
      }

      setTimeout(() => {
        renderDevelopingView(true);
      }, 240);
    }

    function renderIntroView() {
      resetIntroMedia();
      stopCameraStream();
      unbindShake();

      const wordsMeta = INTRO_WORDS.map((w, idx) => ({
        start: w.start,
        end: Math.max(w.start + 0.02, w.end),
        chars: Array.from(w.text),
        hasSpaceAfter: idx < INTRO_WORDS.length - 1
      }));

      const totalEndSec = wordsMeta.reduce((m, w) => Math.max(m, w.end), 33.88);

      const htmlParts = wordsMeta.map((w, wIdx) => {
        const charSpans = w.chars
          .map((ch, cIdx) => {
            const safeCh = ch.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
            return `<span class="d14-char" data-w="${wIdx}" data-c="${cIdx}">${safeCh}</span>`;
          })
          .join("");
        const spaceSpan = w.hasSpaceAfter
          ? `<span class="d14-char" data-w="${wIdx}" data-space="1"> </span>`
          : "";
        return charSpans + spaceSpan;
      });

      wrap.innerHTML = `
        <div class="d14-intro-card">
          <div class="d14-intro-text" id="d14IntroText">${htmlParts.join("")}</div>
          <button type="button" class="d14-btn d14-btn--gold" id="d14OpenPolaroid">Открыть полароид</button>
        </div>
      `;

      const wordSpansGrid = wordsMeta.map((_, wIdx) =>
        Array.from(wrap.querySelectorAll(`.d14-char[data-w="${wIdx}"]`))
      );

      let audioStarted = false;
      let audioFinished = false;
      let fallbackTimeSec = 0;
      let lastFrameMs = performance.now();
      let rafId = null;

      const renderAtSecond = (sec, forceAllVisible = false) => {
        for (let wIdx = 0; wIdx < wordsMeta.length; wIdx++) {
          const w = wordsMeta[wIdx];
          const spans = wordSpansGrid[wIdx];
          if (!spans || !spans.length) continue;

          if (forceAllVisible || sec >= w.end) {
            for (let i = 0; i < spans.length; i++) {
              spans[i].style.opacity = "1";
            }
            continue;
          }

          if (sec <= w.start) {
            for (let i = 0; i < spans.length; i++) {
              spans[i].style.opacity = "0";
            }
            continue;
          }

          const rawProgress = (sec - w.start) / (w.end - w.start);
          const wordProgress = Math.pow(Math.max(0, Math.min(1, rawProgress)), 0.82);
          const count = spans.length;
          const cursor = wordProgress * count;

          for (let i = 0; i < count; i++) {
            const alpha = Math.max(0, Math.min(1, cursor - i));
            spans[i].style.opacity = alpha.toFixed(3);
          }
        }
      };

      const frameLoop = (now) => {
        if (!container.isConnected || (modalRoot && !modalRoot.classList.contains("is-open"))) {
          cleanupAll();
          return;
        }
        const dtSec = Math.min(0.2, Math.max(0, (now - lastFrameMs) / 1000));
        lastFrameMs = now;

        if (audioFinished) {
          renderAtSecond(totalEndSec, true);
        } else if (introAudio && !introAudio.paused && !introAudio.ended) {
          audioStarted = true;
          renderAtSecond(introAudio.currentTime || 0, false);
        } else {
          if (!audioStarted) {
            fallbackTimeSec = Math.min(totalEndSec, fallbackTimeSec + dtSec);
          }
          renderAtSecond(fallbackTimeSec, false);
        }

        rafId = requestAnimationFrame(frameLoop);
      };

      renderAtSecond(0, false);
      rafId = requestAnimationFrame(frameLoop);

      let unlockPointerHandler = null;
      let unlockTouchHandler = null;

      const removeUnlockListeners = () => {
        if (unlockPointerHandler) {
          window.removeEventListener("pointerdown", unlockPointerHandler);
          unlockPointerHandler = null;
        }
        if (unlockTouchHandler) {
          window.removeEventListener("touchstart", unlockTouchHandler);
          unlockTouchHandler = null;
        }
      };

      stopIntroMedia = () => {
        removeUnlockListeners();
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      };

      if (INTRO_AUDIO_SRC) {
        const audio = new Audio(INTRO_AUDIO_SRC);
        audio.preload = "auto";
        introAudio = audio;

        const syncFromAudio = () => {
          if (!introAudio || introAudio !== audio) return;
          if (!audio.paused) {
            audioStarted = true;
            renderAtSecond(audio.currentTime || 0, false);
          }
        };

        const handleEnded = () => {
          if (!introAudio || introAudio !== audio) return;
          audioFinished = true;
          renderAtSecond(totalEndSec, true);
        };

        audio.addEventListener("playing", syncFromAudio);
        audio.addEventListener("timeupdate", syncFromAudio);
        audio.addEventListener("ended", handleEnded);
        audio.addEventListener("error", () => {
          audioStarted = false;
        });

        audio.play().catch(() => {
          const tryUnlock = () => {
            if (!introAudio || introAudio !== audio || !container.isConnected) {
              removeUnlockListeners();
              return;
            }
            if (modalRoot && !modalRoot.classList.contains("is-open")) {
              removeUnlockListeners();
              return;
            }
            audio.play().then(() => {
              removeUnlockListeners();
            }).catch(() => {});
          };
          unlockPointerHandler = tryUnlock;
          unlockTouchHandler = tryUnlock;
          window.addEventListener("pointerdown", unlockPointerHandler, { once: true });
          window.addEventListener("touchstart", unlockPointerHandler, { once: true, passive: true });
        });
      }

      wrap.querySelector("#d14OpenPolaroid").addEventListener("click", () => {
        resetIntroMedia();
        renderShootingView();
      });
    }

    function renderShootingView() {
      resetIntroMedia();
      unbindShake();
      const dateTimeStamp = formatDateTimeStamp(new Date());
      wrap.innerHTML = `
        <div class="d14-camera">
          <div class="d14-viewfinder">
            <video id="d14Video" playsinline webkit-playsinline autoplay muted></video>
            <div class="d14-cam-date">${dateTimeStamp}</div>
            <div class="d14-cam-status" id="d14CamStatus">Включаем камеру...</div>
            <div class="d14-flash" id="d14Flash"></div>
          </div>
          <div class="d14-shutter-row">
            <button type="button" class="d14-icon-btn" id="d14FlipCam" aria-label="Развернуть камеру">${flipCamIconSvg}</button>
            <button type="button" class="d14-shutter" id="d14Shutter" aria-label="Сделать фото"></button>
            <div class="d14-spacer" aria-hidden="true"></div>
          </div>
          <div class="d14-eject-slot" aria-hidden="true"></div>
        </div>
        <div class="d14-hint">Наведи камеру и нажми красную кнопку спуска</div>
      `;

      const videoEl = wrap.querySelector("#d14Video");
      const statusEl = wrap.querySelector("#d14CamStatus");

      startCamera(videoEl, statusEl);

      wrap.querySelector("#d14FlipCam").addEventListener("click", () => {
        facingMode = facingMode === "environment" ? "user" : "environment";
        startCamera(videoEl, statusEl);
      });

      wrap.querySelector("#d14Shutter").addEventListener("click", () => {
        if (!cameraReady || videoEl.readyState < 2) return;
        playShutterClick();
        const flash = wrap.querySelector("#d14Flash");
        if (flash) {
          flash.classList.add("is-on");
          setTimeout(() => flash.classList.remove("is-on"), 260);
        }
        const shotUrl = captureVideoToDataUrl(videoEl, facingMode === "user", formatDateTimeStamp(new Date()));
        beginPhotoEject(shotUrl);
      });
    }

    function renderDevelopingView(animateEject = false) {
      resetIntroMedia();
      stopCameraStream();
      bindShake();
      const cap = formatCaptionLinesHtml(currentCaption);
      wrap.innerHTML = `
        <div class="d14-polaroid-stage">
          <div class="d14-eject-mouth" aria-hidden="true"></div>
          <div class="d14-polaroid-clip">
            <div class="d14-polaroid" id="d14Polaroid" style="--dev:${devProgress}; --eject-y:${animateEject ? "-102%" : "0%"};">
              <div class="d14-polaroid-photo-wrap" id="d14PhotoWrap">
                <img class="d14-polaroid-photo" src="${currentDataUrl}" alt="Снимок">
                <div class="d14-gloss"></div>
              </div>
              <div class="d14-caption-box ${cap.isTwo ? "is-two-lines" : ""}">${cap.html}</div>
            </div>
          </div>
          <div class="d14-hint" id="d14DevPct">Проявка: ${Math.round(devProgress * 100)}%</div>
          <div class="d14-hint">Потряси телефон или поводи пальцем по снимку, чтобы проявить кадр</div>
          <div class="d14-actions">
            <button type="button" class="d14-btn" id="d14QuickDev">Проявить сразу</button>
          </div>
        </div>
      `;

      const polEl = wrap.querySelector("#d14Polaroid");
      if (animateEject && polEl) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            polEl.style.setProperty("--eject-y", "0%");
          });
        });
      }

      let lastX = null;
      let lastY = null;
      const onMove = (e) => {
        const pt = e.touches && e.touches[0] ? e.touches[0] : e;
        if (!pt || typeof pt.clientX !== "number") return;
        polEl.classList.add("is-dragging");
        const rect = polEl.getBoundingClientRect();
        const nx = Math.max(0, Math.min(1, (pt.clientX - rect.left) / rect.width));
        const ny = Math.max(0, Math.min(1, (pt.clientY - rect.top) / rect.height));
        polEl.style.setProperty("--ry", `${((nx - 0.5) * 14).toFixed(1)}deg`);
        polEl.style.setProperty("--rx", `${((0.5 - ny) * 14).toFixed(1)}deg`);
        polEl.style.setProperty("--gx", `${(nx * 100).toFixed(0)}%`);
        polEl.style.setProperty("--gy", `${(ny * 100).toFixed(0)}%`);

        if (lastX !== null && lastY !== null) {
          const dist = Math.hypot(pt.clientX - lastX, pt.clientY - lastY);
          if (dist > 4) {
            bumpDevelopment(Math.min(0.08, dist * 0.0018));
          }
        }
        lastX = pt.clientX;
        lastY = pt.clientY;
      };

      const onLeave = () => {
        lastX = null;
        lastY = null;
        polEl.classList.remove("is-dragging");
        polEl.style.setProperty("--rx", "0deg");
        polEl.style.setProperty("--ry", "0deg");
      };

      polEl.addEventListener("pointermove", onMove);
      polEl.addEventListener("pointerleave", onLeave);
      polEl.addEventListener("touchmove", onMove, { passive: true });
      polEl.addEventListener("touchend", onLeave, { passive: true });

      wrap.querySelector("#d14QuickDev").addEventListener("click", () => {
        devProgress = 0.99;
        bumpDevelopment(0.02);
      });
    }

    function renderDevelopedView() {
      resetIntroMedia();
      stopCameraStream();
      unbindShake();
      const cap = formatCaptionLinesHtml(currentCaption);

      wrap.innerHTML = `
        <div class="d14-polaroid-stage">
          <div class="d14-polaroid-clip">
            <div class="d14-polaroid" id="d14Polaroid" style="--dev:1; --eject-y:0%;">
              <div class="d14-polaroid-photo-wrap" id="d14PhotoWrap">
                <img class="d14-polaroid-photo" src="${currentDataUrl}" alt="Проявленный снимок">
                <div class="d14-gloss"></div>
              </div>
              <div id="d14CaptionSlot">
                <div class="d14-caption-box is-editable ${cap.isTwo ? "is-two-lines" : ""}" id="d14CaptionBox">${cap.html}</div>
              </div>
            </div>
          </div>

          <div class="d14-hint">Нажми на надпись, чтобы поменять её</div>
          <div class="d14-actions">
            <button type="button" class="d14-btn d14-btn--gold" id="d14Save">Сохранить</button>
            <button type="button" class="d14-btn" id="d14Retake">Переснять</button>
          </div>
        </div>
      `;

      const polEl = wrap.querySelector("#d14Polaroid");

      const onMove = (e) => {
        const pt = e.touches && e.touches[0] ? e.touches[0] : e;
        if (!pt || typeof pt.clientX !== "number") return;
        polEl.classList.add("is-dragging");
        const rect = polEl.getBoundingClientRect();
        const nx = Math.max(0, Math.min(1, (pt.clientX - rect.left) / rect.width));
        const ny = Math.max(0, Math.min(1, (pt.clientY - rect.top) / rect.height));
        polEl.style.setProperty("--ry", `${((nx - 0.5) * 14).toFixed(1)}deg`);
        polEl.style.setProperty("--rx", `${((0.5 - ny) * 14).toFixed(1)}deg`);
        polEl.style.setProperty("--gx", `${(nx * 100).toFixed(0)}%`);
        polEl.style.setProperty("--gy", `${(ny * 100).toFixed(0)}%`);
      };
      const onLeave = () => {
        polEl.classList.remove("is-dragging");
        polEl.style.setProperty("--rx", "0deg");
        polEl.style.setProperty("--ry", "0deg");
      };
      polEl.addEventListener("pointermove", onMove);
      polEl.addEventListener("pointerleave", onLeave);
      polEl.addEventListener("touchmove", onMove, { passive: true });
      polEl.addEventListener("touchend", onLeave, { passive: true });

      const captionSlot = wrap.querySelector("#d14CaptionSlot");
      const openEditor = () => {
        if (isFinalized) return;
        captionSlot.innerHTML = `<input type="text" class="d14-caption-input" id="d14CaptionInput" maxlength="${MAX_CAPTION_CHARS}" value="${currentCaption.replace(/"/g, "&quot;")}">`;
        const input = captionSlot.querySelector("#d14CaptionInput");
        input.focus();
        input.select();

        const commit = () => {
          const val = sanitizeCaptionInput(input.value) || pickRandomCaption();
          currentCaption = val;
          const nextCap = formatCaptionLinesHtml(currentCaption);
          captionSlot.innerHTML = `<div class="d14-caption-box is-editable ${nextCap.isTwo ? "is-two-lines" : ""}" id="d14CaptionBox">${nextCap.html}</div>`;
          captionSlot.querySelector("#d14CaptionBox").addEventListener("click", openEditor);
        };

        input.addEventListener("blur", commit);
        input.addEventListener("keydown", (ev) => {
          if (ev.key === "Enter") {
            ev.preventDefault();
            input.blur();
          }
        });
      };

      captionSlot.querySelector("#d14CaptionBox").addEventListener("click", openEditor);

      wrap.querySelector("#d14Save").addEventListener("click", async () => {
        if (isFinalized) return;
        const activeInput = captionSlot.querySelector("#d14CaptionInput");
        if (activeInput) {
          currentCaption = sanitizeCaptionInput(activeInput.value) || pickRandomCaption();
        }
        const exportedUrl = await buildExactCardExportDataUrl(polEl, currentDataUrl, currentCaption);
        finalCardDataUrl = exportedUrl;
        isFinalized = true;
        await persistFinalized(exportedUrl);
        renderFinalizedDownloadView();
      });

      wrap.querySelector("#d14Retake").addEventListener("click", () => {
        if (isFinalized) return;
        currentDataUrl = null;
        finalCardDataUrl = null;
        devProgress = 0;
        isDeveloped = false;
        renderShootingView();
      });
    }

    function renderFinalizedDownloadView() {
      resetIntroMedia();
      stopCameraStream();
      unbindShake();
      const displaySrc = finalCardDataUrl || currentDataUrl;

      wrap.innerHTML = `
        <div class="d14-polaroid-stage">
          <div class="d14-final-photo-card" id="d14FinalCard">
            <img src="${displaySrc}" alt="Поделиться">
          </div>
          <button type="button" class="d14-download-link" id="d14DownloadLink">Поделиться</button>
        </div>
      `;

      wrap.querySelector("#d14FinalCard").addEventListener("click", () => {
        openShareSheetForPhoto(displaySrc, "polaroid-14-december.png");
      });
      wrap.querySelector("#d14DownloadLink").addEventListener("click", () => {
        openShareSheetForPhoto(displaySrc, "polaroid-14-december.png");
      });
    }

    loadPolaroidFromBrowser().then((saved) => {
      if (!container.isConnected) return;
      if (saved && saved.dataUrl && saved.finalized) {
        currentDataUrl = saved.dataUrl;
        finalCardDataUrl = saved.finalCardDataUrl || saved.dataUrl;
        currentCaption = sanitizeCaptionInput(saved.caption) || pickRandomCaption();
        devProgress = 1;
        isDeveloped = true;
        isFinalized = true;
        renderFinalizedDownloadView();
      } else {
        currentDataUrl = null;
        finalCardDataUrl = null;
        currentCaption = pickRandomCaption();
        devProgress = 0;
        isDeveloped = false;
        isFinalized = false;
        renderIntroView();
      }
    });
  }

  window.ADVENT_DAY_14 = {
    text: "Новогодний полароид",
    fortune: "Сделай кадр на камеру, прояви его и сохрани в памяти.",
    icon: `
      <svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg">
        <rect x="24" y="10" width="72" height="82" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" />
        <rect x="32" y="18" width="56" height="50" rx="3" fill="#152547" />
        <circle cx="60" cy="43" r="14" fill="none" stroke="#f6c975" stroke-width="3" />
        <circle cx="60" cy="43" r="6" fill="#38bdf8" />
        <line x1="38" y1="79" x2="82" y2="79" stroke="#64748b" stroke-width="3" stroke-linecap="round" />
      </svg>
    `,
    renderModal
  };
})();