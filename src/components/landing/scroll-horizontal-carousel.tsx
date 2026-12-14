"use client";

import type React from "react";
import { useState, useEffect, useRef, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

const steps = [
  {
    quote: "Temukan konser favoritmu",
    author: "01 · Jelajahi Event",
    role: "Temukan Lineup & Jadwal",
    company: "TEMUKAN KONSER",
  },
  {
    quote: "Amankan tiket instan",
    author: "02 · Beli Tiket",
    role: "Pilih Kursi & Bayar Cepat",
    company: "BELI TIKET",
  },
  {
    quote: "Dapatkan akses prioritas",
    author: "03 · Waitlist",
    role: "Notifikasi Stok Terbatas",
    company: "PRIORITAS",
  },
  {
    quote: "Rasakan momennya",
    author: "04 · Hadir di Encore",
    role: "Mulai Petualanganmu",
    company: "ENCORE",
  },
];

const SCROLL_THRESHOLD = 90;
const STEP_COOLDOWN_MS = 500;

export function ScrollHorizontalCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollAccumulatorRef = useRef(0);
  const lastStepTimeRef = useRef(0);
  const touchStartYRef = useRef<number | null>(null);
  const isLockedRef = useRef(false);

  const isCompleted = activeIndex >= steps.length - 1;

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 200 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  const numberX = useTransform(x, [-200, 200], [-20, 20]);
  const numberY = useTransform(y, [-200, 200], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      mouseX.set(e.clientX - centerX);
      mouseY.set(e.clientY - centerY);
    }
  };

  const stepIndex = useCallback((direction: 1 | -1) => {
    setActiveIndex((prev) => {
      const next = prev + direction;
      if (next < 0 || next >= steps.length) return prev;
      return next;
    });
  }, []);

  // Kunci posisi halaman di section ini selama belum sampai tahap ke-4 (index 3)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const lockSectionInView = () => {
      const rect = el.getBoundingClientRect();
      // Jika bagian atas section sudah menyentuh/melewati atas viewport dan belum selesai tahap 4
      if (rect.top <= 4 && rect.bottom > window.innerHeight * 0.6 && !isCompleted) {
        if (Math.abs(rect.top) > 2) {
          window.scrollTo({
            top: window.scrollY + rect.top,
            behavior: "instant" as ScrollBehavior,
          });
        }
        isLockedRef.current = true;
      } else {
        isLockedRef.current = false;
      }
    };

    const handleScroll = () => {
      if (isCompleted) {
        isLockedRef.current = false;
        return;
      }
      const rect = el.getBoundingClientRect();
      if (rect.top < 0 && rect.bottom > window.innerHeight * 0.5) {
        window.scrollTo({
          top: window.scrollY + rect.top,
          behavior: "instant" as ScrollBehavior,
        });
      }
    };

    const handleWheel = (e: WheelEvent) => {
      const rect = el.getBoundingClientRect();
      const inView = rect.top <= 16 && rect.bottom >= window.innerHeight * 0.75;
      if (!inView) return;

      const scrollingDown = e.deltaY > 0;
      const scrollingUp = e.deltaY < 0;
      if (!scrollingDown && !scrollingUp) return;

      // Kalau sudah tahap 4 (terakhir) dan scroll turun, baru boleh lanjut ke section bawahnya
      if (scrollingDown && isCompleted) {
        scrollAccumulatorRef.current = 0;
        return;
      }

      // Kalau di tahap 1 dan scroll naik, boleh balik ke section atasnya
      if (scrollingUp && activeIndex <= 0) {
        scrollAccumulatorRef.current = 0;
        return;
      }

      // Selama belum tahap 4, tahan scroll halaman
      e.preventDefault();
      if (Math.abs(rect.top) > 2) {
        window.scrollTo({
          top: window.scrollY + rect.top,
          behavior: "instant" as ScrollBehavior,
        });
      }

      if (
        (scrollingDown && scrollAccumulatorRef.current < 0) ||
        (scrollingUp && scrollAccumulatorRef.current > 0)
      ) {
        scrollAccumulatorRef.current = 0;
      }

      scrollAccumulatorRef.current += e.deltaY;

      const now = Date.now();
      if (now - lastStepTimeRef.current < STEP_COOLDOWN_MS) return;

      if (scrollAccumulatorRef.current >= SCROLL_THRESHOLD) {
        scrollAccumulatorRef.current = 0;
        lastStepTimeRef.current = now;
        stepIndex(1);
      } else if (scrollAccumulatorRef.current <= -SCROLL_THRESHOLD) {
        scrollAccumulatorRef.current = 0;
        lastStepTimeRef.current = now;
        stepIndex(-1);
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (isCompleted) return;
      const rect = el.getBoundingClientRect();
      const inView = rect.top <= 16 && rect.bottom >= window.innerHeight * 0.75;
      if (!inView || touchStartYRef.current === null) return;

      const currentY = e.touches[0]?.clientY ?? touchStartYRef.current;
      const deltaY = touchStartYRef.current - currentY;

      if (deltaY > 0 || (deltaY < 0 && activeIndex > 0)) {
        e.preventDefault();
        if (Math.abs(deltaY) > 55) {
          const now = Date.now();
          if (now - lastStepTimeRef.current >= STEP_COOLDOWN_MS) {
            lastStepTimeRef.current = now;
            stepIndex(deltaY > 0 ? 1 : -1);
            touchStartYRef.current = currentY;
          }
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const rect = el.getBoundingClientRect();
      const inView = rect.top <= 24 && rect.bottom >= window.innerHeight * 0.75;
      if (!inView || isCompleted) return;

      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        if (activeIndex < steps.length - 1) {
          e.preventDefault();
          stepIndex(1);
        }
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        if (activeIndex > 0) {
          e.preventDefault();
          stepIndex(-1);
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", lockSectionInView);
    el.addEventListener("wheel", handleWheel, { passive: false });
    el.addEventListener("touchstart", handleTouchStart, { passive: true });
    el.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", lockSectionInView);
      el.removeEventListener("wheel", handleWheel);
      el.removeEventListener("touchstart", handleTouchStart);
      el.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, isCompleted, stepIndex]);

  const current = steps[activeIndex];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative flex items-center justify-center min-h-screen w-full bg-[#000000] text-[#F5EFF7] overflow-hidden px-4"
    >
      <div className="relative w-full max-w-5xl">
        {/* Oversized index number */}
        <motion.div
          className="absolute -left-8 top-1/2 -translate-y-1/2 text-[14rem] sm:text-[22rem] md:text-[28rem] font-bold text-white/[0.03] select-none pointer-events-none leading-none tracking-tighter"
          style={{ x: numberX, y: numberY }}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              {String(activeIndex + 1).padStart(2, "0")}
            </motion.span>
          </AnimatePresence>
        </motion.div>

        {/* Main content - asymmetric layout */}
        <div className="relative flex">
          {/* Left column - vertical text */}
          <div className="flex flex-col items-center justify-center pr-8 sm:pr-16 border-r border-[#7B5B9E]">
            <motion.span
              className="text-xs font-mono text-[#CBBCD6] tracking-widest uppercase"
              style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Panduan
            </motion.span>

            {/* Vertical progress line */}
            <div className="relative h-32 w-px bg-[#7B5B9E] mt-8">
              <motion.div
                className="absolute top-0 left-0 w-full bg-[#8F1330] origin-top"
                animate={{
                  height: `${((activeIndex + 1) / steps.length) * 100}%`,
                }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>

          {/* Center - main content */}
          <div className="flex-1 pl-8 sm:pl-16 py-12">
            {/* Step badge */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4 }}
                className="mb-8 flex flex-wrap items-center gap-3"
              >
                <span className="inline-flex items-center gap-2 text-xs font-mono text-[#CBBCD6] border border-[#7B5B9E] bg-[#160720] rounded-full px-3 py-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8F1330]" />
                  {current.company}
                </span>

                {!isCompleted && (
                  <span className="text-[11px] font-mono text-[#CBBCD6]">
                    Selesaikan tahap {steps.length} untuk melanjutkan
                  </span>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Main item with word reveal */}
            <div className="relative mb-12 min-h-[140px]">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={activeIndex}
                  className="text-2xl sm:text-4xl md:text-5xl font-light text-[#F5EFF7] leading-[1.15] tracking-tight"
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  {current.quote.split(" ").map((word, i) => (
                    <motion.span
                      key={i}
                      className="inline-block mr-[0.3em]"
                      variants={{
                        hidden: { opacity: 0, y: 20, rotateX: 90 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          rotateX: 0,
                          transition: {
                            duration: 0.5,
                            delay: i * 0.05,
                            ease: [0.22, 1, 0.36, 1],
                          },
                        },
                        exit: {
                          opacity: 0,
                          y: -10,
                          transition: { duration: 0.2, delay: i * 0.02 },
                        },
                      }}
                    >
                      {word}
                    </motion.span>
                  ))}
                </motion.blockquote>
              </AnimatePresence>
            </div>

            {/* Meta row + scroll hint */}
            <div className="flex flex-wrap items-end justify-between gap-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="flex items-center gap-4"
                >
                  <motion.div
                    className="w-8 h-px bg-[#8F1330]"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    style={{ originX: 0 }}
                  />
                  <div>
                    <p className="text-base font-medium text-[#F5EFF7]">
                      {current.author}
                    </p>
                    <p className="text-sm text-[#CBBCD6]">{current.role}</p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-[#CBBCD6] tracking-wider uppercase">
                  {isCompleted
                    ? "Terbuka · Scroll ke bawah"
                    : `Scroll untuk lanjut · ${activeIndex + 1}/${steps.length}`}
                </span>

                {!isCompleted && (
                  <button
                    type="button"
                    onClick={() => setActiveIndex(steps.length - 1)}
                    className="rounded-full border border-[#7B5B9E] bg-[#4E326D] px-2.5 py-1 text-[11px] font-mono text-[#CBBCD6] transition hover:border-[#8F1330] hover:bg-[#160720] hover:text-[#F5EFF7]"
                  >
                    Lewati ke 04
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom ticker */}
        <div className="absolute -bottom-20 left-0 right-0 overflow-hidden opacity-[0.08] pointer-events-none">
          <motion.div
            className="flex whitespace-nowrap text-6xl font-bold tracking-tight text-white"
            animate={{ x: [0, -1000] }}
            transition={{
              duration: 20,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          >
            {[...Array(10)].map((_, i) => (
              <span key={i} className="mx-8">
                {steps.map((t) => t.company).join(" • ")} •
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}