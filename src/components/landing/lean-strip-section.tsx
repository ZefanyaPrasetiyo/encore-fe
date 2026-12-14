"use client";

import LeanStrip, { type StripItem } from "@/components/landing/hero-section";

const CONCERT_STRIP_ITEMS: StripItem[] = [
  {
    src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1000&q=80",
    title: "Neon Pulse",
    meta: "Main Hall · Jakarta",
  },
  {
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000&q=80",
    title: "Midnight Set",
    meta: "Open Air · Bandung",
  },
  {
    src: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1000&q=80",
    title: "Sunset Encore",
    meta: "VIP Stage",
  },
  {
    src: "https://images.unsplash.com/photo-1557683316-973673baf926?w=1000&q=80",
    title: "In Bloom Live",
    meta: "Grand Dome · Surabaya",
  },
];

export default function LeanStripSection() {
  return (
    <section id="showcase" className="w-full">
      <LeanStrip
        items={CONCERT_STRIP_ITEMS}
        speed={0.7}
        drift={24}
        lean={44}
        wheel={false}
        tileWidth="clamp(14rem, 32vw, 31rem)"
        heights={[0.82, 1.24]}
        inset={0}
        className="min-h-dvh w-full bg-[#000000] text-[#F5EFF7]"
      >
        <div className="w-full px-6 pb-8 pt-6 sm:px-10 md:px-14">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="text-6xl sm:text-8xl md:text-[7.5rem] lg:text-[9.5rem] font-extrabold uppercase leading-[0.86] tracking-[-0.04em] text-[#F5EFF7]">
              ENCORE
            </h2>

            <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-[#CBBCD6] md:pb-2">
              Temukan konser favoritmu. Rasakan energi live yang tak terlupakan.
            </p>
          </div>
        </div>
      </LeanStrip>
    </section>
  );
}