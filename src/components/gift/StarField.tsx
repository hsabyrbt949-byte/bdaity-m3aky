import { useEffect, useRef } from "react";

type Star = { x: number; y: number; r: number; base: number; speed: number; phase: number; warm: boolean };
type Dust = { x: number; y: number; r: number; vy: number; drift: number; phase: number };
type Shooting = { x: number; y: number; vx: number; vy: number; life: number };

/** Night sky behind the whole gift: twinkling stars, rising gold dust and the odd shooting star. */
export function StarField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let dust: Dust[] = [];
    let shooting: Shooting | null = null;
    let nextShooting = 2500;
    let frame = 0;
    let last = performance.now();

    const seed = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(220, Math.round((width * height) / 4200));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.3 + 0.3,
        base: Math.random() * 0.5 + 0.25,
        speed: Math.random() * 1.6 + 0.4,
        phase: Math.random() * Math.PI * 2,
        warm: Math.random() < 0.35,
      }));
      dust = Array.from({ length: Math.min(46, Math.round(width / 16)) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.8 + 0.6,
        vy: Math.random() * 14 + 6,
        drift: Math.random() * 16 + 6,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = now / 1000;
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        const alpha = still ? s.base : s.base + Math.sin(t * s.speed + s.phase) * 0.3;
        ctx.globalAlpha = Math.max(0.05, Math.min(1, alpha));
        ctx.fillStyle = s.warm ? "hsl(42 90% 78%)" : "hsl(220 60% 92%)";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const d of dust) {
        if (!still) {
          d.y -= d.vy * dt;
          if (d.y < -10) {
            d.y = height + 10;
            d.x = Math.random() * width;
          }
        }
        const x = d.x + Math.sin(t * 0.6 + d.phase) * d.drift;
        const glow = ctx.createRadialGradient(x, d.y, 0, x, d.y, d.r * 4);
        glow.addColorStop(0, "hsla(43 95% 70% / 0.75)");
        glow.addColorStop(1, "hsla(43 95% 70% / 0)");
        ctx.globalAlpha = 0.5 + Math.sin(t * 1.4 + d.phase) * 0.3;
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, d.y, d.r * 4, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!still) {
        nextShooting -= dt * 1000;
        if (!shooting && nextShooting <= 0) {
          shooting = {
            x: Math.random() * width * 0.7 + width * 0.3,
            y: Math.random() * height * 0.3,
            vx: -(Math.random() * 260 + 320),
            vy: Math.random() * 120 + 140,
            life: 1,
          };
          nextShooting = Math.random() * 5000 + 4500;
        }
        if (shooting) {
          shooting.x += shooting.vx * dt;
          shooting.y += shooting.vy * dt;
          shooting.life -= dt * 0.9;
          const tail = ctx.createLinearGradient(
            shooting.x,
            shooting.y,
            shooting.x - shooting.vx * 0.22,
            shooting.y - shooting.vy * 0.22,
          );
          tail.addColorStop(0, `hsla(45 100% 88% / ${Math.max(0, shooting.life)})`);
          tail.addColorStop(1, "hsla(45 100% 88% / 0)");
          ctx.globalAlpha = 1;
          ctx.strokeStyle = tail;
          ctx.lineWidth = 1.6;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(shooting.x, shooting.y);
          ctx.lineTo(shooting.x - shooting.vx * 0.22, shooting.y - shooting.vy * 0.22);
          ctx.stroke();
          if (shooting.life <= 0) shooting = null;
        }
        frame = requestAnimationFrame(draw);
      }
      ctx.globalAlpha = 1;
    };

    const onResize = () => {
      seed();
      if (still) draw(performance.now());
    };

    seed();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 h-full w-full" />;
}
