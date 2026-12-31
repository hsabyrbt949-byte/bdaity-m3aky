import { Heart } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { gift } from "@/content/gift";

import { Flourish } from "./Ornaments";

export function Envelope({ onOpenStart, onOpened }: { onOpenStart: () => void; onOpened: () => void }) {
  const [opening, setOpening] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((id) => window.clearTimeout(id));
  }, []);

  const open = () => {
    if (opening) return;
    setOpening(true);
    onOpenStart();
    timers.current.push(window.setTimeout(onOpened, 2600));
  };

  return (
    <motion.section
      key="envelope"
      className="flex min-h-dvh flex-col items-center justify-center px-5 py-10 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: opening ? 0 : 1 }}
        transition={{ duration: 0.8, delay: opening ? 0 : 0.2 }}
      >
        <p className="font-numeral text-4xl tracking-[0.4em] text-gold-shine" dir="ltr">
          {gift.year}
        </p>
        <Flourish className="mt-2" />
        <p className="mt-4 font-letter text-lg text-gold-soft">إليكِ يا</p>
        <p className="mt-1 text-4xl leading-relaxed text-foreground"><bdi dir="ltr">{gift.recipient}</bdi></p>
      </motion.div>

      <div
        className={`relative mt-10 h-[210px] w-[310px] max-w-full ${opening ? "" : "animate-float"}`}
        style={{ perspective: 1100 }}
      >
        <motion.button
          type="button"
          onClick={open}
          disabled={opening}
          aria-label="افتحي الظرف"
          className={`absolute inset-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-gold ${opening ? "" : "cursor-pointer"}`}
          style={{ transformStyle: "preserve-3d" }}
          initial={{ scale: 0.6, opacity: 0, rotate: -8 }}
          animate={opening ? { scale: 1.04, opacity: 1, rotate: 0 } : { scale: 1, opacity: 1, rotate: 0 }}
          whileTap={opening ? {} : { scale: 0.96 }}
          transition={{ type: "spring", stiffness: 80, damping: 14 }}
        >
          {/* back of the envelope */}
          <span className="absolute inset-0 rounded-xl bg-paper-shade shadow-deep" />

          {/* the letter that slides out */}
          <motion.span
            className="paper-card absolute inset-x-4 bottom-3 top-3 rounded-lg px-5 pt-5"
            animate={opening ? { y: -120, scale: 1.04 } : { y: 0, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.75, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <span className="block font-display text-xl text-crimson">{gift.title}</span>
            <span className="mx-auto mt-3 block h-px w-3/4 bg-ink-soft/30" />
            <span className="mx-auto mt-3 block h-px w-2/3 bg-ink-soft/30" />
            <span className="mx-auto mt-3 block h-px w-3/4 bg-ink-soft/30" />
          </motion.span>

          {/* front pocket */}
          <span
            className="bg-paper-gradient absolute inset-0 rounded-xl"
            style={{ clipPath: "polygon(0 0, 50% 56%, 100% 0, 100% 100%, 0 100%)" }}
          />
          <span
            className="absolute inset-0 rounded-xl bg-paper-shade/70"
            style={{ clipPath: "polygon(0 100%, 50% 50%, 100% 100%)" }}
          />

          {/* ribbon halves */}
          <motion.span
            className="bg-crimson-gradient absolute right-0 top-1/2 h-5 w-1/2 -translate-y-1/2"
            animate={opening ? { x: 190, opacity: 0 } : { x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          />
          <motion.span
            className="bg-crimson-gradient absolute left-0 top-1/2 h-5 w-1/2 -translate-y-1/2"
            animate={opening ? { x: -190, opacity: 0 } : { x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          />

          {/* top flap */}
          <motion.span
            className="absolute inset-x-0 top-0 h-[58%] origin-top rounded-t-xl bg-paper"
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              filter: "drop-shadow(0 4px 6px oklch(0.2 0.04 40 / 0.35))",
            }}
            animate={opening ? { rotateX: 180, zIndex: -1 } : { rotateX: 0, zIndex: 1 }}
            transition={{ duration: 0.8, delay: 0.45, ease: "easeInOut" }}
          />

          {/* wax seal */}
          <motion.span
            className="bg-crimson-gradient absolute left-1/2 top-1/2 z-10 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-crimson-deep text-gold shadow-deep"
            animate={opening ? { scale: [1, 1.35, 0], rotate: [0, -20, 90], opacity: [1, 1, 0] } : { scale: 1 }}
            transition={{ duration: 0.55 }}
          >
            <span className="grid size-11 place-items-center rounded-full border border-gold/40">
              <Heart className="size-5 fill-current" />
            </span>
          </motion.span>
        </motion.button>

        {/* light that takes over the screen once the letter is out */}
        {opening ? (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: "radial-gradient(circle, var(--paper) 0%, var(--gold) 35%, transparent 70%)" }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.5, 9], opacity: [0, 0.9, 1] }}
            transition={{ duration: 1.1, delay: 1.6, ease: "easeIn" }}
          />
        ) : null}
      </div>

      <motion.div
        className="mt-10"
        animate={{ opacity: opening ? 0 : 1 }}
        initial={{ opacity: 0 }}
        transition={{ delay: opening ? 0 : 0.9, duration: 0.5 }}
      >
        <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-card/60 px-4 py-2 text-sm text-gold-soft">
          <span className="size-1.5 rounded-full bg-gold animate-twinkle" aria-hidden="true" />
          اضغطي على الختم لتفتحي الظرف
        </p>
        <p className="mt-3 text-xs text-muted-foreground">بكل حب من {gift.sender}</p>
      </motion.div>
    </motion.section>
  );
}
