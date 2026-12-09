import PerspectiveTunnelHero from "@/src/components/ui/perspective-tunnel-hero";
import FloatingCardsHero from "@/src/components/ui/floating-card-hero";
import RandomLetterSwapNav from "@/src/components/ui/random-letter-swap";
import  { Testimonial }  from "@/src/components/ui/scroll-horizontal-carousel";


export default function Home() {
  return (
    <div className="relative min-h-dvh w-full overflow-x-clip bg-neutral-950 text-white">
      <header className="fixed inset-x-0 top-0 z-50 bg-transparent">
        <div className="flex h-16 w-full items-center justify-end px-4 sm:px-6 md:px-8">
          <RandomLetterSwapNav />
        </div>
      </header>

      <main className="w-full overflow-x-clip">
        <section id="opening" className="w-full">
          <PerspectiveTunnelHero />
        </section>

        <section id="testimonials" className="w-full">
          <Testimonial />
        </section>
      </main>
    </div>
  );
}