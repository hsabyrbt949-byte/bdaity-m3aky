import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";

import { Button } from "@/components/ui/button";
import { gift } from "@/content/gift";
import { toArabicDigits } from "@/lib/gift-logic";

import { SectionHeading } from "./Ornaments";

const REVEAL_AT = 0.5;

export function ScratchCard({ onRevealed }: { onRevealed: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const touched = useRef(false);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  const moves = useRef(0);
  const finished = useRef(false);
  const [revealed, setRevealed] = useState(false);

  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const foil = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    foil.addColorStop(0, "hsl(41 62% 50%)");
    foil.addColorStop(0.3, "hsl(46 88% 74%)");
    foil.addColorStop(0.55, "hsl(40 66% 52%)");
    foil.addColorStop(0.8, "hsl(47 90% 78%)");
    foil.addColorStop(1, "hsl(38 60% 44%)");
    ctx.fillStyle = foil;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // brushed-metal grain
    for (let i = 0; i < 900; i += 1) {
      ctx.fillStyle = `hsla(45 80% ${Math.random() > 0.5 ? 92 : 30}% / 0.1)`;
      ctx.fillRect(Math.random() * rect.width, Math.random() * rect.height, Math.random() * 14 + 2, 1);
    }
    ctx.strokeStyle = "hsla(40 70% 30% / 0.55)";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 5]);
    ctx.strokeRect(10, 10, rect.width - 20, rect.height - 20);
    ctx.setLineDash([]);

    ctx.fillStyle = "hsl(350 62% 24%)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.direction = "rtl";
    ctx.font = "700 21px Tajawal, sans-serif";
    ctx.fillText(`اكشطي أمنية ${toArabicDigits(gift.year)} ✨`, rect.width / 2, rect.height / 2);
  }, []);

  useEffect(() => {
    paintFoil();
    // the label is drawn with a web font that may arrive after first paint
    document.fonts?.ready.then(() => {
      if (!touched.current) paintFoil();
    });
    const onResize = () => {
      if (!touched.current) paintFoil();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [paintFoil]);

  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    setRevealed(true);
    onRevealed();
  }, [onRevealed]);

  const clearedShare = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return 0;
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let clear = 0;
    let seen = 0;
    for (let i = 3; i < data.length; i += 4 * 24) {
      seen += 1;
      if ((data[i] ?? 255) < 40) clear += 1;
    }
    return seen === 0 ? 0 : clear / seen;
  };

  const scratch = (event: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 38;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    const from = lastPoint.current ?? point;
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(point.x + 0.01, point.y + 0.01);
    ctx.stroke();
    ctx.globalCompositeOperation = "source-over";
    lastPoint.current = point;
    touched.current = true;
    moves.current += 1;
    if (moves.current % 10 === 0 && clearedShare() >= REVEAL_AT) finish();
  };

  return (
    <motion.section
      className="glass-card rounded-3xl px-5 py-7"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
    >
      <SectionHeading
        eyebrow="أمنيتي لكِ في العام الجديد"
        title="بطاقة الأمنية"
        hint="مرّري إصبعكِ على البطاقة لتكشفي ما أتمناه لكِ"
      />

      <div className="relative mt-6 overflow-hidden rounded-2xl border-2 border-gold-deep/60 shadow-deep">
        <motion.div
          className="paper-card grid min-h-44 place-items-center px-6 py-8 text-center"
          animate={revealed ? { scale: [1, 1.04, 1] } : { scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-letter text-xl leading-loose text-ink">{gift.wish}</p>
        </motion.div>
        <motion.canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full touch-none ${revealed ? "pointer-events-none" : "cursor-grab active:cursor-grabbing"}`}
          animate={{ opacity: revealed ? 0 : 1 }}
          transition={{ duration: 0.8 }}
          onPointerDown={(event) => {
            drawing.current = true;
            lastPoint.current = null;
            event.currentTarget.setPointerCapture(event.pointerId);
            scratch(event);
          }}
          onPointerMove={(event) => {
            if (drawing.current) scratch(event);
          }}
          onPointerUp={() => {
            drawing.current = false;
            lastPoint.current = null;
            if (clearedShare() >= REVEAL_AT) finish();
          }}
          onPointerCancel={() => {
            drawing.current = false;
            lastPoint.current = null;
          }}
        />
      </div>

      {!revealed ? (
        <div className="mt-4 text-center">
          <Button type="button" variant="link" className="h-auto p-0 text-xs text-muted-foreground" onClick={finish}>
            أو اضغطي هنا لتكشفي الأمنية فوراً
          </Button>
        </div>
      ) : (
        <p className="mt-4 text-center text-sm text-gold-soft" role="status">
          وعدٌ أحفظه لكِ ♥
        </p>
      )}
    </motion.section>
  );
}
