// days/day25_3.js
// Заглушка для 3-й карточки 25 декабря.
// Показывает, что слот подхватился, рендерится и открывает модалку.

window.ADVENT_DAY_25_3 = {
  text: "Особенный подарок",

  // Простая SVG-иконка «звезда в круге» — чтобы карточка не выглядела пустой
  icon: `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="ph3Glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fff4c2" stop-opacity="0.9"/>
          <stop offset="70%" stop-color="#f6c975" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="#f6c975" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill="url(#ph3Glow)"/>
      <circle cx="50" cy="50" r="38" fill="none" stroke="#f6c975" stroke-width="1.5" opacity="0.6"/>
      <path d="m50 22 7.4 17.1 18.6 1.6-14 12.4 4.2 18.2L50 61.9l-16.2 9.4 4.2-18.2-14-12.4 18.6-1.6z"
            fill="#ffe07d" stroke="#fff4c2" stroke-width="1.5" stroke-linejoin="round"/>
    </svg>
  `,

  // Модалка: показываем, что слот живой и передаём управление закрытию
  renderModal(container, close) {
    container.innerHTML = `
      <div class="ph3-wrap">
        <div class="ph3-stars" aria-hidden="true">
          <span>✦</span><span>✧</span><span>✦</span><span>✧</span><span>✦</span>
        </div>

        <div class="ph3-icon">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="ph3ModalGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#fff4c2" stop-opacity="1"/>
                <stop offset="70%" stop-color="#f6c975" stop-opacity="0.4"/>
                <stop offset="100%" stop-color="#f6c975" stop-opacity="0"/>
              </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="48" fill="url(#ph3ModalGlow)"/>
            <path d="m50 18 8.8 20.4 22.2 1.9-16.8 14.8 5 21.8L50 65.8l-19.2 11.1 5-21.8-16.8-14.8 22.2-1.9z"
                  fill="#ffe07d" stroke="#fff4c2" stroke-width="2" stroke-linejoin="round"/>
          </svg>
        </div>

        <h3 class="ph3-title">Третья карточка работает!</h3>
        <p class="ph3-text">
          Это заглушка для проверки слота&nbsp;3. Если ты видишь этот экран —
          значит, скрипт <code>days/day25_3.js</code> загрузился, переменная
          <code>ADVENT_DAY_25_3</code> определена, а модалка открывается корректно.
        </p>

        <div class="ph3-badge">Слот&nbsp;3 · 25 декабря</div>

        <button type="button" class="ph3-close" id="ph3CloseBtn">Понятно</button>
      </div>

      <style>
        .ph3-wrap {
          position: relative;
          padding: 8px 4px 4px;
          text-align: center;
          color: #eaf2ff;
          font-family: inherit;
        }
        .ph3-stars {
          position: absolute;
          inset: 0;
          pointer-events: none;
          font-size: 1.1rem;
          color: #f6c975;
        }
        .ph3-stars span {
          position: absolute;
          opacity: 0.85;
          animation: ph3-twinkle 2.4s ease-in-out infinite;
        }
        .ph3-stars span:nth-child(1) { top: 4%;  left: 8%;  animation-delay: 0s; }
        .ph3-stars span:nth-child(2) { top: 12%; right: 10%; animation-delay: 0.4s; }
        .ph3-stars span:nth-child(3) { top: 42%; left: 4%;  animation-delay: 0.9s; }
        .ph3-stars span:nth-child(4) { top: 58%; right: 6%; animation-delay: 1.3s; }
        .ph3-stars span:nth-child(5) { top: 78%; left: 12%; animation-delay: 1.7s; }
        @keyframes ph3-twinkle {
          0%, 100% { opacity: 0.25; transform: scale(0.85); }
          50%      { opacity: 1;    transform: scale(1.1); }
        }

        .ph3-icon {
          width: 140px;
          height: 140px;
          margin: 4px auto 14px;
          filter: drop-shadow(0 8px 22px rgba(246, 201, 117, 0.35));
        }
        .ph3-icon svg { width: 100%; height: 100%; display: block; }

        .ph3-title {
          font-size: 1.25rem;
          font-weight: 800;
          color: #fff8e1;
          margin: 0 0 10px;
          letter-spacing: 0.01em;
        }
        .ph3-text {
          font-size: 0.94rem;
          line-height: 1.6;
          color: #b8c8e6;
          margin: 0 auto 16px;
          max-width: 340px;
        }
        .ph3-text code {
          background: rgba(255, 255, 255, 0.08);
          border-radius: 4px;
          padding: 1px 5px;
          font-size: 0.85em;
          color: #ffe07d;
        }

        .ph3-badge {
          display: inline-block;
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #f6c975;
          background: rgba(246, 201, 117, 0.14);
          border: 1px solid rgba(246, 201, 117, 0.42);
          border-radius: 99px;
          padding: 6px 14px;
          margin-bottom: 18px;
        }

        .ph3-close {
          display: inline-block;
          padding: 11px 26px;
          border-radius: 12px;
          border: 1px solid rgba(246, 201, 117, 0.55);
          background: linear-gradient(180deg, rgba(246, 201, 117, 0.28), rgba(246, 201, 117, 0.14));
          color: #fff8e1;
          font-weight: 700;
          font-size: 0.92rem;
          cursor: pointer;
          transition: transform 0.15s ease, box-shadow 0.2s ease, background 0.2s ease;
        }
        .ph3-close:hover {
          transform: translateY(-1px);
          background: linear-gradient(180deg, rgba(246, 201, 117, 0.4), rgba(246, 201, 117, 0.2));
          box-shadow: 0 8px 20px rgba(246, 201, 117, 0.28);
        }
        .ph3-close:active {
          transform: translateY(0);
        }

        @media (prefers-reduced-motion: reduce) {
          .ph3-stars span { animation: none; opacity: 0.7; }
        }
      </style>
    `;

    // Кнопка «Понятно» вызывает closeModal, переданный из script.js
    const btn = container.querySelector("#ph3CloseBtn");
    if (btn) btn.addEventListener("click", () => close());
  }
};
