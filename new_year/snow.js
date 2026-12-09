const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

let W = 0;
let H = 0;
let flakes = [];
let time = 0;

function makeFlake(anywhere) {
  const r = Math.random() * 2 + 0.8;
  return {
    x: Math.random() * W,
    y: anywhere ? Math.random() * H : -r,
    r,
    speed: 0.4 + r * 0.35 + Math.random() * 0.4,
    drift: (Math.random() - 0.5) * 0.5,
    phase: Math.random() * Math.PI * 2,
    swing: 0.4 + Math.random() * 0.6,
  };
}

function createFlakes() {
  const count = Math.round((W * H) / 12000);
  flakes = Array.from({ length: count }, () => makeFlake(true));
}

function resize() {
  const dpr = window.devicePixelRatio || 1;
  W = window.innerWidth;
  H = window.innerHeight;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  createFlakes();
}

function tick() {
  time += 0.01;
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "rgba(255, 255, 255, 0.85)";

  for (const f of flakes) {
    f.y += f.speed;
    f.x += f.drift + Math.sin(time + f.phase) * f.swing * 0.3;

    if (f.y - f.r > H) Object.assign(f, makeFlake(false));
    if (f.x < -f.r) f.x = W + f.r;
    if (f.x > W + f.r) f.x = -f.r;

    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fill();
  }

  requestAnimationFrame(tick);
}

window.addEventListener("resize", resize);

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  // пользователь просил меньше анимации — снег не запускаем
} else {
  resize();
  tick();
}