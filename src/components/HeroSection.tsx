import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDownIcon as ArrowDown } from "@phosphor-icons/react/dist/ssr/ArrowDown";
import { ArrowUpRightIcon as ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { useMagnetic } from "../hooks/useMagnetic";
import { LeakDiagnosticPanel } from "./LeakDiagnosticPanel";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const magneticCtaRef = useMagnetic<HTMLAnchorElement>(0.2);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-mask-inner", {
        yPercent: 105,
        opacity: 0,
        duration: 0.55,
        stagger: 0.055,
        ease: "expo.out",
        clearProps: "transform,opacity",
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={heroRef}
      aria-labelledby="hero-headline"
      className="relative z-10 border-b border-[#DDD9CE]"
    >
      <div className="mx-auto flex min-h-[calc(100dvh-56px)] max-w-[1440px] flex-col justify-between">
        {/* Full-width Oversized Editorial Headline */}
        <div className="px-5 pt-10 pb-8 sm:px-8 sm:pt-14 sm:pb-10 lg:px-12 lg:pt-16 lg:pb-12">
          <h1
            id="hero-headline"
            className="text-[clamp(2.8rem,7.3vw,6.7rem)] leading-[0.95] font-extrabold tracking-[-0.04em] text-[#0E0E10]"
          >
            <span className="mask-line pb-[0.14em] -mb-[0.14em]">
              <span className="mask-line-inner hero-mask-inner">
                We engineer{" "}
                <em className="inline-block pr-[0.08em] font-serif font-normal italic tracking-[-0.02em]">
                  fast
                </em>
              </span>
            </span>
            <span className="mask-line pb-[0.14em] -mb-[0.14em]">
              <span className="mask-line-inner hero-mask-inner">
                websites &amp; ruthless
              </span>
            </span>
            <span className="mask-line pb-[0.14em] -mb-[0.14em]">
              <span className="mask-line-inner hero-mask-inner">
                automations.
              </span>
            </span>
          </h1>
        </div>

        {/* Lower Asymmetric Split */}
        <div className="grid grid-cols-1 border-t border-[#DDD9CE] lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-8 px-5 py-8 sm:px-8 lg:col-span-5 lg:px-12 lg:py-10">
            <p className="max-w-[38ch] text-base leading-[1.6] text-[#64646C] sm:text-lg">
              We rebuild slow, leaking landing pages and engineer custom Python and
              browser workflows shipped in days.
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                ref={magneticCtaRef}
                href="#contact"
                className="group inline-flex min-h-[46px] items-center gap-2.5 whitespace-nowrap bg-[#0E0E10] px-6 py-3.5 text-sm font-semibold text-[#F4F2EC] transition-colors duration-150 hover:bg-[#19191D] active:scale-[0.98]"
              >
                <span>Get a Free 60-Sec Teardown</span>
                <ArrowUpRight
                  size={15}
                  weight="bold"
                  aria-hidden="true"
                  className="transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E64825]"
                />
              </a>

              <a
                href="#work"
                className="group inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap border-b border-[#0E0E10] pb-0.5 text-sm font-medium text-[#0E0E10] transition-colors hover:border-[#E64825] hover:text-[#E64825]"
              >
                <span>Explore Shipped Systems</span>
                <ArrowDown
                  size={14}
                  weight="bold"
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-y-0.5"
                />
              </a>
            </div>
          </div>

          <div className="border-t border-[#DDD9CE] lg:col-span-7 lg:border-t-0 lg:border-l lg:border-[#DDD9CE]">
            <LeakDiagnosticPanel />
          </div>
        </div>
      </div>
    </section>
  );
}
