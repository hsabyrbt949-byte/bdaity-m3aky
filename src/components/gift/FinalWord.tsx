import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";

import { gift } from "@/content/gift";
import { toArabicDigits } from "@/lib/gift-logic";

import { Bow, FairyLights, Flourish } from "./Ornaments";

export function FinalWord({ open, onClose }: { open: boolean; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab") {
        // the close button is the only control inside
        event.preventDefault();
        closeRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="final-word-title"
          className="bg-night fixed inset-0 z-50 overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <FairyLights className="absolute inset-x-0 top-0 mx-auto max-w-md" />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="fixed left-4 top-4 z-10 grid size-11 cursor-pointer place-items-center rounded-full border border-gold/30 bg-card/80 text-gold-soft backdrop-blur-sm transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <X className="size-5" />
          </button>

          <div className="relative mx-auto max-w-md px-5 pb-16 pt-28">
            <motion.article
              className="paper-card relative rounded-3xl px-6 pb-8 pt-16 text-center"
              initial={{ scale: 0.7, opacity: 0, y: 60 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 80, damping: 13, delay: 0.25 }}
            >
              <Bow className="absolute -top-12 left-1/2 w-24 -translate-x-1/2" />
              <span aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-[1.25rem] border border-gold-deep/40" />
              <h2 id="final-word-title" className="font-display text-4xl leading-relaxed text-crimson">
                كلمة أخيرة من القلب
              </h2>
              <Flourish className="mt-2 text-gold-deep" />
              <p className="mt-5 font-letter text-[1.25rem] leading-[2.2] text-ink">{gift.finalWord}</p>
              <p className="mt-5 font-display text-3xl text-crimson">{gift.sender}</p>
            </motion.article>

            <motion.section
              className="glass-card mt-8 rounded-3xl px-5 py-7"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              <h3 className="text-center font-display text-3xl leading-relaxed text-gold-shine">
                {toArabicDigits(gift.reasons.length)} أسباب تجعلني أحبكِ وأقدّركِ
              </h3>
              <ol className="mt-5 space-y-3">
                {gift.reasons.map((reason, index) => (
                  <motion.li
                    key={reason}
                    className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-2xl border border-gold/20 bg-night-deep/60 px-4 py-3"
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.3 + index * 0.35, type: "spring", stiffness: 90, damping: 14 }}
                  >
                    <span className="bg-gold-gradient grid size-8 shrink-0 place-items-center rounded-full font-numeral text-lg font-semibold text-primary-foreground">
                      {toArabicDigits(index + 1)}
                    </span>
                    <span className="min-w-0 leading-relaxed text-foreground">{reason}</span>
                  </motion.li>
                ))}
              </ol>
            </motion.section>

            <motion.p
              className="mt-10 text-center font-display text-3xl leading-relaxed text-gold-shine"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3.4, duration: 1 }}
            >
              كل عام وأنتِ لي
            </motion.p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
