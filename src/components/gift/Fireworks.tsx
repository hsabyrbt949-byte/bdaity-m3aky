import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

export type FireworksHandle = {
  /** Fires `count` bursts, staggered, across the upper part of the screen. */
  launch: (count?: number) => void;
};

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  decay: number;
  hue: number;
  light: number;
  size: number;
};

const HUES = [44, 48, 38, 352, 8, 52];

/** Full-screen firework layer, fired from the parent through its ref. */
export const Fireworks = forwardRef<FireworksHandle>(function Fireworks(_props, ref) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sparks = useRef<Spark[]>([]);
  const frame = useRef(0);
  const timers = useRef<number[]>([]);
  const running = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      canvas.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    fit();
    window.addEventListener("resize", fit);
    const pending = timers.current;
    return () => {
      window.removeEventListener("resize", fit);
      cancelAnimationFrame(frame.current);
      pending.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  useImperativeHandle(ref, () => {
    const tick = () => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx) return;
      const w = window.innerWidth;
      const h = window.innerHeight;

      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.2)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      const alive: Spark[] = [];
      for (const s of sparks.current) {
        s.vx *= 0.985;
        s.vy = s.vy * 0.985 + 0.045;
        s.x += s.vx;
        s.y += s.vy;
        s.life -= s.decay;
        if (s.life <= 0) continue;
        ctx.globalAlpha = Math.min(1, s.life);
        ctx.fillStyle = `hsl(${s.hue} 95% ${s.light}%)`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * (0.4 + s.life * 0.6), 0, Math.PI * 2);
        ctx.fill();
        alive.push(s);
      }
      sparks.current = alive;
      ctx.globalAlpha = 1;

      if (alive.length > 0) {
        frame.current = requestAnimationFrame(tick);
      } else {
        running.current = false;
        ctx.globalCompositeOperation = "source-over";
        ctx.clearRect(0, 0, w, h);
      }
    };

    const burst = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const x = w * (0.12 + Math.random() * 0.76);
      const y = h * (0.1 + Math.random() * 0.4);
      const hue = HUES[Math.floor(Math.random() * HUES.length)] ?? 44;
      const count = 70 + Math.floor(Math.random() * 40);
      const power = 3.2 + Math.random() * 2.6;
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.12;
        const speed = power * (0.45 + Math.random() * 0.6);
        sparks.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.009 + Math.random() * 0.012,
          hue: hue + (Math.random() * 14 - 7),
          light: 60 + Math.random() * 25,
          size: 1.2 + Math.random() * 1.6,
        });
      }
      if (!running.current) {
        running.current = true;
        frame.current = requestAnimationFrame(tick);
      }
    };

    return {
      launch: (count = 4) => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        for (let i = 0; i < count; i += 1) {
          timers.current.push(window.setTimeout(burst, i * 320 + Math.random() * 160));
        }
      },
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
    />
  );
});
