window.ADVENT_DAY_11_2 = {
  text: "Зимняя почта",
  icon: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 200" width="160" height="134">
      <defs>
        <linearGradient id="wmIconBody" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fbf3e4" />
          <stop offset="100%" stop-color="#e4cfa8" />
        </linearGradient>
        <linearGradient id="wmIconFlap" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#f2dec0" />
          <stop offset="100%" stop-color="#d4b583" />
        </linearGradient>
        <radialGradient id="wmIconSeal" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#ef4444" />
          <stop offset="68%" stop-color="#b91c1c" />
          <stop offset="100%" stop-color="#7f1d1d" />
        </radialGradient>
        <filter id="wmIconShadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="7" stdDeviation="5" flood-color="#050a18" flood-opacity="0.45" />
        </filter>
      </defs>
      <g filter="url(#wmIconShadow)">
        <rect x="34" y="54" width="172" height="108" rx="10" fill="url(#wmIconBody)" stroke="#c2a372" stroke-width="1.5" />
        <path d="M 36 58 L 120 116 L 204 58" fill="none" stroke="#c7a776" stroke-width="2" />
        <path d="M 36 158 L 96 104 M 204 158 L 144 104" fill="none" stroke="#c7a776" stroke-width="1.5" opacity="0.7" />
        <path d="M 36 58 L 120 112 L 204 58 Z" fill="url(#wmIconFlap)" opacity="0.6" />
        <circle cx="120" cy="112" r="18" fill="url(#wmIconSeal)" stroke="#991b1b" stroke-width="1.5" />
        <circle cx="120" cy="112" r="13" fill="none" stroke="#fca5a5" stroke-width="1" opacity="0.45" />
        <path d="M 120 103 L 122.2 108.8 L 128.5 109.2 L 123.7 113.2 L 125.3 119.3 L 120 115.9 L 114.7 119.3 L 116.3 113.2 L 111.5 109.2 L 117.8 108.8 Z" fill="#fee2e2" opacity="0.92" />
      </g>
    </svg>
  `,

  STORAGE_KEY: "advent_day11_2_winter_mail_v2",

  // Момент, до которого запечатанное письмо нельзя открыть или изменить.
  // По умолчанию используется OPEN_DATE из script.js; при необходимости можно заменить на любую дату.
  getUnlockDate: function () {
    if (typeof OPEN_DATE !== "undefined" && OPEN_DATE instanceof Date) {
      return OPEN_DATE;
    }
    return new Date("2027-01-01T00:00:00");
  },

  loadMail: function () {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  },

  saveMail: function (data) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    } catch (e) {}
  },

  renderModal: function (container, closeModal) {
    if (!document.getElementById("winter-mail-styles-v2")) {
      const style = document.createElement("style");
      style.id = "winter-mail-styles-v2";
      style.innerHTML = `
        .wm-wrap {
          position: relative;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        /* Экран 1: Предупреждение об анонимности */
        .wm-intro-card {
          width: 100%;
          background: rgba(11, 18, 34, 0.72);
          border: 1px solid rgba(246, 201, 117, 0.28);
          border-radius: 18px;
          padding: 20px 18px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .wm-badge {
          align-self: center;
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: #f6c975;
          background: rgba(246, 201, 117, 0.14);
          border: 1px solid rgba(246, 201, 117, 0.28);
          border-radius: 99px;
          padding: 4px 12px;
        }
        .wm-intro-text {
          font-size: 0.93rem;
          line-height: 1.55;
          color: #dce6fa;
        }
        .wm-intro-note {
          font-size: 0.82rem;
          line-height: 1.48;
          color: #8fa3c8;
          background: rgba(27, 42, 74, 0.5);
          border: 1px solid rgba(143, 163, 200, 0.16);
          border-radius: 12px;
          padding: 11px 12px;
        }

        /* Кнопки */
        .wm-btn {
          width: 100%;
          border: none;
          border-radius: 99px;
          padding: 12px 18px;
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          transition: transform 0.14s ease, opacity 0.2s ease;
          -webkit-tap-highlight-color: transparent;
        }
        .wm-btn:active {
          transform: scale(0.97);
        }
        .wm-btn-gold {
          background: linear-gradient(135deg, #f6c975 0%, #d9913b 100%);
          color: #141a29;
          box-shadow: 0 8px 20px rgba(217, 145, 59, 0.26);
        }
        .wm-btn-secondary {
          background: rgba(255, 255, 255, 0.09);
          color: #e2e8f0;
          border: 1px solid rgba(255, 255, 255, 0.15);
        }

        /* Экран 2: Гладкий чистый лист бумаги */
        .wm-paper-stage {
          position: relative;
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .wm-paper-sheet {
          position: relative;
          width: 100%;
          border-radius: 14px;
          padding: 18px 18px 16px 26px;
          background-color: #fcf8ef;
          background-image:
            linear-gradient(90deg, transparent 17px, rgba(217, 119, 119, 0.26) 17px, rgba(217, 119, 119, 0.26) 18px, transparent 18px),
            repeating-linear-gradient(
              to bottom,
              transparent 0px,
              transparent 27px,
              rgba(148, 163, 184, 0.22) 27px,
              rgba(148, 163, 184, 0.22) 28px
            );
          box-shadow:
            0 14px 32px rgba(0, 0, 0, 0.45),
            inset 0 0 0 1px rgba(214, 195, 163, 0.85);
          text-align: left;
          transition: transform 0.55s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.45s ease;
        }
        .wm-paper-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #8c7355;
          margin-bottom: 8px;
        }
        .wm-textarea {
          width: 100%;
          min-height: 168px;
          border: none;
          background: transparent;
          resize: none;
          outline: none;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 1rem;
          line-height: 28px;
          color: #1e2430;
          caret-color: #9e2a2b;
        }
        .wm-textarea::placeholder {
          color: #a39582;
          font-style: italic;
        }
        .wm-paper-footer {
          display: flex;
          justify-content: flex-end;
          font-size: 0.72rem;
          color: #9c8870;
          margin-top: 4px;
        }
        .wm-error {
          font-size: 0.8rem;
          color: #fca5a5;
          min-height: 1.1em;
        }

        /* Экран 3: Окно подтверждения (редактировать / запечатать) */
        .wm-confirm-overlay {
          position: absolute;
          inset: -6px;
          z-index: 20;
          border-radius: 18px;
          background: rgba(9, 15, 29, 0.94);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid rgba(246, 201, 117, 0.35);
          padding: 22px 18px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 14px;
          animation: wm-fade-in 0.22s ease;
        }
        @keyframes wm-fade-in {
          from { opacity: 0; transform: scale(0.96); }
          to { opacity: 1; transform: scale(1); }
        }
        .wm-confirm-title {
          font-size: 1.05rem;
          font-weight: 700;
          color: #fff7e6;
        }
        .wm-confirm-text {
          font-size: 0.88rem;
          line-height: 1.5;
          color: #c5d4ee;
        }
        .wm-confirm-actions {
          display: flex;
          gap: 10px;
          margin-top: 4px;
        }
        .wm-confirm-actions .wm-btn {
          padding: 11px 12px;
          font-size: 0.85rem;
        }

        /* Экран 4: Анимация складывания в конверт и сургучной печати */
        .wm-seal-stage {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
          padding: 6px 0 4px;
        }
        .wm-envelope-box {
          position: relative;
          width: 264px;
          height: 176px;
          perspective: 900px;
        }
        /* Лист письма, уезжающий внутрь конверта */
        .wm-sliding-letter {
          position: absolute;
          left: 18px;
          right: 18px;
          top: 8px;
          height: 120px;
          background: #fcf8ef;
          border: 1px solid #d6c3a3;
          border-radius: 8px;
          padding: 12px 14px;
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.25);
          z-index: 2;
          transform: translateY(-28px);
          opacity: 1;
          transition: transform 0.65s cubic-bezier(0.34, 1.2, 0.64, 1), opacity 0.45s ease;
        }
        .wm-sliding-letter-lines {
          height: 100%;
          background: repeating-linear-gradient(
            to bottom,
            rgba(148, 163, 184, 0.35) 0px,
            rgba(148, 163, 184, 0.35) 2px,
            transparent 2px,
            transparent 14px
          );
        }
        .wm-envelope-box.is-sealing .wm-sliding-letter,
        .wm-envelope-box.is-sealed .wm-sliding-letter {
          transform: translateY(34px) scale(0.95);
        }

        /* Основа и карман конверта */
        .wm-env-back {
          position: absolute;
          inset: 22px 0 0 0;
          background: #d8be92;
          border-radius: 12px;
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.5);
          z-index: 1;
        }
        .wm-env-front {
          position: absolute;
          inset: 22px 0 0 0;
          border-radius: 12px;
          overflow: hidden;
          z-index: 3;
          pointer-events: none;
        }
        .wm-env-front svg {
          width: 100%;
          height: 100%;
          display: block;
        }

        /* Верхний клапан конверта */
        .wm-env-flap {
          position: absolute;
          top: 22px;
          left: 0;
          width: 100%;
          height: 86px;
          transform-origin: top center;
          transform: rotateX(175deg);
          z-index: 4;
          pointer-events: none;
          transition: transform 0.65s cubic-bezier(0.4, 0, 0.2, 1) 0.45s;
        }
        .wm-env-flap svg {
          width: 100%;
          height: 100%;
          display: block;
          filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.25));
        }
        .wm-envelope-box.is-sealing .wm-env-flap,
        .wm-envelope-box.is-sealed .wm-env-flap {
          transform: rotateX(0deg);
        }

        /* Сургучная печать */
        .wm-wax-seal {
          position: absolute;
          left: 50%;
          top: 94px;
          width: 54px;
          height: 54px;
          margin-left: -27px;
          margin-top: -27px;
          z-index: 5;
          opacity: 0;
          transform: scale(2.1);
          pointer-events: none;
          transition: transform 0.42s cubic-bezier(0.22, 1.35, 0.45, 1) 1.05s,
                      opacity 0.25s ease 1.05s;
        }
        .wm-envelope-box.is-sealing .wm-wax-seal {
          opacity: 1;
          transform: scale(1);
        }
        .wm-envelope-box.is-sealed .wm-wax-seal {
          opacity: 1;
          transform: scale(1);
          transition: none;
        }
        .wm-envelope-box.is-sealed .wm-env-flap,
        .wm-envelope-box.is-sealed .wm-sliding-letter {
          transition: none;
        }

        .wm-sealed-caption {
          font-size: 0.9rem;
          line-height: 1.5;
          color: #dce6fa;
          opacity: 0;
          transform: translateY(6px);
          transition: opacity 0.4s ease 1.35s, transform 0.4s ease 1.35s;
        }
        .wm-sealed-caption.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
        .wm-sealed-caption.is-instant {
          opacity: 1;
          transform: translateY(0);
          transition: none;
        }
        .wm-unlock-date {
          display: block;
          margin-top: 6px;
          font-size: 0.8rem;
          color: #f6c975;
          font-weight: 600;
        }

        /* Вид письма после наступления момента открытия */
        .wm-opened-letter {
          width: 100%;
          border-radius: 14px;
          padding: 20px 18px 20px 26px;
          background-color: #fcf8ef;
          background-image:
            linear-gradient(90deg, transparent 17px, rgba(217, 119, 119, 0.26) 17px, rgba(217, 119, 119, 0.26) 18px, transparent 18px),
            repeating-linear-gradient(
              to bottom,
              transparent 0px,
              transparent 27px,
              rgba(148, 163, 184, 0.22) 27px,
              rgba(148, 163, 184, 0.22) 28px
            );
          box-shadow:
            0 14px 32px rgba(0, 0, 0, 0.45),
            inset 0 0 0 1px rgba(214, 195, 163, 0.85);
          text-align: left;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 1rem;
          line-height: 28px;
          color: #1e2430;
          white-space: pre-wrap;
          word-break: break-word;
        }
      `;
      document.head.appendChild(style);
    }

    const unlockDate = this.getUnlockDate();
    const now = new Date();
    const isUnlockedTime = now >= unlockDate;
    const saved = this.loadMail();

    const formattedUnlock = unlockDate.toLocaleString("ru-RU", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });

    const renderEnvelopeHTML = (isAlreadySealed) => `
      <div class="wm-seal-stage">
        <div class="wm-envelope-box ${isAlreadySealed ? "is-sealed" : ""}" id="wmEnvelopeBox">
          <div class="wm-env-back"></div>
          <div class="wm-sliding-letter">
            <div class="wm-sliding-letter-lines"></div>
          </div>
          <div class="wm-env-front">
            <svg viewBox="0 0 264 154" preserveAspectRatio="none">
              <defs>
                <linearGradient id="wmPocketGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stop-color="#f3e2c3" />
                  <stop offset="100%" stop-color="#dec394" />
                </linearGradient>
              </defs>
              <polygon points="0,0 132,84 0,154" fill="#ead5b0" />
              <polygon points="264,0 132,84 264,154" fill="#e5ce9f" />
              <polygon points="0,154 132,74 264,154" fill="url(#wmPocketGrad)" />
              <path d="M 0 0 L 132 84 L 264 0 M 0 154 L 132 74 L 264 154" fill="none" stroke="#c5a470" stroke-width="1.4" />
            </svg>
          </div>
          <div class="wm-env-flap">
            <svg viewBox="0 0 264 86" preserveAspectRatio="none">
              <defs>
                <linearGradient id="wmFlapGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stop-color="#f7ebd4" />
                  <stop offset="100%" stop-color="#dcc08e" />
                </linearGradient>
              </defs>
              <polygon points="0,0 264,0 132,84" fill="url(#wmFlapGrad)" stroke="#c5a470" stroke-width="1.4" />
            </svg>
          </div>
          <div class="wm-wax-seal">
            <svg viewBox="0 0 64 64">
              <defs>
                <radialGradient id="wmSealBody" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stop-color="#f87171" />
                  <stop offset="55%" stop-color="#b91c1c" />
                  <stop offset="100%" stop-color="#7f1d1d" />
                </radialGradient>
              </defs>
              <circle cx="32" cy="32" r="28" fill="url(#wmSealBody)" stroke="#691414" stroke-width="2" />
              <circle cx="32" cy="32" r="21" fill="none" stroke="#fecaca" stroke-width="1.2" opacity="0.5" />
              <path d="M 32 18 L 35.3 26.8 L 44.8 27.3 L 37.4 33.3 L 39.8 42.5 L 32 37.3 L 24.2 42.5 L 26.6 33.3 L 19.2 27.3 L 28.7 26.8 Z" fill="#fee2e2" opacity="0.92" />
            </svg>
          </div>
        </div>

        <div class="wm-sealed-caption ${isAlreadySealed ? "is-instant" : ""}" id="wmSealedCaption">
          Письмо запечатано. Открыть или изменить его раньше времени нельзя.
          <span class="wm-unlock-date">Откроется: ${formattedUnlock}</span>
        </div>
      </div>
    `;

    // 1. Уже запечатано и срок ещё не наступил
    if (saved && saved.sealed && !isUnlockedTime) {
      container.innerHTML = `<div class="wm-wrap">${renderEnvelopeHTML(true)}</div>`;
      return;
    }

    // 2. Срок наступил — показываем распечатанное письмо
    if (saved && saved.sealed && isUnlockedTime) {
      container.innerHTML = `
        <div class="wm-wrap" style="gap: 12px;">
          <div class="wm-badge">Письмо распечатано</div>
          <div class="wm-opened-letter" id="wmOpenedLetter"></div>
        </div>
      `;
      container.querySelector("#wmOpenedLetter").textContent = saved.text || "";
      return;
    }

    // 3. Первое открытие: экран с пояснением об анонимности и локальном хранении
    let draftText = "";

    const renderIntroStep = () => {
      container.innerHTML = `
        <div class="wm-wrap">
          <div class="wm-intro-card">
            <div class="wm-badge">Анонимно и лично</div>
            <p class="wm-intro-text">
              Это письмо полностью анонимное: оно никуда не отправляется и сохранится только в памяти твоего браузера на этом устройстве.
            </p>
            <div class="wm-intro-note">
              После отправки письмо запечатается — открыть, прочитать или изменить его до назначенного момента будет нельзя.
            </div>
            <button type="button" class="wm-btn wm-btn-gold" id="wmIntroOkBtn">Ок</button>
          </div>
        </div>
      `;

      container.querySelector("#wmIntroOkBtn").addEventListener("click", renderWriteStep);
    };

    // 4. Экран ввода текста на бумаге + окно подтверждения
    const renderWriteStep = () => {
      container.innerHTML = `
        <div class="wm-wrap">
          <div class="wm-paper-stage" id="wmPaperStage">
            <div class="wm-paper-sheet" id="wmPaperSheet">
              <div class="wm-paper-header">
                <span>Зимняя почта</span>
                <span>Декабрь 2026</span>
              </div>
              <textarea
                id="wmTextarea"
                class="wm-textarea"
                maxlength="1200"
                placeholder="Напиши здесь всё, что хочется сохранить до назначенного дня..."
              ></textarea>
              <div class="wm-paper-footer">
                <span id="wmCharCount">0 / 1200</span>
              </div>
            </div>

            <div class="wm-error" id="wmError"></div>
            <button type="button" class="wm-btn wm-btn-gold" id="wmSendBtn">Отправить</button>
          </div>
        </div>
      `;

      const stage = container.querySelector("#wmPaperStage");
      const textarea = container.querySelector("#wmTextarea");
      const charCount = container.querySelector("#wmCharCount");
      const errorEl = container.querySelector("#wmError");
      const sendBtn = container.querySelector("#wmSendBtn");

      textarea.value = draftText;
      charCount.textContent = `${draftText.length} / 1200`;

      textarea.addEventListener("input", () => {
        draftText = textarea.value;
        charCount.textContent = `${draftText.length} / 1200`;
        if (errorEl.textContent) errorEl.textContent = "";
      });

      sendBtn.addEventListener("click", () => {
        const cleanText = textarea.value.trim();
        if (!cleanText) {
          errorEl.textContent = "Лист пока пустой — напиши хотя бы пару слов.";
          textarea.focus();
          return;
        }

        if (stage.querySelector("#wmConfirmOverlay")) return;

        const overlay = document.createElement("div");
        overlay.className = "wm-confirm-overlay";
        overlay.id = "wmConfirmOverlay";
        overlay.innerHTML = `
          <div class="wm-confirm-title">Запечатать письмо?</div>
          <div class="wm-confirm-text">
            После этого письмо нельзя будет переписать, отредактировать или открыть до наступления назначенного момента.
          </div>
          <div class="wm-confirm-actions">
            <button type="button" class="wm-btn wm-btn-secondary" id="wmEditBtn">Редактировать</button>
            <button type="button" class="wm-btn wm-btn-gold" id="wmConfirmSealBtn">Запечатать</button>
          </div>
        `;

        stage.appendChild(overlay);

        overlay.querySelector("#wmEditBtn").addEventListener("click", () => {
          overlay.remove();
          textarea.focus();
        });

        overlay.querySelector("#wmConfirmSealBtn").addEventListener("click", () => {
          this.saveMail({
            sealed: true,
            text: cleanText,
            createdAt: new Date().toISOString()
          });

          container.innerHTML = `<div class="wm-wrap">${renderEnvelopeHTML(false)}</div>`;

          const envBox = container.querySelector("#wmEnvelopeBox");
          const caption = container.querySelector("#wmSealedCaption");

          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              envBox.classList.add("is-sealing");
              caption.classList.add("is-visible");
            });
          });
        });
      });
    };

    renderIntroStep();
  }
};