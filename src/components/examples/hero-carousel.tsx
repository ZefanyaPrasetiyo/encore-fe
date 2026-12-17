// Commented out - component has props compatibility issues
// Not part of core event management feature

/*
import CurtainSplitHero from "@/components/landing/perspective-tunnel-hero";
import RandomLetterSwap from "@/components/landing/random-letter-swap";

export default function Home() {
  const links = ["Home", "Work", "About", "Blog", "Contact"];

  return (
    <div className="relative min-h-dvh w-full overflow-x-clip bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-white transition-colors duration-300">
      <header className="fixed inset-x-0 top-0 z-50 bg-transparent">
        <div className="flex h-16 w-full items-center justify-end px-4 sm:px-6 md:px-8">
          <nav aria-label="Primary" className="flex items-center gap-6 sm:gap-8">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="inline-flex items-center bg-transparent"
              >
                <RandomLetterSwap
                  className="cursor-pointer font-medium text-sm text-muted-foreground hover:text-foreground transition-colors"
                  label={link}
                  staggerDuration={0.025}
                  transition={{ duration: 0.6, type: "spring" }}
                />
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="w-full overflow-x-clip">
        <CurtainSplitHero />
      </main>
    </div>
  );
}
*/

export default function Home() {
  return <div>Home page placeholder</div>;
}