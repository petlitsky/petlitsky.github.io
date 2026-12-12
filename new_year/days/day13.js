window.ADVENT_DAY_13 = {
  text: "Старый радиоприёмник",
  icon: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 200" width="160" height="134">
      <defs>
        <linearGradient id="rdWood" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#8b4d27" />
          <stop offset="55%" stop-color="#5e3015" />
          <stop offset="100%" stop-color="#3a1c0b" />
        </linearGradient>
        <linearGradient id="rdDial" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#fff0bd" />
          <stop offset="50%" stop-color="#f5c673" />
          <stop offset="100%" stop-color="#d48c35" />
        </linearGradient>
        <filter id="rdShadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#040814" flood-opacity="0.5" />
        </filter>
      </defs>
      <g filter="url(#rdShadow)">
        <line x1="176" y1="68" x2="206" y2="18" stroke="#cbd5e1" stroke-width="3.5" stroke-linecap="round" />
        <circle cx="207" cy="17" r="4" fill="#f6c975" />
        <rect x="34" y="66" width="172" height="106" rx="14" fill="url(#rdWood)" stroke="#9e5d34" stroke-width="1.5" />
        <rect x="48" y="80" width="84" height="32" rx="6" fill="#1e150e" stroke="#a6693e" stroke-width="1.5" />
        <rect x="52" y="84" width="76" height="24" rx="4" fill="url(#rdDial)" opacity="0.92" />
        <line x1="68" y1="86" x2="68" y2="106" stroke="#5e3015" stroke-width="1.2" opacity="0.55" />
        <line x1="88" y1="86" x2="88" y2="106" stroke="#5e3015" stroke-width="1.2" opacity="0.55" />
        <line x1="108" y1="86" x2="108" y2="106" stroke="#5e3015" stroke-width="1.2" opacity="0.55" />
        <line x1="94" y1="83" x2="94" y2="109" stroke="#dc2626" stroke-width="2.2" stroke-linecap="round" />
        <g stroke="#2a1408" stroke-width="3" stroke-linecap="round">
          <line x1="54" y1="126" x2="126" y2="126" />
          <line x1="54" y1="136" x2="126" y2="136" />
          <line x1="54" y1="146" x2="126" y2="146" />
          <line x1="54" y1="156" x2="126" y2="156" />
        </g>
        <circle cx="168" cy="126" r="21" fill="#2c1609" stroke="#d9a05b" stroke-width="2" />
        <circle cx="168" cy="126" r="14" fill="#4d2812" stroke="#f6c975" stroke-width="1.2" />
        <line x1="168" y1="112" x2="168" y2="121" stroke="#fff3cd" stroke-width="2.5" stroke-linecap="round" />
        <rect x="50" y="172" width="18" height="8" rx="3" fill="#2b1509" />
        <rect x="172" y="172" width="18" height="8" rx="3" fill="#2b1509" />
      </g>
    </svg>
  `,

  STORAGE_KEY: "advent_day13_attic_radio_v14",
  HOLIDAY_FREQUENCY: 98.8,

  loadState: function () {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  },

  saveState: function (data) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    } catch (e) {}
  },

  renderModal: function (container) {
    if (!document.getElementById("attic-radio-styles-v14")) {
      const style = document.createElement("style");
      style.id = "attic-radio-styles-v14";
      style.textContent = `
        .ar-wrap {
          position: relative;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          user-select: none;
          -webkit-user-select: none;
        }
        .ar-topbar {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          font-size: 0.72rem;
          color: #9fb3d9;
        }
        .ar-pill {
          background: rgba(15, 25, 48, 0.88);
          border: 1px solid rgba(159, 208, 255, 0.25);
          border-radius: 99px;
          padding: 4px 11px;
          font-weight: 700;
          color: #e6eefc;
        }

        .ar-attic-scene {
          position: relative;
          width: 100%;
          max-width: 344px;
          height: 332px;
          border-radius: 18px;
          overflow: hidden;
          background: #080a0f;
          border: 1px solid rgba(215, 190, 150, 0.22);
          box-shadow: inset 0 0 48px rgba(0, 0, 0, 0.92);
          touch-action: none;
          cursor: none;
        }
        .ar-attic-bg-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
          pointer-events: none;
        }

        .ar-hidden-item {
          position: absolute;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          padding: 5px;
          border-radius: 10px;
          background: rgba(12, 16, 26, 0.78);
          border: 1px solid rgba(246, 201, 117, 0.35);
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.75);
          opacity: 0;
          pointer-events: none;
          transform: scale(0.82);
          transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease;
        }
        .ar-hidden-item.is-exposed {
          z-index: 5;
          opacity: 1;
          pointer-events: auto;
          transform: scale(1);
        }
        .ar-hidden-item.is-exposed:hover {
          transform: scale(1.08);
        }
        .ar-hidden-item.is-collected {
          opacity: 0 !important;
          pointer-events: none !important;
          transform: scale(0.4) !important;
          z-index: 2 !important;
        }

        .ar-cover {
          position: absolute;
          border: none;
          padding: 0;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
          z-index: 4;
          transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ar-painting {
          left: 24px;
          top: 66px;
          width: 78px;
          height: 62px;
          border-radius: 5px;
          background:
            linear-gradient(165deg, rgba(32, 52, 84, 0.96) 0%, rgba(16, 26, 44, 0.98) 62%, rgba(215, 222, 232, 0.95) 62%, rgba(165, 174, 188, 0.95) 100%);
          border: 4px solid #7d4920;
          box-shadow: 0 8px 18px rgba(0, 0, 0, 0.8), inset 0 0 6px rgba(0, 0, 0, 0.5);
          transform-origin: top left;
        }
        .ar-painting.is-open {
          transform: rotate(28deg) translate(34px, 16px);
        }

        .ar-cardboard-box {
          right: 22px;
          top: 122px;
          width: 82px;
          height: 64px;
          border-radius: 5px;
          background: linear-gradient(180deg, #9b6b3b 0%, #68421e 100%);
          border: 1px solid rgba(255, 224, 178, 0.25);
          box-shadow: 0 8px 16px rgba(0, 0, 0, 0.78);
        }
        .ar-cardboard-flap {
          position: absolute;
          left: -1px;
          right: -1px;
          top: -2px;
          height: 15px;
          border-radius: 4px;
          background: #b5824d;
          border-bottom: 1px solid #422810;
          transform-origin: right top;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ar-cardboard-box.is-open .ar-cardboard-flap {
          transform: rotate(45deg) translate(14px, -18px);
        }
        .ar-cardboard-box.is-open {
          transform: translate(16px, 28px) rotate(6deg);
        }

        .ar-wood-crate {
          left: 14px;
          top: 224px;
          width: 102px;
          height: 84px;
          border-radius: 7px;
          background: repeating-linear-gradient(
            180deg,
            #683a1c 0px,
            #683a1c 19px,
            #3d200d 19px,
            #3d200d 22px
          );
          border: 2px solid #8c512a;
          box-shadow: 0 10px 18px rgba(0, 0, 0, 0.82);
        }
        .ar-wood-crate.is-open {
          transform: translate(22px, 54px) rotate(-6deg);
        }

        .ar-chest-drawer {
          left: 128px;
          top: 234px;
          width: 92px;
          height: 74px;
          border-radius: 7px;
          background: linear-gradient(180deg, #4f2b14 0%, #2c1609 100%);
          border: 1.5px solid #8f542d;
          box-shadow: 0 9px 18px rgba(0, 0, 0, 0.82);
        }
        .ar-chest-drawer::after {
          content: "";
          position: absolute;
          left: 50%;
          top: 15px;
          width: 26px;
          height: 6px;
          border-radius: 99px;
          background: #e3b362;
          transform: translateX(-50%);
        }
        .ar-chest-drawer.is-open {
          transform: translateY(52px);
        }

        .ar-corner-box {
          right: 14px;
          top: 228px;
          width: 88px;
          height: 78px;
          border-radius: 7px;
          background: linear-gradient(180deg, #3a2b22 0%, #211712 100%);
          border: 1.5px solid rgba(196, 168, 138, 0.28);
          box-shadow: 0 10px 18px rgba(0, 0, 0, 0.82);
        }
        .ar-corner-lid {
          position: absolute;
          left: -2px;
          right: -2px;
          top: -3px;
          height: 15px;
          border-radius: 5px;
          background: #523e32;
          border-bottom: 1px solid #170f0b;
          transform-origin: left top;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ar-corner-box.is-open .ar-corner-lid {
          transform: rotate(-42deg) translate(-12px, -16px);
        }
        .ar-corner-box.is-open {
          transform: translate(24px, 48px) rotate(7deg);
        }

        .ar-darkness {
          position: absolute;
          inset: 0;
          z-index: 6;
          pointer-events: none;
          background: radial-gradient(
            circle 68px at var(--fx, 50%) var(--fy, 45%),
            rgba(5, 8, 16, 0.04) 0%,
            rgba(5, 8, 16, 0.78) 60%,
            rgba(3, 6, 12, 0.98) 100%
          );
        }
        .ar-beam-halo {
          position: absolute;
          left: var(--fx, 50%);
          top: var(--fy, 45%);
          width: 136px;
          height: 136px;
          margin-left: -68px;
          margin-top: -68px;
          border-radius: 50%;
          border: 1px solid rgba(255, 244, 204, 0.24);
          box-shadow: 0 0 26px rgba(255, 236, 179, 0.16);
          pointer-events: none;
          z-index: 7;
        }

        .ar-slots-grid {
          width: 100%;
          max-width: 344px;
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 5px;
        }
        .ar-slot {
          min-height: 50px;
          border-radius: 10px;
          background: rgba(12, 20, 38, 0.82);
          border: 1px dashed rgba(159, 208, 255, 0.26);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4px;
          transition: border-color 0.25s ease, background 0.25s ease, transform 0.25s ease;
        }
        .ar-slot.is-filled {
          border-style: solid;
          border-color: rgba(246, 201, 117, 0.55);
          background: rgba(25, 39, 68, 0.92);
          animation: ar-slot-pop 0.35s cubic-bezier(0.22, 1.3, 0.4, 1);
        }
        @keyframes ar-slot-pop {
          0% { transform: translateY(-8px) scale(0.88); }
          100% { transform: translateY(0) scale(1); }
        }
        .ar-slot-draggable {
          cursor: grab;
          touch-action: none;
        }
        .ar-slot-draggable:active {
          cursor: grabbing;
        }
        .ar-slot.is-installed {
          opacity: 0.42;
          cursor: default;
          border-color: rgba(74, 222, 128, 0.45);
        }

        .ar-workbench {
          position: relative;
          width: 100%;
          max-width: 344px;
          background: linear-gradient(165deg, rgba(22, 34, 60, 0.94) 0%, rgba(10, 16, 30, 0.97) 100%);
          border: 1px solid rgba(159, 208, 255, 0.28);
          border-radius: 18px;
          padding: 24px 10px 14px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          box-shadow: 0 14px 32px rgba(0, 0, 0, 0.45);
          touch-action: none;
        }

        .ar-radio-chassis {
          position: relative;
          width: 274px;
          height: 176px;
          border-radius: 16px;
          border: 2px dashed rgba(246, 201, 117, 0.45);
          background: rgba(15, 23, 42, 0.55);
          padding: 11px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: all 0.4s ease;
        }
        .ar-radio-chassis.has-case {
          border-style: solid;
          border-color: #a86438;
          background: linear-gradient(155deg, #8a4b25 0%, #582c12 58%, #381a09 100%);
          box-shadow: 0 12px 26px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 232, 194, 0.22);
        }
        .ar-radio-chassis.is-powered .ar-dial-screen {
          background: linear-gradient(90deg, #5c3210 0%, #f6c975 32%, #fff2c2 50%, #f6c975 68%, #5c3210 100%);
          box-shadow: 0 0 20px rgba(246, 201, 117, 0.58), inset 0 0 8px rgba(255, 255, 255, 0.72);
          color: #2b1405;
        }

        .ar-antenna-slot {
          position: absolute;
          right: 24px;
          top: -34px;
          width: 34px;
          height: 34px;
        }
        .ar-drop-zone {
          border: 1.5px dashed rgba(246, 201, 117, 0.55);
          background: rgba(246, 201, 117, 0.08);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.62rem;
          font-weight: 700;
          color: #f8df9b;
          text-align: center;
          transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
        }
        .ar-drop-zone.is-over {
          background: rgba(246, 201, 117, 0.28);
          border-color: #ffe599;
          transform: scale(1.05);
        }
        .ar-drop-zone.is-done {
          border-style: solid;
          border-color: rgba(74, 222, 128, 0.6);
          background: rgba(22, 101, 52, 0.3);
          color: #bbf7d0;
        }
        .ar-drop-zone.is-clean {
          border: none;
          background: transparent;
          box-shadow: none;
        }
        .ar-board-offset {
          transform: translate(4px, 3px);
        }

        .ar-radio-top {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .ar-dial-screen {
          position: relative;
          flex: 1;
          height: 44px;
          border-radius: 8px;
          background: #1b120b;
          border: 1px solid rgba(246, 201, 117, 0.3);
          color: #8c7658;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 4px 8px;
          overflow: hidden;
          transition: background 0.45s ease, box-shadow 0.45s ease, color 0.45s ease;
        }
        .ar-dial-scale {
          display: flex;
          justify-content: space-between;
          font-size: 0.62rem;
          font-weight: 700;
        }
        .ar-dial-needle {
          position: absolute;
          top: 2px;
          bottom: 2px;
          width: 3px;
          background: #dc2626;
          border-radius: 2px;
          left: var(--needle-x, 12%);
          box-shadow: 0 0 6px rgba(220, 38, 38, 0.75);
          pointer-events: none;
        }
        .ar-battery-slot {
          width: 68px;
          height: 44px;
          flex-shrink: 0;
        }

        .ar-radio-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-top: 6px;
        }
        .ar-board-slot {
          flex: 1;
          height: 76px;
        }
        .ar-grille-lines {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-evenly;
          padding: 6px 10px;
          border-radius: 10px;
          background: rgba(24, 12, 5, 0.38);
          border: 1px solid rgba(246, 201, 117, 0.18);
        }
        .ar-grille-lines span {
          display: block;
          height: 3px;
          border-radius: 99px;
          background: rgba(25, 12, 4, 0.75);
          box-shadow: 0 1px 0 rgba(255, 224, 178, 0.14);
        }
        .ar-knob-slot {
          width: 66px;
          height: 66px;
          flex-shrink: 0;
        }
        .ar-tuning-knob {
          width: 62px;
          height: 62px;
          border-radius: 50%;
          background: radial-gradient(circle at 35% 30%, #4b2812 0%, #231107 78%);
          border: 2.5px solid #e5b567;
          box-shadow: 0 6px 12px rgba(0, 0, 0, 0.55);
          position: relative;
          cursor: grab;
          touch-action: none;
        }
        .ar-tuning-knob:active {
          cursor: grabbing;
        }
        .ar-tuning-knob::after {
          content: "";
          position: absolute;
          top: 5px;
          left: 50%;
          width: 4px;
          height: 16px;
          margin-left: -2px;
          border-radius: 2px;
          background: #fff3cd;
        }

        .ar-drag-ghost {
          position: fixed;
          z-index: 9999;
          pointer-events: none;
          transform: translate(-50%, -50%) scale(1.15);
          filter: drop-shadow(0 10px 18px rgba(0, 0, 0, 0.65));
        }

        .ar-signal-bar {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.76rem;
          font-weight: 700;
          color: #f6c975;
        }

        .ar-status-card {
          width: 100%;
          max-width: 344px;
          background: rgba(11, 18, 34, 0.92);
          border: 1px solid rgba(246, 201, 117, 0.42);
          border-radius: 14px;
          padding: 10px 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 4px;
          min-height: 44px;
          text-align: center;
        }
        .ar-status-text {
          font-size: 0.8rem;
          font-weight: 700;
          color: #f6c975;
          line-height: 1.35;
        }
        .ar-hint {
          font-size: 0.74rem;
          line-height: 1.36;
          color: #96abd2;
          text-align: center;
        }

        .ar-btn {
          border: none;
          border-radius: 99px;
          padding: 9px 16px;
          font-size: 0.78rem;
          font-weight: 700;
          cursor: pointer;
          background: rgba(255, 255, 255, 0.09);
          color: #e2e8f0;
          border: 1px solid rgba(255, 255, 255, 0.14);
        }
        .ar-btn-gold {
          background: linear-gradient(135deg, #f6c975 0%, #d9913b 100%);
          color: #141a29;
          border: none;
        }
      `;
      document.head.appendChild(style);
    }

    const PARTS_KEYS = ["antenna", "battery", "case", "knob", "board"];

    const saved = this.loadState();
    let state = {
      phase: saved && saved.phase ? saved.phase : "search",
      found: {
        antenna: Boolean(saved && saved.found && saved.found.antenna),
        battery: Boolean(saved && saved.found && saved.found.battery),
        case: Boolean(saved && saved.found && saved.found.case),
        knob: Boolean(saved && saved.found && saved.found.knob),
        board: Boolean(saved && saved.found && saved.found.board)
      },
      installed: {
        antenna: Boolean(saved && saved.installed && saved.installed.antenna),
        battery: Boolean(saved && saved.installed && saved.installed.battery),
        case: Boolean(saved && saved.installed && saved.installed.case),
        knob: Boolean(saved && saved.installed && saved.installed.knob),
        board: Boolean(saved && saved.installed && saved.installed.board)
      },
      freqVal: saved && typeof saved.freqVal === "number" ? saved.freqVal : 88.0,
      holidayUnlocked: Boolean(saved && saved.holidayUnlocked)
    };

    if (state.holidayUnlocked) {
      state.freqVal = this.HOLIDAY_FREQUENCY;
    }

    let audioCtx = null;
    let noiseGain = null;
    let ambientGain = null;
    let ambientTimer = null;

    function initAudio() {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;

      if (!audioCtx) {
        try {
          audioCtx = new Ctx();
          if (audioCtx.state === "suspended") audioCtx.resume();

          const bufferSize = audioCtx.sampleRate * 2;
          const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
          const output = noiseBuffer.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) {
            const white = Math.random() * 2 - 1;
            const crackle = Math.random() > 0.995 ? (Math.random() * 2 - 1) * 5.0 : 0;
            output[i] = white * 0.42 + crackle;
          }

          const whiteNoise = audioCtx.createBufferSource();
          whiteNoise.buffer = noiseBuffer;
          whiteNoise.loop = true;

          const bandpass = audioCtx.createBiquadFilter();
          bandpass.type = "bandpass";
          bandpass.frequency.value = 1400;
          bandpass.Q.value = 0.75;

          noiseGain = audioCtx.createGain();
          noiseGain.gain.value = 0;

          whiteNoise.connect(bandpass);
          bandpass.connect(noiseGain);
          noiseGain.connect(audioCtx.destination);
          whiteNoise.start();

          const droneOsc = audioCtx.createOscillator();
          droneOsc.type = "sawtooth";
          droneOsc.frequency.value = 56;

          const droneFilter = audioCtx.createBiquadFilter();
          droneFilter.type = "lowpass";
          droneFilter.frequency.value = 135;

          ambientGain = audioCtx.createGain();
          ambientGain.gain.value = 0.014;

          droneOsc.connect(droneFilter);
          droneFilter.connect(ambientGain);
          ambientGain.connect(audioCtx.destination);
          droneOsc.start();

          startCreepyAmbientLoop();
        } catch (e) {}
      } else if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
    }

    function startCreepyAmbientLoop() {
      if (ambientTimer) clearInterval(ambientTimer);
      ambientTimer = setInterval(() => {
        if (!audioCtx || audioCtx.state !== "running") return;
        if (state.phase !== "search") return;
        if (Math.random() < 0.58) {
          playEerieSound(Math.random() < 0.5 ? "rustle" : "creak");
        }
      }, 3600);
    }

    function playEerieSound(kind) {
      if (!audioCtx) return;
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      const now = audioCtx.currentTime;

      try {
        if (kind === "creak") {
          const osc = audioCtx.createOscillator();
          const filter = audioCtx.createBiquadFilter();
          const gain = audioCtx.createGain();

          osc.type = "sawtooth";
          const startFreq = 180 + Math.random() * 90;
          osc.frequency.setValueAtTime(startFreq, now);
          osc.frequency.linearRampToValueAtTime(startFreq * (0.76 + Math.random() * 0.45), now + 0.36);

          filter.type = "bandpass";
          filter.frequency.setValueAtTime(520, now);
          filter.Q.value = 6.5;

          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.035, now + 0.06);
          gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.38);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(audioCtx.destination);

          osc.start(now);
          osc.stop(now + 0.4);
        } else if (kind === "rustle" || kind === "crackle") {
          const duration = kind === "rustle" ? 0.34 : 0.16;
          const len = Math.floor(audioCtx.sampleRate * duration);
          const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
          const ch = buf.getChannelData(0);
          for (let i = 0; i < len; i++) {
            const env = Math.sin((i / len) * Math.PI);
            const pop = kind === "crackle" && Math.random() > 0.94 ? 3.2 : 1;
            ch[i] = (Math.random() * 2 - 1) * env * pop;
          }

          const src = audioCtx.createBufferSource();
          src.buffer = buf;

          const filter = audioCtx.createBiquadFilter();
          filter.type = "bandpass";
          filter.frequency.setValueAtTime(kind === "rustle" ? 2400 : 1650, now);
          filter.Q.value = 1.4;

          const gain = audioCtx.createGain();
          gain.gain.setValueAtTime(kind === "rustle" ? 0.042 : 0.055, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

          src.connect(filter);
          filter.connect(gain);
          gain.connect(audioCtx.destination);

          src.start(now);
        } else if (kind === "pickup") {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(320, now);
          osc.frequency.exponentialRampToValueAtTime(520, now + 0.12);

          gain.gain.setValueAtTime(0.045, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.15);
        }
      } catch (e) {}
    }

    function updateStaticLevel(clarity, isActive, onHolidayWave) {
      if (!audioCtx || !noiseGain) return;
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      const now = audioCtx.currentTime;
      if (!isActive || onHolidayWave) {
        noiseGain.gain.setTargetAtTime(0, now, 0.06);
        return;
      }
      const staticLevel = Math.max(0.015, (1 - clarity * 0.85) * 0.065);
      noiseGain.gain.setTargetAtTime(staticLevel, now, 0.06);
    }

    function stopAudio() {
      if (ambientTimer) {
        clearInterval(ambientTimer);
        ambientTimer = null;
      }
      if (noiseGain && audioCtx) noiseGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.04);
      if (ambientGain && audioCtx) ambientGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.04);
      if (audioCtx && audioCtx.state !== "closed") audioCtx.close().catch(() => {});
      audioCtx = null;
      noiseGain = null;
      ambientGain = null;
    }

    function partSvg(type) {
      if (type === "antenna") {
        return `
          <svg width="22" height="30" viewBox="0 0 24 34" aria-hidden="true">
            <line x1="12" y1="31" x2="12" y2="7" stroke="#e2e8f0" stroke-width="2.6" stroke-linecap="round" />
            <circle cx="12" cy="5" r="3.4" fill="#f6c975" />
            <rect x="7" y="28" width="10" height="4" rx="1.5" fill="#94a3b8" />
          </svg>
        `;
      }
      if (type === "battery") {
        return `
          <svg width="30" height="22" viewBox="0 0 34 24" aria-hidden="true">
            <rect x="2" y="4" width="26" height="16" rx="3" fill="#334155" stroke="#cbd5e1" stroke-width="1.5" />
            <rect x="4" y="5.5" width="12" height="13" rx="1.5" fill="#dc2626" />
            <rect x="28" y="8.5" width="4" height="7" rx="1" fill="#e2e8f0" />
            <text x="21" y="15.5" font-size="9" font-weight="800" fill="#fde047" text-anchor="middle">+</text>
          </svg>
        `;
      }
      if (type === "case") {
        return `
          <svg width="32" height="24" viewBox="0 0 36 26" aria-hidden="true">
            <rect x="2" y="3" width="32" height="20" rx="4" fill="#7c421e" stroke="#d9a05b" stroke-width="1.6" />
            <rect x="6" y="7" width="14" height="6" rx="1.5" fill="#f6c975" />
            <circle cx="27" cy="15" r="3.5" fill="#2c1609" stroke="#f6c975" stroke-width="1" />
          </svg>
        `;
      }
      if (type === "knob") {
        return `
          <svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true">
            <circle cx="14" cy="14" r="11" fill="#3b200f" stroke="#f6c975" stroke-width="2" />
            <line x1="14" y1="4" x2="14" y2="10" stroke="#fff3cd" stroke-width="2.2" stroke-linecap="round" />
          </svg>
        `;
      }
      return `
        <svg width="32" height="24" viewBox="0 0 36 26" aria-hidden="true">
          <rect x="2" y="3" width="32" height="20" rx="3" fill="#15803d" stroke="#86efac" stroke-width="1.4" />
          <rect x="7" y="7" width="8" height="6" rx="1" fill="#1e293b" />
          <circle cx="24" cy="10" r="2.5" fill="#facc15" />
          <path d="M 6 18 H 28 M 19 7 V 18" stroke="#bbf7d0" stroke-width="1.3" />
        </svg>
      `;
    }

    let dragGhost = null;

    const renderView = () => {
      stopAudio();
      const foundCount = Object.values(state.found).filter(Boolean).length;
      const installedCount = Object.values(state.installed).filter(Boolean).length;

      container.innerHTML = `
        <div class="ar-wrap">
          <div class="ar-topbar">
            <span class="ar-pill">${
              state.phase === "search"
                ? `Найдено: ${foundCount} / 5`
                : `Установлено: ${installedCount} / 5`
            }</span>
          </div>
          <div id="arStageHost" style="width:100%;display:flex;flex-direction:column;align-items:center;gap:10px;"></div>
        </div>
      `;

      const host = container.querySelector("#arStageHost");
      if (state.phase === "search") {
        renderSearchPhase(host);
      } else {
        renderTunePhase(host);
      }
    };

    const renderSearchPhase = (host) => {
      const foundCount = Object.values(state.found).filter(Boolean).length;
      const exposed = {
        antenna: false,
        board: false,
        case: false,
        battery: false,
        knob: false
      };

      const initialHint =
        foundCount === 5
          ? "Все 5 деталей найдены — нажми кнопку ниже, чтобы собрать приёмник"
          : "Свети фонариком, открывай коробки и ящики, отодвигай картину и забирай детали";

      host.innerHTML = `
        <div class="ar-attic-scene" id="arAtticScene" style="--fx:50%;--fy:45%;">
          <svg class="ar-attic-bg-svg" viewBox="0 0 344 332" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="atticBeam" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#3c2618" />
                <stop offset="50%" stop-color="#25160d" />
                <stop offset="100%" stop-color="#140b06" />
              </linearGradient>
              <linearGradient id="atticPlank" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#472d1c" />
                <stop offset="100%" stop-color="#1f120a" />
              </linearGradient>
              <linearGradient id="atticWinGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#334c78" stop-opacity="0.7" />
                <stop offset="100%" stop-color="#141e33" stop-opacity="0.9" />
              </linearGradient>
            </defs>

            <polygon points="0,0 172,0 112,205 0,205" fill="#181210" />
            <polygon points="172,0 344,0 344,205 232,205" fill="#120e0d" />

            <polygon points="163,0 181,0 188,205 156,205" fill="url(#atticBeam)" />
            <line x1="0" y1="18" x2="163" y2="188" stroke="#2c1b11" stroke-width="11" />
            <line x1="344" y1="18" x2="181" y2="188" stroke="#23150d" stroke-width="11" />
            <line x1="0" y1="78" x2="132" y2="205" stroke="#1e120b" stroke-width="7" />
            <line x1="344" y1="78" x2="212" y2="205" stroke="#190f09" stroke-width="7" />

            <rect x="150" y="96" width="44" height="54" rx="2" fill="url(#atticWinGlow)" stroke="#3d2718" stroke-width="3" />
            <line x1="172" y1="96" x2="172" y2="150" stroke="#2b1b10" stroke-width="2" />
            <line x1="150" y1="123" x2="194" y2="123" stroke="#2b1b10" stroke-width="2" />

            <path d="M 102 184 L 116 124 L 132 132 L 142 184 Z" fill="#474d59" opacity="0.55" />
            <rect x="18" y="142" width="66" height="62" fill="#21140c" stroke="#362114" stroke-width="1.5" />

            <polygon points="0,205 344,205 344,332 0,332" fill="url(#atticPlank)" />
            <line x1="0" y1="224" x2="344" y2="224" stroke="#120a05" stroke-width="2" />
            <line x1="0" y1="252" x2="344" y2="252" stroke="#120a05" stroke-width="2" />
            <line x1="0" y1="288" x2="344" y2="288" stroke="#120a05" stroke-width="2.5" />

            <line x1="65" y1="205" x2="10" y2="332" stroke="#140b06" stroke-width="1.5" />
            <line x1="125" y1="205" x2="96" y2="332" stroke="#140b06" stroke-width="1.5" />
            <line x1="219" y1="205" x2="248" y2="332" stroke="#140b06" stroke-width="1.5" />
            <line x1="279" y1="205" x2="334" y2="332" stroke="#140b06" stroke-width="1.5" />

            <polygon points="118,214 226,214 244,316 100,316" fill="#4f3728" opacity="0.48" stroke="#7a5942" stroke-width="1.2" />
          </svg>

          <div class="ar-hidden-item ${state.found.antenna ? "is-collected" : ""}" id="arItemAntenna" style="left:44px;top:76px;">
            ${partSvg("antenna")}
          </div>

          <div class="ar-hidden-item ${state.found.board ? "is-collected" : ""}" id="arItemBoard" style="right:42px;top:126px;">
            ${partSvg("board")}
          </div>

          <div class="ar-hidden-item ${state.found.case ? "is-collected" : ""}" id="arItemCase" style="left:42px;top:228px;">
            ${partSvg("case")}
          </div>

          <div class="ar-hidden-item ${state.found.battery ? "is-collected" : ""}" id="arItemBattery" style="left:156px;top:238px;">
            ${partSvg("battery")}
          </div>

          <div class="ar-hidden-item ${state.found.knob ? "is-collected" : ""}" id="arItemKnob" style="right:42px;top:232px;">
            ${partSvg("knob")}
          </div>

          <button type="button" class="ar-cover ar-painting" id="arCoverPainting" aria-label="1"></button>
          <button type="button" class="ar-cover ar-cardboard-box" id="arCoverBoardBox" aria-label="2">
            <span class="ar-cardboard-flap"></span>
          </button>
          <button type="button" class="ar-cover ar-wood-crate" id="arCoverCrate" aria-label="3"></button>
          <button type="button" class="ar-cover ar-chest-drawer" id="arCoverDrawer" aria-label="4"></button>
          <button type="button" class="ar-cover ar-corner-box" id="arCoverCornerBox" aria-label="5">
            <span class="ar-corner-lid"></span>
          </button>

          <div class="ar-darkness"></div>
          <div class="ar-beam-halo"></div>
        </div>

        <div class="ar-slots-grid">
          ${PARTS_KEYS.map(
            (k) => `
              <div class="ar-slot ${state.found[k] ? "is-filled" : ""}">
                ${state.found[k] ? partSvg(k) : ""}
              </div>
            `
          ).join("")}
        </div>

        <div class="ar-status-card">
          <span class="ar-hint" id="arSearchHint">${initialHint}</span>
        </div>

        ${foundCount === 5 ? `<button type="button" class="ar-btn ar-btn-gold" id="arToAssembleBtn">Собрать приёмник →</button>` : ""}
      `;

      const scene = host.querySelector("#arAtticScene");
      const hint = host.querySelector("#arSearchHint");

      const moveBeam = (clientX, clientY) => {
        const rect = scene.getBoundingClientRect();
        const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
        const y = Math.max(0, Math.min(rect.height, clientY - rect.top));
        scene.style.setProperty("--fx", `${x}px`);
        scene.style.setProperty("--fy", `${y}px`);
      };

      scene.addEventListener("pointermove", (e) => {
        initAudio();
        moveBeam(e.clientX, e.clientY);
      });
      scene.addEventListener("pointerdown", (e) => {
        initAudio();
        moveBeam(e.clientX, e.clientY);
      });

      const bindCover = (coverId, itemId, partKey, soundKind) => {
        const coverEl = host.querySelector(coverId);
        const itemEl = host.querySelector(itemId);
        coverEl.addEventListener("click", (e) => {
          e.stopPropagation();
          initAudio();
          const isNowOpen = coverEl.classList.toggle("is-open");
          exposed[partKey] = isNowOpen;
          if (!state.found[partKey]) {
            if (isNowOpen) {
              itemEl.classList.add("is-exposed");
              playEerieSound(soundKind);
              hint.textContent = "Нажми на появившуюся деталь, чтобы забрать её";
            } else {
              itemEl.classList.remove("is-exposed");
              playEerieSound("rustle");
            }
          }
        });
      };

      bindCover("#arCoverPainting", "#arItemAntenna", "antenna", "creak");
      bindCover("#arCoverBoardBox", "#arItemBoard", "board", "rustle");
      bindCover("#arCoverCrate", "#arItemCase", "case", "creak");
      bindCover("#arCoverDrawer", "#arItemBattery", "battery", "crackle");
      bindCover("#arCoverCornerBox", "#arItemKnob", "knob", "rustle");

      const collect = (key) => {
        if (state.found[key] || !exposed[key]) return;
        initAudio();
        playEerieSound("pickup");
        state.found[key] = true;
        this.saveState(state);
        renderView();
      };

      host.querySelector("#arItemAntenna").addEventListener("click", (e) => {
        e.stopPropagation();
        collect("antenna");
      });
      host.querySelector("#arItemBoard").addEventListener("click", (e) => {
        e.stopPropagation();
        collect("board");
      });
      host.querySelector("#arItemCase").addEventListener("click", (e) => {
        e.stopPropagation();
        collect("case");
      });
      host.querySelector("#arItemBattery").addEventListener("click", (e) => {
        e.stopPropagation();
        collect("battery");
      });
      host.querySelector("#arItemKnob").addEventListener("click", (e) => {
        e.stopPropagation();
        collect("knob");
      });

      const toAssembleBtn = host.querySelector("#arToAssembleBtn");
      if (toAssembleBtn) {
        toAssembleBtn.addEventListener("click", () => {
          state.phase = "tune";
          this.saveState(state);
          renderView();
        });
      }
    };

    const renderTunePhase = (host) => {
      const allInstalled = PARTS_KEYS.every((k) => state.installed[k]);
      const isLocked = allInstalled && state.holidayUnlocked;

      const calcSignal = (f) => {
        const dist = Math.abs(f - this.HOLIDAY_FREQUENCY);
        const clarity = dist < 2.2 ? Math.max(0, 1 - dist / 2.2) : 0;
        const matched = dist <= 0.45;
        return { clarity, matched };
      };

      const pct = Math.max(0, Math.min(100, ((state.freqVal - 88) / (108 - 88)) * 100));

      const getTuneHint = () => {
        if (!state.installed.case) {
          return "Перетащи корпус в центр, чтобы начать сборку";
        }
        if (!allInstalled) {
          return "Перетащи оставшиеся детали в нужные места приёмника";
        }
        if (!state.holidayUnlocked) {
          return "Крути ручку настройки или проведи пальцем по панели, чтобы найти волну";
        }
        return "Волна поймана — радиоприёмник появился на колонне на снегу";
      };

      const radioMarkup = `
        <div class="ar-radio-chassis ${state.installed.case ? "has-case" : ""} ${allInstalled ? "is-powered" : ""}" id="arRadioChassis">
          <div class="ar-antenna-slot">
            <div class="ar-drop-zone ${state.installed.antenna ? "is-done" : ""} ${allInstalled ? "is-clean" : ""}" id="arZoneAntenna" style="width:34px;height:34px;">
              ${state.installed.antenna ? partSvg("antenna") : ""}
            </div>
          </div>

          <div class="ar-radio-top">
            <div class="ar-dial-screen" id="arDialScreen" style="--needle-x:${pct}%;">
              <div class="ar-dial-scale">
                <span>88</span>
                <span id="arFreqReadout">${state.freqVal.toFixed(1)}</span>
                <span>108</span>
              </div>
              <div class="ar-dial-needle"></div>
            </div>

            <div class="ar-drop-zone ar-battery-slot ${state.installed.battery ? "is-done" : ""} ${allInstalled ? "is-clean" : ""}" id="arZoneBattery">
              ${!allInstalled && state.installed.battery ? partSvg("battery") : ""}
            </div>
          </div>

          <div class="ar-radio-bottom">
            <div class="ar-drop-zone ar-board-slot ${state.installed.board ? "is-done" : ""} ${allInstalled ? "is-clean" : ""}" id="arZoneBoard">
              ${
                allInstalled
                  ? `<div class="ar-grille-lines"><span></span><span></span><span></span><span></span></div>`
                  : state.installed.board
                  ? `<span class="ar-board-offset">${partSvg("board")}</span>`
                  : ""
              }
            </div>

            <div class="ar-drop-zone ar-knob-slot ${state.installed.knob ? "is-done" : ""} ${allInstalled ? "is-clean" : ""}" id="arZoneKnob" style="border-radius:50%;">
              ${
                state.installed.knob
                  ? `<div class="ar-tuning-knob" id="arTuningKnob" style="transform:rotate(${(pct - 50) * 2.4}deg);"></div>`
                  : ""
              }
            </div>
          </div>
        </div>
      `;

      host.innerHTML = `
        <div class="ar-workbench" id="arWorkbench">
          ${
            isLocked
              ? radioMarkup
              : `
                ${radioMarkup}
                <div class="ar-slots-grid">
                  ${PARTS_KEYS.map(
                    (k) => `
                      <div class="ar-slot is-filled ar-slot-draggable ${state.installed[k] ? "is-installed" : ""}" data-drag-part="${k}">
                        ${partSvg(k)}
                      </div>
                    `
                  ).join("")}
                </div>
              `
          }

          <div class="ar-signal-bar">
            <span id="arSignalStatus">${allInstalled && state.holidayUnlocked ? `${this.HOLIDAY_FREQUENCY.toFixed(1)}` : ""}</span>
            <span id="arSignalPct">${allInstalled ? `${Math.round(calcSignal(state.freqVal).clarity * 100)}%` : ""}</span>
          </div>

          <div class="ar-status-card" id="arStatusCard">
            <span class="ar-status-text" id="arStatusText">${
              allInstalled && state.holidayUnlocked
                ? "Вы настроились на новогоднюю волну"
                : ""
            }</span>
            <span class="ar-hint" id="arTuneHint">${getTuneHint()}</span>
          </div>
        </div>
      `;

      const chassis = host.querySelector("#arRadioChassis");
      const dialScreen = host.querySelector("#arDialScreen");
      const freqReadout = host.querySelector("#arFreqReadout");
      const signalStatus = host.querySelector("#arSignalStatus");
      const signalPct = host.querySelector("#arSignalPct");
      const statusText = host.querySelector("#arStatusText");
      const tuneHint = host.querySelector("#arTuneHint");

      const setCardMessage = (mainMsg, hintMsg) => {
        statusText.textContent = mainMsg || "";
        statusText.style.display = mainMsg ? "" : "none";
        tuneHint.textContent = hintMsg || "";
        tuneHint.style.display = hintMsg ? "" : "none";
      };

      setCardMessage(
        allInstalled && state.holidayUnlocked ? "Вы настроились на новогоднюю волну" : "",
        getTuneHint()
      );

      const applyFrequency = (newFreq) => {
        if (state.holidayUnlocked) return;

        state.freqVal = Math.max(88.0, Math.min(108.0, Number(newFreq.toFixed(1))));
        const p = ((state.freqVal - 88) / (108 - 88)) * 100;
        dialScreen.style.setProperty("--needle-x", `${p}%`);
        freqReadout.textContent = `${state.freqVal.toFixed(1)}`;

        const knobEl = host.querySelector("#arTuningKnob");
        if (knobEl) {
          knobEl.style.transform = `rotate(${(p - 50) * 2.4}deg)`;
        }

        const active = PARTS_KEYS.every((k) => state.installed[k]);
        if (!active) {
          updateStaticLevel(0, false, false);
          return;
        }

        const { clarity, matched } = calcSignal(state.freqVal);
        signalPct.textContent = `${Math.round(clarity * 100)}%`;

        if (matched) {
          state.holidayUnlocked = true;
          state.freqVal = this.HOLIDAY_FREQUENCY;
          const lockedPct = ((this.HOLIDAY_FREQUENCY - 88) / (108 - 88)) * 100;
          dialScreen.style.setProperty("--needle-x", `${lockedPct}%`);
          freqReadout.textContent = `${this.HOLIDAY_FREQUENCY.toFixed(1)}`;
          signalPct.textContent = "100%";
          signalStatus.textContent = `${this.HOLIDAY_FREQUENCY.toFixed(1)}`;
          updateStaticLevel(1, true, true);
          this.saveState(state);
          window.dispatchEvent(new CustomEvent("advent:creation-saved"));
          renderView();
        } else {
          updateStaticLevel(clarity, true, false);
          signalStatus.textContent = "";
          setCardMessage(
            "",
            clarity > 0.15
              ? "Сигнал рядом — подстрой частоту точнее"
              : "Крути ручку настройки, чтобы найти волну"
          );
        }
      };

      if (allInstalled) {
        if (state.holidayUnlocked) {
          updateStaticLevel(1, false, true);
        } else {
          initAudio();
          applyFrequency(state.freqVal);
        }
      }

      if (isLocked) {
        return;
      }

      const zones = {
        case: chassis,
        antenna: host.querySelector("#arZoneAntenna"),
        battery: host.querySelector("#arZoneBattery"),
        board: host.querySelector("#arZoneBoard"),
        knob: host.querySelector("#arZoneKnob")
      };

      let draggingPart = null;

      const clearHighlights = () => {
        Object.values(zones).forEach((z) => z && z.classList.remove("is-over"));
      };

      const detectZone = (x, y) => {
        const subKeys = ["antenna", "battery", "board", "knob"];
        for (const k of subKeys) {
          const el = zones[k];
          if (!el) continue;
          const r = el.getBoundingClientRect();
          if (x >= r.left - 12 && x <= r.right + 12 && y >= r.top - 12 && y <= r.bottom + 12) {
            return k;
          }
        }
        const cr = chassis.getBoundingClientRect();
        if (x >= cr.left && x <= cr.right && y >= cr.top && y <= cr.bottom) {
          return "case";
        }
        return null;
      };

      host.querySelectorAll("[data-drag-part]").forEach((card) => {
        card.addEventListener("pointerdown", (e) => {
          const key = card.dataset.dragPart;
          if (state.installed[key]) return;
          initAudio();
          draggingPart = key;
          card.setPointerCapture(e.pointerId);

          dragGhost = document.createElement("div");
          dragGhost.className = "ar-drag-ghost";
          dragGhost.innerHTML = partSvg(key);
          dragGhost.style.left = `${e.clientX}px`;
          dragGhost.style.top = `${e.clientY}px`;
          document.body.appendChild(dragGhost);
        });

        card.addEventListener("pointermove", (e) => {
          if (!draggingPart || !dragGhost) return;
          dragGhost.style.left = `${e.clientX}px`;
          dragGhost.style.top = `${e.clientY}px`;
          clearHighlights();
          const over = detectZone(e.clientX, e.clientY);
          if (over === draggingPart && zones[over]) {
            zones[over].classList.add("is-over");
          }
        });

        const endDrag = (e) => {
          if (!draggingPart) return;
          const over = detectZone(e.clientX, e.clientY);
          clearHighlights();
          if (dragGhost) {
            dragGhost.remove();
            dragGhost = null;
          }

          if (draggingPart !== "case" && !state.installed.case && over) {
            setCardMessage("", "Сначала перетащи корпус в центр");
            draggingPart = null;
            return;
          }

          if (over === draggingPart) {
            playEerieSound("pickup");
            state.installed[draggingPart] = true;
            this.saveState(state);
            draggingPart = null;
            renderView();
            return;
          } else if (over) {
            setCardMessage("", "Эта деталь подходит для другого слота");
          }
          draggingPart = null;
        };

        card.addEventListener("pointerup", endDrag);
        card.addEventListener("pointercancel", endDrag);
      });

      const knobEl = host.querySelector("#arTuningKnob");
      let turningKnob = false;
      let lastKnobX = 0;

      if (knobEl) {
        knobEl.addEventListener("pointerdown", (e) => {
          if (state.holidayUnlocked) return;
          e.stopPropagation();
          initAudio();
          turningKnob = true;
          lastKnobX = e.clientX;
          knobEl.setPointerCapture(e.pointerId);
        });

        knobEl.addEventListener("pointermove", (e) => {
          if (!turningKnob || state.holidayUnlocked) return;
          const dx = e.clientX - lastKnobX;
          lastKnobX = e.clientX;
          applyFrequency(state.freqVal + dx * 0.14);
        });

        const stopKnob = () => {
          turningKnob = false;
        };
        knobEl.addEventListener("pointerup", stopKnob);
        knobEl.addEventListener("pointercancel", stopKnob);
      }

      let sweepX = null;
      const workbench = host.querySelector("#arWorkbench");
      workbench.addEventListener("pointerdown", (e) => {
        if (state.holidayUnlocked) return;
        if (e.target.closest("#arTuningKnob") || e.target.closest("[data-drag-part]")) return;
        initAudio();
        sweepX = e.clientX;
      });
      workbench.addEventListener("pointermove", (e) => {
        if (state.holidayUnlocked || sweepX === null || !allInstalled) return;
        const dx = e.clientX - sweepX;
        sweepX = e.clientX;
        applyFrequency(state.freqVal + dx * 0.08);
      });
      const stopSweep = () => {
        sweepX = null;
      };
      workbench.addEventListener("pointerup", stopSweep);
      workbench.addEventListener("pointercancel", stopSweep);
    };

    const modalEl = container.closest(".modal");
    if (modalEl) {
      const onClose = (e) => {
        if (!modalEl.classList.contains("is-open")) return;
        const isClose = e.target.closest("#adventClose");
        const isBackdrop = e.target === modalEl;
        const isEsc = e.type === "keydown" && e.key === "Escape";
        if (isClose || isBackdrop || isEsc) {
          stopAudio();
          if (dragGhost) {
            dragGhost.remove();
            dragGhost = null;
          }
        }
      };
      modalEl.addEventListener("click", onClose);
      document.addEventListener("keydown", onClose);
    }

    renderView();
  }
};