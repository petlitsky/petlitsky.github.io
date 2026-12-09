window.ADVENT_DAY_10 = {
  text: "Печенька с предсказанием",
  icon: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 200" width="160" height="134">
      <defs>
        <linearGradient id="cookieRight" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#c9853b" />
          <stop offset="45%" stop-color="#e8ac5e" />
          <stop offset="85%" stop-color="#f7cf86" />
          <stop offset="100%" stop-color="#c47d35" />
        </linearGradient>
        <linearGradient id="cookieLeft" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stop-color="#fae09e" />
          <stop offset="55%" stop-color="#f5c673" />
          <stop offset="88%" stop-color="#e39d49" />
          <stop offset="100%" stop-color="#c77a2c" />
        </linearGradient>
        <linearGradient id="crustEdge" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#eb9c38" />
          <stop offset="100%" stop-color="#bd6819" />
        </linearGradient>
        <linearGradient id="innerFold" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#6e3a10" />
          <stop offset="100%" stop-color="#a86327" stop-opacity="0" />
        </linearGradient>
        <filter id="softShadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#050a18" flood-opacity="0.45" />
        </filter>
      </defs>
      <g filter="url(#softShadow)">
        <path d="M 102 22 C 122 18, 178 36, 198 76 C 208 96, 206 116, 192 120 C 168 124, 132 116, 106 114 C 94 113, 94 34, 102 22 Z" fill="url(#cookieRight)" />
        <path d="M 102 24 C 116 42, 124 85, 114 114 L 98 114 C 95 80, 96 40, 102 24 Z" fill="url(#innerFold)" opacity="0.75" />
        <path d="M 96 34 C 56 44, 34 86, 44 128 C 52 154, 84 172, 108 176 C 114 176, 116 170, 112 164 C 88 158, 58 142, 52 118 C 44 82, 66 48, 96 34 Z" fill="url(#crustEdge)" />
        <path d="M 74 140 L 106 138 L 112 158 L 80 162 Z" fill="#ffffff" stroke="#e2e8f0" stroke-width="0.8" />
        <path d="M 74 140 L 106 138 L 108 145 L 76 147 Z" fill="#cbd5e1" opacity="0.6" />
        <path d="M 102 22 C 76 34, 46 68, 48 108 C 50 132, 68 144, 88 144 C 98 144, 104 156, 110 172 C 114 176, 119 172, 119 162 C 119 124, 114 54, 102 22 Z" fill="url(#cookieLeft)" />
        <ellipse cx="78" cy="84" rx="18" ry="28" transform="rotate(-18 78 84)" fill="#fff9e6" opacity="0.35" />
        <g fill="#b86b21" opacity="0.32">
          <circle cx="72" cy="72" r="1.2" />
          <circle cx="85" cy="95" r="1.5" />
          <circle cx="64" cy="108" r="1.1" />
          <circle cx="92" cy="60" r="1.0" />
          <circle cx="78" cy="122" r="1.3" />
          <circle cx="145" cy="65" r="1.4" />
          <circle cx="165" cy="85" r="1.2" />
          <circle cx="132" cy="88" r="1.1" />
          <circle cx="180" cy="98" r="1.5" />
          <circle cx="155" cy="102" r="1.0" />
        </g>
      </g>
    </svg>
  `,

  predictions: [
    "В новом году тебя ждёт неожиданная встреча, которая перевернёт всё к лучшему.",
    "Твоя самая смелая мечта начнёт сбываться уже в январе.",
    "Скоро в твоей жизни появится повод для искренней, громкой радости.",
    "Удача уже выбрала тебя своим любимчиком на весь предстоящий год.",
    "Тебя ждёт путешествие в место, о котором ты давно думаешь.",
    "Один случайный разговор откроет перед тобой невероятные возможности.",
    "В этом году твои усилия принесут результат втрое больше, чем ты ожидаешь.",
    "Тебя ждёт приятный финансовый сюрприз совсем скоро.",
    "Рядом окажутся люди, с которыми легко, тепло и по-настоящему душевно.",
    "Звёзды шепчут: пора загадывать желание покрупнее — оно исполнится!",
    "Новый год принесёт тебе вдохновение для дела, от которого горят глаза.",
    "Тебя ждёт новость, после которой захочется танцевать от счастья.",
    "Все сомнения останутся в старом году, а в новом будет только уверенность.",
    "Скоро ты получишь подарок, который окажется точным попаданием в сердце.",
    "Твоя доброта вернётся к тебе самым неожиданным и волшебным образом.",
    "Впереди год ярких эмоций, тёплых вечеров и красивых побед.",
    "Ты окажешься в нужном месте и в нужное время — просто доверься интуиции.",
    "Тебя ждёт уютное и очень счастливое событие в кругу близких.",
    "Этот год подарит тебе повод гордиться собой как никогда раньше.",
    "Скоро решится вопрос, который долго не давал покоя — и решится в твою пользу!",
    "В новом году у тебя будет столько энергии, что хватит на все задумки.",
    "Тебя ждёт романтика, от которой замирает сердце и появляются бабочки.",
    "Любое твоё начинание этой зимой получит мощную поддержку судьбы.",
    "Скоро ты найдёшь то, что давно искал(а), причём там, где совсем не ждал(а).",
    "Новый год станет для тебя временем лёгкости, свободы и внутренних открытий.",
    "Тебя ждёт комплимент или признание, которое надолго поднимет настроение.",
    "Впереди — череда приятных совпадений, будто весь мир подыгрывает тебе.",
    "Твой дом в новом году будет полон смеха, уюта и приятных гостей.",
    "Скоро появится шанс попробовать что-то новое — соглашайся без раздумий!",
    "Этот год принесёт гармонию в душу и ясность в мыслях.",
    "Тебя ждёт исполнение желания, которое ты загадывал(а) ещё в детстве.",
    "Успех уже стучится в дверь — осталось только улыбнуться и открыть.",
    "В новом году тебя ждёт больше поводов для смеха, чем за последние три года.",
    "Твоя интуиция в этом году будет работать безошибочно — слушай себя.",
    "Скоро случится маленькое чудо, которое докажет: волшебство существует.",
    "Впереди тебя ждёт знакомство с человеком, который станет настоящим другом.",
    "Твои таланты наконец-то получат заслуженное внимание и оценку.",
    "Новый год принесёт стабильность, спокойствие и уверенность в завтрашнем дне.",
    "Тебя ждёт спонтанная поездка или приключение, которое запомнится навсегда.",
    "Все закрытые двери скоро распахнутся перед твоей настойчивостью и обаянием.",
    "В этом году ты научишься радоваться мелочам и притягивать большие победы.",
    "Скоро ты получишь сообщение, которого тайно ждал(а).",
    "Твой главный козырь в новом году — твоя искренность. Она откроет любые сердца.",
    "Тебя ждёт обновление, которое принесёт свежесть и радость в каждый день.",
    "Фортуна приготовила для тебя джекпот из счастливых моментов.",
    "В новом году ты найдёшь идеальный баланс между делами и отдыхом.",
    "Скоро в твоей жизни появится новое увлечение, которое подарит море драйва.",
    "Тебя ждёт тёплый сюрприз от человека, о котором ты сейчас подумал(а).",
    "Этот год научит тебя верить в чудеса — потому что они начнут происходить.",
    "Твоя улыбка в новом году станет магнитом для хороших событий и людей.",
    "Впереди — год, когда «невозможное» станет твоей повседневностью.",
    "Скоро ты почувствуешь невероятную гордость за свой смелый шаг.",
    "Новый год подарит тебе крепкое здоровье, бодрость и море позитива.",
    "Тебя ждёт исполнение одного очень личного и сокровенного желания.",
    "Счастье уже в пути — осталось сделать всего пару шагов навстречу.",
    "Этот год будет пахнуть мандаринами, хвоей, победами и настоящим счастьем!",
    "Тебя ждёт встреча со старым другом, которая подарит море тёплых воспоминаний.",
    "В этом году каждый твой день будет наполнен смыслом, вдохновением и теплом!"
  ],

  STORAGE_KEY: "advent_day10_cookie_state_v4",

  getSavedState: function() {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  },

  saveState: function(prediction) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify({
        broken: true,
        prediction: prediction
      }));
    } catch (e) {}
  },

  renderModal: function(container, closeModal) {
    if (!document.getElementById("cookie-styles-v4")) {
      const style = document.createElement("style");
      style.id = "cookie-styles-v4";
      style.innerHTML = `
        .cookie-stage {
          position: relative;
          width: 280px;
          height: 220px;
          margin: 0 auto 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          user-select: none;
          -webkit-tap-highlight-color: transparent;
        }

        /* 1. Целая печенька (форма из вашего рабочего файла, повёрнутая под разлом) */
        .cookie-whole-wrap {
          position: relative;
          width: 225px;
          height: 190px;
          transition: transform 0.15s ease;
        }
        .cookie-stage:active .cookie-whole-wrap {
          transform: scale(0.95);
        }
        .cookie-whole-wrap svg {
          width: 100%;
          height: 100%;
          overflow: visible;
        }

        .cookie-crack-lines {
          opacity: 0;
          stroke-dasharray: 85;
          stroke-dashoffset: 85;
          transition: opacity 0.25s ease, stroke-dashoffset 0.4s ease;
        }
        .cookie-whole-wrap.crack-1 .cookie-crack-lines {
          opacity: 0.78;
          stroke-dashoffset: 48;
        }
        .cookie-whole-wrap.crack-2 .cookie-crack-lines {
          opacity: 1;
          stroke-dashoffset: 12;
        }

        .cookie-whole-wrap.shake {
          animation: cookie-wobble 0.4s cubic-bezier(0.36, 0.07, 0.19, 0.97);
        }
        @keyframes cookie-wobble {
          0%, 100% { transform: rotate(0deg) translate(0, 0); }
          20% { transform: rotate(-4deg) translate(-6px, -2px); }
          40% { transform: rotate(4deg) translate(6px, 2px); }
          60% { transform: rotate(-2.5deg) translate(-4px, 1px); }
          80% { transform: rotate(2.5deg) translate(4px, -1px); }
        }

        /* 2. Разломанная печенька: два полых кулёчка с бумажкой-мостиком и имитацией текста */
        .cookie-broken-wrap {
          position: relative;
          width: 280px;
          height: 205px;
          display: none;
        }
        .cookie-broken-wrap.is-visible {
          display: block;
        }
        .cookie-broken-wrap svg {
          width: 100%;
          height: 100%;
          overflow: visible;
        }

        .cone-left {
          transform-origin: 65px 125px;
          transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .cone-right {
          transform-origin: 215px 95px;
          transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .paper-bridge {
          transform-origin: 140px 108px;
          transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease;
        }

        .cookie-broken-wrap.start-split .cone-left {
          transform: translate(26px, -8px) rotate(12deg);
        }
        .cookie-broken-wrap.start-split .cone-right {
          transform: translate(-26px, 8px) rotate(-12deg);
        }
        .cookie-broken-wrap.start-split .paper-bridge {
          transform: scaleX(0.35);
          opacity: 0;
        }

        .cookie-broken-wrap.is-split .cone-left {
          transform: translate(0, 0) rotate(0deg);
        }
        .cookie-broken-wrap.is-split .cone-right {
          transform: translate(0, 0) rotate(0deg);
        }
        .cookie-broken-wrap.is-split .paper-bridge {
          transform: scaleX(1);
          opacity: 1;
        }
        .cookie-broken-wrap.is-split:hover .paper-bridge,
        .cookie-broken-wrap.is-split:active .paper-bridge {
          transform: translateY(-2px) scale(1.02);
        }

        /* Крошки */
        .crumbs-layer {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: visible;
          z-index: 15;
        }
        .crumb {
          position: absolute;
          border-radius: 35% 65% 55% 45%;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.35);
          animation: crumb-fly var(--dur, 0.8s) cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes crumb-fly {
          0% {
            transform: translate(0, 0) rotate(0deg) scale(1);
            opacity: 1;
          }
          75% {
            opacity: 1;
          }
          100% {
            transform: translate(var(--dx), var(--dy)) rotate(var(--rot)) scale(0.3);
            opacity: 0;
          }
        }

        .cookie-modal-hint {
          font-size: 0.82rem;
          color: #8fa3c8;
          margin-top: 8px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          min-height: 1.2em;
          transition: opacity 0.25s ease;
        }

        /* Полноэкранная карточка с предсказанием */
        .fortune-overlay {
          position: fixed;
          inset: 0;
          z-index: 1000;
          background: rgba(5, 7, 15, 0.88);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          animation: overlay-fade 0.3s ease;
        }
        @keyframes overlay-fade {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .fortune-scroll-card {
          position: relative;
          width: 100%;
          max-width: 380px;
          background: linear-gradient(165deg, #fffdf9 0%, #f5ebd6 100%);
          color: #1c2538;
          border-radius: 16px;
          padding: 36px 26px 28px;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65), inset 0 0 0 2px #e5c687;
          text-align: center;
          animation: scroll-unroll 0.45s cubic-bezier(0.22, 1, 0.36, 1);
        }
        @keyframes scroll-unroll {
          0% { transform: scaleY(0.2) scaleX(0.85); opacity: 0; }
          100% { transform: scaleY(1) scaleX(1); opacity: 1; }
        }
        .fortune-scroll-badge {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: #9e6b21;
          background: rgba(224, 159, 62, 0.18);
          padding: 4px 12px;
          border-radius: 99px;
          margin-bottom: 18px;
        }
        .fortune-scroll-text {
          font-size: 1.22rem;
          line-height: 1.55;
          font-weight: 600;
          color: #1b2436;
          margin-bottom: 24px;
        }
        .fortune-scroll-btn {
          background: #1b2a4a;
          color: #f0f4ff;
          border: none;
          border-radius: 99px;
          padding: 10px 24px;
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 0.04em;
          cursor: pointer;
          transition: transform 0.15s ease, background 0.2s ease;
        }
        .fortune-scroll-btn:active {
          transform: scale(0.96);
        }
      `;
      document.head.appendChild(style);
    }

    const saved = this.getSavedState();
    let isBroken = Boolean(saved && saved.broken);
    let chosenPrediction = saved ? saved.prediction : null;
    let crackClicks = 0;

    container.innerHTML = `
      <div class="cookie-stage" id="cookieStage">
        <div class="crumbs-layer" id="crumbsLayer"></div>

        <!-- 1. Целая печенька (та самая форма, развёрнутая под угол разлома) -->
        <div class="cookie-whole-wrap" id="cookieWhole" style="${isBroken ? "display:none;" : ""}">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 200">
            <defs>
              <linearGradient id="mCookieRight" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#c9853b" />
                <stop offset="45%" stop-color="#e8ac5e" />
                <stop offset="85%" stop-color="#f7cf86" />
                <stop offset="100%" stop-color="#c47d35" />
              </linearGradient>
              <linearGradient id="mCookieLeft" x1="15%" y1="10%" x2="85%" y2="90%">
                <stop offset="0%" stop-color="#fae09e" />
                <stop offset="55%" stop-color="#f5c673" />
                <stop offset="88%" stop-color="#e39d49" />
                <stop offset="100%" stop-color="#c77a2c" />
              </linearGradient>
              <linearGradient id="mCrustEdge" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#eb9c38" />
                <stop offset="100%" stop-color="#bd6819" />
              </linearGradient>
              <linearGradient id="mInnerFold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#6e3a10" />
                <stop offset="100%" stop-color="#a86327" stop-opacity="0" />
              </linearGradient>
              <filter id="mSoftShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#050a18" flood-opacity="0.45" />
              </filter>
            </defs>

            <g filter="url(#mSoftShadow)" transform="rotate(24 120 100)">
              <!-- Правая половинка (уходит вправо-вверх, совпадая с правым кулёчком после разлома) -->
              <path d="M 102 22 C 122 18, 178 36, 198 76 C 208 96, 206 116, 192 120 C 168 124, 132 116, 106 114 C 94 113, 94 34, 102 22 Z" fill="url(#mCookieRight)" />
              <path d="M 102 24 C 116 42, 124 85, 114 114 L 98 114 C 95 80, 96 40, 102 24 Z" fill="url(#mInnerFold)" opacity="0.75" />

              <!-- Загнутый бортик слева -->
              <path d="M 96 34 C 56 44, 34 86, 44 128 C 52 154, 84 172, 108 176 C 114 176, 116 170, 112 164 C 88 158, 58 142, 52 118 C 44 82, 66 48, 96 34 Z" fill="url(#mCrustEdge)" />

              <!-- Выглядывающий кончик бумажки -->
              <path d="M 74 140 L 106 138 L 112 158 L 80 162 Z" fill="#ffffff" stroke="#e2e8f0" stroke-width="0.8" />
              <path d="M 74 140 L 106 138 L 108 145 L 76 147 Z" fill="#cbd5e1" opacity="0.6" />

              <!-- Левая половинка (нижне-левая, совпадая с левым кулёчком после разлома) -->
              <path d="M 102 22 C 76 34, 46 68, 48 108 C 50 132, 68 144, 88 144 C 98 144, 104 156, 110 172 C 114 176, 119 172, 119 162 C 119 124, 114 54, 102 22 Z" fill="url(#mCookieLeft)" />
              <ellipse cx="78" cy="84" rx="18" ry="28" transform="rotate(-18 78 84)" fill="#fff9e6" opacity="0.35" />

              <!-- Поры выпечки -->
              <g fill="#b86b21" opacity="0.32">
                <circle cx="72" cy="72" r="1.2" />
                <circle cx="85" cy="95" r="1.5" />
                <circle cx="64" cy="108" r="1.1" />
                <circle cx="92" cy="60" r="1.0" />
                <circle cx="78" cy="122" r="1.3" />
                <circle cx="145" cy="65" r="1.4" />
                <circle cx="165" cy="85" r="1.2" />
                <circle cx="132" cy="88" r="1.1" />
                <circle cx="180" cy="98" r="1.5" />
                <circle cx="155" cy="102" r="1.0" />
              </g>

              <!-- Трещины по линии сгиба при 1 и 2 клике -->
              <g class="cookie-crack-lines" stroke="#5c2d08" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none">
                <path d="M 103 26 L 98 48 L 108 66 L 100 88 L 111 108 L 105 130 L 113 154" />
                <path d="M 108 66 L 122 74" stroke-width="1.6" />
                <path d="M 100 88 L 86 96" stroke-width="1.6" />
                <path d="M 111 108 L 125 116" stroke-width="1.6" />
              </g>
            </g>
          </svg>
        </div>

        <!-- 2. Разломанная печенька: два полых треугольных кулёчка + записка-мостик с имитацией строк -->
        <div class="cookie-broken-wrap ${isBroken ? "is-visible is-split" : ""}" id="cookieBroken">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 205">
            <defs>
              <linearGradient id="coneOuterL" x1="0%" y1="100%" x2="85%" y2="10%">
                <stop offset="0%" stop-color="#f5c570" />
                <stop offset="60%" stop-color="#fbe09c" />
                <stop offset="100%" stop-color="#d98e38" />
              </linearGradient>
              <linearGradient id="coneOuterR" x1="100%" y1="100%" x2="15%" y2="10%">
                <stop offset="0%" stop-color="#e59e48" />
                <stop offset="55%" stop-color="#f8d284" />
                <stop offset="100%" stop-color="#c97d2b" />
              </linearGradient>
              <linearGradient id="coneHollow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#5c2b0a" />
                <stop offset="65%" stop-color="#8f4a19" />
                <stop offset="100%" stop-color="#b86928" />
              </linearGradient>
              <linearGradient id="paperStrip" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#cbd5e1" />
                <stop offset="14%" stop-color="#ffffff" />
                <stop offset="86%" stop-color="#ffffff" />
                <stop offset="100%" stop-color="#cbd5e1" />
              </linearGradient>
              <filter id="bShadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#050a18" flood-opacity="0.45" />
              </filter>
            </defs>

            <g filter="url(#bShadow)">
              <!-- ПРАВЫЙ КУЛЁЧЕК (задняя стенка полости) -->
              <g class="cone-right">
                <path d="M 164 78 L 210 38 C 216 33, 224 35, 228 42 L 268 114 C 272 122, 266 130, 256 128 L 178 114 Z" fill="#c77b2c" />
                <path d="M 164 78 L 212 42 L 222 108 L 176 114 Z" fill="url(#coneHollow)" />
                <path d="M 164 78 C 160 84, 166 106, 176 114 L 184 111 C 176 102, 172 86, 174 79 Z" fill="#e69d45" />
              </g>

              <!-- ЛЕВЫЙ КУЛЁЧЕК (задняя стенка полости) -->
              <g class="cone-left">
                <path d="M 88 86 L 128 112 L 122 164 L 84 134 Z" fill="url(#coneHollow)" />
              </g>

              <!-- ДЛИННАЯ БУМАЖНАЯ ПОЛОСКА-МОСТИК С ИМИТАЦИЕЙ ТЕКСТА -->
              <g class="paper-bridge">
                <path d="M 96 106 C 132 102, 168 90, 198 78 L 204 106 C 172 118, 136 130, 102 134 Z" fill="url(#paperStrip)" stroke="#e2e8f0" stroke-width="0.6" />
                <path d="M 96 106 L 114 104 L 119 132 L 102 134 Z" fill="#94a3b8" opacity="0.45" />
                <path d="M 184 83 L 198 78 L 204 106 L 190 111 Z" fill="#94a3b8" opacity="0.45" />
                <!-- Имитация строчек текста (штрихи без слов) -->
                <g transform="rotate(-17 150 107)" stroke="#94a3b8" stroke-linecap="round">
                  <line x1="120" y1="101" x2="180" y2="101" stroke-width="2.1" opacity="0.7" />
                  <line x1="123" y1="107" x2="174" y2="107" stroke-width="2.1" opacity="0.55" />
                  <line x1="128" y1="113" x2="165" y2="113" stroke-width="2.1" opacity="0.45" />
                </g>
              </g>

              <!-- ПЕРЕДНЯЯ СТЕНКА ПРАВОГО КУЛЁЧКА -->
              <g class="cone-right">
                <path d="M 212 38 C 218 34, 225 37, 230 44 L 269 114 C 273 121, 267 128, 258 127 L 196 116 C 193 96, 196 64, 212 38 Z" fill="url(#coneOuterR)" />
                <ellipse cx="234" cy="86" rx="12" ry="22" transform="rotate(-26 234 86)" fill="#fff9e6" opacity="0.3" />
                <g fill="#9e5216" opacity="0.32">
                  <circle cx="222" cy="74" r="1.2" />
                  <circle cx="238" cy="96" r="1.4" />
                  <circle cx="248" cy="112" r="1.1" />
                  <circle cx="215" cy="102" r="1.2" />
                </g>
              </g>

              <!-- ПЕРЕДНЯЯ СТЕНКА ЛЕВОГО КУЛЁЧКА -->
              <g class="cone-left">
                <path d="M 84 85 C 89 81, 97 83, 101 90 L 124 156 C 127 164, 121 171, 112 171 L 20 175 C 10 175, 6 167, 12 159 L 76 91 C 79 88, 81 86, 84 85 Z" fill="url(#coneOuterL)" />
                <path d="M 88 85 C 94 84, 99 88, 102 95 L 124 157 C 126 163, 123 168, 118 169" fill="none" stroke="#d98932" stroke-width="3" stroke-linecap="round" />
                <ellipse cx="64" cy="134" rx="22" ry="13" transform="rotate(-34 64 134)" fill="#fff9e6" opacity="0.32" />
                <g fill="#9e5216" opacity="0.32">
                  <circle cx="52" cy="144" r="1.3" />
                  <circle cx="74" cy="126" r="1.5" />
                  <circle cx="88" cy="148" r="1.2" />
                  <circle cx="42" cy="160" r="1.1" />
                  <circle cx="96" cy="116" r="1.2" />
                </g>
              </g>
            </g>
          </svg>
        </div>
      </div>

      <div class="cookie-modal-hint" id="cookieModalHint">
        ${isBroken ? "Нажми на печеньку, чтобы прочитать предсказание" : "Нажми на печеньку, чтобы разломить"}
      </div>
    `;

    const stage = container.querySelector("#cookieStage");
    const wholeEl = container.querySelector("#cookieWhole");
    const brokenEl = container.querySelector("#cookieBroken");
    const crumbsLayer = container.querySelector("#crumbsLayer");
    const hintEl = container.querySelector("#cookieModalHint");

    const spawnCrumbs = (count, spreadMultiplier) => {
      const colors = ["#f5c673", "#e8ac5e", "#c9853b", "#fae09e", "#bd6819"];
      for (let i = 0; i < count; i++) {
        const crumb = document.createElement("span");
        crumb.className = "crumb";
        const size = (4 + Math.random() * 5).toFixed(1);
        const angle = Math.random() * Math.PI * 2;
        const dist = (35 + Math.random() * 75) * spreadMultiplier;
        const dx = (Math.cos(angle) * dist).toFixed(1) + "px";
        const dy = (Math.sin(angle) * dist + 25).toFixed(1) + "px";
        const rot = Math.round((Math.random() - 0.5) * 540) + "deg";
        const dur = (0.6 + Math.random() * 0.45).toFixed(2) + "s";

        crumb.style.width = size + "px";
        crumb.style.height = (Number(size) * 0.75).toFixed(1) + "px";
        crumb.style.left = (132 + (Math.random() - 0.5) * 26) + "px";
        crumb.style.top = (98 + (Math.random() - 0.5) * 32) + "px";
        crumb.style.background = colors[i % colors.length];
        crumb.style.setProperty("--dx", dx);
        crumb.style.setProperty("--dy", dy);
        crumb.style.setProperty("--rot", rot);
        crumb.style.setProperty("--dur", dur);

        crumbsLayer.appendChild(crumb);
        setTimeout(() => crumb.remove(), 1100);
      }
    };

    const showPredictionOverlay = () => {
      const existing = document.querySelector(".fortune-overlay");
      if (existing) existing.remove();

      const overlay = document.createElement("div");
      overlay.className = "fortune-overlay";
      overlay.innerHTML = `
        <div class="fortune-scroll-card">
          <div class="fortune-scroll-badge">Твоё предсказание</div>
          <div class="fortune-scroll-text">${chosenPrediction}</div>
          <button type="button" class="fortune-scroll-btn">Сохранить в сердце</button>
        </div>
      `;

      const closeOverlay = () => {
        overlay.remove();
        closeModal();
      };

      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closeOverlay();
      });
      overlay.querySelector(".fortune-scroll-btn").addEventListener("click", closeOverlay);

      document.body.appendChild(overlay);
    };

    stage.addEventListener("click", () => {
      if (isBroken) {
        showPredictionOverlay();
        return;
      }

      crackClicks++;
      wholeEl.classList.remove("shake");
      void wholeEl.offsetWidth;
      wholeEl.classList.add("shake");

      if (crackClicks === 1) {
        wholeEl.classList.add("crack-1");
        spawnCrumbs(6, 0.55);
        hintEl.textContent = "Хрусть! Появилась трещина...";
      } else if (crackClicks === 2) {
        wholeEl.classList.remove("crack-1");
        wholeEl.classList.add("crack-2");
        spawnCrumbs(10, 0.75);
        hintEl.textContent = "Ещё чуть-чуть...";
      } else {
        isBroken = true;
        wholeEl.style.display = "none";
        brokenEl.classList.add("is-visible", "start-split");
        spawnCrumbs(24, 1.15);

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            brokenEl.classList.remove("start-split");
            brokenEl.classList.add("is-split");
          });
        });

        if (!chosenPrediction) {
          const list = this.predictions;
          chosenPrediction = list[Math.floor(Math.random() * list.length)];
          this.saveState(chosenPrediction);
        }

        hintEl.textContent = "Нажми на печеньку, чтобы прочитать предсказание";
      }
    });
  }
};
