import PerspectiveTunnelHero from "@/components/landing/perspective-tunnel-hero";
import RandomLetterSwapNav from "@/components/landing/random-letter-swap";
import LeanStripSection from "@/components/landing/lean-strip-section";
import { ScrollHorizontalCarousel } from "@/components/landing/scroll-horizontal-carousel";
import ConcertLineupSection from "@/components/landing/concert-lineup-section";
import { StaggerTestimonials } from "@/components/landing/testimonial";
import { Accordion05 } from "@/components/landing/faq";
import { Hero } from "@/components/landing/cta";
import WordmarkFooter, { type FooterColumn } from "@/components/landing/footer-wordmark";

const footerColumns: FooterColumn[] = [
  {
    title: "Event",
    links: [
      { label: "Jelajahi Konser", href: "#concerts" },
      { label: "Lineup", href: "#lineup" },
      { label: "Jadwal", href: "#schedule" },
      { label: "Tiket", href: "#tickets" },
    ],
  },
  {
    title: "Informasi",
    links: [
      { label: "FAQ", href: "#faq" },
      { label: "Panduan", href: "#guidelines" },
      { label: "Aksesibilitas", href: "#accessibility" },
    ],
  },
  {
    title: "Ikuti Kami",
    links: [
      { label: "Instagram", href: "https://instagram.com" },
      { label: "X / Twitter", href: "https://x.com" },
      { label: "TikTok", href: "https://tiktok.com" },
    ],
  },
];

export default function Home() {
  return (
    <div className="relative min-h-dvh w-full overflow-x-clip bg-[#000000] text-[#F5EFF7]">
      <header className="fixed inset-x-0 top-0 z-50 bg-transparent">
        <div className="flex h-16 w-full items-center justify-end px-4 sm:px-6 md:px-8">
          <RandomLetterSwapNav />
        </div>
      </header>

      <main className="w-full overflow-x-clip">
        <section id="opening" className="w-full">
          <PerspectiveTunnelHero />
        </section>

        <LeanStripSection />

        <ScrollHorizontalCarousel />

        <ConcertLineupSection />
        <Hero />
        <StaggerTestimonials />
        <Accordion05 />
      </main>

      <WordmarkFooter
        name="ENCORE"
        legalName="Encore"
        year={2026}
        description="Platform ticketing konser dan event musik terpercaya untuk pengalaman live yang tak terlupakan."
        email="hello@encore.id"
        status="Tiket Tersedia"
        columns={footerColumns}
        credit={{ label: "Privasi & Ketentuan", href: "/terms" }}
        className="border-t border-[#7B5B9E] bg-[#000000] text-[#F5EFF7] [--color-primary:#F5EFF7] [--muted-foreground:#CBBCD6]"
      />
    </div>
  );
}
