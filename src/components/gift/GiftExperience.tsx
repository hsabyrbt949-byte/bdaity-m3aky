import { Heart, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { gift } from "@/content/gift";

import { Countdown } from "./Countdown";
import { Envelope } from "./Envelope";
import { FinalWord } from "./FinalWord";
import { Fireworks, type FireworksHandle } from "./Fireworks";
import { Letter } from "./Letter";
import { LockScreen } from "./LockScreen";
import { Memories } from "./Memories";
import { MusicPlayer } from "./MusicPlayer";
import { FairyLights, Flourish } from "./Ornaments";
import { ScratchCard } from "./ScratchCard";
import { StarField } from "./StarField";
import { useGiftAudio } from "./useGiftAudio";

type Stage = "lock" | "envelope" | "gift";

export function GiftExperience() {
  const [stage, setStage] = useState<Stage>("lock");
  const [finalOpen, setFinalOpen] = useState(false);
  const fireworks = useRef<FireworksHandle>(null);
  const audio = useGiftAudio(gift.song.url);
  const playSong = audio.play;

  const celebrate = useCallback((count: number) => fireworks.current?.launch(count), []);
  const onMidnight = useCallback(() => celebrate(10), [celebrate]);
  const onAlbumDone = useCallback(() => celebrate(4), [celebrate]);
  const onWish = useCallback(() => celebrate(5), [celebrate]);
  const closeFinal = useCallback(() => setFinalOpen(false), []);

  useEffect(() => {
    if (stage === "gift") {
      window.scrollTo({ top: 0 });
      celebrate(5);
    }
  }, [stage, celebrate]);

  return (
    <div className="bg-night relative min-h-dvh overflow-x-clip">
      <StarField />
      <Fireworks ref={fireworks} />

      {stage !== "lock" ? (
        <button
          type="button"
          onClick={audio.toggle}
          aria-label={audio.playing ? "كتم الموسيقى" : "تشغيل الموسيقى"}
          aria-pressed={audio.playing}
          className="fixed bottom-5 left-4 z-40 grid size-12 cursor-pointer place-items-center rounded-full border border-gold/40 bg-card/85 text-gold-soft shadow-deep backdrop-blur-sm transition-transform active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {audio.playing ? <Volume2 className="size-5" /> : <VolumeX className="size-5" />}
        </button>
      ) : null}

      <main className="relative z-10 mx-auto w-full max-w-md">
        <FairyLights className="absolute inset-x-0 top-0" />
        <AnimatePresence mode="wait">
          {stage === "lock" ? <LockScreen key="lock" onUnlock={() => setStage("envelope")} /> : null}
          {stage === "envelope" ? (
            <Envelope
              key="envelope"
              onOpenStart={() => {
                playSong();
                celebrate(3);
              }}
              onOpened={() => setStage("gift")}
            />
          ) : null}
          {stage === "gift" ? (
            <motion.div
              key="gift"
              className="space-y-14 px-5 pb-28 pt-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.1 }}
            >
              <header className="text-center">
                <motion.p
                  className="font-numeral text-6xl font-medium tracking-[0.3em] text-gold-shine"
                  dir="ltr"
                  initial={{ letterSpacing: "1em", opacity: 0 }}
                  animate={{ letterSpacing: "0.3em", opacity: 1 }}
                  transition={{ duration: 1.4, ease: "easeOut" }}
                >
                  {gift.year}
                </motion.p>
                <Flourish className="mt-3" />
                <motion.h1
                  className="mt-5 font-display text-6xl leading-relaxed text-foreground"
                  initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ delay: 0.5, duration: 1 }}
                >
                  {gift.title}
                </motion.h1>
                <motion.p
                  className="mt-2 text-3xl leading-relaxed"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1, type: "spring", stiffness: 120, damping: 9 }}
                >
                  <bdi dir="ltr">{gift.recipient}</bdi>
                </motion.p>
                <motion.p
                  className="mt-3 font-letter text-lg text-gold-soft"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.4, duration: 0.8 }}
                >
                  بكل حب من {gift.sender}
                </motion.p>
              </header>

              <Letter />
              <Countdown onMidnight={onMidnight} />
              <MusicPlayer audio={audio} />
              <Memories onAllRevealed={onAlbumDone} />
              <ScratchCard onRevealed={onWish} />

              <motion.div
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ type: "spring", stiffness: 100, damping: 12 }}
              >
                <Button
                  type="button"
                  variant="crimson"
                  className="h-14 rounded-full px-9 text-lg"
                  onClick={() => {
                    setFinalOpen(true);
                    celebrate(8);
                  }}
                >
                  <Heart className="fill-current" />
                  كلمة أخيرة من القلب
                </Button>
              </motion.div>

              <footer className="space-y-4 text-center">
                <Flourish />
                <p className="text-sm text-muted-foreground">صُنعت هذه الهدية بكل حب · {gift.sender}</p>
                <Button type="button" variant="quiet" size="sm" className="rounded-full px-4" onClick={() => setStage("envelope")}>
                  <RotateCcw />
                  أعيدي فتح الهدية من البداية
                </Button>
              </footer>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </main>

      <FinalWord open={finalOpen} onClose={closeFinal} />
    </div>
  );
}
