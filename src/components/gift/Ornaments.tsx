import { cn } from "@/lib/utils";

const BULBS = Array.from({ length: 15 }, (_, i) => {
  const t = i / 14;
  // two swags of wire between three hooks
  const swag = Math.sin(t * Math.PI * 2 - Math.PI / 2) * 0.5 + 0.5;
  return { x: 10 + t * 380, y: 8 + swag * 22, delay: (i * 0.37) % 2.4, warm: i % 3 !== 1 };
});

/** String of warm bulbs hanging across the top of the screen. */
export function FairyLights({ className }: { className?: string }) {
  const path = BULBS.map((b, i) => `${i === 0 ? "M" : "L"}${b.x},${b.y}`).join(" ");
  return (
    <svg
      viewBox="0 0 400 48"
      aria-hidden="true"
      className={cn("pointer-events-none w-full text-gold", className)}
      fill="none"
    >
      <path d={path} stroke="currentColor" strokeOpacity="0.28" strokeWidth="0.8" strokeLinejoin="round" />
      {BULBS.map((b) => (
        <g key={b.x} className="animate-twinkle" style={{ animationDelay: `${b.delay}s`, transformOrigin: `${b.x}px ${b.y + 4}px` }}>
          <circle cx={b.x} cy={b.y + 4} r="7" fill={b.warm ? "var(--gold)" : "var(--gold-soft)"} opacity="0.18" />
          <circle cx={b.x} cy={b.y + 4} r="2.4" fill={b.warm ? "var(--gold)" : "var(--gold-soft)"} />
        </g>
      ))}
    </svg>
  );
}

/** Crimson satin bow that pins the paper cards. */
export function Bow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 110" aria-hidden="true" className={cn("drop-shadow-lg", className)}>
      <defs>
        <linearGradient id="bow-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--crimson-glow)" />
          <stop offset="0.55" stopColor="var(--crimson)" />
          <stop offset="1" stopColor="var(--crimson-deep)" />
        </linearGradient>
      </defs>
      <path d="M54 44 L38 104 L50 94 L58 108 L62 46 Z" fill="url(#bow-fill)" />
      <path d="M66 44 L82 104 L70 94 L62 108 L58 46 Z" fill="url(#bow-fill)" />
      <path d="M58 36 C40 6 8 4 6 30 C4 54 38 56 58 42 Z" fill="url(#bow-fill)" />
      <path d="M62 36 C80 6 112 4 114 30 C116 54 82 56 62 42 Z" fill="url(#bow-fill)" />
      <path d="M52 34 C34 18 18 20 16 30" stroke="var(--crimson-deep)" strokeWidth="1.5" fill="none" opacity="0.6" />
      <path d="M68 34 C86 18 102 20 104 30" stroke="var(--crimson-deep)" strokeWidth="1.5" fill="none" opacity="0.6" />
      <rect x="50" y="28" width="20" height="22" rx="7" fill="url(#bow-fill)" stroke="var(--crimson-deep)" strokeWidth="1" />
    </svg>
  );
}

/** Thin gold divider with a diamond in the middle. */
export function Flourish({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("flex items-center justify-center gap-3 text-gold", className)}>
      <span className="h-px w-12 bg-linear-to-l from-current to-transparent opacity-60" />
      <span className="size-1.5 rotate-45 bg-current" />
      <span className="h-px w-12 bg-linear-to-r from-current to-transparent opacity-60" />
    </div>
  );
}

export function SectionHeading({ eyebrow, title, hint }: { eyebrow: string; title: string; hint?: string }) {
  return (
    <header className="text-center">
      <span className="inline-block rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[11px] font-medium text-gold-soft">
        {eyebrow}
      </span>
      <h2 className="mt-3 font-display text-3xl leading-relaxed text-gold-shine">{title}</h2>
      {hint ? <p className="mt-1 text-sm text-muted-foreground">{hint}</p> : null}
    </header>
  );
}
