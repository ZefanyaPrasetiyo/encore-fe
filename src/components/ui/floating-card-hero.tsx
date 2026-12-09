"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { TextRotate } from "@/src/components/ui/text-rotate";
import { cn } from "@/src/lib/utils";

interface FloatingCardItem {
  id: string;
  src: string;
  alt: string;
  positionClass: string;
  aspectClass: string;
  rotateDeg: number;
  parallaxSpeed: number;
  sizeClass: string;
}

const FLOATING_CARDS: FloatingCardItem[] = [
  // Kiri atas utama (miring ke kiri, dekat dengan "Make")
  {
    id: "top-left-main",
    src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80",
    alt: "Abstract colorful card top left",
    positionClass: "left-[14%] top-[4%] sm:left-[21%] sm:top-[6%]",
    aspectClass: "aspect-[4/3]",
    rotateDeg: -8,
    parallaxSpeed: 28,
    sizeClass: "w-28 sm:w-40 md:w-48",
  },
  // Kiri atas kecil (lebih rendah sedikit & agak ke kiri, di sekitar "website")
  {
    id: "top-left-small",
    src: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80",
    alt: "Monochrome detail card",
    positionClass: "left-[8%] top-[24%] sm:left-[15%] sm:top-[26%]",
    aspectClass: "aspect-[4/3]",
    rotateDeg: -10,
    parallaxSpeed: 22,
    sizeClass: "w-16 sm:w-24 md:w-28",
  },
  // Kanan atas (air / ripple, miring sedikit ke kanan)
  {
    id: "top-right",
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
    alt: "Water ripple card top right",
    positionClass: "right-[6%] top-[6%] sm:right-[14%] sm:top-[7%]",
    aspectClass: "aspect-[4/3]",
    rotateDeg: 6,
    parallaxSpeed: 32,
    sizeClass: "w-28 sm:w-40 md:w-48",
  },
  // Kiri bawah (oranye-merah, turun sampai menyentuh tepi bawah)
  {
    id: "bottom-left",
    src: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&q=80",
    alt: "Warm abstract card bottom left",
    positionClass: "left-[10%] -bottom-[3%] sm:left-[17%] sm:bottom-[-2%]",
    aspectClass: "aspect-[4/3]",
    rotateDeg: -6,
    parallaxSpeed: 26,
    sizeClass: "w-28 sm:w-40 md:w-48",
  },
  // Kanan bawah (lebih tinggi / portrait, miring ke kanan & turun sampai tepi bawah)
  {
    id: "bottom-right",
    src: "https://images.unsplash.com/photo-1557683316-973673baf926?w=800&q=80",
    alt: "Blue portrait card bottom right",
    positionClass: "right-[8%] -bottom-[5%] sm:right-[16%] sm:bottom-[-4%]",
    aspectClass: "aspect-[3/4]",
    rotateDeg: 11,
    parallaxSpeed: 36,
    sizeClass: "w-24 sm:w-36 md:w-44",
  },
];

const ROTATING_WORDS = ["fancy", "fun", "fast", "clean", "bold"];

interface ParallaxCardProps {
  card: FloatingCardItem;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
}

function ParallaxFloatingCard({ card, pointerX, pointerY }: ParallaxCardProps) {
  // Kursor ke kanan (+pointerX) -> kartu ke kiri (-x)
  // Kursor ke kiri (-pointerX) -> kartu ke kanan (+x)
  const x = useTransform(pointerX, [-1, 1], [card.parallaxSpeed, -card.parallaxSpeed]);
  const y = useTransform(
    pointerY,
    [-1, 1],
    [card.parallaxSpeed * 0.75, -card.parallaxSpeed * 0.75]
  );

  return (
    <motion.div
      style={{ x, y }}
      className={cn(
        "pointer-events-auto absolute z-10 will-change-transform",
        card.positionClass,
        card.sizeClass
      )}
    >
      <motion.div
        initial={{ rotate: card.rotateDeg, scale: 1 }}
        animate={{ rotate: card.rotateDeg, scale: 1 }}
        whileHover={{
          scale: 1.07,
          rotate: 0,
          transition: { type: "spring", stiffness: 320, damping: 22 },
        }}
        className={cn(
          "group w-full cursor-pointer overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 bg-neutral-900 shadow-2xl shadow-black/25 dark:shadow-black/80",
          card.aspectClass
        )}
      >
        <img
          src={card.src}
          alt={card.alt}
          draggable={false}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </motion.div>
    </motion.div>
  );
}

export default function FloatingCardsHero() {
  const sectionRef = useRef<HTMLElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const smoothX = useSpring(rawX, { stiffness: 90, damping: 24, mass: 0.4 });
  const smoothY = useSpring(rawY, { stiffness: 90, damping: 24, mass: 0.4 });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      rawX.set(Math.max(-1, Math.min(1, normX)));
      rawY.set(Math.max(-1, Math.min(1, normY)));
    };

    const handlePointerLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };

    el.addEventListener("pointermove", handlePointerMove, { passive: true });
    el.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      el.removeEventListener("pointermove", handlePointerMove);
      el.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [rawX, rawY]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-white dark:bg-[#09090b] px-4 py-16 text-neutral-950 dark:text-white select-none transition-colors duration-300"
    >
      {/* 5 Kartu Gambar Interaktif */}
      {FLOATING_CARDS.map((card) => (
        <ParallaxFloatingCard
          key={card.id}
          card={card}
          pointerX={smoothX}
          pointerY={smoothY}
        />
      ))}

      {/* Konten Utama di Tengah */}
      <div className="relative z-20 mx-auto flex max-w-2xl flex-col items-center text-center pointer-events-none">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl md:text-7xl leading-[1.06]">
          <span className="block">Make your</span>
          <span className="mt-1 inline-flex flex-wrap items-baseline justify-center gap-x-3">
            <span>website</span>
            <TextRotate
              texts={ROTATING_WORDS}
              mainClassName="text-[#2563eb] font-semibold overflow-hidden"
              splitLevelClassName="overflow-hidden"
              elementLevelClassName="leading-[1.06]"
              staggerFrom="last"
              staggerDuration={0.025}
              rotationInterval={2200}
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-120%", opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            />
          </span>
        </h1>

        <p className="mt-6 max-w-sm text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
          with a growing library of ready-to-use react components &amp;
          microinteractions. free &amp; open source.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 pointer-events-auto">
          <a
            href="#docs"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-[#09090b] px-5 text-sm font-medium text-white transition hover:bg-neutral-800 dark:bg-neutral-900 dark:hover:bg-neutral-800 dark:border dark:border-white/10"
          >
            Check docs →
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-[#2563eb] px-5 text-sm font-medium text-white transition hover:bg-[#1d4ed8]"
          >
            ★ on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}