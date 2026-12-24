import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BlueprintBackdrop } from "./components/BlueprintBackdrop";
import { TopBar } from "./components/TopBar";
import { HeroSection } from "./components/HeroSection";
import { WorkShowcase } from "./components/WorkShowcase";
import { CapabilitiesSpec } from "./components/CapabilitiesSpec";
import { FooterTakeover } from "./components/FooterTakeover";

gsap.registerPlugin(ScrollTrigger);

export function App() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]');
      if (!target) return;
      const hash = target.getAttribute("href");
      if (!hash || hash === "#") return;
      const dest = document.querySelector<HTMLElement>(hash);
      if (!dest) return;
      e.preventDefault();
      lenis.scrollTo(dest, { offset: -56 });
    };

    document.addEventListener("click", onAnchorClick);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#F4F2EC] text-[#0E0E10]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:border focus:border-[#0E0E10] focus:bg-[#F4F2EC] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0E0E10]"
      >
        Skip to content
      </a>

      <BlueprintBackdrop />
      <TopBar />

      <main id="main-content">
        <HeroSection />
        <WorkShowcase />
        <CapabilitiesSpec />
      </main>

      <FooterTakeover />
    </div>
  );
}

export default App;
