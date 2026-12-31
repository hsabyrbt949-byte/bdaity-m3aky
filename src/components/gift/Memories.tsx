import { Eye, Heart } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { gift } from "@/content/gift";
import { toArabicDigits } from "@/lib/gift-logic";

import { SectionHeading } from "./Ornaments";

const TILTS = [-2.5, 2, -1.5, 2.5, -2];

export function Memories({ onAllRevealed }: { onAllRevealed: () => void }) {
  const [revealed, setRevealed] = useState<ReadonlySet<number>>(new Set());
  const total = gift.memories.length;
  const all = revealed.size === total;
  const celebrated = useRef(false);

  useEffect(() => {
    if (all && !celebrated.current) {
      celebrated.current = true;
      onAllRevealed();
    }
  }, [all, onAllRevealed]);

  const reveal = (index: number) => setRevealed((prev) => new Set(prev).add(index));

  return (
    <section>
      <motion.div
        className="glass-card rounded-3xl px-5 py-7"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
      >
        <SectionHeading
          eyebrow={`ألبوم ذكريات ${toArabicDigits(gift.year - 1)}`}
          title="ذكرياتنا معاً"
          hint="اضغطي على كل لقطة لتكشفي الذكرى"
        />
        <div className="mt-5 flex items-center justify-center gap-2" aria-hidden="true">
          {gift.memories.map((memory, index) => (
            <motion.span
              key={memory.src}
              animate={revealed.has(index) ? { scale: [1, 1.5, 1] } : { scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <Heart className={`size-5 ${revealed.has(index) ? "fill-crimson-glow text-crimson-glow" : "text-gold/40"}`} />
            </motion.span>
          ))}
        </div>
        <p className="mt-2 text-center text-sm text-gold-soft" aria-live="polite">
          {all ? "اكتمل الألبوم… وما زال أجمله قادماً" : `${toArabicDigits(revealed.size)} من ${toArabicDigits(total)} ذكريات`}
        </p>
        {!all ? (
          <div className="mt-3 text-center">
            <Button
              type="button"
              variant="link"
              className="h-auto p-0 text-xs text-muted-foreground"
              onClick={() => setRevealed(new Set(gift.memories.map((_, index) => index)))}
            >
              اكشفي كل الذكريات دفعة واحدة
            </Button>
          </div>
        ) : null}
      </motion.div>

      <ul className="mt-8 space-y-8 px-2">
        {gift.memories.map((memory, index) => {
          const open = revealed.has(index);
          return (
            <motion.li
              key={memory.src}
              initial={{ opacity: 0, y: 70, rotate: (TILTS[index % TILTS.length] ?? 0) * 3 }}
              whileInView={{ opacity: 1, y: 0, rotate: TILTS[index % TILTS.length] ?? 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: "spring", stiffness: 70, damping: 13 }}
            >
              <motion.button
                type="button"
                onClick={() => reveal(index)}
                aria-label={open ? memory.caption : `اكشفي الذكرى رقم ${index + 1}`}
                aria-pressed={open}
                className="paper-card relative block w-full cursor-pointer rounded-md p-3 pb-4 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                animate={open ? { scale: [1, 1.04, 1] } : { scale: 1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.5 }}
              >
                <span
                  className="relative block overflow-hidden rounded-sm bg-night-deep"
                  style={{ aspectRatio: `${memory.width} / ${memory.height}` }}
                >
                  <img
                    src={memory.src}
                    alt={open ? memory.caption : ""}
                    width={memory.width}
                    height={memory.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-[filter,transform] duration-1000 ease-out"
                    style={{
                      filter: open ? "none" : "blur(22px) brightness(0.45) saturate(0.6)",
                      transform: open ? "scale(1)" : "scale(1.25)",
                    }}
                  />
                  {!open ? (
                    <span className="absolute inset-0 grid place-items-center">
                      <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-night-deep/70 px-4 py-2 text-sm text-gold-soft">
                        <Eye className="size-4" />
                        اضغطي لتكشفي الذكرى
                      </span>
                    </span>
                  ) : (
                    <motion.span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-paper"
                      initial={{ opacity: 0.85 }}
                      animate={{ opacity: 0 }}
                      transition={{ duration: 0.9 }}
                    />
                  )}
                  <span className="bg-crimson-gradient absolute bottom-3 right-3 grid size-9 place-items-center rounded-full border border-gold/50 font-numeral text-lg text-paper shadow-deep">
                    {toArabicDigits(index + 1)}
                  </span>
                </span>
                <span className="mt-3 block min-h-8 font-letter text-lg text-ink">
                  {open ? (
                    <motion.span
                      className="inline-block"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.35, duration: 0.6 }}
                    >
                      {memory.caption}
                    </motion.span>
                  ) : (
                    <span className="text-ink-soft/60">· · ·</span>
                  )}
                </span>
              </motion.button>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}
