const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

let W = 0;
let H = 0;
let flakes = [];
let time = 0;
let rafId = null;

function makeFlake(anywhere) {
  const r = Math.random() * 1.8 + 0.8;
  return {
    x: Math.random() * W,
    y: anywhere ? Math.random() * H : -r,
    r,
    speed: 0.45 + r * 0.35 + Math.random() * 0.35,
    drift: (Math.random() - 0.5) * 0.45,
    phase: Math.random() * Math.PI * 2,
    swing: 0.35 + Math.random() * 0.5,
  };
}

function createFlakes() {
  const isMobile = W <= 600;
  const rawCount = Math.round((W * H) / (isMobile ? 18000 : 12000));
  const count = Math.max(18, Math.min(rawCount, isMobile ? 42 : 90));
  flakes = Array.from({ length: count }, () => makeFlake(true));
}

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  W = window.innerWidth;
  H = window.innerHeight;
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  createFlakes();
}

function tick() {
  if (document.hidden) {
    rafId = null;
    return;
  }

  time += 0.012;
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "rgba(255, 255, 255, 0.82)";
  ctx.beginPath();

  for (let i = 0; i < flakes.length; i++) {
    const f = flakes[i];
    f.y += f.speed;
    f.x += f.drift + Math.sin(time + f.phase) * f.swing * 0.3;

    if (f.y - f.r > H) Object.assign(f, makeFlake(false));
    if (f.x < -f.r) f.x = W + f.r;
    if (f.x > W + f.r) f.x = -f.r;

    ctx.moveTo(f.x + f.r, f.y);
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
  }

  ctx.fill();
  rafId = requestAnimationFrame(tick);
}

function startSnow() {
  if (rafId !== null || document.hidden) return;
  rafId = requestAnimationFrame(tick);
}

function stopSnow() {
  if (rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

window.addEventListener("resize", resize);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stopSnow();
  } else {
    startSnow();
  }
});

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  resize();
  startSnow();
}