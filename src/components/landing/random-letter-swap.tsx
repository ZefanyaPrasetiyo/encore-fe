"use client";

import { useState } from "react";

interface NavLinkItem {
  label: string;
  hoverLabel: string;
  href: string;
}

const LINKS: NavLinkItem[] = [
  { label: "Beranda", hoverLabel: "Mulai", href: "#home" },
  { label: "Event", hoverLabel: "Konser", href: "#concerts" },
  { label: "Tentang", hoverLabel: "Cerita", href: "#about" },
  { label: "Bantuan", hoverLabel: "FAQ", href: "#faq" },
  { label: "Kontak", hoverLabel: "Hubungi", href: "#contact" },
];

function HoverSwapNavLink({ item }: { item: NavLinkItem }) {
  const [hovered, setHovered] = useState(false);
  const chars = Array.from(item.label);
  const hoverChars = Array.from(item.hoverLabel);
  const maxLen = Math.max(chars.length, hoverChars.length);

  return (
    <a
      href={item.href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative inline-flex h-5 items-center overflow-hidden bg-transparent text-sm font-medium text-[#CBBCD6] transition-colors hover:text-[#F5EFF7]"
    >
      <span className="inline-flex items-center leading-none">
        {Array.from({ length: maxLen }).map((_, idx) => {
          const baseChar = chars[idx] ?? "\u00A0";
          const nextChar = hoverChars[idx] ?? "\u00A0";
          const delayMs = idx * 35;

          return (
            <span
              key={idx}
              className="relative inline-block h-5 overflow-hidden leading-5"
            >
              {/* Huruf asli: geser ke atas saat hover */}
              <span
                style={{ transitionDelay: `${delayMs}ms` }}
                className={`block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  hovered ? "-translate-y-full" : "translate-y-0"
                }`}
              >
                {baseChar}
              </span>

              {/* Huruf pengganti: naik dari bawah saat hover */}
              <span
                aria-hidden={!hovered}
                style={{ transitionDelay: `${delayMs}ms` }}
                className={`block transition-transform text-[#8F1330] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  hovered ? "-translate-y-full" : "translate-y-0"
                }`}
              >
                {nextChar}
              </span>
            </span>
          );
        })}
      </span>
    </a>
  );
}

export default function RandomLetterSwapNav() {
  return (
    <nav
      aria-label="Primary"
      className="flex w-full items-center justify-between bg-transparent"
    >
      <a href="#home" className="text-2xl font-bold tracking-tight text-[#F5EFF7] hover:text-[#8F1330] transition-colors">
        ENCORE
      </a>
      <div className="flex items-center gap-6 sm:gap-8">
        {LINKS.map((item) => (
          <HoverSwapNavLink key={item.label} item={item} />
        ))}
      </div>
    </nav>
  );
}