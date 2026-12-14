"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Ticket, Music2 } from "lucide-react";

const titles = [
  "konser.",
  "festival.",
  "live music.",
  "pertunjukan.",
  "pengalaman.",
];

export function Hero() {
  const [titleNumber, setTitleNumber] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleNumber((prev) => (prev + 1) % titles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="final-cta"
      className="relative isolate w-full overflow-hidden bg-black text-[#F5EFF7]"
    >
      <div className="relative mx-auto max-w-7xl px-6 py-28 sm:px-10 md:py-36 lg:px-12 lg:py-40">
        <span className="pointer-events-none absolute -right-8 top-10 select-none text-[180px] font-black leading-none tracking-tighter text-[#8F1330]/[0.07] sm:text-[260px] lg:text-[340px]">
          E
        </span>

        <div className="relative z-10 grid items-end gap-12 lg:grid-cols-[1fr_auto]">
          <div>
            <div className="mb-8 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#8F1330]" />
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#CBBCD6]">
                Your next experience awaits
              </span>
            </div>

            <h2 className="max-w-5xl text-5xl font-black leading-[0.98] tracking-[-0.06em] sm:text-7xl lg:text-[100px]">
              Jangan cuma
              <br />
              dengarkan
              <br />
              ceritanya di
              <span className="relative mt-2 block min-h-[1.05em] overflow-hidden text-[#8F1330]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={titles[titleNumber]}
                    initial={{ opacity: 0, y: 35 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -35 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="block"
                  >
                    {titles[titleNumber]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </h2>

            <p className="mt-8 max-w-xl text-base leading-8 text-[#CBBCD6] sm:text-lg">
              Jadilah bagian dari momennya. Temukan konser berikutnya,
              amankan tiketmu, dan buat cerita yang layak dikenang
              bersama Encore.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href="#events"
                className="group inline-flex items-center gap-4 rounded-full bg-[#8F1330] px-7 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#700F27]"
              >
                Jelajahi Event
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>

              <span className="flex items-center gap-2 text-sm text-[#CBBCD6]">
                <Ticket className="h-4 w-4 text-[#8F1330]" />
                Temukan tiket berikutnya
              </span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: 8 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative hidden lg:block"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="relative flex h-52 w-52 items-center justify-center rounded-full bg-[#160720]"
            >
              <div className="flex h-40 w-40 items-center justify-center rounded-full bg-[#8F1330]">
                <Music2 className="h-16 w-16 text-white" />
              </div>

              <span className="absolute -bottom-5 -right-5 rotate-12 rounded-full bg-[#F5EFF7] px-5 py-3 text-xs font-black uppercase tracking-widest text-black">
                Feel the music
              </span>
            </motion.div>
          </motion.div>
        </div>

        <div className="relative z-10 mt-24 flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#7B5B9E]">
            ENCORE — YOUR LIVE EXPERIENCE
          </span>

          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#7B5B9E]">
            SEE YOU IN THE CROWD.
          </span>
        </div>
      </div>
    </section>
  );
}