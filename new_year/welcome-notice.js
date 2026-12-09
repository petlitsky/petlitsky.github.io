(function() {
  const NOTICE_KEY = "advent_single_device_notice_v1";

  try {
    if (localStorage.getItem(NOTICE_KEY)) return;
  } catch (e) {}

  function initNotice() {
    if (document.getElementById("adventDeviceNotice")) return;

    const style = document.createElement("style");
    style.id = "adventDeviceNoticeStyles";
    style.textContent = `
      .advent-notice-backdrop {
        position: fixed;
        inset: 0;
        z-index: 99999;
        background: rgba(5, 7, 15, 0.86);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
        opacity: 0;
        transition: opacity 0.35s ease;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      }
      .advent-notice-backdrop.is-visible {
        opacity: 1;
      }
      .advent-notice-card {
        position: relative;
        width: 100%;
        max-width: 360px;
        background: linear-gradient(165deg, #162138 0%, #0b1120 100%);
        border: 1px solid rgba(245, 198, 115, 0.28);
        border-radius: 20px;
        padding: 28px 24px 24px;
        text-align: center;
        color: #f0f4ff;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        transform: translateY(16px) scale(0.96);
        transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .advent-notice-backdrop.is-visible .advent-notice-card {
        transform: translateY(0) scale(1);
      }
      .advent-notice-badge {
        display: inline-block;
        font-size: 0.7rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: #f5c673;
        background: rgba(245, 198, 115, 0.14);
        border: 1px solid rgba(245, 198, 115, 0.25);
        padding: 4px 12px;
        border-radius: 99px;
        margin-bottom: 14px;
      }
      .advent-notice-title {
        font-size: 1.18rem;
        font-weight: 700;
        color: #ffffff;
        margin: 0 0 12px;
        line-height: 1.3;
      }
      .advent-notice-text {
        font-size: 0.93rem;
        line-height: 1.55;
        color: #dbe4f5;
        margin: 0 0 14px;
      }
      .advent-notice-text strong {
        color: #fae09e;
        font-weight: 600;
      }
      .advent-notice-note {
        font-size: 0.82rem;
        line-height: 1.48;
        color: #8fa3c8;
        background: rgba(27, 42, 74, 0.55);
        border: 1px solid rgba(143, 163, 200, 0.15);
        border-radius: 12px;
        padding: 12px 14px;
        margin: 0 0 22px;
      }
      .advent-notice-btn {
        width: 100%;
        padding: 13px 20px;
        border: none;
        border-radius: 99px;
        background: linear-gradient(135deg, #f5c673 0%, #d9913b 100%);
        color: #141a29;
        font-size: 0.92rem;
        font-weight: 700;
        letter-spacing: 0.02em;
        cursor: pointer;
        box-shadow: 0 8px 20px rgba(217, 145, 59, 0.28);
        transition: transform 0.15s ease, filter 0.2s ease;
        -webkit-tap-highlight-color: transparent;
      }
      .advent-notice-btn:active {
        transform: scale(0.97);
      }
    `;
    document.head.appendChild(style);

    const backdrop = document.createElement("div");
    backdrop.id = "adventDeviceNotice";
    backdrop.className = "advent-notice-backdrop";
    backdrop.innerHTML = `
      <div class="advent-notice-card" role="dialog" aria-modal="true" aria-labelledby="adventNoticeTitle">
        <div class="advent-notice-badge">Важно перед началом</div>
        <h3 class="advent-notice-title" id="adventNoticeTitle">Используй одно устройство</h3>
        <p class="advent-notice-text">
          Пожалуйста, открывай этот сайт с <strong>одного мобильного устройства</strong> и в одном браузере.
        </p>
        <div class="advent-notice-note">
          У проекта нет платных серверов и облачной базы данных, поэтому все открытые дни, предсказания и твои подарки сохраняются прямо в памяти этого браузера.
        </div>
        <button type="button" class="advent-notice-btn" id="adventNoticeClose">Всё понятно!</button>
      </div>
    `;

    document.body.appendChild(backdrop);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        backdrop.classList.add("is-visible");
      });
    });

    const closeBtn = backdrop.querySelector("#adventNoticeClose");
    closeBtn.addEventListener("click", () => {
      try {
        localStorage.setItem(NOTICE_KEY, "1");
      } catch (e) {}

      backdrop.classList.remove("is-visible");
      setTimeout(() => {
        backdrop.remove();
        style.remove();
      }, 360);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNotice);
  } else {
    initNotice();
  }
})();
