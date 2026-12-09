"use client";

import { useState } from "react";

interface NavLinkItem {
  label: string;
  hoverLabel: string;
  href: string;
}

const LINKS: NavLinkItem[] = [
  { label: "Home", hoverLabel: "Start", href: "#home" },
  { label: "Work", hoverLabel: "Builds", href: "#work" },
  { label: "About", hoverLabel: "Story", href: "#about" },
  { label: "Blog", hoverLabel: "Notes", href: "#blog" },
  { label: "Contact", hoverLabel: "Hello", href: "#contact" },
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
      className="relative inline-flex h-5 items-center overflow-hidden bg-transparent text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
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
                className={`block transition-transform text-black duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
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
      className="flex items-center gap-6 sm:gap-8 bg-transparent"
    >
      {LINKS.map((item) => (
        <HoverSwapNavLink key={item.label} item={item} />
      ))}
    </nav>
  );
}