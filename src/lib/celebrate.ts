const PETAL_COLORS = [
  ["#f2b6bd", "#c0707a"],
  ["#e8d5a3", "#c9a86c"],
  ["#f6d7d0", "#d79aa2"],
];

const CONFETTI_COLORS = ["#c9a86c", "#6e1f2f", "#e8d5a3", "#c07078", "#f8e8e4", "#a8853f"];

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function petalRain(count = 16) {
  if (typeof document === "undefined" || prefersReducedMotion()) return;

  for (let i = 0; i < count; i += 1) {
    window.setTimeout(() => {
      const p = document.createElement("div");
      const [c1, c2] = PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)];
      const size = 10 + Math.random() * 10;
      p.className = "petal";
      p.style.left = `${Math.random() * 100}vw`;
      p.style.width = `${size}px`;
      p.style.height = `${size * 1.28}px`;
      p.style.borderRadius = "52% 8% 52% 52%";
      p.style.background = `radial-gradient(ellipse at 32% 28%, ${c1}, ${c2})`;
      p.style.boxShadow = "0 2px 6px rgba(110,31,47,0.18)";
      p.style.setProperty("--drift", `${(Math.random() - 0.5) * 26}vw`);
      const duration = 5200 + Math.random() * 3600;
      p.style.animationDuration = `${duration}ms`;
      document.body.appendChild(p);
      window.setTimeout(() => p.remove(), duration + 200);
    }, i * 90);
  }
}

export function confettiBurst(originX?: number, originY?: number, count = 30) {
  if (typeof document === "undefined" || prefersReducedMotion()) return;

  const x = originX ?? window.innerWidth / 2;
  const y = originY ?? window.innerHeight * 0.5;

  for (let i = 0; i < count; i += 1) {
    const c = document.createElement("div");
    const size = 5 + Math.random() * 7;
    c.style.position = "fixed";
    c.style.left = `${x}px`;
    c.style.top = `${y}px`;
    c.style.width = `${size}px`;
    c.style.height = `${size * (Math.random() > 0.6 ? 0.4 : 1)}px`;
    c.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
    c.style.background = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
    c.style.zIndex = "110";
    c.style.pointerEvents = "none";
    document.body.appendChild(c);

    const angle = Math.random() * Math.PI * 2;
    const dist = 90 + Math.random() * 220;
    const duration = 1000 + Math.random() * 700;

    const anim = c.animate(
      [
        { transform: "translate3d(0,0,0) rotate(0deg) scale(1)", opacity: 1 },
        {
          transform: `translate3d(${Math.cos(angle) * dist}px, ${
            Math.sin(angle) * dist - 70 + 180
          }px, 0) rotate(${360 + Math.random() * 540}deg) scale(0.35)`,
          opacity: 0,
        },
      ],
      { duration, easing: "cubic-bezier(0.18,0.72,0.32,1)" },
    );
    anim.onfinish = () => c.remove();
    window.setTimeout(() => c.remove(), duration + 400);
  }
}

export function heartPop(originX: number, originY: number) {
  if (typeof document === "undefined" || prefersReducedMotion()) return;
  const el = document.createElement("div");
  el.textContent = "❤";
  el.style.position = "fixed";
  el.style.left = `${originX}px`;
  el.style.top = `${originY}px`;
  el.style.fontSize = "18px";
  el.style.color = "#c0707a";
  el.style.pointerEvents = "none";
  el.style.zIndex = "110";
  document.body.appendChild(el);
  const anim = el.animate(
    [
      { transform: "translate(-50%,-50%) scale(0.4)", opacity: 1 },
      { transform: "translate(-50%,-190%) scale(1.35)", opacity: 0 },
    ],
    { duration: 950, easing: "cubic-bezier(0.2,0.8,0.3,1)" },
  );
  anim.onfinish = () => el.remove();
  window.setTimeout(() => el.remove(), 1200);
}
