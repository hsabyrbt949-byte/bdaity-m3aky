import { Heart, Lock } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { gift } from "@/content/gift";
import { checkPassword, toArabicDigits } from "@/lib/gift-logic";

import { Flourish } from "./Ornaments";

type Status = "idle" | "checking" | "wrong" | "open";

export function LockScreen({ onUnlock }: { onUnlock: () => void }) {
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((id) => window.clearTimeout(id));
  }, []);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (status === "checking" || status === "open") return;
    setStatus("checking");
    timers.current.push(
      window.setTimeout(() => {
        if (checkPassword(value, gift.password)) {
          setStatus("open");
          timers.current.push(window.setTimeout(onUnlock, 1100));
        } else {
          setStatus("wrong");
        }
      }, 700),
    );
  };

  const busy = status === "checking" || status === "open";

  return (
    <motion.section
      key="lock"
      className="flex min-h-dvh items-center justify-center px-5 py-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.08, filter: "blur(10px)" }}
      transition={{ duration: 0.7 }}
    >
      <motion.form
        onSubmit={submit}
        noValidate
        className="glass-card relative w-full max-w-sm rounded-3xl px-6 pb-7 pt-12 text-center"
        initial={{ y: 40, opacity: 0, scale: 0.94 }}
        animate={
          status === "wrong"
            ? { y: 0, opacity: 1, scale: 1, x: [0, -12, 12, -9, 9, -4, 0] }
            : { y: 0, opacity: 1, scale: 1, x: 0 }
        }
        transition={status === "wrong" ? { duration: 0.5 } : { type: "spring", stiffness: 90, damping: 16 }}
      >
        <div className="absolute -top-9 left-1/2 -translate-x-1/2">
          <span className="absolute inset-0 rounded-full bg-crimson-glow animate-pulse-ring" aria-hidden="true" />
          <motion.div
            className="bg-crimson-gradient relative grid size-[72px] place-items-center rounded-full border border-gold/50 text-gold-soft shadow-deep"
            animate={status === "open" ? { rotate: [0, -14, 14, 0], scale: [1, 1.25, 1.1] } : { rotate: 0, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {status === "open" ? (
                <motion.span key="heart" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 12 }}>
                  <Heart className="size-7 fill-current" />
                </motion.span>
              ) : (
                <motion.span key="lock" exit={{ scale: 0, rotate: 40 }}>
                  <Lock className="size-7" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        <p className="font-numeral text-5xl font-medium tracking-[0.35em] text-gold-shine" dir="ltr">
          {gift.year}
        </p>
        <Flourish className="mt-2" />
        <h1 className="mt-4 font-display text-3xl leading-relaxed text-foreground">وصلتكِ هدية العام الجديد</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          اكتبي كلمة السر التي بيننا لتفتحي هديتكِ
        </p>
        <p className="mt-1 text-xs text-gold-soft/80">تلميح: {gift.passwordHint}</p>

        <label htmlFor="gift-password" className="sr-only">
          كلمة السر
        </label>
        <Input
          id="gift-password"
          type="password"
          inputMode="numeric"
          autoComplete="off"
          dir="ltr"
          value={value}
          disabled={busy}
          aria-invalid={status === "wrong"}
          aria-describedby="gift-password-error"
          onChange={(event) => {
            setValue(event.target.value);
            if (status === "wrong") setStatus("idle");
          }}
          placeholder="• • • •"
          className="mt-6 h-12 rounded-xl border-gold/30 bg-paper text-center text-xl tracking-[0.5em] text-ink placeholder:text-ink-soft/50 focus-visible:ring-2 focus-visible:ring-gold"
        />
        <p id="gift-password-error" role="alert" className="mt-2 min-h-5 text-sm text-destructive">
          {status === "wrong" ? "ليست هذه… جرّبي مرة أخرى يا حبيبتي" : ""}
        </p>

        <Button type="submit" variant="gold" disabled={busy} className="mt-1 h-12 w-full rounded-xl text-base">
          {status === "checking" ? "جاري التحقق…" : status === "open" ? "أهلاً بكِ ♥" : "افتحي هديتي"}
        </Button>
        <p className="mt-5 text-xs text-muted-foreground">
          هدية ليلة رأس السنة {toArabicDigits(gift.year)} · من {gift.sender}
        </p>
      </motion.form>
    </motion.section>
  );
}
