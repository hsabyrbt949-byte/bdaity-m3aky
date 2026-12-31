import { Pause, Play } from "lucide-react";
import { motion } from "motion/react";

import { Slider } from "@/components/ui/slider";
import { gift } from "@/content/gift";
import { formatClock } from "@/lib/gift-logic";

import { SectionHeading } from "./Ornaments";
import type { GiftAudio } from "./useGiftAudio";

const BARS = [0.5, 0.9, 0.65, 1, 0.55, 0.8, 0.45];

export function MusicPlayer({ audio }: { audio: GiftAudio }) {
  return (
    <motion.section
      className="glass-card rounded-3xl px-5 py-7"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
    >
      <SectionHeading eyebrow="أغنيتنا" title="لحنٌ يشبهنا" hint="شغّليه وأكملي الهدية على أنغامه" />

      <div className="mt-6 flex items-center gap-4">
        <div className="relative shrink-0">
          <div
            className={`grid size-24 place-items-center rounded-full border border-gold/30 shadow-deep animate-spin-slow ${audio.playing ? "" : "[animation-play-state:paused]"}`}
            style={{
              background:
                "repeating-radial-gradient(circle, var(--night-deep) 0 3px, oklch(0.2 0.03 266) 3px 5px)",
            }}
          >
            <span className="bg-crimson-gradient grid size-9 place-items-center rounded-full border border-gold/50">
              <span className="size-1.5 rounded-full bg-gold-soft" />
            </span>
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-xl text-foreground">{gift.song.title}</p>
          <p className="truncate text-xs text-muted-foreground">{gift.song.artist}</p>
          <div className="mt-3 flex h-6 items-end gap-1" aria-hidden="true">
            {BARS.map((height, index) => (
              <span
                key={index}
                className={`w-1 rounded-full bg-gold ${audio.playing ? "animate-eq" : ""}`}
                style={{
                  height: `${height * 100}%`,
                  animationDelay: `${index * 0.12}s`,
                  transform: audio.playing ? undefined : "scaleY(0.25)",
                  transformOrigin: "bottom",
                }}
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={audio.toggle}
          disabled={audio.failed}
          aria-label={audio.playing ? "إيقاف الموسيقى مؤقتاً" : "تشغيل الموسيقى"}
          className="bg-gold-gradient grid size-14 shrink-0 cursor-pointer place-items-center rounded-full text-primary-foreground shadow-gold transition-transform active:scale-90 disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          {audio.playing ? <Pause className="size-6 fill-current" /> : <Play className="size-6 translate-x-[-1px] fill-current" />}
        </button>
      </div>

      <div className="mt-5" dir="ltr">
        <Slider
          dir="ltr"
          aria-label="موضع التشغيل"
          min={0}
          max={Math.max(1, Math.floor(audio.duration))}
          step={1}
          value={[Math.min(audio.current, audio.duration || 0)]}
          onValueChange={(value) => audio.seek(value[0] ?? 0)}
          disabled={audio.duration === 0}
        />
        <div className="mt-2 flex justify-between text-xs text-muted-foreground">
          <span>{formatClock(audio.current)}</span>
          <span>{formatClock(audio.duration)}</span>
        </div>
      </div>
      {audio.failed ? (
        <p role="alert" className="mt-3 text-center text-sm text-destructive">
          تعذّر تحميل اللحن، تأكدي من اتصال الإنترنت ثم أعيدي فتح الصفحة.
        </p>
      ) : null}
    </motion.section>
  );
}
