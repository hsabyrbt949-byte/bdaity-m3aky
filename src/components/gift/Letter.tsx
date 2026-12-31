import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { gift } from "@/content/gift";
import { toArabicDigits } from "@/lib/gift-logic";

import { Bow, Flourish } from "./Ornaments";

const TOTAL = gift.letter.reduce((sum, paragraph) => sum + paragraph.length, 0);

/** The letter writes itself once it scrolls into view; one button shows it whole. */
export function Letter() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const reduced = useReducedMotion();
  const [typed, setTyped] = useState(0);
  const done = typed >= TOTAL;

  useEffect(() => {
    if (!inView || done) return;
    if (reduced) {
      setTyped(TOTAL);
      return;
    }
    const id = window.setInterval(() => setTyped((n) => Math.min(TOTAL, n + 1)), 34);
    return () => window.clearInterval(id);
  }, [inView, done, reduced]);

  const shown = useMemo(() => {
    let left = typed;
    return gift.letter.map((paragraph) => {
      const part = paragraph.slice(0, Math.max(0, left));
      left -= paragraph.length;
      return part;
    });
  }, [typed]);

  const active = Math.max(
    0,
    shown.reduce((lastIndex, part, index) => (part.length > 0 ? index : lastIndex), 0),
  );

  return (
    <motion.article
      ref={ref}
      className="paper-card relative rounded-3xl px-6 pb-8 pt-16"
      initial={{ opacity: 0, y: 60, rotate: -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: "spring", stiffness: 60, damping: 14 }}
    >
      <Bow className="absolute -top-12 left-1/2 w-24 -translate-x-1/2" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-[1.25rem] border border-gold-deep/40" />

      <p className="text-center font-numeral text-sm tracking-[0.4em] text-crimson">{toArabicDigits(gift.year)}</p>
      <h2 className="mt-2 text-center font-display text-3xl leading-relaxed text-crimson">{gift.letterTitle}</h2>
      <div className="mt-2 flex justify-center">
        {done ? (
          <Flourish className="h-8 text-gold-deep" />
        ) : (
          <Button
            type="button"
            size="sm"
            onClick={() => setTyped(TOTAL)}
            className="h-8 rounded-full border border-crimson/30 bg-crimson/10 text-crimson shadow-none hover:bg-crimson/20"
          >
            اعرضي الرسالة كاملة
          </Button>
        )}
      </div>

      <div className="sr-only">
        {gift.letter.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <div aria-hidden="true" className="relative mt-5 font-letter text-[1.2rem] leading-[2.15] text-ink">
        <div className="space-y-5">
          {gift.letter.map((paragraph, index) => (
            <p key={paragraph} className="relative">
              {/* invisible full text keeps the card from growing while it types */}
              <span className="invisible">{paragraph}</span>
              <span className="absolute inset-0">
                {shown[index]}
                {!done && index === active ? (
                  <span className="mr-0.5 inline-block h-5 w-0.5 translate-y-1 bg-crimson animate-caret" />
                ) : null}
              </span>
            </p>
          ))}
        </div>
      </div>

      <motion.div
        className="mt-6 text-center"
        initial={false}
        animate={{ opacity: done ? 1 : 0, y: done ? 0 : 10 }}
        transition={{ duration: 0.8 }}
      >
        <Flourish className="text-gold-deep" />
        <p className="mt-3 font-display text-3xl text-crimson">{gift.sender}</p>
      </motion.div>
    </motion.article>
  );
}
