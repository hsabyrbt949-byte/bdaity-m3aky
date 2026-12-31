import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { gift } from "@/content/gift";
import { getTimeLeft, newYearMidnight, toArabicDigits } from "@/lib/gift-logic";

import { SectionHeading } from "./Ornaments";

function Unit({ value, label }: { value: number; label: string }) {
  const text = toArabicDigits(value, 2);
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative grid h-[4.5rem] w-full place-items-center overflow-hidden rounded-2xl border border-gold/25 bg-night-deep/70 shadow-deep">
        <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px bg-gold/15" />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={text}
            className="font-numeral text-4xl font-semibold text-gold-soft"
            initial={{ y: -28, opacity: 0, rotateX: 70 }}
            animate={{ y: 0, opacity: 1, rotateX: 0 }}
            exit={{ y: 28, opacity: 0, rotateX: -70 }}
            transition={{ duration: 0.35 }}
          >
            {text}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

export function Countdown({ onMidnight }: { onMidnight: () => void }) {
  const target = newYearMidnight(gift.year);
  const [left, setLeft] = useState(() => getTimeLeft(target, Date.now()));
  const celebrated = useRef(false);

  useEffect(() => {
    const id = window.setInterval(() => setLeft(getTimeLeft(target, Date.now())), 1000);
    return () => window.clearInterval(id);
  }, [target]);

  useEffect(() => {
    if (left.done && !celebrated.current) {
      celebrated.current = true;
      onMidnight();
    }
  }, [left.done, onMidnight]);

  return (
    <motion.section
      className="glass-card rounded-3xl px-5 py-7"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
    >
      <SectionHeading
        eyebrow={`منتصف الليل · ١٢:٠٠`}
        title={left.done ? "بدأ عامنا الجديد" : "العدّ التنازلي لبداية عامنا الجديد"}
      />
      {left.done ? (
        <motion.p
          className="mt-5 text-center font-display text-4xl leading-relaxed text-gold-shine"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 120, damping: 10 }}
        >
          كل عام وأنتِ عامي الجديد
        </motion.p>
      ) : (
        <div
          className="mt-6 grid grid-cols-4 gap-2.5"
          role="timer"
          aria-label={`باقي ${left.days} يوم و${left.hours} ساعة و${left.minutes} دقيقة`}
        >
          <Unit value={left.days} label="أيام" />
          <Unit value={left.hours} label="ساعات" />
          <Unit value={left.minutes} label="دقائق" />
          <Unit value={left.seconds} label="ثوانٍ" />
        </div>
      )}
    </motion.section>
  );
}
